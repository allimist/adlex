# Installation

## One-line install (recommended)

On any server with Node.js ≥ 22:

```bash
curl -fsSL https://raw.githubusercontent.com/ActiveDigitalTechnology/adtrakr/main/install.sh | bash
cd adtrakr
# 1. edit .env  (ADMIN_EMAIL, ADMIN_PASSWORD, BASE_URL)
# 2. npm run dev            # http://localhost:8080   (development)
#    NODE_ENV=production npm start   (production)
# 3. Log in with the credentials from .env
```

The script (`install.sh` in the repo) clones https://github.com/ActiveDigitalTechnology/adtrakr, runs `npm install`, and copies `.env.example` to `.env` (without overwriting an existing `.env`).

Override the install directory or branch with environment variables:

```bash
ADTRAKR_DIR=/opt/adtrakr ADTRAKR_BRANCH=main bash <(curl -fsSL https://raw.githubusercontent.com/ActiveDigitalTechnology/adtrakr/main/install.sh)
```

## Manual install

```bash
git clone https://github.com/ActiveDigitalTechnology/adtrakr.git adtrakr
cd adtrakr
npm install
cp .env.example .env
# edit .env: set ADMIN_EMAIL and ADMIN_PASSWORD (first admin is seeded on boot)
npm run dev
```

Node.js ≥ 22 is required. The app listens on `PORT` (default 8080).

## Required environment variables

| Variable | Example | Notes |
|---|---|---|
| `ADMIN_EMAIL` | `admin@example.com` | First admin account, seeded when the users collection is empty |
| `ADMIN_PASSWORD` | `...` | First admin password (≥ 8 characters) |
| `SESSION_SECRET` | `openssl rand -hex 32` | **Required in production** (≥ 16 characters) |
| `BASE_URL` | `https://tracker.example.com` | Public URL used to render campaign and postback URLs |
| `COOKIE_SECURE` | `true` | Set once you serve over HTTPS (behind a TLS-terminating LB) |
| `TRUST_PROXY` | `1` | Proxy hops to trust for `X-Forwarded-For` (1 behind an ALB) |

See the full environment-variable list in the repository README (Configuration section).

## Production checklist

- [ ] `NODE_ENV=production`
- [ ] `SESSION_SECRET` set to a random string ≥ 16 chars
- [ ] `COOKIE_SECURE=true` and `BASE_URL=https://...`
- [ ] `TRUST_PROXY` set to the number of proxy hops in front of the app
- [ ] Data dir (`DATA_DIR`, default `./data`) is persistent and backed up (JSON driver)
- [ ] Do not run two processes against the same `DATA_DIR` at once
