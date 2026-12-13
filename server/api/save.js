// GET /api/save   → tải save của tài khoản
// PUT /api/save   { save: {...} }  → lưu save (upsert)
import { cors, json, readBody, handleError, getSupabase, requireAuth } from './_lib.js';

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
    const sb = getSupabase();

    if (req.method === 'GET') {
      const { data: rows, error } = await sb
        .from('fta_saves')
        .select('save_json, updated_at')
        .eq('account_id', accountId)
        .limit(1);
      if (error) throw error;
      if (!rows || rows.length === 0) {
        // Tạo bản ghi rỗng
        const { error: e2 } = await sb
          .from('fta_saves')
          .upsert({ account_id: accountId, save_json: {}, updated_at: new Date().toISOString() }, { onConflict: 'account_id', ignoreDuplicates: true });
        if (e2) throw e2;
        return json(res, 200, { save: null, updatedAt: null });
      }
      const row = rows[0];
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
      const now = new Date().toISOString();
      const { error: e2 } = await sb
        .from('fta_saves')
        .upsert({
          account_id: accountId,
          save_json: save,
          gold: st.gold,
          gems: st.gems,
          max_wave: st.maxWave,
          total_kills: st.totalKills,
          updated_at: now
        }, { onConflict: 'account_id' });
      if (e2) throw e2;

      const { error: e3 } = await sb
        .from('fta_accounts')
        .update({ last_seen: now })
        .eq('id', accountId);
      if (e3) throw e3;

      return json(res, 200, { ok: true, updatedAt: now });
    }

    return json(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    handleError(res, err);
  }
}
