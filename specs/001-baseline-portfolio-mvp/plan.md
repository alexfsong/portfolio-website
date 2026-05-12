# Implementation Plan: Baseline Portfolio Website MVP

**Branch**: `001-baseline-portfolio-mvp` | **Date**: 2026-05-11 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-baseline-portfolio-mvp/spec.md`

## Summary

Ship a static portfolio site covering Landing, About, Projects (index + detail), Writing (index + post), and Contact. Built with Astro using content collections for Projects and Posts, output as static HTML/CSS with near-zero client JS. Hosted on the owner's existing VPS behind Caddy; deployed by building locally (or in CI later) and rsync-ing `dist/` to the VPS, with Caddy serving the directory and handling TLS via its automatic ACME.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 20 LTS (Astro toolchain runs at build time only; runtime is plain static assets).
**Primary Dependencies**: Astro 4.x (or current stable), `@astrojs/mdx` for blog post authoring, `astro:content` collections for typed Projects + Posts. No client-side framework (no React/Vue/Svelte islands at MVP).
**Storage**: Filesystem. Content lives in `src/content/projects/*.md` and `src/content/posts/*.md(x)`; site-profile data in `src/data/site.ts`. No database.
**Testing**: Vitest for any logic unit tests (collection schemas, helpers). Playwright for one cross-browser smoke test of the built site (nav present, no-JS render). `@axe-core/cli` (or `axe-playwright`) for automated WCAG checks on built pages. Lighthouse CI for perf budget gate.
**Target Platform**: Modern evergreen browsers (latest 2 of Chrome, Firefox, Safari, Edge). Server target: Linux VPS running Caddy 2.x, serving the static `dist/` directory.
**Project Type**: Single-project static site.
**Performance Goals**: Lighthouse Performance ≥ 90 (mobile); LCP < 2.5s on simulated 4G; CLS < 0.1; TBT < 200ms on landing.
**Constraints**: ≤ 150 KB compressed JS on landing; ≤ 500 KB compressed total page weight on landing; WCAG 2.1 AA; primary content usable with JS disabled.
**Scale/Scope**: Under 20 projects, under 30 posts at launch. ~7–10 page templates total (landing, about, projects index, project detail, writing index, post, contact, 404).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution v1.0.0 principles:

- **I. Spec-Driven Workflow (NON-NEGOTIABLE)** — PASS. This feature went through specify → plan; tasks + implement to follow. `spec.md` and `plan.md` are both present in the feature directory.
- **II. Content & Accessibility First** — PASS. Astro emits semantic HTML by default; no client JS required for any primary content (nav, headings, links, images, post bodies, project bodies). MDX/Markdown renders to semantic elements. Axe automated audit + manual keyboard pass are part of the task plan. Color contrast and focus styles included in design system tasks.
- **III. Static-First Architecture** — PASS. Astro's `output: 'static'` produces pure static assets. Caddy serves files directly. No server runtime, no edge functions, no DB. Justification entry not required.
- **IV. Performance Budgets** — PASS by design. Astro ships zero JS by default; only opt-in islands add JS. No client framework at MVP. Budgets enforced via Lighthouse CI gate task. If a future feature introduces JS that risks the budget, that feature's plan must justify it.
- **V. Simplicity & YAGNI** — PASS. No CMS, no auth, no DB, no search, no comments, no analytics, no contact form, no i18n at MVP — all explicitly out of scope per spec assumptions. Single Astro project with two content collections.

**Result**: All gates pass. No Complexity Tracking entries required.

## Project Structure

### Documentation (this feature)

```text
specs/001-baseline-portfolio-mvp/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (content collection schemas)
│   ├── projects.schema.md
│   └── posts.schema.md
├── checklists/
│   └── requirements.md  # Created in /speckit-specify
└── tasks.md             # Phase 2 output (/speckit-tasks)
```

### Source Code (repository root)

```text
.
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── public/                       # Static passthrough (favicons, robots.txt, og defaults)
├── src/
│   ├── content/
│   │   ├── config.ts             # defineCollection for projects + posts
│   │   ├── projects/             # *.md per project
│   │   └── posts/                # *.md / *.mdx per post
│   ├── data/
│   │   └── site.ts               # site profile (name, pitch, bio, skills, socials)
│   ├── layouts/
│   │   ├── Base.astro            # <html>, head meta, header, footer
│   │   ├── Page.astro            # narrow content wrapper
│   │   └── Post.astro            # post-specific layout (date, title, prose)
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Nav.astro
│   │   ├── ProjectCard.astro
│   │   ├── PostListItem.astro
│   │   └── SocialLinks.astro
│   ├── pages/
│   │   ├── index.astro           # Landing
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── projects/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── writing/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   └── 404.astro
│   └── styles/
│       └── global.css            # tokens, base, prose; no framework
├── tests/
│   ├── unit/                     # Vitest (helpers, schema sanity)
│   └── e2e/                      # Playwright smoke + axe checks
└── deploy/
    ├── Caddyfile.example         # reference site block
    └── deploy.sh                 # build + rsync to VPS
```

**Structure Decision**: Single Astro project at repo root (no monorepo). Content collections for Projects and Posts. Site-wide profile data is a TS module (typed, single source of truth, no CMS). No client framework. Tests live alongside source in a top-level `tests/` tree to keep `src/` focused on shipped artifacts. A `deploy/` directory holds VPS-specific operational files (Caddyfile reference, deploy script) so they are versioned but distinct from the site source.

## Complexity Tracking

No constitution violations. Section intentionally left empty.
