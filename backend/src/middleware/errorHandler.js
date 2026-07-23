const config = require('../config');

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  if (err.code === 'ER_DUP_ENTRY') {
    statusCode = 409;
    message = err.duplicateMessage || 'Duplicate entry. Resource already exists';
  }

  const status = err.status || (`${statusCode}`.startsWith('4') ? 'fail' : 'error');

  const response = {
    success: false,
    status,
    message,
  };

  if (config.env === 'development') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

module.exports = errorHandler;
