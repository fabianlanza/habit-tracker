const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    emoji: {
        type: String,
        default: '✅'
    },
    category: {
        type: String,
        enum: ['Salud', 'Productividad', 'Bienestar', 'Aprendizaje', 'Otro'],
        default: 'Otro'
    },
    color: {
        type: String,
        default: '#8b5cf6'
    },
    frequency: {
        type: String,
        enum: ['daily', 'custom'],
        default: 'daily'
    },
    customDays: {
        type: [String],
        default: []
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Habit', habitSchema);
