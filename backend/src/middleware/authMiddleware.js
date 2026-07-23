const AppError = require('../utils/AppError');
const User = require('../models/User');
const { verifyToken } = require('../utils/jwt');
const config = require('../config');

const protect = async (req, res, next) => {
  try {
    let token;

    if (req.cookies && req.cookies[config.jwt.cookieName]) {
      token = req.cookies[config.jwt.cookieName];
    } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new AppError('Not authorized. Please log in', 401));
    }

    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id);

    if (!user) {
      return next(new AppError('User belonging to this token no longer exists', 401));
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new AppError('Invalid or expired token. Please log in again', 401));
    }
    next(error);
  }
};

const restrictTo = (...roles) => (req, res, next) => {
  if (!req.user) {
    return next(new AppError('Not authorized. Please log in', 401));
  }

  if (!roles.includes(req.user.role)) {
    return next(new AppError('You do not have permission to perform this action', 403));
  }

  next();
};

module.exports = { protect, restrictTo };