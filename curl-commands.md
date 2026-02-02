# 📡 Comandos curl - Guía Completa

Comandos curl listos para copiar y pegar para probar todos los endpoints de la API.

---

## 📋 Configuración Inicial

```bash
# URL base de la API
BASE_URL="http://localhost:3000"
```

---

## 🔐 Autenticación

### 1. Login

#### Login como ADMIN
```bash
curl -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

#### Login como EJECUTOR
```bash
curl -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username":"ejecutor","password":"ejecutor123"}'
```

#### Login como AUDITOR
```bash
curl -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username":"auditor","password":"auditor123"}'
```

**Guardar el token:**
```bash
TOKEN=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | jq -r '.data.token')

echo "Token: $TOKEN"
```

### 2. Obtener Perfil

```bash
curl -X GET "$BASE_URL/auth/profile" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### 3. Cambiar Contraseña

```bash
curl -X PUT "$BASE_URL/auth/change-password" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "admin123",
    "newPassword": "nuevaPassword456"
  }'
```

**Primer cambio (sin currentPassword):**
```bash
curl -X PUT "$BASE_URL/auth/change-password" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "newPassword": "miNuevaPassword123"
  }'
```

### 4. Logout

```bash
curl -X POST "$BASE_URL/auth/logout" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

---

## 👥 Usuarios (Solo ADMIN)

### 1. Listar Todos los Usuarios

```bash
curl -X GET "$BASE_URL/users" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### 2. Obtener Usuario por ID

```bash
curl -X GET "$BASE_URL/users/2" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### 3. Crear Usuario (sin contraseña - genera temporal)

```bash
curl -X POST "$BASE_URL/users" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "nuevo_ejecutor",
    "role": "EJECUTOR"
  }'
```

### 4. Crear Usuario (con contraseña)

```bash
curl -X POST "$BASE_URL/users" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "nuevo_auditor",
    "role": "AUDITOR",
    "password": "password123"
  }'
```

### 5. Actualizar Usuario

```bash
curl -X PUT "$BASE_URL/users/2" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "nuevo_email@example.com"
  }'
```

### 6. Eliminar Usuario

```bash
curl -X DELETE "$BASE_URL/users/4" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

---

## 📋 Tareas

### 1. Listar Todas las Tareas

```bash
curl -X GET "$BASE_URL/tasks" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### 2. Listar Mis Tareas (EJECUTOR)

```bash
curl -X GET "$BASE_URL/tasks/my-tasks" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### 3. Obtener Tarea por ID

```bash
curl -X GET "$BASE_URL/tasks/1" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### 4. Obtener Tareas Asignadas a un Usuario

```bash
curl -X GET "$BASE_URL/tasks/assigned/2" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### 5. Crear Tarea (Solo ADMIN)

```bash
curl -X POST "$BASE_URL/tasks" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Nueva tarea",
    "description": "Descripción de la nueva tarea",
    "dueDate": "2024-12-31",
    "assignedUserId": 2
  }'
```

### 6. Actualizar Tarea (Solo ADMIN, solo si estado es ASIGNADO)

```bash
curl -X PUT "$BASE_URL/tasks/1" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Título actualizado",
    "description": "Descripción actualizada"
  }'
```

### 7. Eliminar Tarea (Solo ADMIN, solo si estado es ASIGNADO)

```bash
curl -X DELETE "$BASE_URL/tasks/1" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### 8. Actualizar Estado de Tarea

```bash
curl -X PATCH "$BASE_URL/tasks/1/status" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "EN_PROCESO"
  }'
```

### 9. Agregar Comentario a Tarea Vencida

```bash
curl -X POST "$BASE_URL/tasks/2/comments" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "comment": "Esta tarea se retrasó por problemas técnicos"
  }'
```

---

## 🔒 Validación de Roles

### Admin Only

```bash
curl -X GET "$BASE_URL/auth/admin-only" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### Ejecutor Only

```bash
curl -X GET "$BASE_URL/auth/ejecutor-only" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### Auditor Only

```bash
curl -X GET "$BASE_URL/auth/auditor-only" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

### Multi Role (Admin o Ejecutor)

```bash
curl -X GET "$BASE_URL/auth/multi-role" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json"
```

---

## 🏥 Health Check

```bash
curl -X GET "$BASE_URL/health"
```

---

## 🔄 Flujo Completo de Ejemplo

```bash
# 1. Configurar URL
BASE_URL="http://localhost:3000"

# 2. Login como ADMIN
TOKEN=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | jq -r '.data.token')

echo "Token obtenido: ${TOKEN:0:50}..."

# 3. Ver perfil
curl -X GET "$BASE_URL/auth/profile" \
  -H "Authorization: Bearer $TOKEN"

# 4. Crear usuario EJECUTOR
curl -X POST "$BASE_URL/users" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test_ejecutor",
    "role": "EJECUTOR"
  }'

# 5. Crear tarea
curl -X POST "$BASE_URL/tasks" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Tarea de prueba",
    "description": "Descripción de prueba",
    "dueDate": "2024-12-31",
    "assignedUserId": 2
  }'

# 6. Listar tareas
curl -X GET "$BASE_URL/tasks" \
  -H "Authorization: Bearer $TOKEN"

# 7. Logout
curl -X POST "$BASE_URL/auth/logout" \
  -H "Authorization: Bearer $TOKEN"
```

---

## 💡 Tips

### Ver respuesta formateada (requiere jq)

```bash
curl ... | jq .
```

### Ver headers de respuesta

```bash
curl -i -X GET "$BASE_URL/auth/profile" \
  -H "Authorization: Bearer $TOKEN"
```

### Guardar respuesta en archivo

```bash
curl -X GET "$BASE_URL/tasks" \
  -H "Authorization: Bearer $TOKEN" > response.json
```

### Ver solo el código de estado

```bash
curl -s -o /dev/null -w "%{http_code}" \
  -X GET "$BASE_URL/health"
```

---

## ⚠️ Errores Comunes

### Error: jq: command not found

**Solución:** Instala jq o usa Python para parsear JSON:
```bash
# Con Python
TOKEN=$(curl -s ... | python3 -c "import sys, json; print(json.load(sys.stdin)['data']['token'])")
```

### Error: Connection refused

**Solución:** Verifica que el servidor esté corriendo:
```bash
npm start
```

### Error: Invalid token

**Solución:** 
- Verifica que el token esté completo
- Asegúrate de incluir "Bearer " antes del token
- Haz login nuevamente para obtener un token fresco

---

## 📚 Más Información

- Ver [README.md](README.md) para documentación completa
- Ver [POSTMAN_GUIDE.md](POSTMAN_GUIDE.md) para usar Postman
- Ver [COMO_PROBAR_API.md](COMO_PROBAR_API.md) para más opciones
