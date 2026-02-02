const pool = require('../config/db');

class Task {
  static async findById(id) {
    const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async getAll() {
    const result = await pool.query('SELECT * FROM tasks ORDER BY id');
    return result.rows;
  }

  static async getByAssignedUser(userId) {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE assigned_to = $1 ORDER BY id',
      [userId]
    );
    return result.rows;
  }

  static async create(taskData) {
    const { title, description, due_date, status, assigned_to } = taskData;
    const result = await pool.query(
      'INSERT INTO tasks (title, description, due_date, status, assigned_to) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, description, due_date, status, assigned_to]
    );
    return result.rows[0];
  }

  static async update(id, taskData) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    if (taskData.title !== undefined) {
      fields.push(`title = $${paramCount++}`);
      values.push(taskData.title);
    }
    if (taskData.description !== undefined) {
      fields.push(`description = $${paramCount++}`);
      values.push(taskData.description);
    }
    if (taskData.due_date !== undefined) {
      fields.push(`due_date = $${paramCount++}`);
      values.push(taskData.due_date);
    }
    if (taskData.status !== undefined) {
      fields.push(`status = $${paramCount++}`);
      values.push(taskData.status);
    }
    if (taskData.assigned_to !== undefined) {
      fields.push(`assigned_to = $${paramCount++}`);
      values.push(taskData.assigned_to);
    }

    if (fields.length === 0) {
      return await this.findById(id);
    }

    values.push(id);
    const query = `UPDATE tasks SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await pool.query(query, values);
    return result.rows[0] || null;
  }

  static async delete(id) {
    const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  }

  static async getByStatus(status) {
    const result = await pool.query('SELECT * FROM tasks WHERE status = $1 ORDER BY id', [status]);
    return result.rows;
  }
}

module.exports = Task;
