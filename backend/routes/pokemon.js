const express = require('express');
const { getAllPokemon, getPokemonById, createPokemon } = require('../controllers/pokemonController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', getAllPokemon);
router.get('/:id', getPokemonById);
router.post('/', auth, createPokemon);

module.exports = router;