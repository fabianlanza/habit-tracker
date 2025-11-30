const mongoose = require('mongoose');

const completionSchema = new mongoose.Schema({
    habitId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Habit',
        required: true
    },
    date: {
        type: String,
        required: true
    },
    completed: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Índice único para evitar duplicados
completionSchema.index({ habitId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Completion', completionSchema);
