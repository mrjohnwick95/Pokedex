import { Pool } from 'pg';
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function saveSearchHandler(req, res) {
  const body = await getJson(req);
  const { userId, query } = body;
  if (!userId || !query) return jsonResponse(res, 400, { error: 'userId y query requeridos' });
  await pool.query('INSERT INTO searches(user_id, query) VALUES($1,$2)', [userId, query]);
  jsonResponse(res, 201, { ok: true });
}

export async function getUserSearchesHandler(req, res, userId) {
  const r = await pool.query('SELECT id, query, created_at FROM searches WHERE user_id=$1 ORDER BY created_at DESC', [userId]);
  jsonResponse(res, 200, r.rows);
}