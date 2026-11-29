import app from './app.js';
import { connectDB } from './config/db.js';
import { config } from './config/config.js';

const startServer = async () => {
  // 1. Conexión a la base de datos
  await connectDB();

  // 2. Inicio del servidor Express
  const server = app.listen(config.port, () => {
    console.log(`===============================================`);
    console.log(`🚀 Servidor EventHub corriendo en el puerto ${config.port}`);
    console.log(`🌍 Entorno: ${config.env}`);
    console.log(`📍 URL local: http://localhost:${config.port}`);
    console.log(`📡 Healthcheck: http://localhost:${config.port}/api/health`);
    console.log(`===============================================`);
  });

  // Manejo de rechazos no controlados de promesas
  process.on('unhandledRejection', (err) => {
    console.error('💥 UNHANDLED REJECTION! Cerrando servidor...', err);
    server.close(() => {
      process.exit(1);
    });
  });

  // Manejo de excepciones no capturadas
  process.on('uncaughtException', (err) => {
    console.error('💥 UNCAUGHT EXCEPTION! Cerrando proceso...', err);
    process.exit(1);
  });
};

startServer();
