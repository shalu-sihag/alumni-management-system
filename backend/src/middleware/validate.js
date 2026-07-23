const AppError = require('../utils/AppError');

const validate = (schema) => (req, res, next) => {
  const errors = schema(req.body);

  if (errors.length > 0) {
    return next(new AppError(errors.join('. '), 400));
  }

  next();
};

const validateQuery = (schema) => (req, res, next) => {
  const errors = schema(req.query);

  if (errors.length > 0) {
    return next(new AppError(errors.join('. '), 400));
  }

  next();
};

module.exports = { validate, validateQuery };
