const express = require('express');
const { celebrate, Joi, Segments } = require('celebrate');
const router = express.Router();
const controller = require('../controllers/moviesController');

router.get('/', controller.listMovies);

router.get('/:id', celebrate({
  [Segments.PARAMS]: Joi.object().keys({ id: Joi.number().integer().required() })
}), controller.getMovie);

router.post('/', celebrate({
  [Segments.BODY]: Joi.object().keys({ title: Joi.string().min(1).required(), description: Joi.string().allow('') })
}), controller.createMovie);

router.post('/:id/ratings', celebrate({
  [Segments.PARAMS]: Joi.object().keys({ id: Joi.number().integer().required() }),
  [Segments.BODY]: Joi.object().keys({ rating: Joi.number().min(1).max(5).required(), comment: Joi.string().allow('', null) })
}), controller.addRating);

module.exports = router;
