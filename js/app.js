/* ============================================================
   MamanBol — қолданба логикасы (app.js)  ·  көптілді (kk/ru/en)
   Алгоритм: RIASEC (Holland) + салмақталған тегтер.
   ============================================================ */
(function () {
"use strict";

const LS = {
  get(k, def) { try { return JSON.parse(localStorage.getItem("mamanbol_" + k)) ?? def; } catch { return def; } },
  set(k, v) { localStorage.setItem("mamanbol_" + k, JSON.stringify(v)); },
};
const $ = (sel, root = document) => root.querySelector(sel);
let LANG = (window.I18n ? I18n.getLang() : "kk");
const t = (k, f) => (window.I18n ? I18n.t(k) : (f || k));
/* көптілді мәнді ағымдағы тілге келтіру */
const L = v => (v && typeof v === "object" && !Array.isArray(v)) ? (v[LANG] || v.kk || "") : (v == null ? "" : v);
const LA = v => Array.isArray(v) ? v : (v && (v[LANG] || v.kk)) || [];

const CAT = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
const PROF = Object.fromEntries(PROFESSIONS.map(p => [p.id, p]));
const DEMAND_CLS = { high: "d-high", mid: "d-mid", low: "d-low" };
const demandLbl = d => t("demand." + d);
const untLbl = keys => (keys || []).map(k => t("subj." + k)).filter(x => x !== "—").join(", ") || "—";

/* ---------- Тема (app overlay) ---------- */
const APP = () => $("#appRoot");
function initTheme() {
  const saved = LS.get("theme", null);
  const dark = saved ? saved === "dark" : true; // премиум әдемілік үшін әдепкі — қараңғы
  APP() && APP().classList.toggle("dark", dark);
  updateThemeBtn();
}
function toggleTheme() {
  if (!APP()) return;
  APP().classList.toggle("dark");
  LS.set("theme", APP().classList.contains("dark") ? "dark" : "light");
  updateThemeBtn();
}
function updateThemeBtn() { const b = $("#themeBtn"); if (b) b.textContent = (APP() && APP().classList.contains("dark")) ? "☀️" : "🌙"; }

/* ---------- toast ---------- */
let toastT;
function toast(m) { const el = $("#toast"); if (!el) return; el.textContent = m; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("show"), 2200); }

/* ---------- Таңдаулылар + жетістіктер ---------- */
function getFavs() { return LS.get("favorites", []); }
function isFav(id) { return getFavs().includes(id); }
function toggleFav(id) {
  let f = getFavs();
  if (f.includes(id)) { f = f.filter(x => x !== id); toast(t("app.fav.removed")); }
  else { f.push(id); toast(t("app.fav.added")); unlock("firstFav"); }
  LS.set("favorites", f);
  if (window.MamanApi && MamanApi.enabled() && MamanAuth.current())
    MamanApi.toggleFav(id).then(r => LS.set("favorites", r.favorites || f)).catch(() => {});
}
function unlock(badgeId) {
  const u = LS.get("badges", {});
  if (!u[badgeId]) {
    u[badgeId] = true; LS.set("badges", u);
    const b = BADGES.find(x => x.id === badgeId);
    if (b) setTimeout(() => toast(t("app.ach") + L(b.name)), 400);
  }
}

/* ============================================================
   АЛГОРИТМ
   ============================================================ */
function computeScores(answers) {
  const s = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  answers.forEach((optIdx, qi) => {
    if (optIdx == null) return;
    const w = QUESTIONS[qi].options[optIdx].w;
    for (const k in w) s[k] += w[k];
  });
  return s;
}
function matchScore(scores, riasec) { let m = 0; for (const k in riasec) m += (scores[k] || 0) * riasec[k]; return m; }
function rankProfessions(scores) {
  const raw = PROFESSIONS.map(p => ({ p, m: matchScore(scores, p.riasec) }));
  const max = Math.max(...raw.map(r => r.m), 1);
  raw.forEach(r => r.pct = Math.round((r.m / max) * 100));
  raw.sort((a, b) => b.m - a.m);
  return raw;
}
function rankCategories(ranked) {
  const byCat = {};
  ranked.forEach(r => { (byCat[r.p.category] ||= []).push(r.pct); });
  return CATEGORIES.map(c => {
    const arr = byCat[c.id] || [0];
    return { c, pct: Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) };
  }).sort((a, b) => b.pct - a.pct);
}
function whyText(scores, riasec) {
  const parts = Object.keys(riasec).map(k => ({ k, v: (scores[k] || 0) * riasec[k] }))
    .sort((a, b) => b.v - a.v).slice(0, 2).filter(x => x.v > 0);
  if (!parts.length) return "";
  const joiner = { kk: " және ", ru: " и ", en: " and " }[LANG] || " / ";
  const prefix = { kk: "Себебі саған ", ru: "Потому что тебе близки ", en: "Because you're drawn to " }[LANG];
  const suffix = { kk: " жақын.", ru: ".", en: "." }[LANG];
  return prefix + parts.map(x => L(RIASEC_TRAITS[x.k])).join(joiner) + suffix;
}
function personalCode(scores) { return Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]).join(""); }

