const mongoose = require('mongoose');
const Pokemon = require('../models/Pokemon');
require('dotenv').config();

const pokemonData = [
  {
    pokedexNumber: 1,
    name: "Bulbasaur",
    type: ["Grass", "Poison"],
    stats: {
      hp: 45,
      attack: 49,
      defense: 49,
      speed: 45
    },
    abilities: ["Overgrow"],
    height: 0.7,
    weight: 6.9,
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    description: "Una semilla fue plantada en su espalda al nacer. La planta brota y crece con este Pokémon."
  },
  {
    pokedexNumber: 4,
    name: "Charmander",
    type: ["Fire"],
    stats: {
      hp: 39,
      attack: 52,
      defense: 43,
      speed: 65
    },
    abilities: ["Blaze"],
    height: 0.6,
    weight: 8.5,
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png",
    description: "Prefiere las cosas calientes. Dicen que cuando llueve le sale vapor de la punta de la cola."
  },
  {
    pokedexNumber: 7,
    name: "Squirtle",
    type: ["Water"],
    stats: {
      hp: 44,
      attack: 48,
      defense: 65,
      speed: 43
    },
    abilities: ["Torrent"],
    height: 0.5,
    weight: 9.0,
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png",
    description: "Cuando retrae su largo cuello en el caparazón, dispara agua a una presión increíble."
  },
  {
    pokedexNumber: 25,
    name: "Pikachu",
    type: ["Electric"],
    stats: {
      hp: 35,
      attack: 55,
      defense: 40,
      speed: 90
    },
    abilities: ["Static"],
    height: 0.4,
    weight: 6.0,
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    description: "Cuando varios de estos Pokémon se juntan, su energía puede causar rayos y tormentas."
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pokemon-app');
    console.log('✅ Conectado a MongoDB');
    
    // Limpiar colección existente
    await Pokemon.deleteMany({});
    console.log('🗑️  Colección de Pokémon limpiada');
    
    // Insertar nuevos datos
    await Pokemon.insertMany(pokemonData);
    console.log(`✅ ${pokemonData.length} Pokémon insertados en la base de datos`);
    
    // Mostrar los Pokémon insertados
    const count = await Pokemon.countDocuments();
    console.log(`📊 Total de Pokémon en la base de datos: ${count}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error poblando la base de datos:', error);
    process.exit(1);
  }
};

seedDatabase();