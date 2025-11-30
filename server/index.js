require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('✅ Conectado a MongoDB'))
    .catch(err => console.error('❌ Error conectando a MongoDB:', err));

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ message: '🚀 API de Habit Tracker funcionando' });
});

// Rutas de hábitos
// Se crea un archivo aparte en routes/habits.js para manejar las rutas de hábitos
// Asi se mantiene el codigo ordenado y modular
app.use('/api/habits', require('./routes/habits'));

app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});
