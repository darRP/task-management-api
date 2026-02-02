-- Insertar usuarios de prueba si no existen
-- Contraseñas: admin123, ejecutor123, auditor123
-- Estas contraseñas están hasheadas con bcrypt

INSERT INTO users (username, password, role, must_change_password) VALUES
('admin', '$2b$10$YZrY0B/enpNmyswprnVnqOw2AEKWUbF/Oc3iS6gc6cH.zG6ngpJvW', 'ADMIN', false),
('ejecutor', '$2b$10$tdEIwfoo0dQ6ZplOfyaG0eGUK6GtKsusLZKtIkoObMgwwAh8vmTBi', 'EJECUTOR', false),
('auditor', '$2b$10$OsVoLH.lUItcQGhNCIcpJe9xUGi/NamcLlbENP5SIAJYSik7wLA0G', 'AUDITOR', false)
ON CONFLICT (username) DO NOTHING;
