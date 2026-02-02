# 📋 CRUD de Usuarios - Documentación

## ✅ Implementación completada

Se ha implementado un CRUD completo de usuarios con las siguientes características:

### 🔐 Reglas de negocio implementadas

1. **Solo ADMIN puede gestionar usuarios**
   - Todos los endpoints CRUD están protegidos con middleware de autenticación y autorización
   - Solo usuarios con rol `ADMIN` pueden acceder

2. **Restricciones de creación**
   - Solo se pueden crear usuarios con rol `EJECUTOR` o `AUDITOR`
   - No se pueden crear usuarios `ADMIN` desde la API

3. **Contraseñas temporales**
   - Si no se proporciona contraseña al crear un usuario, se genera una automáticamente
   - La contraseña temporal se retorna en la respuesta (solo se muestra una vez)
   - El usuario debe cambiar su contraseña en el primer login (`mustChangePassword: true`)

4. **Protección de usuarios ADMIN**
   - No se pueden modificar usuarios `ADMIN` existentes
   - No se pueden eliminar usuarios `ADMIN`

5. **Cambio de contraseña obligatorio**
   - Si `mustChangePassword: true`, el usuario debe cambiar su contraseña
   - En el primer login, no se requiere la contraseña actual para cambiarla
   - Después del primer cambio, sí se requiere la contraseña actual

---

## 📍 Endpoints implementados

### Autenticación (actualizados)

- `POST /auth/login` - Ahora retorna `mustChangePassword` en la respuesta
- `PUT /auth/change-password` - Cambiar contraseña del usuario autenticado

### Usuarios (solo ADMIN)

- `GET /users` - Listar todos los usuarios
- `GET /users/:id` - Obtener usuario por ID
- `POST /users` - Crear nuevo usuario (EJECUTOR o AUDITOR)
- `PUT /users/:id` - Actualizar usuario (no ADMIN)
- `DELETE /users/:id` - Eliminar usuario (no ADMIN)

---

## 📝 Ejemplos de uso

### 1. Crear usuario sin contraseña (genera temporal)

```json
POST /users
Authorization: Bearer <token_admin>

{
  "username": "nuevo_ejecutor",
  "email": "ejecutor@example.com",
  "role": "EJECUTOR"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Usuario creado exitosamente",
  "data": {
    "id": 4,
    "username": "nuevo_ejecutor",
    "email": "ejecutor@example.com",
    "role": "EJECUTOR",
    "mustChangePassword": true
  },
  "tempPassword": "aB3xY9mK2pQ7",
  "warning": "El usuario debe cambiar su contraseña en el primer login"
}
```

### 2. Crear usuario con contraseña

```json
POST /users
Authorization: Bearer <token_admin>

{
  "username": "nuevo_auditor",
  "email": "auditor@example.com",
  "role": "AUDITOR",
  "password": "password123"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Usuario creado exitosamente",
  "data": {
    "id": 5,
    "username": "nuevo_auditor",
    "email": "auditor@example.com",
    "role": "AUDITOR",
    "mustChangePassword": false
  }
}
```

### 3. Listar todos los usuarios

```json
GET /users
Authorization: Bearer <token_admin>
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "username": "admin",
      "email": "admin@example.com",
      "role": "ADMIN"
    },
    {
      "id": 2,
      "username": "ejecutor",
      "email": "ejecutor@example.com",
      "role": "EJECUTOR"
    }
  ],
  "count": 2
}
```

### 4. Actualizar usuario

```json
PUT /users/2
Authorization: Bearer <token_admin>

{
  "email": "ejecutor_actualizado@example.com"
}
```

### 5. Eliminar usuario

```json
DELETE /users/4
Authorization: Bearer <token_admin>
```

### 6. Cambiar contraseña (primer login)

Si `mustChangePassword: true`, no se requiere `currentPassword`:

```json
PUT /auth/change-password
Authorization: Bearer <token>

{
  "newPassword": "miNuevaPassword123"
}
```

### 7. Cambiar contraseña (usuario normal)

Si `mustChangePassword: false`, se requiere `currentPassword`:

```json
PUT /auth/change-password
Authorization: Bearer <token>

{
  "currentPassword": "passwordActual",
  "newPassword": "miNuevaPassword123"
}
```

---

## 🔒 Validaciones implementadas

