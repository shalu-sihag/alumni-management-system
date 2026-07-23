const eventService = require('../services/eventService');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const getEvents = asyncHandler(async (req, res) => {
  const { events, pagination } = await eventService.getEvents(req.query);

  sendSuccess(res, {
    message: 'Events retrieved successfully',
    data: { events, pagination },
  });
});

const getEventById = asyncHandler(async (req, res) => {
  const event = await eventService.getEventById(req.params.id);

  sendSuccess(res, {
    message: 'Event retrieved successfully',
    data: { event },
  });
});

const createEvent = asyncHandler(async (req, res) => {
  const event = await eventService.createEvent(req.user.id, req.body);

  sendSuccess(res, {
    statusCode: 201,
    message: 'Event created successfully',
    data: { event },
  });
});

const updateEvent = asyncHandler(async (req, res) => {
  const event = await eventService.updateEvent(req.params.id, req.body);

  sendSuccess(res, {
    message: 'Event updated successfully',
    data: { event },
  });
});

const deleteEvent = asyncHandler(async (req, res) => {
  await eventService.deleteEvent(req.params.id);

  sendSuccess(res, {
    message: 'Event deleted successfully',
    data: {},
  });
});

const registerForEvent = asyncHandler(async (req, res) => {
  const registration = await eventService.registerForEvent(req.params.id, req.user.id);

  sendSuccess(res, {
    statusCode: 201,
    message: 'Registered for event successfully',
    data: { registration },
  });
});

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
};
