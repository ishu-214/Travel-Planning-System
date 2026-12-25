const asyncHandler = require('../middleware/asyncHandler');
const hotelService = require('../services/hotel.service');

// GET /api/v1/hotels
const listHotels = asyncHandler(async (req, res) => {
  const { page, limit, search, q, type, minPrice, maxPrice, minRating, sort, destinationId } =
    req.query;

  const { hotels, pagination } = await hotelService.getHotels({
    page,
    limit,
    search: search || q || '',
    type,
    minPrice,
    maxPrice,
    minRating,
    sort,
    destinationId,
  });

  res.status(200).json({
    success: true,
    count: hotels.length,
    pagination,
    data: hotels,
  });
});

// GET /api/v1/hotels/:id
const getById = asyncHandler(async (req, res) => {
  const hotel = await hotelService.getHotelById(req.params.id);

  res.status(200).json({
    success: true,
    data: hotel,
  });
});

// GET /api/v1/hotels/destination/:destinationId
const getByDestination = asyncHandler(async (req, res) => {
  const { page, limit, minPrice, maxPrice, minRating, type, sort, search, q } = req.query;

  const { destination, hotels, pagination } = await hotelService.getHotelsByDestination(
    req.params.destinationId,
    { page, limit, minPrice, maxPrice, minRating, type, sort, search: search || q || '' }
  );

  res.status(200).json({
    success: true,
    destination,
    count: hotels.length,
    pagination,
    data: hotels,
  });
});

module.exports = {
  listHotels,
  getById,
  getByDestination,
};
