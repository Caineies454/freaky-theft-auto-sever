// POST /api/register  { username, password }
import bcrypt from 'bcryptjs';
import { cors, json, readBody, handleError, getSupabase, signToken } from './_lib.js';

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
    const sb = getSupabase();

    // Kiểm tra trùng (không phân biệt hoa thường)
    const { data: exists, error: e1 } = await sb
      .from('fta_accounts')
      .select('id')
      .eq('username_lc', lc)
      .limit(1);
    if (e1) throw e1;
    if (exists && exists.length > 0) return json(res, 409, { error: 'Tên tài khoản đã tồn tại.' });

    const { data: ins, error: e2 } = await sb
      .from('fta_accounts')
      .insert({ username: name, username_lc: lc, password_hash: hash, last_login: new Date().toISOString(), last_seen: new Date().toISOString() })
      .select('id, username')
      .single();
    if (e2) throw e2;
    const acct = ins;

    // Tạo bản ghi save rỗng (nếu chưa có)
    const { error: e3 } = await sb
      .from('fta_saves')
      .upsert({ account_id: acct.id, save_json: {}, updated_at: new Date().toISOString() }, { onConflict: 'account_id', ignoreDuplicates: true });
    if (e3) throw e3;

    return json(res, 200, {
      token: signToken(acct.id),
      user: { id: acct.id, username: acct.username }
    });
  } catch (err) {
    handleError(res, err);
  }
}
