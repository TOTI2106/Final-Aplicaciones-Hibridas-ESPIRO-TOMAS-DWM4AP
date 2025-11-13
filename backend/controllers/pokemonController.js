const Pokemon = require('../models/Pokemon');

// Obtener todos los pokémon
exports.getAllPokemon = async (req, res) => {
  try {
    const { page = 1, limit = 20, type, search } = req.query;
    
    let query = {};
    
    if (type) {
      query.type = type;
    }
    
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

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
    console.error('Error obteniendo pokémon:', error);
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
    console.error('Error obteniendo pokémon por ID:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Crear pokémon (para administradores)
exports.createPokemon = async (req, res) => {
  try {
    const pokemon = new Pokemon(req.body);
    await pokemon.save();
    res.status(201).json(pokemon);
  } catch (error) {
    console.error('Error creando pokémon:', error);
    res.status(400).json({ message: 'Error al crear pokémon', error: error.message });
  }
};