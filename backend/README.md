# 🎟️ EventHub API - Backend (Express + MongoDB)

> **Trabajo Integrador Final - Full Stack (React + Express)**  
> API RESTful robusta y escalable construida con arquitectura en 4 capas estrictas, autenticación JWT Bearer, hashing seguro con bcrypt, verificación obligatoria de cuenta vía correo electrónico con Nodemailer, validaciones estrictas y relaciones Mongoose (`populate`).

---

## 🏛️ Arquitectura del Sistema (4 Capas)

El backend sigue rigurosamente el patrón de separación de responsabilidades:

```
[Cliente HTTP / Frontend]
          │
          ▼
    1. ROUTES (src/routes/)
       └─ Define endpoints, aplica validación de esquemas (Zod) y middlewares de autenticación JWT.
          │
          ▼
    2. CONTROLLERS (src/controllers/)
       └─ Gestiona el ciclo Request/Response HTTP, extrae parámetros, invoca servicios y retorna status codes.
          │
          ▼
    3. SERVICES (src/services/)
       └─ Contiene toda la lógica de negocio, validaciones de dominio, cálculo de tokens, hash bcrypt y envío de correos.
          │
          ▼
    4. REPOSITORIES (src/repositories/)
       └─ Capa exclusiva de persistencia y consultas a la base de datos (Mongoose / MongoDB).
          │
          ▼
    [Base de Datos MongoDB]
```

### 📁 Estructura de Carpetas

```
backend/
├── src/
│   ├── config/              # Conexión DB (Mongoose) y configuración centralizada
│   │   ├── db.js
│   │   └── config.js
│   ├── models/              # Modelos y esquemas de Mongoose
│   │   ├── User.js
│   │   ├── Category.js
│   │   └── Event.js
│   ├── repositories/        # Consultas a la base de datos
│   │   ├── user.repository.js
│   │   ├── category.repository.js
│   │   └── event.repository.js
│   ├── services/            # Lógica de negocio y servicios externos
│   │   ├── auth.service.js
│   │   ├── email.service.js
│   │   ├── category.service.js
│   │   └── event.service.js
│   ├── controllers/         # Controladores HTTP (Req / Res)
│   │   ├── auth.controller.js
│   │   ├── category.controller.js
│   │   └── event.controller.js
│   ├── routes/              # Definición de rutas y mapeo
│   │   ├── index.js
│   │   ├── auth.routes.js
│   │   ├── category.routes.js
│   │   └── event.routes.js
│   ├── middlewares/         # Middlewares (CORS, JWT, Zod Validator, Error Handler)
│   │   ├── auth.middleware.js
│   │   ├── validate.middleware.js
│   │   └── error.middleware.js
│   ├── validations/         # Esquemas de validación Zod
│   │   ├── auth.validation.js
│   │   ├── category.validation.js
│   │   └── event.validation.js
│   ├── utils/               # Sembrado (Seed) y clase AppError
│   │   ├── appError.js
│   │   └── seed.js
│   ├── app.js               # Instancia y configuración de Express
│   └── server.js            # Punto de entrada y arranque del servidor
├── postman_collection.json  # Colección Postman lista para importar
├── .env.example             # Plantilla de variables de entorno
├── .env                     # Variables locales
└── package.json
```

---

## 🔐 Seguridad y Mecanismos Obligatorios

1. **Hash de contraseñas**: Encriptación unidireccional con `bcryptjs` (salt rounds = 10).
2. **Tokens JWT (Bearer)**: Firmados con secreto simétrico, expiración configurable (`24h`), transmitidos vía cabecera `Authorization: Bearer <token>`.
3. **Verificación de Email Obligatoria**:
   - Al registrarse, el usuario tiene `isVerified: false`.
   - Se genera un token criptográfico seguro de 32 bytes con expiración.
   - Se envía un correo HTML mediante `nodemailer`.
   - El endpoint `GET /api/auth/verify-email/:token` valida el token y activa la cuenta.
   - Un usuario no verificado **no puede iniciar sesión** (recibe error 403 explicativo).
4. **Validación de Input**: Middlewares con esquemas declarativos `Zod`.
5. **Manejo Centralizado de Errores**: Middleware global que captura errores operativos, validaciones, duplicidad de índices MongoDB (E11000) y excepciones JWT.

---

## ⚙️ Variables de Entorno (.env)

Crea un archivo `.env` basado en `.env.example`:

| Variable | Descripción | Valor por Defecto / Ejemplo |
| :--- | :--- | :--- |
| `PORT` | Puerto de escucha de la API | `5000` |
| `NODE_ENV` | Entorno de ejecución | `development` o `production` |
| `MONGO_URI` | Cadena de conexión a MongoDB | `mongodb://127.0.0.1:27017/eventhub_db` o MongoDB Atlas URI |
| `JWT_SECRET` | Clave secreta para firmar tokens JWT | *Cadena aleatoria segura* |
| `JWT_EXPIRES_IN`| Tiempo de vida del JWT | `24h` |
| `CLIENT_URL` | URL del frontend cliente | `http://localhost:5173` |
| `SMTP_HOST` | Servidor SMTP para envío de correos | *(Opcional, usa Ethereal en dev)* |
| `SMTP_PORT` | Puerto SMTP | `587` |
| `SMTP_USER` | Usuario / Correo SMTP | *(Opcional)* |
| `SMTP_PASS` | Contraseña SMTP o App Password | *(Opcional)* |

> 💡 **Nota sobre el correo en desarrollo:** Si no se configuran credenciales SMTP reales, el sistema utiliza automáticamente **Ethereal Mail** (un servicio de pruebas seguro) e imprime en la consola del servidor el enlace directo de vista previa del correo enviado.

