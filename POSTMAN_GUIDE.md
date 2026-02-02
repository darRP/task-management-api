# 📮 Guía de uso de la colección de Postman

Esta guía te explica cómo importar y usar la colección de Postman para probar la API.

## 📥 Paso 1: Importar la colección

1. Abre Postman
2. Haz clic en el botón **"Import"** (arriba a la izquierda)
3. Arrastra el archivo `postman_collection.json` a la ventana de importación
   - O haz clic en "Upload Files" y selecciona el archivo
4. La colección aparecerá en el panel izquierdo con el nombre **"API REST - JWT Authentication"**

## ⚙️ Paso 2: Configurar variables de entorno

La colección usa variables para facilitar el uso. Necesitas configurar la URL base:

### Opción A: Variables de colección (recomendado)

1. Haz clic derecho en la colección **"API REST - JWT Authentication"**
2. Selecciona **"Edit"**
3. Ve a la pestaña **"Variables"**
4. Verifica que `base_url` esté configurado como:
   - **Initial Value:** `http://localhost:3000`
   - **Current Value:** `http://localhost:3000`
5. Haz clic en **"Save"**

### Opción B: Variables de entorno (alternativa)

1. Haz clic en el ícono de engranaje (⚙️) arriba a la derecha
2. Selecciona **"Add"** para crear un nuevo entorno
3. Nombre: `API Local`
4. Agrega las variables:
   - `base_url` = `http://localhost:3000`
   - `token` = (déjalo vacío, se llenará automáticamente)
   - `user_role` = (déjalo vacío, se llenará automáticamente)
5. Selecciona este entorno en el dropdown de la esquina superior derecha

## 🚀 Paso 3: Probar los endpoints

### 3.1 Health Check

1. Expande la carpeta **"Health"**
2. Haz clic en **"Health Check"**
3. Haz clic en **"Send"**
4. Deberías ver una respuesta exitosa

### 3.2 Login

1. Expande la carpeta **"Auth"**
2. Selecciona uno de los endpoints de login:
   - **"Login - Admin"** (usuario: `admin`, contraseña: `admin123`)
   - **"Login - Ejecutor"** (usuario: `ejecutor`, contraseña: `ejecutor123`)
   - **"Login - Auditor"** (usuario: `auditor`, contraseña: `auditor123`)
3. Haz clic en **"Send"**
4. **✨ Automáticamente se guardará el token** en la variable `token`
5. Verás la respuesta con el token y datos del usuario

### 3.3 Endpoints autenticados

Una vez que hayas hecho login, el token se guarda automáticamente. Ahora puedes probar:

1. **Get Profile** - Obtener perfil del usuario autenticado
2. **Logout** - Cerrar sesión (invalida el token)

### 3.4 Probar autorización por roles

En la carpeta **"Roles"** encontrarás endpoints que requieren roles específicos:

1. **Admin Only** - Solo accesible para ADMIN
2. **Ejecutor Only** - Solo accesible para EJECUTOR
3. **Auditor Only** - Solo accesible para AUDITOR
4. **Multi Role** - Accesible para ADMIN o EJECUTOR

**Para probar la autorización:**

1. Haz login como `admin` → Prueba acceder a `/auth/admin-only` ✅ (debe funcionar)
2. Haz login como `ejecutor` → Prueba acceder a `/auth/admin-only` ❌ (debe dar error 403)
3. Haz login como `auditor` → Prueba acceder a `/auth/admin-only` ❌ (debe dar error 403)

## 🔍 Ver el token guardado

Para ver el token que se guardó automáticamente:

1. Haz clic en el ícono del ojo (👁️) en la parte superior derecha
2. O ve a la pestaña **"Environment"** o **"Collection Variables"**
3. Verás la variable `token` con el valor del JWT

## 🔄 Cambiar de usuario

Para cambiar de usuario y probar diferentes roles:

1. Haz login con otro usuario (ej: **"Login - Ejecutor"**)
2. El token se actualizará automáticamente
3. Ahora todos los endpoints autenticados usarán el nuevo token

## 📝 Estructura de la colección

```
API REST - JWT Authentication
├── Auth
│   ├── Login - Admin
│   ├── Login - Ejecutor
│   ├── Login - Auditor
│   ├── Get Profile
│   └── Logout
├── Roles
│   ├── Admin Only
│   ├── Ejecutor Only
│   ├── Auditor Only
│   └── Multi Role (Admin o Ejecutor)
└── Health
    └── Health Check
```

## 🎯 Flujo recomendado de pruebas

1. ✅ **Health Check** - Verificar que la API funciona
2. 🔐 **Login - Admin** - Iniciar sesión como administrador
3. 👤 **Get Profile** - Verificar que la autenticación funciona
4. 🔒 **Admin Only** - Verificar que el rol ADMIN tiene acceso
5. 🔐 **Login - Ejecutor** - Cambiar a usuario ejecutor
6. ❌ **Admin Only** - Verificar que EJECUTOR NO puede acceder (debe dar 403)
7. ✅ **Ejecutor Only** - Verificar que EJECUTOR SÍ puede acceder
8. 🚪 **Logout** - Cerrar sesión
9. ❌ **Get Profile** - Verificar que después del logout no se puede acceder

## 💡 Tips y trucos

- **Ver respuesta formateada:** Postman formatea automáticamente las respuestas JSON
- **Guardar respuestas:** Haz clic derecho en una request → "Save Response" → "Save as example"
- **Duplicar requests:** Útil para modificar y probar variaciones
- **Variables dinámicas:** El token se actualiza automáticamente después de cada login
- **Historial:** Postman guarda un historial de todas las requests enviadas

## 🐛 Solución de problemas

### El token no se guarda automáticamente

- Verifica que el script de test esté ejecutándose (pestaña "Test" en la request)
- Asegúrate de que la respuesta del login sea exitosa (código 200)

### Error 401 Unauthorized

- Verifica que hayas hecho login primero
- El token puede haber expirado, haz login nuevamente
- Verifica que el token esté en la variable `token`

### Error 403 Forbidden

- Estás intentando acceder a un endpoint con un rol que no tienes permiso
- Haz login con un usuario que tenga el rol correcto

### No se puede conectar al servidor

- Verifica que el servidor esté corriendo: `npm start`
- Verifica que la URL en `base_url` sea correcta: `http://localhost:3000`
