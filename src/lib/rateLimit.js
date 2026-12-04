/** In-memory fixed-window rate limiter (single process).
 *
 * Keys are identified by `req.ip`. Useful for login endpoints where a
 * distributed store is not available. Per-process limits are acceptable
 * for a single-node self-hosted tracker; behind a proxy set TRUST_PROXY
 * so the real client IP is used.
 */
const tables = new Map(); // key => { windowStart: number, hits: number[] }
let sweeps = 0;

function sweep() {
  const now = Date.now();
  for (const [key, entry] of tables) {
    entry.hits = entry.hits.filter((t) => now - t < entry.windowMs);
    if (entry.hits.length === 0) tables.delete(key);
  }
}

/**
 * @param {object} opts
 * @param {number} opts.windowMs  window length in milliseconds
 * @param {number} opts.max       max requests per window
 * @param {(req: import('express').Request) => string} [opts.keyGenerator]
 */
export function rateLimiter({ windowMs, max, keyGenerator = (req) => req.ip || 'unknown' } = {}) {
  return function rateLimit(req, res, next) {
    const key = keyGenerator(req);
    const now = Date.now();
    let entry = tables.get(key);
    if (!entry || now - entry.windowStart >= windowMs) {
      entry = { windowStart: now, windowMs, hits: [] };
      tables.set(key, entry);
    }
    entry.hits.push(now);
    const remaining = Math.max(0, max - entry.hits.length);
    res.set('RateLimit-Limit', String(max));
    res.set('RateLimit-Remaining', String(remaining));
    const retryAfter = Math.max(0, Math.ceil((entry.windowStart + windowMs - now) / 1000));
    res.set('RateLimit-Reset', String(entry.windowStart + windowMs));
    if (entry.hits.length > max) {
      res.set('Retry-After', String(retryAfter));
      return res.status(429).render('error', {
        title: 'Too many requests',
        status: 429,
        message: `Too many attempts. Try again in ${retryAfter} second(s).`,
      });
    }
    // Periodic sweep to keep the table from growing unboundedly.
    if (++sweeps % 200 === 0) sweep();
    next();
  };
}
