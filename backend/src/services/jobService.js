const Job = require('../models/Job');
const JobApplication = require('../models/JobApplication');
const AppError = require('../utils/AppError');
const { getPagination, buildPaginationMeta } = require('../utils/pagination');

const mapUpdateData = (body) => {
  const data = {};

  if (body.title !== undefined) data.title = body.title.trim();
  if (body.description !== undefined) data.description = body.description.trim();
  if (body.company !== undefined) data.company = body.company.trim();
  if (body.location !== undefined) data.location = body.location.trim();
  if (body.type !== undefined) data.type = body.type;
  if (body.salary !== undefined) data.salary = body.salary?.trim() || null;
  if (body.requirements !== undefined) data.requirements = body.requirements?.trim() || null;

  return data;
};

const getJobs = async (query) => {
  const { page, limit, offset } = getPagination(query);

  const filters = {
    company: query.company?.trim() || undefined,
    location: query.location?.trim() || undefined,
    type: query.type || undefined,
    limit,
    offset,
  };

  const { total, jobs } = await Job.findAll(filters);

  return {
    jobs,
    pagination: buildPaginationMeta(page, limit, total),
  };
};

const getJobById = async (jobId) => {
  const id = parseInt(jobId, 10);
  if (Number.isNaN(id) || id < 1) {
    throw new AppError('Invalid job ID', 400);
  }

  const job = await Job.findById(id);
  if (!job) {
    throw new AppError('Job not found', 404);
  }

  const applicationCount = await JobApplication.countByJobId(id);

  return { ...job, application_count: applicationCount };
};

const createJob = async (userId, body) => {
  const job = await Job.create({
    title: body.title.trim(),
    description: body.description.trim(),
    company: body.company.trim(),
    location: body.location.trim(),
    type: body.type,
    salary: body.salary?.trim() || null,
    requirements: body.requirements?.trim() || null,
    postedBy: userId,
  });

  return job;
};

const updateJob = async (jobId, body) => {
  const job = await getJobById(jobId);
  const updatedJob = await Job.update(job.id, mapUpdateData(body));

  return updatedJob;
};

const deleteJob = async (jobId) => {
  const job = await getJobById(jobId);
  await Job.delete(job.id);
};

const applyForJob = async (jobId, userId, body) => {
  const id = parseInt(jobId, 10);
  if (Number.isNaN(id) || id < 1) {
    throw new AppError('Invalid job ID', 400);
  }

  const job = await Job.findById(id);
  if (!job) {
    throw new AppError('Job not found', 404);
  }

  const existingApplication = await JobApplication.findByJobAndUser(id, userId);
  if (existingApplication) {
    throw new AppError('You have already applied for this job', 409);
  }

  const application = await JobApplication.create({
    jobId: id,
    userId,
    coverLetter: body.cover_letter?.trim() || null,
    resumeUrl: body.resume_url?.trim() || null,
  });

  return application;
};

module.exports = {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  applyForJob,
};
