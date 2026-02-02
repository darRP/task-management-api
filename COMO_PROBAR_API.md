# 🚀 Cómo probar la API - Guía rápida

Esta guía te explica cómo probar todos los endpoints de la API de forma rápida y sencilla.

## 📦 Archivos disponibles

- **`postman_collection.json`** - Colección de Postman (recomendado)
- **`curl-commands.md`** - Comandos curl para Linux/Mac
- **`curl-commands-windows.md`** - Comandos curl para Windows PowerShell
- **`curl-commands.sh`** - Script bash automatizado
- **`curl-commands.ps1`** - Script PowerShell automatizado
- **`POSTMAN_GUIDE.md`** - Guía detallada de Postman

---

## 🎯 Opción 1: Postman (Más fácil) ⭐ RECOMENDADO

### Pasos rápidos:

1. **Abrir Postman**
2. **Importar colección:**
   - Clic en "Import" (arriba a la izquierda)
   - Arrastra el archivo `postman_collection.json`
3. **Configurar URL:**
   - Clic derecho en la colección → "Edit"
   - Pestaña "Variables"
   - Verificar que `base_url` = `http://localhost:3000`
4. **¡Listo!** Ya puedes probar todos los endpoints

### Flujo de prueba:

1. ✅ **Health Check** → Verificar que la API funciona
2. 🔐 **Login - Admin** → El token se guarda automáticamente
3. 👤 **Get Profile** → Verificar autenticación
4. 🔒 **Admin Only** → Probar autorización
5. 🚪 **Logout** → Cerrar sesión

**📖 Guía completa:** Ver `POSTMAN_GUIDE.md`

---

## 🎯 Opción 2: Scripts automatizados

### Windows (PowerShell):

```powershell
# Ejecutar el script
.\curl-commands.ps1
```

El script hará todas las pruebas automáticamente.

### Linux/Mac (Bash):

```bash
# Dar permisos de ejecución
chmod +x curl-commands.sh

# Ejecutar el script
./curl-commands.sh
```

---

## 🎯 Opción 3: Comandos manuales

### Windows PowerShell:

Ver archivo: **`curl-commands-windows.md`**

Ejemplo rápido:
```powershell
$BASE_URL = "http://localhost:3000"

# Login
$body = @{username="admin"; password="admin123"} | ConvertTo-Json
$response = Invoke-RestMethod -Uri "$BASE_URL/auth/login" -Method POST -ContentType "application/json" -Body $body
$TOKEN = $response.data.token

# Usar token
$headers = @{"Authorization"="Bearer $TOKEN"; "Content-Type"="application/json"}
Invoke-RestMethod -Uri "$BASE_URL/auth/profile" -Method GET -Headers $headers
```

### Linux/Mac:

Ver archivo: **`curl-commands.md`**

Ejemplo rápido:
```bash
BASE_URL="http://localhost:3000"

# Login
TOKEN=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | jq -r '.data.token')

# Usar token
curl -X GET "$BASE_URL/auth/profile" \
  -H "Authorization: Bearer $TOKEN"
```

---

## 👥 Usuarios de prueba

| Usuario    | Contraseña    | Rol      |
|------------|---------------|----------|
| `admin`    | `admin123`    | ADMIN    |
| `ejecutor` | `ejecutor123` | EJECUTOR |
| `auditor`  | `auditor123`  | AUDITOR  |

---

## 📍 Endpoints disponibles

### Públicos:
- `GET /health` - Health check
- `POST /auth/login` - Iniciar sesión

### Autenticados (requieren token):
- `GET /auth/profile` - Obtener perfil
- `POST /auth/logout` - Cerrar sesión

### Por roles:
- `GET /auth/admin-only` - Solo ADMIN
- `GET /auth/ejecutor-only` - Solo EJECUTOR
- `GET /auth/auditor-only` - Solo AUDITOR
- `GET /auth/multi-role` - ADMIN o EJECUTOR

---

## 🔍 Verificar que el servidor está corriendo

Antes de probar, asegúrate de que el servidor esté activo:

```bash
npm start
```

Deberías ver:
```
🚀 Servidor corriendo en http://localhost:3000
```

---

## 🧪 Flujo de prueba recomendado

1. **Health Check** → Verificar conexión
2. **Login como Admin** → Obtener token
3. **Get Profile** → Verificar autenticación
4. **Admin Only** → Verificar acceso con rol ADMIN ✅
5. **Login como Ejecutor** → Cambiar usuario
6. **Admin Only** → Debe dar error 403 ❌
7. **Ejecutor Only** → Debe funcionar ✅
8. **Logout** → Invalidar token
9. **Get Profile** → Debe dar error 401 ❌

---

## 💡 Tips

- **Postman:** El token se guarda automáticamente después del login
- **Scripts:** Manejan el token automáticamente
- **Manual:** Copia el token de la respuesta del login y úsalo en los headers

---

## ❓ Problemas comunes

### "No se puede conectar"
- Verifica que el servidor esté corriendo: `npm start`
- Verifica la URL: `http://localhost:3000`

### "401 Unauthorized"
- Haz login primero para obtener un token
- Verifica que el token esté en el header: `Authorization: Bearer <token>`

### "403 Forbidden"
- Estás intentando acceder con un rol que no tiene permisos
- Haz login con un usuario que tenga el rol correcto

---

## 📚 Documentación adicional

- **`POSTMAN_GUIDE.md`** - Guía completa de Postman
- **`curl-commands.md`** - Comandos curl detallados (Linux/Mac)
- **`curl-commands-windows.md`** - Comandos PowerShell detallados (Windows)
