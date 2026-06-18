import { kv } from '@vercel/kv';

const DATA_KEY = 'home_dashboard:data:v1';

function unauthorized(res) {
  return res.status(401).json({ error: 'Invalid PIN' });
}

function checkPin(req) {
  const expected = process.env.DASHBOARD_PIN;
  if (!expected) return { ok: false, reason: 'PIN_NOT_SET' };

  const auth = req.headers.authorization || '';
  const headerPin = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  const bodyPin = req.body && req.body.__pin;
  const pin = headerPin || bodyPin;

  if (!pin || String(pin) !== String(expected)) {
    return { ok: false, reason: 'INVALID' };
  }
  return { ok: true };
}

export default async function handler(req, res) {
  // CORS for safety
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const auth = checkPin(req);
  if (!auth.ok) {
    if (auth.reason === 'PIN_NOT_SET') {
      return res.status(500).json({ error: 'Server PIN not configured. Set DASHBOARD_PIN env var.' });
    }
    return unauthorized(res);
  }

  try {
    if (req.method === 'GET') {
      const data = await kv.get(DATA_KEY);
      return res.status(200).json(data || null);
    }

    if (req.method === 'POST') {
      const { __pin, ...payload } = req.body || {};
      if (!payload || typeof payload !== 'object') {
        return res.status(400).json({ error: 'Invalid payload' });
      }
      payload._updatedAt = new Date().toISOString();
      await kv.set(DATA_KEY, payload);
      return res.status(200).json({ success: true, _updatedAt: payload._updatedAt });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('KV error:', err);
    return res.status(500).json({ error: 'Storage error', details: String(err.message || err) });
  }
}
