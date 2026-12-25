const { Destination } = require('../models');
const { AppError } = require('../middleware/errorHandler');

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SORT_MAP = {
  rating: { rating: -1, name: 1 },
  'price-asc': { priceFrom: 1, name: 1 },
  'price-desc': { priceFrom: -1, name: 1 },
  name: { name: 1 },
  newest: { createdAt: -1 },
};

const getDestinations = async ({
  page = 1,
  limit = 10,
  search = '',
  category = '',
  region = '',
  sort = 'rating',
} = {}) => {
  const parsedPage = Math.max(Number(page) || 1, 1);
  const parsedLimit = Math.min(Math.max(Number(limit) || 10, 1), 50);
  const skip = (parsedPage - 1) * parsedLimit;

  const filter = {};
  const searchTerm = typeof search === 'string' ? search.trim() : '';

  if (searchTerm) {
    const safeRegex = new RegExp(escapeRegex(searchTerm), 'i');
    filter.$or = [{ name: safeRegex }, { country: safeRegex }];
  }

  if (category) {
    filter.category = category;
  }

  if (region) {
    filter.region = new RegExp(`^${escapeRegex(region.trim())}$`, 'i');
  }

  const sortOption = SORT_MAP[sort] || SORT_MAP.rating;

  const [destinations, total] = await Promise.all([
    Destination.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(parsedLimit)
      .lean(),
    Destination.countDocuments(filter),
  ]);

  const totalPages = Math.max(Math.ceil(total / parsedLimit), 1);

  return {
    destinations,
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

const getFeaturedDestinations = async (limit = 6) => {
  const parsedLimit = Math.min(Math.max(Number(limit) || 6, 1), 20);

  return Destination.find({ featured: true })
    .sort({ rating: -1, name: 1 })
    .limit(parsedLimit)
    .lean();
};

const getDestinationById = async (id) => {
  const destination = await Destination.findById(id).lean();
  if (!destination) {
    throw new AppError(`Destination not found for ID: ${id}`, 404);
  }
  return destination;
};

const getDestinationBySlug = async (slug) => {
  const normalizedSlug = slug.trim().toLowerCase();
  const destination = await Destination.findOne({ slug: normalizedSlug }).lean();
  if (!destination) {
    throw new AppError(`Destination not found for slug: ${normalizedSlug}`, 404);
  }
  return destination;
};

module.exports = {
  getDestinations,
  getFeaturedDestinations,
  getDestinationById,
  getDestinationBySlug,
};
