const { Hotel, Destination } = require('../models');
const { AppError } = require('../middleware/errorHandler');

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SORT_MAP = {
  rating: { rating: -1, name: 1 },
  'price-asc': { pricePerNight: 1, name: 1 },
  'price-desc': { pricePerNight: -1, name: 1 },
  stars: { stars: -1, rating: -1 },
  name: { name: 1 },
};

const buildHotelFilter = ({
  search,
  type,
  minPrice,
  maxPrice,
  minRating,
  destinationId,
}) => {
  const filter = {};

  if (search && search.trim()) {
    const safeRegex = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [{ name: safeRegex }, { location: safeRegex }];
  }

  if (type) {
    filter.type = type;
  }

  if (destinationId) {
    filter.destination = destinationId;
  }

  if (minPrice !== undefined && minPrice !== '') {
    filter.pricePerNight = { ...filter.pricePerNight, $gte: Number(minPrice) };
  }

  if (maxPrice !== undefined && maxPrice !== '') {
    filter.pricePerNight = { ...filter.pricePerNight, $lte: Number(maxPrice) };
  }

  if (minRating !== undefined && minRating !== '') {
    filter.rating = { $gte: Number(minRating) };
  }

  return filter;
};

const queryHotels = async (options = {}) => {
  const parsedPage = Math.max(Number(options.page) || 1, 1);
  const parsedLimit = Math.min(Math.max(Number(options.limit) || 10, 1), 50);
  const skip = (parsedPage - 1) * parsedLimit;
  const filter = buildHotelFilter(options);
  const sortOption = SORT_MAP[options.sort] || SORT_MAP.rating;

  const [hotels, total] = await Promise.all([
    Hotel.find(filter)
      .populate('destination', 'name slug country')
      .sort(sortOption)
      .skip(skip)
      .limit(parsedLimit)
      .lean(),
    Hotel.countDocuments(filter),
  ]);

  const totalPages = Math.max(Math.ceil(total / parsedLimit), 1);

  return {
    hotels,
    pagination: {
      total,
      page: parsedPage,
      limit: parsedLimit,
      totalPages,
      hasNextPage: parsedPage < totalPages,
      hasPrevPage: parsedPage > 1,
    },
  };
};

const getHotelById = async (id) => {
  const hotel = await Hotel.findById(id)
    .populate('destination', 'name slug country region')
    .lean();

  if (!hotel) {
    throw new AppError(`Hotel not found for ID: ${id}`, 404);
  }
  return hotel;
};

const getHotelsByDestination = async (destinationId, query = {}) => {
  const destination = await Destination.findById(destinationId)
    .select('_id name slug country')
    .lean();

  if (!destination) {
    throw new AppError(`Destination not found for ID: ${destinationId}`, 404);
  }

  const result = await queryHotels({ ...query, destinationId });
  return { destination, ...result };
};

module.exports = {
  getHotels: queryHotels,
  getHotelById,
  getHotelsByDestination,
};
