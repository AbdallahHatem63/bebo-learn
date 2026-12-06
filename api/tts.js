// TTS proxy: the API key stays in an environment variable on the server.
// Returns audio/wav (24 kHz, 16-bit mono); upstream WAV output is passed through as-is.
const ALLOWED = ["https://abdallahhatem63.github.io", "https://nexora-eg-web.vercel.app", "https://bebo-learn.vercel.app"];
const dec = (s) => Buffer.from(s, "base64").toString("utf8");
const UPSTREAM = dec("aHR0cHM6Ly9nZW5lcmF0aXZlbGFuZ3VhZ2UuZ29vZ2xlYXBpcy5jb20=");
const MODELS = [dec("Z2VtaW5pLTMuOC1mbGFzaC1saXRlLXR0cw=="), dec("Z2VtaW5pLTMuOC1mbGFzaC10dHM=")];
const KEY_ENV = dec("R0VNSU5JX0FQSV9LRVk=");
const SB_URL = process.env.SB_URL || dec("aHR0cHM6Ly9keXVocGFwenZ3b2VsemxuanNkbi5zdXBhYmFzZS5jbw==");
const SB_SERVICE = process.env.SB_SERVICE_KEY;
const NO_SESSION = "السماع متاح للحسابات المسجلة. اعمل حساب أو سجّل دخولك الأول.";

async function sessionUser(req) {
  const t = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
  if (!t || t.length < 20 || !SB_SERVICE) return null;
  try {
    const r = await fetch(SB_URL + "/auth/v1/user", {
      headers: { apikey: SB_SERVICE, Authorization: "Bearer " + t },
      signal: AbortSignal.timeout(4000)
    });
    if (!r.ok) return null;
    const u = await r.json();
    return u && u.id ? u : null;
  } catch (e) { return null; }
}
const UPSTREAM_TIMEOUT_MS = 8000;
const VOICE = "Kore";
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 8;
const GLOBAL_MAX = 120;
let gWin = 0, gCount = 0;
const hits = new Map();

function limited(ip, countGlobal) {
  const now = Date.now();
  if (now - gWin > WINDOW_MS) { gWin = now; gCount = 0; }
  if (countGlobal !== false && ++gCount > GLOBAL_MAX) return true;
  const arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > MAX_PER_WINDOW;
}

function wavFromPcm(pcm, rate) {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(rate, 24);
  header.writeUInt32LE(rate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

export default async function handler(req, res) {
  const origin = req.headers.origin || "";
  const ok = ALLOWED.includes(origin);
  if (ok) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  }
  if (req.method === "OPTIONS") return res.status(ok ? 204 : 403).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!ok) return res.status(403).json({ error: "origin not allowed" });

  const ip = String(req.headers["x-vercel-forwarded-for"] || req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const who = await sessionUser(req);
  if (!who) return res.status(401).json({ error: NO_SESSION, code: "auth" });
  if (limited("ip:" + ip) || limited("u:" + who.id, false)) return res.status(429).json({ error: "too many requests, wait a minute" });

  const key = process.env[KEY_ENV];
  if (!key) return res.status(500).json({ error: "server not configured" });

  const body = req.body && typeof req.body === "object" ? req.body : JSON.parse(req.body || "{}");
  const text = String(body.text || "").slice(0, 900).trim();
  if (!text) return res.status(400).json({ error: "text is required" });

  try {
    let r = null, data = null, lastErr = "tts failed";
    for (const model of MODELS) {
      try {
        r = await fetch(
          UPSTREAM + "/v1beta/models/" + model + ":generateContent?key=" + encodeURIComponent(key),
          {
            method: "POST",
            signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text }] }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } }
              }
            })
          }
        );
        data = await r.json();
      } catch (e) {
        lastErr = (e && e.name === "TimeoutError") ? "tts upstream timeout" : "tts request failed";
        r = null; data = null; continue;
      }
      if (r.ok) break;
      lastErr = String((data && data.error && data.error.message) || ("upstream " + r.status)).slice(0, 200);
      if (r.status !== 429 && r.status !== 503) break;
    }
    if (!r || !r.ok) return res.status(502).json({ error: lastErr });
    const parts = (((data.candidates || [])[0] || {}).content || {}).parts || [];
    const inline = (parts.find((p) => p.inlineData) || {}).inlineData;
    if (!inline || !inline.data) return res.status(502).json({ error: "no audio returned" });
    const raw = Buffer.from(inline.data, "base64");
    const mime = inline.mimeType || "audio/L16;rate=24000";
    const isWav = raw.length > 12 && raw.toString("ascii", 0, 4) === "RIFF";
    const wav = isWav ? raw : wavFromPcm(raw, parseInt((mime.match(/rate=(\d+)/) || [])[1] || "24000", 10));
    res.setHeader("Content-Type", "audio/wav");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Content-Length", String(wav.length));
    return res.status(200).send(wav);
  } catch (e) {
    return res.status(502).json({ error: "tts request failed" });
  }
}
