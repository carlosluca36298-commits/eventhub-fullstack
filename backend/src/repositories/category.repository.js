import { Category } from '../models/Category.js';

export class CategoryRepository {
  async create(categoryData) {
    return await Category.create(categoryData);
  }

  async findAll() {
    return await Category.find().sort({ name: 1 }).exec();
  }

  async findById(id) {
    return await Category.findById(id).exec();
  }

  async findByName(name) {
    return await Category.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } }).exec();
  }

  async update(id, updateData) {
    return await Category.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    }).exec();
  }

  async delete(id) {
    return await Category.findByIdAndDelete(id).exec();
  }

  async count() {
    return await Category.countDocuments().exec();
  }
}

export const categoryRepository = new CategoryRepository();
