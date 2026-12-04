# Deployment

## Option 1: one-line install (any host)

```bash
curl -fsSL https://raw.githubusercontent.com/ActiveDigitalTechnology/adtrakr/main/install.sh | bash
cd adtrakr
# edit .env, then:
npm run dev           # development
# or:
NODE_ENV=production npm start   # production
```

## Option 2: AWS Elastic Beanstalk

Platform: **Node.js 22 on 64bit Amazon Linux 2023**, single instance.

```bash
eb init adtrakr --platform "Node.js 22 running on 64bit Amazon Linux 2023" --region eu-central-1
eb create adtrakr-prod --single
eb setenv SESSION_SECRET=$(openssl rand -hex 32) \
          ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='choose-a-strong-one' \
          BASE_URL=http://adtrakr-prod.eu-central-1.elasticbeanstalk.com \
          NODE_ENV=production COOKIE_SECURE=true TRUST_PROXY=1 \
          DATA_DIR=/var/app/data
eb open
```

What is already wired up:

- `Procfile` starts the app; it listens on `process.env.PORT`.
- `.ebextensions/01-env.config` sets `/health` as the health-check path, `TRUST_PROXY=1`, and `DATA_DIR=/var/app/data`.
- `.platform/hooks` create the data directory outside the app folder so JSON files survive redeploys.
- `SIGTERM` flushes pending writes and the event bus before exit.

> **Warning:** Instance disk does not survive instance replacement or scaling. Treat the JSON driver as demo-grade on Elastic Beanstalk and switch to Firestore (`DB_DRIVER=firestore`) before real traffic.

## Data directory

`DATA_DIR` defaults to `./data`. Keep it outside the code folder on managed platforms so it survives redeploys, and back it up regularly. Never run two processes (e.g. `npm run seed` and the server) against the same `DATA_DIR` at the same time.

## Optional: Kafka event bus

Set `BUS_DRIVER=kafka` and run `npm run worker` (one or more consumers) to ingest tracking events from Kafka. If the broker is unreachable, the web process writes directly for 30 seconds so clicks are not lost. Browsers never talk to Kafka — broker credentials stay on the server.
