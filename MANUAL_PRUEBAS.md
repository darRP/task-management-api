# 📋 Manual de Pruebas - API REST Gestión de Tareas

Este manual te guiará paso a paso para probar todas las funcionalidades implementadas según los requisitos del **Ejercicio 1**.

---

## 🚀 Configuración Inicial

### 1. Importar Colección en Postman

1. Abre Postman
2. Click en **Import** (botón superior izquierdo)
3. Selecciona el archivo `postman_collection.json`
4. La colección se importará con todas las carpetas organizadas

### 2. Configurar Variables de Entorno

1. En Postman, crea un nuevo **Environment** (o usa el Global)
2. Agrega la variable:
   - **Variable:** `base_url`
   - **Initial Value:** `http://localhost:3000`
   - **Current Value:** `http://localhost:3000`

3. Selecciona este environment en el dropdown superior derecho

### 3. Verificar que el Servidor esté Corriendo

```bash
npm start
# o
npm run dev
```

Deberías ver: `🚀 Servidor corriendo en http://localhost:3000`

---

## 📝 Usuarios de Prueba Disponibles

| Usuario    | Contraseña    | Rol      | Descripción                    |
|------------|---------------|----------|--------------------------------|
| `admin`    | `admin123`    | ADMIN    | Administrador del sistema      |
| `ejecutor` | `ejecutor123` | EJECUTOR | Usuario ejecutor de tareas      |
| `auditor`  | `auditor123`  | AUDITOR  | Usuario auditor (solo lectura)  |

---

## 🧪 Flujo de Pruebas Completo

### **FASE 1: Autenticación y Perfiles**

#### ✅ 1.1 Login de Usuario (3 perfiles)

**Objetivo:** Verificar que los 3 perfiles pueden iniciar sesión y obtener un token.

**Pruebas:**

1. **Login como ADMIN**
   - Carpeta: `Auth` → `Login - Admin`
   - **Request Body:**
     ```json
     {
       "username": "admin",
       "password": "admin123"
     }
     ```
   - **Resultado Esperado:**
     - Status: `200 OK`
     - Respuesta incluye `token` y `user` con `role: "ADMIN"`
     - El token se guarda automáticamente en la variable `token`

2. **Login como EJECUTOR**
   - Carpeta: `Auth` → `Login - Ejecutor`
   - **Request Body:**
     ```json
     {
       "username": "ejecutor",
       "password": "ejecutor123"
     }
     ```
   - **Resultado Esperado:**
     - Status: `200 OK`
     - Respuesta incluye `token` y `user` con `role: "EJECUTOR"`

3. **Login como AUDITOR**
   - Carpeta: `Auth` → `Login - Auditor`
   - **Request Body:**
     ```json
     {
       "username": "auditor",
       "password": "auditor123"
     }
     ```
   - **Resultado Esperado:**
     - Status: `200 OK`
     - Respuesta incluye `token` y `user` con `role: "AUDITOR"`

**✅ Verificación:** Cada login debe retornar un token único que identifica el perfil del usuario.

---

#### ✅ 1.2 Verificar Perfil del Usuario

**Objetivo:** Confirmar que el token identifica correctamente el perfil.

**Pruebas:**

1. **Obtener Perfil (ADMIN)**
   - Carpeta: `Auth` → `Get Profile`
   - **Headers:** `Authorization: Bearer {{token}}` (token del admin)
   - **Resultado Esperado:**
     - Status: `200 OK`
     - Respuesta: `{ "id": 1, "username": "admin", "role": "ADMIN" }`

2. **Obtener Perfil (EJECUTOR)**
   - Hacer login como ejecutor primero
   - Luego usar `Get Profile` con el token de ejecutor
   - **Resultado Esperado:** `role: "EJECUTOR"`

3. **Obtener Perfil (AUDITOR)**
   - Hacer login como auditor primero
   - Luego usar `Get Profile` con el token de auditor
   - **Resultado Esperado:** `role: "AUDITOR"`

---

