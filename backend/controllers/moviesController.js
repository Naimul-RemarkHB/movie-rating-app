const model = require('../models/moviesModel');

exports.listMovies = async (req, res, next) => {
  try {
    const movies = await model.listMovies();
    res.json(movies);
  } catch (err) {
    next(err);
  }
};

exports.getMovie = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const movie = await model.getMovie(id);
    if (!movie) return res.status(404).json({ error: 'Movie not found' });
    res.json(movie);
  } catch (err) {
    next(err);
  }
};

exports.createMovie = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const created = await model.createMovie({ title, description });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

exports.addRating = async (req, res, next) => {
  try {
    const movieId = Number(req.params.id);
    const { rating, comment } = req.body;
    const added = await model.addRating({ movieId, rating, comment });
    res.status(201).json(added);
  } catch (err) {
    next(err);
  }
};
