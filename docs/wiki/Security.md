# Security

## Authentication

- First admin account is created from `ADMIN_EMAIL` / `ADMIN_PASSWORD` on boot when the users collection is empty.
- Two roles: `admin` (everything) and `user` (read-only; all edits refused).
- Sessions: `HttpOnly`, `SameSite=Lax` cookies, 7-day rolling TTL, regenerated on login (session-fixation protection).
- Login failures return a generic "Invalid email or password" (no user enumeration).
- `verifyLogin` uses bcrypt (constant-time compare); passwords are stored as bcrypt hashes (≥ 8 chars enforced).

## Login rate limiting

Login POSTs are limited to **20 attempts per IP per minute** (`src/lib/rateLimit.js`). Excess attempts receive `429 Too Many Requests` with a `Retry-After` header. Behind a proxy, set `TRUST_PROXY` so the real client IP is used.

## CSRF

All state-changing app requests require a double-submit CSRF token (`_csrf`) tied to the session. Public tracking endpoints (`/click`, `/postback`, `/se/`, `/pc/`) are intentionally exempt — they carry no session and must stay fast.

## Security headers (all responses)

| Header | Value |
|---|---|
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `geolocation=(), microphone=(), camera=()` |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` (only when `COOKIE_SECURE=true`) |
| `X-Powered-By` | removed |

## Roles

| Role | Can |
|---|---|
| `admin` | Everything, including Users and QA tabs |
| `user` | View every tab except Users and QA; all write requests refused |

## Production checklist

- `NODE_ENV=production`
- `SESSION_SECRET` ≥ 16 characters (enforced at startup)
- `COOKIE_SECURE=true` once HTTPS is terminated in front of the app
- `BASE_URL=https://...`
- `TRUST_PROXY` set to your proxy hop count
- Restrict access to `/qa` (admin only) — it can generate test traffic

## Data

The default JSON driver keeps each collection in memory per process and writes atomically (temp file → fsync → rename). Never run two processes against the same `DATA_DIR` at once. For production traffic, migrate to the Firestore driver (`DB_DRIVER=firestore`) — the adapter surface is migration-safe by construction.
