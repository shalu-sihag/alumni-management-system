const express = require('express');
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const eventRoutes = require('./eventRoutes');
const jobRoutes = require('./jobRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/events', eventRoutes);
router.use('/jobs', jobRoutes);

router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Alumni Management System API is running',
  });
});

module.exports = router;
