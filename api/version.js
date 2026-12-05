export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({ ok: true, build: "nx-2026-12-05", tts: "3.8" });
}
