# Freaky Theft Auto I — Backend (Vercel + Supabase client)

API serverless để lưu tài khoản + tiến trình game trên cloud.
Backend giao tiếp Supabase qua **`@supabase/supabase-js`** (REST/PostgREST) — **không** còn kết nối PostgreSQL trực tiếp, **không** cần `DATABASE_URL`.

Frontend gọi các endpoint `/api/*` (cùng domain Vercel).

---

## 1. Tạo Supabase project
1. Vào https://supabase.com → **New project**.
2. Vào **SQL Editor** → dán nội dung `schema.sql` → **Run**.
3. Vào **Project Settings → API** → copy:
   - **Project URL** → dùng cho `SUPABASE_URL`
   - **service_role key** (mục *Project API keys*, bấm *Reveal*) → dùng cho `SUPABASE_SERVICE_ROLE_KEY`
   - `anon` / `publishable` key → chỉ dùng phía client nếu cần (backend không cần).

> ⚠️ **service_role key có toàn quyền, bỏ qua RLS.** Chỉ đặt trong Environment Variables của Vercel (server). **Không** đưa vào `index.html`, `account.js`, hay bất kỳ file frontend nào.

---

## 2. Deploy lên Vercel
1. Đẩy **toàn bộ thư mục này** (`server/`) lên GitHub.
2. Vercel → **Add New → Project** → chọn repo.
   - **Framework Preset**: Other
   - **Root Directory**: (repo root, nơi có `api/`)
   - Build Command: (để trống)
   - Output Directory: (để trống)
3. **Environment Variables** (Settings → Environment Variables):

   | Key | Giá trị | Bắt buộc | Ghi chú |
   |---|---|---|---|
   | `SUPABASE_URL` | `https://<project-ref>.supabase.co` | ✅ | URL project Supabase |
   | `SUPABASE_SERVICE_ROLE_KEY` | `service_role` key | ✅ | Chỉ server — bí mật |
   | `JWT_SECRET` | chuỗi ngẫu nhiên dài (vd `openssl rand -hex 32`) | ✅ | Ký token đăng nhập |
   | `SUPABASE_PUBLISHABLE_KEY` | `anon` (publishable) key | ❌ | Chỉ dùng nếu sau này thêm supabase-js ở client |

4. Deploy. API có sẵn tại `https://<your-app>.vercel.app/api/...`

> Không cần `DATABASE_URL` / pooler / mật khẩu Postgres nữa.

---

## 3. Nối frontend vào API

**A. Cùng domain (khuyến nghị):** đặt các file game (`index.html`, `scripts.js`, `style.css`, `account.js`) vào **cùng project Vercel** (thư mục gốc có cả `api/`). Frontend tự gọi `/api/...` — không cần cấu hình gì.

**B. Khác domain:** trong `index.html`, thêm **trước** `<script src="account.js">`:
```html
<script>window.FTA_API_BASE = 'https://<your-api>.vercel.app';</script>
```
CORS đã mở (`Access-Control-Allow-Origin` echo origin). Muốn siết: sửa hàm `cors()` trong `api/_lib.js` cho whitelist domain.

---

## 4. Kiểm tra API
| Method | Route | Body | Response |
|---|---|---|---|
| POST | `/api/register` | `{username, password}` | `{token, user}` |
| POST | `/api/login` | `{username, password}` | `{token, user}` |
| GET | `/api/save` | — (Bearer) | `{save, updatedAt}` |
| PUT | `/api/save` | `{save}` (Bearer) | `{ok:true, updatedAt}` |
| GET | `/api/profile` | — (Bearer) | `{username, createdAt, lastLogin, stats, saveUpdatedAt}` |

Status code: `200` ok, `400` dữ liệu sai, `401` token sai/thiếu, `405` method sai, `409` trùng username, `413` save quá lớn, `500` lỗi server.
Lỗi luôn trả `{error: "..."}` — đúng format `account.js` đang đọc.

---

## Ghi chú bảo mật & serverless
- Mật khẩu hash **bcrypt** (cost 10) — không lưu plaintext.
- Token **JWT HS256**, hạn 90 ngày, ký bằng `JWT_SECRET`.
- Supabase client **được cache theo instance** function (không tạo mới mỗi request).
- Client trình duyệt **không** gọi Supabase trực tiếp; RLS bật → anon key không đọc/ghi được bảng.
- Save giới hạn 900KB/lần + debounce client 2.5s.
- Đổi `JWT_SECRET` sẽ vô hiệu toàn bộ token cũ (buộc đăng nhập lại).

---

## Cấu trúc
```
server/
├─ api/
│  ├─ _lib.js      # Supabase client (cached), JWT, CORS, dbError, helpers
│  ├─ register.js  # mật khẩu bcrypt + insert account + tạo save rỗng
│  ├─ login.js
│  ├─ save.js      # GET/PUT upsert save_json + stats
│  └─ profile.js
├─ schema.sql
├─ package.json    # @supabase/supabase-js, bcryptjs, jsonwebtoken
└─ vercel.json
```

---

## Danh sách file đã sửa (migration sang Supabase client)
| File | Thay đổi |
|---|---|
| `api/_lib.js` | Bỏ `pg` Pool + `getPool` → `createClient` Supabase (cached); thêm `dbError()` map mã lỗi PostgREST |
| `api/register.js` | `pool.query` → `sb.from('fta_accounts')` / `fta_saves` |
| `api/login.js` | `pool.query` → `sb.from('fta_accounts').select/update` |
| `api/save.js` | query JOIN/upsert → `sb.from('fta_saves').upsert(..., {onConflict:'account_id'})`, tách truy vấn profile |
| `api/profile.js` | LEFT JOIN → 2 query `fta_accounts` + `fta_saves` |
| `package.json` | Bỏ `pg`; thêm `@supabase/supabase-js@^2.45.4` |
| `schema.sql` | Comment cập nhật (RLS chặn anon, server dùng service role) |
| `vercel.json` | giữ nguyên |
