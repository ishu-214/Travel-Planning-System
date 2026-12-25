const env = require('../config/env');

class AppError extends Error {
  constructor(message, statusCode = 500, details = undefined) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    if (details !== undefined) {
      this.details = details;
    }
    Error.captureStackTrace(this, this.constructor);
  }
}

const notFoundHandler = (req, res, next) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
};

const normalizeMongooseError = (err) => {
  if (err.name === 'CastError') {
    return new AppError(`Invalid ${err.path}: ${err.value}`, 400);
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return new AppError(`Duplicate value entered for ${field}.`, 409);
  }

  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors || {}).map((e) => e.message);
    return new AppError('Validation failed.', 400, details);
  }

  if (err.type === 'entity.parse.failed') {
    return new AppError('Malformed JSON payload in request body.', 400);
  }

  return err;
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const normalized = normalizeMongooseError(err);
  const statusCode = normalized.statusCode || 500;
  const status = normalized.status || 'error';

  if (!env.isProduction) {
    console.error(`[Error] ${req.method} ${req.originalUrl} ->`, normalized);
  }

  const response = {
    success: false,
    status,
    message: normalized.isOperational
      ? normalized.message
      : 'Internal server error',
  };

  if (normalized.details) {
    response.details = normalized.details;
  }

  if (!env.isProduction && normalized.stack) {
    response.stack = normalized.stack;
  }

  res.status(statusCode).json(response);
};

module.exports = {
  AppError,
  notFoundHandler,
  errorHandler,
};
