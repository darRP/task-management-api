# 📝 Endpoints que Escriben en la Base de Datos

Lista completa de todos los endpoints que realizan operaciones de escritura (INSERT, UPDATE, DELETE) en la base de datos PostgreSQL.

---

## 📊 Resumen por Tipo de Operación

| Operación | Cantidad | Tablas Afectadas |
|-----------|----------|------------------|
| **INSERT** | 3 | `users`, `tasks`, `task_comments` |
| **UPDATE** | 5 | `users`, `tasks` |
| **DELETE** | 2 | `users`, `tasks` |
| **TOTAL** | **10 endpoints** | 3 tablas |

---

## ✅ Endpoints de ESCRITURA

### 🔵 INSERT (Crear Registros)

#### 1. **POST /users** - Crear Usuario
- **Tabla:** `users`
- **Operación:** `INSERT INTO users`
- **Rol Requerido:** ADMIN
- **Campos que guarda:**
  - `username`
  - `password` (hasheado con bcrypt)
  - `role` (EJECUTOR o AUDITOR)
  - `must_change_password` (true por defecto si no se proporciona contraseña)
  - `created_at` (automático)

**Ejemplo:**
```json
POST /users
{
  "username": "nuevo_ejecutor",
  "role": "EJECUTOR"
}
```

---

#### 2. **POST /tasks** - Crear Tarea
- **Tabla:** `tasks`
- **Operación:** `INSERT INTO tasks`
- **Rol Requerido:** ADMIN
- **Campos que guarda:**
  - `title`
  - `description`
  - `due_date`
  - `status` (siempre "ASIGNADO" por defecto)
  - `assigned_to` (ID del usuario EJECUTOR)
  - `created_at` (automático)

**Ejemplo:**
```json
POST /tasks
{
  "title": "Implementar autenticación JWT",
  "description": "Desarrollar el sistema de autenticación",
  "dueDate": "2024-12-31",
  "assignedUserId": 2
}
```

---

#### 3. **POST /tasks/:id/comments** - Agregar Comentario
- **Tabla:** `task_comments`
- **Operación:** `INSERT INTO task_comments`
- **Rol Requerido:** ADMIN o EJECUTOR (asignado a la tarea)
- **Restricción:** EJECUTOR solo puede comentar tareas vencidas
- **Campos que guarda:**
  - `task_id`
  - `comment`
  - `created_at` (automático)

**Ejemplo:**
```json
POST /tasks/2/comments
{
  "comment": "Esta tarea se retrasó debido a problemas técnicos"
}
```

---

### 🟡 UPDATE (Actualizar Registros)

#### 4. **PUT /users/:id** - Actualizar Usuario
- **Tabla:** `users`
- **Operación:** `UPDATE users SET ... WHERE id = ?`
- **Rol Requerido:** ADMIN
- **Restricción:** No se pueden modificar usuarios ADMIN
- **Campos que puede actualizar:**
  - `username`
  - `password` (hasheado con bcrypt)
  - `role` (solo EJECUTOR o AUDITOR)
  - `must_change_password` (se desactiva si se actualiza password)

**Ejemplo:**
```json
PUT /users/2
{
  "username": "ejecutor_actualizado",
  "role": "EJECUTOR"
}
```

---

#### 5. **PUT /auth/change-password** - Cambiar Contraseña
- **Tabla:** `users`
- **Operación:** `UPDATE users SET password = ?, must_change_password = false WHERE id = ?`
- **Rol Requerido:** Cualquier usuario autenticado
- **Campos que actualiza:**
  - `password` (nuevo hash con bcrypt)
  - `must_change_password` (siempre se establece en `false`)

**Ejemplo:**
```json
PUT /auth/change-password
{
  "currentPassword": "admin123",
  "newPassword": "nuevaContraseña123"
}
```

---

#### 6. **PUT /tasks/:id** - Actualizar Tarea
- **Tabla:** `tasks`
- **Operación:** `UPDATE tasks SET ... WHERE id = ?`
- **Rol Requerido:** ADMIN
- **Restricción:** Solo se puede actualizar si el estado es "ASIGNADO"
- **Campos que puede actualizar:**
  - `title`
  - `description`
  - `due_date`
  - `status`
  - `assigned_to` (debe ser usuario EJECUTOR)

**Ejemplo:**
```json
PUT /tasks/1
{
  "title": "Tarea actualizada",
  "description": "Nueva descripción",
  "dueDate": "2025-01-15"
}
```

---

#### 7. **PATCH /tasks/:id/status** - Actualizar Estado de Tarea
- **Tabla:** `tasks`
- **Operación:** `UPDATE tasks SET status = ? WHERE id = ?`
- **Rol Requerido:** ADMIN o EJECUTOR (solo sus tareas)
- **Restricciones:**
  - EJECUTOR no puede actualizar tareas vencidas
  - Debe seguir transiciones válidas de estados
- **Campo que actualiza:**
  - `status` (ASIGNADO, EN_PROCESO, COMPLETADO, VENCIDO)

**Ejemplo:**
```json
PATCH /tasks/1/status
{
  "status": "EN_PROCESO"
}
```

---

#### 8. **GET /tasks** - Actualizar Tareas Vencidas (Automático)
- **Tabla:** `tasks`
- **Operación:** `UPDATE tasks SET status = 'VENCIDO' WHERE ...`
- **Rol Requerido:** Cualquier usuario autenticado
- **Descripción:** 
  - Este endpoint actualiza automáticamente las tareas vencidas antes de listarlas
  - Marca como "VENCIDO" las tareas cuya `due_date` ya pasó y no están en estado "COMPLETADO" o "VENCIDO"
