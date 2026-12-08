/* ============================================================
   MamanBol — бэкенд API клиенті (api.js)
   window.MAMAN_API орнатылса ғана белсенді болады.
   ============================================================ */
(function (g) {
  "use strict";
  const base = () => (g.MAMAN_API || "").replace(/\/+$/, "");
  const enabled = () => !!base();
  const tok = () => localStorage.getItem("mamanbol_token") || "";

  async function call(path, opts) {
    opts = opts || {};
    const headers = Object.assign({ "Content-Type": "application/json" }, opts.headers || {});
    const t = tok(); if (t) headers["Authorization"] = "Bearer " + t;
    const res = await fetch(base() + path, Object.assign({}, opts, { headers }));
    let data = null; try { data = await res.json(); } catch (e) {}
    if (!res.ok) throw Object.assign(new Error((data && data.error) || ("http " + res.status)), { status: res.status, data });
    return data;
  }

  g.MamanApi = {
    enabled, base,
    setToken: t => localStorage.setItem("mamanbol_token", t || ""),
    clearToken: () => localStorage.removeItem("mamanbol_token"),
    register: (name, email, password) => call("/api/register", { method: "POST", body: JSON.stringify({ name, email, password }) }),
    login: (email, password) => call("/api/login", { method: "POST", body: JSON.stringify({ email, password }) }),
    me: () => call("/api/me"),
    results: () => call("/api/results"),
    saveResult: (code, scores) => call("/api/results", { method: "POST", body: JSON.stringify({ code, scores }) }),
    favorites: () => call("/api/favorites"),
    toggleFav: id => call("/api/favorites", { method: "POST", body: JSON.stringify({ profession_id: id }) }),
  };
})(window);
