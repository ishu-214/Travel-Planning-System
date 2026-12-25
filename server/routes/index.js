
const express = require('express');
const healthRoutes = require('./health.routes');
const destinationRoutes = require('./destination.routes');
const hotelRoutes = require('./hotel.routes');
const activityRoutes = require('./activity.routes');
const itineraryRoutes = require('./itinerary.routes');

const router = express.Router();

// Health check
router.use('/health', healthRoutes);

// Destinations
router.use('/destinations', destinationRoutes);

// Hotels
router.use('/hotels', hotelRoutes);

// Activities
router.use('/activities', activityRoutes);

// Itineraries
router.use('/itineraries', itineraryRoutes);

module.exports = router;
