/* the editor is a separate 10KB file: load it only when someone opens it */
window.NXLoadEditor = function () {
  if (window.__nxEdP) return window.__nxEdP;
  window.__nxEdP = new Promise(function (res, rej) {
    var s = document.createElement("script");
    s.src = "code-editor.js?v=10";
    s.onload = function () { res(); };
    s.onerror = function () { window.__nxEdP = null; rej(new Error("editor")); };
    document.head.appendChild(s);
  });
  return window.__nxEdP;
};
/* the theme row keeps the drawer open: stop the click before any outside handler sees it */
document.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest("#nxbTheme")) e.stopImmediatePropagation(); }, true);
window.NXEditor = {
  open: function () { var args = arguments; window.NXLoadEditor().then(function () { window.NXEditor.open.apply(window.NXEditor, args); }).catch(function () {}); },
  close: function () {}
};
/* Nexora app: routing, rendering, courses, chat */
/* Lazily loaded course bundles: keep their display names on the field page */
if (LANGS.backend) LANGS.backend.name = "Backend · Node وExpress وSQL";
if (LANGS.python) LANGS.python.name = "Python · من الصفر";
const FIELDS = [{"id": "web", "name": "تطوير الويب", "tag": "مواقع ومتاجر أونلاين", "c": "#38bdf8", "intro": "الويب يعني مواقع وتطبيقات بتفتح من المتصفح: متاجر، صفحات تعريفية، لوحات تحكم. هو أكتر مجال فيه شغل للمبتدئين.", "first": "اعمل صفحة HTML بسيطة عن نفسك، وبعدين زوّدها بـ CSS.", "langs": [["html", "هيكل أي صفحة: العناوين والصور واللينكات."], ["css", "الشكل والألوان والتنسيق وظبط الصفحة على الموبايل."], ["js", "لغة المتصفح: حركة وأزرار ومنطق. أهم لغة في الويب."], ["react", "مكتبة بتسهّل بناء واجهات كبيرة، ومطلوبة في شغل كتير."], ["backend", "Node وExpress وقواعد البيانات: الباك إند الكامل من أول سيرفر لمشروع API."]]}, {"id": "mobile", "name": "تطبيقات الموبايل", "tag": "أندرويد وآيفون", "c": "#a78bfa", "intro": "تطبيقات الموبايل يعني اللي بينزل على أندرويد وآيفون. تقدر تعمل الاتنين بكود واحد، أو تتخصص في واحد.", "first": "نزّل Flutter واعمل تطبيق صفحة واحدة فيها زرار ونص.", "langs": [["dart", "لغة سهلة وقريبة من JavaScript، وهي لغة Flutter."], ["flutter", "بكود واحد تعمل تطبيق أندرويد وآيفون. بداية مناسبة لأي مبتدئ."], ["kotlin", "لغة أندرويد الرسمية. اختارها لو عايز أندرويد بس."], ["swift", "لغة الآيفون. محتاجة جهاز ماك."]]}, {"id": "systems", "name": "الأنظمة التقيلة", "tag": "برامج الكمبيوتر والأنظمة", "c": "#fb923c", "intro": "برامج الكمبيوتر نفسها وأنظمة التشغيل والأدوات. مجال أصعب شوية لكنه بيفهمك الجهاز بجد.", "first": "ابدأ بـ C: برنامج صغير يطبع نص ويقرأ إدخال من المستخدم.", "langs": [["c", "أم اللغات: بتفهمك الذاكرة والجهاز، وأساس أنظمة التشغيل."], ["cpp", "برامج قوية وسريعة: أنظمة ومتصفحات ومحركات ألعاب."], ["rust", "لغة أنظمة حديثة بتركز على الأمان."], ["csharp", "لغة عملية لبرامج ويندوز."], ["python", "للسكريبتات والأدوات المساعدة."]]}, {"id": "games", "name": "الألعاب", "tag": "جيمز موبايل وكمبيوتر", "c": "#4ade80", "intro": "من لعبة موبايل بسيطة للعبة كمبيوتر ضخمة. اللغة هنا مرتبطة بمحرك اللعبة اللي هتختاره.", "first": "نزّل Unity واعمل لعبة بسيطة: كورة بتلمّ عملات.", "langs": [["csharp", "لغة Unity، من أشهر محركات الألعاب للمبتدئين."], ["unity", "محرك ألعاب مجاني: اعمل بيه لعبة وانشرها."], ["cpp", "لغة Unreal Engine للألعاب الضخمة."], ["gdscript", "لغة Godot، محرك مجاني وخفيف لأول لعبة."]]}]



const PROXY = "https://nexora-eg-web.vercel.app/api/chat";
/* The AI teacher and the read-aloud voice need a real signed-in account, not the browser test flag. */
async function authHeaders() {
  try { const g = sb && (await sb.auth.getSession()); const t = g && g.data && g.data.session && g.data.session.access_token; return t ? { Authorization: "Bearer " + t } : {}; } catch (e) { return {}; }
}
const NEEDS_ACCOUNT = "المدرّس الذكي متاح للحسابات المسجلة. اعمل حساب أو سجّل دخولك الأول.";
const AUTH_API = "https://nexora-eg-web.vercel.app/api/";
const SB_URL = "https://dyuhpapzvwoelzlnjddn.supabase.co";
const SB_KEY = "sb_publishable_bb4I6J59wpY8Xq0bFO2N9w_-s8IvZEV";
const GOOGLE_ON = true;
/* ===== DIAG BUILD (preview only): temporary instrumentation, never on production ===== */
(function () {
  var p = document.createElement("pre");
  p.id = "nxDiag";
  p.style.cssText = "position:fixed;left:0;bottom:0;max-height:50vh;overflow:auto;background:#000d;color:#6f6;font:11px ui-monospace,monospace;z-index:99999;margin:0;padding:6px;direction:ltr;text-align:left;white-space:pre-wrap;max-width:100vw";
  window.nxDiag = function (m) { try { if (!p.isConnected) document.body.appendChild(p); p.textContent += m + "\n"; } catch (e) {} };
  window.nxTok = function () {
    try {
      var k = "sb-" + SB_URL.replace("https://", "").split(".")[0] + "-auth-token";
      var j = JSON.parse(localStorage.getItem(k) || "{}");
      var t = j.access_token || (j.currentSession && j.currentSession.access_token) || "";
      if (!t) return "none";
      var pl = JSON.parse(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
      return "sub=" + String(pl.sub).slice(0, 8) + " role=" + pl.role + " exp_in=" + Math.round((pl.exp * 1000 - Date.now()) / 1000) + "s";
    } catch (e) { return "err " + e.message; }
  };
  var of = window.fetch;
  window.fetch = function (u, o) {
    var url = typeof u === "string" ? u : ((u && u.url) || "");
    var pr = of.apply(this, arguments);
    if (url.indexOf("/rest/v1/progress") > -1) {
      pr = pr.then(function (r) {
        try {
          r.clone().text().then(function (t) {
            window.nxDiag("REQ " + url.split("?")[1] + " -> " + r.status + " len=" + t.length + " body=" + t.slice(0, 90));
          }, function () { window.nxDiag("REQ " + url.split("?")[1] + " -> " + r.status + " (body unreadable)"); });
        } catch (e) {}
        return r;
      });
    }
    return pr;
  };
})();

const PASS = 0.7;
const isWeb = () => location.protocol.indexOf("http") === 0;
const COLORS = { web: "#38bdf8", mobile: "#a78bfa", systems: "#fb923c", games: "#4ade80" };
const ICONS = {
  web: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  mobile: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  systems: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  games: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 12.5h4M9 10.5v4"/><circle cx="16" cy="11.5" r=".8"/><circle cx="18" cy="13.8" r=".8"/>'
};
const icon = (id) => `<span class="ico"><svg viewBox="0 0 24 24">${ICONS[id]}</svg></span>`;
const app = document.getElementById("app");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* the profile and field pages count lessons with lk(), which needs the course data loaded */
const NXLOADERS = { html: "NXLoadHTML", css: "NXLoadCSS", js: "NXLoadJS", react: "NXLoadReact", backend: "NXLoadBackend", python: "NXLoadPython" };
async function loadFieldCourses(f) {
  if (!f) return;
  for (const pair of f.langs) {
    const fn = NXLOADERS[pair[0]];
    if (fn && window[fn]) { try { await window[fn](); } catch (e) {} }
  }
}
const vk = (lid) => (LANGS[lid] && LANGS[lid].v) ? lid + "-v" + LANGS[lid].v : lid;
const courseOf = (lid) => lid === "html" ? window.NX_HTML_COURSE : lid === "css" ? window.NX_CSS_COURSE : lid === "js" ? window.NX_JS_COURSE : lid === "react" ? window.NX_REACT_COURSE : lid === "backend" ? window.NX_BACKEND_COURSE : lid === "python" ? window.NX_PYTHON_COURSE : null;
const lk = (lid, i) => courseOf(lid)?.lessons[i]?.progressKey || vk(lid) + "/" + i;
const qCount = (lid) => (QUIZ[lid] || []).reduce((s, p) => s + p.length, 0);
const ghIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.200 1.8 1.200 1 1.800 2.800 1.300 3.400 1 .1-.8.4-1.300.8-1.600-2.600-.3-5.300-1.300-5.300-5.700 0-1.300.5-2.300 1.200-3.100-.1-.3-.5-1.500.1-3.100 0 0 1-.3 3.200 1.200a11 11 0 0 1 5.800 0c2.200-1.500 3.200-1.200 3.200-1.200.6 1.600.2 2.800.1 3.100.8.8 1.200 1.800 1.200 3.100 0 4.400-2.700 5.400-5.300 5.700.4.4.8 1.100.8 2.200v3.200c0 .3.2.7.8.6A11.500 11.500 0 0 0 12 .5z"/></svg>';
const ggIcon = '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="#EA4335" d="M12 10.200v3.900h5.500c-.2 1.400-1.700 4-5.500 4a6.100 6.100 0 0 1 0-12.200c1.900 0 3.200.8 3.900 1.500l2.700-2.600A9.800 9.800 0 0 0 12 2a10 10 0 1 0 0 20c5.800 0 9.600-4 9.600-9.800 0-.7-.1-1.200-.2-1.700z"/></svg>';

/* ---------- الحالة والسيرفر ---------- */
async function doLogout() {
  if (NX_TEST) { try { ["nx_test", "nx_test_p", "nx_country", "nx_lang"].forEach((k) => localStorage.removeItem(k)); } catch (e) {} location.hash = "#/"; location.reload(); return; }
  if (sb) { await flush(); await sb.auth.signOut(); user = null; P = { name: "", field: null, lessons: {}, quizzes: {}, exams: {}, history: [] }; }
  else { P = { name: "", field: null, lessons: {}, quizzes: {}, exams: {}, history: [] }; save(); }
  location.hash = "#/"; route();
}
let sb = null, user = null, flash = "";
let P = { name: "", field: null, lessons: {}, quizzes: {}, exams: {}, history: [] };
function mergeP(r) {
  P = { name: r.name || P.name || "", field: r.field || null, lessons: r.lessons || {}, quizzes: r.quizzes || {}, exams: r.exams || {}, history: r.history || [] };
}
let saveT = null;
const NX_TEST = (() => { try { return localStorage.getItem("nx_test") === "1"; } catch (e) { return false; } })();
function save() {
  if (NX_TEST) { try { localStorage.setItem("nx_test_p", JSON.stringify(P)); } catch (e) {} return; }
  if (!sb || !user) return;
  clearTimeout(saveT);
  saveT = setTimeout(flush, 500);
}
async function flush() {
  if (NX_TEST) { try { localStorage.setItem("nx_test_p", JSON.stringify(P)); } catch (e) {} return; }
  if (!sb || !user) return;
  try {
    await sb.from("progress").upsert({ user_id: user.id, name: P.name, field: P.field, lessons: P.lessons, quizzes: P.quizzes, exams: P.exams, history: P.history, updated_at: new Date().toISOString() });
  } catch (e) {}
}
async function loadP() {
  const meta = user.user_metadata || {};
  const nm = meta.full_name || meta.name || meta.user_name || (user.email || "").split("@")[0] || "صاحبي";
  window.nxDiag("loadP start user.id=" + (user && user.id) + " stored=" + window.nxTok());
  try {
    const ss = await sb.auth.getSession();
    window.nxDiag("client session uid=" + ((ss && ss.data && ss.data.session && ss.data.session.user && ss.data.session.user.id) || "none"));
  } catch (e) { window.nxDiag("getSession throw " + e.message); }
  try {
    const { data, error } = await sb.from("progress").select("*").eq("user_id", user.id).maybeSingle();
    window.nxDiag("query error=" + (error && error.message) + " data=" + (data ? "yes lessons=" + Object.keys(data.lessons || {}).length : "null"));
    if (data) { mergeP(data); if (!P.name) P.name = nm; window.nxDiag("merged P.lessons=" + Object.keys(P.lessons || {}).length); return; }
  } catch (e) { window.nxDiag("query throw " + e.message); }
  P.name = P.name || nm;
  await flush();
}
const fieldOf = (fid) => FIELDS.find((x) => x.id === fid);
const fieldLessons = (f) => f.langs.reduce((s, l) => s + (LANGS[l[0]] ? LANGS[l[0]].lessons.length : 0), 0);
const langDone = (lid) => (LANGS[lid] ? LANGS[lid].lessons.filter((_, i) => P.lessons[lk(lid, i)]).length : 0);
const fieldDone = (f) => f.langs.reduce((s, l) => s + langDone(l[0]), 0);
const fieldExams = (f) => f.langs.filter((l) => P.exams[vk(l[0])] && P.exams[vk(l[0])].passed).length;
const avKey = () => "nx_avatar_" + ((user && user.id) || "local");
const localAv = () => { try { const u = localStorage.getItem(avKey()) || ""; return /^data:image\/jpeg;base64,/.test(u) ? u : ""; } catch (e) { return ""; } };
const avatar = () => { const l = localAv(); if (l) return l; const m = (user && user.user_metadata) || {}; const d = String(m.avatar_data || ""); if (/^data:image\/jpeg;base64,/.test(d) && d.length < 20000) return d; const u = String(m.avatar_url || m.picture || ""); return /^https:\/\//.test(u) ? u : ""; };
const hasCustomAv = () => !!(localAv() || (user && user.user_metadata && (user.user_metadata.avatar_data || user.user_metadata.avatar_url)));
function shrinkImage(file, SZ, Q) {
  SZ = SZ || 256; Q = Q || 0.85;
  const draw = (src, w, h) => new Promise((res, rej) => {
    const n = Math.min(w, h), c = document.createElement("canvas"); c.width = c.height = SZ;
    c.getContext("2d").drawImage(src, (w - n) / 2, (h - n) / 2, n, n, 0, 0, SZ, SZ);
    c.toBlob((b) => (b ? res(b) : rej(new Error("x"))), "image/jpeg", Q);
  });
  const viaDataUrl = () => new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => { const img = new Image(); img.onload = () => draw(img, img.width, img.height).then(res, rej); img.onerror = () => rej(new Error("x")); img.src = r.result; };
    r.onerror = () => rej(new Error("x")); r.readAsDataURL(file);
  });
  if (window.createImageBitmap) return createImageBitmap(file).then((bm) => draw(bm, bm.width, bm.height)).catch(viaDataUrl);
  return viaDataUrl();
}
const blobToDataUrl = (b) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
async function setAvatar(file, say) {
  if (!/^image\//.test(file.type)) return say("اختار ملف صورة.");
  if (file.size > 10 * 1024 * 1024) return say("الصورة أكبر من 10MB، اختار صورة أصغر.");
  say("بجهز الصورة...");
  let blob; try { blob = await shrinkImage(file); } catch (e) { return say("معرفتش أقرا الصورة دي، جرّب غيرها."); }
  const isTest = (() => { try { return localStorage.getItem("nx_test") === "1"; } catch (e) { return false; } })();
  let saved = false;
  if (!isTest && sb && user && user.id !== "nx-test") {
    try {
      /* Small (96px) copy lives in the account itself, so it follows the user to any device with no storage setup. */
      const small = await blobToDataUrl(await shrinkImage(file, 96, 0.72));
      if (small.length < 12000) {
        const u = await sb.auth.updateUser({ data: { avatar_data: small } });
        if (!u.error) { if (u.data && u.data.user) user = u.data.user; try { localStorage.removeItem(avKey()); } catch (e) {} saved = true; }
      }
    } catch (e) {}
  }
  if (!saved) { try { localStorage.setItem(avKey(), await blobToDataUrl(blob)); } catch (e) { return say("مقدرتش أحفظ الصورة."); } flash = isTest || !sb ? "" : "الصورة اتحفظت على جهازك بس."; }
  renderProfile();
}
async function removeAvatar() {
  try { localStorage.removeItem(avKey()); } catch (e) {}
  if (sb && user && user.id !== "nx-test") { try { const u = await sb.auth.updateUser({ data: { avatar_data: "", avatar_url: "" } }); if (u.data && u.data.user) user = u.data.user; } catch (e) {} }
  renderProfile();
}

const isAuthed = () => !!(user || (!sb && P.name));

function nav() {
  const f = fieldOf(P.field), d = f ? fieldDone(f) : 0, t = f ? fieldLessons(f) : 0;
  const av = avatar();
  return `<div class="nav"><div class="nav-start"><button class="nxb-btn" id="nxBurger" type="button" aria-label="القائمة" aria-expanded="false" aria-controls="nxMenu" aria-haspopup="dialog"><span></span><span></span><span></span></button><a class="logo" href="#/"><i></i>Nexora</a></div>
    ${isAuthed()
      ? `<a class="pill me" href="#/profile">${av ? `<img src="${esc(av)}" alt="">` : `<span class="ini">${esc((P.name || "?").trim().charAt(0))}</span>`}<span>${esc(P.name)}${f ? ` · <b>${d}</b>/${t}` : ""}</span></a>`
      : `<a class="pill me guest" href="#/signin" style="color:var(--accentText);border-color:rgba(124,245,198,.45);font-weight:800">سجّل دخولك</a>`}</div>`;
}
/* test account: same names and password as test.html, accepted from the sign-in modal too */
function nxNormUser(v) { return String(v || "").normalize("NFKD").replace(/[\u064B-\u0652\u0640]/g, "").replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627").replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647").replace(/[\s\u200b-\u200f]+/g, "").toLowerCase(); }
function nxDigits(v) { return String(v || "").replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 1632; }).replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 1776; }).replace(/\s+/g, ""); }
const NX_TEST_NAMES = ["test"];
const isTestLogin = (u, p) => NX_TEST_NAMES.indexOf(nxNormUser(u)) > -1 && nxDigits(p) === "147369";
let ctx = "";

