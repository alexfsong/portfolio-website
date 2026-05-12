---
description: "Task list for the Baseline Portfolio Website MVP"
---

# Tasks: Baseline Portfolio Website MVP

**Input**: Design documents from `/specs/001-baseline-portfolio-mvp/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Limited test scope per `research.md` R11 — unit (Vitest) for schemas/helpers, E2E (Playwright + axe) for nav/no-JS/a11y on built site, Lighthouse CI for perf gates. No component snapshot tests.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Different files, no incomplete dependencies — safe to run in parallel.
- **[Story]**: US1–US5 from `spec.md`.
- File paths are repo-relative.

## Path Conventions

Single Astro project at repo root per `plan.md` Structure Decision.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Bootstrap Astro project, dependencies, configuration.

- [ ] T001 Initialize Astro 4.x project at repo root via `npm create astro@latest` (template `minimal`, TypeScript strict). Move generated files into the working tree (preserve existing `.specify/`, `.claude/`, `specs/`, `CLAUDE.md`).
- [ ] T002 Add dependencies: `@astrojs/mdx`, `@astrojs/sitemap` (deferred-use ok), `astro:assets` (built-in). Devdeps: `vitest`, `@playwright/test`, `@axe-core/playwright`, `@lhci/cli`, `prettier`, `eslint`, `eslint-plugin-astro`. Update `package.json` scripts: `dev`, `build`, `preview`, `test`, `test:e2e`, `test:lighthouse`, `lint`, `format`.
- [ ] T003 [P] Configure `astro.config.mjs`: `output: 'static'`, `site: 'https://portfolio.example.com'` (placeholder), integrations `[mdx()]`, image config defaults. Add `@astrojs/sitemap` integration registration (commented out — to be enabled post-launch).
- [ ] T004 [P] Configure `tsconfig.json` extending Astro's strict preset; ensure `noUncheckedIndexedAccess: true`.
- [ ] T005 [P] Configure `.prettierrc`, `.eslintrc.cjs` (with `eslint-plugin-astro`), `.editorconfig`.
- [ ] T006 [P] Add `.gitignore` entries for `dist/`, `node_modules/`, `.astro/`, `.lighthouseci/`, `test-results/`, `playwright-report/`.
- [ ] T007 [P] Create `lighthouserc.json` at repo root with budgets: performance ≥ 0.9 (mobile), LCP < 2500ms, CLS < 0.1, total JS ≤ 150 KB (compressed), total resources ≤ 500 KB (compressed). Configure to run against `astro preview`.
- [ ] T008 [P] Create `playwright.config.ts` at repo root: single project (chromium), `webServer` runs `npm run preview`, baseURL `http://localhost:4321`.

**Checkpoint**: `npm run dev` serves a default Astro page; `npm run build` succeeds.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Site profile, content collections, base layout, design tokens, shared components. Everything every user story depends on.

**⚠️ CRITICAL**: No user-story phase can start until Phase 2 is complete.

- [ ] T009 Create `src/data/site.ts` exporting a typed `SiteProfile` per `data-model.md` §3, with placeholder values for `name`, `shortPitch`, `bio`, `skills`, `background`, `email`, `socials`, and `meta`.
- [ ] T010 Define content collections in `src/content/config.ts`: `projects` and `posts` schemas exactly matching `contracts/projects.schema.md` and `contracts/posts.schema.md` (Zod, with `image()` for screenshots).
- [ ] T011 [P] Create `src/styles/global.css` with design tokens (CSS custom properties: colors light + dark via `prefers-color-scheme`, type scale, spacing scale, radii), base resets, focus-visible styles, prose styles for post bodies. Respect `prefers-reduced-motion`.
- [ ] T012 [P] Create `src/layouts/Base.astro`: `<html lang>`, `<head>` (title, meta description, OG defaults, canonical, viewport), `<body>` with `<header>` slot, `<main id="main">` slot (skip-link target), `<footer>` slot. Imports `global.css`. Accepts `title`, `description`, `ogImage` props.
- [ ] T013 [P] Create `src/components/Nav.astro`: `<nav aria-label="Primary">` with links to `/`, `/about/`, `/projects/`, `/writing/`, `/contact/`. Highlights current route via `Astro.url.pathname`. Mobile pattern: pure CSS disclosure (no JS) using `<details>`/`<summary>` or a checkbox hack.
- [ ] T014 [P] Create `src/components/Header.astro`: site name (links to `/`) + `<Nav />`. Includes a "Skip to content" link as first focusable element.
- [ ] T015 [P] Create `src/components/SocialLinks.astro`: renders `siteProfile.socials` as labeled links with `rel="noopener noreferrer"` and `target="_blank"`. Uses platform name as accessible text.
- [ ] T016 [P] Create `src/components/Footer.astro`: contact email (`mailto:`), `<SocialLinks />`, copyright with current year (date computed at build time).
- [ ] T017 [P] Create `src/layouts/Page.astro`: wraps `Base.astro`, provides narrow content container with consistent vertical rhythm.
- [ ] T018 [P] Create `src/pages/404.astro` using `Page.astro` — friendly message, link back to `/`.
- [ ] T019 Add a unit test `tests/unit/site-profile.test.ts` (Vitest) asserting `siteProfile.name`, `shortPitch`, `email` non-empty and `socials.length >= 1`.

