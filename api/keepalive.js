// Server-side keepalive: runs one real database query with the server key.
// The key stays in the Vercel environment (SB_SERVICE_KEY); nothing secret is in this repo.
const SB_URL = process.env.SB_URL || "https://dyuhpapzvwoelzlnjddn.supabase.co";
const SB_SERVICE = process.env.SB_SERVICE_KEY;
// Tables this server key is allowed to read; the first one that answers is enough.
const TABLES = ["auth_codes", "progress"];

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (!SB_SERVICE) return res.status(500).json({ ok: false, error: "not_configured" });
  const started = Date.now();
  const key = String(SB_SERVICE);
  const headers = { apikey: key, Prefer: "count=exact", "Range-Unit": "items", Range: "0-0" };
  // New-style sb_ keys go in apikey only; a legacy JWT key also needs the bearer header.
  if (!key.startsWith("sb_")) headers.Authorization = "Bearer " + key;
  const tried = [];
  for (const table of TABLES) {
    try {
      const r = await fetch(SB_URL + "/rest/v1/" + table + "?select=*&limit=1", { headers, signal: AbortSignal.timeout(8000) });
      const range = r.headers.get("content-range") || "";
      tried.push({ table, status: r.status });
      if (r.ok) {
        return res.status(200).json({ ok: true, table, count: range.split("/")[1] || null, ms: Date.now() - started, at: new Date().toISOString() });
      }
    } catch (e) {
      tried.push({ table, status: 0 });
    }
  }
  return res.status(502).json({ ok: false, error: "query_failed", tried, at: new Date().toISOString() });
}