### **FASE 2: Funcionalidades de ADMIN**

#### ✅ 2.1 CRUD de Usuarios (Solo ADMIN)

**Requisito:** Los usuarios con perfil Administrador pueden realizar CRUD de usuarios.

**Reglas:**
- Los usuarios parten con contraseña temporal
- Solo puede crear usuarios con perfil "Ejecutor" o "Auditor"
- No puede crear otros usuarios tipo "Administrador"

---

##### **2.1.1 Listar Todos los Usuarios**

**Prueba:**
- Carpeta: `Users (Admin Only)` → `Get All Users`
- **Headers:** `Authorization: Bearer {{token}}` (token de admin)
- **Resultado Esperado:**
  - Status: `200 OK`
  - Lista de todos los usuarios (sin mostrar contraseñas)

**Prueba de Seguridad:**
- Intenta acceder con token de EJECUTOR o AUDITOR
- **Resultado Esperado:** Status `403 Forbidden` - "No tienes permiso para acceder a este recurso"

---

##### **2.1.2 Crear Usuario EJECUTOR**

**Prueba:**
- Carpeta: `Users (Admin Only)` → `Create User (EJECUTOR)`
- **Headers:** `Authorization: Bearer {{token}}` (token de admin)
- **Request Body:**
  ```json
  {
    "username": "nuevo_ejecutor",
    "role": "EJECUTOR"
  }
  ```
- **Resultado Esperado:**
  - Status: `201 Created`
  - Respuesta incluye:
    - `user`: Datos del usuario creado (sin contraseña)
    - `tempPassword`: Contraseña temporal generada
    - `warning`: "El usuario debe cambiar su contraseña en el primer login"
  - El usuario tiene `must_change_password: true`

**Guardar para pruebas posteriores:**
- `nuevo_ejecutor_id`: ID del usuario creado
- `nuevo_ejecutor_temp_password`: Contraseña temporal

---

##### **2.1.3 Crear Usuario AUDITOR**

**Prueba:**
- Carpeta: `Users (Admin Only)` → `Create User (AUDITOR)`
- **Request Body:**
  ```json
  {
    "username": "nuevo_auditor",
    "role": "AUDITOR"
  }
  ```
- **Resultado Esperado:**
  - Status: `201 Created`
  - Usuario creado con `role: "AUDITOR"`
  - Contraseña temporal generada

---

##### **2.1.4 Intentar Crear Usuario ADMIN (Debe Fallar)**

**Prueba:**
- Carpeta: `Users (Admin Only)` → `Create User (ADMIN - Should Fail)`
- **Request Body:**
  ```json
  {
    "username": "otro_admin",
    "role": "ADMIN"
  }
  ```
- **Resultado Esperado:**
  - Status: `400 Bad Request`
  - Mensaje: "Solo se pueden crear usuarios con rol EJECUTOR o AUDITOR"

---

##### **2.1.5 Obtener Usuario por ID**

**Prueba:**
- Carpeta: `Users (Admin Only)` → `Get User By ID`
- **URL:** `/users/2` (o el ID del usuario creado)
- **Resultado Esperado:**
  - Status: `200 OK`
  - Datos del usuario solicitado

---

##### **2.1.6 Actualizar Usuario**

**Prueba:**
- Carpeta: `Users (Admin Only)` → `Update User`
- **URL:** `/users/2` (ID del usuario a actualizar)
- **Request Body:**
  ```json
  {
    "username": "ejecutor_actualizado",
    "role": "EJECUTOR"
  }
  ```
- **Resultado Esperado:**
  - Status: `200 OK`
  - Usuario actualizado

**Prueba de Seguridad:**
- Intentar actualizar un usuario ADMIN
- **Resultado Esperado:** Status `403` - "No se pueden modificar usuarios ADMIN"

---

##### **2.1.7 Eliminar Usuario**

**Prueba:**
- Carpeta: `Users (Admin Only)` → `Delete User`
- **URL:** `/users/4` (ID de un usuario creado, NO el admin)
- **Resultado Esperado:**
  - Status: `200 OK`
  - Mensaje: "Usuario eliminado exitosamente"

