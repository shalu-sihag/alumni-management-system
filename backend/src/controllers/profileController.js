const profileService = require('../services/profileService');
const asyncHandler = require('../utils/asyncHandler');

const getProfile = asyncHandler(async (req, res) => {
  const data = await profileService.getProfile(req.user.id);

  res.status(200).json({
    success: true,
    data,
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const data = await profileService.updateProfile(req.user.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data,
  });
});

const getAlumniList = asyncHandler(async (req, res) => {
  const { alumni, pagination } = await profileService.getAlumniList(req.query);

  res.status(200).json({
    success: true,
    data: { alumni },
    pagination,
  });
});

const getAlumniById = asyncHandler(async (req, res) => {
  const alumni = await profileService.getAlumniById(req.params.id);

  res.status(200).json({
    success: true,
    data: { alumni },
  });
});

module.exports = {
  getProfile,
  updateProfile,
  getAlumniList,
  getAlumniById,
};
