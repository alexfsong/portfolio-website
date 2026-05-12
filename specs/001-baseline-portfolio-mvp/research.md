# Phase 0 Research: Baseline Portfolio Website MVP

**Date**: 2026-05-11
**Branch**: `001-baseline-portfolio-mvp`

This document records the decisions and rationale that resolve open technical
questions before Phase 1 design. No NEEDS CLARIFICATION markers remain in
`plan.md` after this round.

## R1. Site generator: Astro vs Eleventy vs Next.js vs hand-rolled

**Decision**: Astro 4.x (current stable, `output: 'static'`).

**Rationale**:

- Zero client JS by default. Components compile to HTML at build time. Aligns
  directly with constitution Principle II (no-JS primary content) and IV
  (perf budgets).
- First-class typed content collections (`astro:content`) — schemas for
  Projects and Posts get Zod validation and IDE autocomplete with no extra
  tooling.
- `@astrojs/mdx` enables Markdown-with-components for posts without forcing a
  client framework.
- Mature image optimization (`<Image />` / `astro:assets`) helps hit LCP and
  page-weight budgets for project screenshots.

**Alternatives considered**:

- *Eleventy*: also zero-JS-by-default and very minimal. Rejected because it
  lacks the typed content-collection ergonomics Astro provides; we'd hand-roll
  schemas + helpers.
- *Next.js (static export)*: familiar but ships a React runtime by default; easy
  to violate the 150 KB JS budget. Static export support is workable but the
  framework is built around RSC/server features we don't need.
- *Plain HTML/CSS + tiny build*: simplest runtime, but authoring overhead is
  high (templating, content loading, post rendering all hand-written). YAGNI
  cuts the other way here — Astro is the smaller total surface for this scope.

## R2. Blog authoring format

**Decision**: Markdown (`.md`) by default, MDX (`.mdx`) opt-in per post via
`@astrojs/mdx`. Posts live in `src/content/posts/`.

**Rationale**:

- Markdown is the lowest-friction format and is portable to any other engine
  later. MDX is held in reserve for posts that need inline components
  (interactive demos, custom callouts).
- Astro's content collections give a single schema covering both extensions.

**Alternatives considered**:

- *MDX only*: more capability per post but unnecessary tax on plain prose
  posts.
- *Hand-rolled Markdown loader*: extra code for zero benefit.

## R3. Projects content format

**Decision**: Markdown files per project under `src/content/projects/`.
Frontmatter carries structured fields (title, summary, tags, live URL, repo
URL, screenshots, order/date, featured). Body is the long-form description.

**Rationale**:

- One file per project per FR-033. Frontmatter handles structured fields;
  Markdown body handles freeform description. Screenshots referenced as
  relative paths and processed by `astro:assets`.

**Alternatives considered**:

- *JSON/YAML data file with separate Markdown body*: more moving parts, no
  benefit at this scale.
- *Each project as its own Astro page*: rejected — violates FR-033 (no template
  changes when adding a project).

## R4. Styling approach

**Decision**: Plain CSS with custom properties for design tokens. Global
stylesheet plus scoped `<style>` blocks in Astro components. No CSS framework,
no CSS-in-JS, no Tailwind.

**Rationale**:

- Smallest payload. No build-time cost beyond what Astro already does. Aligns
  with constitution V (simplicity) and IV (perf budgets).
- Astro's component-scoped styles cover the "don't leak styles" need without
  a methodology like BEM.
- Design tokens via custom properties handle `prefers-color-scheme` and
  reduced-motion cleanly.

**Alternatives considered**:

- *Tailwind*: adds a build dep + utility-class authoring style. Not needed at
  this scale; adds a future migration cost.
- *Open-Props / design-token packages*: defer until we have multiple sites
  sharing tokens.

## R5. Accessibility verification

**Decision**: Automated audit via `@axe-core/playwright` on every page in the
built site as part of CI/local test step. Manual keyboard pass and
screen-reader spot-check before launch.

**Rationale**:

- Axe catches ~57% of WCAG issues automatically; manual passes catch the
  rest. Constitution Principle II demands AA; SC-003 demands zero critical or
  serious axe violations.
- Running against the built `dist/` (via `astro preview` + Playwright) catches
  problems that only appear in the final HTML.

**Alternatives considered**:

- *Lighthouse a11y only*: weaker rule set; rejected.
- *Pa11y*: similar capability; axe is more widely adopted and integrates
  cleanly with Playwright.

## R6. Performance budget enforcement

**Decision**: Lighthouse CI (`@lhci/cli`) run locally and in CI against
`astro preview`. Budgets file enforces: perf ≥ 90 (mobile), LCP < 2500ms,
CLS < 0.1, total JS ≤ 150 KB compressed, total resources ≤ 500 KB compressed
on landing.

**Rationale**:

- Provides a single source of truth for SC-004/SC-005 and constitution IV.
- `assertions` in `lighthouserc.json` fails the build on budget regressions.

