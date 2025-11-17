const Pokemon = require('../models/Pokemon');

exports.getAllPokemon = async (req, res) => {
  try {
    const { page = 1, limit = 20, type, search } = req.query;
    
    let query = {};
    
    if (type) query.type = type;
    if (search) query.name = { $regex: search, $options: 'i' };

    const pokemon = await Pokemon.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ pokedexNumber: 1 });

    const total = await Pokemon.countDocuments(query);

    res.json({
      pokemon,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Obtener pokémon por ID
exports.getPokemonById = async (req, res) => {
  try {
    const pokemon = await Pokemon.findOne({ pokedexNumber: req.params.id });
    
    if (!pokemon) {
      return res.status(404).json({ message: 'Pokémon no encontrado' });
    }

    res.json(pokemon);
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Crear pokémon 
exports.createPokemon = async (req, res) => {
  try {
    const pokemon = new Pokemon(req.body);
    await pokemon.save();
    res.status(201).json(pokemon);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear pokémon', error: error.message });
  }
};

// Actualizar pokémon
exports.updatePokemon = async (req, res) => {
  try {
    const { id } = req.params;
    

    const pokemon = await Pokemon.findById(id);
    
    if (!pokemon) {
      return res.status(404).json({ message: 'Pokémon no encontrado' });
    }

    // Actualizar campos
    Object.keys(req.body).forEach(key => {
      if (req.body[key] !== undefined) {
        pokemon[key] = req.body[key];
      }
    });

    await pokemon.save();
    res.json({ message: 'Pokémon actualizado exitosamente', pokemon });
    
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar pokémon', error: error.message });
  }
};

// Eliminar pokémon 
exports.deletePokemon = async (req, res) => {
  try {
    const { id } = req.params;
    
    const pokemon = await Pokemon.findById(id);
    
    if (!pokemon) {
      return res.status(404).json({ message: 'Pokémon no encontrado' });
    }

    await Pokemon.findByIdAndDelete(id);
    res.json({ message: 'Pokémon eliminado exitosamente' });
    
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar pokémon', error: error.message });
  }
};