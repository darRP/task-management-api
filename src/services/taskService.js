const Task = require('../models/Task');
const TaskComment = require('../models/TaskComment');
const User = require('../models/User');
const { ValidationError, NotFoundError, AuthorizationError } = require('../utils/errors');

// Estados válidos
const VALID_STATUSES = ['ASIGNADO', 'EN_PROCESO', 'COMPLETADO', 'VENCIDO'];

class TaskService {
  validateStatus(status) {
    if (!VALID_STATUSES.includes(status)) {
      throw new ValidationError(
        `Estado inválido. Estados válidos: ${VALID_STATUSES.join(', ')}`
      );
    }
  }

  validateDate(dateString) {
    if (!dateString) {
      throw new ValidationError('La fecha de vencimiento es requerida');
    }

    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      throw new ValidationError('La fecha de vencimiento no es válida');
    }

    return date.toISOString().split('T')[0];
  }

  async enrichTaskWithComments(task) {
    if (!task) return task;
    const comments = await TaskComment.findByTaskId(task.id);
    return { ...task, comments };
  }

  async enrichTasksWithComments(tasks) {
    const tasksWithComments = await Promise.all(
      tasks.map(async (task) => {
        const comments = await TaskComment.findByTaskId(task.id);
        return { ...task, comments };
      })
    );
    return tasksWithComments;
  }

  async getAll() {
    const tasks = await Task.getAll();
    return await this.enrichTasksWithComments(tasks);
  }

  async getById(id) {
    if (!id) {
      throw new ValidationError('El ID es requerido');
    }
    const task = await Task.findById(id);
    if (!task) {
      throw new NotFoundError('Tarea no encontrada');
    }
    return await this.enrichTaskWithComments(task);
  }

  async getByAssignedUser(userId) {
    if (!userId) {
      throw new ValidationError('El ID de usuario es requerido');
    }
    const tasks = await Task.getByAssignedUser(userId);
    return await this.enrichTasksWithComments(tasks);
  }

  async create(taskData, currentUserRole) {
    if (currentUserRole !== 'ADMIN') {
      throw new AuthorizationError('Solo los administradores pueden crear tareas');
    }

    const { title, description, dueDate, assignedUserId } = taskData;

    if (!title || !title.trim()) {
      throw new ValidationError('El título es requerido');
    }

    if (!description || !description.trim()) {
      throw new ValidationError('La descripción es requerida');
    }

    if (!assignedUserId) {
      throw new ValidationError('El usuario asignado es requerido');
    }

    const assignedUser = await User.findById(assignedUserId);
    if (!assignedUser) {
      throw new NotFoundError('El usuario asignado no existe');
    }

    if (assignedUser.role !== 'EJECUTOR') {
      throw new ValidationError('Solo se pueden asignar tareas a usuarios con rol EJECUTOR');
    }

    const due_date = this.validateDate(dueDate);

    const newTask = await Task.create({
      title: title.trim(),
      description: description.trim(),
      due_date,
      status: 'ASIGNADO',
      assigned_to: parseInt(assignedUserId)
    });

    return await this.enrichTaskWithComments(newTask);
  }

  async update(id, taskData, currentUserRole) {
    const task = await this.getById(id);

    if (task.status !== 'ASIGNADO') {
      throw new ValidationError(
        `No se puede actualizar una tarea con estado ${task.status}. Solo se pueden actualizar tareas con estado ASIGNADO`
      );
    }

    const { title, description, dueDate, status, assignedUserId } = taskData;

    const updateData = {};

    if (title !== undefined) {
      if (!title || !title.trim()) {
        throw new ValidationError('El título no puede estar vacío');
      }
      updateData.title = title.trim();
    }

    if (description !== undefined) {
      if (!description || !description.trim()) {
        throw new ValidationError('La descripción no puede estar vacía');
      }
      updateData.description = description.trim();
    }

    if (dueDate !== undefined) {
      updateData.due_date = this.validateDate(dueDate);
    }

    if (status !== undefined) {
      this.validateStatus(status);
      updateData.status = status;
    }

    if (assignedUserId !== undefined) {
      const assignedUser = await User.findById(assignedUserId);
      if (!assignedUser) {
        throw new NotFoundError('El usuario asignado no existe');
      }

      if (assignedUser.role !== 'EJECUTOR') {
        throw new ValidationError('Solo se pueden asignar tareas a usuarios con rol EJECUTOR');
      }

      updateData.assigned_to = parseInt(assignedUserId);
    }

    const updatedTask = await Task.update(id, updateData);

    if (!updatedTask) {
      throw new NotFoundError('Tarea no encontrada');
    }

    return await this.enrichTaskWithComments(updatedTask);
  }

  async delete(id, currentUserRole) {
    const task = await this.getById(id);

    if (task.status !== 'ASIGNADO') {
      throw new ValidationError(
        `No se puede eliminar una tarea con estado ${task.status}. Solo se pueden eliminar tareas con estado ASIGNADO`
      );
    }

    const deleted = await Task.delete(id);

    if (!deleted) {
      throw new NotFoundError('Tarea no encontrada');
    }

    return { message: 'Tarea eliminada exitosamente' };
  }

  isTaskExpired(task) {
    const now = new Date();
    const dueDate = new Date(task.due_date);
    dueDate.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);
    return dueDate < now && task.status !== 'COMPLETADO';
  }

  async getMyTasks(userId) {
    if (!userId) {
      throw new ValidationError('El ID de usuario es requerido');
    }
    const tasks = await Task.getByAssignedUser(userId);
    return await this.enrichTasksWithComments(tasks);
  }

  async getTaskDetail(id, currentUserId, currentUserRole) {
    const task = await this.getById(id);

    if (currentUserRole === 'EJECUTOR') {
      if (task.assigned_to !== parseInt(currentUserId)) {
        throw new AuthorizationError('Solo puedes ver tus propias tareas');
      }
    }

    return task;
  }

  async updateStatus(id, newStatus, currentUserId, currentUserRole) {
    const task = await this.getById(id);

    if (currentUserRole === 'AUDITOR') {
      throw new AuthorizationError('Los auditores solo tienen permisos de lectura. No pueden modificar tareas');
    }

    this.validateStatus(newStatus);

    if (currentUserRole === 'EJECUTOR') {
      if (task.assigned_to !== parseInt(currentUserId)) {
        throw new AuthorizationError('Solo puedes actualizar el estado de tus propias tareas');
      }

      if (this.isTaskExpired(task)) {
        throw new ValidationError('No se puede actualizar el estado de una tarea vencida');
      }
    }

    const validTransitions = {
      'ASIGNADO': ['EN_PROCESO'],
      'EN_PROCESO': ['COMPLETADO', 'VENCIDO'],
      'COMPLETADO': [],
      'VENCIDO': ['EN_PROCESO']
    };

    const allowedNextStatuses = validTransitions[task.status] || [];
    if (!allowedNextStatuses.includes(newStatus)) {
      throw new ValidationError(
        `No se puede cambiar el estado de ${task.status} a ${newStatus}. Transiciones válidas: ${allowedNextStatuses.join(', ')}`
      );
    }

    const updatedTask = await Task.update(id, {
      status: newStatus
    });

    return await this.enrichTaskWithComments(updatedTask);
  }

  async addComment(taskId, commentText, currentUserId, currentUserRole) {
    const task = await this.getById(taskId);

    if (currentUserRole === 'AUDITOR') {
      throw new AuthorizationError('Los auditores solo tienen permisos de lectura. No pueden agregar comentarios');
    }

    if (currentUserRole === 'EJECUTOR') {
      if (task.assigned_to !== parseInt(currentUserId)) {
        throw new AuthorizationError('Solo puedes comentar tus propias tareas');
      }

      if (!this.isTaskExpired(task)) {
        throw new ValidationError('Solo se pueden agregar comentarios a tareas vencidas');
      }
    }

    if (!commentText || !commentText.trim()) {
      throw new ValidationError('El comentario no puede estar vacío');
    }

    await TaskComment.create({
      task_id: parseInt(taskId),
      comment: commentText.trim()
    });

    const updatedTask = await this.getById(taskId);

    return updatedTask;
  }

  async checkAndUpdateExpiredTasks() {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const tasks = await Task.getAll();

    for (const task of tasks) {
      const dueDate = new Date(task.due_date);
      dueDate.setHours(0, 0, 0, 0);
      if (dueDate < now && task.status !== 'COMPLETADO' && task.status !== 'VENCIDO') {
        await Task.update(task.id, {
          status: 'VENCIDO'
        });
      }
    }
  }
}

module.exports = new TaskService();
