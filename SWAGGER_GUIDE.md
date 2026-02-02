# 📚 Guía de Swagger/OpenAPI

Este proyecto incluye documentación completa de la API en formato OpenAPI 3.0.3 (Swagger).

---

## 📄 Archivo

- **`swagger.yaml`** - Documentación completa de la API en formato YAML

---

## 🚀 Cómo Usar

### Opción 1: Swagger UI (Recomendado)

1. **Instalar Swagger UI localmente:**
   ```bash
   npm install -g swagger-ui-serve
   ```

2. **Servir la documentación:**
   ```bash
   swagger-ui-serve swagger.yaml
   ```

   O usar Docker:
   ```bash
   docker run -p 8080:8080 -e SWAGGER_JSON=/swagger.yaml -v $(pwd):/usr/share/nginx/html/swagger swaggerapi/swagger-ui
   ```

3. **Abrir en el navegador:**
   - Navega a `http://localhost:8080`
   - La documentación interactiva estará disponible

### Opción 2: Swagger Editor Online

1. **Abrir Swagger Editor:**
   - Ve a https://editor.swagger.io/

2. **Importar el archivo:**
   - Click en **File** → **Import File**
   - Selecciona `swagger.yaml`
   - La documentación se mostrará con formato interactivo

### Opción 3: Postman (Importar desde Swagger)

1. **Abrir Postman**
2. **Importar:**
   - Click en **Import**
   - Selecciona **Link** o **File**
   - Si usas el link, pega la URL del archivo swagger.yaml
   - Si usas archivo, selecciona `swagger.yaml`
3. **Postman generará automáticamente:**
   - Colección con todos los endpoints
   - Ejemplos de requests
   - Schemas de validación

### Opción 4: Integrar en la Aplicación

Puedes servir Swagger UI directamente desde tu aplicación Express:

1. **Instalar dependencias:**
   ```bash
   npm install swagger-ui-express swagger-jsdoc
   ```

2. **Configurar en `src/app.js`:**
   ```javascript
   const swaggerUi = require('swagger-ui-express');
   const YAML = require('yamljs');
   const swaggerDocument = YAML.load('./swagger.yaml');

   app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
   ```

3. **Acceder a la documentación:**
   - Navega a `http://localhost:3000/api-docs`

---

## 📋 Contenido de la Documentación

La documentación Swagger incluye:

### ✅ Información General
- Título y descripción de la API
- Versión
- Información de contacto
- Servidores (desarrollo y producción)

### ✅ Autenticación
- Esquema JWT Bearer
- Instrucciones de uso
- Ejemplos de tokens

### ✅ Endpoints Documentados

#### Auth (Autenticación)
- `POST /auth/login` - Iniciar sesión
- `POST /auth/logout` - Cerrar sesión
- `GET /auth/profile` - Obtener perfil
- `PUT /auth/change-password` - Cambiar contraseña

#### Users (Usuarios - Solo ADMIN)
- `GET /users` - Listar usuarios
- `GET /users/{id}` - Obtener usuario
- `POST /users` - Crear usuario
- `PUT /users/{id}` - Actualizar usuario
- `DELETE /users/{id}` - Eliminar usuario

#### Tasks (Tareas)
- `GET /tasks` - Listar todas las tareas
- `GET /tasks/my-tasks` - Listar mis tareas (EJECUTOR)
- `GET /tasks/{id}` - Obtener tarea
- `GET /tasks/assigned/{userId}` - Tareas de un usuario
- `POST /tasks` - Crear tarea (ADMIN)
- `PUT /tasks/{id}` - Actualizar tarea (ADMIN)
- `DELETE /tasks/{id}` - Eliminar tarea (ADMIN)
- `PATCH /tasks/{id}/status` - Actualizar estado
- `POST /tasks/{id}/comments` - Agregar comentario

#### Health
- `GET /health` - Health check

### ✅ Schemas Completos
- **User** - Modelo de usuario
- **Task** - Modelo de tarea
- **TaskComment** - Modelo de comentario
- **LoginResponse** - Respuesta de login
- **SuccessResponse** - Respuesta genérica
- **ErrorResponse** - Respuesta de error

### ✅ Ejemplos Detallados
- Ejemplos de requests para cada endpoint
- Ejemplos de responses exitosas
- Ejemplos de errores comunes
- Múltiples ejemplos cuando aplica (diferentes roles, escenarios)

### ✅ Descripciones Completas
- Descripción de cada endpoint
- Reglas de negocio
- Requisitos de permisos
- Comportamiento por rol
- Validaciones
- Transiciones de estados

### ✅ Códigos de Respuesta
- `200` - Éxito
- `201` - Creado
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## 🎯 Características Destacadas

### 1. Documentación por Roles
Cada endpoint documenta claramente:
- Qué roles pueden acceder
- Comportamiento específico por rol
- Restricciones de permisos

### 2. Ejemplos Múltiples
Los endpoints incluyen múltiples ejemplos:
- Diferentes roles
- Diferentes escenarios
- Casos de éxito y error

### 3. Validaciones Documentadas
- Campos requeridos
- Formatos esperados
- Restricciones de valores
- Longitudes mínimas/máximas

### 4. Estados y Transiciones
- Estados válidos de tareas
- Transiciones permitidas
- Restricciones de actualización

### 5. Seguridad
- Esquema de autenticación JWT
- Endpoints públicos vs protegidos
- Requisitos de permisos

---

## 🔧 Personalización

### Agregar Más Servidores

Edita `swagger.yaml` en la sección `servers`:

```yaml
servers:
  - url: http://localhost:3000
    description: Servidor de desarrollo local
  - url: https://api.example.com
    description: Servidor de producción
  - url: https://staging.example.com
    description: Servidor de staging
```

### Actualizar Información

Modifica la sección `info`:

```yaml
info:
  title: API REST - Gestión de Tareas
  description: Tu descripción aquí
  version: 1.0.0
  contact:
    name: Tu Nombre
    email: tu@email.com
```

---

## 📖 Recursos Adicionales

- **OpenAPI Specification:** https://swagger.io/specification/
- **Swagger Editor:** https://editor.swagger.io/
- **Swagger UI:** https://swagger.io/tools/swagger-ui/
- **Swagger Tools:** https://swagger.io/tools/

---

## ✅ Validación

Para validar que el archivo `swagger.yaml` es correcto:

```bash
# Usando Node.js
node -e "const yaml = require('yaml'); const fs = require('fs'); yaml.parse(fs.readFileSync('swagger.yaml', 'utf8')); console.log('✅ Válido');"

# O usando swagger-cli
npm install -g @apidevtools/swagger-cli
swagger-cli validate swagger.yaml
```

---

## 🎉 Ventajas de Usar Swagger

1. **Documentación Interactiva:** Prueba endpoints directamente desde la UI
2. **Generación de Código:** Genera clientes en múltiples lenguajes
3. **Validación:** Valida requests y responses automáticamente
4. **Colaboración:** Facilita la comunicación entre frontend y backend
5. **Testing:** Integra fácilmente con herramientas de testing
6. **Postman:** Importa automáticamente a Postman

---

**¡Disfruta de tu documentación interactiva! 🚀**
