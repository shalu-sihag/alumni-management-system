const { pool } = require('../config/database');

const User = {
  async create({ fullName, email, password, role }) {
    const [result] = await pool.execute(
      'INSERT INTO users (full_name, email, password, role) VALUES (?, ?, ?, ?)',
      [fullName, email, password, role]
    );
    return this.findById(result.insertId);
  },

  async findById(id) {
    const [rows] = await pool.execute(
      'SELECT id, full_name, email, role, is_verified, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  async findByEmail(email) {
    const [rows] = await pool.execute(
      'SELECT id, full_name, email, password, role, is_verified, created_at, updated_at FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  },
};

module.exports = User;
