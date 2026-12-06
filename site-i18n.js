/* Nexora site language layer (Weglot-style, no paid service).
   - Registry: languages.json. A language = site-locales/<code>.json (+ optional course-locales lesson pack).
   - One switcher button for every page. The choice is saved in localStorage (nx_lang). Empty = automatic:
     the language of the account country if it has a pack, else Arabic (with the country dialect).
   - Translation works on rendered text: Arabic text nodes and a few attributes are replaced from the pack.
     Digits inside a string become a # placeholder, so "3/32 درس" style counters match one entry.
   - Code, pre, textarea, the editor and the lesson text that already came from a lesson pack are left alone.
   - Changing the language reloads the page, so every view renders cleanly in the new language.
   Arabic dialects are only for Arabic; other languages get one pack each. */
(function () {
  "use strict";
  const KEY = "nx_lang", AR_RE = /[\u0600-\u06FF]/;
  const ARAB = new Set("EG SD SO DJ KM TD EH SA AE KW QA BH OM YE SY LB JO PS IQ MA DZ TN LY MR".split(" "));
  const ls = { get(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }, set(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} } };
  let intended = null, guard = false;
  let langs = [], byCode = {}, active = "ar", pack = null, ready = null;
  const missing = new Set();

  function countryLang() {
    const cc = (ls.get("nx_country") || "").toUpperCase();
    if (!cc || ARAB.has(cc)) return "ar";
    for (const l of langs) if (l.site && l.lessons && (" " + l.countries + " ").includes(" " + cc + " ")) return l.code;
    return "ar";
  }
  function choose() {
    const s = ls.get(KEY);
    if (s === "ar") return "ar";
    if (s && byCode[s] && byCode[s].site && byCode[s].lessons) return s;
    return countryLang();
  }
  function digitsNorm(s) { return s.replace(/[0-9\u0660-\u0669]+/g, "#"); }
  function norm(s) { return s.replace(/\s+/g, " ").trim(); }

  /* ---------- translation ---------- */
  let dict = null;
  let pats = [], subKeys = [];
  const cache = new Map();
  function lookup(raw) {
    const n = norm(raw);
    if (!n || !AR_RE.test(n)) return null;
    if (cache.has(n)) return cache.get(n);
    const r = lookup1(n);
    cache.set(n, r);
    return r;
  }
  function lookup1(n) {
    let t = dict.get(n);
    if (t != null) return t;
    const nums = n.match(/[0-9\u0660-\u0669]+/g);
    if (nums) {
      t = dict.get(digitsNorm(n));
      if (t != null) { let i = 0; return t.replace(/#/g, () => nums[i++] ?? "#"); }
    }
    for (const [re, to] of pats) if (re.test(n)) return n.replace(re, to);
    /* long fragments inside a longer text node (names, counters and joined pieces) */
    let out = n, hit = false;
    for (const k of subKeys) {
      if (out.includes(k)) { out = out.split(k).join("\u0001" + dict.get(k) + "\u0002"); hit = true; }
    }
    if (hit) {
      out = out.replace(/[\u0001\u0002]/g, "");
      if (!AR_RE.test(out)) return out;
      missing.add(n);
      return out;
    }
    missing.add(n);
    return null;
  }
  const SKIP = "PRE,CODE,TEXTAREA,SCRIPT,STYLE,NOSCRIPT,.nx-editor,[data-nx-keep],#nxLangPanel";
  function skip(el) { return !el || !el.closest || el.closest(SKIP); }
  function textNode(n) {
    if (!AR_RE.test(n.data) || skip(n.parentElement)) return;
    const t = lookup(n.data);
    if (t == null) return;
    const lead = n.data.match(/^\s*/)[0], trail = n.data.match(/\s*$/)[0];
    n.data = lead + t + trail;
  }
  const ATTRS = ["placeholder", "aria-label", "title", "alt"];
  function attrs(el) {
    if (skip(el)) return;
    for (const a of ATTRS) { const v = el.getAttribute && el.getAttribute(a); if (v && AR_RE.test(v)) { const t = lookup(v); if (t != null) el.setAttribute(a, t); } }
  }
  function walk(root) {
    if (!dict || !root) return;
    if (root.nodeType === 3) return textNode(root);
    if (root.nodeType !== 1) return;
    attrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) textNode(n); else attrs(n); }
  }
  let pend = new Set(), raf = 0;
  function flush() { raf = 0; const items = [...pend]; pend = new Set(); items.forEach(walk); }
  function startObserver() {
    new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === "characterData") pend.add(m.target);
        else if (m.type === "attributes") pend.add(m.target);
        else m.addedNodes.forEach((x) => pend.add(x));
      }
      if (!raf) raf = requestAnimationFrame(flush);
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  /* ---------- direction ---------- */
  function lessonLang() {
    const l = byCode[active];
    return active !== "ar" && l && l.lessons ? l.code : "ar";
  }
  function applyDir() {
    const l = byCode[active], dir = active === "ar" ? "rtl" : (l ? l.dir : "ltr");
    const h = document.documentElement;
    h.lang = active === "ar" ? "ar" : active;
    h.dir = dir;
    const ll = lessonLang();
    h.setAttribute("data-nx-lesson-dir", ll === "ar" ? "rtl" : byCode[ll].dir);
    h.classList.remove("nx-i18n-wait");
    intended = { dir, lang: h.lang };
    if (!guard) { guard = true; new MutationObserver(() => { if (h.dir !== intended.dir) h.dir = intended.dir; if (h.lang !== intended.lang) h.lang = intended.lang; }).observe(h, { attributes: true, attributeFilter: ["dir", "lang"] }); }
  }

  /* ---------- switcher ---------- */
  const CSS = `
  #nxLangBtn{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.07);color:inherit;border-radius:999px;padding:6px 11px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;margin-inline:8px;line-height:1.2}
  #nxLangBtn:hover{background:rgba(255,255,255,.14)}
  #nxLangPanel{position:fixed;inset:0;z-index:100000;background:rgba(5,8,20,.72);display:flex;align-items:flex-end;justify-content:center}
  #nxLangPanel .box{background:#12162b;color:#eef;width:min(520px,100%);max-height:78vh;border-radius:18px 18px 0 0;padding:16px;display:flex;flex-direction:column;gap:10px;border:1px solid rgba(255,255,255,.14)}
  #nxLangPanel input{width:100%;padding:11px 13px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:inherit;font:inherit;box-sizing:border-box}
  #nxLangPanel .list{overflow:auto;display:flex;flex-direction:column;gap:6px}
  #nxLangPanel .it{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:inherit;font:inherit;cursor:pointer;text-align:start}
  #nxLangPanel .it.on{border-color:#7cf5c6;background:rgba(124,245,198,.12)}
  #nxLangPanel .it small{opacity:.65;font-size:12px}
  #nxLangPanel .hd{display:flex;justify-content:space-between;align-items:center;font-weight:800}
  #nxLangPanel .hd button{background:none;border:0;color:inherit;font-size:22px;cursor:pointer}
  #nxLangPanel .note{font-size:12px;opacity:.65}
  html[data-nx-lesson-dir=ltr] [data-nx-content]{direction:ltr;text-align:left}

  html[dir=ltr] .steps::before{right:auto;left:38px}
  html[dir=ltr] .opt,html[dir=ltr] .about{text-align:start}
  html[dir=ltr] .fhead h1{text-align:left!important}
  html[dir=ltr] .nxb-menu{right:auto;left:0;border-left:0;border-right:1px solid var(--line);box-shadow:30px 0 70px -34px #000}
  html[dir=ltr] .nxb-menu:not(.on){transform:translateX(-105%)}
  html[dir=ltr] .nx-out-tx{right:auto;left:0}
  html.nx-i18n-wait body{visibility:hidden}`;
  function label() { const l = byCode[active]; return active === "ar" ? "ع" : (l ? l.code.toUpperCase() : active); }
  function closePanel() { document.getElementById("nxLangPanel")?.remove(); }
  function openPanel() {
    closePanel();
    const sel = ls.get(KEY);
    const ready = (l) => l.site && l.lessons;
    const byName = (a, b) => a.name.localeCompare(b.name);
    const ordered = [...langs.filter(ready).sort(byName), ...langs.filter((l) => !ready(l)).sort(byName)];
    const items = [{ code: "", native: "العربية", name: "Arabic · country dialect" }, ...ordered.map((l) => ({ code: l.code, native: l.native, soon: !ready(l), name: ready(l) ? l.name + (l.machine ? " · machine translation" : "") : l.name + " · قريبًا / soon" }))];
    const p = document.createElement("div");
    p.id = "nxLangPanel"; p.setAttribute("role", "dialog"); p.setAttribute("aria-modal", "true"); p.setAttribute("aria-label", "Language");
    p.innerHTML = `<div class="box"><div class="hd"><span>Language · اللغة</span><button type="button" aria-label="Close" data-x>×</button></div><input type="search" placeholder="Search / ابحث" aria-label="Search"><div class="list"></div><div class="note">Translations are automatic and may contain mistakes. Code and your progress are the same in every language.</div></div>`;
    const list = p.querySelector(".list");
    const paint = (q) => {
      q = (q || "").toLowerCase();
      list.innerHTML = "";
      items.filter((i) => !q || (i.native + " " + i.name + " " + i.code).toLowerCase().includes(q)).forEach((i) => {
        const on = (i.code === "" && (sel === "" || sel === "ar")) ? (sel === "ar" || sel === "") && !byCode[sel] : sel === i.code;
        const b = document.createElement("button");
        b.type = "button"; if (i.soon) { b.disabled = true; b.style.opacity = ".45"; b.style.cursor = "not-allowed"; } b.className = "it" + ((i.code === "" ? (sel === "" || sel === "ar") : sel === i.code) ? " on" : "");
        b.innerHTML = `<span>${i.native}</span><small>${i.name}</small>`;
        b.onclick = () => { api.set(i.code === "" ? "ar" : i.code); };
        list.appendChild(b);
      });
    };
    paint("");
    p.querySelector("input").addEventListener("input", (e) => paint(e.target.value));
    p.addEventListener("click", (e) => { if (e.target === p || e.target.hasAttribute("data-x")) closePanel(); });
    document.addEventListener("keydown", function esc(e) { if (e.key === "Escape") { closePanel(); document.removeEventListener("keydown", esc); } });
    document.body.appendChild(p);
    p.querySelector("input").focus();
  }
  function mountButton() {
    document.querySelectorAll(".nav").forEach((nav) => {
      if (nav.querySelector("#nxLangBtn")) return;
      const b = document.createElement("button");
      b.id = "nxLangBtn"; b.type = "button"; b.setAttribute("data-nx-keep", ""); b.setAttribute("aria-label", "Language");
      b.innerHTML = `<span aria-hidden="true">🌐</span><span>${label()}</span>`;
      b.onclick = openPanel;
      const start = nav.querySelector(".nav-start");
      (start || nav).appendChild(b);
    });
  }

  /* ---------- boot ---------- */
  async function boot() {
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    try {
      const r = await fetch("languages.json?v=1"); const j = await r.json();
      langs = j.languages || []; langs.forEach((l) => (byCode[l.code] = l));
    } catch (e) { langs = []; }
    active = choose();
    applyDir();
    if (active !== "ar") {
      try {
        const r = await fetch("site-locales/" + active + ".json?v=1"); pack = await r.json();
        dict = new Map(Object.entries(pack.texts || {}).map(([k, v]) => [digitsNorm(norm(k)), v]));
        const ex = new Map(Object.entries(pack.texts || {}).map(([k, v]) => [norm(k), v]));
        const merged = new Map([...dict, ...ex]);
        dict = merged;
        pats = (pack.patterns || []).map(([a, b]) => [new RegExp(a), b]);
        if (window.NXCountry && NXCountry.list) NXCountry.list.forEach((c) => { if (c.ar && c.en && !dict.has(c.ar)) dict.set(c.ar, c.en); });
        subKeys = [...dict.keys()].filter((k) => k.length >= 6 && !k.includes("#")).sort((a, b) => b.length - a.length);
        if (pack.title) document.title = pack.title;
      } catch (e) { dict = null; active = "ar"; applyDir(); }
    }
    if (dict) { walk(document.body); startObserver(); }
    new MutationObserver(() => mountButton()).observe(document.body, { childList: true, subtree: true });
    mountButton();
  }
  const api = window.NXLang = {
    current: () => active,
    lessonLang,
    lessonLocale: () => { const l = lessonLang(); return l === "ar" ? "" : l; },
    set(code) { ls.set(KEY, code); location.reload(); },
    applyDir,
    recheck() { if (langs.length && choose() !== active && !sessionStorage.getItem('nx_lang_rc')) { try { sessionStorage.setItem('nx_lang_rc', '1'); } catch (e) {} location.reload(); } },
    missing: () => [...missing],
    ready: () => ready,
  };
  /* hide the first paint if the page will not be Arabic, so users never see a flash of the wrong language */
  (function early() {
    const s = ls.get(KEY), cc = (ls.get("nx_country") || "").toUpperCase();
    if ((s && s !== "ar") || (!s && cc && !ARAB.has(cc))) {
      document.documentElement.classList.add("nx-i18n-wait");
      setTimeout(() => document.documentElement.classList.remove("nx-i18n-wait"), 2500);
    }
  })();
  ready = (document.readyState === "loading" ? new Promise((r) => document.addEventListener("DOMContentLoaded", r)) : Promise.resolve()).then(boot);
})();
