import jwt from 'jsonwebtoken';
import { config } from '../config/config.js';
import { AppError } from '../utils/appError.js';
import { userRepository } from '../repositories/user.repository.js';

export const protect = async (req, res, next) => {
  try {
    let token = null;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new AppError('No estás autenticado. Por favor incluye el Bearer token en el encabezado Authorization.', 401));
    }

    let decoded;
    try {
      decoded = jwt.verify(token, config.jwtSecret);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return next(new AppError('La sesión ha expirado. Por favor inicia sesión nuevamente.', 401));
      }
      return next(new AppError('Token de autenticación inválido', 401));
    }

    // Comprobar si el usuario aún existe en la base de datos
    const currentUser = await userRepository.findById(decoded.id);
    if (!currentUser) {
      return next(new AppError('El usuario perteneciente a este token ya no existe', 401));
    }

    if (!currentUser.isVerified) {
      return next(new AppError('Tu cuenta aún no está verificada por correo electrónico.', 403));
    }

    // Inyectar usuario en la solicitud
    req.user = {
      id: currentUser._id.toString(),
      email: currentUser.email,
      name: currentUser.name,
      role: currentUser.role
    };

    next();
  } catch (error) {
    next(error);
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError('No tienes los permisos requeridos para realizar esta acción', 403));
    }
    next();
  };
};
