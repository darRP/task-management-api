# 📡 Comandos curl para Windows (PowerShell)

Comandos listos para usar en PowerShell de Windows para probar todos los endpoints de la API.

---

## 📋 Configuración Inicial

```powershell
$BASE_URL = "http://localhost:3000"
```

---

## 🔐 Autenticación

### 1. Login

#### Login como ADMIN
```powershell
$body = @{
    username = "admin"
    password = "admin123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "$BASE_URL/auth/login" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body

$response | ConvertTo-Json -Depth 10

# Guardar el token
$TOKEN = $response.data.token
Write-Host "Token: $TOKEN"
```

#### Login como EJECUTOR
```powershell
$body = @{
    username = "ejecutor"
    password = "ejecutor123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "$BASE_URL/auth/login" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body

$TOKEN = $response.data.token
```

#### Login como AUDITOR
```powershell
$body = @{
    username = "auditor"
    password = "auditor123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "$BASE_URL/auth/login" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body

$TOKEN = $response.data.token
```

### 2. Obtener Perfil

```powershell
$headers = @{
    "Authorization" = "Bearer $TOKEN"
    "Content-Type" = "application/json"
}

Invoke-RestMethod -Uri "$BASE_URL/auth/profile" `
    -Method GET `
    -Headers $headers | ConvertTo-Json -Depth 10
```

### 3. Cambiar Contraseña

```powershell
$headers = @{
    "Authorization" = "Bearer $TOKEN"
    "Content-Type" = "application/json"
}

$body = @{
    currentPassword = "admin123"
    newPassword = "nuevaPassword456"
} | ConvertTo-Json

Invoke-RestMethod -Uri "$BASE_URL/auth/change-password" `
    -Method PUT `
    -Headers $headers `
    -Body $body | ConvertTo-Json -Depth 10
