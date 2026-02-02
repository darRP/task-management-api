# 📋 CRUD de Tareas - Documentación

## ✅ Implementación completada

Se ha implementado un CRUD completo de tareas con las siguientes características:

### 🔐 Reglas de negocio implementadas

1. **Solo ADMIN puede crear tareas**
   - El endpoint `POST /tasks` está protegido con middleware de autorización
   - Solo usuarios con rol `ADMIN` pueden crear tareas

2. **Asignación solo a EJECUTOR**
   - Las tareas solo se pueden asignar a usuarios con rol `EJECUTOR`
   - Si se intenta asignar a otro rol, se retorna error de validación

3. **Restricciones de actualización y eliminación**
   - Solo se pueden actualizar tareas con estado `ASIGNADO`
   - Solo se pueden eliminar tareas con estado `ASIGNADO`
   - Si la tarea está en otro estado, se retorna error

4. **Estados válidos**
   - `ASIGNADO` - Tarea recién creada
   - `EN_PROCESO` - Tarea en ejecución
   - `COMPLETADO` - Tarea finalizada
   - `VENCIDO` - Tarea con fecha de vencimiento pasada

5. **Transiciones de estado**
   - `ASIGNADO` → `EN_PROCESO`
   - `EN_PROCESO` → `COMPLETADO` o `VENCIDO`
   - `VENCIDO` → `EN_PROCESO` (reactivación)
   - `COMPLETADO` → No se puede cambiar

6. **Actualización de estado**
   - Los EJECUTOR solo pueden actualizar el estado de sus propias tareas
   - Los ADMIN pueden actualizar el estado de cualquier tarea

---

## 📍 Endpoints implementados

### Tareas (todos los roles autenticados pueden ver)

- `GET /tasks` - Listar todas las tareas
- `GET /tasks/:id` - Obtener tarea por ID
- `GET /tasks/assigned/:userId` - Obtener tareas asignadas a un usuario

### Tareas (solo ADMIN)

- `POST /tasks` - Crear nueva tarea
- `PUT /tasks/:id` - Actualizar tarea (solo si estado es ASIGNADO)
- `DELETE /tasks/:id` - Eliminar tarea (solo si estado es ASIGNADO)

### Actualización de estado (ADMIN o EJECUTOR asignado)

- `PATCH /tasks/:id/status` - Actualizar solo el estado de la tarea

---

## 📝 Estructura de una tarea

```json
{
  "id": 1,
  "title": "Título de la tarea",
  "description": "Descripción detallada de la tarea",
  "dueDate": "2024-12-31T23:59:59.000Z",
  "status": "ASIGNADO",
  "assignedUserId": 2,
  "createdBy": "ADMIN",
  "createdAt": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:00:00.000Z"
}
```

---

## 📝 Ejemplos de uso

### 1. Crear tarea (solo ADMIN)

```json
POST /tasks
Authorization: Bearer <token_admin>

{
  "title": "Implementar nueva funcionalidad",
  "description": "Desarrollar y probar la nueva funcionalidad X",
  "dueDate": "2024-12-31T23:59:59.000Z",
  "assignedUserId": 2
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Tarea creada exitosamente",
  "data": {
    "id": 1,
    "title": "Implementar nueva funcionalidad",
    "description": "Desarrollar y probar la nueva funcionalidad X",
    "dueDate": "2024-12-31T23:59:59.000Z",
    "status": "ASIGNADO",
    "assignedUserId": 2,
    "createdBy": "ADMIN",
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z"
  }
}
```

### 2. Listar todas las tareas

```json
GET /tasks
Authorization: Bearer <token>
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Implementar nueva funcionalidad",
      "description": "Desarrollar y probar la nueva funcionalidad X",
      "dueDate": "2024-12-31T23:59:59.000Z",
      "status": "ASIGNADO",
      "assignedUserId": 2
    }
  ],
  "count": 1
}
```

### 3. Obtener tareas asignadas a un usuario

```json
GET /tasks/assigned/2
Authorization: Bearer <token>
```

### 4. Actualizar tarea (solo ADMIN, solo si estado es ASIGNADO)

```json
PUT /tasks/1
Authorization: Bearer <token_admin>

{
  "title": "Título actualizado",
  "description": "Descripción actualizada",
  "dueDate": "2025-01-31T23:59:59.000Z"
}
```

### 5. Actualizar estado (ADMIN o EJECUTOR asignado)

```json
PATCH /tasks/1/status
Authorization: Bearer <token>

{
  "status": "EN_PROCESO"
}
```

**Transiciones válidas:**
- `ASIGNADO` → `EN_PROCESO` ✅
- `EN_PROCESO` → `COMPLETADO` ✅
- `EN_PROCESO` → `VENCIDO` ✅
- `VENCIDO` → `EN_PROCESO` ✅
- `COMPLETADO` → (cualquier estado) ❌

### 6. Eliminar tarea (solo ADMIN, solo si estado es ASIGNADO)

```json
DELETE /tasks/1
Authorization: Bearer <token_admin>
```

---

## 🔒 Validaciones implementadas

