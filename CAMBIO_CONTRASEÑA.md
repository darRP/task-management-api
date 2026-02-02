# 🔐 Endpoint de Cambio de Contraseña

## ✅ Implementación

El endpoint de cambio de contraseña está completamente implementado y disponible para todos los usuarios autenticados.

---

## 📍 Endpoint

```
PUT /auth/change-password
```

**Autenticación:** Requerida (Bearer Token)  
**Disponible para:** Todos los perfiles (ADMIN, EJECUTOR, AUDITOR)

---

## 📝 Request

### Headers
```
Authorization: Bearer <token>
Content-Type: application/json
```

### Body
```json
{
  "currentPassword": "contraseña_actual",
  "newPassword": "nueva_contraseña"
}
```

**Nota:** Si `must_change_password` es `true` (primer cambio), `currentPassword` es opcional.

---

## ✅ Validaciones Implementadas

### 1. Validación de Nueva Contraseña
- ✅ La nueva contraseña es requerida
- ✅ Debe tener al menos 6 caracteres
- ✅ No puede ser igual a la contraseña actual (si existe)

### 2. Validación de Contraseña Actual
- ✅ Si `must_change_password` es `false`, la contraseña actual es requerida
- ✅ Se valida que la contraseña actual sea correcta usando bcrypt
- ✅ Si `must_change_password` es `true`, no se requiere contraseña actual (primer cambio)

### 3. Actualización
- ✅ Genera nuevo hash con bcrypt (salt rounds: 10)
- ✅ Actualiza la contraseña en la base de datos
- ✅ Desactiva el flag `must_change_password` (lo pone en `false`)

---

## 📋 Ejemplos de Uso

### 1. Cambio de Contraseña Normal (usuario con contraseña establecida)

```bash
PUT /auth/change-password
Authorization: Bearer <token>

{
  "currentPassword": "admin123",
  "newPassword": "nuevaPassword456"
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Contraseña actualizada exitosamente"
}
```

### 2. Primer Cambio de Contraseña (usuario con contraseña temporal)

```bash
PUT /auth/change-password
Authorization: Bearer <token>

{
  "newPassword": "miNuevaPassword123"
}
```

**Nota:** No se requiere `currentPassword` cuando `must_change_password` es `true`.

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "Contraseña actualizada exitosamente"
}
```

---

## ⚠️ Errores Comunes

### Error 400 - La nueva contraseña es requerida
```json
{
  "success": false,
  "message": "La nueva contraseña es requerida"
}
```
**Causa:** No se proporcionó `newPassword` en el body.

### Error 400 - La contraseña debe tener al menos 6 caracteres
```json
{
  "success": false,
  "message": "La contraseña debe tener al menos 6 caracteres"
}
```
**Causa:** La nueva contraseña es muy corta.

### Error 400 - La contraseña actual es requerida
```json
{
  "success": false,
  "message": "La contraseña actual es requerida"
}
```
**Causa:** El usuario tiene `must_change_password = false` pero no proporcionó `currentPassword`.

### Error 400 - La contraseña actual es incorrecta
```json
{
  "success": false,
  "message": "La contraseña actual es incorrecta"
}
```
**Causa:** La contraseña actual proporcionada no coincide con la almacenada.

### Error 400 - La nueva contraseña debe ser diferente a la contraseña actual
```json
{
  "success": false,
  "message": "La nueva contraseña debe ser diferente a la contraseña actual"
}
```
**Causa:** Se intentó cambiar la contraseña por la misma.

### Error 401 - Token de autenticación requerido
```json
{
  "success": false,
  "message": "Token de autenticación requerido"
}
```
**Causa:** No se proporcionó el token de autenticación o es inválido.

---

## 🔒 Seguridad

### Implementaciones de Seguridad

1. **Validación de Contraseña Actual**
   - Se valida siempre que `must_change_password` sea `false`
   - Usa bcrypt para comparar contraseñas de forma segura

2. **Hash con bcrypt**
   - Salt rounds: 10
   - Algoritmo: bcrypt
   - La contraseña nunca se almacena en texto plano

3. **Desactivación de Flag**
   - Después del cambio exitoso, `must_change_password` se establece en `false`
   - Esto indica que el usuario ya cambió su contraseña

4. **Validación de Nueva Contraseña**
   - No puede ser igual a la contraseña actual
   - Debe cumplir con longitud mínima

---

## 🧪 Flujo de Prueba

### Escenario 1: Usuario Normal Cambiando Contraseña

1. **Login**
   ```bash
   POST /auth/login
   { "username": "admin", "password": "admin123" }
   ```

2. **Cambiar Contraseña**
   ```bash
   PUT /auth/change-password
   Authorization: Bearer <token>
   {
     "currentPassword": "admin123",
     "newPassword": "nuevaPassword123"
   }
   ```

3. **Verificar Cambio**
   ```bash
   POST /auth/logout
   POST /auth/login
   { "username": "admin", "password": "nuevaPassword123" }
   ```

### Escenario 2: Usuario con Contraseña Temporal

1. **Login con Contraseña Temporal**
   ```bash
   POST /auth/login
   { "username": "nuevo_usuario", "password": "<tempPassword>" }
   ```
   - La respuesta incluirá `mustChangePassword: true`

2. **Cambiar Contraseña (sin currentPassword)**
   ```bash
   PUT /auth/change-password
   Authorization: Bearer <token>
   {
     "newPassword": "miNuevaPassword123"
   }
   ```

3. **Verificar Cambio**
   ```bash
   POST /auth/logout
   POST /auth/login
   { "username": "nuevo_usuario", "password": "miNuevaPassword123" }
   ```
   - Ahora `mustChangePassword: false`

---

## 📊 Código Implementado

### Controlador
**Archivo:** `src/controllers/authController.js`
```javascript
async changePassword(req, res) {
  const userService = require('../services/userService');
  const { currentPassword, newPassword } = req.body;
  const userId = req.user.id;

  const result = await userService.changePassword(userId, currentPassword, newPassword);

  res.status(200).json({
    success: true,
    message: result.message
  });
}
```

### Servicio
**Archivo:** `src/services/userService.js`
- Valida nueva contraseña
- Valida contraseña actual (si aplica)
- Genera hash con bcrypt
- Actualiza en base de datos
- Desactiva `must_change_password`

### Ruta
**Archivo:** `src/routes/authRoutes.js`
```javascript
router.put('/change-password', authenticate, authController.changePassword.bind(authController));
```

---

## ✅ Checklist de Funcionalidades

- [x] Endpoint disponible para todos los perfiles
- [x] Requiere autenticación (Bearer Token)
- [x] Valida contraseña actual (cuando aplica)
- [x] Valida nueva contraseña (requerida, longitud mínima)
- [x] Valida que nueva contraseña sea diferente
- [x] Genera hash con bcrypt
- [x] Actualiza contraseña en base de datos
- [x] Desactiva flag `must_change_password`
- [x] Manejo de errores completo
- [x] Respuestas consistentes

---

## 🎯 Resumen

El endpoint `PUT /auth/change-password` está completamente implementado y funcional:

✅ **Disponible para:** Todos los usuarios autenticados (ADMIN, EJECUTOR, AUDITOR)  
✅ **Valida contraseña actual:** Cuando `must_change_password` es `false`  
✅ **Actualiza hash:** Usando bcrypt con 10 salt rounds  
✅ **Desactiva flag:** Establece `must_change_password` en `false`  
✅ **Validaciones:** Nueva contraseña requerida, longitud mínima, diferente a la actual
