# adtrakr (AdLex) — self-hosted affiliate tracker

adtrakr is a lightweight, self-hosted affiliate tracker in the spirit of Binom. Run it on your own server: campaigns, offers, traffic sources, website tracking, conversion postbacks, triggers, reports, clicklog and offline-conversion exports — with no build step and your data staying on your server.

## Get it in one command

```bash
curl -fsSL https://raw.githubusercontent.com/ActiveDigitalTechnology/adtrakr/main/install.sh | bash
cd adtrakr
# edit .env (ADMIN_EMAIL, ADMIN_PASSWORD, BASE_URL)
npm run dev   # http://localhost:8080
```

The install script clones [ActiveDigitalTechnology/adtrakr](https://github.com/ActiveDigitalTechnology/adtrakr), installs dependencies and creates `.env` from `.env.example`. See [Installation](./Installation).

## What it does

| Area | Capability |
|---|---|
| Campaigns | Weighted offer rotation, fallback URL, pause/archive, per-campaign postback token |
| Offers | URL templates with macros, default payout, network label |
| Traffic sources | Parameter mapping (click id, cost, t1…t20), cost models, presets for Bing/Website/PropellerAds/Facebook |
| Conversions | Postback ingest with txid de-duplication, lead→sale upserts, early-postback queue |
| Triggers | Outgoing postbacks with retries, backoff, status filters, full attempt log |
| Reports | Clicks, uniques, conversions, CR, revenue, cost, profit, ROI, EPC, CPC by campaign/offer/source |
| Clicklog | Every click with IP, UA, country, click id; filters and cursor pagination |
| Website tracking | `/se/` sessions, brand clicks, landing redirects, copy-paste integration scripts |
| Users | Admin / read-only roles, session login, CSRF protection, login rate limiting |

## Where to go next

- [Installation](./Installation) — one-line install, manual install, required environment variables
- [Quick Start](./Quick-Start) — first campaign, postback, trigger and report
- [Security](./Security) — authentication, CSRF, headers, rate limits, roles
- [Deployment](./Deployment) — Elastic Beanstalk and production notes

Source: https://github.com/ActiveDigitalTechnology/adtrakr
