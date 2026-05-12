# Portfolio Website

Personal portfolio and writing for Alex Song. Static site built with Astro,
served by Caddy on a self-hosted VPS.

## Status

Baseline MVP (feature `001-baseline-portfolio-mvp`) implements:

- Landing, About, Projects (index + detail), Writing (index + post), Contact.
- Site-wide header nav, footer, responsive layout.
- WCAG 2.1 AA target. Primary content works with JavaScript disabled.
- Astro content collections for Projects and Posts. Site profile in
  `src/data/site.ts`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds dist/
npm run preview    # serves dist/ locally
```

## Tests and gates

```bash
npm run test              # Vitest unit tests
npm run test:e2e          # Playwright + axe checks
npm run test:lighthouse   # Lighthouse CI vs. budgets
```

Lighthouse budgets are defined in `lighthouserc.json` and enforce the
constitution's Principle IV (performance budgets).

## Spec Kit artifacts

The full design lives under `specs/001-baseline-portfolio-mvp/`:

- `spec.md` — what we're building and why.
- `plan.md` — tech stack, structure, constitution check.
- `research.md` — 11 decisions resolving open questions.
- `data-model.md` — Project, Post, SiteProfile schemas.
- `contracts/` — authoring contracts for content collections.
- `quickstart.md` — developer-facing quickstart (this README's longer cousin).
- `tasks.md` — 51 implementation tasks, organized by user story.

The project constitution lives at `.specify/memory/constitution.md`.

## Deploy

See [`deploy/README.md`](./deploy/README.md). Short version:

```bash
DEPLOY_TARGET='user@vps.example.com:/var/www/portfolio/' ./deploy/deploy.sh
```
