const express = require('express');
const eventController = require('../controllers/eventController');
const { protect, restrictTo } = require('../middleware/authMiddleware');
const { authorizeEventOwnerOrAdmin } = require('../middleware/eventMiddleware');
const { validate, validateQuery } = require('../middleware/validate');
const {
  createEventSchema,
  updateEventSchema,
  eventListQuerySchema,
} = require('../validators/eventValidator');

const router = express.Router();

router.get('/', validateQuery(eventListQuerySchema), eventController.getEvents);
router.get('/:id', eventController.getEventById);

router.post(
  '/',
  protect,
  restrictTo('alumni'),
  validate(createEventSchema),
  eventController.createEvent
);

router.post(
  '/:id/register',
  protect,
  restrictTo('student', 'alumni'),
  eventController.registerForEvent
);

router.put(
  '/:id',
  protect,
  authorizeEventOwnerOrAdmin,
  validate(updateEventSchema),
  eventController.updateEvent
);

router.delete(
  '/:id',
  protect,
  authorizeEventOwnerOrAdmin,
  eventController.deleteEvent
);

module.exports = router;
