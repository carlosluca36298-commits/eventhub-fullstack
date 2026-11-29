import { categoryRepository } from '../repositories/category.repository.js';
import { eventRepository } from '../repositories/event.repository.js';
import { AppError } from '../utils/appError.js';

export class CategoryService {
  async createCategory({ name, description, color, icon }) {
    const existing = await categoryRepository.findByName(name);
    if (existing) {
      throw new AppError(`La categoría '${name}' ya existe`, 400);
    }

    return await categoryRepository.create({
      name,
      description,
      color: color || '#3b82f6',
      icon: icon || 'tag'
    });
  }

  async getAllCategories() {
    return await categoryRepository.findAll();
  }

  async getCategoryById(id) {
    const category = await categoryRepository.findById(id);
    if (!category) {
      throw new AppError('Categoría no encontrada', 404);
    }
    return category;
  }

  async updateCategory(id, updateData) {
    const category = await categoryRepository.findById(id);
    if (!category) {
      throw new AppError('Categoría no encontrada', 404);
    }

    if (updateData.name && updateData.name.toLowerCase() !== category.name.toLowerCase()) {
      const duplicate = await categoryRepository.findByName(updateData.name);
      if (duplicate && duplicate._id.toString() !== id) {
        throw new AppError(`Ya existe una categoría con el nombre '${updateData.name}'`, 400);
      }
    }

    return await categoryRepository.update(id, updateData);
  }

  async deleteCategory(id) {
    const category = await categoryRepository.findById(id);
    if (!category) {
      throw new AppError('Categoría no encontrada', 404);
    }

    // Comprobación de integridad referencial: ¿hay eventos asignados a esta categoría?
    const associatedEventsCount = await eventRepository.countByCategory(id);
    if (associatedEventsCount > 0) {
      throw new AppError(
        `No se puede eliminar la categoría porque tiene ${associatedEventsCount} evento(s) asociado(s). Reasigna o elimina los eventos primero.`,
        400
      );
    }

    return await categoryRepository.delete(id);
  }
}

export const categoryService = new CategoryService();
