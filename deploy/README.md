# Deploy

This site is a static Astro build served by Caddy on a self-hosted VPS.

## One-time VPS setup

```bash
# On the VPS:
sudo mkdir -p /var/www/portfolio
sudo chown "$USER:$USER" /var/www/portfolio

# Install or copy the example Caddyfile into Caddy's config:
sudo cp /path/to/this/repo/deploy/Caddyfile.example /etc/caddy/Caddyfile
# (Or `import` it from your existing Caddyfile.)

# Adjust the site address inside the Caddyfile before reloading.

sudo systemctl reload caddy
```

Caddy provisions HTTPS automatically via Let's Encrypt the first time the
configured hostname resolves to the VPS.

## Deploys

From the repo on your local machine:

```bash
DEPLOY_TARGET='user@vps.example.com:/var/www/portfolio/' ./deploy/deploy.sh
```

The script runs `npm run build` and `rsync -az --delete` the resulting
`dist/` directory to the VPS.

Set `DEPLOY_TARGET` once in your shell rc (or a `.env` you don't commit):

```bash
export DEPLOY_TARGET='user@vps.example.com:/var/www/portfolio/'
```

## Rollback

There is no scripted rollback at MVP. To revert: check out the previous
commit and re-run the deploy script.

A symlinked-releases scheme (`/var/www/portfolio/releases/<ts>` plus a
`current` symlink) is the documented upgrade path if rollback friction ever
becomes painful.