/* ============================================================
   ТЕСТ
   ============================================================ */
let quiz = { i: 0, answers: [] };
function startQuiz() {
  quiz = { i: 0, answers: LS.get("answers", new Array(QUESTIONS.length).fill(null)) };
  go("quiz"); renderQuiz();
}
function renderQuiz() {
  const q = QUESTIONS[quiz.i];
  const pct = Math.round((quiz.i) / QUESTIONS.length * 100);
  const picked = quiz.answers[quiz.i];
  $("#quiz").innerHTML = `
    <div class="quiz-wrap">
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${QUESTIONS.length}" aria-valuenow="${quiz.i + 1}"><div style="width:${pct}%"></div></div>
      <div class="q-counter">${quiz.i + 1} / ${QUESTIONS.length} ${t("app.q.counter")}</div>
      <div class="q-card">
        <div class="q-text">${L(q.text)}</div>
        ${q.options.map((o, i) => `<button class="opt ${picked === i ? "picked" : ""}" data-i="${i}">${L(o.text)}</button>`).join("")}
      </div>
      <div class="quiz-nav">
        <button class="btn secondary" id="qBack" ${quiz.i === 0 ? "disabled style=visibility:hidden" : ""}>${t("app.q.back")}</button>
        <button class="btn" id="qNext" ${picked == null ? "disabled" : ""}>${quiz.i === QUESTIONS.length - 1 ? t("app.q.see") : t("app.q.next")}</button>
      </div>
    </div>`;
  $("#quiz").querySelectorAll(".opt").forEach(b => b.onclick = () => { quiz.answers[quiz.i] = +b.dataset.i; LS.set("answers", quiz.answers); renderQuiz(); });
  const back = $("#qBack"); if (back) back.onclick = () => { quiz.i--; renderQuiz(); };
  $("#qNext").onclick = () => { if (quiz.i < QUESTIONS.length - 1) { quiz.i++; renderQuiz(); } else finishQuiz(); };
}
function finishQuiz() {
  const scores = computeScores(quiz.answers);
  const prev = LS.get("results", []);
  const entry = { date: new Date().toISOString().slice(0, 10), scores, code: personalCode(scores) };
  LS.set("results", [entry, ...prev].slice(0, 2));
  unlock("firstTest");
  if (window.MamanApi && MamanApi.enabled() && MamanAuth.current())
    MamanApi.saveResult(entry.code, entry.scores).catch(() => {});
  go("result"); renderResult();
}

/* ============================================================
   НӘТИЖЕ
   ============================================================ */
