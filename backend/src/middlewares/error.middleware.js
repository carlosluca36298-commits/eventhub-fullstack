import { AppError } from '../utils/appError.js';
import { config } from '../config/config.js';

export const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || 500;
  error.status = err.status || 'error';

  // Log en desarrollo para debugging
  if (config.env === 'development') {
    console.error('❌ Error capturado:', {
      name: err.name,
      message: err.message,
      stack: err.stack
    });
  }

  // 1. Manejo de ID de MongoDB inválido (CastError)
  if (err.name === 'CastError') {
    const message = `Recurso no encontrado con el identificador: ${err.value}`;
    error = new AppError(message, 400);
  }

  // 2. Manejo de claves duplicadas de MongoDB (código 11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'campo';
    const value = err.keyValue ? err.keyValue[field] : '';
    const message = `Ya existe un registro con ese valor para '${field}': ${value}`;
    error = new AppError(message, 400);
  }

  // 3. Manejo de errores de validación de Mongoose
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((val) => ({
      field: val.path,
      message: val.message
    }));
    error = new AppError('Error de validación en la base de datos', 400, details);
  }

  // 4. Manejo de errores de JWT
  if (err.name === 'JsonWebTokenError') {
    error = new AppError('Token inválido. Inicie sesión nuevamente.', 401);
  }
  if (err.name === 'TokenExpiredError') {
    error = new AppError('Su sesión ha expirado. Inicie sesión nuevamente.', 401);
  }

  // Respuesta HTTP estandarizada
  res.status(error.statusCode || 500).json({
    success: false,
    status: error.status || 'error',
    message: error.message || 'Ha ocurrido un error interno en el servidor',
    errors: error.details || undefined,
    ...(config.env === 'development' && { stack: err.stack })
  });
};