```

**Primer cambio (sin currentPassword):**
```powershell
$body = @{
    newPassword = "miNuevaPassword123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "$BASE_URL/auth/change-password" `
    -Method PUT `
    -Headers $headers `
    -Body $body | ConvertTo-Json -Depth 10
```

### 4. Logout

```powershell
Invoke-RestMethod -Uri "$BASE_URL/auth/logout" `
    -Method POST `
    -Headers $headers | ConvertTo-Json -Depth 10
```

---

## 👥 Usuarios (Solo ADMIN)

### 1. Listar Todos los Usuarios

```powershell
Invoke-RestMethod -Uri "$BASE_URL/users" `
    -Method GET `
    -Headers $headers | ConvertTo-Json -Depth 10
```

### 2. Obtener Usuario por ID

```powershell
Invoke-RestMethod -Uri "$BASE_URL/users/2" `
    -Method GET `
    -Headers $headers | ConvertTo-Json -Depth 10
```

### 3. Crear Usuario (sin contraseña - genera temporal)

```powershell
$body = @{
    username = "nuevo_ejecutor"
    role = "EJECUTOR"
} | ConvertTo-Json

Invoke-RestMethod -Uri "$BASE_URL/users" `
    -Method POST `
    -Headers $headers `
    -Body $body | ConvertTo-Json -Depth 10
```

### 4. Crear Usuario (con contraseña)

```powershell
$body = @{
    username = "nuevo_auditor"
    role = "AUDITOR"
    password = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "$BASE_URL/users" `
    -Method POST `
    -Headers $headers `
    -Body $body | ConvertTo-Json -Depth 10
```

### 5. Actualizar Usuario

```powershell
$body = @{
    username = "ejecutor_actualizado"
} | ConvertTo-Json

Invoke-RestMethod -Uri "$BASE_URL/users/2" `
    -Method PUT `
    -Headers $headers `
    -Body $body | ConvertTo-Json -Depth 10
```

### 6. Eliminar Usuario

```powershell
Invoke-RestMethod -Uri "$BASE_URL/users/4" `
    -Method DELETE `
    -Headers $headers | ConvertTo-Json -Depth 10
```

---

## 📋 Tareas

### 1. Listar Todas las Tareas

```powershell
Invoke-RestMethod -Uri "$BASE_URL/tasks" `
    -Method GET `
    -Headers $headers | ConvertTo-Json -Depth 10
```

### 2. Listar Mis Tareas (EJECUTOR)

```powershell
Invoke-RestMethod -Uri "$BASE_URL/tasks/my-tasks" `
    -Method GET `
    -Headers $headers | ConvertTo-Json -Depth 10
```

### 3. Obtener Tarea por ID

```powershell
Invoke-RestMethod -Uri "$BASE_URL/tasks/1" `
    -Method GET `
    -Headers $headers | ConvertTo-Json -Depth 10
```

### 4. Obtener Tareas Asignadas a un Usuario

```powershell
Invoke-RestMethod -Uri "$BASE_URL/tasks/assigned/2" `
    -Method GET `
    -Headers $headers | ConvertTo-Json -Depth 10
```

### 5. Crear Tarea (Solo ADMIN)

```powershell
$body = @{
    title = "Nueva tarea"
    description = "Descripción de la nueva tarea"
    dueDate = "2024-12-31"
    assignedUserId = 2
} | ConvertTo-Json

Invoke-RestMethod -Uri "$BASE_URL/tasks" `
    -Method POST `
    -Headers $headers `
    -Body $body | ConvertTo-Json -Depth 10
```

### 6. Actualizar Tarea (Solo ADMIN)

```powershell
$body = @{
    title = "Título actualizado"
    description = "Descripción actualizada"
} | ConvertTo-Json

Invoke-RestMethod -Uri "$BASE_URL/tasks/1" `
    -Method PUT `
    -Headers $headers `
    -Body $body | ConvertTo-Json -Depth 10
```

### 7. Eliminar Tarea (Solo ADMIN)

```powershell
Invoke-RestMethod -Uri "$BASE_URL/tasks/1" `
    -Method DELETE `
    -Headers $headers | ConvertTo-Json -Depth 10
```

### 8. Actualizar Estado de Tarea

```powershell
$body = @{
    status = "EN_PROCESO"
} | ConvertTo-Json

Invoke-RestMethod -Uri "$BASE_URL/tasks/1/status" `
    -Method PATCH `
    -Headers $headers `
    -Body $body | ConvertTo-Json -Depth 10
```

### 9. Agregar Comentario a Tarea Vencida

```powershell
$body = @{
    comment = "Esta tarea se retrasó por problemas técnicos"
} | ConvertTo-Json

Invoke-RestMethod -Uri "$BASE_URL/tasks/2/comments" `
    -Method POST `
    -Headers $headers `
    -Body $body | ConvertTo-Json -Depth 10
```

---

## 🔒 Validación de Roles

### Admin Only

```powershell
Invoke-RestMethod -Uri "$BASE_URL/auth/admin-only" `
    -Method GET `
    -Headers $headers | ConvertTo-Json -Depth 10
```

### Ejecutor Only

```powershell
Invoke-RestMethod -Uri "$BASE_URL/auth/ejecutor-only" `
    -Method GET `
    -Headers $headers | ConvertTo-Json -Depth 10
```

### Auditor Only

```powershell
Invoke-RestMethod -Uri "$BASE_URL/auth/auditor-only" `
    -Method GET `
    -Headers $headers | ConvertTo-Json -Depth 10
```

### Multi Role

```powershell
Invoke-RestMethod -Uri "$BASE_URL/auth/multi-role" `
    -Method GET `
    -Headers $headers | ConvertTo-Json -Depth 10
```

---

## 🏥 Health Check

```powershell
Invoke-RestMethod -Uri "$BASE_URL/health" -Method GET
```

---

## 🔄 Flujo Completo de Ejemplo

```powershell
# 1. Configurar URL
$BASE_URL = "http://localhost:3000"

# 2. Login como ADMIN
$body = @{username="admin"; password="admin123"} | ConvertTo-Json
$response = Invoke-RestMethod -Uri "$BASE_URL/auth/login" `
    -Method POST -ContentType "application/json" -Body $body
$TOKEN = $response.data.token
Write-Host "Token guardado: $TOKEN" -ForegroundColor Green

# 3. Configurar headers
$headers = @{
    "Authorization" = "Bearer $TOKEN"
    "Content-Type" = "application/json"
}

# 4. Ver perfil
Invoke-RestMethod -Uri "$BASE_URL/auth/profile" `
    -Method GET -Headers $headers | ConvertTo-Json -Depth 10

# 5. Crear usuario
$body = @{username="test_ejecutor"; role="EJECUTOR"} | ConvertTo-Json
Invoke-RestMethod -Uri "$BASE_URL/users" `
    -Method POST -Headers $headers -Body $body | ConvertTo-Json -Depth 10

# 6. Crear tarea
$body = @{
    title="Tarea de prueba"
    description="Descripción"
    dueDate="2024-12-31"
    assignedUserId=2
} | ConvertTo-Json
Invoke-RestMethod -Uri "$BASE_URL/tasks" `
    -Method POST -Headers $headers -Body $body | ConvertTo-Json -Depth 10

# 7. Listar tareas
Invoke-RestMethod -Uri "$BASE_URL/tasks" `
    -Method GET -Headers $headers | ConvertTo-Json -Depth 10

# 8. Logout
Invoke-RestMethod -Uri "$BASE_URL/auth/logout" `
    -Method POST -Headers $headers | ConvertTo-Json -Depth 10
```

---

## 💡 Tips

### Manejo de Errores

```powershell
try {
    $response = Invoke-RestMethod -Uri "$BASE_URL/tasks" `
        -Method GET -Headers $headers
    $response | ConvertTo-Json -Depth 10
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "Respuesta: $responseBody" -ForegroundColor Red
    }
}
```

### Ver Headers de Respuesta

```powershell
$response = Invoke-WebRequest -Uri "$BASE_URL/auth/profile" `
    -Method GET -Headers $headers
$response.Headers
$response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

### Guardar Respuesta en Archivo

```powershell
$response = Invoke-RestMethod -Uri "$BASE_URL/tasks" `
    -Method GET -Headers $headers
$response | ConvertTo-Json -Depth 10 | Out-File -FilePath "response.json"
```

---

## ⚠️ Errores Comunes

### Error: Connection refused

**Solución:** Verifica que el servidor esté corriendo:
```powershell
npm start
```

### Error: Invalid token

**Solución:**
- Verifica que el token esté completo
- Asegúrate de incluir "Bearer " antes del token
- Haz login nuevamente

---

## 📚 Más Información

- Ver [README.md](README.md) para documentación completa
- Ver [POSTMAN_GUIDE.md](POSTMAN_GUIDE.md) para usar Postman
- Ver [curl-commands.md](curl-commands.md) para comandos Linux/Mac
