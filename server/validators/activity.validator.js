const { isValidObjectId } = require('./common.validator');

const ALLOWED_CATEGORIES = [
  'Sightseeing',
  'Culture',
  'Adventure',
  'Food & Drink',
  'Wellness',
  'Cruises',
  'Nature',
  'Shopping',
];
const ALLOWED_SORTS = ['rating', 'price-asc', 'price-desc', 'title'];

const validateActivityQuery = (req) => {
  const errors = [];
  const { page, limit, minPrice, maxPrice, category, sort, destinationId } = req.query;

  if (page !== undefined) {
    const p = Number(page);
    if (!Number.isInteger(p) || p < 1) {
      errors.push('Query parameter "page" must be a positive integer.');
    }
  }

  if (limit !== undefined) {
    const l = Number(limit);
    if (!Number.isInteger(l) || l < 1 || l > 50) {
      errors.push('Query parameter "limit" must be an integer between 1 and 50.');
    }
  }

  if (minPrice !== undefined && minPrice !== '') {
    const v = Number(minPrice);
    if (!Number.isFinite(v) || v < 0) {
      errors.push('Query parameter "minPrice" must be a non-negative number.');
    }
  }

  if (maxPrice !== undefined && maxPrice !== '') {
    const v = Number(maxPrice);
    if (!Number.isFinite(v) || v < 0) {
      errors.push('Query parameter "maxPrice" must be a non-negative number.');
    }
  }

  if (
    minPrice !== undefined &&
    maxPrice !== undefined &&
    minPrice !== '' &&
    maxPrice !== '' &&
    Number(minPrice) > Number(maxPrice)
  ) {
    errors.push('Query parameter "minPrice" cannot be greater than "maxPrice".');
  }

  if (category !== undefined && category !== '' && !ALLOWED_CATEGORIES.includes(category)) {
    errors.push(`Query parameter "category" must be one of: ${ALLOWED_CATEGORIES.join(', ')}.`);
  }

  if (sort !== undefined && sort !== '' && !ALLOWED_SORTS.includes(sort)) {
    errors.push(`Query parameter "sort" must be one of: ${ALLOWED_SORTS.join(', ')}.`);
  }

  if (destinationId !== undefined && destinationId !== '' && !isValidObjectId(destinationId)) {
    errors.push(`Invalid "destinationId" format: "${destinationId}".`);
  }

  return errors;
};

const validateActivityId = (req) => {
  if (!isValidObjectId(req.params.id)) {
    return [`Invalid activity ID format: "${req.params.id}".`];
  }
  return [];
};

const validateDestinationIdParam = (req) => {
  const errors = [];
  if (!isValidObjectId(req.params.destinationId)) {
    errors.push(`Invalid destination ID format: "${req.params.destinationId}".`);
  }
  return [...errors, ...validateActivityQuery(req)];
};

module.exports = {
  validateActivityQuery,
  validateActivityId,
  validateDestinationIdParam,
};
