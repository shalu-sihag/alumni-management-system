const ProfileModel = require('../models/Profile');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const { getPagination, buildPaginationMeta } = require('../utils/pagination');
const { normalizeSkills } = require('../validators/profileValidator');

const { Profile, formatProfileRow, formatAlumniRow } = ProfileModel;

const formatUserProfile = (row, user) => {
  if (row) {
    return {
      user: {
        id: row.user_id,
        full_name: row.full_name,
        email: row.email,
        role: row.role,
        is_verified: Boolean(row.is_verified),
      },
      profile: formatProfileRow(row),
    };
  }

  return {
    user: {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      role: user.role,
      is_verified: Boolean(user.is_verified),
    },
    profile: null,
  };
};

const mapUpdateData = (body) => {
  const data = {};

  if (body.phone !== undefined) data.phone = body.phone?.trim() || null;
  if (body.department !== undefined) data.department = body.department?.trim() || null;
  if (body.graduation_year !== undefined) {
    data.graduationYear = body.graduation_year ? parseInt(body.graduation_year, 10) : null;
  }
  if (body.company !== undefined) data.company = body.company?.trim() || null;
  if (body.designation !== undefined) data.designation = body.designation?.trim() || null;
  if (body.location !== undefined) data.location = body.location?.trim() || null;
  if (body.bio !== undefined) data.bio = body.bio?.trim() || null;
  if (body.skills !== undefined) data.skills = normalizeSkills(body.skills);
  if (body.linkedin_url !== undefined) data.linkedinUrl = body.linkedin_url?.trim() || null;
  if (body.profile_picture !== undefined) {
    data.profilePicture = body.profile_picture?.trim() || null;
  }

  return data;
};

const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const profile = await Profile.findByUserId(userId);
  return formatUserProfile(profile, user);
};

const updateProfile = async (userId, body) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const data = mapUpdateData(body);
  const existingProfile = await Profile.findByUserId(userId);

  const profile = existingProfile
    ? await Profile.update(userId, data)
    : await Profile.create(userId, data);

  return formatUserProfile(profile, user);
};

const getAlumniList = async (query) => {
  const { page, limit, offset } = getPagination(query);

  const filters = {
    department: query.department?.trim() || undefined,
    company: query.company?.trim() || undefined,
    graduationYear: query.graduation_year
      ? parseInt(query.graduation_year, 10)
      : undefined,
    limit,
    offset,
  };

  const { total, rows } = await Profile.findAlumni(filters);

  return {
    alumni: rows.map(formatAlumniRow),
    pagination: buildPaginationMeta(page, limit, total),
  };
};

const getAlumniById = async (alumniId) => {
  const id = parseInt(alumniId, 10);
  if (Number.isNaN(id) || id < 1) {
    throw new AppError('Invalid alumni ID', 400);
  }

  const alumni = await Profile.findAlumniById(id);
  if (!alumni) {
    throw new AppError('Alumni not found', 404);
  }

  return formatAlumniRow(alumni);
};

module.exports = {
  getProfile,
  updateProfile,
  getAlumniList,
  getAlumniById,
};
