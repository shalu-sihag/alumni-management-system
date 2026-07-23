const bcrypt = require('bcryptjs');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const { signToken } = require('../utils/jwt');

const SALT_ROUNDS = 12;

const formatUser = (user) => ({
  id: user.id,
  full_name: user.full_name,
  email: user.email,
  role: user.role,
  is_verified: Boolean(user.is_verified),
  created_at: user.created_at,
  updated_at: user.updated_at,
});

const register = async ({ fullName, email, password, role = 'student' }) => {
  const existingUser = await User.findByEmail(email);
  if (existingUser) {
    throw new AppError('Email is already registered', 409);
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({
    fullName,
    email,
    password: hashedPassword,
    role,
  });

  const token = signToken({ id: user.id, role: user.role });

  return { user: formatUser(user), token };
};

const login = async ({ email, password }) => {
  const user = await User.findByEmail(email);
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = signToken({ id: user.id, role: user.role });

  return { user: formatUser(user), token };
};

const getCurrentUser = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  return formatUser(user);
};

module.exports = {
  register,
  login,
  getCurrentUser,
};
