#!/usr/bin/env bash
#
# adtrakr — one-line install.
#
#   curl -fsSL https://raw.githubusercontent.com/ActiveDigitalTechnology/adtrakr/main/install.sh | bash
#
# Clones the adtrakr (AdLex) affiliate tracker, installs dependencies and
# creates .env from .env.example. You then edit .env (ADMIN_EMAIL /
# ADMIN_PASSWORD / BASE_URL) and start the server.
#
set -euo pipefail

REPO="https://github.com/ActiveDigitalTechnology/adtrakr.git"
BRANCH="${ADTRAKR_BRANCH:-main}"
DIR="${ADTRAKR_DIR:-adtrakr}"

log() { printf '\033[1;34m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33mwarn:\033[0m %s\n' "$*" >&2; }

command -v node >/dev/null 2>&1 || { echo "Node.js is required (>= 22). Install it first: https://nodejs.org" >&2; exit 1; }
command -v git >/dev/null 2>&1 || { echo "git is required. Install it first." >&2; exit 1; }

NODE_MAJOR="$(node -p 'Number(process.version.slice(1).split(".")[0])')"
if [ "$NODE_MAJOR" -lt 22 ]; then
  echo "Node.js >= 22 is required (found v$(node -p 'process.version'))." >&2
  exit 1
fi

if [ -e "$DIR" ]; then
  echo "Directory '$DIR' already exists. Use ADTRAKR_DIR to pick another location." >&2
  exit 1
fi

log "Cloning adtrakr from $REPO (branch $BRANCH) into $DIR ..."
git clone --depth 1 --branch "$BRANCH" "$REPO" "$DIR"
cd "$DIR"

log "Installing dependencies (npm install) ..."
npm install

if [ ! -f .env ]; then
  log "Creating .env from .env.example ..."
  cp .env.example .env
fi

log "Done."
echo
echo "Next steps:"
echo "  1. cd $DIR"
echo "  2. Edit .env — set ADMIN_EMAIL, ADMIN_PASSWORD and BASE_URL to your public URL."
echo "  3. npm run dev            # http://localhost:8080   (development)"
echo "     NODE_ENV=production npm start   (production)"
echo "  4. Open the login page with the admin credentials from .env."
echo
echo "GitHub: https://github.com/ActiveDigitalTechnology/adtrakr"
