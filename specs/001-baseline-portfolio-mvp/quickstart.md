# Quickstart: Baseline Portfolio Website MVP

This is the developer-facing quickstart for the feature implemented in this
spec. It documents how to bootstrap, run, test, and deploy the site.

## Prerequisites

- Node.js 20 LTS and a recent `npm` (or `pnpm`/`yarn`; commands below show npm).
- SSH access to the target VPS with `rsync` available on both ends.
- Caddy 2.x installed on the VPS (system service).

## Local development

```bash
npm install
npm run dev        # astro dev at http://localhost:4321
```

`astro dev` reloads on content changes. Drafts (`draft: true`) are visible in
dev but excluded from production builds.

## Authoring content

- **New project**: create `src/content/projects/<slug>.md`. Frontmatter is
  defined in `specs/001-baseline-portfolio-mvp/contracts/projects.schema.md`.
  Screenshots go in `src/content/projects/_assets/`.
- **New post**: create `src/content/posts/<slug>.md` (or `.mdx`). Frontmatter
  is defined in `specs/001-baseline-portfolio-mvp/contracts/posts.schema.md`.
- **Site profile (name, bio, socials, etc.)**: edit `src/data/site.ts`.

Adding any of the above MUST NOT require touching layouts, components, or
build configuration. If it does, that is a regression of FR-033 / SC-007.

## Build

```bash
npm run build      # produces ./dist/
npm run preview    # serves ./dist/ locally for verification
```

## Tests and gates

```bash
npm run test              # Vitest unit tests
npm run test:e2e          # Playwright + axe checks against `astro preview`
npm run test:lighthouse   # Lighthouse CI against `astro preview`
```

All three should pass before merging to `main`. Lighthouse budgets are
defined in `lighthouserc.json` and enforce constitution Principle IV.

## Deploy (VPS + Caddy)

First-time setup on the VPS:

1. `sudo mkdir -p /var/www/portfolio && sudo chown $USER:$USER /var/www/portfolio`
2. Copy `deploy/Caddyfile.example` into the VPS's Caddy config (e.g., append
   to `/etc/caddy/Caddyfile`) and adjust the site address.
3. `sudo systemctl reload caddy`

Deploys thereafter:

```bash
./deploy/deploy.sh         # builds locally and rsyncs dist/ to the VPS
```

The script wraps:

```bash
npm run build
rsync -az --delete dist/ user@vps:/var/www/portfolio/
```

Caddy serves the directory directly and handles HTTPS via its automatic
ACME flow.

## Verifying a deploy

After `deploy.sh` returns:

1. `curl -I https://<site-host>/` — expect `200`, security headers present.
2. Open the site in a browser; disable JS via DevTools; confirm nav, hero,
   posts, and projects still render.
3. Run Lighthouse against production for a final spot-check of perf budgets.

## Rollback

There is no built-in rollback at MVP. To revert:

1. `git checkout <previous-good-commit>`
2. `./deploy/deploy.sh` again.

Symlinked-release rollback is a documented post-launch upgrade (see
`research.md` R9).

## Common authoring errors

- Build fails with `ZodError` on a project or post: read the message; the
  field name and rule are explicit. Cross-reference the relevant contract
  doc.
- Image not found at build time: ensure the path in `screenshots[*].src` is
  relative to the content file and that the file lives under `_assets/` (so
  Astro doesn't treat it as a collection entry).
- Future-dated post fails the build: either set `draft: true` or correct the
  date.
