# 👷 Funcionalidades para Usuarios EJECUTOR

## ✅ Implementación completada

Se han implementado todas las funcionalidades específicas para usuarios con rol `EJECUTOR`:

### 🔐 Funcionalidades implementadas

1. **Listar solo sus tareas asignadas**
   - Endpoint: `GET /tasks/my-tasks`
   - Solo muestra las tareas asignadas al usuario autenticado

2. **Ver detalle de una tarea**
   - Endpoint: `GET /tasks/:id`
   - Solo puede ver tareas que le están asignadas
   - Si intenta ver una tarea de otro usuario, retorna error 403

3. **Actualizar estado de la tarea**
   - Endpoint: `PATCH /tasks/:id/status`
   - Solo puede actualizar sus propias tareas
   - **No puede actualizar tareas vencidas**

4. **Agregar comentario a tareas vencidas**
   - Endpoint: `POST /tasks/:id/comments`
   - Solo puede comentar sus propias tareas
   - **Solo se puede comentar si la tarea está vencida**

---

## 📍 Endpoints específicos para EJECUTOR

### 1. Listar mis tareas

```json
GET /tasks/my-tasks
Authorization: Bearer <token_ejecutor>
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Tarea de ejemplo",
      "description": "Descripción de la tarea",
      "dueDate": "2024-12-31T23:59:59.000Z",
      "status": "ASIGNADO",
      "assignedUserId": 2,
      "comments": []
    }
  ],
  "count": 1
}
```

### 2. Ver detalle de mi tarea

```json
GET /tasks/1
Authorization: Bearer <token_ejecutor>
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Tarea de ejemplo",
    "description": "Descripción de la tarea",
    "dueDate": "2024-12-31T23:59:59.000Z",
    "status": "ASIGNADO",
    "assignedUserId": 2,
    "createdBy": "ADMIN",
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z",
    "comments": []
  }
}
```

**Si intenta ver una tarea que no le pertenece:**
```json
{
  "success": false,
  "message": "Solo puedes ver tus propias tareas"
}
```

### 3. Actualizar estado de mi tarea

```json
PATCH /tasks/1/status
Authorization: Bearer <token_ejecutor>

{
  "status": "EN_PROCESO"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Estado de la tarea actualizado exitosamente",
  "data": {
    "id": 1,
    "status": "EN_PROCESO",
    ...
  }
}
```

**Si intenta actualizar una tarea vencida:**
```json
{
  "success": false,
  "message": "No se puede actualizar el estado de una tarea vencida"
}
```

**Si intenta actualizar una tarea de otro usuario:**
```json
{
  "success": false,
  "message": "Solo puedes actualizar el estado de tus propias tareas"
}
```

### 4. Agregar comentario a tarea vencida

```json
POST /tasks/2/comments
Authorization: Bearer <token_ejecutor>

{
  "comment": "Esta tarea se retrasó debido a problemas técnicos"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Comentario agregado exitosamente",
  "data": {
    "id": 2,
    "title": "Tarea vencida",
    "status": "VENCIDO",
    "comments": [
      {
        "id": 1,
        "text": "Esta tarea se retrasó debido a problemas técnicos",
        "userId": 2,
        "userRole": "EJECUTOR",
        "createdAt": "2024-01-15T12:00:00.000Z"
      }
    ],
    ...
  }
}
```

**Si intenta comentar una tarea no vencida:**
```json
{
  "success": false,
  "message": "Solo se pueden agregar comentarios a tareas vencidas"
}
```

**Si intenta comentar una tarea de otro usuario:**
```json
{
  "success": false,
  "message": "Solo puedes comentar tus propias tareas"
}
```

---

## 🔒 Validaciones implementadas

### Para EJECUTOR:

1. **Listar tareas**
   - ✅ Solo ve sus propias tareas asignadas
   - ✅ No puede ver tareas de otros usuarios

2. **Ver detalle de tarea**
   - ✅ Solo puede ver tareas que le están asignadas
   - ❌ Si intenta ver tarea de otro usuario → Error 403

3. **Actualizar estado**
   - ✅ Solo puede actualizar sus propias tareas
   - ❌ No puede actualizar tareas vencidas
   - ❌ No puede actualizar tareas de otros usuarios
   - ✅ Debe seguir las transiciones válidas de estado

4. **Agregar comentario**
   - ✅ Solo puede comentar sus propias tareas
   - ✅ Solo puede comentar si la tarea está vencida
   - ❌ No puede comentar tareas no vencidas
   - ❌ No puede comentar tareas de otros usuarios

---

## 🧪 Flujo de prueba recomendado

### Escenario 1: EJECUTOR trabajando con sus tareas

1. **Login como EJECUTOR**
   ```bash
   POST /auth/login
   { "username": "ejecutor", "password": "ejecutor123" }
   ```

2. **Listar mis tareas**
   ```bash
   GET /tasks/my-tasks
   Authorization: Bearer <token>
   ```
   - Debe mostrar solo las tareas asignadas al ejecutor (ID: 2)

