const pool = require('../config/db');

class TaskComment {
  static async findByTaskId(taskId) {
    const result = await pool.query(
      'SELECT * FROM task_comments WHERE task_id = $1 ORDER BY created_at ASC',
      [taskId]
    );
    return result.rows;
  }

  static async create(commentData) {
    const { task_id, comment } = commentData;
    const result = await pool.query(
      'INSERT INTO task_comments (task_id, comment) VALUES ($1, $2) RETURNING *',
      [task_id, comment]
    );
    return result.rows[0];
  }

  static async findById(id) {
    const result = await pool.query('SELECT * FROM task_comments WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async delete(id) {
    const result = await pool.query('DELETE FROM task_comments WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  }
}

module.exports = TaskComment;
