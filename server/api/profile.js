// GET /api/profile → thông tin tài khoản + thống kê server
import { cors, json, handleError, getPool, requireAuth } from './_lib.js';

export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'GET') return json(res, 405, { error: 'Method not allowed' });
  try {
    const accountId = requireAuth(req);
    const pool = getPool();
    const r = await pool.query(
      `select a.username, a.created_at, a.last_login,
              s.gold, s.gems, s.max_wave, s.total_kills, s.updated_at
       from fta_accounts a
       left join fta_saves s on s.account_id = a.id
       where a.id = $1`,
      [accountId]
    );
    if (r.rowCount === 0) return json(res, 404, { error: 'Account not found' });
    const row = r.rows[0];
    return json(res, 200, {
      username: row.username,
      createdAt: row.created_at,
      lastLogin: row.last_login,
      stats: {
        gold: Number(row.gold || 0),
        gems: Number(row.gems || 0),
        maxWave: Number(row.max_wave || 0),
        totalKills: Number(row.total_kills || 0)
      },
      saveUpdatedAt: row.updated_at
    });
  } catch (err) {
    handleError(res, err);
  }
}
