/* =========================================================================
   Freaky Theft Auto I — ACCOUNT / CLOUD SYNC CLIENT
   Hoạt động với Vercel serverless API (/api/*) + Supabase (Postgres + Auth).
   Nếu chưa cấu hình server, tự động fallback về chế độ offline (localStorage).
   ========================================================================= */
(function () {
  'use strict';

  // ====== CẤU HÌNH (điền sau khi deploy Vercel) ======
  // Để trống => chạy offline. Khi deploy, đặt window.FTA_API_BASE = '' (same-origin /api).
  const API_BASE = (typeof window !== 'undefined' && window.FTA_API_BASE) || '';
  const TOKEN_KEY = 'fta_auth_token';
  const USER_KEY = 'fta_auth_user';
  // Phát hiện môi trường không hỗ trợ API (mở file:// trực tiếp)
  const CAN_API = typeof location !== 'undefined' && /^https?:$/.test(location.protocol);

  const Account = {
    token: null,
    user: null,
    online: false,
    lastSyncAt: 0,
    syncing: false,

    init() {
      try {
        this.token = localStorage.getItem(TOKEN_KEY) || null;
        const u = localStorage.getItem(USER_KEY);
        this.user = u ? JSON.parse(u) : null;
      } catch (_) { this.token = null; this.user = null; }
      return this;
    },

    isLoggedIn() { return !!this.token && !!this.user; },
    getUsername() { return this.user ? this.user.username : ''; },

    _headers(extra) {
      const h = Object.assign({ 'Content-Type': 'application/json' }, extra || {});
      if (this.token) h['Authorization'] = 'Bearer ' + this.token;
      return h;
    },

    async _req(path, opts = {}) {
      if (!CAN_API) {
        const err = new Error('Cần chạy qua http(s) — mở file trực tiếp không dùng được tài khoản cloud. Hãy deploy Vercel hoặc dùng vercel dev.');
        err.status = 0;
        throw err;
      }
      const res = await fetch(API_BASE + path, Object.assign({}, opts, {
        headers: this._headers(opts.headers)
      }));
      let data = null;
      try { data = await res.json(); } catch (_) {}
      if (!res.ok) {
        const msg = (data && (data.error || data.message)) || ('HTTP ' + res.status);
        const err = new Error(msg);
        err.status = res.status;
        throw err;
      }
      return data;
    },

    async register(username, password) {
      const data = await this._req('/api/register', {
        method: 'POST',
        body: JSON.stringify({ username, password })
      });
      this._setSession(data.token, data.user);
      return data;
    },

    async login(username, password) {
      const data = await this._req('/api/login', {
        method: 'POST',
        body: JSON.stringify({ username, password })
      });
      this._setSession(data.token, data.user);
      return data;
    },

    logout() {
      this.token = null;
      this.user = null;
      this.online = false;
      try {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
      } catch (_) {}
    },

    _setSession(token, user) {
      this.token = token;
      this.user = user;
      this.online = true;
      try {
        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      } catch (_) {}
    },

    // Tải save từ server (trả về object save hoặc null)
    async pullSave() {
      if (!this.isLoggedIn()) return null;
      const data = await this._req('/api/save', { method: 'GET' });
      this.lastSyncAt = Date.now();
      return data && data.save ? data.save : null;
    },

    // Đẩy save lên server (debounced từ client)
    async pushSave(saveObj) {
      if (!this.isLoggedIn()) return false;
      if (this.syncing) return false;
      this.syncing = true;
      try {
        await this._req('/api/save', {
          method: 'PUT',
          body: JSON.stringify({ save: saveObj })
        });
        this.lastSyncAt = Date.now();
        return true;
      } catch (e) {
        console.warn('[FTA] Cloud save failed:', e.message);
        return false;
      } finally {
        this.syncing = false;
      }
    },

    // Lấy profile (stats server-side) — optional
    async profile() {
      if (!this.isLoggedIn()) return null;
      return this._req('/api/profile', { method: 'GET' });
    }
  };

  window.FTA_Account = Account.init();
})();
