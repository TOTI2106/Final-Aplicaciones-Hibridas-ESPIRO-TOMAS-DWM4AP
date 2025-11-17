const express = require('express');
const { 
  getAllPokemon, 
  getPokemonById, 
  createPokemon, 
  updatePokemon, 
  deletePokemon 
} = require('../controllers/pokemonController');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

router.get('/', getAllPokemon);
router.get('/:id', getPokemonById);
router.post('/', auth, adminAuth, createPokemon); 
router.put('/:id', auth, adminAuth, updatePokemon); // FALTABA
router.delete('/:id', auth, adminAuth, deletePokemon); // FALTABA

module.exports = router;