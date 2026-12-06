export default function handler(req, res) {
  res.status(200).json({
    ok: true,
    service: 'womic-steel-voice-coach',
    runtime: 'vercel',
    tts: 'msedge-neural',
    envConfigured: Boolean(process.env.DEEPSEEK_API_KEY || process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
  });
}
