// routes/tmdb.js
const express = require("express");
const router = express.Router();
const {
  getTrendingMovies,
  getMovieDetails,
  getTvDetails,
  getPersonDetails,
  searchMulti,
} = require("../controllers/tmdb");

router.get("/trending/movies", getTrendingMovies);
router.get("/movies/:id", getMovieDetails);
router.get("/tv/:id", getTvDetails);
router.get("/person/:id", getPersonDetails);
router.get("/search", searchMulti);

module.exports = router;
