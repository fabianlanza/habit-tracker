const express = require('express');
const router = express.Router();
const Habit = require('../models/Habit');
const Completion = require('../models/Completion');

// GET /api/habits - Obtener todos los hábitos
router.get('/', async (req, res) => {
    try {
        const habits = await Habit.find().sort({ createdAt: -1 });
        res.json(habits);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/habits - Crear un nuevo hábito
router.post('/', async (req, res) => {
    const habit = new Habit({
        name: req.body.name,
        emoji: req.body.emoji,
        category: req.body.category,
        color: req.body.color,
        frequency: req.body.frequency || 'daily',
        customDays: req.body.customDays || []
    });

    try {
        const newHabit = await habit.save();
        res.status(201).json(newHabit);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE /api/habits/:id - Eliminar un hábito
router.delete('/:id', async (req, res) => {
    try {
        const habit = await Habit.findById(req.params.id);
        if (!habit) return res.status(404).json({ message: 'Hábito no encontrado' });

        await habit.deleteOne();
        // También eliminar completaciones asociadas
        await Completion.deleteMany({ habitId: req.params.id });

        res.json({ message: 'Hábito eliminado' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
