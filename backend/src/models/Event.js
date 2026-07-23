const { pool } = require('../config/database');

const formatEventRow = (row) => ({
  id: row.id,
  title: row.title,
  description: row.description,
  event_date: row.event_date,
  venue: row.venue,
  created_by: row.created_by,
  creator_name: row.creator_name || null,
  created_at: row.created_at,
  updated_at: row.updated_at,
});

const Event = {
  async create({ title, description, eventDate, venue, createdBy }) {
    const [result] = await pool.execute(
      `INSERT INTO events (title, description, event_date, venue, created_by)
       VALUES (?, ?, ?, ?, ?)`,
      [title, description || null, eventDate, venue, createdBy]
    );

    return this.findById(result.insertId);
  },

  async findById(id) {
    const [rows] = await pool.execute(
      `SELECT e.*, u.full_name AS creator_name
       FROM events e
       LEFT JOIN users u ON u.id = e.created_by
       WHERE e.id = ?`,
      [id]
    );

    return rows[0] ? formatEventRow(rows[0]) : null;
  },

  async findAll({ eventDate, venue, limit, offset }) {
    const conditions = [];
    const values = [];

    if (eventDate) {
      conditions.push('e.event_date = ?');
      values.push(eventDate);
    }

    if (venue) {
      conditions.push('e.venue LIKE ?');
      values.push(`%${venue}%`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const [countRows] = await pool.execute(
      `SELECT COUNT(*) AS total FROM events e ${whereClause}`,
      values
    );

    const [rows] = await pool.execute(
      `SELECT e.*, u.full_name AS creator_name
       FROM events e
       LEFT JOIN users u ON u.id = e.created_by
       ${whereClause}
       ORDER BY e.event_date ASC, e.created_at DESC
       LIMIT ? OFFSET ?`,
      [...values, limit, offset]
    );

    return {
      total: countRows[0].total,
      events: rows.map(formatEventRow),
    };
  },

  async update(id, data) {
    const fields = [];
    const values = [];

    const fieldMap = {
      title: 'title',
      description: 'description',
      eventDate: 'event_date',
      venue: 'venue',
    };

    Object.entries(fieldMap).forEach(([key, column]) => {
      if (data[key] !== undefined) {
        fields.push(`${column} = ?`);
        values.push(data[key] ?? null);
      }
    });

    if (fields.length === 0) {
      return this.findById(id);
    }

    values.push(id);

    await pool.execute(`UPDATE events SET ${fields.join(', ')} WHERE id = ?`, values);

    return this.findById(id);
  },

  async delete(id) {
    const [result] = await pool.execute('DELETE FROM events WHERE id = ?', [id]);
    return result.affectedRows > 0;
  },

  async findRawById(id) {
    const [rows] = await pool.execute('SELECT * FROM events WHERE id = ?', [id]);
    return rows[0] || null;
  },
};

module.exports = Event;