function renderResult() {
  const results = LS.get("results", []);
  if (!results.length) { $("#result").innerHTML = emptyBlock(t("app.res.none"), t("app.quiz"), "startQuiz"); bindCards($("#result")); return; }
  const { scores, code } = results[0];
  const ranked = rankProfessions(scores);
  const cats = rankCategories(ranked);
  const top3 = ranked.slice(0, 3);
  const prev = results[1];
  $("#result").innerHTML = `
    <div class="result-head">
      <p class="muted">${t("app.res.code")}</p>
      <div class="code-chip">${code.split("").join(" ")}</div>
      <p>${code.split("").map(l => L(RIASEC_NAMES[l])).join(" · ")}</p>
    </div>
    <h2>${t("app.res.match")}</h2>
    <div class="bars">
      ${cats.map((x, i) => `
        <div class="bar-row ${i < 3 ? "top" : ""}">
          <div class="lbl">${x.c.icon} ${L(x.c.name)}</div>
          <div class="bar-track"><div class="bar-fill" style="width:${x.pct}%"></div></div>
          <div style="text-align:left;font-weight:700">${x.pct}%</div>
        </div>`).join("")}
    </div>
    <h2>${t("app.res.top")}</h2>
    <div class="grid">
      ${top3.map(r => `
        <div class="card">
          <span class="cat-tag">${CAT[r.p.category].icon} ${L(CAT[r.p.category].name)}</span>
          <h3 data-go="prof/${r.p.id}">${L(r.p.name)} <span style="color:var(--primary)">· ${r.pct}%</span></h3>
          <div class="desc">${L(r.p.desc).slice(0, 95)}…</div>
          <div class="why">${whyText(scores, r.p.riasec)}</div>
          <div class="card-foot">
            <button class="btn secondary" data-go="prof/${r.p.id}">${t("app.res.more")}</button>
            <button class="fav-btn ${isFav(r.p.id) ? "on" : ""}" data-fav="${r.p.id}" aria-label="♥">♥</button>
          </div>
        </div>`).join("")}
    </div>
    ${prev ? `<div class="pod" style="background:var(--surface-2);color:var(--text)">
      <h3 style="color:var(--text)">${t("app.res.prev")} (${prev.date})</h3>
      <p style="color:var(--text-soft)">${prev.code} → ${code}</p></div>` : ""}
    <div class="toolbar" style="margin-top:26px">
      <button class="btn" data-go="catalog">${t("app.res.all")}</button>
      <button class="btn secondary" id="copyBtn">${t("app.res.copy")}</button>
      <button class="btn secondary" id="retake">${t("app.res.retake")}</button>
    </div>
    <p class="muted">${t("app.res.disc")}</p>`;
  bindCards($("#result"));
  $("#retake").onclick = startQuiz;
  $("#copyBtn").onclick = () => {
    const txt = `MamanBol — ${code}: ` + top3.map(r => `${L(r.p.name)} (${r.pct}%)`).join(", ");
    navigator.clipboard?.writeText(txt).then(() => toast(t("app.res.copied")), () => {});
  };
}

/* ============================================================
   КАТАЛОГ
   ============================================================ */
let catFilter = "all", catSearch = "";
function renderCatalog() {
  const q = catSearch.toLowerCase();
  const list = PROFESSIONS.filter(p =>
    (catFilter === "all" || p.category === catFilter) &&
    (L(p.name).toLowerCase().includes(q) || L(p.desc).toLowerCase().includes(q)));
  $("#catalog").innerHTML = `
    <h1>${t("app.cat.title")}</h1>
    <p>${t("app.cat.sub").replace("{n}", PROFESSIONS.length)}</p>
    <div class="toolbar"><div class="search"><input type="text" id="searchBox" placeholder="${t("app.cat.search")}" value="${catSearch}"></div></div>
    <div class="toolbar">
      <button class="btn ${catFilter === "all" ? "" : "secondary"}" data-filter="all">${t("app.cat.all")}</button>
      ${CATEGORIES.map(c => `<button class="btn ${catFilter === c.id ? "" : "secondary"}" data-filter="${c.id}">${c.icon} ${L(c.name).split(" ")[0]}</button>`).join("")}
    </div>
    ${list.length ? `<div class="grid">${list.map(profCard).join("")}</div>` : `<div class="empty">${t("app.cat.empty")}</div>`}`;
  const sb = $("#searchBox");
  sb.oninput = () => { catSearch = sb.value; const v = sb.value; renderCatalog(); const n = $("#searchBox"); n.focus(); n.value = v; n.setSelectionRange(v.length, v.length); };
  $("#catalog").querySelectorAll("[data-filter]").forEach(b => b.onclick = () => { catFilter = b.dataset.filter; renderCatalog(); });
  bindCards($("#catalog"));
}
function profCard(p) {
  return `<div class="card">
    <span class="cat-tag">${CAT[p.category].icon} ${L(CAT[p.category].name)}</span>
    <h3 data-go="prof/${p.id}">${L(p.name)}</h3>
    <div class="desc">${L(p.desc).slice(0, 90)}…</div>
    <div class="card-foot">
      <span class="badge-demand ${DEMAND_CLS[p.demand]}">${demandLbl(p.demand)}</span>
      <button class="fav-btn ${isFav(p.id) ? "on" : ""}" data-fav="${p.id}" aria-label="♥">♥</button>
    </div></div>`;
}

/* ============================================================
   МАМАНДЫҚ БЕТІ
   ============================================================ */
