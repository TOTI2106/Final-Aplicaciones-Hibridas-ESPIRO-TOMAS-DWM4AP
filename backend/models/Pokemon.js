const mongoose = require('mongoose');

const pokemonSchema = new mongoose.Schema({
  pokedexNumber: {
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: [{
    type: String,
    required: true
  }],
  stats: {
    hp: { 
      type: Number, 
      required: true,
      min: 1,
      max: 255
    },
    attack: { 
      type: Number, 
      required: true,
      min: 1,
      max: 255
    },
    defense: { 
      type: Number, 
      required: true,
      min: 1,
      max: 255
    },
    speed: { 
      type: Number, 
      required: true,
      min: 1,
      max: 255
    }
  },
  abilities: [{
    type: String,
    required: true
  }],
  height: {
    type: Number,
    required: true,
    min: 0.1
  },
  weight: {
    type: Number,
    required: true,
    min: 0.1
  },
  sprite: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Pokemon', pokemonSchema);