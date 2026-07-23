const { pool } = require('../config/database');

const formatRegistrationRow = (row) => ({
  id: row.id,
  event_id: row.event_id,
  user_id: row.user_id,
  registered_at: row.registered_at,
  user_name: row.user_name || null,
  user_email: row.user_email || null,
});

const EventRegistration = {
  async create(eventId, userId) {
    const [result] = await pool.execute(
      'INSERT INTO event_registrations (event_id, user_id) VALUES (?, ?)',
      [eventId, userId]
    );

    return this.findById(result.insertId);
  },

  async findById(id) {
    const [rows] = await pool.execute(
      `SELECT er.*, u.full_name AS user_name, u.email AS user_email
       FROM event_registrations er
       INNER JOIN users u ON u.id = er.user_id
       WHERE er.id = ?`,
      [id]
    );

    return rows[0] ? formatRegistrationRow(rows[0]) : null;
  },

  async findByEventAndUser(eventId, userId) {
    const [rows] = await pool.execute(
      'SELECT * FROM event_registrations WHERE event_id = ? AND user_id = ?',
      [eventId, userId]
    );

    return rows[0] || null;
  },

  async countByEventId(eventId) {
    const [rows] = await pool.execute(
      'SELECT COUNT(*) AS total FROM event_registrations WHERE event_id = ?',
      [eventId]
    );

    return rows[0].total;
  },
};

module.exports = EventRegistration;