async function afterAuth() {
  const { data } = await sb.auth.getSession();
  user = data.session ? data.session.user : null;
  if (!user) return;
  await loadP();
  await window.NXCountry?.applyLocale(sb);
  const am = document.getElementById("nxAuthModal"); if (am) am.remove();
  location.hash = "#/";
  route();
}

/* ---------- تسجيل الدخول ---------- */

/* ---------- تأكيد الإيميل واستعادة كلمة السر (الكود بيتعمل ويتفحص على السيرفر بس) ---------- */
async function authCall(fn, body) {
  try {
    const r = await fetch(AUTH_API + fn, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    return r.ok && j.ok ? j : { ok: false, error: j.error || "server", left: j.left, wait: j.wait };
  } catch (e) { return { ok: false, error: "net" }; }
}
function authErr(c) {
  return ({ email: "اكتب إيميل صح.", input: "راجع البيانات اللي كتبتها.", exists: "الإيميل ده متسجل قبل كده، ادخل بيه.", cooldown: "استنى دقيقة قبل ما تطلب كود جديد.", resend_limit: "طلبت أكواد كتير، جرّب بعد ساعة.", rate: "محاولات كتير، استنى شوية وجرب.", daily_cap: "الخدمة مشغولة دلوقتي، جرّب بعد شوية.", mail: "مقدرناش نبعت الإيميل، جرّب تاني.", expired: "الكود خلص، اطلب كود جديد.", locked: "حاول مرة أخرى بعد شوية.", net: "مفيش اتصال، جرّب تاني." })[c] || "حصلت مشكلة، جرّب تاني.";
}
const PEND_KEY = "nx_pend";
const pendGet = () => { try { return JSON.parse(localStorage.getItem(PEND_KEY) || "null"); } catch (e) { return null; } };
const pendSet = (o) => { try { localStorage.setItem(PEND_KEY, JSON.stringify(o)); } catch (e) {} };
const pendClear = () => { try { localStorage.removeItem(PEND_KEY); } catch (e) {} };
function waitLabel(sec) { return sec <= 300 ? "5 دقايق" : sec <= 900 ? "15 دقيقة" : sec <= 3600 ? "ساعة" : sec <= 21600 ? "6 ساعات" : "24 ساعة"; }
function clock(sec) { sec = Math.max(0, sec); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), x = sec % 60, p = (n) => String(n).padStart(2, "0"); return (h ? h + ":" : "") + p(m) + ":" + p(x); }
// Shows the lock message with a live countdown in element `el` until `until` (ms). onDone runs when it ends.
let lockTimer = null;
function waitShow(el, until, head, onDone) {
  clearInterval(lockTimer);
  const paint = () => {
    const left = Math.ceil((until - Date.now()) / 1000);
    if (left <= 0) { clearInterval(lockTimer); el.textContent = ""; if (onDone) onDone(); return false; }
    el.style.color = ""; el.innerHTML = head + '<br><b dir="ltr" style="font-size:20px;display:inline-block;margin-top:6px">' + clock(left) + '</b>'; return true;
  };
  if (paint()) lockTimer = setInterval(paint, 1000);
}
function lockShow(el, until, label, onDone) { waitShow(el, until, 'حاول مرة أخرى بعد ' + label, onDone); }
// 429 answers that carry a wait: the 60s code cooldown and the hourly cap. Same countdown shape as the lock.
const WAIT_HEAD = { cooldown: 'استنى قبل ما تطلب كود جديد', resend_limit: 'طلبت أكواد كتير، استنى قبل ما تطلب كود جديد', rate: 'محاولات كتير، استنى شوية' };
const waitErr = (r) => !!(r && r.wait > 0 && WAIT_HEAD[r.error]);
const waitRender = (el, r, onDone) => waitShow(el, Date.now() + (r.wait || 60) * 1000, WAIT_HEAD[r.error], onDone);
function authShell(title, sub, inner) {
  ctx = "";
  app.innerHTML = `<div class="center"><div class="signup">
    <a class="logo" href="#/"><i></i>Nexora</a>
    <h1>${title}</h1>
    <p class="sub">${sub}</p>
    ${inner}
    <p class="err" id="err"></p>
  </div></div>`;
}
function renderCode(o) {
  const reset = o.purpose === "reset";
  authShell(reset ? "اكتب الكود" : "أكّد إيميلك", `بعتنالك كود من ٦ حروف وأرقام على <b dir="ltr">${esc(o.email)}</b> وصالح لمدة 5 دقايق. لو مش لاقيه في الإنبوكس شوف السبام.`,
    `<form id="cForm" novalidate><input type="text" id="vCode" class="big codebox" maxlength="6" dir="ltr" inputmode="text" autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" placeholder="••••••">
    <button class="btn btn-solid" id="cGo" type="submit">تأكيد</button></form>
    <p class="muted" id="exp" style="text-align:center;font-size:13px;margin:6px 0"></p>
    <button type="button" class="linkbtn" id="resend">ابعت كود جديد</button>
    <button type="button" class="linkbtn" id="back">رجوع</button>`);
  const er = document.getElementById("err"), inp = document.getElementById("vCode"), rs = document.getElementById("resend"), go = document.getElementById("cGo"), ex = document.getElementById("exp");
  let lockUntil = o.lockUntil || 0, codeUntil = o.codeUntil || 0, t = 60;
  const save = () => { if (lockUntil > Date.now() || codeUntil > Date.now()) pendSet({ purpose: o.purpose, email: o.email, first: o.first, last: o.last, country:o.country, lockUntil, codeUntil }); else pendClear(); };
  const locked = () => lockUntil > Date.now();
  const setLocked = (wait) => {
    lockUntil = Date.now() + wait * 1000; save();
    inp.disabled = go.disabled = true; inp.value = "";
    lockShow(er, lockUntil, waitLabel(wait), () => { inp.disabled = go.disabled = false; inp.focus(); save(); });
  };
  const tick = () => { rs.disabled = t > 0 || locked(); rs.textContent = t > 0 ? `ابعت كود جديد بعد ${t} ثانية` : "ابعت كود جديد"; if (t > 0) { t--; setTimeout(tick, 1000); } };
  const expTick = () => { const left = Math.ceil((codeUntil - Date.now()) / 1000); ex.textContent = left > 0 ? `الكود صالح لـ ${clock(left)}` : (codeUntil ? "الكود خلص، اطلب كود جديد." : ""); if (left > 0 && document.body.contains(ex)) setTimeout(expTick, 1000); };
  if (!codeUntil) codeUntil = Date.now() + 300000;
  save(); tick(); expTick();
  if (locked()) setLocked(Math.ceil((lockUntil - Date.now()) / 1000)); else inp.focus();
  document.getElementById("back").addEventListener("click", () => { clearInterval(lockTimer); if (!locked()) pendClear(); renderSignup(); });
  rs.addEventListener("click", async () => {
    er.style.color = ""; if (!locked()) er.textContent = "";
    const r = await authCall("auth-start", reset ? { purpose: "reset", email: o.email } : { purpose: "signup", email: o.email, password: o.password, first: o.first || "x", last: o.last || "x", country: o.country });
    if (!r.ok) {
      if (r.error === "locked") return setLocked(r.wait || 300);
      if (waitErr(r)) { t = r.wait; tick(); return waitRender(er, r); }
      er.textContent = authErr(r.error); return;
    }
    codeUntil = Date.now() + 300000; save(); expTick();
    er.style.color = "#6ee7b7"; er.textContent = "بعتنالك كود جديد."; t = 60; tick();
  });
  document.getElementById("cForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (locked()) return;
    const code = inp.value.trim(), btn = go;
    er.style.color = "";
    if (code.length !== 6) { er.textContent = "حاول مرة أخرى"; return; }
    btn.disabled = true; er.textContent = "";
    const r = await authCall("auth-verify", { purpose: o.purpose, email: o.email, code });
    btn.disabled = false;
    if (!r.ok) {
      if (r.error === "locked") return setLocked(r.wait || 300);
      if (waitErr(r)) return waitRender(er, r);
      er.textContent = r.error === "wrong" ? "حاول مرة أخرى" : authErr(r.error); if (r.error === "wrong") { inp.value = ""; inp.focus(); } return;
    }
    pendClear(); clearInterval(lockTimer);
    if (reset) return renderNewPass({ email: o.email, grant: r.grant });
    if (!o.password) return renderSignup("اتأكد الإيميل، ادخل بالإيميل وكلمة السر.");
    const { error } = await sb.auth.signInWithPassword({ email: o.email, password: o.password });
    if (error) { er.textContent = "اتأكد الإيميل، ادخل بالإيميل وكلمة السر."; return renderSignup(); }
    await afterAuth();
  });
  // sync with the server (lock and code validity survive reloads and other devices)
  authCall("auth-verify", { purpose: o.purpose, email: o.email, step: "status" }).then((r) => {
    if (!r.ok || !document.body.contains(inp)) return;
    if (r.wait > 0 && !locked()) setLocked(r.wait);
    if (r.ttl > 0) { codeUntil = Date.now() + r.ttl * 1000; save(); }
  });
}
// after a reload: bring back the code screen if a lock or a live code is pending
let pendTried = false;
function pendRestore() {
  if (pendTried) return false; pendTried = true;
  const p = pendGet(); if (!p || !p.email) return false;
  if (!(p.lockUntil > Date.now() || p.codeUntil > Date.now())) { pendClear(); return false; }
  renderCode({ purpose: p.purpose, email: p.email, first: p.first, last: p.last, country:p.country, lockUntil: p.lockUntil, codeUntil: p.codeUntil });
  return true;
}
function renderReset() {
  authShell("نسيت كلمة السر؟", "اكتب إيميلك وهنبعتلك كود تقدر تعمل بيه كلمة سر جديدة.",
    `<form id="rForm" novalidate><input type="email" id="rMail" class="big" placeholder="الإيميل" autocomplete="email" dir="ltr">
    <button class="btn btn-solid" id="rGo" type="submit">ابعت الكود</button></form>
    <button type="button" class="linkbtn" id="back">رجوع</button>`);
  document.getElementById("back").addEventListener("click", () => renderSignup());
  document.getElementById("rForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const er = document.getElementById("err"), btn = document.getElementById("rGo"), email = document.getElementById("rMail").value.trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) { er.textContent = "اكتب إيميل صح."; return; }
    btn.disabled = true; er.textContent = "";
    const r = await authCall("auth-start", { purpose: "reset", email });
    btn.disabled = false;
    if (!r.ok) { if (r.error === "locked") return lockShow(er, Date.now() + (r.wait || 300) * 1000, waitLabel(r.wait || 300)); if (waitErr(r)) return waitRender(er, r); er.textContent = authErr(r.error); return; }
    renderCode({ purpose: "reset", email });
  });
}
function renderNewPass(o) {
  authShell("كلمة سر جديدة", "اختار كلمة سر جديدة لحسابك.",
    `<form id="pForm" novalidate><input type="password" id="pNew" class="big" placeholder="كلمة السر الجديدة (٦ حروف على الأقل)" autocomplete="new-password" dir="ltr">
    <button class="btn btn-solid" id="pGo" type="submit">حفظ ودخول</button></form>`);
  document.getElementById("pForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const er = document.getElementById("err"), btn = document.getElementById("pGo"), pw = document.getElementById("pNew").value;
    if (pw.length < 6) { er.textContent = "كلمة السر لازم ٦ حروف على الأقل."; return; }
    btn.disabled = true; er.textContent = "";
    const r = await authCall("auth-verify", { purpose: "reset", step: "setpw", email: o.email, grant: o.grant, password: pw });
    if (!r.ok) { btn.disabled = false; er.textContent = authErr(r.error); return; }
    const { error } = await sb.auth.signInWithPassword({ email: o.email, password: pw });
    if (error) return renderSignup("اتغيرت كلمة السر، ادخل بيها.");
    await afterAuth();
  });
}