### Al crear usuario:
- ✅ Username, email y role son requeridos
- ✅ Role debe ser `EJECUTOR` o `AUDITOR` (no `ADMIN`)
- ✅ Username no debe existir
- ✅ Email no debe existir
- ✅ Si no se proporciona password, se genera una temporal

### Al actualizar usuario:
- ✅ No se pueden modificar usuarios `ADMIN`
- ✅ Role solo puede ser `EJECUTOR` o `AUDITOR`
- ✅ Username no debe existir (si se está cambiando)
- ✅ Email no debe existir (si se está cambiando)

### Al eliminar usuario:
- ✅ No se pueden eliminar usuarios `ADMIN`

### Al cambiar contraseña:
- ✅ Nueva contraseña es requerida
- ✅ Nueva contraseña debe tener al menos 6 caracteres
- ✅ Si `mustChangePassword: false`, se requiere `currentPassword`
- ✅ Si `mustChangePassword: true`, no se requiere `currentPassword`

---

## 🧪 Flujo de prueba recomendado

1. **Login como ADMIN**
   ```bash
   POST /auth/login
   { "username": "admin", "password": "admin123" }
   ```

2. **Crear usuario EJECUTOR sin contraseña**
   ```bash
   POST /users
   { "username": "test_ejecutor", "email": "test@example.com", "role": "EJECUTOR" }
   ```
   - Guardar el `tempPassword` de la respuesta

3. **Login con el nuevo usuario**
   ```bash
   POST /auth/login
   { "username": "test_ejecutor", "password": "<tempPassword>" }
   ```
   - La respuesta incluirá `mustChangePassword: true`

4. **Cambiar contraseña (sin currentPassword)**
   ```bash
   PUT /auth/change-password
   { "newPassword": "nuevaPassword123" }
   ```

5. **Login nuevamente con la nueva contraseña**
   ```bash
   POST /auth/login
   { "username": "test_ejecutor", "password": "nuevaPassword123" }
   ```
   - Ahora `mustChangePassword: false`

6. **Como ADMIN, listar usuarios**
   ```bash
   GET /users
   ```

7. **Como ADMIN, actualizar usuario**
   ```bash
   PUT /users/<id>
   { "email": "nuevo_email@example.com" }
   ```

8. **Como ADMIN, eliminar usuario**
   ```bash
   DELETE /users/<id>
   ```

---

## ⚠️ Errores comunes

### Error 403 - No tienes permisos
- Solo usuarios `ADMIN` pueden acceder a los endpoints de usuarios
- Verifica que hayas hecho login como `admin`

### Error 400 - No se pueden crear usuarios ADMIN
- Solo se pueden crear usuarios con rol `EJECUTOR` o `AUDITOR`

### Error 403 - No se pueden modificar usuarios ADMIN
- Los usuarios `ADMIN` están protegidos y no se pueden modificar ni eliminar

### Error 400 - Username o email ya existe
- Verifica que el username o email no estén en uso

### Error 400 - Contraseña actual requerida
- Si `mustChangePassword: false`, debes proporcionar `currentPassword`

---

## 📦 Archivos modificados/creados

### Nuevos archivos:
- `src/controllers/userController.js` - Controlador de usuarios
- `src/routes/userRoutes.js` - Rutas de usuarios

### Archivos modificados:
- `src/models/User.js` - Agregados métodos `update`, `delete`, `existsByUsername`, `existsByEmail`
- `src/services/userService.js` - Agregada lógica CRUD completa
- `src/services/authService.js` - Agregado `mustChangePassword` en respuesta de login
- `src/controllers/authController.js` - Agregado método `changePassword`
- `src/routes/authRoutes.js` - Agregada ruta `PUT /auth/change-password`
- `src/app.js` - Agregadas rutas `/users`
- `src/config/database.js` - Agregado campo `mustChangePassword` a usuarios existentes
- `postman_collection.json` - Agregados endpoints de usuarios y cambio de contraseña

---

## 🎯 Próximos pasos sugeridos

1. **Validación de email**: Agregar validación de formato de email
2. **Validación de contraseña**: Agregar reglas más estrictas (mayúsculas, números, símbolos)
3. **Paginación**: Agregar paginación a `GET /users`
4. **Filtros**: Agregar filtros por rol, email, etc.
5. **Historial**: Guardar historial de cambios de contraseña
6. **Expiración de contraseñas**: Implementar expiración de contraseñas temporales