**Prueba de Seguridad:**
- Intentar eliminar un usuario ADMIN
- **Resultado Esperado:** Status `403` - "No se pueden eliminar usuarios ADMIN"

---

#### ✅ 2.2 CRUD de Tareas (Solo ADMIN)

**Requisito:** Los usuarios con perfil Administrador pueden realizar CRUD de tareas.

**Reglas:**
- Una tarea tiene: título, descripción, fecha de vencimiento
- Al crear una tarea debe poder asignársela a un usuario con perfil "Ejecutor"
- No puede eliminar o actualizar una tarea en estado distinto a "Asignado"

---

##### **2.2.1 Crear Tarea**

**Prueba:**
- Carpeta: `Tasks` → `Create Task (Admin Only)`
- **Headers:** `Authorization: Bearer {{token}}` (token de admin)
- **Request Body:**
  ```json
  {
    "title": "Implementar autenticación JWT",
    "description": "Desarrollar el sistema de autenticación con JSON Web Tokens y roles.",
    "dueDate": "2024-12-31",
    "assignedUserId": 2
  }
  ```
- **Resultado Esperado:**
  - Status: `201 Created`
  - Tarea creada con:
    - `status: "ASIGNADO"` (por defecto)
    - `assigned_to: 2` (ID del ejecutor)
    - `due_date`: Fecha en formato YYYY-MM-DD

**Guardar para pruebas posteriores:**
- `task_id`: ID de la tarea creada

---

##### **2.2.2 Intentar Asignar Tarea a Usuario No-EJECUTOR (Debe Fallar)**

**Prueba:**
- Intentar crear tarea asignada a usuario AUDITOR (ID: 3)
- **Request Body:**
  ```json
  {
    "title": "Tarea de prueba",
    "description": "Esta tarea no debería crearse",
    "dueDate": "2024-12-31",
    "assignedUserId": 3
  }
  ```
- **Resultado Esperado:**
  - Status: `400 Bad Request`
  - Mensaje: "Solo se pueden asignar tareas a usuarios con rol EJECUTOR"

---

##### **2.2.3 Listar Todas las Tareas**

**Prueba:**
- Carpeta: `Tasks` → `Get All Tasks`
- **Resultado Esperado:**
  - Status: `200 OK`
  - Lista de todas las tareas con sus comentarios

---

##### **2.2.4 Obtener Tarea por ID**

**Prueba:**
- Carpeta: `Tasks` → `Get Task By ID`
- **URL:** `/tasks/1` (o el ID de la tarea creada)
- **Resultado Esperado:**
  - Status: `200 OK`
  - Datos completos de la tarea

---

##### **2.2.5 Actualizar Tarea (Solo si estado es ASIGNADO)**

**Prueba:**
- Carpeta: `Tasks` → `Update Task`
- **URL:** `/tasks/1` (ID de tarea con estado ASIGNADO)
- **Request Body:**
  ```json
  {
    "title": "Tarea actualizada",
    "description": "Nueva descripción",
    "dueDate": "2025-01-15"
  }
  ```
- **Resultado Esperado:**
  - Status: `200 OK`
  - Tarea actualizada

**Prueba de Restricción:**
1. Cambiar estado de la tarea a `EN_PROCESO` (usando `Update Status`)
2. Intentar actualizar la tarea
3. **Resultado Esperado:**
   - Status: `400 Bad Request`
   - Mensaje: "No se puede actualizar una tarea con estado EN_PROCESO. Solo se pueden actualizar tareas con estado ASIGNADO"

---

##### **2.2.6 Eliminar Tarea (Solo si estado es ASIGNADO)**

**Prueba:**
- Carpeta: `Tasks` → `Delete Task`
- **URL:** `/tasks/1` (ID de tarea con estado ASIGNADO)
- **Resultado Esperado:**
  - Status: `200 OK`
  - Mensaje: "Tarea eliminada exitosamente"

