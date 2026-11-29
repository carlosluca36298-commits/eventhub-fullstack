import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import routes from './routes/index.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { AppError } from './utils/appError.js';

const app = express();

// Middlewares globales obligatorios
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan('dev'));

// Ruta raíz de bienvenida
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'EventHub API',
    version: '1.0.0',
    description: 'API RESTful para gestión de eventos y categorías con autenticación segura',
    documentation: '/api/health',
    endpoints: {
      auth: '/api/auth',
      categories: '/api/categories',
      events: '/api/events'
    }
  });
});

// Enrutador principal de la API
app.use('/api', routes);

// Middleware para rutas no encontradas (404)
app.all('*', (req, res, next) => {
  next(new AppError(`No se encontró la ruta ${req.originalUrl} en este servidor`, 404));
});

// Middleware centralizado de manejo de errores
app.use(errorHandler);

export default app;
