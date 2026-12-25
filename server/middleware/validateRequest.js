const { AppError } = require('./errorHandler');

/**
 * Wraps a validator function `(req) => string[]` (array of error messages).
 * Passes a 400 AppError to Express error middleware if any messages exist.
 */
const validateRequest = (validatorFn) => (req, res, next) => {
  const errors = validatorFn(req) || [];
  if (errors.length > 0) {
    return next(new AppError('Request validation failed.', 400, errors));
  }
  return next();
};

module.exports = validateRequest;
