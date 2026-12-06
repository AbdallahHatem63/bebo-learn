// Country settings: read and change the signed-in user's country.
// The 30-day change window is enforced here on the server (Supabase app_metadata), not in the browser:
// app_metadata is writable only with the service key, so a user cannot reset their own clock.
import * as A from "./_auth.js";
import { validCountry } from "./_countries.js";

const SB_URL = process.env.SB_URL || "https://dyuhpapzvwoelzlnjddn.supabase.co";
const SB_SERVICE = process.env.SB_SERVICE_KEY;
const WINDOW_MS = 30 * 24 * 3600 * 1000; // one change every 30 days

// Identifies the caller from their Supabase session token (the same JWT the site already holds after login).
async function tokenUser(req) {
  const t = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
  if (!t) return null;
  try {
    const r = await fetch(SB_URL + "/auth/v1/user", { headers: { apikey: SB_SERVICE, Authorization: "Bearer " + t } });
    if (!r.ok) return null;
    const j = await r.json();
    return j && j.id ? j : null;
  } catch (e) { return null; }
}

function shape(meta, now) {
  const country = typeof meta.country === "string" ? meta.country : null;
  const changedAt = meta.country_changed_at ? new Date(meta.country_changed_at).getTime() : 0;
  const next = changedAt ? changedAt + WINDOW_MS : 0;
  return {
    ok: true,
    country,
    changed_at: changedAt ? new Date(changedAt).toISOString() : null,
    can_change: !next || now >= next,
    next_allowed: next ? new Date(next).toISOString() : null,
  };
}

export default async function handler(req, res) {
  if (!A.cors(req, res)) return;
  const ip = A.ipOf(req);
  if (A.ipLimited(ip, "country", 30, 3600 * 1000)) return res.status(429).json({ error: "rate" });
  const u = await tokenUser(req);
  if (!u) return res.status(401).json({ error: "auth" });
  const b = A.bodyOf(req);
  const meta = u.app_metadata && typeof u.app_metadata === "object" ? u.app_metadata : {};
  const now = Date.now();

  if (b.action === "set") {
    const cc = String(b.country || "").trim().toUpperCase();
    if (!validCountry(cc)) return res.status(400).json({ error: "country" });
    const cur = shape(meta, now);
    if (!cur.can_change) return res.status(429).json({ ...cur, ok: false, error: "cooldown" });
    // app_metadata is replaced wholesale by a PUT, and it carries the sign-in providers, so merge first.
    const g = await A.sb("/auth/v1/admin/users/" + u.id, { method: "GET" });
    if (!g.ok || !g.json) return res.status(500).json({ error: "server" });
    const base = g.json.app_metadata && typeof g.json.app_metadata === "object" ? g.json.app_metadata : {};
    const merged = { ...base, country: cc, country_changed_at: new Date(now).toISOString() };
    const p = await A.sb("/auth/v1/admin/users/" + u.id, { method: "PUT", body: JSON.stringify({ app_metadata: merged }) });
    if (!p.ok) return res.status(500).json({ error: "server" });
    return res.status(200).json({ ...shape(merged, now), just_saved: true });
  }

  return res.status(200).json(shape(meta, now));
}
