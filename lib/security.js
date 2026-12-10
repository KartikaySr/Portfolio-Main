const RATE_BUCKETS = new Map();
const MAX_TRACKED_KEYS = 2_000;

const PRODUCTION_HOSTS = new Set([
  'kartikaysrivastava.in',
  'www.kartikaysrivastava.in',
]);

function normalizeHost(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim().toLowerCase().replace(/:\d+$/, '');
}

function extractClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim().slice(0, 64);
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim().slice(0, 64);
  }
  return req.socket?.remoteAddress || 'unknown';
}

export function applyApiSecurityHeaders(res) {
  res.setHeader('Cache-Control', 'no-store, private, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Vary', 'Origin');
}

function isAllowedOrigin(originValue, requestHost) {
  let parsed;
  try {
    parsed = new URL(originValue);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;

  const originHost = normalizeHost(parsed.host);
  const reqHost = normalizeHost(requestHost);
  if (reqHost && originHost === reqHost) return true;
  if (PRODUCTION_HOSTS.has(originHost)) return true;
  if (originHost === 'localhost' || originHost === '127.0.0.1') return true;

  const vercelUrl = normalizeHost(process.env.VERCEL_URL || '');
  if (vercelUrl && originHost === vercelUrl) return true;

  const extra = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((entry) => {
      try {
        return normalizeHost(new URL(entry.trim()).host);
      } catch {
        return normalizeHost(entry);
      }
    })
    .filter(Boolean);
  return extra.includes(originHost);
}

/**
 * Blocks cross-site CSRF / third-party API abuse using Fetch Metadata and Origin/Referer verification.
 */
export function enforceSameOrigin(req, res) {
  const fetchSite = typeof req.headers['sec-fetch-site'] === 'string'
    ? req.headers['sec-fetch-site'].trim().toLowerCase()
    : '';
  if (fetchSite === 'cross-site') {
    res.status(403).json({ error: 'Cross-site requests are not permitted.' });
    return false;
  }

  const host = req.headers['x-forwarded-host'] || req.headers.host || '';
  const origin = req.headers.origin;
  if (typeof origin === 'string' && origin.trim()) {
    if (!isAllowedOrigin(origin.trim(), host)) {
      res.status(403).json({ error: 'Requests must originate from this portfolio.' });
      return false;
    }
    return true;
  }

  const referer = req.headers.referer;
  if (typeof referer === 'string' && referer.trim()) {
    if (!isAllowedOrigin(referer.trim(), host)) {
      res.status(403).json({ error: 'Requests must originate from this portfolio.' });
      return false;
    }
    return true;
  }

  // Reject headless requests lacking both Origin and Referer in production
  if (process.env.VERCEL_ENV === 'production') {
    res.status(403).json({ error: 'Missing required origin header.' });
    return false;
  }
  return true;
}

export function enforceJsonContentType(req, res) {
  const ct = typeof req.headers['content-type'] === 'string'
    ? req.headers['content-type'].toLowerCase()
    : '';
  if (!ct.includes('application/json')) {
    res.status(415).json({ error: 'Requests must use Content-Type: application/json.' });
    return false;
  }
  return true;
}

/**
 * Bounded per-IP sliding-window rate limiter for Vercel serverless instances.
 */
export function enforceRateLimit(req, res, { key, max, windowMs }) {
  const now = Date.now();
  const ip = extractClientIp(req);
  const bucketKey = `${key}:${ip}`;

  // Prune expired buckets occasionally so memory stays strictly bounded
  if (RATE_BUCKETS.size > MAX_TRACKED_KEYS) {
    for (const [k, stamps] of RATE_BUCKETS.entries()) {
      const fresh = stamps.filter((ts) => now - ts < windowMs);
      if (fresh.length === 0) RATE_BUCKETS.delete(k);
      else RATE_BUCKETS.set(k, fresh);
    }
  }

  const recent = (RATE_BUCKETS.get(bucketKey) || []).filter((ts) => now - ts < windowMs);
  if (recent.length >= max) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    res.setHeader('Retry-After', String(retryAfterSec));
    res.setHeader('X-RateLimit-Limit', String(max));
    res.setHeader('X-RateLimit-Remaining', '0');
    res.status(429).json({
      error: `Too many requests. Please wait ${retryAfterSec} seconds before trying again.`,
    });
    return false;
  }

  recent.push(now);
  RATE_BUCKETS.set(bucketKey, recent);
  res.setHeader('X-RateLimit-Limit', String(max));
  res.setHeader('X-RateLimit-Remaining', String(Math.max(0, max - recent.length)));
  return true;
}

/**
 * Neutralizes closing XML-like delimiter tags inside untrusted document or user content
 * so untrusted text cannot break out of structured prompt boundaries.
 */
export function sanitizePromptDelimiter(text, tag) {
  if (typeof text !== 'string') return '';
  const pattern = new RegExp(`<\\s*/?\\s*${tag}\\b[^>]*>`, 'gi');
  return text.replace(pattern, `[${tag}-tag-redacted]`);
}