function renderSignup(err) {
  ctx = "";
  const web = !!sb;
  const innerHtml = `<div class="center"><div class="signup">
    <a class="logo" href="#/"><i></i>Nexora</a>
    <span class="badge">مجاني بالكامل</span>
    <h1>أهلًا بيك!<br><em>سجّل دخولك</em></h1>
    <p class="sub">${web ? "ادخل بحسابك عشان تقدمك يتحفظ على السيرفر وتكمل من أي جهاز." : "افتح الموقع من الرابط الأونلاين عشان تسجل بحسابك. دلوقتي تقدر تكمل على جهازك بس."}</p>
    ${web ? `<div class="tabs"><button class="tab on" id="tabIn">تسجيل الدخول</button><button class="tab" id="tabUp">إنشاء حساب</button></div>
    <form id="mailForm" class="mailform" novalidate>
      <div id="mCountry"></div>
      <div id="mNames" class="namerow" style="display:none"><input type="text" id="mFirst" class="big" placeholder="الاسم الأول" maxlength="30" autocomplete="given-name"><input type="text" id="mLast" class="big" placeholder="الاسم الثاني" maxlength="30" autocomplete="family-name"></div>
      <input type="text" id="mMail" class="big" placeholder="الإيميل" autocomplete="username" inputmode="email" spellcheck="false" dir="auto">
      <input type="password" id="mPass" class="big" placeholder="كلمة السر (٦ حروف على الأقل)" autocomplete="current-password" dir="ltr">
      <button class="btn btn-solid" id="mGo" type="submit">دخول</button>
      <button type="button" class="linkbtn" id="forgot">هل نسيت كلمة السر؟</button>
    </form>
    <div class="or"><span>أو</span></div>
    <button class="btn oauth" id="gh">${ghIcon}<span>كمّل بحساب GitHub</span></button>
    ${GOOGLE_ON ? `<button class="btn oauth" id="gg">${ggIcon}<span>كمّل بحساب Google</span></button>` : ""}` : ""}
    ${web ? "" : `<input type="text" id="nameInput" class="big" placeholder="اكتب اسمك" maxlength="40" autocomplete="off"><button class="btn btn-solid" id="go">كمّل</button>`}
    <p class="err" id="err">${err ? esc(err) : ""}</p>
    <p class="muted" style="margin-top:12px;font-size:13px">بنحفظ اسمك وتقدمك بس، وكلمة السر بتتخزن مشفّرة.</p>
    <section class="about" aria-label="عن Nexora">
      <h2>إيه هو Nexora؟</h2>
      <p>Nexora موقع مجاني بيعلّم البرمجة للمبتدئين من الصفر، بالعربي المصري. بتختار مجالك (تطوير الويب، تطبيقات الموبايل، الأنظمة، الألعاب)، وتتعلم لغاته في دروس صغيرة، وبعد كل درس اختبار قصير، وفي آخر كل لغة امتحان نهائي. فيه كمان مساعد ذكاء اصطناعي يجاوب على أسئلتك.</p>
      <p>بنستخدم تسجيل الدخول (إيميل أو Google أو GitHub) عشان نحفظ اسمك وتقدمك في التعلّم بس. تفاصيل أكتر في <a href="privacy.html">سياسة الخصوصية</a>.</p>
    </section>
  </div></div>`;
  const prevFocus = document.activeElement;
  const oldM = document.getElementById("nxAuthModal"); if (oldM) oldM.remove();
  const mount = document.createElement("div");
  mount.className = "modal nx-authmodal";
  mount.id = "nxAuthModal";
  mount.innerHTML = '<div class="nx-authcard" role="dialog" aria-modal="true" aria-label="تسجيل الدخول أو إنشاء حساب">'
    + '<button type="button" class="nx-authx" id="nxAuthClose" aria-label="إغلاق نافذة الدخول">×</button>' + innerHtml + '</div>';
  document.body.appendChild(mount);
  const closeAuth = function () {
    const m = document.getElementById("nxAuthModal"); if (m) m.remove();
    document.removeEventListener("keydown", authKeys, true);
    const back = (prevFocus && prevFocus.focus && prevFocus !== document.body && document.contains(prevFocus))
      ? prevFocus : document.querySelector('a[href="#/signin"], #signinBtn');
    if (back && back.focus) back.focus();
  };
  const authKeys = function (e) {
    const m = document.getElementById("nxAuthModal"); if (!m) return;
    if (e.key === "Escape") { e.preventDefault(); closeAuth(); return; }
    if (e.key === "Tab") {
      const f = [].slice.call(m.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea')).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };
  mount.addEventListener("mousedown", function (e) { if (e.target === mount) closeAuth(); });
  document.addEventListener("keydown", authKeys, true);
  const closeBtn = document.getElementById("nxAuthClose"); if (closeBtn) closeBtn.addEventListener("click", closeAuth);
  const firstField = mount.querySelector("input,button.tab"); if (firstField) setTimeout(function () { firstField.focus(); }, 30);
  const oauth = async (provider) => {
    const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo: location.origin + location.pathname } });
    if (error) document.getElementById("err").textContent = "حصلت مشكلة في تسجيل الدخول، جرّب تاني.";
  };
  let mode = "in";
  const setMode = (m) => {
    mode = m;
    window.NXCountry?.mountSignup(document.getElementById("mCountry"), {mode:m});
    const up = m === "up";
    document.getElementById("tabIn").classList.toggle("on", !up);
    document.getElementById("tabUp").classList.toggle("on", up);
    document.getElementById("mNames").style.display = up ? "" : "none";
    document.getElementById("mPass").autocomplete = up ? "new-password" : "current-password";
    document.getElementById("mGo").textContent = up ? "إنشاء حساب" : "دخول";
    document.getElementById("forgot").style.display = up ? "none" : "";
    document.getElementById("err").textContent = "";
  };
  const tin = document.getElementById("tabIn"); if (tin) { tin.addEventListener("click", () => setMode("in")); document.getElementById("tabUp").addEventListener("click", () => setMode("up")); }
  const fg = document.getElementById("forgot"); if (fg) fg.addEventListener("click", () => renderReset());
  const mf = document.getElementById("mailForm");
  if (mf) mf.addEventListener("submit", async (e) => {
    e.preventDefault();
    const er = document.getElementById("err"), btn = document.getElementById("mGo");
    const email = document.getElementById("mMail").value.trim(), pass = document.getElementById("mPass").value, first = document.getElementById("mFirst").value.trim().slice(0, 30), last = document.getElementById("mLast").value.trim().slice(0, 30), name = (first + " " + last).trim();
    if (mode === "up" && (nxNormUser(email) === "test" || nxNormUser(first + last) === "test" || nxNormUser(first) === "test")) { er.textContent = "الاسم ده محجوز، اختار اسم تاني."; return; }
    if (mode === "in" && isTestLogin(email, pass)) {
      try { localStorage.setItem("nx_test", "1"); if (!localStorage.getItem("nx_country")) localStorage.setItem("nx_country", "EG"); } catch (x) {}
      location.hash = "#/"; location.reload(); return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) { er.textContent = "اكتب إيميل صح، أو اسم المستخدم التجريبي test."; return; }
    if (pass.length < 6) { er.textContent = "كلمة السر لازم ٦ حروف على الأقل."; return; }
    if (mode === "up" && (!first || !last)) { er.textContent = "اكتب الاسم الأول والاسم الثاني."; return; }
    btn.disabled = true; er.textContent = "";
    try {
      if (mode === "up") {
        const country=window.NXCountry?.getSignupCountry();
        if(!country){btn.disabled=false;er.textContent="اختار دولتك الأول.";return;}
        const r = await authCall("auth-start", { purpose: "signup", email, password: pass, first, last, country });
        if (!r.ok) { btn.disabled = false; if (r.error === "locked") return lockShow(er, Date.now() + (r.wait || 300) * 1000, waitLabel(r.wait || 300)); if (waitErr(r)) return waitRender(er, r); er.textContent = authErr(r.error); return; }
        btn.disabled = false;
        return renderCode({ purpose: "signup", email, password: pass, first, last, country });
      } else {
        const { error } = await sb.auth.signInWithPassword({ email, password: pass });
        if (error) throw error;
        await afterAuth();
      }
    } catch (x) {
      er.style.color = "";
      const m = String((x && x.message) || "");
      er.textContent = /already registered|already been registered/i.test(m) ? "الإيميل ده متسجل قبل كده، ادخل بيه."
        : /invalid login/i.test(m) ? "الإيميل أو كلمة السر غلط."
        : /not confirmed/i.test(m) ? "أكد الإيميل الأول من الرسالة اللي وصلتلك."
        : /rate limit|too many/i.test(m) ? "محاولات كتير، استنى شوية وجرب."
        : "حصلت مشكلة، جرّب تاني.";
    }
    btn.disabled = false;
  });
  const gh = document.getElementById("gh"); if (gh) gh.addEventListener("click", () => oauth("github"));
  const gg = document.getElementById("gg"); if (gg) gg.addEventListener("click", () => oauth("google"));
  const go = document.getElementById("go");
  if (go) go.addEventListener("click", () => {
    const v = document.getElementById("nameInput").value.trim();
    if (!v) return;
    P.name = v; save(); location.hash = "#/"; route();
  });
}

