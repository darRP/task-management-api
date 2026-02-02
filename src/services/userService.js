const bcrypt = require('bcrypt');
const User = require('../models/User');
const { ValidationError, NotFoundError, AuthorizationError } = require('../utils/errors');

class UserService {
  async findByUsername(username) {
    if (!username) {
      throw new ValidationError('El nombre de usuario es requerido');
    }
    return await User.findByUsername(username);
  }

  async findById(id) {
    if (!id) {
      throw new ValidationError('El ID es requerido');
    }
    const user = await User.findById(id);
    if (!user) {
      throw new NotFoundError('Usuario no encontrado');
    }
    return user;
  }

  async getAll() {
    return await User.getAll();
  }

  async create(userData, currentUserRole) {
    if (currentUserRole !== 'ADMIN') {
      throw new AuthorizationError('Solo los administradores pueden crear usuarios');
    }

    const { username, role, password } = userData;

    if (!username || !role) {
      throw new ValidationError('Username y role son requeridos');
    }

    if (role !== 'EJECUTOR' && role !== 'AUDITOR') {
      throw new ValidationError('Solo se pueden crear usuarios con rol EJECUTOR o AUDITOR');
    }

    const usernameExists = await User.existsByUsername(username);
    if (usernameExists) {
      throw new ValidationError('El nombre de usuario ya existe');
    }

    let hashedPassword;
    let must_change_password = true;
    let tempPassword = null;

    if (password) {
      hashedPassword = await this.hashPassword(password);
      must_change_password = false;
    } else {
      tempPassword = this.generateTempPassword();
      hashedPassword = await this.hashPassword(tempPassword);
      must_change_password = true;
    }

    const newUser = await User.create({
      username,
      role,
      password: hashedPassword,
      must_change_password
    });

    return {
      user: this.sanitizeUser(newUser),
      ...(tempPassword && { tempPassword })
    };
  }

  async update(id, userData, currentUserRole) {
    if (currentUserRole !== 'ADMIN') {
      throw new AuthorizationError('Solo los administradores pueden actualizar usuarios');
    }

    const user = await this.findById(id);

    if (user.role === 'ADMIN') {
      throw new AuthorizationError('No se pueden modificar usuarios ADMIN');
    }

    const { username, role, password } = userData;

    if (role && role !== 'EJECUTOR' && role !== 'AUDITOR') {
      throw new ValidationError('Solo se pueden asignar roles EJECUTOR o AUDITOR');
    }

    if (username && username !== user.username) {
      const usernameExists = await User.existsByUsername(username);
      if (usernameExists) {
        throw new ValidationError('El nombre de usuario ya existe');
      }
    }

    const updateData = {};

    if (username) updateData.username = username;
    if (role) updateData.role = role;
    if (password) {
      updateData.password = await this.hashPassword(password);
      updateData.must_change_password = false;
    }

    const updatedUser = await User.update(id, updateData);

    if (!updatedUser) {
      throw new NotFoundError('Usuario no encontrado');
    }

    return this.sanitizeUser(updatedUser);
  }

  async delete(id, currentUserRole) {
    if (currentUserRole !== 'ADMIN') {
      throw new AuthorizationError('Solo los administradores pueden eliminar usuarios');
    }

    const user = await this.findById(id);

    if (user.role === 'ADMIN') {
      throw new AuthorizationError('No se pueden eliminar usuarios ADMIN');
    }

    const deleted = await User.delete(id);

    if (!deleted) {
      throw new NotFoundError('Usuario no encontrado');
    }

    return { message: 'Usuario eliminado exitosamente' };
  }

  async changePassword(userId, currentPassword, newPassword) {
    if (!newPassword) {
      throw new ValidationError('La nueva contraseña es requerida');
    }

    if (newPassword.length < 6) {
      throw new ValidationError('La contraseña debe tener al menos 6 caracteres');
    }

    const user = await this.findById(userId);

    if (!user.must_change_password) {
      if (!currentPassword) {
        throw new ValidationError('La contraseña actual es requerida');
      }

      const isPasswordValid = await this.validatePassword(currentPassword, user.password);
      if (!isPasswordValid) {
        throw new ValidationError('La contraseña actual es incorrecta');
      }
    }

    if (user.password && !user.must_change_password) {
      const isSamePassword = await this.validatePassword(newPassword, user.password);
      if (isSamePassword) {
        throw new ValidationError('La nueva contraseña debe ser diferente a la contraseña actual');
      }
    }

    const hashedPassword = await this.hashPassword(newPassword);

    await User.update(userId, {
      password: hashedPassword,
      must_change_password: false
    });

    return { message: 'Contraseña actualizada exitosamente' };
  }

  async validatePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  async hashPassword(password) {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
  }

  generateTempPassword() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  }

  sanitizeUser(user) {
    if (!user) return null;
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  sanitizeUsers(users) {
    return users.map(user => this.sanitizeUser(user));
  }
}

module.exports = new UserService();
