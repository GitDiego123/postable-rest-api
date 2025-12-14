import pool from "../config/db";

export async function addLike(postId: number, userId: number) {
  const { rows } = await pool.query(
    `INSERT INTO likes (post_id, user_id)
     VALUES ($1, $2)
     ON CONFLICT (post_id, user_id) DO NOTHING
     RETURNING id`,
    [postId, userId]
  );
  return rows[0] ?? null;
}

export async function removeLike(postId: number, userId: number) {
  const { rowCount } = await pool.query(
    `DELETE FROM likes WHERE post_id = $1 AND user_id = $2`,
    [postId, userId]
  );
  return rowCount > 0;
}

export async function countLikes(postId: number) {
  const { rows } = await pool.query(
    `SELECT COUNT(*)::int AS count FROM likes WHERE post_id = $1`,
    [postId]
  );
  return rows[0].count as number;
}
