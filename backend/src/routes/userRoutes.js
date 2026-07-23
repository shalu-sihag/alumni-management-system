const express = require('express');
const profileController = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');
const { validate, validateQuery } = require('../middleware/validate');
const {
  updateProfileSchema,
  alumniListQuerySchema,
} = require('../validators/profileValidator');

const router = express.Router();

router.use(protect);

router.get('/profile', profileController.getProfile);
router.put('/profile', validate(updateProfileSchema), profileController.updateProfile);
router.get('/alumni', validateQuery(alumniListQuerySchema), profileController.getAlumniList);
router.get('/alumni/:id', profileController.getAlumniById);

module.exports = router;
