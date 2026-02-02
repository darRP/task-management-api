# 🧪 Pruebas Unitarias - Documentación

## ✅ Tests Implementados

Se han creado pruebas unitarias completas usando Jest y Supertest para validar el funcionamiento de la API.

---

## 📋 Tests Creados

### 1. `auth.test.js` - Autenticación
- ✅ Login exitoso con credenciales válidas
- ✅ Error con usuario no existente
- ✅ Error con contraseña incorrecta
- ✅ Error sin username
- ✅ Error sin password
- ✅ Retorna `mustChangePassword` cuando es true
- ✅ Acceso no autorizado sin token
- ✅ Acceso no autorizado con token inválido
- ✅ Acceso no autorizado con formato incorrecto

### 2. `users.test.js` - Creación de Usuarios
- ✅ Crear usuario EJECUTOR exitosamente (ADMIN)
- ✅ Crear usuario AUDITOR exitosamente (ADMIN)
- ✅ Error: No se puede crear usuario ADMIN
- ✅ Error: Username ya existe
- ✅ Error: Solo ADMIN puede crear usuarios
- ✅ Error: Sin autenticación
- ✅ Error: Campos requeridos faltantes

### 3. `tasks.test.js` - Creación de Tareas
- ✅ Crear tarea exitosamente (ADMIN)
- ✅ Error: Solo ADMIN puede crear tareas
- ✅ Error: No se puede asignar a usuario no EJECUTOR
- ✅ Error: Usuario asignado no existe
- ✅ Error: Campos requeridos faltantes
- ✅ Error: Sin autenticación
- ✅ Validación de roles para listar tareas
- ✅ Solo ADMIN puede actualizar tareas
- ✅ Solo ADMIN puede eliminar tareas

### 4. `roles.test.js` - Validación de Roles
- ✅ ADMIN puede acceder a `/auth/admin-only`
- ✅ EJECUTOR NO puede acceder a `/auth/admin-only`
- ✅ AUDITOR NO puede acceder a `/auth/admin-only`
- ✅ EJECUTOR puede acceder a `/auth/ejecutor-only`
- ✅ ADMIN NO puede acceder a `/auth/ejecutor-only`
- ✅ AUDITOR NO puede acceder a `/auth/ejecutor-only`
- ✅ AUDITOR puede acceder a `/auth/auditor-only`
- ✅ ADMIN NO puede acceder a `/auth/auditor-only`
- ✅ EJECUTOR NO puede acceder a `/auth/auditor-only`
- ✅ ADMIN y EJECUTOR pueden acceder a `/auth/multi-role`
- ✅ AUDITOR NO puede acceder a `/auth/multi-role`
- ✅ Acceso no autorizado sin token
- ✅ Acceso no autorizado con token inválido
- ✅ Acceso no autorizado con token expirado

---

## 🚀 Ejecutar Tests

### Ejecutar todos los tests
```bash
npm test
```

### Ejecutar un archivo específico
```bash
npm test auth.test.js
npm test users.test.js
npm test tasks.test.js
npm test roles.test.js
```

### Ejecutar en modo watch
```bash
npm test -- --watch
```

### Ejecutar con cobertura
```bash
npm test -- --coverage
```

---

## 🏗️ Estructura de Tests

```
src/tests/
├── __mocks__/
│   └── db.js              # Mock de la base de datos
├── setup.js               # Configuración global de tests
├── helpers.js             # Funciones helper para tests
├── auth.test.js           # Tests de autenticación
├── users.test.js          # Tests de usuarios
├── tasks.test.js          # Tests de tareas
└── roles.test.js          # Tests de validación de roles
```

---

## 🔧 Configuración

### Jest Config (`jest.config.js`)
- Entorno: Node.js
- Patrón de archivos: `**/*.test.js`
- Cobertura: Excluye `server.js`, `db.js` y carpeta `tests`
- Limpieza automática de mocks entre tests

### Setup (`src/tests/setup.js`)
- Mock automático de `../config/db`
- Variables de entorno de prueba
- Limpieza de mocks antes y después de cada test

### Mocks (`src/tests/__mocks__/db.js`)
- Mock del pool de PostgreSQL
- Datos de prueba (usuarios, tareas, comentarios)
- Helpers para configurar respuestas del mock

---

## 📝 Ejemplos de Tests

