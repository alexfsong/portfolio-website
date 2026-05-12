# Portfolio Website

Personal portfolio and writing for Alex Song. Static site built with Astro,
served by Caddy on a self-hosted Hetzner VPS.

**Live**: https://portfolio.195-201-99-206.sslip.io/ — temporary sslip.io
hostname; will move to a custom domain later.

## Status

Baseline MVP (feature `001-baseline-portfolio-mvp`) deployed:

- Landing, About, Projects (index + detail), Writing (index + post), Contact, 404.
- Site-wide header nav, footer, responsive layout, dark-mode aware tokens.
- WCAG 2.1 AA target. Primary content works with JavaScript disabled.
- Astro content collections for Projects and Posts. Site profile in
  `src/data/site.ts`.
- Tests: 11 Vitest unit, 13 Playwright + axe E2E, Lighthouse CI vs. perf
  budgets — all green.

## Getting started

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds dist/
npm run preview    # serves dist/ locally
```

## Authoring content

Adding a project or post must not require touching layouts, components, or
build config (FR-033 / SC-007).

```bash
# New project
src/content/projects/<slug>.md           # frontmatter: contracts/projects.schema.md
src/content/projects/_assets/<image>     # screenshots, referenced by relative path

# New post
src/content/posts/<slug>.md              # plain Markdown
src/content/posts/<slug>.mdx             # MDX if you need an inline component

# Owner profile (bio, pitch, skills, email, socials, canonical origin)
src/data/site.ts
```

Drafts: set `draft: true` in frontmatter — visible in dev, excluded from prod.
Future-dated posts: rejected at build unless `draft: true`.

## Tests and gates

```bash
npm run test              # Vitest unit
npm run test:e2e          # Playwright + axe (a11y) against built site
npm run test:lighthouse   # Lighthouse CI against performance budgets
```

Performance budgets in `lighthouserc.json`: Performance ≥ 90, Accessibility ≥
95, LCP < 2.5 s, CLS < 0.1, total transfer ≤ 500 KB, scripts ≤ 150 KB. These
encode constitution Principle IV.

## Deploy

The site rsyncs to a Hetzner VPS sitting behind Caddy (TLS auto-issued by
Let's Encrypt). One-time setup is documented in [`deploy/README.md`](./deploy/README.md).

Day-to-day deploys after that:

```bash
bash deploy/deploy.sh
```

Defaults are wired:
- `DEPLOY_TARGET=researcher@195.201.99.206:/home/researcher/portfolio/dist/`
- `SSH_KEY=~/.ssh/vps_key`

Override either by exporting before invoking. Run `npm run build && npm run
test:lighthouse` locally first if a release touches the landing page — the
remote has no CI gate.

## Spec Kit artifacts

Design + plan + tasks live under `specs/001-baseline-portfolio-mvp/`:

- `spec.md` — user stories, requirements, success criteria.
- `plan.md` — tech stack, structure, constitution check.
- `research.md` — 11 decisions resolving open questions (R1–R11).
- `data-model.md` — Project, Post, SiteProfile schemas.
- `contracts/` — authoring contracts for the content collections.
- `quickstart.md` — developer-facing quickstart.
- `tasks.md` — 51 implementation tasks, organized by user story.

Project constitution: `.specify/memory/constitution.md` (v1.0.0).

## Workflow

New non-trivial work goes through Spec Kit:

```text
/speckit-specify  → spec.md
/speckit-clarify  → resolve ambiguity (optional)
/speckit-plan     → plan.md + research/data/contracts/quickstart
/speckit-tasks    → tasks.md
/speckit-implement
```

Trivial edits (typos, copy tweaks, new project or post file, bio updates)
commit directly.

## License & attribution

Content is © Alex Song. Code is provided as-is; copy whatever's useful.
