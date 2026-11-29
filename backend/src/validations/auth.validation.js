import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: 'El nombre es obligatorio' })
      .min(2, 'El nombre debe contener al menos 2 caracteres')
      .max(50, 'El nombre no puede exceder los 50 caracteres'),
    email: z
      .string({ required_error: 'El correo electrónico es obligatorio' })
      .email('El formato del correo electrónico es inválido')
      .toLowerCase(),
    password: z
      .string({ required_error: 'La contraseña es obligatoria' })
      .min(6, 'La contraseña debe contener al menos 6 caracteres')
  })
});

export const loginSchema = z.object({
  body: z.object({
    email: z
      .string({ required_error: 'El correo electrónico es obligatorio' })
      .email('El formato del correo electrónico es inválido')
      .toLowerCase(),
    password: z
      .string({ required_error: 'La contraseña es obligatoria' })
      .min(1, 'La contraseña es obligatoria')
  })
});

export const resendVerificationSchema = z.object({
  body: z.object({
    email: z
      .string({ required_error: 'El correo electrónico es obligatorio' })
      .email('El formato del correo electrónico es inválido')
      .toLowerCase()
  })
});
