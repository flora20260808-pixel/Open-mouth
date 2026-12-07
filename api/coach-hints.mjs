import { handleCoachHints } from '../lib/coach.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const out = await handleCoachHints(body);
    return res.status(200).json(out);
  } catch (err) {
    console.error('[Vercel CoachHints Error]', err);
    return res.status(500).json({ error: err.message || 'Coach hints failed' });
  }
}
