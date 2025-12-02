const express = require('express');
const router = express.Router();
const Habit = require('../models/Habit');
const Completion = require('../models/Completion');

// GET /api/habits - Obtener todos los hábitos
router.get('/', async (req, res) => {
    try {
        // Permitir que el frontend nos diga qué día es "hoy" para él
        // IMPORTANTE: Cortamos la parte de la hora (.split('T')[0]) para comparar solo FECHAS
        const rawDate = req.query.date || new Date().toISOString();
        const today = rawDate.split('T')[0];

        const habits = await Habit.find().sort({ createdAt: -1 });

        // Buscar completaciones de hoy
        const completions = await Completion.find({
            date: today,
            habitId: { $in: habits.map(h => h._id) }
        });

        // Crear un Set con los IDs de los hábitos completados hoy
        const completedHabitIds = new Set(completions.map(c => c.habitId.toString()));

        // Añadir la propiedad completedToday a cada hábito
        const habitsWithStatus = habits.map(habit => ({
            ...habit.toObject(),
            completedToday: completedHabitIds.has(habit._id.toString())
        }));

        res.json(habitsWithStatus);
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

// POST /api/habits/:id/toggle - Marcar/Desmarcar hábito
router.post('/:id/toggle', async (req, res) => {
    const habitId = req.params.id;
    // Usamos la fecha que nos manda el frontend (que sabe la hora local del usuario)
    // IMPORTANTE: Cortamos la parte de la hora para que "hoy a las 10:00" sea igual a "hoy a las 10:01"
    const rawDate = req.body.date || new Date().toISOString();
    const date = rawDate.split('T')[0];

    try {
        const habit = await Habit.findById(habitId);
        if (!habit) return res.status(404).json({ message: 'Hábito no encontrado' });

        const existingCompletion = await Completion.findOne({
            habitId: habitId,
            date: date
        })

        if (existingCompletion) {
            // CASO A: Ya estaba marcado -> Lo borramos (Desmarcar) 🗑️
            await existingCompletion.deleteOne();
            res.json({ message: 'Hábito desmarcado', completed: false });
        } else {
            // CASO B: No estaba marcado -> Lo creamos (Marcar) ✅
            await Completion.create({
                habitId: habitId,
                date: date,
                completed: true
            });
            res.json({ message: 'Hábito marcado', completed: true });
        }

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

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
