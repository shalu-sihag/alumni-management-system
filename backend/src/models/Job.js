const { pool } = require('../config/database');

const formatJobRow = (row) => ({
  id: row.id,
  title: row.title,
  description: row.description,
  company: row.company,
  location: row.location,
  type: row.type,
  salary: row.salary,
  requirements: row.requirements,
  posted_by: row.posted_by,
  poster_name: row.poster_name || null,
  created_at: row.created_at,
  updated_at: row.updated_at,
});

const Job = {
  async create(data) {
    const {
      title,
      description,
      company,
      location,
      type,
      salary,
      requirements,
      postedBy,
    } = data;

    const [result] = await pool.execute(
      `INSERT INTO jobs (title, description, company, location, type, salary, requirements, posted_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        description,
        company,
        location,
        type,
        salary || null,
        requirements || null,
        postedBy,
      ]
    );

    return this.findById(result.insertId);
  },

  async findById(id) {
    const [rows] = await pool.execute(
      `SELECT j.*, u.full_name AS poster_name
       FROM jobs j
       LEFT JOIN users u ON u.id = j.posted_by
       WHERE j.id = ?`,
      [id]
    );

    return rows[0] ? formatJobRow(rows[0]) : null;
  },

  async findAll({ company, location, type, limit, offset }) {
    const conditions = [];
    const values = [];

    if (company) {
      conditions.push('j.company LIKE ?');
      values.push(`%${company}%`);
    }

    if (location) {
      conditions.push('j.location LIKE ?');
      values.push(`%${location}%`);
    }

    if (type) {
      conditions.push('j.type = ?');
      values.push(type);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const [countRows] = await pool.execute(
      `SELECT COUNT(*) AS total FROM jobs j ${whereClause}`,
      values
    );

    const [rows] = await pool.execute(
      `SELECT j.*, u.full_name AS poster_name
       FROM jobs j
       LEFT JOIN users u ON u.id = j.posted_by
       ${whereClause}
       ORDER BY j.created_at DESC
       LIMIT ? OFFSET ?`,
      [...values, limit, offset]
    );

    return {
      total: countRows[0].total,
      jobs: rows.map(formatJobRow),
    };
  },

  async update(id, data) {
    const fields = [];
    const values = [];

    const fieldMap = {
      title: 'title',
      description: 'description',
      company: 'company',
      location: 'location',
      type: 'type',
      salary: 'salary',
      requirements: 'requirements',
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

    await pool.execute(`UPDATE jobs SET ${fields.join(', ')} WHERE id = ?`, values);

    return this.findById(id);
  },

  async delete(id) {
    const [result] = await pool.execute('DELETE FROM jobs WHERE id = ?', [id]);
    return result.affectedRows > 0;
  },

  async findRawById(id) {
    const [rows] = await pool.execute('SELECT * FROM jobs WHERE id = ?', [id]);
    return rows[0] || null;
  },
};

module.exports = Job;
