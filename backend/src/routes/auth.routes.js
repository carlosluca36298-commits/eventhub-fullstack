import { Router } from 'express';
import { authController } from '../controllers/auth.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import {
  registerSchema,
  loginSchema,
  resendVerificationSchema
} from '../validations/auth.validation.js';

const router = Router();

// Registro de usuario
router.post('/register', validate(registerSchema), (req, res, next) => authController.register(req, res, next));

// Verificación de email por token
router.get('/verify-email/:token', (req, res, next) => authController.verifyEmail(req, res, next));

// Reenviar email de activación
router.post('/resend-verification', validate(resendVerificationSchema), (req, res, next) => authController.resendVerification(req, res, next));

// Inicio de sesión
router.post('/login', validate(loginSchema), (req, res, next) => authController.login(req, res, next));

// Perfil de usuario autenticado (Protegido)
router.get('/profile', protect, (req, res, next) => authController.getProfile(req, res, next));

export default router;
