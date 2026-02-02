-- Base de datos: task_manager
-- Crear la base de datos primero:
-- CREATE DATABASE task_manager;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('ADMIN', 'EJECUTOR', 'AUDITOR')),
  must_change_password BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de tareas
CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  description TEXT,
  due_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('ASIGNADO', 'EN_PROCESO', 'COMPLETADO', 'VENCIDO')),
  assigned_to INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de comentarios de tareas
CREATE TABLE IF NOT EXISTS task_comments (
  id SERIAL PRIMARY KEY,
  task_id INTEGER REFERENCES tasks(id) ON DELETE CASCADE,
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_tasks_assigned_to ON tasks(assigned_to);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_task_comments_task_id ON task_comments(task_id);

-- Insertar usuarios de prueba (contraseñas hasheadas con bcrypt)
-- Contraseñas: admin123, ejecutor123, auditor123
INSERT INTO users (username, password, role, must_change_password) VALUES
('admin', '$2b$10$YZrY0B/enpNmyswprnVnqOw2AEKWUbF/Oc3iS6gc6cH.zG6ngpJvW', 'ADMIN', false),
('ejecutor', '$2b$10$tdEIwfoo0dQ6ZplOfyaG0eGUK6GtKsusLZKtIkoObMgwwAh8vmTBi', 'EJECUTOR', false),
('auditor', '$2b$10$OsVoLH.lUItcQGhNCIcpJe9xUGi/NamcLlbENP5SIAJYSik7wLA0G', 'AUDITOR', false)
ON CONFLICT (username) DO NOTHING;
