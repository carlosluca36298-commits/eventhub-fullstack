import { z } from 'zod';

export const createEventSchema = z.object({
  body: z.object({
    title: z
      .string({ required_error: 'El título es obligatorio' })
      .min(3, 'El título debe tener al menos 3 caracteres')
      .max(100, 'El título no puede exceder los 100 caracteres'),
    description: z
      .string({ required_error: 'La descripción es obligatoria' })
      .min(10, 'La descripción debe tener al menos 10 caracteres'),
    date: z
      .string({ required_error: 'La fecha del evento es obligatoria' })
      .refine((val) => !isNaN(Date.parse(val)), { message: 'Fecha de evento no válida' }),
    location: z
      .string({ required_error: 'La ubicación es obligatoria' })
      .min(3, 'La ubicación debe tener al menos 3 caracteres'),
    capacity: z
      .coerce
      .number({ required_error: 'La capacidad es obligatoria' })
      .int('La capacidad debe ser un número entero')
      .positive('La capacidad debe ser mayor a 0'),
    price: z
      .coerce
      .number()
      .min(0, 'El precio no puede ser negativo')
      .default(0),
    imageUrl: z
      .string()
      .url('La URL de la imagen debe ser válida')
      .optional()
      .or(z.literal('')),
    category: z
      .string({ required_error: 'La categoría es obligatoria' })
      .regex(/^[0-9a-fA-F]{24}$/, 'ID de categoría no válido'),
    status: z
      .enum(['published', 'draft', 'cancelled'])
      .optional()
      .default('published')
  })
});

export const updateEventSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'ID de evento no válido')
  }),
  body: z.object({
    title: z.string().min(3).max(100).optional(),
    description: z.string().min(10).optional(),
    date: z.string().refine((val) => !isNaN(Date.parse(val)), { message: 'Fecha no válida' }).optional(),
    location: z.string().min(3).optional(),
    capacity: z.coerce.number().int().positive().optional(),
    price: z.coerce.number().min(0).optional(),
    imageUrl: z.string().url().optional().or(z.literal('')),
    category: z.string().regex(/^[0-9a-fA-F]{24}$/, 'ID de categoría no válido').optional(),
    status: z.enum(['published', 'draft', 'cancelled']).optional()
  })
});

export const eventIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'ID de evento no válido')
  })
});

export const queryEventSchema = z.object({
  query: z.object({
    category: z.string().regex(/^[0-9a-fA-F]{24}$/).optional(),
    search: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().optional()
  }).optional()
});
