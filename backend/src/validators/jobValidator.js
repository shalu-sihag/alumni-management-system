const VALID_JOB_TYPES = ['job', 'internship'];
const URL_REGEX = /^https?:\/\/.+/;

const createJobSchema = (body) => {
  const errors = [];
  const { title, description, company, location, type, salary, requirements } = body;

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    errors.push('Title is required and must be at least 3 characters');
  }

  if (title && title.trim().length > 255) {
    errors.push('Title must not exceed 255 characters');
  }

  if (!description || typeof description !== 'string' || description.trim().length < 10) {
    errors.push('Description is required and must be at least 10 characters');
  }

  if (description && description.length > 5000) {
    errors.push('Description must not exceed 5000 characters');
  }

  if (!company || typeof company !== 'string' || company.trim().length < 2) {
    errors.push('Company is required and must be at least 2 characters');
  }

  if (company && company.trim().length > 255) {
    errors.push('Company must not exceed 255 characters');
  }

  if (!location || typeof location !== 'string' || location.trim().length < 2) {
    errors.push('Location is required and must be at least 2 characters');
  }

  if (location && location.trim().length > 255) {
    errors.push('Location must not exceed 255 characters');
  }

  if (!type || !VALID_JOB_TYPES.includes(type)) {
    errors.push(`Type is required and must be one of: ${VALID_JOB_TYPES.join(', ')}`);
  }

  if (salary !== undefined && salary !== null && salary !== '') {
    if (typeof salary !== 'string' || salary.trim().length > 100) {
      errors.push('Salary must be a string up to 100 characters');
    }
  }

  if (requirements !== undefined && requirements !== null && requirements !== '') {
    if (typeof requirements !== 'string' || requirements.length > 5000) {
      errors.push('Requirements must be a string up to 5000 characters');
    }
  }

  return errors;
};

const updateJobSchema = (body) => {
  const errors = [];
  const { title, description, company, location, type, salary, requirements } = body;

  const hasField = [title, description, company, location, type, salary, requirements].some(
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

  if (description !== undefined) {
    if (typeof description !== 'string' || description.trim().length < 10) {
      errors.push('Description must be at least 10 characters');
    }
    if (description.length > 5000) {
      errors.push('Description must not exceed 5000 characters');
    }
  }

  if (company !== undefined) {
    if (typeof company !== 'string' || company.trim().length < 2) {
      errors.push('Company must be at least 2 characters');
    }
    if (company.trim().length > 255) {
      errors.push('Company must not exceed 255 characters');
    }
  }

  if (location !== undefined) {
    if (typeof location !== 'string' || location.trim().length < 2) {
      errors.push('Location must be at least 2 characters');
    }
    if (location.trim().length > 255) {
      errors.push('Location must not exceed 255 characters');
    }
  }

  if (type !== undefined && !VALID_JOB_TYPES.includes(type)) {
    errors.push(`Type must be one of: ${VALID_JOB_TYPES.join(', ')}`);
  }

  if (salary !== undefined && salary !== null && salary !== '') {
    if (typeof salary !== 'string' || salary.trim().length > 100) {
      errors.push('Salary must be a string up to 100 characters');
    }
  }

  if (requirements !== undefined && requirements !== null && requirements !== '') {
    if (typeof requirements !== 'string' || requirements.length > 5000) {
      errors.push('Requirements must be a string up to 5000 characters');
    }
  }

  return errors;
};

const jobListQuerySchema = (query) => {
  const errors = [];
  const { company, location, type, page, limit } = query;

  if (company !== undefined && typeof company !== 'string') {
    errors.push('Company filter must be a string');
  }

  if (location !== undefined && typeof location !== 'string') {
    errors.push('Location filter must be a string');
  }

  if (type !== undefined && type !== '' && !VALID_JOB_TYPES.includes(type)) {
    errors.push(`Type filter must be one of: ${VALID_JOB_TYPES.join(', ')}`);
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

const applyJobSchema = (body) => {
  const errors = [];
  const { cover_letter, resume_url } = body;

  if (cover_letter !== undefined && cover_letter !== null && cover_letter !== '') {
    if (typeof cover_letter !== 'string' || cover_letter.length > 2000) {
      errors.push('Cover letter must be a string up to 2000 characters');
    }
  }

  if (resume_url !== undefined && resume_url !== null && resume_url !== '') {
    if (typeof resume_url !== 'string' || !URL_REGEX.test(resume_url.trim())) {
      errors.push('Resume URL must be a valid URL starting with http:// or https://');
    }
  }

  return errors;
};

module.exports = {
  createJobSchema,
  updateJobSchema,
  jobListQuerySchema,
  applyJobSchema,
  VALID_JOB_TYPES,
};
