const env = require('../config/env');
const { getDatabaseStatus } = require('../config/db');

const getHealthReport = () => {
  const db = getDatabaseStatus();

  return {
    success: true,
    status: 'ok',
    service: 'travelai-server',
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
    database: db,
  };
};

module.exports = {
  getHealthReport,
};
