import pool from '../config/db.js';

export const createUser = async ({username, email, password, role='user'}) => {
  const q = `INSERT INTO users (username, email, password, role) VALUES ($1,$2,$3,$4)
             RETURNING id, username, email, role, avatar_url, created_at, updated_at`;
  const { rows } = await pool.query(q, [username, email, password, role]);
  return rows[0];
};

export const findUserByEmail = async (email) => {
  const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return rows[0];
};

export const findUserById = async (id) => {
  const { rows } = await pool.query('SELECT id, username, email, role, avatar_url, created_at, updated_at FROM users WHERE id = $1', [id]);
  return rows[0];
};

// dsb...
