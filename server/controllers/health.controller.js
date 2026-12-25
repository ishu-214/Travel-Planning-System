const asyncHandler = require('../middleware/asyncHandler');
const { getHealthReport } = require('../services/health.service');

const getHealth = asyncHandler(async (req, res) => {
  const report = getHealthReport();
  res.status(200).json(report);
});

module.exports = {
  getHealth,
};
