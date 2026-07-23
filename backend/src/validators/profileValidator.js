const URL_REGEX = /^https?:\/\/.+/;
const CURRENT_YEAR = new Date().getFullYear();

const normalizeSkills = (skills) => {
  if (skills === undefined || skills === null) return undefined;

  if (Array.isArray(skills)) {
    return skills.map((skill) => String(skill).trim()).filter(Boolean);
  }

  if (typeof skills === 'string') {
    return skills
      .split(',')
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  return null;
};

const updateProfileSchema = (body) => {
  const errors = [];
  const {
    phone,
    department,
    graduation_year,
    company,
    designation,
    location,
    bio,
    skills,
    linkedin_url,
    profile_picture,
  } = body;

  const hasField = [
    phone,
    department,
    graduation_year,
    company,
    designation,
    location,
    bio,
    skills,
    linkedin_url,
    profile_picture,
  ].some((field) => field !== undefined);

  if (!hasField) {
    errors.push('At least one profile field is required to update');
  }

  if (phone !== undefined && phone !== null && phone !== '') {
    if (typeof phone !== 'string' || phone.trim().length < 7 || phone.trim().length > 20) {
      errors.push('Phone must be between 7 and 20 characters');
    }
  }

  if (department !== undefined && department !== null && department !== '') {
    if (typeof department !== 'string' || department.trim().length > 255) {
      errors.push('Department must be a string up to 255 characters');
    }
  }

  if (graduation_year !== undefined && graduation_year !== null && graduation_year !== '') {
    const year = parseInt(graduation_year, 10);
    if (Number.isNaN(year) || year < 1950 || year > CURRENT_YEAR + 10) {
      errors.push(`Graduation year must be between 1950 and ${CURRENT_YEAR + 10}`);
    }
  }

  if (company !== undefined && company !== null && company !== '') {
    if (typeof company !== 'string' || company.trim().length > 255) {
      errors.push('Company must be a string up to 255 characters');
    }
  }

  if (designation !== undefined && designation !== null && designation !== '') {
    if (typeof designation !== 'string' || designation.trim().length > 255) {
      errors.push('Designation must be a string up to 255 characters');
    }
  }

  if (location !== undefined && location !== null && location !== '') {
    if (typeof location !== 'string' || location.trim().length > 255) {
      errors.push('Location must be a string up to 255 characters');
    }
  }

  if (bio !== undefined && bio !== null && bio !== '') {
    if (typeof bio !== 'string' || bio.length > 2000) {
      errors.push('Bio must be a string up to 2000 characters');
    }
  }

  if (skills !== undefined && skills !== null && skills !== '') {
    const normalized = normalizeSkills(skills);
    if (!normalized || normalized.length === 0) {
      errors.push('Skills must be a non-empty array or comma-separated string');
    }
  }

  if (linkedin_url !== undefined && linkedin_url !== null && linkedin_url !== '') {
    if (typeof linkedin_url !== 'string' || !URL_REGEX.test(linkedin_url.trim())) {
      errors.push('LinkedIn URL must be a valid URL starting with http:// or https://');
    }
  }

  if (profile_picture !== undefined && profile_picture !== null && profile_picture !== '') {
    if (typeof profile_picture !== 'string' || profile_picture.trim().length > 500) {
      errors.push('Profile picture must be a string up to 500 characters');
    }
  }

  return errors;
};

const alumniListQuerySchema = (query) => {
  const errors = [];
  const { department, company, graduation_year, page, limit } = query;

  if (department !== undefined && typeof department !== 'string') {
    errors.push('Department filter must be a string');
  }

  if (company !== undefined && typeof company !== 'string') {
    errors.push('Company filter must be a string');
  }

  if (graduation_year !== undefined && graduation_year !== '') {
    const year = parseInt(graduation_year, 10);
    if (Number.isNaN(year) || year < 1950 || year > CURRENT_YEAR + 10) {
      errors.push(`Graduation year filter must be between 1950 and ${CURRENT_YEAR + 10}`);
    }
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
  updateProfileSchema,
  alumniListQuerySchema,
  normalizeSkills,
};