### Al crear tarea:
- ✅ Solo ADMIN puede crear
- ✅ Título es requerido y no puede estar vacío
- ✅ Descripción es requerida y no puede estar vacía
- ✅ Fecha de vencimiento es requerida y debe ser válida
- ✅ Usuario asignado es requerido
- ✅ Usuario asignado debe existir
- ✅ Usuario asignado debe tener rol EJECUTOR
- ✅ Estado inicial siempre es `ASIGNADO`

### Al actualizar tarea:
- ✅ Solo ADMIN puede actualizar
- ✅ Solo se puede actualizar si estado es `ASIGNADO`
- ✅ Si se actualiza `assignedUserId`, debe ser EJECUTOR
- ✅ Fecha de vencimiento debe ser válida
- ✅ Estado debe ser uno de los válidos

### Al eliminar tarea:
- ✅ Solo ADMIN puede eliminar
- ✅ Solo se puede eliminar si estado es `ASIGNADO`

### Al actualizar estado:
- ✅ ADMIN puede actualizar cualquier tarea
- ✅ EJECUTOR solo puede actualizar sus propias tareas
- ✅ Estado debe ser válido
- ✅ Transición de estado debe ser válida

---

## 🧪 Flujo de prueba recomendado

1. **Login como ADMIN**
   ```bash
   POST /auth/login
   { "username": "admin", "password": "admin123" }
   ```

2. **Crear tarea**
   ```bash
   POST /tasks
   {
     "title": "Tarea de prueba",
     "description": "Descripción de prueba",
     "dueDate": "2024-12-31T23:59:59.000Z",
     "assignedUserId": 2
   }
   ```
   - Guardar el ID de la tarea creada

3. **Listar tareas**
   ```bash
   GET /tasks
   ```

4. **Actualizar tarea (debe funcionar porque está ASIGNADO)**
   ```bash
   PUT /tasks/1
   { "title": "Título actualizado" }
   ```

5. **Login como EJECUTOR**
   ```bash
   POST /auth/login
   { "username": "ejecutor", "password": "ejecutor123" }
   ```

6. **Actualizar estado a EN_PROCESO**
   ```bash
   PATCH /tasks/1/status
   { "status": "EN_PROCESO" }
   ```

7. **Intentar actualizar tarea (debe fallar porque no está ASIGNADO)**
   ```bash
   PUT /tasks/1
   { "title": "Nuevo título" }
   ```
   - Debe retornar error: "No se puede actualizar una tarea con estado EN_PROCESO"

8. **Actualizar estado a COMPLETADO**
   ```bash
   PATCH /tasks/1/status
   { "status": "COMPLETADO" }
   ```

9. **Login como ADMIN y intentar eliminar (debe fallar)**
   ```bash
   DELETE /tasks/1
   ```
   - Debe retornar error: "No se puede eliminar una tarea con estado COMPLETADO"

---

## ⚠️ Errores comunes

### Error 403 - Solo los administradores pueden crear tareas
- Solo usuarios `ADMIN` pueden crear tareas
- Verifica que hayas hecho login como `admin`

### Error 400 - Solo se pueden asignar tareas a usuarios con rol EJECUTOR
- El `assignedUserId` debe ser un usuario con rol `EJECUTOR`
- Verifica que el usuario exista y tenga el rol correcto

### Error 400 - No se puede actualizar una tarea con estado X
- Solo se pueden actualizar tareas con estado `ASIGNADO`
- Primero cambia el estado a `ASIGNADO` o crea una nueva tarea

### Error 400 - No se puede eliminar una tarea con estado X
- Solo se pueden eliminar tareas con estado `ASIGNADO`
- Las tareas en otros estados no se pueden eliminar

### Error 400 - No se puede cambiar el estado de X a Y
- La transición de estado no es válida
- Revisa las transiciones permitidas en la documentación

### Error 403 - Solo puedes actualizar el estado de tus propias tareas
- Si eres EJECUTOR, solo puedes actualizar tareas asignadas a ti
- Verifica que el `assignedUserId` de la tarea coincida con tu ID

---

## 🔄 Automatización de estados

El sistema verifica automáticamente las tareas vencidas:
- Cuando se listan las tareas, se verifica si alguna tiene fecha de vencimiento pasada
- Si una tarea tiene fecha pasada y no está `COMPLETADO` ni `VENCIDO`, se actualiza automáticamente a `VENCIDO`

---

## 📦 Archivos creados/modificados

### Nuevos archivos:
- `src/models/Task.js` - Modelo de tareas
- `src/services/taskService.js` - Lógica de negocio de tareas
- `src/controllers/taskController.js` - Controlador de tareas
- `src/routes/taskRoutes.js` - Rutas de tareas

### Archivos modificados:
- `src/config/database.js` - Agregado array de tareas
- `src/app.js` - Agregadas rutas `/tasks`
- `postman_collection.json` - Agregados endpoints de tareas

---

## 🎯 Próximos pasos sugeridos

1. **Filtros**: Agregar filtros por estado, fecha, usuario asignado
2. **Paginación**: Agregar paginación a `GET /tasks`
3. **Búsqueda**: Agregar búsqueda por título o descripción
4. **Notificaciones**: Notificar cuando una tarea está por vencer
5. **Historial**: Guardar historial de cambios de estado
6. **Comentarios**: Agregar comentarios a las tareas
7. **Archivos adjuntos**: Permitir adjuntar archivos a las tareas
