import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  KeyRound,
  Lock,
  RefreshCw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import ComponentCardGrid from './ComponentCardGrid';

function RateLimiterDemo() {
  const MAX_TOKENS = 5;
  const [tokens, setTokens] = useState(MAX_TOKENS);
  const [lastStatus, setLastStatus] = useState({ code: 200, msg: 'Ready · 5/5 tokens available' });

  useEffect(() => {
    if (tokens >= MAX_TOKENS) return undefined;
    const timer = window.setInterval(() => {
      setTokens((prev) => Math.min(MAX_TOKENS, prev + 1));
    }, 1800);
    return () => window.clearInterval(timer);
  }, [tokens]);

  const sendRequest = (burst = 1) => {
    setTokens((prev) => {
      if (prev <= 0) {
        setLastStatus({ code: 429, msg: '429 Too Many Requests · Retry after refill' });
        return 0;
      }
      const next = Math.max(0, prev - burst);
      if (prev < burst) {
        setLastStatus({ code: 429, msg: `429 Rate Limit Hit (${burst}x burst exceeded)` });
      } else {
        setLastStatus({ code: 200, msg: `200 OK · X-RateLimit-Remaining: ${next}` });
      }
      return next;
    });
  };

  return (
    <div className="be-stage">
      <div className="be-top-row">
        <span className="demo-badge">TOKEN BUCKET ({tokens}/{MAX_TOKENS})</span>
        <div className="be-token-dots" aria-hidden="true">
          {Array.from({ length: MAX_TOKENS }).map((_, idx) => (
            <span key={idx} className={idx < tokens ? 'be-token-dot is-full' : 'be-token-dot'} />
          ))}
        </div>
      </div>

      <div className="be-btn-row">
        <button type="button" className="sandbox-ctrl-btn" onClick={() => sendRequest(1)}>
          <Send size={12} aria-hidden="true" /> Send Request
        </button>
        <button type="button" className="sandbox-ctrl-btn is-chaos" onClick={() => sendRequest(4)}>
          <Zap size={12} aria-hidden="true" /> Burst 4×
        </button>
      </div>

      <div className={lastStatus.code === 429 ? 'be-status-line is-err' : 'be-status-line is-ok'}>
        {lastStatus.code === 429 ? (
          <ShieldAlert size={13} aria-hidden="true" />
        ) : (
          <CheckCircle2 size={13} aria-hidden="true" />
        )}
        <span>{lastStatus.msg}</span>
      </div>
    </div>
  );
}

function JwtRbacDemo() {
  const roles = {
    guest: { label: 'Guest', token: 'eyJhbGciOi...role:guest' },
    staff: { label: 'Ops Staff', token: 'eyJhbGciOi...role:staff' },
    admin: { label: 'Admin', token: 'eyJhbGciOi...role:admin' },
  };
  const [role, setRole] = useState('staff');
  const [result, setResult] = useState('GET /api/assets → 200 OK (Authorized)');

  const testEndpoint = (method, path, allowed) => {
    if (role === 'guest') {
      setResult(`${method} ${path} → 401 Unauthorized (Missing Bearer scope)`);
      return;
    }
    if (!allowed.includes(role)) {
      setResult(`${method} ${path} → 403 Forbidden (Requires ${allowed.join('/')})`);
      return;
    }
    setResult(`${method} ${path} → 200 OK (Role "${role}" verified)`);
  };

  return (
    <div className="be-stage">
      <div className="be-role-bar" role="group" aria-label="Select JWT role">
        {Object.entries(roles).map(([key, info]) => (
          <button
            key={key}
            type="button"
            className={role === key ? 'project-cat-pill is-active' : 'project-cat-pill'}
            onClick={() => setRole(key)}
          >
            {info.label}
          </button>
        ))}
      </div>

      <code className="be-token-preview">Bearer {roles[role].token}</code>

      <div className="be-btn-row">
        <button
          type="button"
          className="sandbox-ctrl-btn"
          onClick={() => testEndpoint('GET', '/api/assets', ['staff', 'admin'])}
        >
          <Lock size={11} aria-hidden="true" /> GET /assets
        </button>
        <button
          type="button"
          className="sandbox-ctrl-btn"
          onClick={() => testEndpoint('DELETE', '/api/users', ['admin'])}
        >
          <ShieldAlert size={11} aria-hidden="true" /> DELETE /users
        </button>
      </div>

      <div className={result.includes('200') ? 'be-status-line is-ok' : 'be-status-line is-err'}>
        <span>{result}</span>
      </div>
    </div>
  );
}

