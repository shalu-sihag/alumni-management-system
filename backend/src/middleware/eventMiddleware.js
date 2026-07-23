const Event = require('../models/Event');
const AppError = require('../utils/AppError');

const authorizeEventOwnerOrAdmin = async (req, res, next) => {
  try {
    const eventId = parseInt(req.params.id, 10);
    if (Number.isNaN(eventId) || eventId < 1) {
      return next(new AppError('Invalid event ID', 400));
    }

    const event = await Event.findRawById(eventId);
    if (!event) {
      return next(new AppError('Event not found', 404));
    }

    const isAdmin = req.user.role === 'admin';
    const isCreator = event.created_by === req.user.id;

    if (!isAdmin && !isCreator) {
      return next(new AppError('Not authorized to modify this event', 403));
    }

    req.event = event;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { authorizeEventOwnerOrAdmin };
