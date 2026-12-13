// POST /api/login  { username, password }
import bcrypt from 'bcryptjs';
import { cors, json, readBody, handleError, getSupabase, signToken } from './_lib.js';

export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  try {
    const { username, password } = await readBody(req);
    const name = String(username || '').trim();
    const pass = String(password || '');
    if (!name || !pass) return json(res, 400, { error: 'Thiếu tên hoặc mật khẩu.' });

    const sb = getSupabase();
    const { data: rows, error } = await sb
      .from('fta_accounts')
      .select('id, username, password_hash')
      .eq('username_lc', name.toLowerCase())
      .limit(1);
    if (error) throw error;
    if (!rows || rows.length === 0) return json(res, 401, { error: 'Tài khoản hoặc mật khẩu không đúng.' });
    const acct = rows[0];
    const ok = await bcrypt.compare(pass, acct.password_hash);
    if (!ok) return json(res, 401, { error: 'Tài khoản hoặc mật khẩu không đúng.' });

    const now = new Date().toISOString();
    const { error: e2 } = await sb
      .from('fta_accounts')
      .update({ last_login: now, last_seen: now })
      .eq('id', acct.id);
    if (e2) throw e2;

    return json(res, 200, {
      token: signToken(acct.id),
      user: { id: acct.id, username: acct.username }
    });
  } catch (err) {
    handleError(res, err);
  }
}
