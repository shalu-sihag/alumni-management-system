const jobService = require('../services/jobService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const getJobs = asyncHandler(async (req, res) => {
  const { jobs, pagination } = await jobService.getJobs(req.query);

  sendSuccess(res, {
    message: 'Jobs retrieved successfully',
    data: { jobs, pagination },
  });
});

const getJobById = asyncHandler(async (req, res) => {
  const job = await jobService.getJobById(req.params.id);

  sendSuccess(res, {
    message: 'Job retrieved successfully',
    data: { job },
  });
});

const createJob = asyncHandler(async (req, res) => {
  const job = await jobService.createJob(req.user.id, req.body);

  sendSuccess(res, {
    statusCode: 201,
    message: 'Job posted successfully',
    data: { job },
  });
});

const updateJob = asyncHandler(async (req, res) => {
  const job = await jobService.updateJob(req.params.id, req.body);

  sendSuccess(res, {
    message: 'Job updated successfully',
    data: { job },
  });
});

const deleteJob = asyncHandler(async (req, res) => {
  await jobService.deleteJob(req.params.id);

  sendSuccess(res, {
    message: 'Job deleted successfully',
    data: {},
  });
});

const applyForJob = asyncHandler(async (req, res) => {
  const application = await jobService.applyForJob(req.params.id, req.user.id, req.body);

  sendSuccess(res, {
    statusCode: 201,
    message: 'Application submitted successfully',
    data: { application },
  });
});

module.exports = {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  applyForJob,
};