/* ---------- اختيار المجال (مرة واحدة) ---------- */
function renderFields() {
  ctx = "";
  const fl = flash; flash = "";
  app.innerHTML = `${nav()}
    <div class="hero">
      <span class="badge">اختار مجالك</span>
      <h1>${P.name ? `يا ${esc(P.name)}، محتاج تدخل <em>مجال إيه؟</em>` : `محتاج تدخل <em>مجال إيه؟</em>`}</h1>
      <p class="sub">كل مجال ليه لغاته. لما تختار بيتثبت على حسابك، وتقدر تغيّره بعد كده من صفحة حسابك.</p>
    </div>
    ${fl ? `<div class="notice">${fl}</div>` : ""}
    <div class="fields">${FIELDS.map((f) => `<a class="field" href="#/pick/${f.id}" style="--ac:${f.c}">
        ${icon(f.id)}<span class="name">${f.name}</span><span class="tag">${f.tag}</span>
        <span class="chips">${f.langs.slice(0, 4).map((l) => `<span class="chip">${esc(LANGS[l[0]].name)}</span>`).join("")}</span>
        <span class="bar-t"><span>${fieldLessons(f)} درس · ${f.langs.length} لغات</span><span class="go">اختار ←</span></span></a>`).join("")}</div>
    <footer>كله مجاني · تقدمك محفوظ على حسابك · من صنع <a href="https://bebo-tech.vercel.app/" target="_blank" rel="noopener">Bebo Tech</a> — عبدالله حاتم (بيبو)</footer>`;
}

/* ---------- صفحة المجال: اللغات ---------- */
function renderField(fid) {
  const f = fieldOf(fid);
  ctx = "المتعلم في مجال " + f.name;
  app.innerHTML = `${nav()}
    <div class="fhead" style="--ac:${f.c}">${icon(f.id)}<h1>${f.name}</h1><p class="sub">${f.intro}</p></div>
    <h2>اتعلم اللغات بالترتيب ده</h2>
    <div class="steps" style="--ac:${f.c}">${f.langs.map(([lid, why], i) => {
      if (!LANGS[lid]) return "";
      const n = LANGS[lid].lessons.length, d = langDone(lid), ex = P.exams[vk(lid)] && P.exams[vk(lid)].passed;
      return `<a class="rm ${ex ? "is-done" : ""}" href="#/l/${fid}/${lid}" style="--ac:${f.c};animation-delay:${i * 70}ms">
        <span class="order" style="${ex ? "background:var(--ac);color:#000" : ""}">${ex ? "✓" : i + 1}</span>
        <span class="info"><span class="lname">${esc(LANGS[lid].name)}</span><span class="why">${why}</span>
          <span class="bar"><i style="width:${Math.round(d / n * 100)}%"></i></span></span>
        <span class="go">${d}/${n}${lid === "html" ? " · كورس HTML" : ""}</span></a>`;
    }).join("")}</div>
    <div class="tip" style="--ac:${f.c}"><span><b>أول خطوة:</b> ${f.first}</span></div>`;
}