function renderProf(id) {
  const p = PROF[id]; if (!p) { go("catalog"); return; }
  $("#prof").innerHTML = `
    <button class="btn ghost" data-go="catalog">${t("app.prof.back")}</button>
    <div class="detail-top">
      <span class="cat-tag">${CAT[p.category].icon} ${L(CAT[p.category].name)}</span>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:10px">
        <h1 style="margin:0">${L(p.name)}</h1>
        <button class="fav-btn ${isFav(p.id) ? "on" : ""}" data-fav="${p.id}" style="width:44px;height:44px;font-size:1.3rem" aria-label="♥">♥</button>
      </div>
      <p style="margin-top:12px">${L(p.desc)}</p>
      <div class="stat-row">
        <div class="stat"><div class="k">${t("app.prof.salary")}</div><div class="v">${p.salary.junior} – ${p.salary.senior}</div></div>
        <div class="stat"><div class="k">${t("app.prof.demand")}</div><div class="v"><span class="badge-demand ${DEMAND_CLS[p.demand]}">${demandLbl(p.demand)}</span></div></div>
        <div class="stat"><div class="k">${t("app.prof.unt")}</div><div class="v">${untLbl(p.unt)}</div></div>
      </div>
    </div>
    <h2>${t("app.prof.skills")}</h2>
    <div class="chips">${LA(p.skills).map(s => `<span class="chip">${s}</span>`).join("")}</div>
    <h2>${t("app.prof.where")}</h2>
    <div class="chips">${p.universities.map(u => `<span class="chip" style="background:var(--surface-2);color:var(--text)">🎓 ${u}</span>`).join("")}</div>
    ${LA(p.roadmap).length ? `<h2>${t("app.prof.road")}</h2><ul class="timeline">${LA(p.roadmap).map(s => `<li>${s}</li>`).join("")}</ul>` : ""}
    ${(p.resources && p.resources.length) ? `<h2>${t("app.prof.res")}</h2>${p.resources.map(r => `<a class="res-link" href="${r.url}" target="_blank" rel="noopener"><span>🔗 ${L(r.title)}</span><span class="lang-tag">${r.lang}</span></a>`).join("")}` : ""}
    <div class="toolbar" style="margin-top:26px">
      <button class="btn" data-go="compare">${t("app.prof.cmp")}</button>
      <button class="btn secondary" data-go="catalog">${t("app.prof.toCat")}</button>
    </div>`;
  bindCards($("#prof")); window.scrollTo(0, 0);
}

/* ============================================================
   ТАҢДАУЛЫЛАР
   ============================================================ */
function renderFavs() {
  const favs = getFavs().map(id => PROF[id]).filter(Boolean);
  $("#favs").innerHTML = `<h1>${t("app.favs.title")}</h1>
    ${favs.length ? `<p>${t("app.favs.count").replace("{n}", favs.length)}</p><div class="grid">${favs.map(profCard).join("")}</div>`
      : emptyBlock(t("app.favs.empty"), t("app.favs.go"), "catalog")}`;
  bindCards($("#favs"));
}

/* ============================================================
   САЛЫСТЫРУ
   ============================================================ */
let cmpSel = [PROFESSIONS[0].id, PROFESSIONS[3].id];
function renderCompare() {
  const saved = LS.get("cmp", null); if (saved) cmpSel = saved;
  const sel = i => `<select data-cmp="${i}">${PROFESSIONS.map(p => `<option value="${p.id}" ${cmpSel[i] === p.id ? "selected" : ""}>${L(p.name)}</option>`).join("")}</select>`;
  const a = PROF[cmpSel[0]], b = PROF[cmpSel[1]];
  const rows = [
    [t("app.cmp.cat"), p => CAT[p.category].icon + " " + L(CAT[p.category].name)],
    [t("app.prof.salary"), p => p.salary.junior + " – " + p.salary.senior],
    [t("app.prof.demand"), p => `<span class="badge-demand ${DEMAND_CLS[p.demand]}">${demandLbl(p.demand)}</span>`],
    [t("app.prof.unt"), p => untLbl(p.unt)],
    [t("app.cmp.uni"), p => p.universities.join("<br>")],
    [t("app.cmp.skills"), p => LA(p.skills).slice(0, 3).join(", ")],
  ];
  $("#compare").innerHTML = `<h1>${t("app.cmp.title")}</h1><p>${t("app.cmp.sub")}</p>
    <div class="toolbar">${sel(0)}<span style="font-weight:700">↔</span>${sel(1)}</div>
    <table class="cmp-table">
      <tr><th>${t("app.cmp.param")}</th><th>${L(a.name)}</th><th>${L(b.name)}</th></tr>
      ${rows.map(([k, fn]) => `<tr><td>${k}</td><td>${fn(a)}</td><td>${fn(b)}</td></tr>`).join("")}
    </table>`;
  $("#compare").querySelectorAll("[data-cmp]").forEach(s => s.onchange = () => { cmpSel[+s.dataset.cmp] = s.value; LS.set("cmp", cmpSel); unlock("compare"); renderCompare(); });
}