**Checkpoint**: Base layout + header/footer render on the 404 page. Site profile is wired and validated.

---

## Phase 3: User Story 1 — Landing + Nav + Contact discoverability (Priority: P1) 🎯 MVP

**Goal**: Visitor lands on `/`, immediately sees name + pitch + at least one CTA, can navigate the header, and can reach contact info from the footer. Works with JS disabled.

**Independent Test**: With only `index.astro` + footer contact live (other routes may 404), a no-prior-context visitor can state the owner's name, role, and primary contact method within 10s. JS-disabled load still renders all primary content.

> **Note**: User Story 5 (Contact, P1) is delivered jointly here because the footer contact element ships with the landing page. The dedicated `/contact/` page is also part of this phase to fully satisfy US5.

### Implementation for User Story 1 (+ US5)

- [ ] T020 [P] [US1] Create `src/pages/index.astro`: uses `Base.astro`; hero block with `siteProfile.name`, `shortPitch`, and one primary CTA linking to `/projects/` plus secondary link to `/contact/`. Semantic `<h1>` for name, `<p>` for pitch.
- [ ] T021 [US1] Wire `<Header />` and `<Footer />` into `Base.astro` slots so they appear on every page. Verify focus order: skip-link → header → main → footer.
- [ ] T022 [P] [US5] Create `src/pages/contact.astro` using `Page.astro`: `<h1>` "Contact", paragraph with email as selectable plain text, list of social links via `<SocialLinks />`. Adds copy-to-clipboard as a pure progressive enhancement only if it can be implemented with no JS dependency (otherwise omit).
- [ ] T023 [US1] E2E test `tests/e2e/landing.spec.ts` (Playwright + `@axe-core/playwright`): visits `/`, asserts `<h1>` contains site name, asserts CTA link visible, asserts header nav has all 5 links, runs axe (no serious/critical violations).
- [ ] T024 [US1] E2E test `tests/e2e/no-js.spec.ts`: launches a Playwright context with `javaScriptEnabled: false`, loads `/`, asserts name + pitch + header nav links are visible and clickable.
- [ ] T025 [US1] Lighthouse CI assertion: run `npm run test:lighthouse` against `/`; verify perf ≥ 90, LCP < 2500ms, JS ≤ 150KB compressed.

**Checkpoint**: MVP. Landing + contact discoverability live and gated by automated a11y + perf checks.

---

## Phase 4: User Story 2 — Projects index + detail (Priority: P2)

**Goal**: Visitor browses `/projects/` index, opens a project, views screenshots and external links.

**Independent Test**: With only Phase 2 + this phase live, a visitor reaches `/projects/`, sees ≥ 1 project card with title/summary/tags, clicks through to `/projects/<slug>/`, sees a screenshot and an external link that opens in a new tab.

### Implementation for User Story 2

- [ ] T026 [P] [US2] Create `src/components/ProjectCard.astro`: renders one project's title (linked to detail), summary, tags (list of small chips). Accepts a typed `CollectionEntry<'projects'>` prop.
- [ ] T027 [US2] Create `src/pages/projects/index.astro`: loads `getCollection('projects')`, filters drafts in production, sorts per `contracts/projects.schema.md` "Sort contract", renders a list of `<ProjectCard />`. Empty-state paragraph if zero entries.
- [ ] T028 [US2] Create `src/pages/projects/[slug].astro` via `getStaticPaths`: renders title, optional date, optional tags, screenshots gallery (using `astro:assets` `<Image />` with `widths` + `sizes` + intrinsic dimensions to prevent CLS), Markdown body, then external links (live + repo) when present. Omit missing-link items entirely (no placeholders).
- [ ] T029 [P] [US2] Add one example project `src/content/projects/example-portfolio.md` with screenshot under `src/content/projects/_assets/` to validate the pipeline end-to-end.
- [ ] T030 [P] [US2] Unit test `tests/unit/projects-sort.test.ts`: covers the sort contract (featured first, then order asc, then date desc, then title asc).
- [ ] T031 [US2] E2E test `tests/e2e/projects.spec.ts`: visits `/projects/`, asserts ≥ 1 card, clicks first card, asserts detail page renders title + screenshot + external links opening in new tab; runs axe on both pages.