---

## 🚀 Instalación y Puesta en Marcha Local

### 1. Clonar o acceder a la carpeta backend
```bash
cd backend
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
```bash
cp .env.example .env
```

### 4. Sembrar datos de prueba (Opcional pero recomendado)
Crea categorías de ejemplo, eventos y 2 usuarios verificados:
- **Admin**: `admin@eventhub.com` / `Password123!`
- **Usuario**: `organizador@eventhub.com` / `Password123!`

```bash
npm run seed
```

### 5. Iniciar en modo desarrollo
```bash
npm run dev
```
El servidor quedará disponible en `http://localhost:5000`.

---

## 📡 Documentación de Endpoints

### 1. Autenticación (`/api/auth`)

| Método | Endpoint | Auth | Descripción |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/auth/register` | No | Registra un usuario y envía email de activación con token |
| `GET` | `/api/auth/verify-email/:token` | No | Activa la cuenta asociada al token de verificación |
| `POST` | `/api/auth/resend-verification` | No | Reenvía el email de activación si expiró |
| `POST` | `/api/auth/login` | No | Autentica usuario verificado y devuelve JWT Bearer |
| `GET` | `/api/auth/profile` | Sí | Obtiene datos del usuario autenticado actual |

#### Ejemplo Request Registro (`POST /api/auth/register`):
```json
{
  "name": "Lucía Morales",
  "email": "lucia@ejemplo.com",
  "password": "Password123!"
}
```

#### Ejemplo Request Login (`POST /api/auth/login`):
```json
{
  "email": "lucia@ejemplo.com",
  "password": "Password123!"
}
```

---

### 2. Categorías (`/api/categories`) - *Entidad Relacionada*

| Método | Endpoint | Auth | Descripción |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/categories` | No | Lista todas las categorías disponibles |
| `GET` | `/api/categories/:id` | No | Detalle de una categoría específica |
| `POST` | `/api/categories` | Sí | Crea una nueva categoría |
| `PUT` | `/api/categories/:id` | Sí | Modifica una categoría existente |
| `DELETE`| `/api/categories/:id` | Sí | Elimina categoría (impide borrar si tiene eventos asociados) |

#### Ejemplo Request Crear Categoría (`POST /api/categories`):
```json
{
  "name": "Inteligencia Artificial",
  "description": "Talleres y conferencias sobre LLMs, redes neuronales y visión artificial",
  "color": "#6366f1",
  "icon": "cpu"
}
```

---

### 3. Eventos (`/api/events`) - *Entidad Principal*

| Método | Endpoint | Auth | Descripción |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/events` | No | Lista eventos con filtros (`category`, `search`, `page`, `limit`) |
| `GET` | `/api/events/:id` | No | Detalle completo de un evento con `populate` de categoría y organizador |
| `GET` | `/api/events/my-events` | Sí | Lista eventos creados por el usuario en sesión |
| `POST` | `/api/events` | Sí | Crea un nuevo evento asignando al usuario autenticado |
| `PUT` | `/api/events/:id` | Sí | Actualiza evento (valida que sea el creador o admin) |
| `DELETE`| `/api/events/:id` | Sí | Elimina evento (valida que sea el creador o admin) |

#### Parámetros de Consulta (Query Params) en `GET /api/events`:
- `search`: Texto a buscar en título, ubicación o descripción.
- `category`: ID de MongoDB de la categoría.
- `startDate`: Fecha mínima en formato ISO.
- `endDate`: Fecha máxima en formato ISO.
- `page`: Número de página (default: 1).
- `limit`: Cantidad de resultados por página (default: 12).

#### Ejemplo Request Crear Evento (`POST /api/events`):
```json
{
  "title": "Taller Avanzado de Docker y Kubernetes",
  "description": "Aprende a containerizar y desplegar microservicios en clústeres reales de producción paso a paso.",
  "date": "2026-12-20T17:00:00.000Z",
  "location": "Auditorio B - Edificio Tecnológico",
  "capacity": 45,
  "price": 20.0,
  "imageUrl": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800",
  "category": "65b8c9d0e123456789abcdef",
  "status": "published"
}
```

---

## 📬 Colección Postman

En la raíz del backend se incluye el archivo listo para importar:
📁 **`postman_collection.json`**

Incluye scripts automáticos en los tests para extraer el token JWT y guardarlo en la variable de entorno de Postman de forma transparente al hacer login.

---

## 🌐 Guía de Despliegue Público (Render + MongoDB Atlas)

1. **Base de Datos (MongoDB Atlas)**:
   - Crear un clúster gratuito M0 en [mongodb.com/atlas](https://www.mongodb.com/atlas).
   - En *Database Access*, crear un usuario y contraseña.
   - En *Network Access*, permitir acceso desde cualquier IP (`0.0.0.0/0`).
   - Obtener la cadena de conexión: `mongodb+srv://<usuario>:<password>@cluster0.xxx.mongodb.net/eventhub_db?retryWrites=true&w=majority`.

2. **Backend en Render.com**:
   - Crear un nuevo **Web Service** conectado a tu repositorio de GitHub.
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - Configurar las variables de entorno en Render:
     - `NODE_ENV`: `production`
     - `PORT`: `10000`
     - `MONGO_URI`: Cadena de conexión de MongoDB Atlas
     - `JWT_SECRET`: Clave secreta segura
     - `CLIENT_URL`: URL del frontend desplegado (ej. `https://mi-eventhub.vercel.app`)
