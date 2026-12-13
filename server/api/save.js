// GET /api/save   → tải save của tài khoản
// PUT /api/save   { save: {...} }  → lưu save (upsert)
import { cors, json, readBody, handleError, getPool, requireAuth } from './_lib.js';

function extractStats(s) {
  const st = (s && s.stats) || {};
  return {
    gold: Number(s && s.gold) || 0,
    gems: Number(s && s.gems) || 0,
    maxWave: Number(st.maxWave) || 0,
    totalKills: Number(st.totalKills) || 0
  };
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  try {
    const accountId = requireAuth(req);
    const pool = getPool();

    if (req.method === 'GET') {
      const r = await pool.query(
        'select save_json, updated_at from fta_saves where account_id = $1',
        [accountId]
      );
      if (r.rowCount === 0) {
        await pool.query(
          `insert into fta_saves (account_id, save_json) values ($1, '{}'::jsonb)
           on conflict (account_id) do nothing`,
          [accountId]
        );
        return json(res, 200, { save: null, updatedAt: null });
      }
      const row = r.rows[0];
      const save = row.save_json || {};
      return json(res, 200, {
        save: Object.keys(save).length ? save : null,
        updatedAt: row.updated_at
      });
    }

    if (req.method === 'PUT' || req.method === 'POST') {
      const body = await readBody(req);
      const save = body && body.save;
      if (!save || typeof save !== 'object') return json(res, 400, { error: 'Thiếu trường save.' });
      const jsonStr = JSON.stringify(save);
      if (jsonStr.length > 900 * 1024) return json(res, 413, { error: 'Save quá lớn (>900KB).' });

      const st = extractStats(save);
      await pool.query(
        `insert into fta_saves (account_id, save_json, gold, gems, max_wave, total_kills, updated_at)
         values ($1, $2::jsonb, $3, $4, $5, $6, now())
         on conflict (account_id) do update set
           save_json = excluded.save_json,
           gold = excluded.gold,
           gems = excluded.gems,
           max_wave = excluded.max_wave,
           total_kills = excluded.total_kills,
           updated_at = now()`,
        [accountId, jsonStr, st.gold, st.gems, st.maxWave, st.totalKills]
      );
      await pool.query('update fta_accounts set last_seen = now() where id = $1', [accountId]);
      return json(res, 200, { ok: true, updatedAt: new Date().toISOString() });
    }

    return json(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    handleError(res, err);
  }
}
