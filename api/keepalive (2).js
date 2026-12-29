// Server-side keepalive: runs one real database query with the server key.
// The key stays in the Vercel environment (SB_SERVICE_KEY); nothing secret is in this repo.
const SB_URL = process.env.SB_URL || "https://dyuhpapzvwoelzlnjddn.supabase.co";
const SB_SERVICE = process.env.SB_SERVICE_KEY;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (!SB_SERVICE) return res.status(500).json({ ok: false, error: "not_configured" });
  const started = Date.now();
  const key = String(SB_SERVICE);
  const headers = { apikey: key, Prefer: "count=exact", "Range-Unit": "items", Range: "0-0" };
  // New-style publishable/secret keys go in apikey only; a legacy JWT key also needs the bearer header.
  if (!key.startsWith("sb_")) headers.Authorization = "Bearer " + key;
  try {
    const r = await fetch(SB_URL + "/rest/v1/progress?select=user_id&limit=1", {
      headers,
      signal: AbortSignal.timeout(8000),
    });
    const range = r.headers.get("content-range") || "";
    if (!r.ok) {
      const body = await r.text();
      return res.status(502).json({ ok: false, status: r.status, error: "query_failed", detail: body.slice(0, 120), at: new Date().toISOString() });
    }
    return res.status(200).json({ ok: true, status: r.status, count: range.split("/")[1] || null, ms: Date.now() - started, at: new Date().toISOString() });
  } catch (e) {
    return res.status(502).json({ ok: false, error: "unreachable", at: new Date().toISOString() });
  }
}
