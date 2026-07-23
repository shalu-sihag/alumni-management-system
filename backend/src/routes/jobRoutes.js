const express = require('express');
const jobController = require('../controllers/jobController');
const { protect, restrictTo } = require('../middleware/authMiddleware');
const { authorizeJobOwnerOrAdmin } = require('../middleware/jobMiddleware');
const { validate, validateQuery } = require('../middleware/validate');
const {
  createJobSchema,
  updateJobSchema,
  jobListQuerySchema,
  applyJobSchema,
} = require('../validators/jobValidator');

const router = express.Router();

router.get('/', validateQuery(jobListQuerySchema), jobController.getJobs);
router.get('/:id', jobController.getJobById);

router.post(
  '/',
  protect,
  restrictTo('alumni'),
  validate(createJobSchema),
  jobController.createJob
);

router.post(
  '/:id/apply',
  protect,
  restrictTo('student'),
  validate(applyJobSchema),
  jobController.applyForJob
);

router.put(
  '/:id',
  protect,
  authorizeJobOwnerOrAdmin,
  validate(updateJobSchema),
  jobController.updateJob
);

router.delete(
  '/:id',
  protect,
  authorizeJobOwnerOrAdmin,
  jobController.deleteJob
);

module.exports = router;
