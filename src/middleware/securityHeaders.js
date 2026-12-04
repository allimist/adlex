import { config } from '../config.js';

/** Defensive HTTP headers for every response.
 *
 * No Content-Security-Policy is set here because several views still use
 * inline `style`/`onclick` attributes; adding a strict CSP would break them
 * until those are migrated to the external JS bundle.
 */
export function securityHeaders(req, res, next) {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('X-Frame-Options', 'DENY');
  res.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.set('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  if (config.cookieSecure) {
    res.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  next();
}