3. **Ver detalle de una de mis tareas**
   ```bash
   GET /tasks/1
   Authorization: Bearer <token>
   ```
   - Debe funcionar si la tarea está asignada al ejecutor

4. **Actualizar estado a EN_PROCESO**
   ```bash
   PATCH /tasks/1/status
   Authorization: Bearer <token>
   { "status": "EN_PROCESO" }
   ```
   - Debe funcionar si la tarea no está vencida

5. **Intentar ver tarea de otro usuario (debe fallar)**
   ```bash
   GET /tasks/999
   Authorization: Bearer <token>
   ```
   - Debe retornar error 403 si la tarea no está asignada al ejecutor

### Escenario 2: EJECUTOR con tarea vencida

1. **Login como EJECUTOR**
   ```bash
   POST /auth/login
   { "username": "ejecutor", "password": "ejecutor123" }
   ```

2. **Ver tarea vencida**
   ```bash
   GET /tasks/2
   Authorization: Bearer <token>
   ```
   - Debe mostrar la tarea con estado VENCIDO

3. **Intentar actualizar estado (debe fallar)**
   ```bash
   PATCH /tasks/2/status
   Authorization: Bearer <token>
   { "status": "EN_PROCESO" }
   ```
   - Debe retornar error: "No se puede actualizar el estado de una tarea vencida"

4. **Agregar comentario (debe funcionar)**
   ```bash
   POST /tasks/2/comments
   Authorization: Bearer <token>
   { "comment": "La tarea se retrasó por problemas técnicos" }
   ```
   - Debe agregar el comentario exitosamente

5. **Intentar comentar tarea no vencida (debe fallar)**
   ```bash
   POST /tasks/1/comments
   Authorization: Bearer <token>
   { "comment": "Comentario de prueba" }
   ```
   - Debe retornar error: "Solo se pueden agregar comentarios a tareas vencidas"

---

## ⚠️ Errores comunes

### Error 403 - Solo puedes ver tus propias tareas
- El EJECUTOR está intentando ver una tarea que no le está asignada
- Verifica que el `assignedUserId` de la tarea coincida con el ID del usuario autenticado

### Error 400 - No se puede actualizar el estado de una tarea vencida
- El EJECUTOR está intentando actualizar una tarea que ya está vencida
- Las tareas vencidas no se pueden actualizar por EJECUTOR
- Solo se pueden agregar comentarios a tareas vencidas

### Error 400 - Solo se pueden agregar comentarios a tareas vencidas
- El EJECUTOR está intentando comentar una tarea que no está vencida
- Verifica que la fecha de vencimiento haya pasado y el estado sea VENCIDO

### Error 403 - Solo puedes comentar tus propias tareas
- El EJECUTOR está intentando comentar una tarea de otro usuario
- Verifica que el `assignedUserId` de la tarea coincida con el ID del usuario autenticado

---

## 📊 Estructura de comentarios

Los comentarios se almacenan en el array `comments` de cada tarea:

```json
{
  "comments": [
    {
      "id": 1,
      "text": "Comentario sobre la tarea vencida",
      "userId": 2,
      "userRole": "EJECUTOR",
      "createdAt": "2024-01-15T12:00:00.000Z"
    }
  ]
}
```

**Campos:**
- `id`: ID único del comentario
- `text`: Texto del comentario
- `userId`: ID del usuario que hizo el comentario
- `userRole`: Rol del usuario que hizo el comentario
- `createdAt`: Fecha y hora de creación del comentario

---

## 🔄 Diferencias entre ADMIN y EJECUTOR

| Funcionalidad | ADMIN | EJECUTOR |
|--------------|-------|----------|
| Ver todas las tareas | ✅ | ❌ |
| Ver solo mis tareas | ✅ | ✅ |
| Crear tareas | ✅ | ❌ |
| Actualizar tareas | ✅ (solo ASIGNADO) | ❌ |
| Eliminar tareas | ✅ (solo ASIGNADO) | ❌ |
| Actualizar estado | ✅ (cualquier tarea) | ✅ (solo mis tareas, no vencidas) |
| Agregar comentarios | ✅ (cualquier tarea) | ✅ (solo mis tareas vencidas) |

---

## 📦 Archivos modificados

### Archivos actualizados:
- `src/models/Task.js` - Agregado método `addComment`
- `src/services/taskService.js` - Agregados métodos para EJECUTOR y validaciones
- `src/controllers/taskController.js` - Agregados métodos `getMyTasks` y `addComment`
- `src/routes/taskRoutes.js` - Agregadas rutas `/my-tasks` y `/:id/comments`
- `src/config/database.js` - Agregado array `comments` a tareas y tarea vencida de ejemplo
- `postman_collection.json` - Agregada sección "Tasks - Ejecutor"

---

## 🎯 Próximos pasos sugeridos

1. **Editar comentarios**: Permitir editar comentarios propios
2. **Eliminar comentarios**: Permitir eliminar comentarios propios
3. **Notificaciones**: Notificar cuando se agrega un comentario a una tarea vencida
4. **Historial**: Guardar historial de cambios de estado con timestamps
5. **Filtros**: Agregar filtros por estado en `GET /tasks/my-tasks`
