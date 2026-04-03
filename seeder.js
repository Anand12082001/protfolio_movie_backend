import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Genre from "./models/Genre.js";
import Movie from "./models/Movie.js";

dotenv.config();

const genreNames = [
  "Sci-Fi",
  "Action",
  "Drama",
  "Adventure",
  "Thriller",
  "Animation",
];

const movieSeeds = [
  {
    name: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    detail:
      "A team of explorers travels through a wormhole in space in an attempt to save humanity.",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    image:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Mad Max: Fury Road",
    year: 2015,
    genre: "Action",
    detail:
      "In a desert wasteland, Max helps Furiosa flee a tyrant while outrunning a brutal war party.",
    cast: ["Tom Hardy", "Charlize Theron", "Nicholas Hoult"],
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "The Shawshank Redemption",
    year: 1994,
    genre: "Drama",
    detail:
      "Two imprisoned men bond over the years, finding solace and redemption through acts of decency.",
    cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    detail:
      "A skilled thief enters dreams to steal secrets and is offered a final chance at redemption.",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
    image:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "The Dark Knight",
    year: 2008,
    genre: "Action",
    detail:
      "Batman faces the Joker, a criminal mastermind who pushes Gotham into chaos.",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
    image:
      "https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "The Lord of the Rings: The Fellowship of the Ring",
    year: 2001,
    genre: "Adventure",
    detail:
      "A meek Hobbit and eight companions begin a journey to destroy the One Ring.",
    cast: ["Elijah Wood", "Ian McKellen", "Viggo Mortensen"],
    image:
      "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Parasite",
    year: 2019,
    genre: "Thriller",
    detail:
      "A poor family schemes to become employed by a wealthy household, with devastating results.",
    cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"],
    image:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Spirited Away",
    year: 2001,
    genre: "Animation",
    detail:
      "A young girl enters a magical world and must save her parents while finding her courage.",
    cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"],
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Gladiator",
    year: 2000,
    genre: "Action",
    detail:
      "A betrayed Roman general rises through the arena to seek justice against a corrupt emperor.",
    cast: ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen"],
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Whiplash",
    year: 2014,
    genre: "Drama",
    detail:
      "An ambitious drummer faces a ruthless instructor whose methods test the limits of obsession.",
    cast: ["Miles Teller", "J.K. Simmons", "Melissa Benoist"],
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80",
  },
];

const seedData = async () => {
  try {
    await connectDB();

    await Movie.deleteMany({});
    await Genre.deleteMany({});

    const createdGenres = await Genre.insertMany(
      genreNames.map((name) => ({ name }))
    );

    const genreMap = createdGenres.reduce((acc, genre) => {
      acc[genre.name] = genre._id;
      return acc;
    }, {});

    await Movie.insertMany(
      movieSeeds.map((movie) => ({
        ...movie,
        genre: genreMap[movie.genre],
        numReviews: 0,
        reviews: [],
      }))
    );

    console.log("Database seeded with starter genres and movies.");
    process.exit(0);
  } catch (error) {
    console.error(`Seeder failed: ${error.message}`);
    process.exit(1);
  }
};

seedData();
