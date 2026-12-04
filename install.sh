#!/usr/bin/env bash
set -euo pipefail

NODE_MIN=22
if ! command -v node >/dev/null 2>&1 || [ "$(node -v | sed 's/v//' | cut -d. -f1)" -lt "$NODE_MIN" ]; then
  echo "Node.js $NODE_MIN+ required" >&2; exit 1
fi

cd /opt/adlex 2>/dev/null || { mkdir -p /opt/adlex; cd /opt/adlex; }

npm install

if [ ! -f .env ]; then cp .env.example .env; fi
if grep -q '^SESSION_SECRET=change-me-to-a-long-random-string$' .env 2>/dev/null; then
  sed -i "s/^SESSION_SECRET=.*/SESSION_SECRET=$(openssl rand -hex 32)/" .env
fi

DATA_DIR=$(grep '^DATA_DIR=' .env | cut -d= -f2- || echo ./data)
if [ ! -d "$DATA_DIR" ] || [ -z "$(ls -A "$DATA_DIR" 2>/dev/null)" ]; then
  npm run seed || true
fi

PORT=$(grep '^PORT=' .env | cut -d= -f2- || echo 8080)
cat >/etc/systemd/system/adlex.service <<EOF
[Unit]
Description=AdLex Tracker
After=network.target

[Service]
Type=simple
WorkingDirectory=/opt/adlex
ExecStart=/usr/bin/npm start
Restart=always
Environment=PORT=$PORT

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --now adlex.service
echo "Installed. Open http://localhost:$PORT"