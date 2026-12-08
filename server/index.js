import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const startedAt = Date.now();

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173,https://saif7007.github.io')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('Origin not allowed by CORS'));
    },
  }),
);
app.use(express.json({ limit: '64kb' }));

// Sliding-window in-memory rate limiter
function createRateLimiter({ limit = 25, windowMs = 60_000 }) {
  const hits = new Map();
  return (req, res, next) => {
    const key = req.ip || 'unknown';
    const now = Date.now();
    const recent = (hits.get(key) || []).filter((ts) => now - ts < windowMs);
    if (recent.length >= limit) {
      res.setHeader('X-RateLimit-Remaining', 0);
      res.status(429).json({ ok: false, error: 'Too many requests. Please try again shortly.' });
      return;
    }
    recent.push(now);
    hits.set(key, recent);
    res.setHeader('X-RateLimit-Remaining', limit - recent.length);
    next();
  };
}

const apiLimiter = createRateLimiter({ limit: 30, windowMs: 60_000 });
const contactLimiter = createRateLimiter({ limit: 6, windowMs: 60_000 });

// In-memory idempotency store for contact submissions
const recentSubmissions = new Map();

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'saif-portfolio-api',
    uptimeSec: Math.round((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, body } = req.body || {};
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanBody = typeof body === 'string' ? body.trim() : '';

  if (!cleanName || !cleanEmail || !cleanBody || !cleanEmail.includes('@')) {
    res.status(400).json({ ok: false, error: 'Please provide a valid name, email, and message.' });
    return;
  }

  const idemKey = req.get('Idempotency-Key');
  if (idemKey && recentSubmissions.has(idemKey)) {
    res.status(200).json({ ok: true, replayed: true, ...recentSubmissions.get(idemKey) });
    return;
  }

  const receipt = {
    id: `msg_${crypto.randomUUID().slice(0, 8)}`,
    receivedAt: new Date().toISOString(),
    deliveredVia: 'api-receipt',
  };

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: process.env.CONTACT_TO || 'saif112340@gmail.com',
        replyTo: cleanEmail,
        subject: `Portfolio inquiry from ${cleanName}`,
        text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanBody}`,
      });
      receipt.deliveredVia = 'smtp';
    } catch (err) {
      console.error('SMTP delivery failed:', err.message);
      res.status(502).json({ ok: false, error: 'Email relay failed. Please use direct mailto.' });
      return;
    }
  } else {
    console.log(`[CONTACT_INQUIRY] ${receipt.id} from ${cleanName} <${cleanEmail}>`);
  }

  if (idemKey) {
    recentSubmissions.set(idemKey, receipt);
  }

  res.status(201).json({ ok: true, ...receipt });
});

app.post('/api/webhook/verify', apiLimiter, (req, res) => {
  const { payload = '', signature = '', secret = 'whsec_nexus_live' } = req.body || {};
  const expected = crypto.createHmac('sha256', String(secret)).update(String(payload)).digest('hex');

  const sigBuf = Buffer.from(String(signature), 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  const verified = sigBuf.length === expBuf.length && crypto.timingSafeEqual(sigBuf, expBuf);

  res.status(verified ? 200 : 401).json({ ok: verified, expected });
});

app.post('/api/ai/brief', apiLimiter, async (req, res) => {
  const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
  if (!query) {
    res.status(400).json({ ok: false, error: 'Query is required.' });
    return;
  }

  if (process.env.GEMINI_API_KEY) {
    try {
      const apiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Answer concisely in 3 bullet points as Saif Khan's portfolio assistant. Saif Khan is a Full-stack Developer at RCS Tech LLP (Delhi), working on TRAXX & DHL asset tracking and RBL Bank ops, former Instructor at Aptech Learning (2024-2026), and IT Expert at Dashamlav (2022-2024). Stack: React, Next.js, Three.js, Node.js, Express, MongoDB, SQL. Question: ${query}`,
                  },
                ],
              },
            ],
          }),
        },
      );
      const json = await apiRes.json();
      const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        res.json({ ok: true, source: 'gemini', text });
        return;
      }
    } catch (err) {
      console.error('Gemini proxy fallback:', err.message);
    }
  }

  res.json({
    ok: true,
    source: 'structured-context',
    text: 'Saif Khan builds production React + Node.js/Express/MongoDB systems at RCS Tech LLP (TRAXX, DHL, RBL Bank) and previously mentored developers at Aptech Learning.',
  });
});

app.listen(PORT, () => {
  console.log(`Portfolio Express API listening on http://localhost:${PORT}`);
});
