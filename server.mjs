import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleChatRequest, handleCoachHints, handleFastReply, handleGenerateDialogue, handleReviewRequest, synthesizeEdgeTTS } from './lib/coach.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT || 3456);
const HOST = process.env.HOST || '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readBody(req, maxBytes = 12_000_000) {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === 'string') {
    try {
      return Promise.resolve(req.body ? JSON.parse(req.body) : {});
    } catch {
      return Promise.reject(new Error('Invalid JSON payload'));
    }
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > maxBytes) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

async function requestHandler(req, res) {
  try {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

    if (req.method === 'GET' && reqUrl.pathname === '/api/health') {
      return sendJson(res, 200, {
        ok: true,
        service: 'womic-steel-voice-coach',
        tts: 'msedge-neural',
        envConfigured: Boolean(process.env.DEEPSEEK_API_KEY || process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
      });
    }

    if (req.method === 'POST' && reqUrl.pathname === '/api/tts') {
      const body = await readBody(req);
      const text = String(body.text || '').trim();
      if (!text) return sendJson(res, 400, { error: 'Missing text' });
      const mp3Buffer = await synthesizeEdgeTTS(text, body.voice || 'en-US-AndrewMultilingualNeural', body.rate || '-5%');
      res.writeHead(200, {
        'Content-Type': 'audio/mpeg',
        'Content-Length': mp3Buffer.length,
        'Cache-Control': 'no-store',
      });
      return res.end(mp3Buffer);
    }

    if (req.method === 'POST' && reqUrl.pathname === '/api/generate-dialogue') {
      const body = await readBody(req);
      const out = await handleGenerateDialogue(body);
      return sendJson(res, 200, out);
    }

    if (req.method === 'POST' && reqUrl.pathname === '/api/fast-reply') {
      const body = await readBody(req);
      const out = await handleFastReply(body);
      return sendJson(res, 200, out);
    }

    if (req.method === 'POST' && reqUrl.pathname === '/api/coach-hints') {
      const body = await readBody(req);
      const out = await handleCoachHints(body);
      return sendJson(res, 200, out);
    }

    if (req.method === 'POST' && (reqUrl.pathname === '/api/chat' || reqUrl.pathname === '/api/chat-audio')) {
      const body = await readBody(req);
      const out = await handleChatRequest(body);
      return sendJson(res, 200, out);
    }

    if (req.method === 'POST' && reqUrl.pathname === '/api/review') {
      const body = await readBody(req);
      const out = await handleReviewRequest(body);
      return sendJson(res, 200, out);
    }

    const safePath = path.normalize(reqUrl.pathname === '/' ? '/index.html' : reqUrl.pathname).replace(/^(\.\.[/\\])+/, '');
    const filePath = path.join(PUBLIC_DIR, safePath);

    if (!filePath.startsWith(PUBLIC_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache, must-revalidate',
    });
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    console.error('[Server Error]', err);
    sendJson(res, 500, { error: err.message || 'Internal Server Error' });
  }
}

if (!process.env.VERCEL) {
  const server = http.createServer(requestHandler);
  server.listen(PORT, HOST, () => {
    console.log(`Womic Steel Voice Coach running at http://localhost:${PORT}`);
  });
}

export default requestHandler;