**Prueba de Restricción:**
1. Crear una nueva tarea
2. Cambiar su estado a `EN_PROCESO`
3. Intentar eliminar la tarea
4. **Resultado Esperado:**
   - Status: `400 Bad Request`
   - Mensaje: "No se puede eliminar una tarea con estado EN_PROCESO. Solo se pueden eliminar tareas con estado ASIGNADO"

---

### **FASE 3: Funcionalidades de EJECUTOR**

#### ✅ 3.1 Listar Tareas Asignadas

**Requisito:** Los usuarios con perfil Ejecutor pueden listar sus tareas asignadas.

**Prueba:**
- Carpeta: `Tasks - Ejecutor` → `Get My Tasks`
- **Headers:** `Authorization: Bearer {{token}}` (token de ejecutor)
- **Resultado Esperado:**
  - Status: `200 OK`
  - Solo las tareas donde `assigned_to` coincide con el ID del ejecutor
  - No muestra tareas asignadas a otros usuarios

---

#### ✅ 3.2 Ver Detalle de Tarea

**Requisito:** Los usuarios con perfil Ejecutor pueden ver el detalle de una tarea.

**Prueba:**
- Carpeta: `Tasks - Ejecutor` → `Get Task Detail`
- **URL:** `/tasks/1` (ID de tarea asignada al ejecutor)
- **Resultado Esperado:**
  - Status: `200 OK`
  - Datos completos de la tarea

**Prueba de Seguridad:**
- Intentar ver detalle de tarea asignada a otro usuario
- **Resultado Esperado:**
  - Status: `403 Forbidden`
  - Mensaje: "Solo puedes ver tus propias tareas"

---

#### ✅ 3.3 Actualizar Estado de Tarea

**Requisito:** Los usuarios con perfil Ejecutor pueden actualizar el estado de una tarea. Si la tarea ya está vencida no debe permitir esta acción.

**Prueba - Actualizar Estado (Tarea No Vencida):**
- Carpeta: `Tasks - Ejecutor` → `Update My Task Status`
- **URL:** `/tasks/1/status` (ID de tarea asignada al ejecutor)
- **Request Body:**
  ```json
  {
    "status": "EN_PROCESO"
  }
  ```
- **Resultado Esperado:**
  - Status: `200 OK`
  - Estado actualizado correctamente

**Prueba - Transiciones Válidas:**
- `ASIGNADO` → `EN_PROCESO` ✅
- `EN_PROCESO` → `COMPLETADO` ✅
- `EN_PROCESO` → `VENCIDO` ✅
- `VENCIDO` → `EN_PROCESO` ✅ (reactivar)
- `COMPLETADO` → (ninguno) ❌

**Prueba - Tarea Vencida (Debe Fallar):**
1. Crear una tarea con fecha de vencimiento pasada:
   ```json
   {
     "title": "Tarea vencida",
     "description": "Esta tarea está vencida",
     "dueDate": "2023-01-01",
     "assignedUserId": 2
   }
   ```
2. Esperar a que el sistema marque la tarea como `VENCIDO` (o cambiar manualmente)
3. Intentar actualizar el estado
4. **Resultado Esperado:**
   - Status: `400 Bad Request`
   - Mensaje: "No se puede actualizar el estado de una tarea vencida"

**Prueba de Seguridad:**
- Intentar actualizar estado de tarea asignada a otro usuario
- **Resultado Esperado:**
  - Status: `403 Forbidden`
  - Mensaje: "Solo puedes actualizar el estado de tus propias tareas"

---

#### ✅ 3.4 Agregar Comentario a Tarea Vencida

**Requisito:** Los usuarios con perfil Ejecutor pueden agregar un comentario sobre una tarea vencida.

**Prueba - Agregar Comentario (Tarea Vencida):**
- Carpeta: `Tasks - Ejecutor` → `Add Comment to Expired Task`
- **URL:** `/tasks/2/comments` (ID de tarea vencida asignada al ejecutor)
- **Request Body:**
  ```json
  {
    "comment": "Esta tarea se retrasó debido a problemas técnicos. Se está trabajando en la solución."
  }
  ```
