import { Router } from 'express';
import { categoryController } from '../controllers/category.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import {
  createCategorySchema,
  updateCategorySchema,
  categoryIdParamSchema
} from '../validations/category.validation.js';

const router = Router();

// Rutas públicas
router.get('/', (req, res, next) => categoryController.getAll(req, res, next));
router.get('/:id', validate(categoryIdParamSchema), (req, res, next) => categoryController.getById(req, res, next));

// Rutas protegidas por JWT
router.post('/', protect, validate(createCategorySchema), (req, res, next) => categoryController.create(req, res, next));
router.put('/:id', protect, validate(updateCategorySchema), (req, res, next) => categoryController.update(req, res, next));
router.delete('/:id', protect, validate(categoryIdParamSchema), (req, res, next) => categoryController.delete(req, res, next));

export default router;
