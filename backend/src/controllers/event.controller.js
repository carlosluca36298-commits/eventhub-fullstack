import { eventService } from '../services/event.service.js';

export class EventController {
  async create(req, res, next) {
    try {
      const newEvent = await eventService.createEvent(req.body, req.user.id);
      res.status(201).json({
        success: true,
        message: 'Evento creado exitosamente',
        data: newEvent
      });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req, res, next) {
    try {
      const result = await eventService.getEvents(req.query);
      res.status(200).json({
        success: true,
        count: result.events.length,
        pagination: result.pagination,
        data: result.events
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const event = await eventService.getEventById(req.params.id);
      res.status(200).json({
        success: true,
        data: event
      });
    } catch (error) {
      next(error);
    }
  }

  async getMyEvents(req, res, next) {
    try {
      const events = await eventService.getMyEvents(req.user.id);
      res.status(200).json({
        success: true,
        count: events.length,
        data: events
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const updated = await eventService.updateEvent(
        req.params.id,
        req.body,
        req.user.id,
        req.user.role
      );
      res.status(200).json({
        success: true,
        message: 'Evento actualizado exitosamente',
        data: updated
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await eventService.deleteEvent(
        req.params.id,
        req.user.id,
        req.user.role
      );
      res.status(200).json({
        success: true,
        message: result.message
      });
    } catch (error) {
      next(error);
    }
  }
}

export const eventController = new EventController();
