#!/usr/bin/env bash
# Build the site and rsync dist/ to the configured VPS target.
#
# Usage:
#   DEPLOY_TARGET="user@host:/var/www/portfolio/" ./deploy/deploy.sh
#
# DEPLOY_TARGET is the rsync destination including trailing slash.

set -euo pipefail

if [[ -z "${DEPLOY_TARGET:-}" ]]; then
	echo "error: DEPLOY_TARGET is not set." >&2
	echo "  example: DEPLOY_TARGET='user@host:/var/www/portfolio/' $0" >&2
	exit 2
fi

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

echo "[deploy] building..."
npm run build

echo "[deploy] syncing dist/ -> ${DEPLOY_TARGET}"
rsync -az --delete --human-readable --info=stats1,progress2 dist/ "$DEPLOY_TARGET"

echo "[deploy] done."
