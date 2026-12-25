const { isValidObjectId } = require('./common.validator');

const ALLOWED_CATEGORIES = ['Beach', 'Mountain', 'City', 'Nature', 'Luxury', 'Culture'];
const ALLOWED_SORTS = ['rating', 'price-asc', 'price-desc', 'name', 'newest'];
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const validateListDestinations = (req) => {
  const errors = [];
  const { page, limit, category, sort } = req.query;

  if (page !== undefined) {
    const parsedPage = Number(page);
    if (!Number.isInteger(parsedPage) || parsedPage < 1) {
      errors.push('Query parameter "page" must be a positive integer.');
    }
  }

  if (limit !== undefined) {
    const parsedLimit = Number(limit);
    if (!Number.isInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > 50) {
      errors.push('Query parameter "limit" must be an integer between 1 and 50.');
    }
  }

  if (category !== undefined && category !== '' && !ALLOWED_CATEGORIES.includes(category)) {
    errors.push(`Query parameter "category" must be one of: ${ALLOWED_CATEGORIES.join(', ')}.`);
  }

  if (sort !== undefined && sort !== '' && !ALLOWED_SORTS.includes(sort)) {
    errors.push(`Query parameter "sort" must be one of: ${ALLOWED_SORTS.join(', ')}.`);
  }

  return errors;
};

const validateFeaturedDestinations = (req) => {
  const errors = [];
  const { limit } = req.query;

  if (limit !== undefined) {
    const parsedLimit = Number(limit);
    if (!Number.isInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > 20) {
      errors.push('Query parameter "limit" must be an integer between 1 and 20.');
    }
  }

  return errors;
};

const validateDestinationId = (req) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return [`Invalid destination ID format: "${id}".`];
  }
  return [];
};

const validateDestinationSlug = (req) => {
  const slug = (req.params.slug || '').trim().toLowerCase();
  if (!slug || !SLUG_REGEX.test(slug)) {
    return [`Invalid destination slug format: "${req.params.slug}".`];
  }
  return [];
};

module.exports = {
  validateListDestinations,
  validateFeaturedDestinations,
  validateDestinationId,
  validateDestinationSlug,
};
