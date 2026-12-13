// =========================================================================
// Shared helpers cho mọi API route (Vercel Serverless)
// Giao tiếp Supabase qua @supabase/supabase-js (REST + PostgREST), KHÔNG dùng
// kết nối Postgres trực tiếp. Service Role Key chỉ tồn tại ở server.
// =========================================================================
import { createClient } from '@supabase/supabase-js';
import jwt from 'jsonwebtoken';

const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const JWT_SECRET = process.env.JWT_SECRET || 'change-me-in-vercel-env';

// Cache client theo instance function serverless (KHÔNG tạo mỗi request).
let supabase = null;
export function getSupabase() {
  if (!supabase) {
    if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
      const e = new Error('Supabase not configured: thiếu SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY');
      e.status = 500;
      throw e;
    }
    // Service role bypass RLS — chỉ dùng server-side, tuyệt đối không trả về client.
    supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      global: { headers: { 'X-Client-Info': 'fta-serverless-api' } }
    });
  }
  return supabase;
}

/**
 * Chuyển lỗi PostgREST/Supabase về Error có status chuẩn.
 */
export function dbError(err, fallback = 'Database error') {
  if (!err) return new Error(fallback);
  if (err instanceof Error) {
    if (!err.status) err.status = 500;
    return err;
  }
  const msg = err.message || err.details || err.hint || fallback;
  const e = new Error(msg);
  if (err.code === '23505') e.status = 409;               // unique_violation
  else if (err.code === '23503') e.status = 400;          // foreign_key_violation
  else if (err.code === '23514') e.status = 400;          // check_violation
  else if (err.code === '42501' || err.code === 'PGRST301') e.status = 401; // permission/RLS
  else e.status = 500;
  return e;
}

export function signToken(accountId) {
  return jwt.sign({ sub: accountId }, JWT_SECRET, { expiresIn: '90d' });
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET); // throws nếu sai
}

export function requireAuth(req) {
  const h = req.headers.authorization || '';
  const m = /^Bearer\s+(.+)$/i.exec(h);
  if (!m) {
    const e = new Error('Missing token');
    e.status = 401;
    throw e;
  }
  try {
    const payload = verifyToken(m[1]);
    return Number(payload.sub);
  } catch (_) {
    const e = new Error('Invalid or expired token');
    e.status = 401;
    throw e;
  }
}

export function json(res, code, obj) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

export function cors(req, res) {
  const origin = req.headers.origin || '';
  // Cho phép mọi origin (đổi sang domain vercel của bạn nếu muốn siết)
  res.setHeader('Access-Control-Allow-Origin', origin || '*');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Max-Age', '86400');
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return true;
  }
  return false;
}

export async function readBody(req) {
  // Vercel đã parse body nếu content-type application/json
  if (req.body && typeof req.body === 'object') return req.body;
  return new Promise((resolve, reject) => {
    let data = '';
    let size = 0;
    req.on('data', chunk => {
      size += chunk.length;
      if (size > 2 * 1024 * 1024) { reject(new Error('Body too large')); req.destroy(); return; }
      data += chunk;
    });
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}); }
      catch (e) { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

export function handleError(res, err) {
  const e = dbError(err);
  console.error('[FTA API]', e.message);
  const code = e.status || 500;
  json(res, code, { error: e.message || 'Server error' });
}