/* ---------- صفحة اللغة ---------- */
function renderLang(fid, lid) {
  if(lid === "html" && window.nxHtmlLang) return nxHtmlLang(fid);
  if(lid === "css" && window.nxCssLang) return nxCssLang(fid);
  if(lid === "js" && window.nxJsLang) return nxJsLang(fid);
  if(lid === "react" && window.nxReactLang) return nxReactLang(fid);
  if(lid === "backend" && window.nxBackendLang) return nxBackendLang(fid);
  if(lid === "python" && window.nxPythonLang) return nxPythonLang(fid);
  const f = fieldOf(fid), L = LANGS[lid];
  ctx = "المتعلم في صفحة لغة " + L.name;
  let next = L.lessons.findIndex((_, i) => !P.lessons[lk(lid, i)]);
  const allDone = next === -1, ex = P.exams[vk(lid)];
  app.innerHTML = `${nav()}
    <div class="crumbs" style="--ac:${f.c}"><a class="back" href="#/f/${fid}">→ ${f.name}</a></div>
    <div class="fhead" style="--ac:${f.c}"><h1 style="direction:ltr;text-align:right">${esc(L.name)}</h1>
      <p class="sub">${L.lessons.length} دروس صغيرة. بعد كل درس سؤال سريع، وفي الآخر امتحان شامل.</p></div>
    <div style="--ac:${f.c}">
    <a class="cta" href="#/l/${fid}/${lid}/${allDone ? 1 : next + 1}">${allDone ? "راجع الدروس" : (langDone(lid) ? "كمّل من درس " + (next + 1) : "ابدأ الدرس الأول")} ←</a>
    <div class="steps">${L.lessons.map((l, i) => {
      const on = !!P.lessons[lk(lid, i)];
      return `<a class="rm ${on ? "is-done" : ""}" href="#/l/${fid}/${lid}/${i + 1}" style="--ac:${f.c};animation-delay:${i * 60}ms">
        <span class="order" style="${on ? "background:var(--ac);color:#000" : ""}">${on ? "✓" : i + 1}</span>
        <span class="info"><span class="lname" style="direction:rtl">${l[0]}</span></span><span class="go">${on ? "خلصته" : "افتح"}</span></a>`;
    }).join("")}
    <a class="rm exam ${ex && ex.passed ? "is-done" : ""} ${allDone ? "" : "locked"}" href="${allDone ? `#/exam/${fid}/${lid}` : "#/l/" + fid + "/" + lid}" style="--ac:${f.c}">
      <span class="order" style="${ex && ex.passed ? "background:var(--ac);color:#000" : ""}">${ex && ex.passed ? "✓" : "★"}</span>
      <span class="info"><span class="lname" style="direction:rtl">الامتحان الشامل في ${esc(L.name)}</span>
        <span class="why">${allDone ? (ex ? `أحسن نتيجة: ${ex.score} من ${ex.total}` : `${qCount(lid)} سؤال. النجاح من ${Math.round(PASS * 100)}%`) : "خلّص كل الدروس الأول"}</span></span>
      <span class="go">${allDone ? (ex && ex.passed ? "نجحت" : "ابدأ") : "🔒"}</span></a>
    </div></div>`;
}

/* ---------- الدرس ---------- */
const PV_STYLE = 'body{font-family:Cairo,Tahoma,Arial,sans-serif;margin:0;padding:14px;color:#111;background:#fff;line-height:1.7;direction:rtl}h1,h2,h3{margin:.3em 0}img{max-width:100%}table{border-collapse:collapse}td,th{border:1px solid #ddd;padding:4px 8px}#out{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;white-space:pre-wrap}#out div{padding:2px 0}';
const PV_IMG = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22%3E%3Crect width=%22300%22 height=%22200%22 fill=%22%23e0f2fe%22/%3E%3Ctext x=%22150%22 y=%22112%22 font-size=%2224%22 text-anchor=%22middle%22 fill=%22%230369a1%22%3EIMAGE%3C/text%3E%3C/svg%3E";
const CSS_DEMO = '<header id="header"><nav><a href="#">الرئيسية</a><a href="#">الدروس</a><a href="#">عنّا</a></nav></header><h1 class="title">عنوان تجريبي</h1><p>فقرة قصيرة عشان تشوف الخط والألوان.</p><p class="note">ملاحظة صغيرة بلون مختلف.</p><div id="main"><p>فقرة جوه #main</p></div><div class="hero"><h2>قسم رئيسي</h2><p>ده جوه الهيرو</p></div><div class="box">صندوق فيه مسافة وحدود</div><div class="row"><span>واحد</span><span>اتنين</span><span>تلاتة</span></div><div class="grid"><div>1</div><div>2</div><div class="wide">3</div><div>4</div></div><ul><li>عنصر أول</li><li>عنصر تاني</li><li>عنصر تالت</li></ul><div class="cards"><div class="card">كارت 1</div><div class="card">كارت 2</div></div><div class="col">عمود نص العرض</div><p class="hide">ده بيختفي لو حطيت .hide</p><p><button class="btn">زرار</button> <button>زرار عادي</button> <span class="dot">●</span></p><p><input placeholder="اكتب هنا"></p><img class="cover" src="' + PV_IMG + '" alt="صورة تجريبية"><video controls poster="' + PV_IMG + '" style="width:100%;height:90px"></video><div class="fab">+</div><span class="badge">جديد</span>';
const JS_CAP = '(function(){var o=document.getElementById("out");function p(t,c){var d=document.createElement("div");d.textContent=t;if(c)d.style.color=c;o.appendChild(d);}["log","info","warn","error"].forEach(function(k){var f=console[k];console[k]=function(){var a=[].slice.call(arguments).map(function(x){try{return typeof x==="object"?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(" ");p(a,k==="error"?"#b91c1c":k==="warn"?"#92400e":"");if(f)f.apply(console,arguments)}});window.onerror=function(m){p(String(m),"#b91c1c")};})();';
function pvDoc(lid, code, out) {
  const head = '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="form-action \'none\'; base-uri \'none\'"><style>' + PV_STYLE + '</style>';
  const isMarkup = /<[a-z!]/i.test(code);
  let doc;
  if (lid === "css" && !isMarkup) doc = head + '<style>' + code + '</style></head><body>' + (out || CSS_DEMO) + '</body></html>';
  else if (lid === "js" && !isMarkup) doc = head + '</head><body><div id="out"></div><script>' + JS_CAP + 'try{' + code + '}catch(e){var o=document.getElementById("out");if(o){var d=document.createElement("div");d.style.color="#b91c1c";d.textContent=e.message;o.appendChild(d);}}<\/script></body></html>';
  else doc = head + '</head><body>' + code + '</body></html>';
  if (lid === "html" && window.NX_HTML_COURSE) return doc;
  return doc.replace(/(<img\b[^>]*?\bsrc|<video\b[^>]*?\bposter)="(?!https?:|data:|\/\/|#)([^"]*)"/gi, '$1="' + PV_IMG + '"');
}
function resultPanel(lid, code, out) {
  if (lid === "html" && window.NX_HTML_COURSE) return '<iframe class="pv" sandbox="allow-scripts allow-modals allow-forms" referrerpolicy="no-referrer" loading="lazy" title="معاينة مثال HTML المعزولة" srcdoc="' + esc(pvDoc(lid, code, out)) + '"></iframe>';
  if (lid === "html" || lid === "css" || lid === "js") return '<iframe class="pv" sandbox="allow-scripts allow-forms allow-popups allow-modals" loading="lazy" title="النتيجة" srcdoc="' + esc(pvDoc(lid, code, out)) + '"></iframe>';
  if (out) return '<pre class="pvout">' + esc(out) + '</pre>';
  return '<p class="pvhint">شغّل الكود عندك وهتشوف النتيجة على الشاشة.</p>';
}
function inl(s) {
  return esc(s).replace(/`([^`]+)`/g, '<code class="ic" dir="ltr">$1</code>');
}
function prose(t) {
  const out = [];
  let inList = false;
  String(t).split("\n").forEach((raw) => {
    const line = raw.trim();
    if (!line) return;
    if (line.indexOf("- ") === 0) {
      if (!inList) { out.push('<ul class="plist">'); inList = true; }
      out.push("<li>" + inl(line.slice(2)) + "</li>");
      return;
    }
    if (inList) { out.push("</ul>"); inList = false; }
    out.push('<p class="prose">' + inl(line) + "</p>");
  });
  if (inList) out.push("</ul>");
  return out.join("");
}
function renderLesson(fid, lid, n) {
  if(lid === "html" && window.nxHtmlLesson) return nxHtmlLesson(fid,n);
  if(lid === "css" && window.nxCssLesson) return nxCssLesson(fid,n);
  if(lid === "js" && window.nxJsLesson) return nxJsLesson(fid,n);
  if(lid === "react" && window.nxReactLesson) return nxReactLesson(fid,n);
  if(lid === "backend" && window.nxBackendLesson) return nxBackendLesson(fid,n);
  if(lid === "python" && window.nxPythonLesson) return nxPythonLesson(fid,n);
  const f = fieldOf(fid), L = LANGS[lid];
  const i = n - 1, [title, text, code, task, out] = L.lessons[i];
  ctx = `المتعلم دلوقتي في لغة ${L.name}، الدرس ${n}: ${title}. الشرح: ${text}`;
  app.innerHTML = `${nav()}<div style="--ac:${f.c}">
    <div class="crumbs"><a class="back" href="#/l/${fid}/${lid}">→ دروس ${esc(L.name)}</a></div>
    <div class="lesson-head"><span class="k">الدرس ${n} من ${L.lessons.length}</span><h1>${title}</h1></div>
    <div class="dots">${L.lessons.map((_, j) => `<i class="${P.lessons[lk(lid, j)] ? "d" : j === i ? "cur" : ""}"></i>`).join("")}</div>
    ${prose(text)}
    <div class="demo"><div class="code"><div class="bar2"><span>${esc(L.name)}</span><button class="cp" id="cp">نسخ</button></div><pre><code>${esc(code)}</code></pre></div><div class="out"><div class="obar"><span>النتيجة</span></div>${resultPanel(lid, code, out)}</div></div>
    <div class="task"><b>جرّب بنفسك:</b> ${esc(task)}</div>
    <div class="nav2">
      <span>${n > 1 ? `<a class="btn" href="#/l/${fid}/${lid}/${n - 1}">→ السابق</a>` : ""}</span>
      <button class="askbtn" id="ask">مش فاهم؟ اسأل المساعد</button>
      <a class="btn btn-solid" href="#/q/${fid}/${lid}/${n}">اختبر نفسك ←</a>
    </div></div>`;
  document.getElementById("cp").addEventListener("click", (e) => {
    try { navigator.clipboard.writeText(code); e.target.textContent = "اتنسخ ✓"; } catch (x) { e.target.textContent = "حدد وانسخ"; }
  });
  document.getElementById("ask").addEventListener("click", () => openPanel(`ما فهمتش الدرس "${title}"، ممكن تشرحه لي بشكل أبسط بمثال؟`));
}

/* ---------- سؤال بعد الدرس ---------- */
function mcq(box, item, onResult) {
  const [q, opts, ans] = item;
  const order = shuffle(opts.map((o, i) => i));
  box.innerHTML = `<p class="qtext">${esc(q)}</p><div class="opts">${order.map((k) => `<button class="opt" data-k="${k}">${esc(opts[k])}</button>`).join("")}</div><p class="fb" id="fb"></p>`;
  box.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => {
    if (b.disabled) return;
    const ok = +b.dataset.k === ans;
    b.classList.add(ok ? "ok" : "bad");
    if (ok) box.querySelectorAll(".opt").forEach((x) => (x.disabled = true));
    else b.disabled = true;
    onResult(ok, box.querySelector("#fb"));
  }));
}
function renderQuiz(fid, lid, n) {
  if(lid === "html" && window.nxHtmlQuiz) return nxHtmlQuiz(fid,n);
  if(lid === "css" && window.nxCssQuiz) return nxCssQuiz(fid,n);
  if(lid === "js" && window.nxJsQuiz) return nxJsQuiz(fid,n);
  if(lid === "react" && window.nxReactQuiz) return nxReactQuiz(fid,n);
  if(lid === "backend" && window.nxBackendQuiz) return nxBackendQuiz(fid,n);
  if(lid === "python" && window.nxPythonQuiz) return nxPythonQuiz(fid,n);
  const f = fieldOf(fid), L = LANGS[lid], i = n - 1, last = n === L.lessons.length;
  ctx = `المتعلم بيجاوب سؤال بعد درس ${L.lessons[i][0]} في ${L.name}`;
  app.innerHTML = `${nav()}<div style="--ac:${f.c}">
    <div class="crumbs"><a class="back" href="#/l/${fid}/${lid}/${n}">→ ارجع للدرس</a></div>
    <div class="lesson-head"><span class="k">سؤال الدرس ${n} · ${esc(L.name)}</span><h1>${L.lessons[i][0]}</h1></div>
    <div class="quiz" id="qbox"></div>
    <div class="nav2"><span></span><span></span><button class="btn btn-solid" id="nx" style="visibility:hidden">${last ? "خلصت الدروس ✓" : "الدرس التالي ←"}</button></div></div>`;
  let tries = 0;
  mcq(document.getElementById("qbox"), QUIZ[lid][i][0], (ok, fb) => {
    if (!ok) { tries++; fb.textContent = "مش دي، جرّب تاني أو ارجع للدرس."; fb.className = "fb bad"; return; }
    fb.textContent = tries ? "تمام! جت صح." : "برافو، صح من أول مرة!"; fb.className = "fb good";
    P.lessons[lk(lid, i)] = true; P.quizzes[lk(lid, i)] = true; save();
    const nx = document.getElementById("nx"); nx.style.visibility = "visible";
    nx.onclick = () => { location.hash = last ? `#/l/${fid}/${lid}` : `#/l/${fid}/${lid}/${n + 1}`; };
  });
}

/* ---------- الامتحان الشامل ---------- */
function renderExam(fid, lid) {
  if(lid === "html" && window.nxHtmlExam) return nxHtmlExam(fid);
  if(lid === "css" && window.nxCssExam) return nxCssExam(fid);
  if(lid === "js" && window.nxJsExam) return nxJsExam(fid);
  if(lid === "react" && window.nxReactExam) return nxReactExam(fid);
  if(lid === "backend" && window.nxBackendExam) return nxBackendExam(fid);
  if(lid === "python" && window.nxPythonExam) return nxPythonExam(fid);
  const f = fieldOf(fid), L = LANGS[lid];
  ctx = "المتعلم بيمتحن في " + L.name;
  const items = shuffle([].concat(...QUIZ[lid].map((p) => p)));
  let idx = 0, right = 0;
  const step = () => {
    if (idx >= items.length) return result();
    app.innerHTML = `${nav()}<div style="--ac:${f.c}">
      <div class="crumbs"><a class="back" href="#/l/${fid}/${lid}">→ اطلع من الامتحان</a></div>
      <div class="lesson-head"><span class="k">الامتحان الشامل · ${esc(L.name)}</span><h1>سؤال ${idx + 1} من ${items.length}</h1></div>
      <div class="dots">${items.map((_, j) => `<i class="${j < idx ? "d" : j === idx ? "cur" : ""}"></i>`).join("")}</div>
      <div class="quiz" id="qbox"></div>
      <div class="nav2"><span></span><span></span><button class="btn btn-solid" id="nx" style="visibility:hidden">${idx + 1 === items.length ? "شوف النتيجة ←" : "السؤال التالي ←"}</button></div></div>`;
    let first = true, answered = false;
    mcq(document.getElementById("qbox"), items[idx], (ok, fb) => {
      if (answered) return;
      answered = true;
      document.querySelectorAll(".opt").forEach((o) => (o.disabled = true));
      if (ok) right++;
      fb.textContent = ok ? "صح ✓" : "غلط. الإجابة الصح اتلونت بالأخضر."; fb.className = "fb " + (ok ? "good" : "bad");
      if (!ok) { const k = items[idx][2]; const txt = items[idx][1][k]; document.querySelectorAll(".opt").forEach((o) => { if (o.textContent === txt) o.classList.add("ok"); }); }
      const nx = document.getElementById("nx"); nx.style.visibility = "visible";
      nx.onclick = () => { idx++; step(); };
    });
  };
  const result = () => {
    const total = items.length, pass = right / total >= PASS;
    const prev = P.exams[vk(lid)];
    if (!prev || right > prev.score || (pass && !prev.passed)) P.exams[vk(lid)] = { score: Math.max(right, prev ? prev.score : 0), total, passed: pass || (prev && prev.passed) || false, at: Date.now() };
    save();
    const idxL = f.langs.findIndex((l) => l[0] === lid), nx = f.langs[idxL + 1];
    app.innerHTML = `${nav()}<div class="win" style="--ac:${f.c}"><div class="big">${pass ? "🎉" : "💪"}</div>
      <h1>${pass ? "نجحت يا " + esc(P.name) + "!" : "قربت يا " + esc(P.name)}</h1>
      <p class="sub" style="margin:10px auto 24px">نتيجتك ${right} من ${total} في ${esc(L.name)}.${pass ? "" : " محتاج " + Math.ceil(total * PASS) + " عشان تنجح. راجع الدروس وجرّب تاني."}</p>
      ${pass ? (nx ? `<a class="cta" href="#/l/${fid}/${nx[0]}">اللغة الجاية: ${esc(LANGS[nx[0]].name)} ←</a>` : `<a class="cta" href="#/profile">خلصت كل لغات المجال! شوف حسابك ←</a>`) : `<a class="cta" href="#/exam/${fid}/${lid}" onclick="setTimeout(route,0)">جرّب الامتحان تاني ←</a>`}
      <div><a class="btn" href="#/l/${fid}/${lid}">ارجع لدروس ${esc(L.name)}</a></div></div>`;
  };
  step();
}

