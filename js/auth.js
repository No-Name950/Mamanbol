/* ============================================================
   MamanBol — авторизация (auth.js)
   ЕСКЕРТУ: бұл — клиенттік (front-end) демо-авторизация. Бэкенд жоқ,
   сондықтан деректер тек браузердің localStorage-ында сақталады және
   нағыз серверлік қорғаныс орнын баспайды. Құпиясөз ашық сақталмайды —
   SHA-256 + "тұз" (salt) арқылы хештеледі.
   ============================================================ */
(function (global) {
  "use strict";
  const UKEY = "mamanbol_users";
  const SKEY = "mamanbol_session";
  const listeners = [];

  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  function randSalt() {
    const a = new Uint8Array(16);
    (global.crypto || {}).getRandomValues ? global.crypto.getRandomValues(a) : a.forEach((_, i) => a[i] = Math.random() * 256 | 0);
    return Array.from(a).map(b => b.toString(16).padStart(2, "0")).join("");
  }

  async function hash(pw, salt) {
    const data = new TextEncoder().encode(salt + ":" + pw);
    if (global.crypto && global.crypto.subtle) {
      const buf = await global.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    }
    // fallback (secure context жоқ болса) — әлсіз, бірақ ашық мәтін емес
    let h = 0x811c9dc5;
    for (const b of data) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
    return "fnv" + h.toString(16);
  }

  const T = (k, f) => (global.I18n ? global.I18n.t(k) : f);
  const apiOn = () => !!(global.MamanApi && global.MamanApi.enabled());
  const AUKEY = "mamanbol_api_user";
  function apiErr(ex) {
    const code = ex && ex.data && ex.data.error;
    const map = { name: "auth.err.name", email: "auth.err.email", password: "auth.err.pw", exists: "auth.err.exists", invalid: "auth.err.wrongpw" };
    if (code && map[code]) return new Error(T(map[code], ex.message));
    return new Error(T("auth.err.generic", "Қате: серверге қосыла алмадым."));
  }
  function users() { return read(UKEY, {}); }
  function notify() { listeners.forEach(fn => { try { fn(current()); } catch {} }); }

  function current() {
    if (apiOn()) { try { return JSON.parse(localStorage.getItem(AUKEY)) || null; } catch { return null; } }
    const email = read(SKEY, null);
    if (!email) return null;
    const u = users()[email];
    return u ? { email, name: u.name } : null;
  }

  async function register(name, email, password) {
    if (apiOn()) {
      try {
        const r = await global.MamanApi.register((name || "").trim(), (email || "").trim().toLowerCase(), password || "");
        global.MamanApi.setToken(r.token); localStorage.setItem(AUKEY, JSON.stringify(r.user)); notify(); return current();
      } catch (ex) { throw apiErr(ex); }
    }
    name = (name || "").trim(); email = (email || "").trim().toLowerCase();
    if (name.length < 2) throw new Error(T("auth.err.name", "Атыңызды енгізіңіз (кемінде 2 таңба)."));
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error(T("auth.err.email", "Жарамды email енгізіңіз."));
    if ((password || "").length < 6) throw new Error(T("auth.err.pw", "Құпиясөз кемінде 6 таңба болуы тиіс."));
    const all = users();
    if (all[email]) throw new Error(T("auth.err.exists", "Бұл email бұрыннан тіркелген. Кіруді таңдаңыз."));
    const salt = randSalt();
    all[email] = { name, salt, hash: await hash(password, salt), created: Date.now() };
    write(UKEY, all);
    write(SKEY, email);
    notify();
    return current();
  }

  async function login(email, password) {
    if (apiOn()) {
      try {
        const r = await global.MamanApi.login((email || "").trim().toLowerCase(), password || "");
        global.MamanApi.setToken(r.token); localStorage.setItem(AUKEY, JSON.stringify(r.user)); notify(); return current();
      } catch (ex) { throw apiErr(ex); }
    }
    email = (email || "").trim().toLowerCase();
    const u = users()[email];
    if (!u) throw new Error(T("auth.err.nouser", "Мұндай қолданушы табылмады. Алдымен тіркеліңіз."));
    if (await hash(password, u.salt) !== u.hash) throw new Error(T("auth.err.wrongpw", "Құпиясөз қате."));
    write(SKEY, email);
    notify();
    return current();
  }

  function logout() {
    if (apiOn()) { global.MamanApi.clearToken(); localStorage.removeItem(AUKEY); }
    localStorage.removeItem(SKEY); notify();
  }
  function onChange(fn) { listeners.push(fn); return () => { const i = listeners.indexOf(fn); if (i >= 0) listeners.splice(i, 1); }; }

  // басқа қойындыда кіру/шығу болса — жаңарту
  global.addEventListener("storage", e => { if (e.key === SKEY || e.key === UKEY) notify(); });

  global.MamanAuth = { register, login, logout, current, onChange };
})(window);
