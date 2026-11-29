import { Event } from '../models/Event.js';

export class EventRepository {
  async create(eventData) {
    const event = await Event.create(eventData);
    return await this.findById(event._id);
  }

  async findAll(filter = {}, sort = { date: 1 }, skip = 0, limit = 50) {
    return await Event.find(filter)
      .populate('category', 'name color icon description')
      .populate('organizer', 'name email role')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .exec();
  }

  async count(filter = {}) {
    return await Event.countDocuments(filter).exec();
  }

  async findById(id) {
    return await Event.findById(id)
      .populate('category', 'name color icon description')
      .populate('organizer', 'name email role')
      .exec();
  }

  async findByOrganizer(organizerId) {
    return await Event.find({ organizer: organizerId })
      .populate('category', 'name color icon description')
      .populate('organizer', 'name email role')
      .sort({ createdAt: -1 })
      .exec();
  }

  async update(id, updateData) {
    return await Event.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    })
      .populate('category', 'name color icon description')
      .populate('organizer', 'name email role')
      .exec();
  }

  async delete(id) {
    return await Event.findByIdAndDelete(id).exec();
  }

  async countByCategory(categoryId) {
    return await Event.countDocuments({ category: categoryId }).exec();
  }
}

export const eventRepository = new EventRepository();
