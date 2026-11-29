# 🎟️ EventHub - Trabajo Integrador Final (Full-Stack: React + Express)

> **Alumno:** Carlos Emmanuel Luca  
> **Institución:** UTN.BA - Centro de e-Learning  
> **Proyecto:** EventHub - Plataforma de Gestión de Eventos y Categorías  
> **Stack Tecnológico:** React (Vite) + Node.js (Express) + MongoDB (Mongoose)  

---

## 🔗 Enlaces Públicos de Entrega

* 🌐 **Web Desplegada (Frontend en Vercel):**  
  [https://frontend-ashy-xi-12.vercel.app](https://frontend-ashy-xi-12.vercel.app)

* ⚙️ **API Desplegada (Backend en Render):**  
  [https://eventhub-fullstack-owgl.onrender.com](https://eventhub-fullstack-owgl.onrender.com)

* 💻 **Repositorio de Código (GitHub):**  
  [https://github.com/carlosluca36298-commits/eventhub-fullstack](https://github.com/carlosluca36298-commits/eventhub-fullstack)

---

## 🔑 Credenciales de Prueba (Verificadas)

Para facilitar la evaluación del sistema, se encuentran disponibles dos usuarios pre-verificados:

| Rol | Correo Electrónico | Contraseña | Permisos |
| :--- | :--- | :--- | :--- |
| **Administrador** | dmin@eventhub.com | Password123! | CRUD total de eventos y categorías |
| **Organizador** | organizador@eventhub.com | Password123! | Crear, editar y eliminar eventos propios |

*(También es posible registrar nuevos usuarios desde la pantalla de Registro y probar el flujo de activación por correo electrónico).*

---

## 📋 Resumen del Cumplimiento de Requisitos

| Requisito Técnico | Estado | Implementación |
| :--- | :---: | :--- |
| **Frontend React** | ✅ Cumplido | React 18 + Vite, React Router v6, Lucide Icons, diseño responsivo (320px a 2000px). |
| **Backend Express** | ✅ Cumplido | Node.js + Express con middleware CORS, morgan, json y manejo centralizado de errores. |
| **Base de Datos** | ✅ Cumplido | MongoDB Atlas + Mongoose con modelos User, Category, Event e indexación. |
| **Arquitectura en 4 Capas** | ✅ Cumplido | routes/ -> controllers/ -> services/ -> repositories/ con separación estricta. |
| **Middlewares Obligatorios** | ✅ Cumplido | CORS, Zod Schema Validator (validate), Centralized Error Handler, JWT Auth (protect, authorize). |
| **Seguridad de Passwords** | ✅ Cumplido | Hashing unidireccional con bcryptjs (salt rounds 10). |
| **Autenticación JWT** | ✅ Cumplido | Tokens firmados, tiempo de expiración y cabecera Authorization: Bearer. |
| **Verificación de Email** | ✅ Cumplido | Registro inactivo (isVerified: false), token criptográfico seguro, envío vía Nodemailer y activación en GET /api/auth/verify-email/:token. |
| **Variables de Entorno** | ✅ Cumplido | dotenv centralizado en src/config/config.js y archivos .env.example. |
| **Entidad Principal + CRUD** | ✅ Cumplido | Eventos: Crear, listar con filtros/búsqueda/paginación, detalle, editar y eliminar con verificación de autor/admin. |
| **Entidad Relacionada + Relación** | ✅ Cumplido | Categorías: CRUD completo, relación modelada con ref: 'Category' y populate. Integridad referencial que impide borrar categorías con eventos asociados. |
| **Documentación & Postman** | ✅ Cumplido | README.md detallado en backend y frontend + archivo postman_collection.json listo para importar. |

---

## 📁 Estructura del Proyecto (Monorepo)

`
eventhub-fullstack/
├── backend/                  # Servidor Express, Mongoose, Nodemailer, JWT
│   ├── src/
│   │   ├── config/           # Conexión DB (Mongoose) y variables de entorno
│   │   ├── models/           # Schemas User, Category, Event
│   │   ├── repositories/     # Consultas a la base de datos (MongoDB Atlas)
│   │   ├── services/         # Lógica de negocio, hash, JWT, email (Nodemailer)
│   │   ├── controllers/      # Manejo de request y response HTTP
│   │   ├── routes/           # Rutas y mapeo de endpoints
│   │   ├── middlewares/      # CORS, JWT protect, Zod validate, Central Error Handler
│   │   ├── validations/      # Esquemas de validación Zod
│   │   └── utils/            # AppError y script de sembrado (seed.js)
│   ├── postman_collection.json # Colección completa de pruebas Postman
│   ├── README.md             # Documentación exhaustiva de endpoints del backend
│   └── .env.example
│
├── frontend/                 # Aplicación SPA React con Vite
│   ├── src/
│   │   ├── components/       # Navbar (responsive + menú móvil), Footer, EventCard, Modal, ProtectedRoute
│   │   ├── context/          # AuthContext (login, register, token, verifyEmail)
│   │   ├── pages/            # Home, Detail, Create, Edit, Categories, MyEvents, Login, Register, VerifyEmail
│   │   ├── services/         # api.js (cliente fetch con inyección automática de Bearer token)
│   │   ├── App.jsx           # Enrutamiento React Router DOM v6
│   │   └── index.css         # Sistema de diseño responsivo (320px a 2000px)
│   ├── README.md             # Documentación del frontend
│   └── .env.example
│
└── README.md                 # Documentación maestra del proyecto
`

---

## ⚡ Guía de Inicio Rápido Local

### 1. Iniciar el Backend
`ash
cd backend
npm install
npm run seed     # Opcional: siembra datos de prueba en la base de datos
npm run dev      # Corre en http://localhost:5000
`

### 2. Iniciar el Frontend
En otra terminal:
`ash
cd frontend
npm install
npm run dev      # Corre en http://localhost:5173
`

### 3. Probar en el Navegador
Abre http://localhost:5173.  
Puedes iniciar sesión con los accesos rápidos de un clic o usar las credenciales de prueba.
