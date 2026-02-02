# 🔍 Funcionalidades para Usuarios AUDITOR

## ✅ Implementación completada

Se han implementado todas las funcionalidades específicas para usuarios con rol `AUDITOR`:

### 🔐 Funcionalidades implementadas

1. **Listar todas las tareas**
   - Endpoint: `GET /tasks`
   - Puede ver todas las tareas del sistema
   - Ve estado y usuario asignado de cada tarea

2. **Ver detalle de cualquier tarea**
   - Endpoint: `GET /tasks/:id`
   - Puede ver el detalle completo de cualquier tarea
   - Incluye: título, descripción, fecha vencimiento, estado, usuario asignado, comentarios

3. **Ver tareas asignadas a un usuario**
   - Endpoint: `GET /tasks/assigned/:userId`
   - Puede ver todas las tareas asignadas a cualquier usuario

4. **Solo lectura - Sin permisos de modificación**
   - ❌ No puede crear tareas
   - ❌ No puede actualizar tareas
   - ❌ No puede eliminar tareas
   - ❌ No puede actualizar estado de tareas
   - ❌ No puede agregar comentarios

---

## 📍 Endpoints disponibles para AUDITOR

### 1. Listar todas las tareas

```json
GET /tasks
Authorization: Bearer <token_auditor>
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
      "createdBy": "ADMIN",
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-15T10:00:00.000Z",
      "comments": []
    },
    {
      "id": 2,
      "title": "Tarea vencida",
      "description": "Tarea que está vencida",
      "dueDate": "2024-01-01T00:00:00.000Z",
      "status": "VENCIDO",
      "assignedUserId": 2,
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
  ],
  "count": 2
}
```

### 2. Ver detalle de una tarea

