import { eventRepository } from '../repositories/event.repository.js';
import { categoryRepository } from '../repositories/category.repository.js';
import { AppError } from '../utils/appError.js';

export class EventService {
  async createEvent(eventData, userId) {
    // 1. Validar que la categoría exista
    const categoryExists = await categoryRepository.findById(eventData.category);
    if (!categoryExists) {
      throw new AppError('La categoría seleccionada no existe', 404);
    }

    // 2. Asociar el creador (organizer)
    const newEventData = {
      ...eventData,
      organizer: userId
    };

    return await eventRepository.create(newEventData);
  }

  async getEvents({ category, search, startDate, endDate, page = 1, limit = 12 }) {
    const filter = {};

    // Filtrar por categoría
    if (category) {
      filter.category = category;
    }

    // Búsqueda por texto en título o ubicación
    if (search && search.trim() !== '') {
      filter.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { location: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } }
      ];
    }

    // Filtrar por rango de fechas
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) {
        filter.date.$gte = new Date(startDate);
      }
      if (endDate) {
        filter.date.$lte = new Date(endDate);
      }
    }

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, parseInt(limit, 10));
    const skip = (pageNum - 1) * limitNum;

    const [events, total] = await Promise.all([
      eventRepository.findAll(filter, { date: 1 }, skip, limitNum),
      eventRepository.count(filter)
    ]);

    return {
      events,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum) || 1
      }
    };
  }

  async getEventById(id) {
    const event = await eventRepository.findById(id);
    if (!event) {
      throw new AppError('Evento no encontrado', 404);
    }
    return event;
  }

  async getMyEvents(userId) {
    return await eventRepository.findByOrganizer(userId);
  }

  async updateEvent(id, updateData, userId, userRole) {
    const event = await eventRepository.findById(id);
    if (!event) {
      throw new AppError('Evento no encontrado', 404);
    }

    // Comprobar pertenencia: solo el creador o un admin puede modificar
    const isOwner = event.organizer._id.toString() === userId.toString();
    const isAdmin = userRole === 'admin';
    if (!isOwner && !isAdmin) {
      throw new AppError('No tienes permisos para modificar este evento (solo el creador o admin)', 403);
    }

    // Si se actualiza la categoría, validar su existencia
    if (updateData.category) {
      const categoryExists = await categoryRepository.findById(updateData.category);
      if (!categoryExists) {
        throw new AppError('La categoría seleccionada no existe', 404);
      }
    }

    return await eventRepository.update(id, updateData);
  }

  async deleteEvent(id, userId, userRole) {
    const event = await eventRepository.findById(id);
    if (!event) {
      throw new AppError('Evento no encontrado', 404);
    }

    // Comprobar pertenencia: solo el creador o un admin puede eliminar
    const isOwner = event.organizer._id.toString() === userId.toString();
    const isAdmin = userRole === 'admin';
    if (!isOwner && !isAdmin) {
      throw new AppError('No tienes permisos para eliminar este evento (solo el creador o admin)', 403);
    }

    await eventRepository.delete(id);
    return { message: 'Evento eliminado correctamente' };
  }
}

export const eventService = new EventService();
