# 📚 Explicación: Repositories vs Models

## ¿Qué son los Repositories?

Los **Repositories** (o Repositorios) son un **patrón de diseño** que abstrae el acceso a datos. Su función es:

1. **Aislar la lógica de acceso a datos** de la lógica de negocio
2. **Proporcionar una interfaz simple** para operaciones CRUD
3. **Ocultar los detalles de la base de datos** (SQL, conexiones, etc.)

---

## En tu Proyecto Actual

### ❌ No tienes archivos llamados "Repository"

### ✅ Pero SÍ tienes Models que actúan como Repositories

En tu código, los archivos en `src/models/` están cumpliendo el rol de Repository:

- **`User.js`** → Actúa como **UserRepository**
- **`Task.js`** → Actúa como **TaskRepository**
- **`TaskComment.js`** → Actúa como **TaskCommentRepository**

---

## ¿Por qué se llaman "Models" y no "Repositories"?

Es una convención de nombres. En muchos proyectos de Node.js/Express:

- **"Model"** = Capa de acceso a datos (hace queries SQL)
- **"Repository"** = Mismo concepto, pero con nombre más explícito

**Ambos hacen lo mismo:** Abstraer el acceso a la base de datos.

---

## Estructura Actual vs Diagrama

### Estructura Real del Código:

```
src/
├── models/
│   ├── User.js          ← Esto ES el "UserRepository"
│   ├── Task.js          ← Esto ES el "TaskRepository"
│   └── TaskComment.js   ← Esto ES el "TaskCommentRepository"
├── services/
│   ├── userService.js   ← Usa User.js (Repository)
│   └── taskService.js    ← Usa Task.js (Repository)
└── controllers/
    ├── userController.js ← Usa userService.js
    └── taskController.js  ← Usa taskService.js
```

### En el Diagrama:

```
UserRepository  =  User.js (Model)
TaskRepository  =  Task.js (Model)
```

---

## ¿Qué hace cada capa?

### 1. **Repository (Models)** - `User.js`, `Task.js`
**Responsabilidad:** Acceso directo a la base de datos

```javascript
// User.js (Repository)
class User {
  static async findByUsername(username) {
    const result = await pool.query(
      'SELECT * FROM users WHERE username = $1',
      [username]
    );
    return result.rows[0] || null;
  }
  
  static async create(userData) {
    const result = await pool.query(
      'INSERT INTO users (...) VALUES (...) RETURNING *',
      [...]
    );
    return result.rows[0];
  }
}
```

**Hace:**
- ✅ Queries SQL directas
- ✅ Conversión de datos de BD a objetos JavaScript
- ✅ Operaciones CRUD básicas

**NO hace:**
- ❌ Validaciones de negocio
- ❌ Lógica de negocio
- ❌ Reglas de autorización

---

### 2. **Service** - `userService.js`, `taskService.js`
**Responsabilidad:** Lógica de negocio

```javascript
// userService.js
class UserService {
  async create(userData, currentUserRole) {
    // ✅ Validación de negocio
    if (currentUserRole !== 'ADMIN') {
      throw new AuthorizationError('Solo ADMIN puede crear usuarios');
    }
    
    // ✅ Validación de datos
    if (role !== 'EJECUTOR' && role !== 'AUDITOR') {
      throw new ValidationError('Solo se pueden crear EJECUTOR o AUDITOR');
    }
    
    // ✅ Lógica de negocio (generar contraseña temporal)
    let tempPassword = this.generateTempPassword();
    let hashedPassword = await this.hashPassword(tempPassword);
    
    // ✅ Usa el Repository para guardar
    const newUser = await User.create({
      username,
      password: hashedPassword,
      role,
      must_change_password: true
    });
    
    return { user: newUser, tempPassword };
  }
}
```

**Hace:**
- ✅ Validaciones de negocio
- ✅ Reglas de autorización
- ✅ Transformaciones de datos
- ✅ Llama a Repositories para guardar/obtener datos

**NO hace:**
- ❌ Queries SQL directas
- ❌ Manejo de conexiones a BD

---

### 3. **Controller** - `userController.js`, `taskController.js`
**Responsabilidad:** Manejo de HTTP requests/responses

```javascript
// userController.js
class UserController {
  async create(req, res) {
    try {
      const currentUserRole = req.user.role;
      const result = await userService.create(req.body, currentUserRole);
      
      res.status(201).json({
        success: true,
        message: 'Usuario creado exitosamente',
        data: result.user,
        tempPassword: result.tempPassword
      });
    } catch (error) {
      // Manejo de errores HTTP
    }
  }
}
```

**Hace:**
- ✅ Recibe requests HTTP
- ✅ Extrae datos del request
- ✅ Llama a Services
- ✅ Formatea responses HTTP
- ✅ Maneja errores HTTP

**NO hace:**
- ❌ Lógica de negocio
- ❌ Acceso directo a BD

---

## Flujo Completo

```
HTTP Request
    ↓
Controller (userController.js)
    ↓
Service (userService.js) ← Lógica de negocio
    ↓
Repository/Model (User.js) ← Acceso a BD
    ↓
PostgreSQL Database
```

---

## ¿Deberías Renombrar Models a Repositories?

**No es necesario.** Es una cuestión de convención:

### Opción 1: Mantener "Models" (Actual)
```
src/models/User.js
```
✅ Más común en Node.js/Express
✅ Funciona perfectamente

### Opción 2: Renombrar a "Repositories"
```
src/repositories/UserRepository.js
```
✅ Nombre más explícito
✅ Más claro en diagramas de arquitectura
❌ Requiere refactorizar todo el código

---

## Resumen

| Concepto | En tu Código | Función |
|----------|--------------|---------|
| **Repository** | `User.js`, `Task.js` (Models) | Acceso a base de datos, queries SQL |
| **Service** | `userService.js`, `taskService.js` | Lógica de negocio, validaciones |
| **Controller** | `userController.js`, `taskController.js` | Manejo HTTP, requests/responses |

---

## En el Diagrama de Componentes

Cuando el diagrama dice:
- **UserRepository** → Se refiere a `src/models/User.js`
- **TaskRepository** → Se refiere a `src/models/Task.js`

Son los mismos archivos, solo que en el diagrama usamos el término "Repository" porque es más descriptivo arquitectónicamente.

---

**Conclusión:** Tus Models **YA SON** Repositories. Solo tienen un nombre diferente, pero cumplen exactamente la misma función. 🎯
