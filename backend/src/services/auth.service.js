import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userRepository } from '../repositories/user.repository.js';
import { emailService } from './email.service.js';
import { AppError } from '../utils/appError.js';
import { config } from '../config/config.js';

export class AuthService {
  async register({ name, email, password }) {
    // 1. Verificar si el usuario ya existe
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      throw new AppError('El correo electrónico ya se encuentra registrado', 400);
    }

    // 2. Hashear la contraseña con bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Generar token de verificación único (expiración: 24h)
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    // 4. Guardar usuario en la base de datos a través del repositorio
    const newUser = await userRepository.create({
      name,
      email,
      password: hashedPassword,
      isVerified: false,
      verificationToken,
      verificationTokenExpires
    });

    // 5. Enviar correo de activación
    await emailService.sendVerificationEmail(email, name, verificationToken);

    return {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      isVerified: newUser.isVerified,
      message: 'Usuario registrado exitosamente. Por favor verifica tu correo para activar la cuenta.'
    };
  }

  async verifyEmail(token) {
    if (!token) {
      throw new AppError('Token de verificación no proporcionado', 400);
    }

    // Buscar usuario con token válido y vigente
    const user = await userRepository.findByVerificationToken(token);
    if (!user) {
      throw new AppError('El token de verificación es inválido o ha expirado', 400);
    }

    // Actualizar estado de verificación
    await userRepository.update(user._id, {
      isVerified: true,
      verificationToken: null,
      verificationTokenExpires: null
    });

    return {
      message: '¡Cuenta verificada exitosamente! Ya puedes iniciar sesión.'
    };
  }

  async login({ email, password }) {
    // 1. Buscar usuario incluyendo su contraseña
    const user = await userRepository.findByEmail(email, true);
    if (!user) {
      throw new AppError('Credenciales inválidas (usuario o contraseña incorrectos)', 401);
    }

    // 2. Comparar contraseñas con bcrypt
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new AppError('Credenciales inválidas (usuario o contraseña incorrectos)', 401);
    }

    // 3. Validar si la cuenta ha sido verificada por email
    if (!user.isVerified) {
      throw new AppError(
        'Tu cuenta aún no ha sido verificada. Por favor revisa tu bandeja de entrada o carpeta de spam para activarla.',
        403
      );
    }

    // 4. Generar JWT firmado
    const payload = {
      id: user._id,
      email: user.email,
      name: user.name,
      role: user.role
    };

    const token = jwt.sign(payload, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn
    });

    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    };
  }

  async getProfile(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new AppError('Usuario no encontrado', 404);
    }
    return {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isVerified: user.isVerified,
      createdAt: user.createdAt
    };
  }

  async resendVerification(email) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new AppError('No se encontró ninguna cuenta asociada a este correo', 404);
    }
    if (user.isVerified) {
      throw new AppError('Esta cuenta ya está verificada. Puedes iniciar sesión directamente.', 400);
    }

    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await userRepository.update(user._id, {
      verificationToken,
      verificationTokenExpires
    });

    await emailService.sendVerificationEmail(user.email, user.name, verificationToken);

    return {
      message: 'Se ha reenviado el enlace de verificación a tu correo.'
    };
  }
}

export const authService = new AuthService();
