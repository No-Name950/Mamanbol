/* ============================================================
   MamanBol — кинематографиялық тәжірибе (cinematic.js)
   Three.js (3D фон) + GSAP/ScrollTrigger + Lenis (тегіс скролл)
   + мәтін reveal + көлденең скролл + авторизация.
   ============================================================ */
(function () {
  "use strict";
  const html = document.documentElement;
  html.classList.add("js");

  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => matchMedia("(max-width: 900px)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------------- toast ---------------- */
  let tT;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tT); tT = setTimeout(() => t.classList.remove("show"), 2400); }
  const T = (k, f) => (window.I18n ? I18n.t(k) : (f || k));

  /* ---------- бағыт карточкалары (деректен, локализацияланады) ---------- */
  const CAT_COLORS = { it: "#5c7cfa", med: "#20c997", business: "#ffa94d", art: "#f783ac", engineering: "#4dabf7", humanities: "#da77f2", education: "#63e6be" };
  function buildCats() {
    const track = $("#catsTrack");
    if (!track || typeof CATEGORIES === "undefined") return;
    track.querySelectorAll(".cat-card").forEach(e => e.remove());
    const lang = window.I18n ? I18n.getLang() : "kk";
    const Lx = v => (v && typeof v === "object") ? (v[lang] || v.kk) : v;
    CATEGORIES.forEach(c => {
      const profs = PROFESSIONS.filter(p => p.category === c.id).slice(0, 3).map(p => Lx(p.name)).join(" · ");
      const el = document.createElement("article");
      el.className = "glass cat-card";
      el.style.setProperty("--c", CAT_COLORS[c.id] || "#5c7cfa");
      el.innerHTML = `<div class="cat-ico">${c.icon}</div><h3>${Lx(c.name)}</h3><p>${profs}</p>`;
      track.appendChild(el);
    });
  }

  /* ====================================================
     AUTH (login gate)
     ==================================================== */
  function setupAuth() {
    const overlay = $("#authOverlay"), chip = $("#authChip"), form = $("#authForm"),
      err = $("#authErr"), title = $("#authTitle"), submit = $("#authSubmit");
    let mode = "login", menuOpen = false;

    function setMode(m) {
      mode = m; err.textContent = "";
      overlay.classList.toggle("mode-register", m === "register");
      $$(".auth-tab").forEach(t => t.classList.toggle("active", t.dataset.tab === m));
      title.textContent = m === "register" ? "Жаңа есептік жазба" : "Қайта оралуыңмен!";
      submit.textContent = m === "register" ? "Тіркелу" : "Кіру";
    }
    let trap;
    function open(m) {
      setMode(m || "login"); overlay.classList.add("open"); overlay.setAttribute("aria-hidden", "false"); document.body.classList.add("lock");
      setTimeout(() => form.querySelector('input[name="email"]').focus(), 300);
      trap = e => {
        if (e.key !== "Tab") return;
        const f = overlay.querySelectorAll("button:not([disabled]),input,[tabindex]:not([tabindex='-1'])");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      };
      document.addEventListener("keydown", trap);
    }
    function close() { overlay.classList.remove("open"); overlay.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); if (trap) document.removeEventListener("keydown", trap); }

    $("#authClose").onclick = close;
    overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && overlay.classList.contains("open")) close(); });
    $$(".auth-tab").forEach(t => t.onclick = () => setMode(t.dataset.tab));

    form.addEventListener("submit", async e => {
      e.preventDefault(); err.textContent = ""; submit.disabled = true;
      const f = new FormData(form);
      try {
        const u = mode === "register"
          ? await MamanAuth.register(f.get("name"), f.get("email"), f.get("password"))
          : await MamanAuth.login(f.get("email"), f.get("password"));
        close(); form.reset(); toast(T("auth.welcome", "Қош келдің") + ", " + u.name + "!");
        if (window.__pendingStart) { window.__pendingStart = false; if (window.openApp) window.openApp("quiz"); }
      } catch (ex) { err.textContent = ex.message; }
      finally { submit.disabled = false; }
    });

    // chip reflects state
    function renderChip() {
      const u = MamanAuth.current();
      chip.innerHTML = "";
      if (u) {
        chip.innerHTML = `<span class="dot"></span> ${u.name.split(" ")[0]}`;
        chip.onclick = toggleMenu;
      } else {
        chip.textContent = "Кіру";
        chip.onclick = () => open("login");
      }
    }
    function toggleMenu() {
      let menu = $("#userMenu");
      if (menu) { menu.remove(); menuOpen = false; return; }
      const u = MamanAuth.current(); if (!u) return;
      menu = document.createElement("div");
      menu.id = "userMenu"; menu.className = "glass";
      menu.style.cssText = "position:fixed;top:66px;right:clamp(18px,4vw,54px);z-index:95;padding:14px;min-width:210px;border-radius:16px";
      menu.innerHTML = `<div style="font-size:.8rem;color:var(--soft);margin-bottom:10px">${u.email}</div>
        <button class="btn-primary full" id="menuTest" style="display:block;text-align:center;margin-bottom:8px">${T("auth.toTest", "Тестке өту")}</button>
        <button class="btn-ghost" style="width:100%" id="logoutBtn">${T("auth.logout", "Шығу")}</button>`;
      document.body.appendChild(menu); menuOpen = true;
      $("#menuTest").onclick = () => { menu.remove(); menuOpen = false; if (window.openApp) window.openApp("quiz"); };
      $("#logoutBtn").onclick = () => { MamanAuth.logout(); menu.remove(); menuOpen = false; toast(T("auth.logout", "Шықтыңыз")); };
      setTimeout(() => document.addEventListener("click", outside), 0);
      function outside(e) { if (menu && !menu.contains(e.target) && e.target !== chip) { menu.remove(); menuOpen = false; document.removeEventListener("click", outside); } }
    }

    MamanAuth.onChange(renderChip);
    renderChip();

    // CTA gate
    function gate() {
      if (MamanAuth.current()) { if (window.openApp) window.openApp("quiz"); }
      else { window.__pendingStart = true; open("register"); toast(T("auth.gate", "Бастау үшін алдымен тіркел")); }
    }
    $("#ctaStart").onclick = gate;
    $("#ctaStart2").onclick = gate;
    window.__openAuth = open;
    window.__requireAuth = () => { window.__pendingStart = true; open("register"); toast(T("auth.gate", "Бастау үшін алдымен тіркел")); };
  }

  /* ====================================================
     TEXT SPLIT (letters / words / lines)
     ==================================================== */
  function splitText(el) {
    const mode = el.dataset.split;
    const text = el.textContent;
    el.textContent = "";
    const parts = [];
    if (mode === "letters") {
      text.split("").forEach(ch => {
        const s = document.createElement("span");
        s.className = "ch"; s.textContent = ch === " " ? " " : ch;
        el.appendChild(s); parts.push(s);
      });
    } else { // words
      text.split(/(\s+)/).forEach(w => {
        if (w.trim() === "") { el.appendChild(document.createTextNode(w)); return; }
        const wrap = document.createElement("span");
        wrap.className = "wd-wrap"; wrap.style.cssText = "display:inline-block;overflow:hidden;vertical-align:top";
        const s = document.createElement("span");
        s.className = "wd"; s.textContent = w;
        wrap.appendChild(s); el.appendChild(wrap); parts.push(s);
      });
    }
    return parts;
  }

  /* ====================================================
     THREE.JS BACKGROUND
     ==================================================== */
  let three = null;
  function initThree() {
    if (typeof THREE === "undefined") return null;
    const canvas = $("#scene");
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) { canvas.style.display = "none"; return null; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(innerWidth, innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
    camera.position.set(0, 0, 7);

    // lights
    scene.add(new THREE.AmbientLight(0x404060, 1.1));
    const L = (c, x, y, z, i) => { const l = new THREE.PointLight(c, i, 60); l.position.set(x, y, z); scene.add(l); return l; };
    const l1 = L(0x5c7cfa, -6, 4, 6, 140);
    const l2 = L(0xf06595, 6, -3, 4, 120);
    const l3 = L(0x63e6be, 0, 6, -4, 90);

    // floating metallic objects
    const group = new THREE.Group(); scene.add(group);
    const mat = () => new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: .9, roughness: .18, flatShading: true });
    const specs = [
      { g: new THREE.IcosahedronGeometry(1.5, 0), p: [-3.2, 1.0, 0], s: 1 },
      { g: new THREE.TorusKnotGeometry(0.75, 0.26, 120, 18), p: [3.4, -0.8, -1.5], s: 1 },
      { g: new THREE.OctahedronGeometry(1.0, 0), p: [2.2, 2.4, -3], s: 1 },
      { g: new THREE.DodecahedronGeometry(0.9, 0), p: [-2.8, -2.2, -2], s: 1 },
      { g: new THREE.IcosahedronGeometry(0.55, 0), p: [0.4, -1.6, 1.2], s: 1 },
    ];
    const meshes = specs.map(sp => {
      const m = new THREE.Mesh(sp.g, mat()); m.position.set(...sp.p);
      m.userData.rot = (Math.random() - .5) * .006 + .002;
      m.userData.float = Math.random() * Math.PI * 2;
      group.add(m); return m;
    });

    // particles
    const lowend = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 4;
    const count = REDUCED ? 0 : (isMobile() ? 900 : (lowend ? 2200 : 4200));
    let points = null;
    if (count) {
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - .5) * 34;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const pmat = new THREE.PointsMaterial({ color: 0x9aa0ff, size: 0.028, transparent: true, opacity: .75, sizeAttenuation: true, depthWrite: false });
      points = new THREE.Points(geo, pmat); scene.add(points);
    }

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    if (!REDUCED) window.addEventListener("pointermove", e => {
      mouse.tx = (e.clientX / innerWidth - .5) * 2;
      mouse.ty = (e.clientY / innerHeight - .5) * 2;
    }, { passive: true });

    const clock = new THREE.Clock();
    function render() {
      const t = clock.getElapsedTime();
      meshes.forEach((m, i) => {
        m.rotation.x += m.userData.rot; m.rotation.y += m.userData.rot * 1.3;
        m.position.y += Math.sin(t + m.userData.float) * 0.0016;
      });
      if (points) points.rotation.y = t * 0.02;
      // mouse parallax
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      group.rotation.y += ((mouse.x * 0.35) - group.rotation.y + three.scrollRot) * 0.04;
      group.rotation.x += ((-mouse.y * 0.25) - group.rotation.x) * 0.04;
      camera.position.x += ((mouse.x * 0.6) - camera.position.x) * 0.04;
      l1.position.x = Math.sin(t * .3) * 6; l2.position.y = Math.cos(t * .4) * 4;
      renderer.render(scene, camera);
    }

    function resize() {
      camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight);
    }
    window.addEventListener("resize", resize);

    three = { renderer, scene, camera, group, meshes, points, render, scrollRot: 0 };
    window.__three3d = true;
    // адаптивті: батареяны/GPU-ны үнемдеу
    window.__sceneCtl = {
      pause: () => renderer.setAnimationLoop(null),
      resume: () => { if (!REDUCED && !document.hidden) renderer.setAnimationLoop(render); },
    };
    document.addEventListener("visibilitychange", () => { document.hidden ? window.__sceneCtl.pause() : window.__sceneCtl.resume(); });
    if (REDUCED) render(); // one static frame
    else renderer.setAnimationLoop(render);
    return three;
  }

  /* ====================================================
     SCROLL (Lenis + GSAP ScrollTrigger)
     ==================================================== */
  function initScroll() {
    let lenis = null;
    if (!REDUCED && typeof Lenis !== "undefined") {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 1 });
      if (window.gsap && window.ScrollTrigger) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(t => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
      }
      window.__lenis = lenis;
    }
    // smooth anchor links
    $$("[data-link]").forEach(a => a.addEventListener("click", e => {
      const id = a.getAttribute("href"); if (!id || !id.startsWith("#")) return;
      e.preventDefault(); const tgt = $(id); if (!tgt) return;
      if (lenis) lenis.scrollTo(tgt, { offset: -10 }); else tgt.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
    }));
    return lenis;
  }

  function initAnimations() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    // nav background on scroll
    ScrollTrigger.create({ start: 40, onUpdate: self => $("#nav").classList.toggle("scrolled", self.scroll() > 40) });
    $("#nav").classList.toggle("scrolled", scrollY > 40);

    // split headings
    $$("[data-split]").forEach(el => {
      const key = el.getAttribute("data-i18n-split");
      if (key && window.I18n) el.textContent = I18n.t(key);
      const parts = splitText(el);
      gsap.set(parts, { yPercent: 115, opacity: 0, rotate: 5 });
      gsap.to(parts, {
        yPercent: 0, opacity: 1, rotate: 0, duration: .9, ease: "power3.out",
        stagger: el.dataset.split === "letters" ? 0.04 : 0.055,
        scrollTrigger: { trigger: el, start: "top 85%" }
      });
    });

    // simple reveals
    $$(".reveal-fade").forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
    $$(".reveal-line").forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));

    // parallax depth
    $$("[data-speed]").forEach(el => {
      const s = parseFloat(el.dataset.speed) || 1;
      gsap.to(el, { yPercent: (s - 1) * 42, ease: "none", scrollTrigger: { trigger: el.closest(".sec") || el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    // HOW — pinned sequence (desktop only)
    if (!isMobile() && !REDUCED) {
      gsap.timeline({ scrollTrigger: { trigger: "#how", start: "top top", end: "+=140%", scrub: 1, pin: true, anticipatePin: 1 } })
        .from('.step[data-step="1"]', { autoAlpha: 0, y: 70, scale: .9, duration: 1 })
        .from('.step[data-step="2"]', { autoAlpha: 0, y: 70, scale: .9, duration: 1 }, ">-0.3")
        .from('.step[data-step="3"]', { autoAlpha: 0, y: 70, scale: .9, duration: 1 }, ">-0.3");
    }

    // CATEGORIES — horizontal scroll (desktop) / native (mobile)
    const track = $("#catsTrack");
    if (track && !isMobile() && !REDUCED) {
      gsap.to(track, {
        x: () => -(track.scrollWidth - innerWidth + 60), ease: "none",
        scrollTrigger: {
          trigger: "#cats", start: "top top",
          end: () => "+=" + (track.scrollWidth - innerWidth + 600),
          scrub: 1, pin: ".cats-pin", invalidateOnRefresh: true, anticipatePin: 1
        }
      });
    } else if (track) {
      const pin = $(".cats-pin"); pin.style.height = "auto"; pin.style.overflowX = "auto"; pin.style.padding = "12vh 0";
    }

    // 3D group reacts to overall scroll (cinematic fly-through)
    if (three && !REDUCED) {
      gsap.to(three, {
        scrollRot: Math.PI * 1.4, ease: "none",
        scrollTrigger: { trigger: "#smooth", start: "top top", end: "bottom bottom", scrub: 1 }
      });
      gsap.to(three.group.position, {
        z: 2.2, ease: "none",
        scrollTrigger: { trigger: "#smooth", start: "top top", end: "bottom bottom", scrub: 1.2 }
      });
      gsap.to(three.camera.position, {
        y: -1.2, ease: "none",
        scrollTrigger: { trigger: "#smooth", start: "top top", end: "bottom bottom", scrub: 1.5 }
      });
    }

    // section cinematic entrance (scale/opacity)
    $$(".sec").forEach(sec => {
      if (sec.id === "hero" || sec.id === "cats") return;
      gsap.from(sec, { opacity: 0.0, duration: .6, scrollTrigger: { trigger: sec, start: "top 92%" } });
    });

    // stats count-up
    $$(".stat-n").forEach(el => {
      const end = +el.dataset.count || 0;
      ScrollTrigger.create({
        trigger: el, start: "top 85%", once: true, onEnter: () => {
          gsap.to({ v: 0 }, { v: end, duration: 1.5, ease: "power2.out", onUpdate() { el.textContent = Math.round(this.targets()[0].v); } });
        }
      });
    });

    setTimeout(() => ScrollTrigger.refresh(), 300);
  }

  /* ====================================================
     RIASEC ORB (CSS 3D, mouse-reactive)
     ==================================================== */
  function initOrb() {
    const orb = $("#rOrb"); if (!orb) return;
    orb.innerHTML = '<div class="orb-core"></div><div class="orb-ring r1"></div><div class="orb-ring r2"></div><div class="orb-ring r3"></div>';
    if (REDUCED) return;
    const sec = $("#riasec");
    sec.addEventListener("pointermove", e => {
      const r = sec.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      orb.style.transform = `rotateY(${x * 34}deg) rotateX(${-y * 34}deg)`;
    });
    sec.addEventListener("pointerleave", () => orb.style.transform = "");
  }

  /* ---------- Магнитті батырмалар ---------- */
  function initMagnetic() {
    if (REDUCED || !matchMedia("(hover:hover)").matches) return;
    $$(".hero .btn-primary, .cta .btn-primary").forEach(btn => {
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = `translate(${dx * 0.25}px, ${dy * 0.4}px)`;
      });
      btn.addEventListener("pointerleave", () => btn.style.transform = "");
    });
  }

  /* ====================================================
     PRELOADER → START
     ==================================================== */
  function run() {
    if (window.I18n) { I18n.apply(document); I18n.buildSwitcher($("#langSwitch")); }
    buildCats();
    setupAuth();
    initThree();
    const lenis = initScroll();
    initOrb();
    initAnimations();
    initMagnetic();

    // тіл ауысқанда: мәтінді қайта бөлу + бағыттарды қайта құру
    if (window.I18n) I18n.onChange(() => {
      I18n.apply(document);
      $$("[data-split]").forEach(el => {
        const key = el.getAttribute("data-i18n-split");
        if (key) el.textContent = I18n.t(key);
        const parts = splitText(el);
        if (window.gsap) gsap.set(parts, { opacity: 1, yPercent: 0, rotate: 0 });
      });
      buildCats();
      if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 60);
    });

    const pre = $("#preloader"), fill = $(".pl-fill"), pct = $(".pl-pct");
    const finish = () => { pre.classList.add("done"); document.body.classList.remove("loading"); if (lenis) lenis.start(); setTimeout(() => pre.remove(), 900); };
    if (REDUCED || !window.gsap) { fill.style.width = "100%"; if (pct) pct.textContent = "100%"; setTimeout(finish, 300); return; }
    if (lenis) lenis.stop();
    gsap.to({ v: 0 }, { v: 100, duration: 1.1, ease: "power1.inOut", onUpdate() { const v = Math.round(this.targets()[0].v); fill.style.width = v + "%"; pct.textContent = v + "%"; }, onComplete: finish });
  }

  if (document.readyState === "complete") run();
  else window.addEventListener("load", run);
})();