- **Resultado Esperado:**
  - Status: `200 OK`
  - Comentario agregado a la tarea
  - La tarea ahora incluye el comentario en el array `comments`

**Prueba - Intentar Comentar Tarea No Vencida (Debe Fallar):**
- Intentar agregar comentario a tarea con estado `ASIGNADO` o `EN_PROCESO`
- **Resultado Esperado:**
  - Status: `400 Bad Request`
  - Mensaje: "Solo se pueden agregar comentarios a tareas vencidas"

**Prueba de Seguridad:**
- Intentar comentar tarea asignada a otro usuario
- **Resultado Esperado:**
  - Status: `403 Forbidden`
  - Mensaje: "Solo puedes comentar tus propias tareas"

---

### **FASE 4: Funcionalidades de AUDITOR**

#### ✅ 4.1 Visualizar Listado de Tareas

**Requisito:** Los usuarios con perfil Auditor pueden visualizar el listado de tareas asignadas a cualquier usuario y ver su estado.

**Prueba:**
- Carpeta: `Tasks - Auditor` → `Get All Tasks (Auditor)`
- **Headers:** `Authorization: Bearer {{token}}` (token de auditor)
- **Resultado Esperado:**
  - Status: `200 OK`
  - Lista de TODAS las tareas (no solo las propias)
  - Cada tarea muestra:
    - `status`: Estado actual
    - `assigned_to`: ID del usuario asignado
    - `title`, `description`, `due_date`

---

#### ✅ 4.2 Ver Detalle de Tarea

**Prueba:**
- Carpeta: `Tasks - Auditor` → `Get Task Details (Auditor)`
- **URL:** `/tasks/1`
- **Resultado Esperado:**
  - Status: `200 OK`
  - Datos completos de cualquier tarea
  - Puede ver tareas asignadas a cualquier usuario

---

#### ✅ 4.3 Verificar Acceso de Solo Lectura

**Requisito:** Los auditores solo tienen permisos de lectura. No pueden modificar.

**Pruebas de Restricción:**

1. **Intentar Actualizar Estado (Debe Fallar)**
   - Carpeta: `Tasks - Auditor` → `Attempt Update Task Status (Auditor - Should Fail)`
   - **URL:** `/tasks/1/status`
   - **Request Body:**
     ```json
     {
       "status": "COMPLETADO"
     }
     ```
   - **Resultado Esperado:**
     - Status: `403 Forbidden`
     - Mensaje: "Los auditores solo tienen permisos de lectura. No pueden modificar tareas"

2. **Intentar Agregar Comentario (Debe Fallar)**
   - Carpeta: `Tasks - Auditor` → `Attempt Add Comment (Auditor - Should Fail)`
   - **URL:** `/tasks/2/comments`
   - **Request Body:**
     ```json
     {
       "comment": "Comentario de auditor"
     }
     ```
   - **Resultado Esperado:**
     - Status: `403 Forbidden`
     - Mensaje: "Los auditores solo tienen permisos de lectura. No pueden agregar comentarios"

3. **Intentar Crear Tarea (Debe Fallar)**
   - Intentar `POST /tasks` con token de auditor
   - **Resultado Esperado:**
     - Status: `403 Forbidden`
     - Mensaje: "Solo los administradores pueden crear tareas"

---

### **FASE 5: Funcionalidades Generales**

#### ✅ 5.1 Actualización de Contraseña (Cualquier Perfil)

**Requisito:** Actualización de contraseña disponible para cualquier perfil.

**Prueba - Cambio de Contraseña Normal:**
- Carpeta: `Auth` → `Change Password`
- **Headers:** `Authorization: Bearer {{token}}`
- **Request Body:**
  ```json
  {
    "currentPassword": "admin123",
    "newPassword": "nuevaContraseña123"
  }
  ```