**Alternatives considered**:

- *Manual Lighthouse runs*: drifts; humans forget.
- *size-limit only*: covers bundle size, misses perf score and LCP.

## R7. Image handling for project screenshots

**Decision**: Use `astro:assets` `<Image />` for project screenshots; source
images live under `src/content/projects/_assets/` alongside the projects
collection.

**Rationale**:

- Automatic format negotiation (AVIF/WebP fallback), responsive `srcset`,
  intrinsic width/height to prevent CLS. Hits constitution IV cleanly.

**Alternatives considered**:

- *Plain `<img>`*: misses optimization, risks CLS and oversized payloads.
- *Third-party image CDN*: unnecessary for this scale; adds runtime
  dependency.

## R8. Hosting on VPS with Caddy: deployment mechanism

**Decision**: Build locally (or in CI later), produce `dist/`, deploy with
`rsync` over SSH to `/var/www/portfolio/` on the VPS. Caddy serves that
directory with automatic HTTPS via Let's Encrypt. A reference `Caddyfile`
lives at `deploy/Caddyfile.example`; the deploy step is wrapped in
`deploy/deploy.sh`.

**Rationale**:

- Simplest reliable static deploy: no container, no orchestrator, no
  webhook, no git daemon on the VPS. `rsync --delete` makes deploys atomic
  enough for static content (Caddy serves the latest file on next request;
  brief partial-state window during rsync is acceptable for a portfolio).
- Caddy handles TLS, gzip/zstd compression, security headers, and SPA-like
  routing rules (try_files) with minimal config. No nginx complexity.
- Keeps `git push` semantics separate from deploy semantics — fewer surprises.

**Alternatives considered**:

- *Git-pull-on-VPS + post-receive build hook*: requires Node + build deps on
  the VPS, which we don't otherwise need. Rejected.
- *Docker container*: overkill for static files; adds image build/push step
  and a daemon that doesn't need to exist.
- *Scp/sftp of a tarball*: works but `rsync --delete` is faster and more
  predictable for incremental deploys.
- *GitHub Actions deploy*: deferred. Set up local rsync first; add Actions
  later as a follow-up feature when iteration speed warrants.

## R9. Deploy atomicity

**Decision**: For MVP, accept `rsync --delete` directly into the served
directory. If a visitor lands during the (sub-second) sync window, they may
get a transient mix of old/new assets. Acceptable for a personal site.

**Rationale**:

- The cost of two-directory swap (`/var/www/portfolio/releases/<ts>` plus a
  `current` symlink) is real (script complexity, cleanup) and the benefit
  for a portfolio is marginal. YAGNI per constitution V.

**Alternatives considered**:

- *Symlinked releases (Capistrano-style)*: ready upgrade path if needed,
  documented as a follow-up.

## R10. Caddy configuration

**Decision**: `deploy/Caddyfile.example` defines a single site block:

- `file_server` rooted at `/var/www/portfolio`
- `encode zstd gzip`
- `header` block setting standard security headers: `Strict-Transport-Security`,
  `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`,
  `Permissions-Policy` minimal, `Content-Security-Policy` allowing `self`
  only (no inline scripts/styles needed by Astro static output by default).
- `try_files {path} {path}/ {path}.html =404`
- Automatic HTTPS via Caddy's built-in ACME flow.

**Rationale**:

- Caddy defaults are sensible; this set hardens responses to industry
  baseline without breaking the no-JS site.

**Alternatives considered**:

- *Nginx*: more boilerplate, manual ACME, no benefit here.
- *Caddy without CSP*: acceptable but a missed easy win.

## R11. Testing strategy at MVP scale

**Decision**: Lean test suite, build-output focused.

- *Unit (Vitest)*: only for content-collection schema sanity and any helper
  functions (e.g., post sorting). No tests for components.
- *E2E (Playwright + axe)*: one smoke spec that visits each route in the
  built `dist/`, asserts nav presence, asserts no axe violations of severity
  serious/critical, and asserts primary content renders with JS disabled.
- *Performance (Lighthouse CI)*: gates the landing page against budgets.

**Rationale**:

- Constitution V (simplicity) — don't write tests for things the framework
  already guarantees. Test what we own (content correctness, a11y, perf).
- Constitution II + IV — automated gates for the things that matter most.

**Alternatives considered**:

- *Component snapshot tests*: noisy and low-value for a static site.
- *Visual regression*: deferred; not worth the maintenance at MVP.

## Open follow-ups (not blocking MVP)

- Custom domain DNS configuration and Caddy `tls` directive (post-launch).
- CI pipeline (GitHub Actions) for build + deploy (post-launch).
- Privacy-respecting analytics (post-launch, separate feature).
- RSS feed for writing (small follow-up; out of MVP scope).
- Sitemap generation (Astro integration `@astrojs/sitemap` — easy add post-launch).
