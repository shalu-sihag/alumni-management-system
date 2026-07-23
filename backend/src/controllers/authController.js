const authService = require('../services/authService');
const asyncHandler = require('../utils/asyncHandler');
const config = require('../config');

const setTokenCookie = (res, token) => {
  res.cookie(config.jwt.cookieName, token, {
    httpOnly: true,
    secure: config.env === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const register = asyncHandler(async (req, res) => {
  const { full_name, email, password, role } = req.body;

  const { user, token } = await authService.register({
    fullName: full_name.trim(),
    email: email.trim().toLowerCase(),
    password,
    role: role || 'student',
  });

  setTokenCookie(res, token);

  res.status(201).json({
    success: true,
    message: 'Registration successful',
    data: { user, token },
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const { user, token } = await authService.login({
    email: email.trim().toLowerCase(),
    password,
  });

  setTokenCookie(res, token);

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: { user, token },
  });
});

const logout = asyncHandler(async (req, res) => {
  res.clearCookie(config.jwt.cookieName, {
    httpOnly: true,
    secure: config.env === 'production',
    sameSite: 'strict',
  });

  res.status(200).json({
    success: true,
    message: 'Logout successful',
  });
});

const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user.id);

  res.status(200).json({
    success: true,
    data: { user },
  });
});

module.exports = {
  register,
  login,
  logout,
  getMe,
};
