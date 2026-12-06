import { synthesizeEdgeTTS } from '../lib/coach.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const text = String(body.text || '').trim();
    if (!text) return res.status(400).json({ error: 'Missing text' });

    const mp3Buffer = await synthesizeEdgeTTS(
      text,
      body.voice || 'en-US-AndrewMultilingualNeural',
      body.rate || '-5%'
    );
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).send(mp3Buffer);
  } catch (err) {
    console.error('[Vercel TTS Error]', err);
    return res.status(500).json({ error: err.message || 'TTS failed' });
  }
}
