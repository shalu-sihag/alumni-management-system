const { pool } = require('../config/database');

const formatApplicationRow = (row) => ({
  id: row.id,
  job_id: row.job_id,
  user_id: row.user_id,
  cover_letter: row.cover_letter,
  resume_url: row.resume_url,
  status: row.status,
  applied_at: row.applied_at,
  applicant_name: row.applicant_name || null,
  applicant_email: row.applicant_email || null,
});

const JobApplication = {
  async create({ jobId, userId, coverLetter, resumeUrl }) {
    const [result] = await pool.execute(
      `INSERT INTO job_applications (job_id, user_id, cover_letter, resume_url)
       VALUES (?, ?, ?, ?)`,
      [jobId, userId, coverLetter || null, resumeUrl || null]
    );

    return this.findById(result.insertId);
  },

  async findById(id) {
    const [rows] = await pool.execute(
      `SELECT ja.*, u.full_name AS applicant_name, u.email AS applicant_email
       FROM job_applications ja
       INNER JOIN users u ON u.id = ja.user_id
       WHERE ja.id = ?`,
      [id]
    );

    return rows[0] ? formatApplicationRow(rows[0]) : null;
  },

  async findByJobAndUser(jobId, userId) {
    const [rows] = await pool.execute(
      'SELECT * FROM job_applications WHERE job_id = ? AND user_id = ?',
      [jobId, userId]
    );

    return rows[0] || null;
  },

  async countByJobId(jobId) {
    const [rows] = await pool.execute(
      'SELECT COUNT(*) AS total FROM job_applications WHERE job_id = ?',
      [jobId]
    );

    return rows[0].total;
  },
};

module.exports = JobApplication;
