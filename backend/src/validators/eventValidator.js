const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const isValidDate = (dateString) => {
  if (!DATE_REGEX.test(dateString)) return false;
  const date = new Date(dateString);
  return !Number.isNaN(date.getTime());
};

const createEventSchema = (body) => {
  const errors = [];
  const { title, description, event_date, venue } = body;

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    errors.push('Title is required and must be at least 3 characters');
  }

  if (title && title.trim().length > 255) {
    errors.push('Title must not exceed 255 characters');
  }

  if (description !== undefined && description !== null && description !== '') {
    if (typeof description !== 'string' || description.length > 5000) {
      errors.push('Description must be a string up to 5000 characters');
    }
  }

  if (!event_date || !isValidDate(event_date)) {
    errors.push('Event date is required and must be in YYYY-MM-DD format');
  }

  if (!venue || typeof venue !== 'string' || venue.trim().length < 2) {
    errors.push('Venue is required and must be at least 2 characters');
  }

  if (venue && venue.trim().length > 255) {
    errors.push('Venue must not exceed 255 characters');
  }

  return errors;
};

const updateEventSchema = (body) => {
  const errors = [];
  const { title, description, event_date, venue } = body;

  const hasField = [title, description, event_date, venue].some(
    (field) => field !== undefined
  );

  if (!hasField) {
    errors.push('At least one field is required to update');
  }

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length < 3) {
      errors.push('Title must be at least 3 characters');
    }
    if (title.trim().length > 255) {
      errors.push('Title must not exceed 255 characters');
    }
  }

  if (description !== undefined && description !== null && description !== '') {
    if (typeof description !== 'string' || description.length > 5000) {
      errors.push('Description must be a string up to 5000 characters');
    }
  }

  if (event_date !== undefined && !isValidDate(event_date)) {
    errors.push('Event date must be in YYYY-MM-DD format');
  }

  if (venue !== undefined) {
    if (typeof venue !== 'string' || venue.trim().length < 2) {
      errors.push('Venue must be at least 2 characters');
    }
    if (venue.trim().length > 255) {
      errors.push('Venue must not exceed 255 characters');
    }
  }

  return errors;
};

const eventListQuerySchema = (query) => {
  const errors = [];
  const { event_date, venue, page, limit } = query;

  if (event_date !== undefined && event_date !== '' && !isValidDate(event_date)) {
    errors.push('Event date filter must be in YYYY-MM-DD format');
  }

  if (venue !== undefined && typeof venue !== 'string') {
    errors.push('Venue filter must be a string');
  }

  if (page !== undefined && page !== '') {
    const pageNum = parseInt(page, 10);
    if (Number.isNaN(pageNum) || pageNum < 1) {
      errors.push('Page must be a positive integer');
    }
  }

  if (limit !== undefined && limit !== '') {
    const limitNum = parseInt(limit, 10);
    if (Number.isNaN(limitNum) || limitNum < 1) {
      errors.push('Limit must be a positive integer');
    }
  }

  return errors;
};

module.exports = {
  createEventSchema,
  updateEventSchema,
  eventListQuerySchema,
};
