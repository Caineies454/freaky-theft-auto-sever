// POST /api/login  { username, password }
import bcrypt from 'bcryptjs';
import { cors, json, readBody, handleError, getPool, signToken } from './_lib.js';

export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  try {
    const { username, password } = await readBody(req);
    const name = String(username || '').trim();
    const pass = String(password || '');
    if (!name || !pass) return json(res, 400, { error: 'Thiếu tên hoặc mật khẩu.' });

    const pool = getPool();
    const r = await pool.query(
      'select id, username, password_hash from fta_accounts where username_lc = $1',
      [name.toLowerCase()]
    );
    if (r.rowCount === 0) return json(res, 401, { error: 'Tài khoản hoặc mật khẩu không đúng.' });
    const acct = r.rows[0];
    const ok = await bcrypt.compare(pass, acct.password_hash);
    if (!ok) return json(res, 401, { error: 'Tài khoản hoặc mật khẩu không đúng.' });

    await pool.query('update fta_accounts set last_login = now(), last_seen = now() where id = $1', [acct.id]);

    return json(res, 200, {
      token: signToken(acct.id),
      user: { id: acct.id, username: acct.username }
    });
  } catch (err) {
    handleError(res, err);
  }
}
