const mongoose = require('mongoose');
const env = require('./env');

const READY_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

mongoose.set('strictQuery', true);

const connectDatabase = async () => {
  if (!env.mongoUri) {
    console.warn(
      '[Database] MONGODB_URI is not set. Copy server/.env.example to server/.env and configure your MongoDB connection string.'
    );
    return false;
  }

  try {
    const conn = await mongoose.connect(env.mongoUri, {
      dbName: env.dbName,
      serverSelectionTimeoutMS: 5000,
    });

    console.log(
      `[Database] Connected to MongoDB host "${conn.connection.host}" (db: "${conn.connection.name}")`
    );
    return true;
  } catch (error) {
    console.error(`[Database] MongoDB connection failed: ${error.message}`);
    return false;
  }
};

const disconnectDatabase = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
    console.log('[Database] MongoDB connection closed.');
  }
};

const getDatabaseStatus = () => ({
  state: READY_STATES[mongoose.connection.readyState] || 'unknown',
  readyState: mongoose.connection.readyState,
  database: mongoose.connection.name || env.dbName,
  configured: Boolean(env.mongoUri),
});

module.exports = {
  connectDatabase,
  disconnectDatabase,
  getDatabaseStatus,
};
