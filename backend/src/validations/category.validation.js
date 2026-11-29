import { z } from 'zod';

export const createCategorySchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: 'El nombre de la categoría es obligatorio' })
      .min(2, 'El nombre debe tener al menos 2 caracteres')
      .max(40, 'El nombre no puede exceder los 40 caracteres'),
    description: z
      .string()
      .max(200, 'La descripción no puede exceder 200 caracteres')
      .optional()
      .default(''),
    color: z
      .string()
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, 'Color hexadecimal inválido (ej: #3b82f6)')
      .optional()
      .default('#3b82f6'),
    icon: z
      .string()
      .optional()
      .default('tag')
  })
});

export const updateCategorySchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'ID de categoría no válido')
  }),
  body: z.object({
    name: z
      .string()
      .min(2, 'El nombre debe tener al menos 2 caracteres')
      .max(40, 'El nombre no puede exceder los 40 caracteres')
      .optional(),
    description: z
      .string()
      .max(200, 'La descripción no puede exceder 200 caracteres')
      .optional(),
    color: z
      .string()
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, 'Color hexadecimal inválido (ej: #3b82f6)')
      .optional(),
    icon: z
      .string()
      .optional()
  })
});

export const categoryIdParamSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'ID de categoría no válido')
  })
});
