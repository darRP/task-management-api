# 🚀 API REST - Gestión de Tareas con Autenticación JWT

API REST desarrollada en Node.js con Express, PostgreSQL, autenticación JWT y sistema de roles (ADMIN, EJECUTOR, AUDITOR).

---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Requisitos](#-requisitos)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Base de Datos](#-base-de-datos)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Endpoints](#-endpoints)
- [Autenticación](#-autenticación)
- [Roles y Permisos](#-roles-y-permisos)
- [Uso](#-uso)
- [Pruebas](#-pruebas)
- [Documentación Adicional](#-documentación-adicional)

---

## ✨ Características

- ✅ Autenticación JWT con roles (ADMIN, EJECUTOR, AUDITOR)
- ✅ CRUD completo de usuarios (solo ADMIN)
- ✅ CRUD completo de tareas
- ✅ Sistema de comentarios en tareas vencidas
- ✅ Cambio de contraseña con validación
- ✅ Contraseñas temporales para nuevos usuarios
- ✅ Validación de estados de tareas
- ✅ Base de datos PostgreSQL
- ✅ Pruebas unitarias con Jest y Supertest

---

## 🛠️ Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **PostgreSQL** - Base de datos relacional
- **JWT** - Autenticación con tokens
- **bcrypt** - Hash de contraseñas
- **Jest** - Framework de testing
- **Supertest** - Testing de APIs

---

## 📦 Requisitos

- Node.js >= 14.x
- PostgreSQL >= 12.x
- npm o yarn

---

## 🚀 Instalación

### 1. Clonar el repositorio (si aplica)

```bash
cd "ruta/del/proyecto"
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copia el archivo `.env.example` a `.env`:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales:

```env
# JWT Configuration
JWT_SECRET=tu_secreto_super_seguro_aqui
JWT_EXPIRES_IN=24h

# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_manager
DB_USER=postgres
DB_PASSWORD=tu_contraseña_postgres
```

### 4. Crear base de datos

```sql
CREATE DATABASE task_manager;
```

### 5. Ejecutar script SQL

Ejecuta el archivo `database.sql` para crear las tablas y usuarios iniciales:

```bash
psql -U postgres -d task_manager -f database.sql
```

Si solo necesitas insertar los usuarios (las tablas ya existen), usa:

```bash
psql -U postgres -d task_manager -f insert-users.sql
```

O ejecuta manualmente las sentencias SQL del archivo.

---

## 🗄️ Base de Datos

### Estructura de Tablas

#### `users`
```sql
- id (SERIAL PRIMARY KEY)
- username (VARCHAR(50) UNIQUE NOT NULL)
- password (VARCHAR(255) NOT NULL)
- role (VARCHAR(20) CHECK IN ('ADMIN', 'EJECUTOR', 'AUDITOR'))
- must_change_password (BOOLEAN DEFAULT true)
- created_at (TIMESTAMP DEFAULT NOW())
```

#### `tasks`
```sql
- id (SERIAL PRIMARY KEY)
- title (VARCHAR(100) NOT NULL)
- description (TEXT)
- due_date (DATE NOT NULL)
- status (VARCHAR(20) CHECK IN ('ASIGNADO', 'EN_PROCESO', 'COMPLETADO', 'VENCIDO'))
- assigned_to (INTEGER REFERENCES users(id))
- created_at (TIMESTAMP DEFAULT NOW())
```

#### `task_comments`
```sql
- id (SERIAL PRIMARY KEY)
- task_id (INTEGER REFERENCES tasks(id))
- comment (TEXT NOT NULL)
- created_at (TIMESTAMP DEFAULT NOW())
```

---

## 📁 Estructura del Proyecto

```
src/
├── config/           # Configuración (JWT, BD)
├── controllers/      # Controladores (lógica de endpoints)
├── middlewares/      # Middlewares (auth, roles)
├── models/          # Modelos de datos (User, Task, TaskComment)
├── routes/          # Definición de rutas
├── services/        # Lógica de negocio
├── tests/           # Pruebas unitarias
└── utils/           # Utilidades (errores personalizados)
```

---

## 🔗 Endpoints

### 🔐 Autenticación

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/auth/login` | Iniciar sesión | ❌ Público |
| POST | `/auth/logout` | Cerrar sesión | ✅ Requerida |
| GET | `/auth/profile` | Obtener perfil | ✅ Requerida |
| PUT | `/auth/change-password` | Cambiar contraseña | ✅ Requerida |

### 👥 Usuarios (Solo ADMIN)

| Método | Endpoint | Descripción | Rol |
|--------|----------|-------------|-----|
| GET | `/users` | Listar usuarios | ADMIN |
| GET | `/users/:id` | Obtener usuario | ADMIN |
| POST | `/users` | Crear usuario | ADMIN |
| PUT | `/users/:id` | Actualizar usuario | ADMIN |
| DELETE | `/users/:id` | Eliminar usuario | ADMIN |

### 📋 Tareas

| Método | Endpoint | Descripción | Rol |
|--------|----------|-------------|-----|
| GET | `/tasks` | Listar todas las tareas | Todos |
| GET | `/tasks/my-tasks` | Mis tareas (EJECUTOR) | EJECUTOR |
| GET | `/tasks/:id` | Obtener tarea | Todos |
| GET | `/tasks/assigned/:userId` | Tareas de un usuario | Todos |
| POST | `/tasks` | Crear tarea | ADMIN |
| PUT | `/tasks/:id` | Actualizar tarea | ADMIN |
| DELETE | `/tasks/:id` | Eliminar tarea | ADMIN |
| PATCH | `/tasks/:id/status` | Actualizar estado | ADMIN/EJECUTOR |
| POST | `/tasks/:id/comments` | Agregar comentario | ADMIN/EJECUTOR |

### 🏥 Health Check

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/health` | Estado de la API |

---

## 🔑 Autenticación

### Login

```bash
POST /auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Inicio de sesión exitoso",
  "data": {
    "user": {
      "id": 1,
      "username": "admin",
      "role": "ADMIN"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "mustChangePassword": false
  }
}
```

### Usar Token

Incluye el token en el header `Authorization`:

```
Authorization: Bearer <token>
```

---

## 👤 Roles y Permisos

### ADMIN
- ✅ Crear, actualizar y eliminar usuarios
- ✅ Crear, actualizar y eliminar tareas
- ✅ Ver todas las tareas
- ✅ Cambiar estado de cualquier tarea
- ✅ Agregar comentarios a cualquier tarea

### EJECUTOR
- ✅ Ver solo sus tareas asignadas
- ✅ Cambiar estado de sus tareas (no vencidas)
- ✅ Agregar comentarios a sus tareas vencidas
- ❌ No puede crear/actualizar/eliminar tareas
- ❌ No puede gestionar usuarios

### AUDITOR
- ✅ Ver todas las tareas (solo lectura)
- ✅ Ver detalle de cualquier tarea
- ❌ No puede modificar nada (solo lectura)

---

## 🚀 Uso

### Iniciar el servidor

```bash
# Desarrollo (con nodemon)
npm run dev

# Producción
npm start
```

El servidor estará disponible en `http://localhost:3000`

### Usuarios de Prueba

| Usuario | Contraseña | Rol |
|---------|------------|-----|
| `admin` | `admin123` | ADMIN |
| `ejecutor` | `ejecutor123` | EJECUTOR |
| `auditor` | `auditor123` | AUDITOR |

---

## 🧪 Pruebas

### Ejecutar tests

```bash
# Todos los tests
npm test

# Con cobertura
npm test -- --coverage

# Modo watch
npm test -- --watch
```

### Tests Incluidos

- ✅ Login (éxito y errores)
- ✅ Creación de usuarios
- ✅ Creación de tareas
- ✅ Validación de roles
- ✅ Acceso no autorizado

### Manuales de Pruebas

- **[MANUAL_PRUEBAS.md](MANUAL_PRUEBAS.md)** 📋 - Manual completo paso a paso para probar todos los endpoints según los requisitos del ejercicio
- **[CHECKLIST_RAPIDO.md](CHECKLIST_RAPIDO.md)** ✅ - Checklist rápido de verificación de funcionalidades

---

## 📚 Documentación Adicional

### Guías Principales

- **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)** ⭐ - Guía rápida de 5 minutos
- **[MANUAL_PRUEBAS.md](MANUAL_PRUEBAS.md)** 📋 - Manual completo de pruebas paso a paso
- **[CHECKLIST_RAPIDO.md](CHECKLIST_RAPIDO.md)** ✅ - Checklist rápido de verificación
- **[ENV_SETUP.md](ENV_SETUP.md)** - Configuración de variables de entorno
- **[POSTMAN_GUIDE.md](POSTMAN_GUIDE.md)** - Guía completa de Postman
- **[COMO_PROBAR_API.md](COMO_PROBAR_API.md)** - Cómo probar la API

### Documentación por Funcionalidad

- **[CRUD_USUARIOS.md](CRUD_USUARIOS.md)** - CRUD de usuarios
- **[CRUD_TAREAS.md](CRUD_TAREAS.md)** - CRUD de tareas
- **[FUNCIONALIDADES_EJECUTOR.md](FUNCIONALIDADES_EJECUTOR.md)** - Funcionalidades para EJECUTOR
- **[FUNCIONALIDADES_AUDITOR.md](FUNCIONALIDADES_AUDITOR.md)** - Funcionalidades para AUDITOR
- **[CAMBIO_CONTRASEÑA.md](CAMBIO_CONTRASEÑA.md)** - Cambio de contraseña
- **[AJUSTES_BD_POSTGRESQL.md](AJUSTES_BD_POSTGRESQL.md)** - Ajustes para PostgreSQL
- **[README_TESTS.md](README_TESTS.md)** - Documentación de tests

### Colecciones y Scripts

- **`postman_collection.json`** - Colección completa de Postman (importar en Postman)
- **`swagger.yaml`** 📚 - Documentación OpenAPI/Swagger completa de la API
- **`SWAGGER_GUIDE.md`** - Guía de uso de Swagger
- **`curl-commands.md`** - Comandos curl para Linux/Mac
- **`curl-commands-windows.md`** - Comandos curl para Windows PowerShell
- **`curl-commands.sh`** - Script bash automatizado
- **`curl-commands.ps1`** - Script PowerShell automatizado
- **`database.sql`** - Script SQL para crear la base de datos

---

## 📝 Ejemplos de Uso

### 1. Login y Obtener Token

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### 2. Crear Usuario (ADMIN)

```bash
curl -X POST http://localhost:3000/users \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "nuevo_ejecutor",
    "role": "EJECUTOR"
  }'
```

### 3. Crear Tarea (ADMIN)

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Nueva tarea",
    "description": "Descripción de la tarea",
    "dueDate": "2024-12-31",
    "assignedUserId": 2
  }'
```

### 4. Cambiar Contraseña

```bash
curl -X PUT http://localhost:3000/auth/change-password \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "admin123",
    "newPassword": "nuevaPassword456"
  }'
```

---

## 🔧 Scripts Disponibles

```bash
# Iniciar servidor
npm start

# Desarrollo con auto-reload
npm run dev

# Ejecutar tests
npm test

# Tests con cobertura
npm test -- --coverage
```

---

## 📊 Estados de Tareas

- **ASIGNADO** - Tarea recién creada
- **EN_PROCESO** - Tarea en ejecución
- **COMPLETADO** - Tarea finalizada
- **VENCIDO** - Tarea con fecha de vencimiento pasada

### Transiciones Válidas

- `ASIGNADO` → `EN_PROCESO`
- `EN_PROCESO` → `COMPLETADO` o `VENCIDO`
- `VENCIDO` → `EN_PROCESO`
- `COMPLETADO` → (no se puede cambiar)

---

## ⚠️ Reglas de Negocio

### Usuarios
- Solo ADMIN puede crear usuarios
- Solo se pueden crear usuarios EJECUTOR o AUDITOR
- No se pueden crear usuarios ADMIN desde la API
- Usuarios ADMIN no se pueden modificar ni eliminar
- Contraseñas temporales se generan automáticamente

### Tareas
- Solo ADMIN puede crear tareas
- Solo se pueden asignar a usuarios EJECUTOR
- Solo se pueden actualizar/eliminar si estado es ASIGNADO
- EJECUTOR solo puede actualizar estado de sus tareas (no vencidas)
- Solo se pueden agregar comentarios a tareas vencidas

### Comentarios
- Solo se pueden agregar a tareas vencidas
- EJECUTOR solo puede comentar sus propias tareas
- ADMIN puede comentar cualquier tarea

---

## 🐛 Solución de Problemas

### Error de conexión a PostgreSQL

```
❌ Error inesperado en el cliente de PostgreSQL
```

**Solución:**
1. Verifica que PostgreSQL esté corriendo
2. Verifica las credenciales en `.env`
3. Verifica que la base de datos `task_manager` exista

### Error 401 Unauthorized

**Solución:**
- Verifica que el token sea válido
- Verifica que el token no haya expirado
- Asegúrate de incluir `Bearer` antes del token

### Error 403 Forbidden

**Solución:**
- Verifica que tengas el rol correcto para el endpoint
- Haz login con un usuario que tenga los permisos necesarios

---

## 📄 Licencia

ISC

---

## 👨‍💻 Autor

Desarrollado como prueba técnica

---

## 🔗 Enlaces Rápidos

- [Colección de Postman](postman_collection.json)
- [Script SQL de BD](database.sql)
- [Guía de Postman](POSTMAN_GUIDE.md)
- [Comandos curl](curl-commands.md)
