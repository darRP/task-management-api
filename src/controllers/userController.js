const userService = require('../services/userService');
const { AppError } = require('../utils/errors');

class UserController {
  async getAll(req, res) {
    try {
      const users = await userService.getAll();
      const sanitizedUsers = userService.sanitizeUsers(users);

      res.status(200).json({
        success: true,
        data: sanitizedUsers,
        count: sanitizedUsers.length
      });
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          success: false,
          message: error.message
        });
      }

      res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;
      const user = await userService.findById(id);
      const sanitizedUser = userService.sanitizeUser(user);

      res.status(200).json({
        success: true,
        data: sanitizedUser
      });
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          success: false,
          message: error.message
        });
      }

      res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }

  async create(req, res) {
    try {
      const currentUserRole = req.user.role;
      const result = await userService.create(req.body, currentUserRole);

      res.status(201).json({
        success: true,
        message: 'Usuario creado exitosamente',
        data: result.user,
        ...(result.tempPassword && {
          tempPassword: result.tempPassword,
          warning: 'El usuario debe cambiar su contraseña en el primer login'
        })
      });
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          success: false,
          message: error.message
        });
      }

      res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const currentUserRole = req.user.role;
      const updatedUser = await userService.update(id, req.body, currentUserRole);

      res.status(200).json({
        success: true,
        message: 'Usuario actualizado exitosamente',
        data: updatedUser
      });
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          success: false,
          message: error.message
        });
      }

      res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const currentUserRole = req.user.role;
      const result = await userService.delete(id, currentUserRole);

      res.status(200).json({
        success: true,
        message: result.message
      });
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          success: false,
          message: error.message
        });
      }

      res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }

  async changePassword(req, res) {
    try {
      const userId = req.user.id;
      const { currentPassword, newPassword } = req.body;

      const result = await userService.changePassword(userId, currentPassword, newPassword);

      res.status(200).json({
        success: true,
        message: result.message
      });
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          success: false,
          message: error.message
        });
      }

      res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }
}

module.exports = new UserController();
