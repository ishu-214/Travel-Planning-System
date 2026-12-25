const { Activity, Destination } = require('../models');
const { AppError } = require('../middleware/errorHandler');

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SORT_MAP = {
  rating: { rating: -1, title: 1 },
  'price-asc': { price: 1, title: 1 },
  'price-desc': { price: -1, title: 1 },
  title: { title: 1 },
};

const buildActivityFilter = ({
  search,
  category,
  minPrice,
  maxPrice,
  duration,
  destinationId,
}) => {
  const filter = {};

  if (search && search.trim()) {
    const safeRegex = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [{ title: safeRegex }, { location: safeRegex }];
  }

  if (category) {
    filter.category = category;
  }

  if (destinationId) {
    filter.destination = destinationId;
  }

  if (minPrice !== undefined && minPrice !== '') {
    filter.price = { ...filter.price, $gte: Number(minPrice) };
  }

  if (maxPrice !== undefined && maxPrice !== '') {
    filter.price = { ...filter.price, $lte: Number(maxPrice) };
  }

  if (duration && duration.trim()) {
    filter.duration = new RegExp(escapeRegex(duration.trim()), 'i');
  }

  return filter;
};

const queryActivities = async (options = {}) => {
  const parsedPage = Math.max(Number(options.page) || 1, 1);
  const parsedLimit = Math.min(Math.max(Number(options.limit) || 10, 1), 50);
  const skip = (parsedPage - 1) * parsedLimit;
  const filter = buildActivityFilter(options);
  const sortOption = SORT_MAP[options.sort] || SORT_MAP.rating;

  const [activities, total] = await Promise.all([
    Activity.find(filter)
      .populate('destination', 'name slug country')
      .sort(sortOption)
      .skip(skip)
      .limit(parsedLimit)
      .lean(),
    Activity.countDocuments(filter),
  ]);

  const totalPages = Math.max(Math.ceil(total / parsedLimit), 1);

  return {
    activities,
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

const getActivityById = async (id) => {
  const activity = await Activity.findById(id)
    .populate('destination', 'name slug country region')
    .lean();

  if (!activity) {
    throw new AppError(`Activity not found for ID: ${id}`, 404);
  }
  return activity;
};

const getActivitiesByDestination = async (destinationId, query = {}) => {
  const destination = await Destination.findById(destinationId)
    .select('_id name slug country')
    .lean();

  if (!destination) {
    throw new AppError(`Destination not found for ID: ${destinationId}`, 404);
  }

  const result = await queryActivities({ ...query, destinationId });
  return { destination, ...result };
};

module.exports = {
  getActivities: queryActivities,
  getActivityById,
  getActivitiesByDestination,
};
