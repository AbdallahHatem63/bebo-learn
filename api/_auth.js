// Shared helpers for the email-code auth functions. Secrets live in environment variables only.
import crypto from "crypto";
const dec = (s) => Buffer.from(s, "base64").toString("utf8");
const ALLOWED = ["https://abdallahhatem63.github.io"];
const SB_URL = process.env.SB_URL || "https://dyuhpapzvwoelzlnjddn.supabase.co";
const SB_SERVICE = process.env.SB_SERVICE_KEY;
const PEPPER = process.env.CODE_SECRET;
const RELAY_URL = process.env.MAIL_RELAY_URL;
const RELAY_SECRET = process.env.MAIL_RELAY_SECRET;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const TTL_MS = 5 * 60 * 1000;
const LADDER = [5 * 60, 15 * 60, 60 * 60, 6 * 3600, 24 * 3600]; // lockout seconds after 5 wrong tries: 5m, 15m, 1h, 6h, 24h (holds at 24h)
const MAX_ATTEMPTS = 5;
const MAX_SENDS_PER_HOUR = 3;
const COOLDOWN_MS = 60 * 1000;
const DAILY_CAP = 90;

const hmac = (s) => crypto.createHmac("sha256", PEPPER).update(s).digest("hex");
const norm = (e) => String(e || "").trim().toLowerCase();
const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length <= 200;
function makeCode() { let c = ""; for (let i = 0; i < 6; i++) c += ALPHABET[crypto.randomInt(ALPHABET.length)]; return c; }
const normCode = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const safeEq = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const ipOf = (req) => (req.headers["x-vercel-forwarded-for"] || req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";

const mem = new Map();
function ipLimited(ip, key, max, windowMs) {
  const now = Date.now(), k = key + ":" + ip;
  const arr = (mem.get(k) || []).filter((t) => now - t < windowMs); arr.push(now); mem.set(k, arr);
  if (mem.size > 5000) mem.clear();
  return arr.length > max;
}

let lastErr = null;
const getLast = () => lastErr;
async function sb(path, opts = {}) {
  const r = await fetch(SB_URL + path, {
    ...opts,
    headers: { apikey: SB_SERVICE, ...(String(SB_SERVICE).startsWith("sb_") ? {} : { Authorization: "Bearer " + SB_SERVICE }), "Content-Type": "application/json", Prefer: "return=representation", ...(opts.headers || {}) },
  });
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
  if (!r.ok) lastErr = { p: path.split("?")[0], s: r.status, m: t.slice(0, 160) };
  return { ok: r.ok, status: r.status, json: j };
}
const userState = async (email) => { const r = await sb("/rest/v1/rpc/nx_user_state", { method: "POST", body: JSON.stringify({ p_email: email }) }); return r.ok && r.json && r.json[0] ? r.json[0] : null; };

function cors(req, res) {
  const origin = req.headers.origin || "";
  const ok = ALLOWED.includes(origin);
  if (ok) { res.setHeader("Access-Control-Allow-Origin", origin); res.setHeader("Vary", "Origin"); res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS"); res.setHeader("Access-Control-Allow-Headers", "Content-Type"); }
  res.setHeader("Cache-Control", "no-store"); res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method === "OPTIONS") { res.status(ok ? 204 : 403).end(); return false; }
  if (!ok) { res.status(403).json({ error: "origin" }); return false; }
  if (req.method !== "POST") { res.status(405).json({ error: "method" }); return false; }
  if (!SB_SERVICE || !PEPPER || !RELAY_URL || !RELAY_SECRET) { res.status(500).json({ error: "not_configured" }); return false; }
  return true;
}
function bodyOf(req) { let b = req.body; if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = null; } } return b && typeof b === "object" ? b : {}; }

