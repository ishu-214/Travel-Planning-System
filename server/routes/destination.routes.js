const express = require('express');
const validateRequest = require('../middleware/validateRequest');
const destinationController = require('../controllers/destination.controller');
const {
  validateListDestinations,
  validateFeaturedDestinations,
  validateDestinationId,
  validateDestinationSlug,
} = require('../validators/destination.validator');

const router = express.Router();

// GET /api/v1/destinations
router.get('/', validateRequest(validateListDestinations), destinationController.listDestinations);

// GET /api/v1/destinations/featured (must be registered before /:id)
router.get(
  '/featured',
  validateRequest(validateFeaturedDestinations),
  destinationController.getFeatured
);

// GET /api/v1/destinations/slug/:slug (must be registered before /:id)
router.get(
  '/slug/:slug',
  validateRequest(validateDestinationSlug),
  destinationController.getBySlug
);

// GET /api/v1/destinations/:id
router.get('/:id', validateRequest(validateDestinationId), destinationController.getById);

module.exports = router;
