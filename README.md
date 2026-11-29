# 🎟️ EventHub - Trabajo Integrador Final (Full-Stack: React + Express)

Aplicación Web Full-Stack para la gestión y exploración de eventos con categorías relacionadas, arquitectura en 4 capas estrictas (`routes` ➔ `controllers` ➔ `services` ➔ `repositories`), autenticación segura con JWT Bearer y encriptación bcrypt, verificación de cuenta obligatoria por correo electrónico (Nodemailer), validaciones Zod, y frontend responsivo moderno (320px a 2000px).

---

## 📋 Resumen del Cumplimiento de Requisitos

| Requisito Técnico | Estado | Implementación |
| :--- | :---: | :--- |
| **Frontend React** | ✅ Cumplido | React 18 + Vite, React Router v6, Lucide Icons, diseño responsivo (320px a 2000px). |
| **Backend Express** | ✅ Cumplido | Node.js + Express con middleware CORS, morgan, json y manejo centralizado de errores. |
| **Base de Datos** | ✅ Cumplido | MongoDB + Mongoose con modelos `User`, `Category`, `Event` e indexación. |
| **Arquitectura en 4 Capas** | ✅ Cumplido | `routes/` ➔ `controllers/` ➔ `services/` ➔ `repositories/` con separación estricta. |
| **Middlewares Obligatorios** | ✅ Cumplido | CORS, Zod Schema Validator (`validate`), Centralized Error Handler, JWT Auth (`protect`, `authorize`). |
| **Seguridad de Passwords** | ✅ Cumplido | Hashing con `bcryptjs` (salt rounds 10). |
| **Autenticación JWT** | ✅ Cumplido | Tokens con firma simétrica, tiempo de expiración y cabecera `Authorization: Bearer`. |
| **Verificación de Email** | ✅ Cumplido | Registro inicial inactivo (`isVerified: false`), token criptográfico seguro, envío de email con Nodemailer y endpoint de activación `GET /api/auth/verify-email/:token`. |
| **Variables de Entorno** | ✅ Cumplido | `dotenv` centralizado en `src/config/config.js` y archivos `.env.example`. |
| **Entidad Principal + CRUD** | ✅ Cumplido | **Eventos**: Crear, listar con filtros/búsqueda/paginación, detalle, editar y eliminar con verificación de autor/admin. |
| **Entidad Relacionada + Relación** | ✅ Cumplido | **Categorías**: CRUD completo, relación modelada con `ref: 'Category'` y `populate` en eventos. Integridad referencial que impide borrar categorías con eventos asociados. |
| **Documentación & Postman** | ✅ Cumplido | `README.md` detallado en backend y frontend + archivo `postman_collection.json` listo para importar. |

---

## 📁 Estructura del Proyecto

```
gestor-eventos/
├── backend/                  # Servidor Express, Mongoose, Nodemailer, JWT
│   ├── src/
│   │   ├── config/           # Conexión DB y variables
│   │   ├── models/           # Schemas User, Category, Event
│   │   ├── repositories/     # Consultas a la base de datos (MongoDB)
│   │   ├── services/         # Lógica de negocio, hash, JWT, email
│   │   ├── controllers/      # Manejo de request y response HTTP
│   │   ├── routes/           # Rutas y mapeo de endpoints
│   │   ├── middlewares/      # CORS, JWT protect, Zod validate, Error handler
│   │   ├── validations/      # Esquemas de validación Zod
│   │   └── utils/            # AppError y script de seed
│   ├── postman_collection.json # Colección de pruebas Postman
│   ├── README.md             # Documentación exhaustiva de endpoints
│   └── .env.example
│
├── frontend/                 # Aplicación SPA React con Vite
│   ├── src/
│   │   ├── components/       # Navbar, Footer, EventCard, Modal, ProtectedRoute
│   │   ├── context/          # AuthContext con login, register, token
│   │   ├── pages/            # Home, Detail, Create, Edit, Categories, MyEvents, Login, Register, VerifyEmail
│   │   ├── services/         # api.js (cliente fetch con token injection)
│   │   ├── App.jsx           # Enrutador
│   │   └── index.css         # Estilos responsivos
│   ├── README.md             # Guía del frontend
│   └── .env.example
│
└── README.md                 # Este archivo
```

---

## ⚡ Guía de Inicio Rápido (En 3 Pasos)

### 1. Iniciar el Backend
```bash
cd backend
npm install
npm run seed     # Opcional: crea categorías y eventos de ejemplo con usuarios de prueba
npm run dev      # Corre en http://localhost:5000
```

### 2. Iniciar el Frontend
En otra terminal:
```bash
cd frontend
npm install
npm run dev      # Corre en http://localhost:5173
```

### 3. Probar en el Navegador
Abre [http://localhost:5173](http://localhost:5173).  
Puedes iniciar sesión inmediatamente con los accesos rápidos o las credenciales:
- **Admin**: `admin@eventhub.com` / `Password123!`
- **Organizador**: `organizador@eventhub.com` / `Password123!`
- O registrar un nuevo usuario para probar el flujo de verificación por correo electrónico.

---

## 🚀 Despliegue en la Nube (Producción)

### Backend (Render.com + MongoDB Atlas)
1. Alojar la base de datos en [MongoDB Atlas](https://www.mongodb.com/atlas) (nivel gratuito M0).
2. Crear un Web Service en [Render.com](https://render.com) apuntando a la carpeta `backend/`.
3. Configurar variables de entorno en Render: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.

### Frontend (Vercel)
1. Importar el repositorio en [Vercel](https://vercel.com) seleccionando la carpeta raíz `frontend/`.
2. Asignar la variable `VITE_API_URL` con la URL provista por Render (ej. `https://mi-backend.onrender.com/api`).
