// Usernames: check availability at signup, and sign in with a username (or an email) instead of an email only.
// Accounts still live in Supabase Auth with an email, so existing email sign-in keeps working untouched.
import * as A from "./_auth.js";

export const RESERVED = ["test", "admin", "administrator", "root", "support", "nexora", "bebo", "system", "help"];
// comparison key: fold Arabic letter variants and case so "Abdullah" and "abdullah" are the same name
export function nxKey(v) {
  return String(v || "").normalize("NFKD")
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
    .replace(/\u0649/g, "\u064A")
    .replace(/\u0629/g, "\u0647")
    .replace(/\s+/g, "")
    .toLowerCase();
}
export const NX_SHAPE = /^[\p{L}\p{N}_.]{3,20}$/u;
const clean = (v) => String(v || "").trim().slice(0, 20);

export async function findUser(key) {
  for (let page = 1; page <= 25; page++) {
    const r = await A.sb(`/auth/v1/admin/users?page=${page}&per_page=200`);
    const list = r.ok && r.json ? (Array.isArray(r.json) ? r.json : r.json.users) : null;
    if (!Array.isArray(list)) return null;
    const hit = list.find((u) => {
      const m = (u && u.user_metadata) || {};
      return nxKey(m.username_key || m.username) === key;
    });
    if (hit) return hit;
    if (list.length < 200) return null;
  }
  return null;
}

export default async function handler(req, res) {
  if (!A.cors(req, res)) return;
  const b = A.bodyOf(req);
  const action = b.action === "login" ? "login" : "check";
  const ip = A.ipOf(req);
  if (A.ipLimited(ip, "user-" + action, action === "login" ? 30 : 20, 3600 * 1000)) return res.status(429).json({ error: "rate" });

  if (action === "check") {
    const username = clean(b.username);
    const key = nxKey(username);
    if (!NX_SHAPE.test(username)) return res.status(200).json({ ok: false, error: "shape" });
    if (RESERVED.includes(key)) return res.status(200).json({ ok: false, error: "reserved" });
    const holder = await findUser(key);
    // the same person re-submitting their own pending signup is not a collision
    if (holder && A.norm(holder.email) !== A.norm(b.email)) return res.status(200).json({ ok: false, error: "taken" });
    return res.status(200).json({ ok: true });
  }

  // login: user may be a username or an email
  const user = String(b.user || "").trim().slice(0, 200);
  const password = String(b.password || "");
  if (!user || password.length < 6 || password.length > 72) return res.status(400).json({ ok: false, error: "input" });
  let email = A.norm(user);
  if (!A.validEmail(email)) {
    const u = await findUser(nxKey(user));
    const meta = u && u.user_metadata;
    email = A.norm((meta && meta.email) || (u && u.email) || "");
    if (!A.validEmail(email)) return res.status(200).json({ ok: false, error: "invalid" });
  }
  const r = await fetch((process.env.SB_URL || "https://dyuhpapzvwoelzlnjddn.supabase.co") + "/auth/v1/token?grant_type=password", {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: process.env.SB_ANON_KEY || process.env.SB_SERVICE_KEY || "" },
    body: JSON.stringify({ email, password }),
  });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || !j.access_token) return res.status(200).json({ ok: false, error: "invalid" });
  return res.status(200).json({ ok: true, access_token: j.access_token, refresh_token: j.refresh_token, expires_in: j.expires_in });
}
