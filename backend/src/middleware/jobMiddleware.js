const Job = require('../models/Job');
const AppError = require('../utils/AppError');

const authorizeJobOwnerOrAdmin = async (req, res, next) => {
  try {
    const jobId = parseInt(req.params.id, 10);
    if (Number.isNaN(jobId) || jobId < 1) {
      return next(new AppError('Invalid job ID', 400));
    }

    const job = await Job.findRawById(jobId);
    if (!job) {
      return next(new AppError('Job not found', 404));
    }

    const isAdmin = req.user.role === 'admin';
    const isOwner = job.posted_by === req.user.id;

    if (!isAdmin && !isOwner) {
      return next(new AppError('Not authorized to modify this job', 403));
    }

    req.job = job;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { authorizeJobOwnerOrAdmin };
