-- =========================================================================
-- Freaky Theft Auto I — Supabase schema
-- Chạy file này trong Supabase Dashboard → SQL Editor
-- =========================================================================

-- Tăng id nếu bảng đã tồn tại từ phiên bản trước (bigserial đã tự tăng)
create table if not exists public.fta_accounts (
  id          bigserial primary key,
  username    text not null unique,
  username_lc text not null unique,             -- lowercase, dùng để so trùng không phân biệt hoa/thường
  password_hash text not null,
  created_at  timestamptz not null default now(),
  last_login  timestamptz,
  last_seen   timestamptz
);

create table if not exists public.fta_saves (
  account_id  bigint primary key references public.fta_accounts(id) on delete cascade,
  save_json   jsonb not null default '{}'::jsonb,
  gold        bigint not null default 0,
  gems        bigint not null default 0,
  max_wave    int    not null default 0,
  total_kills bigint not null default 0,
  updated_at  timestamptz not null default now()
);

create index if not exists idx_fta_saves_updated on public.fta_saves (updated_at desc);

-- RLS bật: chặn truy cập từ anon key (client trình duyệt).
-- API Vercel dùng SUPABASE_SERVICE_ROLE_KEY → bypass RLS, nên KHÔNG cần policy nào.
-- Tuyệt đối không dùng service role key ở phía client.
alter table public.fta_accounts enable row level security;
alter table public.fta_saves enable row level security;