/* ---------- الحساب وتغيير المجال ---------- */
function renderProfile() {
  ctx = "";
  window.nxDiag && window.nxDiag("renderProfile P.lessons=" + Object.keys(P.lessons || {}).length + " field=" + P.field);
  const f = fieldOf(P.field), av = avatar();
  app.innerHTML = `${nav()}
    <div class="crumbs"><a class="back" href="#/">→ الرئيسية</a></div>
    <div class="prof"><div class="pav">${av ? `<img src="${esc(av)}" alt="">` : `<span class="ini big">${esc((P.name || "?").trim().charAt(0))}</span>`}</div>
      <div><h1>${esc(P.name)}</h1><p class="muted">${user && user.email ? esc(user.email) : "حساب على جهازك"}</p></div></div>
    <div class="av-ctl" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:-4px 0 18px"><label class="btn" for="avFile" style="cursor:pointer">${hasCustomAv() ? "تغيير الصورة" : "رفع صورة"}</label><input id="avFile" type="file" accept="image/*" hidden>${hasCustomAv() ? `<button class="btn" id="avDel" type="button">إزالة الصورة</button>` : ""}<span class="muted" id="avMsg" style="font-size:13px">اختياري. لو ما رفعتش، بيظهر أول حرف من اسمك.</span></div>
    ${f ? `<div class="card" style="--ac:${f.c}"><div class="row"><div><span class="k">مجالك الحالي</span><h2 style="margin:2px 0 0">${f.name}</h2></div>
        <button class="btn" id="chgf">تغيير المجال</button></div>
      <div class="bar" style="margin:14px 0 6px"><i style="width:${Math.round(fieldDone(f) / fieldLessons(f) * 100)}%"></i></div>
      <p class="muted">خلّصت ${fieldDone(f)} من ${fieldLessons(f)} درس · ${fieldExams(f)} من ${f.langs.length} امتحانات شاملة</p>
      <div class="steps" style="margin-top:14px">${f.langs.map(([lid]) => `<a class="rm" href="#/l/${f.id}/${lid}" style="--ac:${f.c};opacity:1;animation:none;padding:12px 16px"><span class="info"><span class="lname" style="font-size:16px">${esc(LANGS[lid].name)}</span></span><span class="go">${langDone(lid)}/${LANGS[lid].lessons.length}${P.exams[vk(lid)] && P.exams[vk(lid)].passed ? " ✓" : ""}</span></a>`).join("")}</div></div>`
      : `<div class="card"><p>لسه ما اخترتش مجال.</p><a class="cta" href="#/">اختار مجالك ←</a></div>`}
    ${P.history.length ? `<h2 style="margin-top:28px">مجالات سابقة</h2>${P.history.slice().reverse().map((h) => `<div class="card hist"><b>${esc(h.name)}</b><span class="muted">خلّصت ${h.done} من ${h.total} درس · ${h.exams} امتحانات</span></div>`).join("")}` : ""}
    <section class="study-card"><h2>الدولة ولغة الواجهة</h2><div id="nxCountryProfile"></div><p class="muted">شرح الدروس بيظهر بلهجة بلدك العربية. اللغات التانية بتظهر في زرار اللغة أول ما تكتمل.</p></section>
    <div style="margin-top:30px"><!-- From Uiverse.io by Jules-gitclerc - https://uiverse.io/Jules-gitclerc/quiet-donkey-50 -->
    <!-- MIT License, Copyright (c) Jules-gitclerc (Surfy) -->
    <button class="nx-out" id="out" type="button"><span class="nx-out-ic"><svg viewBox="0 0 512 512" fill="white"><path d="M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z"></path></svg></span><span class="nx-out-tx">${sb ? "تسجيل الخروج" : "مسح البيانات"}</span></button></div>`;
  window.NXCountry?.mountProfile(document.getElementById("nxCountryProfile"), {user,sb,onSaved:()=>{}});
  const chg = document.getElementById("chgf"); if (chg) chg.addEventListener("click", confirmChange);
  const avF = document.getElementById("avFile"), avM = document.getElementById("avMsg"), avD = document.getElementById("avDel");
  if (flash === "الصورة اتحفظت على جهازك بس.") { avM.textContent = flash; flash = ""; }
  avF.addEventListener("change", () => { if (avF.files[0]) setAvatar(avF.files[0], (m) => { avM.textContent = m; }); });
  if (avD) avD.addEventListener("click", removeAvatar);
  document.getElementById("out").addEventListener("click", doLogout);
}
function confirmChange() {
  const f = fieldOf(P.field), d = fieldDone(f), t = fieldLessons(f);
  const m = document.createElement("div");
  m.className = "modal";
  m.innerHTML = `<div class="mbox"><h2>متأكد إنك عايز تغيّر مجالك؟</h2>
    <p>إنت خلّصت <b>${d}</b> من <b>${t}</b> درس في مجال <b>${f.name}</b>.<br>لو غيّرت، هتبدأ المجال الجديد من الأول، وتقدمك القديم هيفضل مسجّل في حسابك.</p>
    <div class="mrow"><button class="btn btn-solid" id="no">لا، كمّل في مجالي</button><button class="btn danger" id="yes">أيوه، غيّر وابدأ من جديد</button></div></div>`;
  document.body.appendChild(m);
  m.querySelector("#no").addEventListener("click", () => m.remove());
  m.querySelector("#yes").addEventListener("click", () => {
    P.history.push({ id: f.id, name: f.name, done: d, total: t, exams: fieldExams(f), at: Date.now() });
    P.lessons = {}; P.quizzes = {}; P.exams = {}; P.field = null; save();
    flash = `كنت خلّصت <b>${d}</b> من <b>${t}</b> درس في مجال <b>${f.name}</b>. اختار مجالك الجديد وابدأ من الأول.`;
    m.remove(); location.hash = "#/";
  });
}