/* ============================================================
   FAQ
   ============================================================ */
function renderFaq() {
  $("#faq").innerHTML = `<h1>${t("app.faq.title")}</h1>
    ${FAQ.map(f => `<details class="faq-item"><summary>${L(f.q)}</summary><p>${L(f.a)}</p></details>`).join("")}`;
}

/* ============================================================
   Көмекші + роутинг
   ============================================================ */
function emptyBlock(msg, btn, action) {
  return `<div class="empty"><p style="margin-bottom:16px">${msg}</p>
    <button class="btn" data-go="${action === "startQuiz" ? "quiz" : action}">${btn}</button></div>`;
}
function bindCards(root) {
  root.querySelectorAll("[data-go]").forEach(el => el.onclick = () => { const d = el.dataset.go; if (d === "quiz") startQuiz(); else go(d); });
  root.querySelectorAll("[data-fav]").forEach(b => b.onclick = e => { e.stopPropagation(); toggleFav(b.dataset.fav); b.classList.toggle("on", isFav(b.dataset.fav)); });
}

const VIEWS = ["quiz", "result", "catalog", "prof", "favs", "compare", "faq"];
let curView = "catalog", curArg = null;
function go(route) { const [n, a] = route.split("/"); showView(n, a); }
function showView(name, arg) {
  if (name === "home") name = "catalog";
  const view = VIEWS.includes(name) ? name : "catalog";
  curView = view; curArg = arg;
  VIEWS.forEach(v => { const el = $("#" + v); if (el) el.classList.toggle("active", v === view); });
  document.querySelectorAll("#appRoot .nav-links a[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === view));
  if (view === "quiz") { if (!quiz.answers.length) startQuiz(); else renderQuiz(); }
  else if (view === "result") renderResult();
  else if (view === "catalog") renderCatalog();
  else if (view === "prof") renderProf(arg);
  else if (view === "favs") renderFavs();
  else if (view === "compare") renderCompare();
  else if (view === "faq") renderFaq();
  const am = $(".app-main"); if (am && view !== "prof") am.scrollTop = 0;
}

/* ---------- App overlay open/close ---------- */
window.openApp = function (view) {
  const r = APP(); if (!r) return;
  if (!MamanAuth.current()) { if (window.__requireAuth) window.__requireAuth(); return; }
  r.classList.add("open"); r.setAttribute("aria-hidden", "false");
  document.body.classList.add("app-open");
  if (window.__lenis) window.__lenis.stop();
  renderUserChip();
  showView(view || "catalog");
  syncFromApi();
};

/* API режимінде деректерді серверден localStorage-қа тарту */
function syncFromApi() {
  if (!(window.MamanApi && MamanApi.enabled() && MamanAuth.current())) return;
  Promise.all([MamanApi.favorites().catch(() => null), MamanApi.results().catch(() => null)]).then(([f, r]) => {
    if (f && f.favorites) LS.set("favorites", f.favorites);
    if (r && r.results) LS.set("results", r.results.slice(0, 2));
    if (APP() && APP().classList.contains("open")) showView(curView, curArg);
  });
}
window.closeApp = function () {
  const r = APP(); if (!r) return;
  r.classList.remove("open"); r.setAttribute("aria-hidden", "true");
  document.body.classList.remove("app-open");
  if (window.__lenis) window.__lenis.start();
};

function renderUserChip() {
  const box = $("#navUser"); if (!box) return;
  const u = MamanAuth.current();
  if (!u) { box.innerHTML = ""; return; }
  box.innerHTML = `<span class="user-chip"><span class="dot"></span>${u.name.split(" ")[0]}</span> <button class="logout-btn" id="logoutBtn">${t("auth.logout")}</button>`;
  $("#logoutBtn").onclick = () => { MamanAuth.logout(); closeApp(); toast(t("auth.logout")); };
}

/* ---------- Іске қосу ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  const tb = $("#themeBtn"); if (tb) tb.onclick = toggleTheme;
  document.querySelectorAll("#appRoot [data-nav]").forEach(a => a.onclick = e => { e.preventDefault(); go(a.dataset.nav); });
  const home = $("#appHome"); if (home) home.onclick = () => closeApp();
  renderUserChip();
  MamanAuth.onChange(renderUserChip);
  if (window.I18n) {
    I18n.apply(document);
    I18n.buildSwitcher($("#langSwitch2"));
    I18n.onChange(l => { LANG = l; I18n.apply(document); renderUserChip(); if (APP() && APP().classList.contains("open")) showView(curView, curArg); });
  }
});
})();
