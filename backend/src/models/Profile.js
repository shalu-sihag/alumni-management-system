const { pool } = require('../config/database');

const PROFILE_FIELDS = `
  p.id, p.user_id, p.phone, p.department, p.graduation_year,
  p.company, p.designation, p.location, p.bio, p.skills,
  p.linkedin_url, p.profile_picture, p.created_at AS profile_created_at,
  p.updated_at AS profile_updated_at
`;

const USER_FIELDS = `
  u.id AS user_id, u.full_name, u.email, u.role, u.is_verified,
  u.created_at AS user_created_at, u.updated_at AS user_updated_at
`;

const parseSkills = (skills) => {
  if (!skills) return null;
  if (typeof skills === 'string') {
    try {
      return JSON.parse(skills);
    } catch {
      return skills;
    }
  }
  return skills;
};

const formatProfileRow = (row) => {
  if (!row) return null;

  return {
    id: row.id,
    user_id: row.user_id,
    phone: row.phone,
    department: row.department,
    graduation_year: row.graduation_year,
    company: row.company,
    designation: row.designation,
    location: row.location,
    bio: row.bio,
    skills: parseSkills(row.skills),
    linkedin_url: row.linkedin_url,
    profile_picture: row.profile_picture,
    created_at: row.profile_created_at || row.created_at,
    updated_at: row.profile_updated_at || row.updated_at,
  };
};

const formatAlumniRow = (row) => ({
  id: row.user_id,
  full_name: row.full_name,
  email: row.email,
  role: row.role,
  is_verified: Boolean(row.is_verified),
  profile: row.profile_id
    ? {
        id: row.profile_id,
        phone: row.phone,
        department: row.department,
        graduation_year: row.graduation_year,
        company: row.company,
        designation: row.designation,
        location: row.location,
        bio: row.bio,
        skills: parseSkills(row.skills),
        linkedin_url: row.linkedin_url,
        profile_picture: row.profile_picture,
      }
    : null,
});

const Profile = {
  async findByUserId(userId) {
    const [rows] = await pool.execute(
      `SELECT ${PROFILE_FIELDS}, ${USER_FIELDS}
       FROM profiles p
       INNER JOIN users u ON u.id = p.user_id
       WHERE p.user_id = ?`,
      [userId]
    );
    return rows[0] || null;
  },

  async create(userId, data) {
    const {
      phone,
      department,
      graduationYear,
      company,
      designation,
      location,
      bio,
      skills,
      linkedinUrl,
      profilePicture,
    } = data;

    const [result] = await pool.execute(
      `INSERT INTO profiles (
        user_id, phone, department, graduation_year, company,
        designation, location, bio, skills, linkedin_url, profile_picture
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        phone || null,
        department || null,
        graduationYear || null,
        company || null,
        designation || null,
        location || null,
        bio || null,
        skills ? JSON.stringify(skills) : null,
        linkedinUrl || null,
        profilePicture || null,
      ]
    );

    return this.findByUserId(userId);
  },

  async update(userId, data) {
    const fields = [];
    const values = [];

    const fieldMap = {
      phone: 'phone',
      department: 'department',
      graduationYear: 'graduation_year',
      company: 'company',
      designation: 'designation',
      location: 'location',
      bio: 'bio',
      linkedinUrl: 'linkedin_url',
      profilePicture: 'profile_picture',
    };

    Object.entries(fieldMap).forEach(([key, column]) => {
      if (data[key] !== undefined) {
        fields.push(`${column} = ?`);
        values.push(data[key] || null);
      }
    });

    if (data.skills !== undefined) {
      fields.push('skills = ?');
      values.push(data.skills ? JSON.stringify(data.skills) : null);
    }

    if (fields.length === 0) {
      return this.findByUserId(userId);
    }

    values.push(userId);

    await pool.execute(
      `UPDATE profiles SET ${fields.join(', ')} WHERE user_id = ?`,
      values
    );

    return this.findByUserId(userId);
  },

  async findAlumni({ department, company, graduationYear, limit, offset }) {
    const conditions = ["u.role = 'alumni'"];
    const values = [];

    if (department) {
      conditions.push('p.department LIKE ?');
      values.push(`%${department}%`);
    }

    if (company) {
      conditions.push('p.company LIKE ?');
      values.push(`%${company}%`);
    }

    if (graduationYear) {
      conditions.push('p.graduation_year = ?');
      values.push(graduationYear);
    }

    const whereClause = conditions.join(' AND ');

    const [countRows] = await pool.execute(
      `SELECT COUNT(*) AS total
       FROM users u
       LEFT JOIN profiles p ON p.user_id = u.id
       WHERE ${whereClause}`,
      values
    );

    const [rows] = await pool.execute(
      `SELECT
         u.id AS user_id, u.full_name, u.email, u.role, u.is_verified,
         p.id AS profile_id, p.phone, p.department, p.graduation_year,
         p.company, p.designation, p.location, p.bio, p.skills,
         p.linkedin_url, p.profile_picture
       FROM users u
       LEFT JOIN profiles p ON p.user_id = u.id
       WHERE ${whereClause}
       ORDER BY u.full_name ASC
       LIMIT ? OFFSET ?`,
      [...values, limit, offset]
    );

    return {
      total: countRows[0].total,
      rows,
    };
  },

  async findAlumniById(userId) {
    const [rows] = await pool.execute(
      `SELECT
         u.id AS user_id, u.full_name, u.email, u.role, u.is_verified,
         p.id AS profile_id, p.phone, p.department, p.graduation_year,
         p.company, p.designation, p.location, p.bio, p.skills,
         p.linkedin_url, p.profile_picture
       FROM users u
       LEFT JOIN profiles p ON p.user_id = u.id
       WHERE u.id = ? AND u.role = 'alumni'`,
      [userId]
    );

    return rows[0] || null;
  },
};

module.exports = {
  Profile,
  formatProfileRow,
  formatAlumniRow,
};