async function computeHmacHex(secret, payload) {
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    return 'hmac_fallback_sha256_demo';
  }
  const enc = new TextEncoder();
  const key = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sigBuffer = await window.crypto.subtle.sign('HMAC', key, enc.encode(payload));
  return Array.from(new Uint8Array(sigBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function WebhookHmacDemo() {
  const [payload, setPayload] = useState('{"event":"asset.synced","id":"DHL-402"}');
  const [signedHex, setSignedHex] = useState('');
  const [currentHex, setCurrentHex] = useState('');

  useEffect(() => {
    let active = true;
    const secret = 'whsec_nexus_live';
    computeHmacHex(secret, '{"event":"asset.synced","id":"DHL-402"}').then((hex) => {
      if (active) setSignedHex(hex);
    });
    computeHmacHex(secret, payload).then((hex) => {
      if (active) setCurrentHex(hex);
    });
    return () => {
      active = false;
    };
  }, [payload]);

  const isValid = Boolean(signedHex) && signedHex === currentHex;

  return (
    <div className="be-stage">
      <div className="be-top-row">
        <span className="demo-badge">
          <KeyRound size={11} aria-hidden="true" /> WEB CRYPTO HMAC-SHA256
        </span>
        <button
          type="button"
          className="sandbox-ctrl-btn"
          onClick={() =>
            setPayload((p) =>
              p.includes('DHL-402')
                ? '{"event":"asset.synced","id":"TAMPERED"}'
                : '{"event":"asset.synced","id":"DHL-402"}',
            )
          }
        >
          {isValid ? 'Tamper Payload' : 'Restore Payload'}
        </button>
      </div>

      <input
        type="text"
        className="be-payload-input"
        value={payload}
        onChange={(e) => setPayload(e.target.value)}
        aria-label="Webhook JSON payload"
      />

      <div className={isValid ? 'be-status-line is-ok' : 'be-status-line is-err'}>
        {isValid ? <ShieldCheck size={13} aria-hidden="true" /> : <ShieldAlert size={13} aria-hidden="true" />}
        <span>
          {isValid
            ? `200 Verified · sig=${currentHex.slice(0, 14)}...`
            : `401 Mismatch · sig=${currentHex.slice(0, 14)}...`}
        </span>
      </div>
    </div>
  );
}

function RedisCacheDemo() {
  const TTL_SECONDS = 6;
  const [ttl, setTtl] = useState(0);
  const [log, setLog] = useState('Click Fetch to query asset #402');

  useEffect(() => {
    if (ttl <= 0) return undefined;
    const timer = window.setInterval(() => {
      setTtl((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [ttl]);

  const fetchAsset = () => {
    if (ttl > 0) {
      setLog(`CACHE HIT (Redis) · 2ms · TTL ${ttl}s left`);
    } else {
      setTtl(TTL_SECONDS);
      setLog(`CACHE MISS → MongoDB (44ms) → Cached ${TTL_SECONDS}s`);
    }
  };

  return (
    <div className="be-stage">
      <div className="be-top-row">
        <span className="demo-badge">REDIS CACHE-ASIDE</span>
        <span className="micro-kpi">{ttl > 0 ? `TTL: ${ttl}s` : 'COLD CACHE'}</span>
      </div>

      <div className="ai-fit-track">
        <div className="ai-fit-fill" style={{ width: `${(ttl / TTL_SECONDS) * 100}%` }} />
      </div>

      <div className="be-btn-row">
        <button type="button" className="sandbox-ctrl-btn" onClick={fetchAsset}>
          <Database size={12} aria-hidden="true" /> GET /assets/402
        </button>
        <button
          type="button"
          className="sandbox-ctrl-btn"
          onClick={() => {
            setTtl(0);
            setLog('Cache invalidated (DEL asset:402)');
          }}
        >
          Invalidate
        </button>
      </div>

      <div className={ttl > 0 ? 'be-status-line is-ok' : 'be-status-line'}>
        <span>{log}</span>
      </div>
    </div>
  );
}

function IdempotencyDemo() {
  const [idemKey, setIdemKey] = useState('idem_k9a2');
  const [seenKeys, setSeenKeys] = useState({});
  const [writesCount, setWritesCount] = useState(0);
  const [status, setStatus] = useState('Ready · Zero duplicate bookings');

  const submitBooking = () => {
    if (seenKeys[idemKey]) {
      setStatus(`200 OK (Replayed) · Key "${idemKey}" blocked duplicate write`);
      return;
    }
    const nextWrites = writesCount + 1;
    setWritesCount(nextWrites);
    setSeenKeys((prev) => ({ ...prev, [idemKey]: nextWrites }));
    setStatus(`201 Created · Booking #${nextWrites} committed`);
  };

  const rotateKey = () => {
    const nextKey = `idem_${Math.random().toString(36).slice(2, 6)}`;
    setIdemKey(nextKey);
    setStatus(`Rotated key → "${nextKey}"`);
  };

  return (
    <div className="be-stage">
      <div className="be-top-row">
        <span className="demo-badge">KEY: {idemKey}</span>
        <span className="micro-kpi">DB Writes: {writesCount}</span>
      </div>

      <div className="be-btn-row">
        <button type="button" className="sandbox-ctrl-btn" onClick={submitBooking}>
          <Send size={12} aria-hidden="true" /> POST /booking
        </button>
        <button type="button" className="sandbox-ctrl-btn" onClick={rotateKey}>
          <RefreshCw size={12} aria-hidden="true" /> New Key
        </button>
      </div>

      <div className="be-status-line is-ok">
        <span>{status}</span>
      </div>
    </div>
  );
}

function QueryIndexDemo() {
  const [indexed, setIndexed] = useState(true);

  return (
    <div className="be-stage">
      <div className="be-top-row">
        <span className="demo-badge">MONGO / SQL EXPLAIN()</span>
        <button
          type="button"
          className={indexed ? 'sandbox-ctrl-btn' : 'sandbox-ctrl-btn is-chaos'}
          onClick={() => setIndexed((prev) => !prev)}
        >
          {indexed ? 'IXSCAN (Indexed)' : 'COLLSCAN (Unindexed)'}
        </button>
      </div>

      <div className="be-explain-grid">
        <div className="be-explain-cell">
          <span>DOCS SCANNED</span>
          <strong>{indexed ? '12' : '48,200'}</strong>
        </div>
        <div className="be-explain-cell">
          <span>QUERY LATENCY</span>
          <strong>{indexed ? '3 ms' : '142 ms'}</strong>
        </div>
      </div>

      <code className="be-token-preview">
        {indexed
          ? 'db.assets.createIndex({ hub: 1, status: 1 })'
          : 'WARNING: Full collection scan on 48.2k rows'}
      </code>
    </div>
  );
}

const BACKEND_LAB_VARIANTS = [
  {
    id: 'rate-limiter',
    title: '01 · Express Sliding-Window Rate Limiter',
    tag: 'API Protection',
    Component: RateLimiterDemo,
    code: `function rateLimit({ limit = 60, windowMs = 60_000 }) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const stamps = (hits.get(req.ip) || []).filter((t) => now - t < windowMs);
    if (stamps.length >= limit) return res.status(429).json({ error: 'Rate limit exceeded' });
    hits.set(req.ip, [...stamps, now]);
    res.setHeader('X-RateLimit-Remaining', limit - stamps.length - 1);
    next();
  };
}`,
  },
  {
    id: 'jwt-rbac',
    title: '02 · JWT Auth & RBAC Middleware',
    tag: 'Access Control',
    Component: JwtRbacDemo,
    code: `const requireRole = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });
  next();
};`,
  },
  {
    id: 'webhook-hmac',
    title: '03 · Timing-Safe HMAC Webhook Verifier',
    tag: 'Web Crypto / Node',
    Component: WebhookHmacDemo,
    code: `import crypto from 'node:crypto';
function verifyWebhook(rawBody, signature, secret) {
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}`,
  },
  {
    id: 'redis-cache',
    title: '04 · Redis Cache-Aside Pattern (TTL)',
    tag: 'Performance',
    Component: RedisCacheDemo,
    code: `async function getAsset(id) {
  const cached = await redis.get(\`asset:\${id}\`);
  if (cached) return { source: 'redis', data: JSON.parse(cached) };
  const doc = await Asset.findById(id).lean();
  await redis.setex(\`asset:\${id}\`, 60, JSON.stringify(doc));
  return { source: 'mongodb', data: doc };
}`,
  },
  {
    id: 'idempotency',
    title: '05 · Idempotency-Key Duplicate Guard',
    tag: 'Transactions',
    Component: IdempotencyDemo,
    code: `app.post('/api/bookings', async (req, res) => {
  const key = req.get('Idempotency-Key');
  const existing = await IdempotencyStore.findOne({ key });
  if (existing) return res.status(200).json({ replayed: true, booking: existing.response });
  const booking = await createBookingAtomic(req.body, key);
  res.status(201).json({ booking });
});`,
  },
  {
    id: 'query-index',
    title: '06 · Compound Index Query Optimizer',
    tag: 'MongoDB / SQL',
    Component: QueryIndexDemo,
    code: `// MongoDB Compound Index matching equality + sort fields
AssetSchema.index({ hub: 1, status: 1, updatedAt: -1 });
// SQL Equivalent
CREATE INDEX idx_assets_hub_status ON assets (hub, status);`,
  },
];

export default function BackendLabShowcase() {
  return <ComponentCardGrid items={BACKEND_LAB_VARIANTS} variantClass="is-menus" />;
}
