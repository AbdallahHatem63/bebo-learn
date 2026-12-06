// Starts signup or password reset: creates the account (signup), makes a code, stores only its hash, emails it.
// Signup also saves the chosen country into app_metadata (service-key only, so the 30-day change rule in country.js can't be bypassed from the browser).
import * as A from "./_auth.js";
import { validCountry } from "./_countries.js";
import { nxKey, NX_SHAPE, RESERVED, findUser } from "./auth-user.js";
// Writes the signup country into app_metadata without touching the sign-in providers stored there. No country_changed_at here:
// the 30-day clock starts from the first change in account settings, so a wrong pick at signup can still be fixed once.
async function saveCountry(id, cc) {
  if (!cc) return true;
  const g = await A.sb("/auth/v1/admin/users/" + id, { method: "GET" });
  if (!g.ok || !g.json) return false;
  const base = g.json.app_metadata && typeof g.json.app_metadata === "object" ? g.json.app_metadata : {};
  const p = await A.sb("/auth/v1/admin/users/" + id, { method: "PUT", body: JSON.stringify({ app_metadata: { ...base, country: cc } }) });
  return p.ok;
}
export default async function handler(req, res) {
  if (!A.cors(req, res)) return;
  const b = A.bodyOf(req);
  const purpose = b.purpose === "reset" ? "reset" : "signup";
  const email = A.norm(b.email);
  if (!A.validEmail(email)) return res.status(400).json({ error: "email" });
  const ip = A.ipOf(req);
  if (A.ipLimited(ip, "start", 8, 3600 * 1000)) return res.status(429).json({ error: "rate" });

  const lk = await A.lockLeft(email, purpose);
  if (lk > 0) return res.status(429).json({ error: "locked", wait: lk });
  const st = await A.userState(email);
  let proceed = true;
  if (purpose === "signup") {
    const password = String(b.password || "");
    const first = String(b.first || "").trim().slice(0, 30), last = String(b.last || "").trim().slice(0, 30);
    if (password.length < 6 || password.length > 72 || !first || !last) return res.status(400).json({ error: "input" });
    const username = String(b.username || "").trim().slice(0, 20);
    if (!NX_SHAPE.test(username)) return res.status(400).json({ error: "username" });
    const ukey = nxKey(username);
    if (RESERVED.includes(ukey)) return res.status(409).json({ error: "reserved" });
    const holder = await findUser(ukey);
    if (holder && (!st || holder.id !== st.id)) return res.status(409).json({ error: "taken" });
    const meta = { full_name: (first + " " + last).trim(), first_name: first, last_name: last, username, username_key: ukey };
    const country = String(b.country || "").trim().toUpperCase();
    if (country && !validCountry(country)) return res.status(400).json({ error: "country" });
    if (st && st.confirmed) return res.status(409).json({ error: "exists" });
    if (st) {
      const u = await A.sb("/auth/v1/admin/users/" + st.id, { method: "PUT", body: JSON.stringify({ password, user_metadata: meta }) });
      if (!u.ok) return res.status(500).json({ error: "server" });
      if (!(await saveCountry(st.id, country))) return res.status(500).json({ error: "server" });
    } else {
      const u = await A.sb("/auth/v1/admin/users", { method: "POST", body: JSON.stringify({ email, password, email_confirm: false, user_metadata: meta }) });
      if (!u.ok) return res.status(u.status === 422 ? 409 : 500).json({ error: u.status === 422 ? "exists" : "server" });
      const uid = u.json && u.json.id;
      if (!uid || !(await saveCountry(uid, country))) return res.status(500).json({ error: "server" });
    }
  } else {
    proceed = !!(st && st.confirmed); // never reveal whether the email has an account
  }
  if (!proceed) return res.status(200).json({ ok: true, ttl: 300 });

  const now = Date.now();
  const hourAgo = new Date(now - 3600 * 1000).toISOString();
  const recent = await A.sb(`/rest/v1/auth_codes?select=created_at&email=eq.${encodeURIComponent(email)}&created_at=gte.${encodeURIComponent(hourAgo)}&order=created_at.desc`);
  if (!recent.ok) return res.status(500).json({ error: "server" });
  const rows = recent.json || [];
  if (rows.length >= A.MAX_SENDS_PER_HOUR) return res.status(429).json({ error: "resend_limit", wait: Math.max(60, 3600 - Math.floor((now - new Date(rows[A.MAX_SENDS_PER_HOUR - 1].created_at).getTime()) / 1000)), message: "طلبت أكواد كتير، جرّب بعد شوية." });
  if (rows[0] && now - new Date(rows[0].created_at).getTime() < A.COOLDOWN_MS) { const w = Math.ceil((A.COOLDOWN_MS - (now - new Date(rows[0].created_at).getTime())) / 1000); return res.status(429).json({ error: "cooldown", wait: w, message: "استنى " + w + " ثانية قبل ما تطلب كود جديد." }); }
  const dayAgo = new Date(now - 24 * 3600 * 1000).toISOString();
  const cnt = await A.sb(`/rest/v1/auth_codes?select=id&created_at=gte.${encodeURIComponent(dayAgo)}`, { headers: { Range: "0-999", Prefer: "count=exact" } });
  if (cnt.ok && (cnt.json || []).length >= A.DAILY_CAP) return res.status(503).json({ error: "daily_cap" });

  const code = A.makeCode();
  const id = A.crypto.randomUUID();
  const ins = await A.sb("/rest/v1/auth_codes", { method: "POST", body: JSON.stringify({ id, email, purpose, code_hash: A.hmac(`${id}|${email}|${purpose}|${code}`), expires_at: new Date(now + A.TTL_MS).toISOString(), ip_hash: A.hmac("ip|" + ip).slice(0, 16) }) });
  if (!ins.ok) return res.status(500).json({ error: "server" });
  // invalidate older codes for this email and purpose
  await A.sb(`/rest/v1/auth_codes?email=eq.${encodeURIComponent(email)}&purpose=eq.${purpose}&id=neq.${id}&used_at=is.null`, { method: "PATCH", body: JSON.stringify({ used_at: new Date().toISOString() }) });
  const sent = await A.sendMail(email, purpose, code);
  if (!sent) return res.status(502).json({ error: "mail" });
  return res.status(200).json({ ok: true, ttl: 300 });
}
