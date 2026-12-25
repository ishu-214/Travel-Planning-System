const express = require('express');
const validateRequest = require('../middleware/validateRequest');
const hotelController = require('../controllers/hotel.controller');
const {
  validateHotelQuery,
  validateHotelId,
  validateDestinationIdParam,
} = require('../validators/hotel.validator');

const router = express.Router();

// GET /api/v1/hotels
router.get('/', validateRequest(validateHotelQuery), hotelController.listHotels);

// GET /api/v1/hotels/destination/:destinationId (must precede /:id)
router.get(
  '/destination/:destinationId',
  validateRequest(validateDestinationIdParam),
  hotelController.getByDestination
);

// GET /api/v1/hotels/:id
router.get('/:id', validateRequest(validateHotelId), hotelController.getById);

module.exports = router;
