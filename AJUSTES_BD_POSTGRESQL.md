# 🔄 Ajustes para Base de Datos PostgreSQL

## ✅ Cambios Realizados

Se ha actualizado todo el código para trabajar con la base de datos PostgreSQL `task_manager` según la estructura de tablas proporcionada.

---

## 📊 Estructura de Base de Datos

### Tabla: `users`
```sql
- id (SERIAL PRIMARY KEY)
- username (VARCHAR(50) UNIQUE NOT NULL)
- password (VARCHAR(255) NOT NULL)
- role (VARCHAR(20) CHECK IN ('ADMIN', 'EJECUTOR', 'AUDITOR'))
- must_change_password (BOOLEAN DEFAULT true)
- created_at (TIMESTAMP DEFAULT NOW())
```

### Tabla: `tasks`
```sql
- id (SERIAL PRIMARY KEY)
- title (VARCHAR(100) NOT NULL)
- description (TEXT)
- due_date (DATE NOT NULL)
- status (VARCHAR(20) CHECK IN ('ASIGNADO', 'EN_PROCESO', 'COMPLETADO', 'VENCIDO'))
- assigned_to (INTEGER REFERENCES users(id))
- created_at (TIMESTAMP DEFAULT NOW())
```

### Tabla: `task_comments`
```sql
- id (SERIAL PRIMARY KEY)
- task_id (INTEGER REFERENCES tasks(id))
- comment (TEXT NOT NULL)
- created_at (TIMESTAMP DEFAULT NOW())
```

---

## 🔧 Cambios en el Código

### 1. Configuración de Base de Datos

**Nuevo archivo:** `src/config/db.js`
- Configuración de conexión PostgreSQL usando `pg` (Pool)
- Variables de entorno para configuración
- Manejo de errores de conexión

### 2. Modelos Actualizados

#### `src/models/User.js`
- ✅ Convertido a métodos async/await
- ✅ Usa queries SQL con `pg`
- ✅ Campos ajustados: `must_change_password` (snake_case)
- ❌ Eliminado campo `email` (no existe en BD)
- ❌ Eliminado campo `createdAt` (se usa `created_at` de BD)

#### `src/models/Task.js`
- ✅ Convertido a métodos async/await
- ✅ Usa queries SQL con `pg`
- ✅ Campos ajustados:
  - `dueDate` → `due_date`
  - `assignedUserId` → `assigned_to`
  - `createdAt` → `created_at`
- ❌ Eliminado campo `createdBy` (no existe en BD)
- ❌ Eliminado campo `updatedAt` (no existe en BD)
- ❌ Eliminado array `comments` (ahora es tabla separada)

#### `src/models/TaskComment.js` (NUEVO)
- ✅ Modelo para tabla `task_comments`
- ✅ Métodos: `findByTaskId`, `create`, `findById`, `delete`

### 3. Servicios Actualizados

#### `src/services/userService.js`
- ✅ Todos los métodos ahora usan `await` con modelos async
- ✅ Eliminada validación de `email`
- ✅ Campo `mustChangePassword` → `must_change_password`
- ✅ Eliminado campo `updatedAt` en actualizaciones

#### `src/services/taskService.js`
- ✅ Todos los métodos ahora usan `await` con modelos async
- ✅ Campos ajustados:
  - `dueDate` → `due_date`
  - `assignedUserId` → `assigned_to`
- ✅ Fechas convertidas a formato DATE (YYYY-MM-DD)
- ✅ Comentarios ahora se obtienen de tabla `task_comments`
- ✅ Método `enrichTaskWithComments` para agregar comentarios a tareas
- ✅ Método `enrichTasksWithComments` para agregar comentarios a múltiples tareas
- ✅ `addComment` ahora crea registros en `task_comments`

#### `src/services/authService.js`
- ✅ Campo `mustChangePassword` → `must_change_password`

### 4. Controladores Actualizados

#### `src/controllers/taskController.js`
- ✅ `checkAndUpdateExpiredTasks()` ahora usa `await`

### 5. Configuración

#### `src/config/database.js`
- ✅ Simplificado: solo exporta `invalidatedTokens` (Set en memoria)
- ❌ Eliminados arrays `users` y `tasks` (ahora están en BD)

---

## 📝 Mapeo de Campos

### Usuarios
| Código Anterior | Base de Datos | Notas |
|----------------|---------------|-------|
| `mustChangePassword` | `must_change_password` | ✅ Ajustado |
| `createdAt` | `created_at` | ✅ Automático de BD |
| `email` | ❌ No existe | ✅ Eliminado del código |

