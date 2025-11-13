const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pokemon-app', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

mongoose.connection.on('connected', () => {
  console.log('✅ Conectado a MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ Error conectando a MongoDB:', err);
});

// Importar rutas
const authRoutes = require('./routes/auth');
const pokemonRoutes = require('./routes/pokemon');
const teamRoutes = require('./routes/teams');

// Usar rutas
app.use('/api/auth', authRoutes);
app.use('/api/pokemon', pokemonRoutes);
app.use('/api/teams', teamRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Backend de Pokémon funcionando correctamente!',
    database: 'MongoDB Atlas',
    timestamp: new Date().toISOString()
  });
});

// Ruta de prueba para verificar datos
app.get('/api/test-data', async (req, res) => {
  try {
    const Pokemon = require('./models/Pokemon');
    const pokemonCount = await Pokemon.countDocuments();
    const User = require('./models/User');
    const userCount = await User.countDocuments();
    
    res.json({
      message: 'Datos de prueba',
      pokemonCount,
      userCount,
      database: 'Conectado correctamente'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Manejo de errores 404 - CORREGIDO (sin '*')
app.use((req, res) => {
  res.status(404).json({ 
    message: 'Ruta no encontrada',
    path: req.originalUrl,
    method: req.method,
    availableRoutes: [
      'GET /api/health',
      'GET /api/test-data',
      'GET /api/pokemon',
      'GET /api/pokemon/:id',
      'POST /api/pokemon',
      'POST /api/auth/register',
      'POST /api/auth/login',
      'GET /api/auth/profile',
      'GET /api/teams',
      'POST /api/teams',
      'PUT /api/teams/:id',
      'DELETE /api/teams/:id'
    ]
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error del servidor:', err);
  res.status(500).json({ 
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log('📋 Rutas disponibles:');
  console.log('   GET  /api/health');
  console.log('   GET  /api/test-data');
  console.log('   GET  /api/pokemon');
  console.log('   GET  /api/pokemon/:id');
  console.log('   POST /api/auth/register');
  console.log('   POST /api/auth/login');
  console.log('   GET  /api/teams');
  console.log('   POST /api/teams');
});