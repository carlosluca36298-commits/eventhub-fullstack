# 🌐 EventHub Web - Frontend (React + Vite)

> **Trabajo Integrador Final - Full Stack (React + Express)**  
> Aplicación web SPA responsiva (diseñada para pantallas desde 320px hasta 2000px), conectada a la API RESTful de EventHub con autenticación por JWT Bearer, verificación de correo electrónico y gestión completa (CRUD) de la entidad principal (Eventos) y la entidad relacionada (Categorías).

---

## 🎨 Características de la Aplicación

- **UI Responsiva y Moderna**: Diseñada para pantallas móviles (320px), tablets (768px), laptops (1024px) y monitores ultra-wide (hasta 2000px). Incluye menú hamburguesa móvil animado.
- **Autenticación Completa**:
  - Registro de usuarios con aviso de verificación por correo electrónico.
  - Pantalla interactiva de verificación de cuenta (`/verify-email/:token`) que valida el token y muestra estado inmediato.
  - Login con almacenamiento de token JWT en `localStorage`.
  - Botones de acceso rápido para evaluar con credenciales de prueba (`Admin` y `Organizador`).
  - Cierre de sesión y protección de rutas privadas mediante `ProtectedRoute`.
- **Gestión de la Entidad Principal (Eventos)**:
  - Explorador público con barra de búsqueda reactiva por título, ubicación o contenido.
  - Filtro dinámico mediante pastillas de categorías.
  - Paginación de resultados.
  - Vista de detalle con organizador, fecha formateada en español, precio, cupo y mapa referencial.
  - Creación y edición protegidas con validación de formularios.
  - Eliminación con confirmación modal accesible solo al autor del evento o administradores.
  - Panel privado "Mis Eventos" para organizadores.
- **Gestión de la Entidad Relacionada (Categorías)**:
  - Listado de categorías con paleta de colores personalizada y conteo de eventos.
  - Creación y edición modal de categorías.
  - Eliminación con manejo de errores si existen eventos asociados (integridad referencial).

---

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/         # Componentes reutilizables
│   │   ├── Navbar.jsx      # Barra de navegación con menú móvil
│   │   ├── Footer.jsx      # Pie de página
│   │   ├── EventCard.jsx   # Tarjeta de evento responsiva
│   │   ├── Modal.jsx       # Diálogo modal accesible
│   │   └── ProtectedRoute.jsx # Protección de rutas privadas
│   ├── context/
│   │   └── AuthContext.jsx # Estado global de autenticación y usuario
│   ├── pages/              # Vistas de la aplicación
│   │   ├── HomePage.jsx        # Explorador principal de eventos
│   │   ├── EventDetailPage.jsx # Vista completa del evento
│   │   ├── CreateEventPage.jsx # Formulario de publicación
│   │   ├── EditEventPage.jsx   # Formulario de modificación
│   │   ├── CategoriesPage.jsx  # Gestión CRUD de categorías
│   │   ├── MyEventsPage.jsx    # Panel de eventos del organizador
│   │   ├── LoginPage.jsx       # Inicio de sesión
│   │   ├── RegisterPage.jsx    # Registro de cuenta
│   │   ├── VerifyEmailPage.jsx # Verificación de email por token
│   │   └── NotFoundPage.jsx    # Error 404
│   ├── services/
│   │   └── api.js          # Cliente HTTP fetch con interceptor JWT
│   ├── App.jsx             # Enrutamiento React Router v6
│   ├── index.css           # Sistema de diseño y variables CSS
│   └── main.jsx            # Punto de montaje React
├── .env.example
├── .env
├── vite.config.js
└── package.json
```

---

## ⚙️ Variables de Entorno (.env)

Crea un archivo `.env` en la raíz de `frontend/`:

```env
# URL de la API del backend
VITE_API_URL=http://localhost:5000/api
```

Para producción (por ejemplo en Vercel):
```env
VITE_API_URL=https://tu-backend-en-render.onrender.com/api
```

---

## 🚀 Instalación y Puesta en Marcha Local

### 1. Entrar a la carpeta frontend
```bash
cd frontend
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Iniciar servidor de desarrollo
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:5173`.

### 4. Compilar para producción (Build)
```bash
npm run build
```
Genera los archivos estáticos optimizados en la carpeta `dist/`.

---

## 🌐 Guía de Despliegue Público (Vercel / Netlify / Render)

### Despliegue en Vercel (Recomendado):
1. Instala el CLI de Vercel (`npm i -g vercel`) o conecta tu repositorio en [vercel.com](https://vercel.com).
2. Selecciona la carpeta **Root Directory**: `frontend`.
3. Framework Preset: **Vite**.
4. En **Environment Variables**, añade:
   - `VITE_API_URL`: La URL pública de tu backend desplegado (ej: `https://eventhub-api.onrender.com/api`).
5. Despliega con un clic.

### Configuración para React Router (Evitar 404 en recarga):
Se incluye en la raíz del frontend el archivo `vercel.json` para reescribir todas las rutas hacia `index.html`.
