const asyncHandler = require('../middleware/asyncHandler');
const activityService = require('../services/activity.service');

// GET /api/v1/activities
const listActivities = asyncHandler(async (req, res) => {
  const { page, limit, search, q, category, minPrice, maxPrice, duration, sort, destinationId } =
    req.query;

  const { activities, pagination } = await activityService.getActivities({
    page,
    limit,
    search: search || q || '',
    category,
    minPrice,
    maxPrice,
    duration,
    sort,
    destinationId,
  });

  res.status(200).json({
    success: true,
    count: activities.length,
    pagination,
    data: activities,
  });
});

// GET /api/v1/activities/:id
const getById = asyncHandler(async (req, res) => {
  const activity = await activityService.getActivityById(req.params.id);

  res.status(200).json({
    success: true,
    data: activity,
  });
});

// GET /api/v1/activities/destination/:destinationId
const getByDestination = asyncHandler(async (req, res) => {
  const { page, limit, minPrice, maxPrice, duration, category, sort, search, q } = req.query;

  const { destination, activities, pagination } = await activityService.getActivitiesByDestination(
    req.params.destinationId,
    { page, limit, minPrice, maxPrice, duration, category, sort, search: search || q || '' }
  );

  res.status(200).json({
    success: true,
    destination,
    count: activities.length,
    pagination,
    data: activities,
  });
});

module.exports = {
  listActivities,
  getById,
  getByDestination,
};
