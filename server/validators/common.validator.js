const mongoose = require('mongoose');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0;

const isPositiveNumber = (value) =>
  typeof value === 'number' && Number.isFinite(value) && value > 0;

const isValidEmail = (value) =>
  typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

module.exports = {
  isValidObjectId,
  isNonEmptyString,
  isPositiveNumber,
  isValidEmail,
};
