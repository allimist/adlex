# Quick start

After installing (see [Installation](./Installation)) and starting the server:

1. **Log in** with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`.
2. **Add a traffic source** — Traffic sources → New source (or use the PropellerAds / Facebook presets). Set the query-param names AdLex reads on `/click` and the source token. Choose a cost model (CPC / param / none).
3. **Add offers** — Offers → New offer. Paste the network's tracking link and put `{clickid}` where the network expects its click id. Set the default payout.
4. **Create a campaign** — Campaigns → New campaign. Pick the source, add offers with weights, set the CPC. Press **Copy** next to Campaign URL and paste it into your traffic source.
5. **Set up the postback** — Copy the campaign's Postback URL to your affiliate network: `postback?clickid={clickid}&payout={payout}&status={status}&txid={txid}`.
6. **Add a trigger** — Triggers → New trigger to post conversions back to your traffic source (GET or POST, retries with backoff, Test/Retry buttons).
7. **Read the reports** — Reports groups clicks, conversions, revenue, cost, profit, ROI by campaign, offer or source.

Public endpoints (no login): `/click/:key`, `/postback`, `/se/`, `/pc/`, `/health`. Everything else requires authentication.