const LOGO = "https://bebo-learn.vercel.app/api/logo";
function mailContent(purpose, code) {
  const reset = purpose === "reset";
  const subject = reset ? code + " هو رمز استعادة حسابك في نيكسورا" : code + " هو رمز تأكيد حسابك في نيكسورا";
  const head = reset ? "استعادة كلمة السر" : "تأكيد عنوان البريد الإلكتروني هذا";
  const lead = reset ? "لمساعدتك على استعادة حسابك، اكتب الرمز التالي في نيكسورا وبعدها تقدر تحط كلمة سر جديدة." : "لمساعدتنا على تأكيد هويتك، يجب علينا التحقق من عنوان بريدك الإلكتروني.";
  const unexpected = reset ? "لم تطلب استعادة كلمة السر؟" : "ألم تتوقع هذا؟";
  const unexpectedBody = reset ? "إذا لم تطلب ذلك فتجاهل هذه الرسالة، ولن يتغير شيء في حسابك. وطالما أنك لا تشارك هذا الرمز مع أي شخص، فحسابك بخير." : "إذا تلقيت هذا البريد الإلكتروني ولكنك لم تحاول تأكيد هويتك، فمن المحتمل أن شخصًا ما يحاول اختراق حسابك. وطالما أنك لا تشارك هذا الرمز مع أي شخص، لن تحتاج إلى اتخاذ أي خطوات إضافية.";
  const spaced = code.split("").join(" ");
  const html = `<!doctype html><html lang="ar" dir="rtl"><body style="margin:0;background:#ffffff;font-family:Tahoma,Arial,sans-serif;color:#1c1e21">
<div style="max-width:420px;margin:0 auto;padding:28px 16px;text-align:right" dir="rtl">
<div style="text-align:center"><img src="${LOGO}" width="56" height="56" alt="نيكسورا" style="border-radius:14px;display:inline-block"><div style="font-size:18px;font-weight:bold;margin-top:8px;color:#1c1e21">نيكسورا <span style="font-weight:normal;color:#8d949e">Nexora</span></div></div>
<hr style="border:0;border-top:1px solid #dddfe2;margin:18px 0 22px">
<div style="font-size:15px;font-weight:bold;margin-bottom:14px">${head}</div>
<div style="font-size:14px;margin-bottom:8px">مرحبًا،</div>
<div style="font-size:14px;line-height:1.7;margin-bottom:18px">${lead}</div>
<div style="background:#e7f3ff;border:1px solid #1877f2;border-radius:8px;text-align:center;padding:14px 0;font-size:24px;font-weight:bold;letter-spacing:4px;font-family:Consolas,'Courier New',monospace;direction:ltr;color:#1c1e21">${spaced}</div>
<div style="font-size:11px;color:#8d949e;text-align:center;margin:8px 0 20px">لا تشارك هذا الرمز مع أي شخص. صالح لمدة 5 دقائق.</div>
<div style="font-size:13px;line-height:1.7"><b>إذا طلب شخص ما هذا الرمز</b><br>لا تشارك هذا الرمز مع أي شخص، حتى لو ادعى أنه يعمل لحساب نيكسورا أو بيبو تك، فقد تكون تلك محاولة لاختراق حسابك.</div>
<div style="font-size:13px;line-height:1.7;margin-top:14px"><b>${unexpected}</b><br>${unexpectedBody}</div>
<div style="font-size:13px;margin-top:18px">شكرًا،<br>أمان نيكسورا</div>
<hr style="border:0;border-top:1px solid #dddfe2;margin:22px 0 10px">
<div style="font-size:11px;color:#8d949e;line-height:1.6">نيكسورا. بيبو تك، فريق الدعم. إذا لم تتأكد أن هذه الرسالة من نيكسورا فتجاهلها ولا تشارك الرمز.</div>
</div></body></html>`;
  const text = `${head}\n\nالرمز: ${code}\nصالح لمدة 5 دقائق. لا تشارك هذا الرمز مع أي شخص، حتى لو ادعى أنه يعمل لحساب نيكسورا أو بيبو تك.\n\nأمان نيكسورا`;
  return { subject, html, text };
}
// Seconds left on the lockout for this email+purpose, derived from codes burned by 5 wrong tries (last 7 days). Persistent, so a reload or a resend never shortens it.
async function lockLeft(email, purpose) {
  const since = new Date(Date.now() - 7 * 86400 * 1000).toISOString();
  const r = await sb(`/rest/v1/auth_codes?select=used_at&email=eq.${encodeURIComponent(email)}&purpose=eq.${purpose}&attempts=gte.${MAX_ATTEMPTS}&used_at=gte.${encodeURIComponent(since)}&order=used_at.desc`);
  if (!r.ok || !r.json || !r.json.length) return 0;
  const wait = LADDER[Math.min(r.json.length, LADDER.length) - 1];
  return Math.max(0, Math.ceil((new Date(r.json[0].used_at).getTime() + wait * 1000 - Date.now()) / 1000));
}
async function sendMail(to, purpose, code) {
  const m = mailContent(purpose, code);
  try {
    const r = await fetch(RELAY_URL, { method: "POST", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret: RELAY_SECRET, to, name: "نيكسورا", subject: m.subject, html: m.html, text: m.text }) });
    const j = await r.json().catch(() => null);
    return !!(r.ok && j && j.ok);
  } catch (e) { return false; }
}
export { getLast, sb, userState, cors, bodyOf, norm, validEmail, makeCode, normCode, hmac, safeEq, ipOf, ipLimited, sendMail, lockLeft, LADDER, TTL_MS, MAX_ATTEMPTS, MAX_SENDS_PER_HOUR, COOLDOWN_MS, DAILY_CAP, crypto };
