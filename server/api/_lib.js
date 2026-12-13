// =========================================================================
// Shared helpers cho mọi API route (Vercel Serverless)
// =========================================================================
import pg from 'pg';
import jwt from 'jsonwebtoken';

const { Pool } = pg;

// Supabase Connection String (Project Settings → Database → Connection string → URI)
// Dùng pooler port 6543 cho serverless.
const DATABASE_URL = process.env.DATABASE_URL;
const JWT_SECRET = process.env.JWT_SECRET || 'change-me-in-vercel-env';

let pool = null;
export function getPool() {
  if (!pool) {
    if (!DATABASE_URL) throw new Error('DATABASE_URL not configured');
    pool = new Pool({
      connectionString: DATABASE_URL,
      ssl: DATABASE_URL.includes('supabase') ? { rejectUnauthorized: false } : false,
      max: 3
    });
  }
  return pool;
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
  console.error('[FTA API]', err.message);
  const code = err.status || 500;
  json(res, code, { error: err.message || 'Server error' });
}
