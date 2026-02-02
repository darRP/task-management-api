# 📚 Índice de Documentación

Guía completa de toda la documentación disponible del proyecto.

---

## 🚀 Inicio Rápido

- **[README.md](README.md)** - Documentación principal y completa
- **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)** - Guía rápida de 5 minutos para empezar
- **[MANUAL_PRUEBAS.md](MANUAL_PRUEBAS.md)** 📋 - Manual completo paso a paso para probar todos los endpoints
- **[CHECKLIST_RAPIDO.md](CHECKLIST_RAPIDO.md)** ✅ - Checklist rápido de verificación

---

## ⚙️ Configuración

- **[ENV_SETUP.md](ENV_SETUP.md)** - Configuración de variables de entorno (.env)
- **[database.sql](database.sql)** - Script SQL para crear la base de datos y usuarios iniciales
- **[insert-users.sql](insert-users.sql)** - Script SQL para insertar solo los usuarios iniciales

---

## 📖 Guías de Uso

### Postman
- **[POSTMAN_GUIDE.md](POSTMAN_GUIDE.md)** - Guía completa de uso de Postman
- **[postman_collection.json](postman_collection.json)** - Colección completa para importar

### Swagger/OpenAPI
- **[SWAGGER_GUIDE.md](SWAGGER_GUIDE.md)** 📚 - Guía de uso de Swagger
- **[swagger.yaml](swagger.yaml)** - Documentación OpenAPI completa de la API

### Comandos curl
- **[curl-commands.md](curl-commands.md)** - Comandos curl para Linux/Mac
- **[curl-commands-windows.md](curl-commands-windows.md)** - Comandos curl para Windows PowerShell
- **[curl-commands.sh](curl-commands.sh)** - Script bash automatizado
- **[curl-commands.ps1](curl-commands.ps1)** - Script PowerShell automatizado

### Manuales de Pruebas
- **[MANUAL_PRUEBAS.md](MANUAL_PRUEBAS.md)** 📋 - Manual completo paso a paso para probar todos los endpoints
- **[CHECKLIST_RAPIDO.md](CHECKLIST_RAPIDO.md)** ✅ - Checklist rápido de verificación

### General
- **[COMO_PROBAR_API.md](COMO_PROBAR_API.md)** - Cómo probar la API (todas las opciones)

---

## 📋 Documentación por Funcionalidad

### Autenticación
- **[CAMBIO_CONTRASEÑA.md](CAMBIO_CONTRASEÑA.md)** - Endpoint de cambio de contraseña

### Usuarios
- **[CRUD_USUARIOS.md](CRUD_USUARIOS.md)** - CRUD completo de usuarios

### Tareas
- **[CRUD_TAREAS.md](CRUD_TAREAS.md)** - CRUD completo de tareas

### Roles
- **[FUNCIONALIDADES_EJECUTOR.md](FUNCIONALIDADES_EJECUTOR.md)** - Funcionalidades para usuarios EJECUTOR
- **[FUNCIONALIDADES_AUDITOR.md](FUNCIONALIDADES_AUDITOR.md)** - Funcionalidades para usuarios AUDITOR

---

## 🗄️ Base de Datos

- **[AJUSTES_BD_POSTGRESQL.md](AJUSTES_BD_POSTGRESQL.md)** - Ajustes realizados para PostgreSQL
- **[database.sql](database.sql)** - Script de creación de tablas

---

## 🧪 Testing

- **[README_TESTS.md](README_TESTS.md)** - Documentación completa de tests
- **[jest.config.js](jest.config.js)** - Configuración de Jest

---

## 📊 Estructura de Archivos

```
.
├── README.md                    # Documentación principal
├── INICIO_RAPIDO.md            # Guía rápida
├── MANUAL_PRUEBAS.md           # Manual completo de pruebas
├── CHECKLIST_RAPIDO.md        # Checklist rápido
├── ENV_SETUP.md                # Configuración .env
├── INDICE_DOCUMENTACION.md     # Este archivo
│
├── postman_collection.json     # Colección de Postman
├── database.sql               # Script SQL completo
├── insert-users.sql           # Script SQL para usuarios
│
├── curl-commands.md            # curl (Linux/Mac)
├── curl-commands-windows.md    # curl (Windows)
├── curl-commands.sh            # Script bash
├── curl-commands.ps1           # Script PowerShell
│
├── POSTMAN_GUIDE.md            # Guía Postman
├── COMO_PROBAR_API.md          # Cómo probar API
│
├── CRUD_USUARIOS.md           # CRUD usuarios
├── CRUD_TAREAS.md             # CRUD tareas
├── CAMBIO_CONTRASEÑA.md       # Cambio contraseña
│
├── FUNCIONALIDADES_EJECUTOR.md # Funcionalidades EJECUTOR
├── FUNCIONALIDADES_AUDITOR.md  # Funcionalidades AUDITOR
│
├── AJUSTES_BD_POSTGRESQL.md   # Ajustes PostgreSQL
├── README_TESTS.md            # Tests
│
└── src/                       # Código fuente
    ├── config/
    ├── controllers/
    ├── middlewares/
    ├── models/
    ├── routes/
    ├── services/
    ├── tests/
    └── utils/
```

---

## 🎯 Por Dónde Empezar

### Si eres nuevo en el proyecto:

1. Lee **[README.md](README.md)** - Visión general
2. Sigue **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)** - Configuración rápida
3. Configura **[ENV_SETUP.md](ENV_SETUP.md)** - Variables de entorno
4. Prueba con **[POSTMAN_GUIDE.md](POSTMAN_GUIDE.md)** - Usar Postman

### Si quieres probar la API:

1. **[MANUAL_PRUEBAS.md](MANUAL_PRUEBAS.md)** 📋 - Manual completo paso a paso (RECOMENDADO)
2. **[CHECKLIST_RAPIDO.md](CHECKLIST_RAPIDO.md)** ✅ - Checklist rápido de verificación
3. **[COMO_PROBAR_API.md](COMO_PROBAR_API.md)** - Todas las opciones
4. **[POSTMAN_GUIDE.md](POSTMAN_GUIDE.md)** - Guía de Postman
5. **[curl-commands.md](curl-commands.md)** - Comandos curl

### Si quieres entender funcionalidades:

1. **[CRUD_USUARIOS.md](CRUD_USUARIOS.md)** - Gestión de usuarios
2. **[CRUD_TAREAS.md](CRUD_TAREAS.md)** - Gestión de tareas
3. **[FUNCIONALIDADES_EJECUTOR.md](FUNCIONALIDADES_EJECUTOR.md)** - Para EJECUTOR
4. **[FUNCIONALIDADES_AUDITOR.md](FUNCIONALIDADES_AUDITOR.md)** - Para AUDITOR

### Si quieres ejecutar tests:

1. **[README_TESTS.md](README_TESTS.md)** - Documentación de tests
2. `npm test` - Ejecutar tests

---

## 📝 Notas

- Todos los archivos `.md` están en español
- La colección de Postman está actualizada con todos los endpoints
- Los comandos curl están disponibles para Linux/Mac y Windows
- La documentación está organizada por funcionalidad

---

## 🔗 Enlaces Rápidos

- [README Principal](README.md)
- [Inicio Rápido](INICIO_RAPIDO.md)
- [Colección Postman](postman_collection.json)
- [Comandos curl](curl-commands.md)
