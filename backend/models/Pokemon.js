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
    hp: { type: Number, required: true },
    attack: { type: Number, required: true },
    defense: { type: Number, required: true },
    speed: { type: Number, required: true }
  },
  abilities: [{
    type: String
  }],
  height: Number,
  weight: Number,
  sprite: String,
  description: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Pokemon', pokemonSchema);