- **Resultado Esperado:**
  - Status: `200 OK`
  - Mensaje: "Contraseña actualizada exitosamente"

**Prueba - Primer Cambio (Contraseña Temporal):**
1. Crear un nuevo usuario (recibirá contraseña temporal)
2. Hacer login con la contraseña temporal
3. Cambiar contraseña (sin `currentPassword`):
   ```json
   {
     "newPassword": "miNuevaContraseña123"
   }
   ```
4. **Resultado Esperado:**
   - Status: `200 OK`
   - `must_change_password` se desactiva automáticamente

**Prueba - Validación de Contraseña Actual Incorrecta:**
- Intentar cambiar contraseña con `currentPassword` incorrecto
- **Resultado Esperado:**
  - Status: `400 Bad Request`
  - Mensaje: "La contraseña actual es incorrecta"

---

#### ✅ 5.2 Logout de Usuario

**Requisito:** Logout de usuario que invalida el token.

**Prueba:**
- Carpeta: `Auth` → `Logout`
- **Headers:** `Authorization: Bearer {{token}}`
- **Resultado Esperado:**
  - Status: `200 OK`
  - Mensaje: "Sesión cerrada exitosamente"

**Prueba de Invalidación:**
1. Hacer logout
2. Intentar usar el mismo token en cualquier endpoint protegido
3. **Resultado Esperado:**
   - Status: `401 Unauthorized`
   - Mensaje: "Token invalidado"

---

## 🔄 Flujo de Estados de Tareas

### Estados Válidos:
- **ASIGNADO**: Tarea recién creada, asignada a un ejecutor
- **EN_PROCESO**: Tarea en desarrollo
- **COMPLETADO**: Tarea finalizada
- **VENCIDO**: Tarea cuya fecha de vencimiento ha pasado

### Transiciones Válidas:
```
ASIGNADO → EN_PROCESO ✅
EN_PROCESO → COMPLETADO ✅
EN_PROCESO → VENCIDO ✅
VENCIDO → EN_PROCESO ✅ (reactivación)
COMPLETADO → (ninguno) ❌
```

### Pruebas de Transiciones:

1. **ASIGNADO → EN_PROCESO**
   - Crear tarea (estado: ASIGNADO)
   - Actualizar estado a EN_PROCESO ✅

2. **EN_PROCESO → COMPLETADO**
   - Actualizar estado a COMPLETADO ✅

3. **EN_PROCESO → VENCIDO**
   - Actualizar estado a VENCIDO ✅

4. **VENCIDO → EN_PROCESO**
   - Actualizar estado a EN_PROCESO (reactivar) ✅

5. **COMPLETADO → (cualquier otro)**
   - Intentar cambiar desde COMPLETADO ❌
   - Mensaje: "No se puede cambiar el estado de COMPLETADO a..."

---

## 🧪 Pruebas de Seguridad Adicionales

### 1. Acceso sin Token
- Intentar acceder a cualquier endpoint protegido sin `Authorization` header
- **Resultado Esperado:** Status `401 Unauthorized`

### 2. Token Inválido
- Usar un token malformado o expirado
- **Resultado Esperado:** Status `401 Unauthorized`

### 3. Acceso con Rol Incorrecto
- Intentar acceder a endpoints de ADMIN con token de EJECUTOR
- **Resultado Esperado:** Status `403 Forbidden`

### 4. Validación de Datos
- Intentar crear usuario sin campos requeridos
- **Resultado Esperado:** Status `400 Bad Request` con mensaje descriptivo

---

## 📊 Resumen de Endpoints por Rol

### ADMIN
- ✅ `POST /auth/login`
- ✅ `GET /auth/profile`
- ✅ `PUT /auth/change-password`
- ✅ `POST /auth/logout`
- ✅ `GET /users` (solo ADMIN)
- ✅ `GET /users/:id` (solo ADMIN)
- ✅ `POST /users` (solo ADMIN)
- ✅ `PUT /users/:id` (solo ADMIN)
- ✅ `DELETE /users/:id` (solo ADMIN)
- ✅ `GET /tasks`
- ✅ `GET /tasks/:id`
- ✅ `POST /tasks` (solo ADMIN)
- ✅ `PUT /tasks/:id` (solo ADMIN)
- ✅ `DELETE /tasks/:id` (solo ADMIN)
- ✅ `PATCH /tasks/:id/status`

