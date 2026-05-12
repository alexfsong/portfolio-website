#!/usr/bin/env bash
# Build and rsync the site to the configured VPS target.
#
# Configuration via env vars (override on the command line as needed):
#   DEPLOY_TARGET   rsync destination, e.g.
#                   researcher@195.201.99.206:/home/researcher/portfolio/dist/
#   SSH_KEY         path to the SSH private key (default: ~/.ssh/vps_key)

set -euo pipefail

DEPLOY_TARGET="${DEPLOY_TARGET:-researcher@195.201.99.206:/home/researcher/portfolio/dist/}"
SSH_KEY="${SSH_KEY:-$HOME/.ssh/vps_key}"

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

echo "[deploy] building..."
npm run build

echo "[deploy] syncing dist/ -> ${DEPLOY_TARGET}"
rsync -azv --delete \
	-e "ssh -i ${SSH_KEY}" \
	dist/ "$DEPLOY_TARGET"

echo "[deploy] done."