**Checkpoint**: Projects functional, independently testable, a11y clean.

---

## Phase 5: User Story 3 — Writing index + post pages (Priority: P2)

**Goal**: Visitor browses `/writing/` newest-first, opens a post, reads it with proper typography and accessible elements.

**Independent Test**: With only Phase 2 + this phase live, visitor opens `/writing/`, sees most-recent post, clicks into a post, reads body with code blocks/lists/images rendering correctly.

### Implementation for User Story 3

- [ ] T032 [P] [US3] Create `src/components/PostListItem.astro`: renders title (linked), `<time datetime>` publish date, optional summary, optional tags.
- [ ] T033 [US3] Create `src/pages/writing/index.astro`: loads `getCollection('posts')`, filters drafts and future-dated entries in production, sorts by date desc, renders `<PostListItem />` list. Friendly empty-state when zero posts.
- [ ] T034 [US3] Create `src/layouts/Post.astro`: extends `Base.astro`; renders title, `<time>` publish date, optional tags, then `<article class="prose">` with the content. Prose styles already defined in `global.css`.
- [ ] T035 [US3] Create `src/pages/writing/[slug].astro` via `getStaticPaths`: uses `Post.astro`, passes frontmatter as layout props, renders rendered content (`<Content />`).
- [ ] T036 [P] [US3] Add example posts: `src/content/posts/2026-05-hello-world.md` (Markdown) and `src/content/posts/2026-05-features.mdx` (MDX with at least one inline component) to validate both code paths.
- [ ] T037 [P] [US3] Unit test `tests/unit/posts-filter.test.ts`: helper that filters drafts and future-dated posts; covers ordering newest-first.
- [ ] T038 [US3] E2E test `tests/e2e/writing.spec.ts`: visits `/writing/`, asserts ≥ 1 post, clicks first, asserts post title + date + body content (h2, code block, list) render and pass axe.

**Checkpoint**: Writing functional and accessible.

---

## Phase 6: User Story 4 — About page (Priority: P3)

**Goal**: Visitor reads bio, skills, and background on `/about/`.

**Independent Test**: With Phase 2 + this phase, `/about/` renders bio + skills + background with semantic headings; external bio links open in new tab.

### Implementation for User Story 4

- [ ] T039 [US4] Create `src/pages/about.astro` using `Page.astro`: `<h1>` "About", sections for Bio (`<h2>`), Skills (`<h2>` + `<ul>` from `siteProfile.skills`), Background (`<h2>` + paragraphs from `siteProfile.background`). External links use `rel="noopener noreferrer"` + `target="_blank"`.
- [ ] T040 [US4] E2E test `tests/e2e/about.spec.ts`: visits `/about/`, asserts all three section headings present, asserts skills list rendered, runs axe.

**Checkpoint**: About page live.

---

## Phase 7: Deployment (VPS + Caddy)

**Purpose**: Make the built site deployable to the owner's VPS per `research.md` R8/R10. Required for the feature to be considered done.

- [ ] T041 [P] Create `deploy/Caddyfile.example` per `research.md` R10: site block with `file_server` at `/var/www/portfolio`, `encode zstd gzip`, security headers (HSTS, X-Content-Type-Options, Referrer-Policy, minimal Permissions-Policy, CSP `default-src 'self'`), `try_files {path} {path}/ {path}.html =404`. Address placeholder `portfolio.example.com`.
- [ ] T042 [P] Create `deploy/deploy.sh` (executable): runs `npm run build`, then `rsync -az --delete dist/ "${DEPLOY_TARGET:?must set DEPLOY_TARGET, e.g. user@host:/var/www/portfolio/}"`. Fails fast on any non-zero exit.
- [ ] T043 [P] Document VPS first-time setup in `deploy/README.md` mirroring `quickstart.md` "Deploy" section: directory creation, Caddyfile install, `systemctl reload caddy`, environment variable for `DEPLOY_TARGET`.