### EJECUTOR
- ✅ `POST /auth/login`
- ✅ `GET /auth/profile`
- ✅ `PUT /auth/change-password`
- ✅ `POST /auth/logout`
- ✅ `GET /tasks/my-tasks` (solo sus tareas)
- ✅ `GET /tasks/:id` (solo sus tareas)
- ✅ `PATCH /tasks/:id/status` (solo sus tareas)
- ✅ `POST /tasks/:id/comments` (solo tareas vencidas)

### AUDITOR
- ✅ `POST /auth/login`
- ✅ `GET /auth/profile`
- ✅ `PUT /auth/change-password`
- ✅ `POST /auth/logout`
- ✅ `GET /tasks` (todas las tareas, solo lectura)
- ✅ `GET /tasks/:id` (cualquier tarea, solo lectura)
- ❌ No puede modificar nada

---

## ✅ Checklist de Verificación

Marca cada ítem conforme lo pruebes:

### Autenticación
- [ ] Login con 3 perfiles diferentes
- [ ] Token identifica correctamente el perfil
- [ ] Logout invalida el token
- [ ] Cambio de contraseña funciona

### ADMIN - Usuarios
- [ ] Listar usuarios (solo ADMIN)
- [ ] Crear usuario EJECUTOR
- [ ] Crear usuario AUDITOR
- [ ] No puede crear usuario ADMIN
- [ ] Obtener usuario por ID
- [ ] Actualizar usuario
- [ ] No puede modificar usuarios ADMIN
- [ ] Eliminar usuario
- [ ] No puede eliminar usuarios ADMIN

### ADMIN - Tareas
- [ ] Crear tarea
- [ ] Solo puede asignar a EJECUTOR
- [ ] Listar todas las tareas
- [ ] Obtener tarea por ID
- [ ] Actualizar tarea (solo si ASIGNADO)
- [ ] No puede actualizar si estado ≠ ASIGNADO
- [ ] Eliminar tarea (solo si ASIGNADO)
- [ ] No puede eliminar si estado ≠ ASIGNADO

### EJECUTOR
- [ ] Listar solo sus tareas
- [ ] Ver detalle de su tarea
- [ ] No puede ver tareas de otros
- [ ] Actualizar estado de su tarea
- [ ] No puede actualizar tarea vencida
- [ ] Agregar comentario a tarea vencida
- [ ] No puede comentar tarea no vencida
- [ ] No puede comentar tareas de otros

### AUDITOR
- [ ] Listar todas las tareas
- [ ] Ver detalle de cualquier tarea
- [ ] Ver estado y usuario asignado
- [ ] No puede modificar tareas
- [ ] No puede agregar comentarios
- [ ] No puede crear tareas

### Estados de Tareas
- [ ] Transiciones válidas funcionan
- [ ] Transiciones inválidas son rechazadas
- [ ] Tareas vencidas se marcan automáticamente

---

## 🎯 Notas Finales

1. **Orden de Pruebas:** Sigue el orden del manual para un flujo lógico
2. **Tokens:** Los tokens se guardan automáticamente en Postman cuando haces login
3. **IDs:** Guarda los IDs de usuarios y tareas creados para usarlos en pruebas posteriores
4. **Estados:** Verifica que las restricciones de estado se cumplan correctamente
5. **Seguridad:** Todas las pruebas de seguridad deben fallar como se espera

---

## 📞 Soporte

Si encuentras algún problema durante las pruebas:
1. Verifica que el servidor esté corriendo
2. Verifica que la base de datos esté conectada
3. Verifica que las variables de entorno en Postman estén configuradas
4. Revisa los logs del servidor para más detalles

---

**¡Listo para probar! 🚀**
