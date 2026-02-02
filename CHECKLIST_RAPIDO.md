# ✅ Checklist Rápido de Pruebas

Checklist simplificado para verificar rápidamente todas las funcionalidades.

---

## 🔐 Autenticación

- [ ] **Login Admin** → `POST /auth/login` (admin/admin123) → Obtiene token
- [ ] **Login Ejecutor** → `POST /auth/login` (ejecutor/ejecutor123) → Obtiene token
- [ ] **Login Auditor** → `POST /auth/login` (auditor/auditor123) → Obtiene token
- [ ] **Get Profile** → `GET /auth/profile` → Retorna perfil del usuario
- [ ] **Change Password** → `PUT /auth/change-password` → Cambia contraseña
- [ ] **Logout** → `POST /auth/logout` → Invalida token

---

## 👤 ADMIN - CRUD Usuarios

- [ ] **Get All Users** → `GET /users` (solo ADMIN) → Lista usuarios
- [ ] **Create EJECUTOR** → `POST /users` (role: EJECUTOR) → Crea con contraseña temporal
- [ ] **Create AUDITOR** → `POST /users` (role: AUDITOR) → Crea con contraseña temporal
- [ ] **Create ADMIN** → `POST /users` (role: ADMIN) → ❌ Debe fallar
- [ ] **Get User By ID** → `GET /users/:id` → Obtiene usuario
- [ ] **Update User** → `PUT /users/:id` → Actualiza usuario
- [ ] **Update ADMIN** → `PUT /users/:id` (usuario ADMIN) → ❌ Debe fallar
- [ ] **Delete User** → `DELETE /users/:id` → Elimina usuario
- [ ] **Delete ADMIN** → `DELETE /users/:id` (usuario ADMIN) → ❌ Debe fallar

---

## 📋 ADMIN - CRUD Tareas

- [ ] **Create Task** → `POST /tasks` (solo ADMIN) → Crea tarea ASIGNADO
- [ ] **Assign to EJECUTOR** → `POST /tasks` (assignedUserId: 2) → ✅ Funciona
- [ ] **Assign to AUDITOR** → `POST /tasks` (assignedUserId: 3) → ❌ Debe fallar
- [ ] **Get All Tasks** → `GET /tasks` → Lista todas las tareas
- [ ] **Get Task By ID** → `GET /tasks/:id` → Obtiene tarea
- [ ] **Update Task (ASIGNADO)** → `PUT /tasks/:id` (estado ASIGNADO) → ✅ Funciona
- [ ] **Update Task (EN_PROCESO)** → `PUT /tasks/:id` (estado EN_PROCESO) → ❌ Debe fallar
- [ ] **Delete Task (ASIGNADO)** → `DELETE /tasks/:id` (estado ASIGNADO) → ✅ Funciona
- [ ] **Delete Task (EN_PROCESO)** → `DELETE /tasks/:id` (estado EN_PROCESO) → ❌ Debe fallar

---

## 🔧 EJECUTOR - Funcionalidades

- [ ] **Get My Tasks** → `GET /tasks/my-tasks` → Solo sus tareas
- [ ] **Get Task Detail (propia)** → `GET /tasks/:id` (su tarea) → ✅ Funciona
- [ ] **Get Task Detail (ajena)** → `GET /tasks/:id` (tarea de otro) → ❌ Debe fallar
- [ ] **Update Status (no vencida)** → `PATCH /tasks/:id/status` → ✅ Funciona
- [ ] **Update Status (vencida)** → `PATCH /tasks/:id/status` (tarea vencida) → ❌ Debe fallar
- [ ] **Add Comment (vencida)** → `POST /tasks/:id/comments` (tarea vencida) → ✅ Funciona
- [ ] **Add Comment (no vencida)** → `POST /tasks/:id/comments` (tarea no vencida) → ❌ Debe fallar

---

## 👁️ AUDITOR - Solo Lectura

- [ ] **Get All Tasks** → `GET /tasks` → Ve todas las tareas
- [ ] **Get Task Detail** → `GET /tasks/:id` → Ve cualquier tarea
- [ ] **Update Status** → `PATCH /tasks/:id/status` → ❌ Debe fallar (403)
- [ ] **Add Comment** → `POST /tasks/:id/comments` → ❌ Debe fallar (403)
- [ ] **Create Task** → `POST /tasks` → ❌ Debe fallar (403)

---

## 🔄 Estados de Tareas

- [ ] **ASIGNADO → EN_PROCESO** → ✅ Transición válida
- [ ] **EN_PROCESO → COMPLETADO** → ✅ Transición válida
- [ ] **EN_PROCESO → VENCIDO** → ✅ Transición válida
- [ ] **VENCIDO → EN_PROCESO** → ✅ Transición válida (reactivar)
- [ ] **COMPLETADO → (cualquier otro)** → ❌ Transición inválida

---

## 🔒 Seguridad

- [ ] **Sin token** → Cualquier endpoint protegido → ❌ 401 Unauthorized
- [ ] **Token inválido** → Cualquier endpoint protegido → ❌ 401 Unauthorized
- [ ] **EJECUTOR en endpoint ADMIN** → `GET /users` → ❌ 403 Forbidden
- [ ] **AUDITOR intenta modificar** → `PATCH /tasks/:id/status` → ❌ 403 Forbidden

---

## 📝 Notas

- **Tokens:** Se guardan automáticamente en Postman al hacer login
- **IDs:** Guarda los IDs de usuarios/tareas creados para pruebas posteriores
- **Estados:** Verifica restricciones de estado en actualizaciones/eliminaciones
- **Orden:** Sigue el orden del manual completo para flujo lógico

---

**Para detalles completos, ver `MANUAL_PRUEBAS.md`**
