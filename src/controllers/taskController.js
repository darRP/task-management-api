const taskService = require('../services/taskService');
const { AppError } = require('../utils/errors');

class TaskController {
  async getAll(req, res) {
    try {
      await taskService.checkAndUpdateExpiredTasks();

      const tasks = await taskService.getAll();

      res.status(200).json({
        success: true,
        data: tasks,
        count: tasks.length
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
      const currentUserId = req.user.id;
      const currentUserRole = req.user.role;
      
      const task = currentUserRole === 'EJECUTOR' 
        ? await taskService.getTaskDetail(id, currentUserId, currentUserRole)
        : await taskService.getById(id);

      res.status(200).json({
        success: true,
        data: task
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

  async getMyTasks(req, res) {
    try {
      const currentUserId = req.user.id;
      const tasks = await taskService.getMyTasks(currentUserId);

      res.status(200).json({
        success: true,
        data: tasks,
        count: tasks.length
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

  async getByAssignedUser(req, res) {
    try {
      const { userId } = req.params;
      const tasks = await taskService.getByAssignedUser(userId);

      res.status(200).json({
        success: true,
        data: tasks,
        count: tasks.length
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
      const task = await taskService.create(req.body, currentUserRole);

      res.status(201).json({
        success: true,
        message: 'Tarea creada exitosamente',
        data: task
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
      const updatedTask = await taskService.update(id, req.body, currentUserRole);

      res.status(200).json({
        success: true,
        message: 'Tarea actualizada exitosamente',
        data: updatedTask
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
      const result = await taskService.delete(id, currentUserRole);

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

  async updateStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const currentUserId = req.user.id;
      const currentUserRole = req.user.role;

      if (!status) {
        return res.status(400).json({
          success: false,
          message: 'El estado es requerido'
        });
      }

      const updatedTask = await taskService.updateStatus(id, status, currentUserId, currentUserRole);

      res.status(200).json({
        success: true,
        message: 'Estado de la tarea actualizado exitosamente',
        data: updatedTask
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

  async addComment(req, res) {
    try {
      const { id } = req.params;
      const { comment } = req.body;
      const currentUserId = req.user.id;
      const currentUserRole = req.user.role;

      if (!comment) {
        return res.status(400).json({
          success: false,
          message: 'El comentario es requerido'
        });
      }

      const updatedTask = await taskService.addComment(id, comment, currentUserId, currentUserRole);

      res.status(200).json({
        success: true,
        message: 'Comentario agregado exitosamente',
        data: updatedTask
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

module.exports = new TaskController();
