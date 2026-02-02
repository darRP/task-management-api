# 🚀 Inicio Rápido

Guía rápida para poner en marcha la API en 5 minutos.

---

## ⚡ Pasos Rápidos

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
JWT_SECRET=tu_secreto_super_seguro_aqui
JWT_EXPIRES_IN=24h
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_manager
DB_USER=postgres
DB_PASSWORD=postgres
```

**Windows PowerShell:**
```powershell
Copy-Item .env.example .env
# Luego edita .env con tus credenciales
```

**Linux/Mac:**
```bash
cp .env.example .env
# Luego edita .env con tus credenciales
```

### 3. Crear base de datos

```sql
CREATE DATABASE task_manager;
```

### 4. Ejecutar script SQL

```bash
psql -U postgres -d task_manager -f database.sql
```

### 5. Iniciar servidor

```bash
npm start
```

¡Listo! La API está corriendo en `http://localhost:3000`

---

## 🧪 Probar la API

### Opción 1: Postman (Recomendado)

1. Importa `postman_collection.json` en Postman
2. Configura `base_url` = `http://localhost:3000`
3. Haz login y prueba los endpoints

### Opción 2: curl

```bash
# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

---

## 👥 Usuarios de Prueba

| Usuario | Contraseña | Rol |
|---------|------------|-----|
| admin | admin123 | ADMIN |
| ejecutor | ejecutor123 | EJECUTOR |
| auditor | auditor123 | AUDITOR |

---

## 📚 Documentación Completa

- **[README.md](README.md)** - Documentación principal
- **[POSTMAN_GUIDE.md](POSTMAN_GUIDE.md)** - Guía de Postman
- **[curl-commands.md](curl-commands.md)** - Comandos curl
- **[ENV_SETUP.md](ENV_SETUP.md)** - Configuración de .env

---

## ✅ Verificar que Funciona

```bash
# Health check
curl http://localhost:3000/health

# Debe retornar:
# {"success":true,"message":"API funcionando correctamente",...}
```

---

## 🐛 Problemas Comunes

### Error: No se puede conectar a PostgreSQL

1. Verifica que PostgreSQL esté corriendo
2. Verifica las credenciales en `.env`
3. Verifica que la BD `task_manager` exista

### Error: Puerto en uso

Cambia el `PORT` en `.env` a otro puerto (ej: 3001)

---

## 🎯 Próximos Pasos

1. ✅ Configurar `.env`
2. ✅ Crear base de datos
3. ✅ Ejecutar script SQL
4. ✅ Iniciar servidor
5. ✅ Probar con Postman o curl
6. ✅ Ejecutar tests: `npm test`
