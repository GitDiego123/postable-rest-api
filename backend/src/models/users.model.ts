import pool from "../config/db";

export type User = {
  id: number;
  username: string;
  password: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  role: "user" | "admin";
  created_at: string;
  updated_at: string;
};

export async function createUser(
  username: string,
  password: string,
  email?: string,
  firstName?: string,
  lastName?: string
) {
  const { rows } = await pool.query(
    `INSERT INTO users (username, password, email, first_name, last_name)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, username, email, first_name, last_name, role, created_at, updated_at`,
    [username, password, email ?? null, firstName ?? null, lastName ?? null]
  );
  return rows[0];
}

export async function findUserByUsername(username: string) {
  const { rows } = await pool.query(
    `SELECT * FROM users WHERE username = $1`,
    [username]
  );
  return rows[0] ?? null;
}

export async function findUserById(id: number) {
  const { rows } = await pool.query(
    `SELECT id, username, email, first_name, last_name, role, created_at, updated_at
     FROM users WHERE id = $1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function updateUser(
  id: number,
  email?: string,
  firstName?: string,
  lastName?: string
) {
  const { rows } = await pool.query(
    `UPDATE users
     SET email = COALESCE($2, email),
         first_name = COALESCE($3, first_name),
         last_name = COALESCE($4, last_name),
         updated_at = NOW()
     WHERE id = $1
     RETURNING id, username, email, first_name, last_name, role, created_at, updated_at`,
    [id, email ?? null, firstName ?? null, lastName ?? null]
  );
  return rows[0];
}

export async function deleteUser(id: number) {
  await pool.query(`DELETE FROM users WHERE id = $1`, [id]);
}