### Test de Login
```javascript
test('POST /auth/login - Login exitoso', async () => {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  mockPool.query.mockResolvedValueOnce({ 
    rows: [{ ...mockUsers[0], password: hashedPassword }] 
  });

  const response = await request(app)
    .post('/auth/login')
    .send({ username: 'admin', password: 'admin123' });

  expect(response.status).toBe(200);
  expect(response.body.data).toHaveProperty('token');
});
```

### Test de Creación de Usuario
```javascript
test('POST /users - Crear usuario (ADMIN)', async () => {
  mockPool.query
    .mockResolvedValueOnce({ rows: [] }) // Username no existe
    .mockResolvedValueOnce({ rows: [{ id: 4, ... }] }); // Usuario creado

  const response = await request(app)
    .post('/users')
    .set('Authorization', `Bearer ${adminToken}`)
    .send({ username: 'nuevo', role: 'EJECUTOR' });

  expect(response.status).toBe(201);
  expect(response.body.data.role).toBe('EJECUTOR');
});
```

### Test de Validación de Roles
```javascript
test('GET /auth/admin-only - Solo ADMIN puede acceder', async () => {
  const response = await request(app)
    .get('/auth/admin-only')
    .set('Authorization', `Bearer ${adminToken}`);

  expect(response.status).toBe(200);
  
  // EJECUTOR no puede acceder
  const responseEjecutor = await request(app)
    .get('/auth/admin-only')
    .set('Authorization', `Bearer ${ejecutorToken}`);

  expect(responseEjecutor.status).toBe(403);
});
```

---

## 🎯 Cobertura de Tests

### Endpoints Probados
- ✅ `POST /auth/login`
- ✅ `GET /auth/profile`
- ✅ `POST /users`
- ✅ `POST /tasks`
- ✅ `GET /tasks`
- ✅ `PUT /tasks/:id`
- ✅ `DELETE /tasks/:id`
- ✅ `GET /auth/admin-only`
- ✅ `GET /auth/ejecutor-only`
- ✅ `GET /auth/auditor-only`
- ✅ `GET /auth/multi-role`

### Casos de Error Probados
- ✅ Credenciales inválidas
- ✅ Token inválido/expirado
- ✅ Acceso no autorizado (403)
- ✅ Campos requeridos faltantes
- ✅ Validaciones de negocio
- ✅ Restricciones de roles

---

## 💡 Notas Importantes

### Mocks de Base de Datos
- Los tests usan mocks en lugar de base de datos real
- Esto hace que los tests sean rápidos y no dependan de configuración externa
- Los mocks se resetean antes de cada test

### Tokens JWT
- Los tokens se generan usando el mismo secreto que en producción
- Para tests, se usa `test_secret_key_for_jwt`
- Los tokens expirados se generan con `expiresIn: '-1h'`

### Contraseñas Hasheadas
- Las contraseñas se hashean con bcrypt en los tests
- Esto permite probar la validación real de contraseñas
- Se usa `bcrypt.hash()` con 10 salt rounds

---

## 🔍 Debugging Tests

### Ver logs detallados
```bash
npm test -- --verbose
```

### Ejecutar un test específico
```bash
npm test -- -t "Login exitoso"
```

### Ver cobertura de código
```bash
npm test -- --coverage --coverageReporters=text
```

---

## ✅ Checklist de Tests

- [x] Login exitoso
- [x] Login con errores
- [x] Creación de usuario (ADMIN)
- [x] Creación de usuario con errores
- [x] Creación de tarea (ADMIN)
- [x] Creación de tarea con errores
- [x] Validación de roles (ADMIN, EJECUTOR, AUDITOR)
- [x] Acceso no autorizado (sin token, token inválido, token expirado)
- [x] Restricciones de permisos por rol
- [x] Validaciones de campos requeridos

---

## 🎯 Próximos Tests Sugeridos

1. **Cambio de contraseña**
   - Cambio exitoso
   - Validación de contraseña actual
   - Error con contraseña incorrecta

2. **Actualización de tareas**
   - Actualizar tarea (solo ASIGNADO)
   - Error si estado no es ASIGNADO

3. **Comentarios**
   - Agregar comentario a tarea vencida
   - Error si tarea no está vencida

4. **Logout**
   - Logout exitoso
   - Token invalidado después de logout