### Tareas
| Código Anterior | Base de Datos | Notas |
|----------------|---------------|-------|
| `dueDate` | `due_date` | ✅ Ajustado |
| `assignedUserId` | `assigned_to` | ✅ Ajustado |
| `createdAt` | `created_at` | ✅ Automático de BD |
| `createdBy` | ❌ No existe | ✅ Eliminado del código |
| `updatedAt` | ❌ No existe | ✅ Eliminado del código |
| `comments[]` | `task_comments` | ✅ Tabla separada |

### Comentarios
| Código Anterior | Base de Datos | Notas |
|----------------|---------------|-------|
| `text` | `comment` | ✅ Ajustado |
| `userId` | ❌ No existe | ✅ Eliminado (no necesario) |
| `userRole` | ❌ No existe | ✅ Eliminado (no necesario) |
| `createdAt` | `created_at` | ✅ Automático de BD |

---

## 🚀 Configuración Requerida

### 1. Variables de Entorno

Crear archivo `.env`:
```env
# JWT Configuration
JWT_SECRET=tu_secreto_super_seguro_aqui_cambiar_en_produccion
JWT_EXPIRES_IN=24h

# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_manager
DB_USER=postgres
DB_PASSWORD=postgres
```

### 2. Crear Base de Datos

```sql
CREATE DATABASE task_manager;
```

### 3. Ejecutar Script SQL

Ejecutar el archivo `database.sql` para crear las tablas:
```bash
psql -U postgres -d task_manager -f database.sql
```

O ejecutar manualmente las sentencias SQL del archivo `database.sql`.

---

## ⚠️ Cambios Importantes

### 1. Fechas
- Las fechas ahora se manejan como tipo `DATE` (no `TIMESTAMP`)
- Formato: `YYYY-MM-DD`
- La conversión se hace automáticamente en `taskService.validateDate()`

### 2. Comentarios
- Los comentarios ya no están en un array dentro de `tasks`
- Ahora están en la tabla separada `task_comments`
- Se agregan automáticamente cuando se obtiene una tarea
- No se guarda `userId` ni `userRole` en comentarios (según estructura de BD)

### 3. Campos Eliminados
- `email` en usuarios (no existe en BD)
- `createdBy` en tareas (no existe en BD)
- `updatedAt` en tareas (no existe en BD)
- `userId` y `userRole` en comentarios (no existen en BD)

### 4. Nombres de Campos
- Todos los campos ahora usan `snake_case` para coincidir con PostgreSQL
- El código JavaScript mantiene `camelCase` internamente y convierte al hacer queries

---

## 🧪 Pruebas

### Verificar Conexión
```bash
npm start
```

Deberías ver:
```
✅ Conectado a PostgreSQL
🚀 Servidor corriendo en http://localhost:3000
```

### Probar Endpoints
1. Login: `POST /auth/login`
2. Listar tareas: `GET /tasks`
3. Crear tarea: `POST /tasks` (como ADMIN)
4. Agregar comentario: `POST /tasks/:id/comments` (tarea vencida)

---

## 📦 Archivos Creados/Modificados

### Nuevos Archivos:
- ✅ `src/config/db.js` - Configuración PostgreSQL
- ✅ `src/models/TaskComment.js` - Modelo de comentarios
- ✅ `database.sql` - Script de creación de BD

### Archivos Modificados:
- ✅ `src/models/User.js` - Ahora usa PostgreSQL
- ✅ `src/models/Task.js` - Ahora usa PostgreSQL
- ✅ `src/services/userService.js` - Ajustado para BD real
- ✅ `src/services/taskService.js` - Ajustado para BD real
- ✅ `src/services/authService.js` - Campo ajustado
- ✅ `src/controllers/taskController.js` - Await agregado
- ✅ `src/config/database.js` - Simplificado

---

## ✅ Checklist de Verificación

- [x] Configuración de PostgreSQL creada
- [x] Modelos actualizados para usar BD real
- [x] Nombres de campos ajustados (snake_case)
- [x] Campos inexistentes eliminados
- [x] Comentarios movidos a tabla separada
- [x] Fechas convertidas a formato DATE
- [x] Todos los métodos async/await
- [x] Script SQL de creación de BD
- [x] Variables de entorno documentadas

---

## 🎯 Próximos Pasos

1. **Crear la base de datos:**
   ```sql
   CREATE DATABASE task_manager;
   ```

2. **Ejecutar el script SQL:**
   ```bash
   psql -U postgres -d task_manager -f database.sql
   ```

3. **Configurar variables de entorno:**
   - Copiar `.env.example` a `.env`
   - Ajustar credenciales de BD

4. **Probar la aplicación:**
   ```bash
   npm start
   ```

---

## 📚 Notas Adicionales

- Los tokens invalidados siguen en memoria (Set). En producción, considerar Redis o BD.
- Las fechas de vencimiento se comparan solo por día (sin hora).
- Los comentarios se agregan automáticamente cuando se obtiene una tarea.
- No hay campo `updated_at` en tareas, por lo que no se actualiza automáticamente.
