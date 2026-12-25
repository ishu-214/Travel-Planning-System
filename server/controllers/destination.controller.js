const asyncHandler = require('../middleware/asyncHandler');
const destinationService = require('../services/destination.service');

// GET /api/v1/destinations
const listDestinations = asyncHandler(async (req, res) => {
  const { page, limit, search, q, category, region, sort } = req.query;

  const { destinations, pagination } = await destinationService.getDestinations({
    page,
    limit,
    search: search || q || '',
    category,
    region,
    sort,
  });

  res.status(200).json({
    success: true,
    count: destinations.length,
    pagination,
    data: destinations,
  });
});

// GET /api/v1/destinations/featured
const getFeatured = asyncHandler(async (req, res) => {
  const destinations = await destinationService.getFeaturedDestinations(req.query.limit);

  res.status(200).json({
    success: true,
    count: destinations.length,
    data: destinations,
  });
});

// GET /api/v1/destinations/:id
const getById = asyncHandler(async (req, res) => {
  const destination = await destinationService.getDestinationById(req.params.id);

  res.status(200).json({
    success: true,
    data: destination,
  });
});

// GET /api/v1/destinations/slug/:slug
const getBySlug = asyncHandler(async (req, res) => {
  const destination = await destinationService.getDestinationBySlug(req.params.slug);

  res.status(200).json({
    success: true,
    data: destination,
  });
});

module.exports = {
  listDestinations,
  getFeatured,
  getById,
  getBySlug,
};
