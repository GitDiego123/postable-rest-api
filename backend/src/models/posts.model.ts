import pool from "../config/db";

export async function getAllPosts(limit = 10, offset = 0) {
  const { rows } = await pool.query(
    `SELECT p.id, p.content, p.created_at, p.updated_at,
            u.username,
            COUNT(l.id)::int AS "likesCount"
     FROM posts p
     JOIN users u ON u.id = p.user_id
     LEFT JOIN likes l ON l.post_id = p.id
     GROUP BY p.id, u.username
     ORDER BY p.created_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
  return rows;
}

export async function getPostsByUsername(username: string) {
  const { rows } = await pool.query(
    `SELECT p.id, p.content, p.created_at, p.updated_at,
            u.username,
            COUNT(l.id)::int AS "likesCount"
     FROM posts p
     JOIN users u ON u.id = p.user_id
     LEFT JOIN likes l ON l.post_id = p.id
     WHERE u.username = $1
     GROUP BY p.id, u.username
     ORDER BY p.created_at DESC`,
    [username]
  );
  return rows;
}

export async function createPost(userId: number, content: string) {
  const { rows } = await pool.query(
    `INSERT INTO posts (user_id, content)
     VALUES ($1, $2)
     RETURNING id, content, created_at, updated_at`,
    [userId, content]
  );
  return rows[0];
}

export async function updatePost(postId: number, userId: number, content: string) {
  const { rows } = await pool.query(
    `UPDATE posts
     SET content = $3, updated_at = NOW()
     WHERE id = $1 AND user_id = $2
     RETURNING id, content, created_at, updated_at`,
    [postId, userId, content]
  );
  return rows[0] ?? null;
}

export async function postExists(postId: number) {
  const { rows } = await pool.query(
    `SELECT id FROM posts WHERE id = $1`,
    [postId]
  );
  return rows.length > 0;
}
