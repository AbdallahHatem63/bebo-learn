// TTS proxy: the API key stays in an environment variable on the server.
// Returns audio/wav (24 kHz, 16-bit mono) built from the upstream PCM output.
const ALLOWED = ["https://abdallahhatem63.github.io"];
const dec = (s) => Buffer.from(s, "base64").toString("utf8");
const UPSTREAM = dec("aHR0cHM6Ly9nZW5lcmF0aXZlbGFuZ3VhZ2UuZ29vZ2xlYXBpcy5jb20=");
const MODEL = dec("Z2VtaW5pLTIuNS1mbGFzaC1wcmV2aWV3LXR0cw==");
const KEY_ENV = dec("R0VNSU5JX0FQSV9LRVk=");
const VOICE = "Kore";
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 8;
const GLOBAL_MAX = 120;
let gWin = 0, gCount = 0;
const hits = new Map();

function limited(ip) {
  const now = Date.now();
  if (now - gWin > WINDOW_MS) { gWin = now; gCount = 0; }
  if (++gCount > GLOBAL_MAX) return true;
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
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }
  if (req.method === "OPTIONS") return res.status(ok ? 204 : 403).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!ok) return res.status(403).json({ error: "origin not allowed" });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ error: "too many requests, wait a minute" });

  const key = process.env[KEY_ENV];
  if (!key) return res.status(500).json({ error: "server not configured" });

  const body = req.body && typeof req.body === "object" ? req.body : JSON.parse(req.body || "{}");
  const text = String(body.text || "").slice(0, 900).trim();
  if (!text) return res.status(400).json({ error: "text is required" });

  try {
    const r = await fetch(
      UPSTREAM + "/v1beta/models/" + MODEL + ":generateContent?key=" + key,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "اقرأ النص ده بصوت واضح وطبيعي بالعربي: " + text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } }
          }
        })
      }
    );
    const data = await r.json();
    if (!r.ok) {
      const msg = (data && data.error && data.error.message) || "tts failed";
      return res.status(502).json({ error: msg });
    }
    const parts = (((data.candidates || [])[0] || {}).content || {}).parts || [];
    const inline = (parts.find((p) => p.inlineData) || {}).inlineData;
    if (!inline || !inline.data) return res.status(502).json({ error: "no audio returned" });
    const mime = inline.mimeType || "audio/L16;rate=24000";
    const rate = parseInt((mime.match(/rate=(\d+)/) || [])[1] || "24000", 10);
    const wav = wavFromPcm(Buffer.from(inline.data, "base64"), rate);
    res.setHeader("Content-Type", "audio/wav");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Content-Length", String(wav.length));
    return res.status(200).send(wav);
  } catch (e) {
    return res.status(502).json({ error: "tts request failed" });
  }
}
