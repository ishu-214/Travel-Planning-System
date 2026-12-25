const { isValidObjectId } = require('./common.validator');

const ALLOWED_TYPES = [
  'Luxury Hotel',
  'Boutique Hotel',
  'Resort & Spa',
  'Mountain Lodge',
  'Eco Resort',
  'City Hotel',
  'Overwater Villa',
  'Apartment Suite',
];
const ALLOWED_SORTS = ['rating', 'price-asc', 'price-desc', 'name', 'stars'];

const validateHotelQuery = (req) => {
  const errors = [];
  const { page, limit, minPrice, maxPrice, minRating, type, sort, destinationId } = req.query;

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

  if (minRating !== undefined && minRating !== '') {
    const r = Number(minRating);
    if (!Number.isFinite(r) || r < 0 || r > 5) {
      errors.push('Query parameter "minRating" must be a number between 0 and 5.');
    }
  }

  if (type !== undefined && type !== '' && !ALLOWED_TYPES.includes(type)) {
    errors.push(`Query parameter "type" must be one of: ${ALLOWED_TYPES.join(', ')}.`);
  }

  if (sort !== undefined && sort !== '' && !ALLOWED_SORTS.includes(sort)) {
    errors.push(`Query parameter "sort" must be one of: ${ALLOWED_SORTS.join(', ')}.`);
  }

  if (destinationId !== undefined && destinationId !== '' && !isValidObjectId(destinationId)) {
    errors.push(`Invalid "destinationId" format: "${destinationId}".`);
  }

  return errors;
};

const validateHotelId = (req) => {
  if (!isValidObjectId(req.params.id)) {
    return [`Invalid hotel ID format: "${req.params.id}".`];
  }
  return [];
};

const validateDestinationIdParam = (req) => {
  const errors = [];
  if (!isValidObjectId(req.params.destinationId)) {
    errors.push(`Invalid destination ID format: "${req.params.destinationId}".`);
  }
  return [...errors, ...validateHotelQuery(req)];
};

module.exports = {
  validateHotelQuery,
  validateHotelId,
  validateDestinationIdParam,
};
