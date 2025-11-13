const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  description: {
    type: String,
    maxlength: 200
  },
  pokemons: [{
    pokemon: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Pokemon',
      required: true
    },
    nickname: String
  }],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Validar máximo 6 pokémon por equipo
teamSchema.pre('save', function(next) {
  if (this.pokemons.length > 6) {
    return next(new Error('Un equipo no puede tener más de 6 Pokémon'));
  }
  next();
});

module.exports = mongoose.model('Team', teamSchema);