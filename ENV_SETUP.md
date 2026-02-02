# ⚙️ Configuración de Variables de Entorno

## 📝 Archivo .env

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
# ============================================
# CONFIGURACIÓN DE LA API
# ============================================

# JWT Configuration
JWT_SECRET=tu_secreto_super_seguro_aqui_cambiar_en_produccion
JWT_EXPIRES_IN=24h

# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration (PostgreSQL)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_manager
DB_USER=postgres
DB_PASSWORD=postgres
```

## 🔧 Pasos para Configurar

### 1. Crear el archivo .env

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

**Linux/Mac:**
```bash
cp .env.example .env
```

### 2. Editar el archivo .env

Abre el archivo `.env` y ajusta los valores según tu configuración:

- **JWT_SECRET**: Cambia por un secreto seguro (mínimo 32 caracteres recomendado)
- **PORT**: Puerto donde correrá el servidor (default: 3000)
- **DB_HOST**: Host de PostgreSQL (default: localhost)
- **DB_PORT**: Puerto de PostgreSQL (default: 5432)
- **DB_NAME**: Nombre de la base de datos (default: task_manager)
- **DB_USER**: Usuario de PostgreSQL (default: postgres)
- **DB_PASSWORD**: Contraseña de PostgreSQL

### 3. Ejemplo de .env para Producción

```env
JWT_SECRET=mi_secreto_super_seguro_de_produccion_minimo_32_caracteres
JWT_EXPIRES_IN=24h
PORT=3000
NODE_ENV=production
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_manager
DB_USER=task_manager_user
DB_PASSWORD=contraseña_segura_produccion
```

## ⚠️ Importante

- **NUNCA** subas el archivo `.env` al repositorio
- **SIEMPRE** cambia `JWT_SECRET` en producción
- Usa contraseñas seguras para la base de datos
- El archivo `.env` está en `.gitignore` por defecto

## ✅ Verificar Configuración

Después de configurar el `.env`, inicia el servidor:

```bash
npm start
```

Deberías ver:
```
✅ Conectado a PostgreSQL
🚀 Servidor corriendo en http://localhost:3000
```

Si ves errores de conexión, verifica:
1. Que PostgreSQL esté corriendo
2. Que las credenciales en `.env` sean correctas
3. Que la base de datos `task_manager` exista