/* ---------- المساعد العايم ---------- */
const hist = [];
const panel = document.getElementById("panel"), fab = document.getElementById("fab");
function fmt(t) {
  return esc(t).replace(/```[a-zA-Z]*\n?([\s\S]*?)```/g, (m, c) => "<pre>" + c + "</pre>").replace(/`([^`\n]+)`/g, "<code>$1</code>").replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>");
}
function addMsg(text, who, html) {
  const box = document.getElementById("chatMsgs"), div = document.createElement("div");
  div.className = "msg " + who;
  if (html) div.innerHTML = fmt(text); else div.textContent = text;
  box.appendChild(div); box.scrollTop = box.scrollHeight; return div;
}
function openPanel(q) {
  panel.classList.add("open");
  if (q) { document.getElementById("chatInput").value = q; send(); } else setTimeout(() => document.getElementById("chatInput").focus(), 300);
}
fab.addEventListener("click", () => panel.classList.contains("open") ? panel.classList.remove("open") : openPanel());
document.getElementById("pclose").addEventListener("click", () => panel.classList.remove("open"));
let busy = false, curCtl = null, stoppedByUser = false;
const DOTFIELD = '<span class="dotfield" role="img" aria-label="المساعد بيكتب"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>';
async function send() {
  const input = document.getElementById("chatInput"), q = input.value.trim();
  if (!q || busy) return;
  input.value = ""; addMsg(q, "user");
  if (!isWeb()) { addMsg("المساعد بيشتغل من الرابط الأونلاين بس.", "bot"); return; }
  busy = true;
  hist.push({ role: "user", parts: [{ text: q }] });
  const wait = addMsg("", "bot");
  wait.classList.add("msg-loading");
  wait.innerHTML = DOTFIELD;
  compSync();
  const system = "انت مساعد برمجة للمبتدئين، بتتكلم عربي مصري بسيط. اشرح الفكرة خطوة خطوة على قد سؤال المتعلم، عرّف المصطلحات قبل استخدامها، واستخدم مثال وتطبيق صغير عند الحاجة من غير اختصار مخل أو وعد بالاحتراف. " + (ctx ? "سياق: " + ctx : "");
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 20000);
  curCtl = ctl;
  try {
    const hd = await authHeaders();
    if (!hd.Authorization) { wait.classList.remove("msg-loading"); wait.textContent = NEEDS_ACCOUNT; hist.pop(); return; }
    const res = await fetch(PROXY, { method: "POST", headers: { "Content-Type": "application/json", ...hd }, signal: ctl.signal, body: JSON.stringify({ system, contents: hist.slice(-8) }) });
    const data = await res.json();
    if (!res.ok) { wait.classList.remove("msg-loading"); wait.textContent = (data.error && data.error.message) || "المساعد مش متاح دلوقتي."; hist.pop(); return; }
    wait.classList.remove("msg-loading");
    wait.setAttribute("data-say", data.text || "");
    wait.innerHTML = fmt(data.text || "مقدرتش أجاوب، جرّب صيغة تانية.");
    addSpk(wait);
    hist.push({ role: "model", parts: [{ text: data.text || "" }] });
  } catch (e) { wait.classList.remove("msg-loading"); wait.textContent = stoppedByUser ? "وقفت الرد." : (e.name === "AbortError" ? "اتأخر الرد. جرّب تبعت السؤال تاني." : "مفيش نت أو في مشكلة في الاتصال. جرّب تاني."); hist.pop(); }
  finally { clearTimeout(tm); busy = false; curCtl = null; stoppedByUser = false; compSync(); document.getElementById("chatMsgs").scrollTop = 1e9; }
}
/* ---------- سماع رد المساعد ---------- */
const TTS_PROXY = PROXY.replace("/chat", "/tts");
let curAudio = null, curSrc = null, actx = null;
function audioCtx() {
  if (!actx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) { try { actx = new AC(); } catch (e) { actx = null; } }
  }
  if (actx && actx.state === "suspended") { try { actx.resume(); } catch (e) {} }
  return actx;
}
function setSpk(btn, state, label) {
  if (!btn) return;
  btn.classList.remove("busy", "playing", "failed");
  if (state) btn.classList.add(state);
  btn.setAttribute("aria-busy", state === "busy" ? "true" : "false");
  const sp = btn.querySelector("span");
  if (sp && label) sp.textContent = label;
}
function stopAudio() {
  if (curSrc) { try { curSrc.stop(); } catch (e) {} curSrc = null; }
  if (curAudio) { try { curAudio.pause(); } catch (e) {} curAudio = null; }
  if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) {} }
}
function speakText(text, btn) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  if (!t) return;
  stopAudio();
  const ctx = audioCtx();               // unlock audio inside the click, before any await
  const done = () => setSpk(btn, null, "اسمع");
  setSpk(btn, "busy", "بيحضّر…");
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 8000);
  authHeaders()
    .then((hd) => { if (!hd.Authorization) throw new Error("no account"); return fetch(TTS_PROXY, { method: "POST", headers: { "Content-Type": "application/json", ...hd }, signal: ctl.signal, body: JSON.stringify({ text: t.slice(0, 900) }) }); })
    .then((res) => { if (!res.ok) throw new Error("tts " + res.status); return res.arrayBuffer(); })
    .then((buf) => {
      if (!buf || buf.byteLength < 1000) throw new Error("no audio");
      if (ctx && ctx.state === "running" && ctx.decodeAudioData) {
        return ctx.decodeAudioData(buf.slice(0)).then((decoded) => new Promise((resolve, reject) => {
          const src = ctx.createBufferSource();
          src.buffer = decoded;
          src.connect(ctx.destination);
          curSrc = src;
          let ended = false;
          const finish = () => { if (ended) return; ended = true; curSrc = null; done(); };
          src.onended = finish;
          setSpk(btn, "playing", "بيتكلم");
          try { src.start(0); } catch (e) { return reject(e); }
          setTimeout(finish, (decoded.duration + 2) * 1000);
          resolve();
        }));
      }
      const url = URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
      const a = new Audio(url);
      curAudio = a;
      a.addEventListener("ended", () => { curAudio = null; URL.revokeObjectURL(url); done(); });
      setSpk(btn, "playing", "بيتكلم");
      return a.play().catch((e) => { curAudio = null; URL.revokeObjectURL(url); throw e; });
    })
    .catch(() => browserSpeak(t, btn, done))
    .finally(() => clearTimeout(tm));
}
function browserSpeak(t, btn, done) {
  const ss = window.speechSynthesis;
  if (!ss) { setSpk(btn, "failed", "الصوت مش متاح"); return; }
  const pick = () => {
    const vs = ss.getVoices() || [];
    const ar = vs.filter((v) => /^ar/i.test(v.lang));
    const eg = ar.filter((v) => /EG|Egypt/i.test(v.lang + " " + v.name));
    return eg[0] || ar[0] || null;
  };
  const start = () => {
    const v = pick();
    if (!v) { setSpk(btn, "failed", "مفيش صوت عربي على الجهاز"); return; }
    const u = new SpeechSynthesisUtterance(t);
    u.lang = v.lang; u.voice = v; u.rate = 1; u.pitch = 1;
    setSpk(btn, "playing", "بيتكلم");
    u.onend = done;
    u.onerror = () => setSpk(btn, "failed", "الصوت مش متاح");
    try { ss.speak(u); } catch (e) { setSpk(btn, "failed", "الصوت مش متاح"); }
  };
  if ((ss.getVoices() || []).length) return start();
  let fired = false;
  const once = () => { if (fired) return; fired = true; start(); };
  if (ss.addEventListener) ss.addEventListener("voiceschanged", once, { once: true });
  setTimeout(once, 900);
}
function addSpk(div) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "spk"; b.setAttribute("aria-label", "اسمع الرد بصوت");
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg><span>اسمع</span>';
  b.addEventListener("click", () => speakText(div.getAttribute("data-say") || div.textContent, b));
  div.appendChild(b);
}
/* ---------- chat composer (Astryx ChatComposer adaptation) ---------- */
const compForm = document.getElementById("composer"), compInput = document.getElementById("chatInput"), compSend = document.getElementById("chatSend");
function compSync() {
  const empty = !compInput.value.trim();
  compSend.classList.toggle("is-stop", busy);
  compSend.disabled = !busy && empty;
  compSend.setAttribute("aria-label", busy ? "وقف الرد" : "ابعت الرسالة");
  compInput.style.height = "auto";
  const h = Math.min(compInput.scrollHeight, 132);
  compInput.style.height = h + "px";
  compInput.style.overflowY = compInput.scrollHeight > 132 ? "auto" : "hidden";
}
function stopReply() { if (curCtl) { stoppedByUser = true; curCtl.abort(); } }
compForm.addEventListener("submit", (e) => { e.preventDefault(); if (busy) stopReply(); else send(); });
compInput.addEventListener("input", compSync);
compInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!busy) send(); }
});
compSync();
addMsg("أهلًا! أنا مساعدك. اسألني عن أي حاجة مش فاهمها في الدرس.", "bot");

/* ---------- التنقل ---------- */
async function route() {
  if (!window.__nxRouted) { window.__nxRouted = 1; if (location.hash === "#/editor") history.replaceState(null, "", location.pathname + location.search + "#/"); } /* a stale #/editor from a reload or bookmark never opens the editor */
  if (location.hash === "#/editor") { /* full-screen editor page, only when the user navigates here */
    try { await window.NXLoadEditor(); window.NXEditor.openFull(); } catch (e) { location.hash = "#/"; }
    return;
  }
  const p = location.hash.replace(/^#\/?/, "").split("/");
  const authed = isAuthed();
  fab.style.display = panel.style.display = authed ? "" : "none";
  if (!authed) { if (pendRestore()) return; return routeGuest(p); }
  if (p[2] === 'html' || p[2] === 'css' || p[2] === 'js' || p[2] === 'react' || p[2] === 'backend' || p[2] === 'python' || p[0] === 'f' || p[0] === 'profile' || !p[0]) { try { const NXL = { html: 'NXLoadHTML', css: 'NXLoadCSS', js: 'NXLoadJS', react: 'NXLoadReact', backend: 'NXLoadBackend', python: 'NXLoadPython' }; const need = NXL[p[2]]; if (need && window[need]) await window[need](); await window.NXLessonLocale?.refresh(); } catch(e) { app.innerHTML=nav()+'<section class="study-card"><h1>تحميل الدروس ماكملش</h1><p>اتأكد من الإنترنت وجرب تفتح الدرس تاني.</p><a class="btn" href="#/f/web">ارجع للمسار</a></section>';return; } }
  if (p[0] === "signin" || p[0] === "signup") { history.replaceState(null, "", "#/"); return route(); }
  const own = fieldOf(P.field);
  if (p[0] === "profile") { await loadFieldCourses(own); return renderProfile(); }
  if (p[0] === "pick") { if (fieldOf(p[1]) && !own) { P.field = p[1]; save(); location.hash = "#/f/" + p[1]; return; } location.hash = "#/"; return; }
  if (!own) return renderFields();
  const fid = own.id;
  if (p[0] === "l" && p[2] && LANGS[p[2]] && own.langs.some((l) => l[0] === p[2])) {
    const lid = p[2], n = parseInt(p[3], 10);
    if (p[3] && n >= 1 && n <= LANGS[lid].lessons.length) return renderLesson(fid, lid, n);
    if (!p[3]) return renderLang(fid, lid);
  }
  if (p[0] === "q" && p[2] && LANGS[p[2]] && own.langs.some((l) => l[0] === p[2])) {
    const n = parseInt(p[3], 10);
    if (n >= 1 && n <= LANGS[p[2]].lessons.length) return renderQuiz(fid, p[2], n);
  }
  if (p[0] === "exam" && p[2] && LANGS[p[2]] && own.langs.some((l) => l[0] === p[2]) && langDone(p[2]) === LANGS[p[2]].lessons.length) return renderExam(fid, p[2]);
  if (p[0] === "f" && p[1] === fid) { await loadFieldCourses(own); return renderField(fid); }
  if (location.hash !== "#/f/" + fid) { location.hash = "#/f/" + fid; return; }
  renderField(fid);
}
/* ---------- الزوار: يشوفوا الواجهة واللغات والدروس، والفتح بعد تسجيل الدخول ---------- */
function routeGuest(p) {
  ctx = "";
  if (p[0] === "signin" || p[0] === "signup") {
    if (!sb) { nxAuthReady().then(function () { if (isAuthed()) return route(); if (!sb) return renderPublic(); routeGuest(p); }).catch(function () { renderPublic(); }); return; }
    if (!document.querySelector("#app > section.nx-public")) renderPublic();
    history.replaceState(null, "", "#/");
    renderSignup();
    if (p[0] === "signup") document.getElementById("tabUp")?.click();
    return;
  }
  if (p[0] === "f" && fieldOf(p[1])) return renderField(p[1]);
  if (p[0] === "pick" && fieldOf(p[1])) { history.replaceState(null, "", "#/f/" + p[1]); return renderField(p[1]); }
  if (p[0] === "l" && fieldOf(p[1]) && LANGS[p[2]]) {
    history.replaceState(null, "", "#/f/" + p[1]);
    renderField(p[1]);
    return showGate();
  }
  if (p[0] === "q" || p[0] === "exam" || p[0] === "profile") {
    history.replaceState(null, "", "#/");
    renderFields();
    return showGate();
  }
  /* the static hero in index.html is already on screen and identical: keep the same node so LCP is not re-fired */
  if (!p[0] && document.querySelector("#app > section.nx-public")) return;
  return renderPublic();
}

function renderPublic(){ app.innerHTML = nav() + window.NX_PUBLIC_HTML; }

let gateEl = null, gateEsc = null;
function closeGate() {
  if (gateEl) { gateEl.remove(); gateEl = null; }
  if (gateEsc) { document.removeEventListener("keydown", gateEsc); gateEsc = null; }
}
function showGate() {
  if (gateEl || isAuthed()) return;
  gateEl = document.createElement("div");
  gateEl.className = "modal gate";
  gateEl.setAttribute("style", "background:rgba(4,7,10,.58);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);z-index:80");
  gateEl.innerHTML = '<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="gateT" aria-describedby="gateD" style="border-color:rgba(255,255,255,.14);box-shadow:0 30px 80px -30px #000">' +
    '<h2 id="gateT">سجّل دخولك الأول</h2>' +
    '<p id="gateD">الدروس والامتحانات بتفتح بحساب، عشان تقدمك يتحفظ وتكمل من أي جهاز.</p>' +
    '<div class="mrow"><button class="btn btn-solid" id="gateGo" type="button">تسجيل الدخول أو إنشاء حساب</button>' +
    '<button class="btn" id="gateLater" type="button">بعدين</button></div></div>';
  document.body.appendChild(gateEl);
  gateEl.addEventListener("click", (e) => { if (e.target === gateEl) closeGate(); });
  gateEl.querySelector("#gateLater").addEventListener("click", closeGate);
  gateEl.querySelector("#gateGo").addEventListener("click", () => { closeGate(); location.hash = "#/signin"; route(); });
  gateEsc = (e) => { if (e.key === "Escape") { e.preventDefault(); closeGate(); } };
  document.addEventListener("keydown", gateEsc);
  const g = gateEl.querySelector("#gateGo");
  if (g) g.focus();
}
/* أي لينك بيفتح حاجة مقفولة والزائر مش داخل → النافذة بدل ما الحاجة تفتح */
document.addEventListener("click", (e) => {
  if (isAuthed()) return;
  const t = e.target;
  const a = t && t.closest ? t.closest('a[href^="#/"]') : null;
  if (!a) return;
  const href = a.getAttribute("href") || "";
  if (/^#\/(l|q|exam)\//.test(href) || href === "#/profile") { e.preventDefault(); showGate(); }
}, true);
window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });
/* Supabase is only needed once the app boots, so it loads after the first paint */
window.NXSupabase = function () {
  if (window.supabase) return Promise.resolve();
  if (window.__nxSbP) return window.__nxSbP;
  window.__nxSbP = new Promise(function (res, rej) {
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js";
    s.crossOrigin = "anonymous";
    s.onload = function () { res(); };
    s.onerror = function () { window.__nxSbP = null; rej(new Error("supabase")); };
    document.head.appendChild(s);
  });
  return window.__nxSbP;
};
/* auth is its own async step: nothing waits on it to paint the page */
async function nxAuthReady() {
  if (sb) return sb;
  if (window.__nxAuthP) return window.__nxAuthP;
  window.__nxAuthP = (async function () {
    try { if (isWeb()) await window.NXSupabase(); } catch (e) {}
    if (!isWeb() || !window.supabase) return null;
    try {
      sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { flowType: "pkce", persistSession: true, detectSessionInUrl: true } });
      const { data } = await sb.auth.getSession();
      user = data.session ? data.session.user : null;
      if (user) { await loadP(); await window.NXCountry?.applyLocale(sb); }
      if (location.search) history.replaceState(null, "", location.pathname + location.hash);
    } catch (e) { sb = null; }
    return sb;
  })();
  return window.__nxAuthP;
}
function hasStoredSession() {
  try { for (var i = 0; i < localStorage.length; i++) { if (/^sb-.*-auth-token/.test(localStorage.key(i) || "")) return true; } } catch (e) {}
  return false;
}
function authCallback() {
  return /[?&](code|error|error_description)=/.test(location.search) || /#.*(access_token|refresh_token|error)=/.test(location.hash);
}
async function init() {
  if (NX_TEST) {
    user = { id: "nx-test", email: "test@local", user_metadata: { full_name: "حساب اختبار" } };
    try { const r = JSON.parse(localStorage.getItem("nx_test_p") || "null"); if (r) mergeP(r); } catch (e) {}
    P.name = P.name || "حساب اختبار";
    try { await window.NXSupabase(); } catch (e) {}
    try { sb = window.supabase ? window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }) : null; } catch (e) { sb = null; }
    await window.NXCountry?.applyLocale(sb);
    route();
    if (window.NXBootHide) window.NXBootHide();
    return;
  }
  /* a visitor with no stored session paints at once: the auth round-trip loads after the page is idle */
  if (isWeb() && !hasStoredSession() && !authCallback()) {
    route();
    if (window.NXBootHide) window.NXBootHide();
    var late = function () { nxAuthReady().then(function () { if (user) route(); }).catch(function () {}); };
    if (window.requestIdleCallback) requestIdleCallback(late, { timeout: 4000 }); else setTimeout(late, 2000);
    return;
  }
  await nxAuthReady();
  route();
  if (window.NXBootHide) window.NXBootHide();
}
/* init runs after course extensions load */

/* footer */
(function () {
  const f = document.createElement("footer");
  f.className = "site-foot";
  f.textContent = "Bebo Tech - جميع الحقوق محفوظة";
  document.body.appendChild(f);
})();


/* ---------- قائمة الهامبرجر ---------- */
(function () {
  const wrap = document.createElement("div");
  wrap.innerHTML = '<div class="nxb-scrim" id="nxbScrim" hidden></div>' +
    '<div class="nxb-menu" id="nxMenu" role="dialog" aria-modal="true" aria-label="القائمة" hidden>' +
      '<div class="nxb-head"><i></i>Nexora</div>' +
      '<a class="nxb-mi" id="nxbHome" href="#/">الرئيسية<svg class="nxb-ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></a>' +
      '<a class="nxb-mi" id="nxbCourses" href="#/">الكورسات<svg class="nxb-ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></a>' +
      '<a class="nxb-mi" id="nxbProfile" href="#/profile">حسابك<svg class="nxb-ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></a>' +
      '<div class="nxb-sep"></div>' +
      '<div class="nxb-mi nxb-theme" id="nxbTheme"><span class="nxb-tl">الوضع الفاتح</span><label id="nxThemeBtn" title="الوضع الفاتح / الغامق"><input type="checkbox" id="nxThemeToggle" aria-label="الوضع الغامق"><svg viewBox="0 0 69.667 44" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg"><g transform="translate(3.5 3.5)" data-name="Component 15 – 1" id="nxTGroup"><g filter="url(#nxTContainer)" transform="matrix(1, 0, 0, 1, -3.5, -3.5)"><rect fill="#83cbd8" transform="translate(3.5 3.5)" rx="17.5" height="35" width="60.667" data-name="container" id="nxTContainer"></rect></g><g transform="translate(2.333 2.333)" id="nxTButton"><g data-name="sun" id="nxTSun"><g filter="url(#sun-outer)" transform="matrix(1, 0, 0, 1, -5.83, -5.83)"><circle fill="#f8e664" transform="translate(5.83 5.83)" r="15.167" cy="15.167" cx="15.167" data-name="sun-outer" id="nxTSunOuter"></circle></g><g filter="url(#nxTSun)" transform="matrix(1, 0, 0, 1, -5.83, -5.83)"><path fill="rgba(246,254,247,0.29)" transform="translate(9.33 9.33)" d="M11.667,0A11.667,11.667,0,1,1,0,11.667,11.667,11.667,0,0,1,11.667,0Z" data-name="sun" id="nxTSunDisc"></path></g><circle fill="#fcf4b9" transform="translate(8.167 8.167)" r="7" cy="7" cx="7" id="nxTSunInner"></circle></g><g data-name="moon" id="nxTMoon"><g filter="url(#nxTMoon)" transform="matrix(1, 0, 0, 1, -31.5, -5.83)"><circle fill="#cce6ee" transform="translate(31.5 5.83)" r="15.167" cy="15.167" cx="15.167" data-name="moon" id="nxTMoonDisc"></circle></g><g fill="#a6cad0" transform="translate(-24.415 -1.009)" id="nxTPatches"><circle transform="translate(43.009 4.496)" r="2" cy="2" cx="2"></circle><circle transform="translate(39.366 17.952)" r="2" cy="2" cx="2" data-name="patch"></circle><circle transform="translate(33.016 8.044)" r="1" cy="1" cx="1" data-name="patch"></circle><circle transform="translate(51.081 18.888)" r="1" cy="1" cx="1" data-name="patch"></circle><circle transform="translate(33.016 22.503)" r="1" cy="1" cx="1" data-name="patch"></circle><circle transform="translate(50.081 10.53)" r="1.5" cy="1.5" cx="1.5" data-name="patch"></circle></g></g></g><g filter="url(#nxTCloud)" transform="matrix(1, 0, 0, 1, -3.5, -3.5)"><path fill="#fff" transform="translate(-3466.47 -160.94)" d="M3512.81,173.815a4.463,4.463,0,0,1,2.243.62.95.95,0,0,1,.72-1.281,4.852,4.852,0,0,1,2.623.519c.034.02-.5-1.968.281-2.716a2.117,2.117,0,0,1,2.829-.274,1.821,1.821,0,0,1,.854,1.858c.063.037,2.594-.049,3.285,1.273s-.865,2.544-.807,2.626a12.192,12.192,0,0,1,2.278.892c.553.448,1.106,1.992-1.62,2.927a7.742,7.742,0,0,1-3.762-.3c-1.28-.49-1.181-2.65-1.137-2.624s-1.417,2.2-2.623,2.2a4.172,4.172,0,0,1-2.394-1.206,3.825,3.825,0,0,1-2.771.774c-3.429-.46-2.333-3.267-2.2-3.55A3.721,3.721,0,0,1,3512.81,173.815Z" data-name="cloud" id="nxTCloud"></path></g><g fill="#def8ff" transform="translate(3.585 1.325)" id="nxTStars"><path transform="matrix(-1, 0.017, -0.017, -1, 24.231, 3.055)" d="M.774,0,.566.559,0,.539.458.933.25,1.492l.485-.361.458.394L1.024.953,1.509.592.943.572Z"></path><path transform="matrix(-0.777, 0.629, -0.629, -0.777, 23.185, 12.358)" d="M1.341.529.836.472.736,0,.505.46,0,.4.4.729l-.231.46L.605.932l.4.326L.9.786Z" data-name="star"></path><path transform="matrix(0.438, 0.899, -0.899, 0.438, 23.177, 29.735)" d="M.015,1.065.475.9l.285.365L.766.772l.46-.164L.745.494.751,0,.481.407,0,.293.285.658Z" data-name="star"></path><path transform="translate(12.677 0.388) rotate(104)" d="M1.161,1.6,1.059,1,1.574.722.962.607.86,0,.613.572,0,.457.446.881.2,1.454l.516-.274Z" data-name="star"></path><path transform="matrix(-0.07, 0.998, -0.998, -0.07, 11.066, 15.457)" d="M.873,1.648l.114-.62L1.579.945,1.03.62,1.144,0,.706.464.157.139.438.7,0,1.167l.592-.083Z" data-name="star"></path><path transform="translate(8.326 28.061) rotate(11)" d="M.593,0,.638.724,0,.982l.7.211.045.724.36-.64.7.211L1.342.935,1.7.294,1.063.552Z" data-name="star"></path><path transform="translate(5.012 5.962) rotate(172)" d="M.816,0,.5.455,0,.311.323.767l-.312.455.516-.215.323.456L.827.911,1.343.7.839.552Z" data-name="star"></path><path transform="translate(2.218 14.616) rotate(169)" d="M1.261,0,.774.571.114.3.487.967,0,1.538.728,1.32l.372.662.047-.749.728-.218L1.215.749Z" data-name="star"></path></g></g></svg></label></div>' +
      '<button class="nxb-mi nxb-out" id="nxbLogout" type="button">تسجيل خروج</button>' +
    '</div>';
  while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
  const menu = document.getElementById("nxMenu"), scrim = document.getElementById("nxbScrim");
  let lastFocus = null, closeT = null;

  function isOpen() { return menu.classList.contains("on"); }
  function open() {
    const b = document.getElementById("nxBurger");
    const own = fieldOf(P.field);
    document.getElementById("nxbCourses").setAttribute("href", own ? "#/f/" + own.id : "#/");
    const nxl = document.getElementById("nxbLogout"); if (nxl) nxl.style.display = isAuthed() ? "" : "none";
    lastFocus = document.activeElement;
    clearTimeout(closeT);
    menu.hidden = false; scrim.hidden = false;
    void menu.offsetHeight;            /* flush styles so the slide transition runs */
    menu.classList.add("on"); scrim.classList.add("on");
    if (b) b.setAttribute("aria-expanded", "true");
    const first = menu.querySelector(".nxb-mi");
    if (first) first.focus();
  }
  function close() {
    const b = document.getElementById("nxBurger");
    menu.classList.remove("on"); scrim.classList.remove("on");
    if (b) b.setAttribute("aria-expanded", "false");
    closeT = setTimeout(function () { if (!isOpen()) { menu.hidden = true; scrim.hidden = true; } }, 300);
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus();
  }

  const themeBtn = menu.querySelector("#nxThemeToggle");
  function themeSync() {
    const light = document.documentElement.classList.contains("light");
    if (themeBtn) { themeBtn.checked = !light; themeBtn.setAttribute("aria-label", light ? "الوضع الغامق" : "الوضع الفاتح"); }
    const tl = menu.querySelector(".nxb-tl"); if (tl) tl.textContent = light ? "الوضع الغامق" : "الوضع الفاتح";
    const mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.setAttribute("content", light ? "#f6f7f9" : "#000");
  }
  if (themeBtn) themeBtn.addEventListener("change", function () {
    const light = !themeBtn.checked;
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    if (!reduce) {
      root.classList.add("nx-theming");
      clearTimeout(window.__nxThemeT);
      window.__nxThemeT = setTimeout(function () { root.classList.remove("nx-theming"); }, 780);
    }
    if (!reduce) {
      const fx = document.createElement("div");
      fx.className = "nx-theme-fx " + (light ? "to-light" : "to-dark");
      fx.innerHTML = '<i class="nx-fx-sun"></i><i class="nx-fx-moon"></i>';
      document.body.appendChild(fx);
      setTimeout(function () { if (fx.parentNode) fx.parentNode.removeChild(fx); }, 820);
    }
    root.classList.toggle("light", light);
    try { localStorage.setItem("nx_theme", light ? "light" : "dark"); } catch (e) {}
    themeSync();
  const themeRow = menu.querySelector("#nxbTheme");
  if (themeRow) ["click", "mousedown", "touchstart"].forEach(function (ev) { themeRow.addEventListener(ev, function (e) { e.stopPropagation(); }, true); });
  });
  themeSync();

  document.addEventListener("click", function (e) {
    const t = e.target;
    if (t.closest && t.closest("#nxBurger")) { e.preventDefault(); isOpen() ? close() : open(); return; }
    if (t === scrim) { close(); return; }
    const mi = t.closest && t.closest(".nxb-mi");
    if (mi && menu.contains(mi)) {
      if (mi.id === "nxbLogout") { close(); doLogout(); return; }
      if (mi.id === "nxbTheme") return;
      close();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (!isOpen()) return;
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "Tab") {
      const f = [].slice.call(menu.querySelectorAll(".nxb-mi"));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("hashchange", function () { if (isOpen()) close(); });
  window.nxMenuOpen = open; window.nxMenuClose = close;
})();

/* ---------- السحب للتحديث ---------- */
(function () {
  const pill = document.createElement("div");
  pill.className = "nxp-pill";
  pill.innerHTML = '<span class="nxp-sp"></span><span class="nxp-sr" role="status">جاري التحديث</span>';
  document.body.appendChild(pill);
  const MAXD = 110, THRESH = 70;
  let startY = 0, dist = 0, tracking = false, dragging = false;

  function editable() {
    const el = document.activeElement;
    if (!el) return false;
    const t = el.tagName;
    return t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || el.isContentEditable || !!el.closest("[contenteditable='true']");
  }
  function allowed() {
    const h = location.hash.replace(/^#\/?/, "").split("/")[0];
    if (!(h === "" || h === "f")) return false;   /* app shell only: never the lesson editor */
    if (editable()) return false;
    if (document.getElementById("panel") && document.getElementById("panel").classList.contains("open")) return false;
    return true;
  }
  function hide() {
    dragging = false; dist = 0;
    pill.classList.add("settle");
    pill.classList.remove("on", "ready");
    pill.style.transform = "";
    pill.style.opacity = "";
    setTimeout(function () { pill.classList.remove("settle"); }, 200);
  }
  window.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1 || !allowed() || window.scrollY > 0) { tracking = false; return; }
    startY = e.touches[0].clientY; dist = 0; tracking = true;
  }, { passive: true });
  window.addEventListener("touchmove", function (e) {
    if (!tracking) return;
    if (window.scrollY > 0) { tracking = false; hide(); return; }
    const dy = e.touches[0].clientY - startY;
    if (dy <= 0) { if (dragging) hide(); return; }
    if (e.cancelable) e.preventDefault();          /* replaces the browser's own pull-to-refresh */
    dragging = true;
    dist = Math.min(MAXD, dy * 0.55);              /* resistance */
    pill.classList.add("on");
    pill.classList.toggle("ready", dist >= THRESH);
    pill.style.opacity = String(Math.min(1, dist / 36));
    pill.style.transform = "translate(-50%," + (-52 + dist * 0.55).toFixed(1) + "px)";
    pill.style.setProperty("--rot", (dist * 1.8).toFixed(0) + "deg");
  }, { passive: false });
  window.addEventListener("touchend", function () {
    if (!tracking) return;
    tracking = false;
    if (dist >= THRESH) {
      pill.classList.add("spin");
      pill.style.transform = "translate(-50%,18px)";
      setTimeout(function () { location.reload(); }, 140);
    } else if (dragging) {
      hide();
    }
  }, { passive: true });
  window.addEventListener("touchcancel", function () { tracking = false; hide(); }, { passive: true });
})();
/* the editor is 10KB and only needed on demand: fetch it after the page is idle so its floating button is always there */
window.addEventListener("load", function () {
  var go = function () { try { window.NXLoadEditor(); } catch (e) {} var u = document.createElement("script"); u.src = "autoupdate.js?v=1"; document.head.appendChild(u); };
  if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 4000 }); else setTimeout(go, 2500);
});