**Checkpoint**: A clean `./deploy/deploy.sh` against the VPS results in a live site behind Caddy with HTTPS.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final pass on a11y, SEO, perf, and docs. No new features.

- [ ] T044 [P] Add `public/robots.txt` allowing all and pointing to (future) sitemap.
- [ ] T045 [P] Add `public/favicon.svg` and `public/favicon-32.png`; reference from `Base.astro` head.
- [ ] T046 [P] Add a default OG image at `public/og-default.png` (1200×630); wire as fallback in `Base.astro`.
- [ ] T047 Run `npx @axe-core/cli http://localhost:4321/{index,about,projects,projects/example-portfolio,writing,writing/2026-05-hello-world,contact,404}` (or scripted equivalent) and resolve any serious/critical findings.
- [ ] T048 Run Lighthouse CI on the full route list; resolve any budget regression.
- [ ] T049 [P] Update root `README.md` with project overview, link to `specs/001-baseline-portfolio-mvp/quickstart.md`, and badge-free description.
- [ ] T050 Manual smoke test on a real iPhone (or DevTools mobile emulation): viewport 375×812, verify no horizontal scroll, nav usable, posts readable, projects scrollable.
- [ ] T051 Run `quickstart.md` "Verifying a deploy" steps against the live VPS deploy.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: no dependencies.
- **Phase 2 (Foundational)**: depends on Phase 1. Blocks all user stories.
- **Phase 3 (US1+US5)**: depends on Phase 2.
- **Phase 4 (US2)**: depends on Phase 2.
- **Phase 5 (US3)**: depends on Phase 2.
- **Phase 6 (US4)**: depends on Phase 2.
- **Phase 7 (Deploy)**: depends on at least Phase 3 (for a meaningful first deploy); can be wired earlier.
- **Phase 8 (Polish)**: depends on all user-story phases the owner intends to ship.

### User Story Dependencies

- **US1 + US5 (P1)**: independent after Phase 2.
- **US2 (P2)**: independent after Phase 2.
- **US3 (P2)**: independent after Phase 2.
- **US4 (P3)**: independent after Phase 2.

### Within Each Story

- Components before pages that use them.
- Content examples (T029, T036) parallelizable with their phase's components.
- E2E test tasks can be written alongside or after the implementation in the same phase; both must pass before the phase checkpoint is considered cleared.

### Parallel Opportunities

- All Phase 1 tasks marked [P] (T003–T008) can run in parallel after T002.
- All Phase 2 tasks marked [P] (T011–T018) can run in parallel after T009/T010.
- Within US2/US3, component + example-content tasks marked [P] run in parallel.
- All Phase 7 deploy tasks (T041–T043) are independent files and run in parallel.
- All Phase 8 polish [P] tasks run in parallel.

---

## Parallel Example: User Story 2

```bash
# Parallelizable within US2 once the page templates are stubbed:
Task: "T026 Create src/components/ProjectCard.astro"
Task: "T029 Add example project src/content/projects/example-portfolio.md + asset"
Task: "T030 Unit test tests/unit/projects-sort.test.ts"
```

---

## Implementation Strategy

### MVP First (Phase 1 → 2 → 3)

1. Phase 1 Setup.
2. Phase 2 Foundational (blocks everything).
3. Phase 3 US1 + US5 → MVP shippable: landing + nav + contact.
4. Phase 7 Deploy (minimal) → ship to VPS.
5. **STOP and VALIDATE** on the live URL.

### Incremental Delivery

After MVP:

1. Phase 4 US2 (Projects) → redeploy.
2. Phase 5 US3 (Writing) → redeploy.
3. Phase 6 US4 (About) → redeploy.
4. Phase 8 Polish → final redeploy.

Each redeploy is `./deploy/deploy.sh`.

### Solo Strategy (this project)

Sequential by phase. Within a phase, batch parallelizable tasks per the [P] markers but author one at a time — the [P] markers are documentation of safety, not a parallelization mandate.

---

## Notes

- [P] tasks = different files, no incomplete dependencies.
- [Story] label maps task to US1–US5 from `spec.md`.
- Each user story is independently completable and testable.
- Commit after each task or logical group (per Spec Kit `before_*` auto-commit hooks).
- Avoid: vague tasks, conflicting writes to the same file, cross-story dependencies that break independence.
- US5 is folded into Phase 3 (P1 with US1) since the contact element ships as part of the site-wide footer required for the landing experience.
