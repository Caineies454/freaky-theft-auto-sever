# Freaky Theft Auto I — Backend (Vercel + Supabase)

API serverless để lưu tài khoản + tiến trình game trên cloud.
Frontend gọi các endpoint `/api/*` (cùng domain Vercel).

## 1. Tạo Supabase project
1. Vào https://supabase.com → **New project**.
2. Sau khi tạo xong, vào **SQL Editor** → dán nội dung `schema.sql` → **Run**.
3. Vào **Project Settings → Database → Connection string → URI**.
   Copy chuỗi dạng:
   ```
   postgresql://postgres.xxxxx:PASSWORD@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres
   ```
   (Dùng **port 6543** — pooler, bắt buộc cho serverless.)

## 2. Deploy lên Vercel
1. Tạo repo mới, đẩy **toàn bộ thư mục này** (`server/`) lên GitHub.
2. Vercel → **Add New → Project** → chọn repo.
   - **Framework Preset**: Other
   - **Root Directory**: (repo root, nơi có `api/`)
   - Build Command: (để trống)
   - Output Directory: (để trống)
3. **Environment Variables** (Settings → Environment Variables):
   | Key | Value |
   |---|---|
   | `DATABASE_URL` | chuỗi Postgres ở bước 1 (port 6543) |
   | `JWT_SECRET` | chuỗi ngẫu nhiên dài (vd: `openssl rand -hex 32`) |
4. Deploy. API có sẵn tại `https://<your-app>.vercel.app/api/...`

## 3. Nối frontend vào API
Có 2 cách:

**A. Cùng domain (khuyến nghị):** đặt các file game (`index.html`, `scripts.js`, `style.css`, `account.js`) vào **cùng project Vercel** (thư mục gốc có cả `api/`). Frontend tự gọi `/api/...` — không cần cấu hình gì.

**B. Khác domain:** trong `index.html`, thêm trước `<script src="account.js">`:
```html
<script>window.FTA_API_BASE = 'https://<your-api>.vercel.app';</script>
```
Và thêm domain game vào `Access-Control-Allow-Origin` trong `api/_lib.js` (hàm `cors`) nếu muốn siết bảo mật.

## 4. Kiểm tra
- `POST /api/register` `{username, password}` → trả `{token, user}`
- `POST /api/login` `{username, password}` → trả `{token, user}`
- `GET /api/save` (Bearer token) → `{save, updatedAt}`
- `PUT /api/save` (Bearer token) `{save}` → `{ok:true}`
- `GET /api/profile` (Bearer token) → thông tin + thống kê

## Ghi chú bảo mật
- Mật khẩu hash bằng **bcrypt** (cost 10) — không lưu plaintext.
- Token **JWT HS256**, hạn 90 ngày, ký bằng `JWT_SECRET`.
- Mọi truy cập DB đi qua API (server), client **không** gọi Supabase trực tiếp; RLS bật nên anon key không đọc được bảng.
- Save giới hạn 900KB/lần, rate-limit tự nhiên nhờ Vercel + debounce client 2.5s.
- Đổi `JWT_SECRET` sẽ vô hiệu toàn bộ token cũ (buộc đăng nhập lại).

## Cấu trúc
```
server/
├─ api/
│  ├─ _lib.js      # pool, JWT, CORS, helpers
│  ├─ register.js
│  ├─ login.js
│  ├─ save.js
│  └─ profile.js
├─ schema.sql
├─ package.json
└─ vercel.json
```
