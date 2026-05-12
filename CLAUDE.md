# Portfolio Website — Claude context

Static portfolio site for Alex Song. Astro 4, static output, no client JS by
default. Hosted on a shared Hetzner VPS behind Caddy.

**Live**: https://portfolio.195-201-99-206.sslip.io/

## Project context

- **Constitution**: `.specify/memory/constitution.md` (v1.0.0). 5 principles —
  spec-driven workflow (NON-NEGOTIABLE), accessibility-first, static-first,
  performance budgets (Lighthouse ≥90, LCP <2.5s, JS ≤150 KB, total ≤500 KB),
  simplicity/YAGNI.
- **First feature**: `specs/001-baseline-portfolio-mvp/` — baseline MVP.
  Treat that directory as the source of truth for what shipped: `spec.md`,
  `plan.md`, `research.md`, `data-model.md`, `contracts/`, `tasks.md`,
  `quickstart.md`. Read `plan.md` first — it has the tech stack, layout, and
  constitution check.
- **Spec Kit workflow**: All non-trivial work uses
  `/speckit-specify → /speckit-plan → /speckit-tasks → /speckit-implement`.
  Trivial edits (content, copy, typo) commit directly to the active branch.

## Quick orientation

```text
src/
├── data/site.ts          # owner profile (name, pitch, bio, socials, meta)
├── content/
│   ├── config.ts         # Zod schemas for projects + posts collections
│   ├── projects/*.md     # one file per project (+ _assets/ for images)
│   └── posts/*.md(x)     # one file per post; Markdown or MDX
├── layouts/              # Base, Page, Post
├── components/           # Header, Footer, Nav, ProjectCard, PostListItem, SocialLinks
├── pages/                # index, about, contact, 404, projects/, writing/
├── lib/                  # projects + posts helpers (sort, filter)
└── styles/global.css     # tokens + base + prose (no framework)
tests/
├── unit/                 # Vitest (site profile, sort, filter helpers)
└── e2e/                  # Playwright + axe-core
deploy/
├── Caddyfile.example     # reference Caddy block (real one lives on VPS)
├── deploy.sh             # build + rsync to VPS
└── README.md             # one-time VPS setup notes
```

## Common commands

```bash
npm install
npm run dev                 # astro dev — http://localhost:4321
npm run build               # static build → dist/
npm run preview             # serve dist/

npm run test                # Vitest (unit)
npm run test:e2e            # Playwright + axe (against built site)
npm run test:lighthouse     # Lighthouse CI vs. budgets

bash deploy/deploy.sh       # build + rsync to VPS (defaults wired in)
```

## Deploy / VPS quick facts

- **Host**: Hetzner box `195.201.99.206` (Ubuntu 24.04). Multi-tenant — other
  apps run on it. **Do not** open ports, alter ufw, or rename systemd units
  without reading the box's `INFRA.md` (in sibling repo
  `/Users/alexandersong/Documents/claude-projects/research-webhook/INFRA.md`).
- **SSH**: `ssh -i ~/.ssh/vps_key researcher@195.201.99.206`. For sudo work
  use `ssh -i ~/.ssh/vps_key root@195.201.99.206` — the user does NOT know
  `researcher`'s sudo password but does have root SSH.
- **Files on VPS**: `/home/researcher/portfolio/dist/` (rsync target).
- **Caddyfile**: `/etc/caddy/Caddyfile`. Site block keyed on
  `portfolio.195-201-99-206.sslip.io`. After edits:
  `caddy validate --config /etc/caddy/Caddyfile && systemctl reload caddy`.
  Reference block at `deploy/Caddyfile.example`.
- **ACL note** (non-obvious): `/home/researcher/` is `0750`. The `caddy` user
  is granted access via ACL. Default ACL is set so future rsync'd files
  inherit caddy-readable. If a deploy ever returns 404 even though files are
  on disk, re-apply:
  ```bash
  ssh root@195.201.99.206 'setfacl -R -m u:caddy:rX /home/researcher/portfolio && setfacl -d -R -m u:caddy:rX /home/researcher/portfolio'
  ```
- **macOS rsync gotcha**: bundled rsync 2.6.9 rejects `--info=` flags. Stick
  to `-azv --delete` (`deploy.sh` already does this).
- **`try_files` gotcha**: Caddy's `try_files {path} {path}/ {path}.html`
  fails for `/` because `{path}/` matches a directory but doesn't auto-serve
  its `index.html`. Use `{path}/index.html` instead.

## Authoring content

- **New project**: add `src/content/projects/<slug>.md`. Frontmatter contract
  at `specs/001-baseline-portfolio-mvp/contracts/projects.schema.md`. Images
  under `src/content/projects/_assets/`.
- **New post**: add `src/content/posts/<slug>.md` (Markdown) or `.mdx`.
  Frontmatter contract at
  `specs/001-baseline-portfolio-mvp/contracts/posts.schema.md`.
- **Owner profile** (bio, pitch, skills, email, socials, canonical origin):
  edit `src/data/site.ts`.
- **Drafts**: set `draft: true` in frontmatter — excluded from production
  builds, visible in `npm run dev`.
- **Future-dated posts**: schema rejects them unless `draft: true`.

## Things to avoid

- Introducing a server runtime (Node server, edge function, serverless) — the
  constitution requires a `plan.md` justification before any non-static piece.
- Adding a client-side framework (React/Vue/Svelte) — would blow the JS budget
  and isn't needed.
- Adding runtime dependencies without naming a rejected alternative in
  `plan.md`.
- Hand-editing `/etc/caddy/Caddyfile` without backup + `caddy validate`.
- Committing real secrets. `.env*` is gitignored; if a build step ever needs
  a secret, document it in the relevant `plan.md`.
- Modifying the shared VPS conventions (port registry, hostname pattern,
  systemd naming) without updating `research-webhook/INFRA.md`.

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan:
`specs/001-baseline-portfolio-mvp/plan.md`
<!-- SPECKIT END -->
