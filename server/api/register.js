// POST /api/register  { username, password }
import bcrypt from 'bcryptjs';
import { cors, json, readBody, handleError, getPool, signToken } from './_lib.js';

export default async function handler(req, res) {
  if (cors(req, res)) return;
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  try {
    const { username, password } = await readBody(req);
    const name = String(username || '').trim();
    const pass = String(password || '');
    if (!/^[A-Za-z0-9_]{3,20}$/.test(name)) {
      return json(res, 400, { error: 'Tên tài khoản: 3-20 ký tự, chỉ chữ/số/gạch dưới.' });
    }
    if (pass.length < 6 || pass.length > 72) {
      return json(res, 400, { error: 'Mật khẩu phải từ 6 đến 72 ký tự.' });
    }
    const lc = name.toLowerCase();
    const hash = await bcrypt.hash(pass, 10);
    const pool = getPool();
    // Kiểm tra trùng (không phân biệt hoa thường)
    const exists = await pool.query('select 1 from fta_accounts where username_lc = $1', [lc]);
    if (exists.rowCount > 0) return json(res, 409, { error: 'Tên tài khoản đã tồn tại.' });

    const ins = await pool.query(
      `insert into fta_accounts (username, username_lc, password_hash, last_login, last_seen)
       values ($1, $2, $3, now(), now())
       returning id, username`,
      [name, lc, hash]
    );
    const acct = ins.rows[0];
    await pool.query(
      `insert into fta_saves (account_id, save_json, updated_at)
       values ($1, '{}'::jsonb, now())
       on conflict (account_id) do nothing`,
      [acct.id]
    );
    return json(res, 200, {
      token: signToken(acct.id),
      user: { id: acct.id, username: acct.username }
    });
  } catch (err) {
    handleError(res, err);
  }
}
