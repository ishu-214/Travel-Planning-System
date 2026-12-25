const express = require('express');
const validateRequest = require('../middleware/validateRequest');
const activityController = require('../controllers/activity.controller');
const {
  validateActivityQuery,
  validateActivityId,
  validateDestinationIdParam,
} = require('../validators/activity.validator');

const router = express.Router();

// GET /api/v1/activities
router.get('/', validateRequest(validateActivityQuery), activityController.listActivities);

// GET /api/v1/activities/destination/:destinationId (must precede /:id)
router.get(
  '/destination/:destinationId',
  validateRequest(validateDestinationIdParam),
  activityController.getByDestination
);

// GET /api/v1/activities/:id
router.get('/:id', validateRequest(validateActivityId), activityController.getById);

module.exports = router;
