/* new-deploy notifier: one cheap check after the page is idle, then a poll only while the tab is visible.
   Nothing is requested before load, so first paint and PageSpeed are untouched. */
(function () {
  var FILE = "version.json";
  var KEY = "nx_build";
  var STATE = "nx_reload_state";
  var INTERVAL = 180000;
  var known = null, pending = null, timer = null, waiting = false;

  function get() {
    return fetch(FILE + "?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { return j && j.build ? String(j.build) : null; })
      .catch(function () { return null; });
  }
  function busy() {
    var a = document.activeElement;
    if (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.isContentEditable)) return true;
    if (document.body.classList.contains("editor-open")) return true;
    if (document.querySelector("[data-nx-exam],.nx-exam-running,.quiz-running,[data-running='true']")) return true;
    return false;
  }
  function style() {
    if (document.getElementById("nxUpdCss")) return;
    var s = document.createElement("style");
    s.id = "nxUpdCss";
    s.textContent = ".nx-upd{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:320;display:flex;align-items:center;gap:12px;padding:10px 12px 10px 16px;border-radius:14px;border:1px solid var(--line,rgba(255,255,255,.2));background:var(--panel,#101820);color:var(--ink,#e5edf3);box-shadow:0 10px 34px rgba(0,0,0,.45);font:600 14px/1.4 system-ui,sans-serif;direction:rtl}" +
      ".nx-upd[hidden]{display:none!important}.nx-upd p{margin:0}.nx-upd button{border:0;border-radius:9px;padding:8px 14px;font:700 13px/1 inherit;cursor:pointer;color:#04120d;background:linear-gradient(100deg,#7cf5c6,#38bdf8)}" +
      ".nx-upd button.nx-upd-x{background:transparent;color:inherit;font-size:16px;padding:6px 8px}";
    document.head.appendChild(s);
  }
  function show() {
    style();
    var el = document.getElementById("nxUpd");
    if (!el) {
      el = document.createElement("div");
      el.id = "nxUpd";
      el.className = "nx-upd";
      el.setAttribute("role", "status");
      el.innerHTML = '<p>فيه تحديث جديد للموقع</p><button type="button" id="nxUpdGo">حدّث الآن</button><button type="button" class="nx-upd-x" id="nxUpdLater" aria-label="لاحقًا">×</button>';
      document.body.appendChild(el);
      el.querySelector("#nxUpdGo").addEventListener("click", reload);
      el.querySelector("#nxUpdLater").addEventListener("click", function () { el.hidden = true; });
    }
    el.hidden = false;
  }
  function save() {
    try {
      var fields = {};
      var list = document.querySelectorAll("input,textarea,select");
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        if (el.type === "password" || el.type === "file") continue;
        var k = el.id || el.name || (el.tagName + ":" + i);
        if (el.type === "checkbox" || el.type === "radio") fields[k] = el.checked;
        else fields[k] = el.value;
      }
      sessionStorage.setItem(STATE, JSON.stringify({ hash: location.hash, y: window.scrollY, fields: fields }));
    } catch (e) {}
  }
  function restore() {
    var raw;
    try { raw = sessionStorage.getItem(STATE); } catch (e) { return; }
    if (!raw) return;
    try { sessionStorage.removeItem(STATE); } catch (e) {}
    var s;
    try { s = JSON.parse(raw); } catch (e) { return; }
    setTimeout(function () {
      if (s.fields) {
        var list = document.querySelectorAll("input,textarea,select");
        for (var i = 0; i < list.length; i++) {
          var el = list[i], k = el.id || el.name || (el.tagName + ":" + i);
          if (!(k in s.fields)) continue;
          if (el.type === "checkbox" || el.type === "radio") el.checked = s.fields[k];
          else el.value = s.fields[k];
        }
      }
      if (s.y) window.scrollTo(0, s.y);
    }, 350);
  }
  function reload() {
    save();
    location.reload();
  }
  function compare(b) {
    if (!b) return;
    if (known === null) {
      var seen;
      try { seen = localStorage.getItem(KEY); } catch (e) {}
      known = seen || b;
      try { localStorage.setItem(KEY, b); } catch (e) {}
      return;
    }
    if (b !== known) {
      pending = b;
      if (!busy()) show();
      else waiting = true;
    }
  }
  function check() { if (document.visibilityState === "visible") get().then(compare); }
  function start() {
    restore();
    get().then(compare);
    timer = setInterval(check, INTERVAL);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible") {
        check();
        if (pending && waiting && !busy()) { waiting = false; show(); }
      }
    });
    document.addEventListener("focusout", function () {
      if (pending && waiting) setTimeout(function () { if (!busy()) { waiting = false; show(); } }, 800);
    }, true);
  }
  window.NXUpdate = { check: check, reload: reload };
  if (document.readyState === "complete") {
    if (window.requestIdleCallback) requestIdleCallback(start, { timeout: 5000 }); else setTimeout(start, 3000);
  } else {
    window.addEventListener("load", function () {
      if (window.requestIdleCallback) requestIdleCallback(start, { timeout: 5000 }); else setTimeout(start, 3000);
    });
  }
})();
