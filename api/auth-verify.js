// Checks a code. signup: confirms the account. reset: returns a one-time grant, then step "setpw" sets the password.
import * as A from "./_auth.js";
async function latest(email, purpose) {
  const r = await A.sb(`/rest/v1/auth_codes?select=*&email=eq.${encodeURIComponent(email)}&purpose=eq.${purpose}&used_at=is.null&order=created_at.desc&limit=1`);
  return r.ok && r.json && r.json[0] ? r.json[0] : null;
}
export default async function handler(req, res) {
  if (!A.cors(req, res)) return;
  const b = A.bodyOf(req);
  const purpose = b.purpose === "reset" ? "reset" : "signup";
  const email = A.norm(b.email);
  if (!A.validEmail(email)) return res.status(400).json({ error: "email" });
  const ip = A.ipOf(req);
  if (A.ipLimited(ip, "verify", 20, 3600 * 1000)) return res.status(429).json({ error: "rate" });
  const row = await latest(email, purpose);
  if (b.step === "status") {
    const wait = await A.lockLeft(email, purpose);
    const ttl = row && !row.verified_at ? Math.max(0, Math.ceil((new Date(row.expires_at).getTime() - Date.now()) / 1000)) : 0;
    return res.status(200).json({ ok: true, wait, ttl });
  }
  const nowIso = () => new Date().toISOString();

  if (b.step === "setpw") {
    const pw = String(b.password || "");
    if (pw.length < 6 || pw.length > 72) return res.status(400).json({ error: "input" });
    if (purpose !== "reset" || !row || !row.verified_at || !row.grant_hash || new Date(row.expires_at) < new Date()) return res.status(400).json({ error: "expired" });
    if (!A.safeEq(A.hmac("grant|" + String(b.grant || "")), row.grant_hash)) return res.status(400).json({ error: "wrong" });
    const st = await A.userState(email);
    if (!st) return res.status(400).json({ error: "expired" });
    await A.sb(`/rest/v1/auth_codes?id=eq.${row.id}`, { method: "PATCH", body: JSON.stringify({ used_at: nowIso() }) });
    const u = await A.sb("/auth/v1/admin/users/" + st.id, { method: "PUT", body: JSON.stringify({ password: pw, email_confirm: true }) });
    return u.ok ? res.status(200).json({ ok: true }) : res.status(500).json({ error: "server" });
  }

  const code = A.normCode(b.code);
  const lw = await A.lockLeft(email, purpose);
  if (lw > 0) return res.status(429).json({ error: "locked", wait: lw });
  if (!row || row.verified_at || new Date(row.expires_at) < new Date()) return res.status(400).json({ error: "expired" });
  const attempts = row.attempts + 1;
  const good = code.length === 6 && A.safeEq(A.hmac(`${row.id}|${email}|${purpose}|${code}`), row.code_hash);
  if (!good) {
    await A.sb(`/rest/v1/auth_codes?id=eq.${row.id}`, { method: "PATCH", body: JSON.stringify(attempts >= A.MAX_ATTEMPTS ? { attempts, used_at: nowIso() } : { attempts }) });
    if (attempts >= A.MAX_ATTEMPTS) return res.status(429).json({ error: "locked", wait: await A.lockLeft(email, purpose) });
    return res.status(400).json({ error: "wrong", left: Math.max(0, A.MAX_ATTEMPTS - attempts) });
  }
  if (purpose === "signup") {
    const st = await A.userState(email);
    if (!st) return res.status(400).json({ error: "expired" });
    const u = await A.sb("/auth/v1/admin/users/" + st.id, { method: "PUT", body: JSON.stringify({ email_confirm: true }) });
    if (!u.ok) return res.status(500).json({ error: "server" });
    await A.sb(`/rest/v1/auth_codes?id=eq.${row.id}`, { method: "PATCH", body: JSON.stringify({ used_at: nowIso(), verified_at: nowIso(), attempts }) });
    return res.status(200).json({ ok: true });
  }
  const grant = A.crypto.randomBytes(24).toString("hex");
  await A.sb(`/rest/v1/auth_codes?id=eq.${row.id}`, { method: "PATCH", body: JSON.stringify({ verified_at: nowIso(), attempts, grant_hash: A.hmac("grant|" + grant), expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString() }) });
  return res.status(200).json({ ok: true, grant });
}