- **Campo que actualiza:**
  - `status` → "VENCIDO" (si aplica)

**Nota:** Este es un UPDATE automático que ocurre internamente al listar tareas.

---

### 🔴 DELETE (Eliminar Registros)

#### 9. **DELETE /users/:id** - Eliminar Usuario
- **Tabla:** `users`
- **Operación:** `DELETE FROM users WHERE id = ?`
- **Rol Requerido:** ADMIN
- **Restricción:** No se pueden eliminar usuarios ADMIN
- **Efecto:** Elimina el usuario de la base de datos

**Ejemplo:**
```json
DELETE /users/4
```

---

#### 10. **DELETE /tasks/:id** - Eliminar Tarea
- **Tabla:** `tasks`
- **Operación:** `DELETE FROM tasks WHERE id = ?`
- **Rol Requerido:** ADMIN
- **Restricción:** Solo se puede eliminar si el estado es "ASIGNADO"
- **Efecto:** 
  - Elimina la tarea de la base de datos
  - Los comentarios se eliminan automáticamente (CASCADE)

**Ejemplo:**
```json
DELETE /tasks/1
```

---

## 📋 Resumen por Tabla

### Tabla: `users`

| Endpoint | Método | Operación | Descripción |
|----------|--------|-----------|-------------|
| `/users` | POST | INSERT | Crear nuevo usuario |
| `/users/:id` | PUT | UPDATE | Actualizar usuario |
| `/users/:id` | DELETE | DELETE | Eliminar usuario |
| `/auth/change-password` | PUT | UPDATE | Cambiar contraseña |

**Total:** 4 endpoints que escriben en `users`

---

### Tabla: `tasks`

| Endpoint | Método | Operación | Descripción |
|----------|--------|-----------|-------------|
| `/tasks` | POST | INSERT | Crear nueva tarea |
| `/tasks/:id` | PUT | UPDATE | Actualizar tarea |
| `/tasks/:id` | DELETE | DELETE | Eliminar tarea |
| `/tasks/:id/status` | PATCH | UPDATE | Actualizar estado |
| `/tasks` | GET | UPDATE | Actualizar tareas vencidas (automático) |

**Total:** 5 endpoints que escriben en `tasks`

---

### Tabla: `task_comments`

| Endpoint | Método | Operación | Descripción |
|----------|--------|-----------|-------------|
| `/tasks/:id/comments` | POST | INSERT | Agregar comentario |

**Total:** 1 endpoint que escribe en `task_comments`

---

## 🔒 Endpoints de SOLO LECTURA

Estos endpoints **NO** escriben en la base de datos, solo leen:

- `GET /auth/profile` - Obtener perfil (lee de token JWT, no de BD)
- `GET /users` - Listar usuarios (SELECT)
- `GET /users/:id` - Obtener usuario (SELECT)
- `GET /tasks` - Listar tareas (SELECT + UPDATE automático de vencidas)
- `GET /tasks/my-tasks` - Listar mis tareas (SELECT)
- `GET /tasks/:id` - Obtener tarea (SELECT)
- `GET /tasks/assigned/:userId` - Tareas de un usuario (SELECT)
- `GET /health` - Health check (no toca BD)
- `POST /auth/login` - Login (solo lee, no escribe)
- `POST /auth/logout` - Logout (invalida token en memoria, no en BD)

---

## 📊 Estadísticas

### Por Tipo de Operación

- **INSERT:** 3 endpoints
  - 1 en `users`
  - 1 en `tasks`
  - 1 en `task_comments`

- **UPDATE:** 5 endpoints
  - 2 en `users` (actualizar usuario, cambiar contraseña)
  - 3 en `tasks` (actualizar tarea, actualizar estado, actualizar vencidas)

- **DELETE:** 2 endpoints
  - 1 en `users`
  - 1 en `tasks`

### Por Rol

- **ADMIN:** 8 endpoints de escritura
  - Crear/actualizar/eliminar usuarios
  - Crear/actualizar/eliminar tareas
  - Actualizar estado de cualquier tarea
  - Agregar comentarios a cualquier tarea

- **EJECUTOR:** 2 endpoints de escritura
  - Actualizar estado de sus tareas (no vencidas)
  - Agregar comentarios a sus tareas vencidas

- **AUDITOR:** 0 endpoints de escritura
  - Solo lectura

- **Cualquier autenticado:** 1 endpoint de escritura
  - Cambiar su propia contraseña

---

## ⚠️ Notas Importantes

1. **Logout NO escribe en BD:** El endpoint `POST /auth/logout` invalida tokens en memoria (Set), no en la base de datos.

2. **Actualización automática:** El endpoint `GET /tasks` actualiza automáticamente las tareas vencidas antes de listarlas.

3. **CASCADE:** Al eliminar una tarea, los comentarios se eliminan automáticamente por CASCADE en la base de datos.

4. **Validaciones:** Todos los endpoints de escritura tienen validaciones de:
   - Autenticación (token válido)
   - Autorización (rol requerido)
   - Datos (campos requeridos, formatos, restricciones de negocio)

---

## 🎯 Resumen Visual

```
ENDPOINTS DE ESCRITURA (10 total)

INSERT (3):
├── POST /users              → users
├── POST /tasks              → tasks
└── POST /tasks/:id/comments → task_comments

UPDATE (5):
├── PUT /users/:id           → users
├── PUT /auth/change-password → users
├── PUT /tasks/:id           → tasks
├── PATCH /tasks/:id/status  → tasks
└── GET /tasks               → tasks (automático)

DELETE (2):
├── DELETE /users/:id        → users
└── DELETE /tasks/:id       → tasks
```

---

**Total de endpoints que escriben en BD: 10**
