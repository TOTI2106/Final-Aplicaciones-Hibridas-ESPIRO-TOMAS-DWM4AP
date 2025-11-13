const Team = require('../models/Team');

// Obtener equipos del usuario
exports.getUserTeams = async (req, res) => {
  try {
    const teams = await Team.find({ user: req.user.id })
      .populate('pokemons.pokemon')
      .sort({ createdAt: -1 });

    res.json(teams);
  } catch (error) {
    console.error('Error obteniendo equipos:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// Crear equipo
exports.createTeam = async (req, res) => {
  try {
    const { name, description, pokemons } = req.body;

    if (!name || !pokemons || pokemons.length === 0) {
      return res.status(400).json({ message: 'Nombre y al menos un pokémon son requeridos' });
    }

    if (pokemons.length > 6) {
      return res.status(400).json({ message: 'Máximo 6 pokémon por equipo' });
    }

    const team = new Team({
      name,
      description,
      pokemons,
      user: req.user.id
    });

    await team.save();
    await team.populate('pokemons.pokemon');

    res.status(201).json(team);
  } catch (error) {
    console.error('Error creando equipo:', error);
    res.status(400).json({ message: 'Error al crear equipo', error: error.message });
  }
};

// Actualizar equipo
exports.updateTeam = async (req, res) => {
  try {
    const team = await Team.findOne({ _id: req.params.id, user: req.user.id });

    if (!team) {
      return res.status(404).json({ message: 'Equipo no encontrado' });
    }

    Object.assign(team, req.body);
    await team.save();
    await team.populate('pokemons.pokemon');

    res.json(team);
  } catch (error) {
    console.error('Error actualizando equipo:', error);
    res.status(400).json({ message: 'Error al actualizar equipo', error: error.message });
  }
};

// Eliminar equipo
exports.deleteTeam = async (req, res) => {
  try {
    const team = await Team.findOneAndDelete({ 
      _id: req.params.id, 
      user: req.user.id 
    });

    if (!team) {
      return res.status(404).json({ message: 'Equipo no encontrado' });
    }

    res.json({ message: 'Equipo eliminado correctamente' });
  } catch (error) {
    console.error('Error eliminando equipo:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};