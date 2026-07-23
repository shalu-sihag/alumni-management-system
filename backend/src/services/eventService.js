const Event = require('../models/Event');
const EventRegistration = require('../models/EventRegistration');
const AppError = require('../utils/AppError');
const { getPagination, buildPaginationMeta } = require('../utils/pagination');

const mapUpdateData = (body) => {
  const data = {};

  if (body.title !== undefined) data.title = body.title.trim();
  if (body.description !== undefined) data.description = body.description?.trim() || null;
  if (body.event_date !== undefined) data.eventDate = body.event_date;
  if (body.venue !== undefined) data.venue = body.venue.trim();

  return data;
};

const getEvents = async (query) => {
  const { page, limit, offset } = getPagination(query);

  const filters = {
    eventDate: query.event_date || undefined,
    venue: query.venue?.trim() || undefined,
    limit,
    offset,
  };

  const { total, events } = await Event.findAll(filters);

  return {
    events,
    pagination: buildPaginationMeta(page, limit, total),
  };
};

const getEventById = async (eventId) => {
  const id = parseInt(eventId, 10);
  if (Number.isNaN(id) || id < 1) {
    throw new AppError('Invalid event ID', 400);
  }

  const event = await Event.findById(id);
  if (!event) {
    throw new AppError('Event not found', 404);
  }

  const registrationCount = await EventRegistration.countByEventId(id);

  return { ...event, registration_count: registrationCount };
};

const createEvent = async (userId, body) => {
  const event = await Event.create({
    title: body.title.trim(),
    description: body.description?.trim() || null,
    eventDate: body.event_date,
    venue: body.venue.trim(),
    createdBy: userId,
  });

  return event;
};

const updateEvent = async (eventId, body) => {
  const event = await getEventById(eventId);
  const updatedEvent = await Event.update(event.id, mapUpdateData(body));

  return updatedEvent;
};

const deleteEvent = async (eventId) => {
  const event = await getEventById(eventId);
  await Event.delete(event.id);
};

const registerForEvent = async (eventId, userId) => {
  const id = parseInt(eventId, 10);
  if (Number.isNaN(id) || id < 1) {
    throw new AppError('Invalid event ID', 400);
  }

  const event = await Event.findById(id);
  if (!event) {
    throw new AppError('Event not found', 404);
  }

  const existingRegistration = await EventRegistration.findByEventAndUser(id, userId);
  if (existingRegistration) {
    throw new AppError('You are already registered for this event', 409);
  }

  const registration = await EventRegistration.create(id, userId);

  return registration;
};

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
};
