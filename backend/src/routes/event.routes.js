import { Router } from 'express';
import { eventController } from '../controllers/event.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import {
  createEventSchema,
  updateEventSchema,
  eventIdParamSchema,
  queryEventSchema
} from '../validations/event.validation.js';

const router = Router();

// Rutas públicas
router.get('/', validate(queryEventSchema), (req, res, next) => eventController.getAll(req, res, next));

// Rutas del usuario autenticado
router.get('/my-events', protect, (req, res, next) => eventController.getMyEvents(req, res, next));

// Detalle de evento
router.get('/:id', validate(eventIdParamSchema), (req, res, next) => eventController.getById(req, res, next));

// Rutas protegidas por JWT (Crear, Editar, Eliminar)
router.post('/', protect, validate(createEventSchema), (req, res, next) => eventController.create(req, res, next));
router.put('/:id', protect, validate(updateEventSchema), (req, res, next) => eventController.update(req, res, next));
router.delete('/:id', protect, validate(eventIdParamSchema), (req, res, next) => eventController.delete(req, res, next));

export default router;
