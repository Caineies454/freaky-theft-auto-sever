// GET /api/profile → thông tin tài khoản + thống kê server
import { cors, json, handleError, getSupabase, requireAuth } from './_lib.js';

export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'GET') return json(res, 405, { error: 'Method not allowed' });
  try {
    const accountId = requireAuth(req);
    const sb = getSupabase();

    // Lấy account
    const { data: acctRows, error: e1 } = await sb
      .from('fta_accounts')
      .select('username, created_at, last_login')
      .eq('id', accountId)
      .limit(1);
    if (e1) throw e1;
    if (!acctRows || acctRows.length === 0) return json(res, 404, { error: 'Account not found' });
    const acct = acctRows[0];

    // Lấy save stats (có thể không có → mặc định 0)
    const { data: saveRows, error: e2 } = await sb
      .from('fta_saves')
      .select('gold, gems, max_wave, total_kills, updated_at')
      .eq('account_id', accountId)
      .limit(1);
    if (e2) throw e2;
    const row = (saveRows && saveRows[0]) || {};

    return json(res, 200, {
      username: acct.username,
      createdAt: acct.created_at,
      lastLogin: acct.last_login,
      stats: {
        gold: Number(row.gold || 0),
        gems: Number(row.gems || 0),
        maxWave: Number(row.max_wave || 0),
        totalKills: Number(row.total_kills || 0)
      },
      saveUpdatedAt: row.updated_at || null
    });
  } catch (err) {
    handleError(res, err);
  }
}