```json
GET /tasks/1
Authorization: Bearer <token_auditor>
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Tarea de ejemplo",
    "description": "Descripción detallada de la tarea",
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

**Información visible:**
- ✅ Título
- ✅ Descripción
- ✅ Fecha de vencimiento
- ✅ Estado actual
- ✅ Usuario asignado (ID)
- ✅ Fecha de creación
- ✅ Fecha de última actualización
- ✅ Comentarios (si los hay)

### 3. Ver tareas asignadas a un usuario

```json
GET /tasks/assigned/2
Authorization: Bearer <token_auditor>
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Tarea de ejemplo",
      "status": "ASIGNADO",
      "assignedUserId": 2
    },
    {
      "id": 2,
      "title": "Tarea vencida",
      "status": "VENCIDO",
      "assignedUserId": 2
    }
  ],
  "count": 2
}
```

---

## 🔒 Restricciones implementadas

### AUDITOR NO puede:

1. **Crear tareas**
   ```json
   POST /tasks
   Authorization: Bearer <token_auditor>
   ```
   **Respuesta:**
   ```json
   {
     "success": false,
     "message": "Acceso denegado. Roles permitidos: ADMIN"
   }
   ```

2. **Actualizar tareas**
   ```json
   PUT /tasks/1
   Authorization: Bearer <token_auditor>
   ```
   **Respuesta:**
   ```json
   {
     "success": false,
     "message": "Acceso denegado. Roles permitidos: ADMIN"
   }
   ```

3. **Eliminar tareas**
   ```json
   DELETE /tasks/1
   Authorization: Bearer <token_auditor>
   ```
   **Respuesta:**
   ```json
   {
     "success": false,
     "message": "Acceso denegado. Roles permitidos: ADMIN"
   }
   ```

4. **Actualizar estado de tareas**
   ```json
   PATCH /tasks/1/status
   Authorization: Bearer <token_auditor>
   {
     "status": "EN_PROCESO"
   }
   ```
   **Respuesta:**
   ```json
   {
     "success": false,
     "message": "Los auditores solo tienen permisos de lectura. No pueden modificar tareas"
   }
   ```

5. **Agregar comentarios**
   ```json
   POST /tasks/1/comments
   Authorization: Bearer <token_auditor>
   {
     "comment": "Comentario de prueba"
   }
   ```
   **Respuesta:**
   ```json
   {
     "success": false,
     "message": "Los auditores solo tienen permisos de lectura. No pueden agregar comentarios"
   }
   ```

---

## 🧪 Flujo de prueba recomendado

### Escenario: AUDITOR revisando tareas

1. **Login como AUDITOR**
   ```bash
   POST /auth/login
   { "username": "auditor", "password": "auditor123" }
   ```

2. **Listar todas las tareas**
   ```bash
   GET /tasks
   Authorization: Bearer <token>
   ```
   - Debe mostrar todas las tareas del sistema
   - Debe incluir estado y usuario asignado

3. **Ver detalle de una tarea**
   ```bash
   GET /tasks/1
   Authorization: Bearer <token>
   ```
   - Debe mostrar toda la información de la tarea

4. **Ver tareas asignadas a un usuario**
   ```bash
   GET /tasks/assigned/2
   Authorization: Bearer <token>
   ```
   - Debe mostrar todas las tareas del usuario con ID 2

5. **Intentar crear tarea (debe fallar)**
   ```bash
   POST /tasks
   Authorization: Bearer <token>
   {
     "title": "Nueva tarea",
     "description": "Descripción",
     "dueDate": "2024-12-31T23:59:59.000Z",
     "assignedUserId": 2
   }
   ```
   - Debe retornar error 403

6. **Intentar actualizar estado (debe fallar)**
   ```bash
   PATCH /tasks/1/status
   Authorization: Bearer <token>
   { "status": "EN_PROCESO" }
   ```
   - Debe retornar error 403 con mensaje específico

7. **Intentar agregar comentario (debe fallar)**
   ```bash
   POST /tasks/1/comments
   Authorization: Bearer <token>
   { "comment": "Comentario de prueba" }
   ```
   - Debe retornar error 403 con mensaje específico

---

## 📊 Comparación de permisos por rol

| Funcionalidad | ADMIN | EJECUTOR | AUDITOR |
|--------------|-------|----------|---------|
| **Ver todas las tareas** | ✅ | ❌ | ✅ |
| **Ver solo mis tareas** | ✅ | ✅ | N/A |
| **Ver detalle de cualquier tarea** | ✅ | ❌ (solo propias) | ✅ |
| **Crear tareas** | ✅ | ❌ | ❌ |
| **Actualizar tareas** | ✅ | ❌ | ❌ |
| **Eliminar tareas** | ✅ | ❌ | ❌ |
| **Actualizar estado** | ✅ | ✅ (solo propias, no vencidas) | ❌ |
| **Agregar comentarios** | ✅ | ✅ (solo propias vencidas) | ❌ |

---

## 💡 Casos de uso para AUDITOR

### 1. Auditoría de tareas
- Revisar todas las tareas del sistema
- Verificar estados y asignaciones
- Identificar tareas vencidas
- Revisar comentarios en tareas vencidas

### 2. Reportes y análisis
- Listar todas las tareas por estado
- Ver tareas asignadas a usuarios específicos
- Analizar fechas de vencimiento
- Revisar historial de comentarios

### 3. Supervisión
- Monitorear el progreso de tareas
- Verificar asignaciones correctas
- Identificar problemas o retrasos
- Generar reportes de estado

---

## ⚠️ Errores comunes

### Error 403 - Acceso denegado. Roles permitidos: ADMIN
- El AUDITOR está intentando realizar una acción que solo ADMIN puede hacer
- Las acciones permitidas para AUDITOR son solo de lectura

### Error 403 - Los auditores solo tienen permisos de lectura
- El AUDITOR está intentando modificar una tarea (actualizar estado o agregar comentario)
- AUDITOR solo puede leer información, no modificarla

---

## 📦 Archivos modificados

### Archivos actualizados:
- `src/services/taskService.js` - Agregadas validaciones para bloquear modificaciones de AUDITOR
- `src/controllers/taskController.js` - Asegurado que AUDITOR puede ver todas las tareas
- `FUNCIONALIDADES_AUDITOR.md` - Documentación completa (este archivo)

### Endpoints ya configurados:
- `GET /tasks` - Ya permitía acceso a todos los roles autenticados ✅
- `GET /tasks/:id` - Ya permitía acceso a todos los roles autenticados ✅
- `GET /tasks/assigned/:userId` - Ya permitía acceso a todos los roles autenticados ✅
- `POST /tasks` - Ya estaba protegido solo para ADMIN ✅
- `PUT /tasks/:id` - Ya estaba protegido solo para ADMIN ✅
- `DELETE /tasks/:id` - Ya estaba protegido solo para ADMIN ✅

---

## 🎯 Resumen

Los usuarios **AUDITOR** tienen acceso completo de **solo lectura** a todas las tareas del sistema:

✅ **Pueden:**
- Ver todas las tareas
- Ver detalle de cualquier tarea
- Ver estado y usuario asignado
- Ver tareas asignadas a cualquier usuario
- Ver comentarios en tareas

❌ **No pueden:**
- Crear tareas
- Actualizar tareas
- Eliminar tareas
- Cambiar estado de tareas
- Agregar comentarios

Esto les permite realizar auditorías y generar reportes sin riesgo de modificar datos accidentalmente.
