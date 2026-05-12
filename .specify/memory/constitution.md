<!--
SYNC IMPACT REPORT
==================
Version change: (template) → 1.0.0
Bump rationale: Initial ratification. All placeholder tokens replaced; no prior
versioned constitution existed in repo.

Modified principles: N/A (initial adoption)
Added sections:
  - Core Principles (I–V)
  - Technology & Quality Constraints
  - Development Workflow
  - Governance
Removed sections: None

Principles defined:
  I.   Spec-Driven Workflow (NON-NEGOTIABLE)
  II.  Content & Accessibility First
  III. Static-First Architecture
  IV.  Performance Budgets
  V.   Simplicity & YAGNI

Templates requiring updates:
  ✅ .specify/templates/plan-template.md     — reviewed, Constitution Check gate
                                               references generic constitution.md; aligned.
  ✅ .specify/templates/spec-template.md     — reviewed, no constitution-specific
                                               sections required; aligned.
  ✅ .specify/templates/tasks-template.md    — reviewed, task categories
                                               (setup/tests/core/integration/polish)
                                               compatible with new principles.
  ✅ .specify/templates/commands/*.md        — not present in this repo (skills used
                                               instead under .claude/skills/); no action.

Follow-up TODOs: None
-->

# Portfolio Website Constitution

## Core Principles

### I. Spec-Driven Workflow (NON-NEGOTIABLE)

All non-trivial changes MUST flow through the Spec Kit pipeline:
`specify → clarify (if ambiguous) → plan → tasks → implement`.

Trivial changes (typo fixes, dependency bumps, copy tweaks, single-line content
edits) MAY bypass the pipeline and commit directly. Any change that adds a
feature, alters page structure, introduces a new dependency, or modifies build
configuration is non-trivial and MUST have a corresponding `specs/<feature>/`
directory with at minimum `spec.md` and `plan.md` before implementation begins.

**Rationale**: Solo project discipline. Spec artifacts are the audit trail and
the planning surface — without them, decisions are lost and refactors become
archaeology.

### II. Content & Accessibility First

Pages MUST be usable without JavaScript for primary content (portfolio entries,
contact info, bio). Semantic HTML is required: landmarks (`<main>`, `<nav>`,
`<footer>`), heading hierarchy, alt text on all meaningful images. Target
WCAG 2.1 AA. Color contrast MUST meet AA ratios; interactive elements MUST have
visible focus states and accessible names.

**Rationale**: Portfolio is a hiring artifact — accessibility failures are a
direct negative signal to many reviewers, and graceful degradation protects
against JS bundle regressions.

### III. Static-First Architecture

Default to static generation. A server runtime (Node server, edge function,
serverless handler) MUST NOT be introduced without an explicit `plan.md` entry
justifying why static + client-side approaches are insufficient. Third-party
runtime dependencies (analytics, form handlers, CMS) are permitted only when
documented in the relevant spec.

**Rationale**: Static hosting is cheap, fast, and has near-zero operational
surface. A server is a liability until it earns its place.

### IV. Performance Budgets

Production builds MUST meet these budgets on the deployed root page:

- Lighthouse Performance score ≥ 90 (mobile, default throttling).
- Largest Contentful Paint < 2.5s on simulated 4G.
- Total transferred JS (compressed) ≤ 150 KB on the landing page.
- Total page weight (compressed) ≤ 500 KB on the landing page.

Regressions to any budget MUST be fixed before merge, or the budget MUST be
explicitly amended via a constitution amendment (not a one-off waiver).

**Rationale**: Budgets prevent slow drift. A portfolio that loads slowly fails
its own pitch.

### V. Simplicity & YAGNI

Prefer the smallest viable solution. Do not add abstractions, configuration
surface, or dependencies for hypothetical future needs. Three similar lines of
code beat a premature abstraction. New runtime dependencies MUST be justified
in the relevant `plan.md` against at least one rejected alternative (including
"write it ourselves" or "do without").

**Rationale**: This is a single-author site, not a platform. Complexity has no
team to amortize it.

## Technology & Quality Constraints

- **Source control**: Git. Main branch is `main`. Feature work happens on
  branches named per Spec Kit conventions (`NNN-short-slug` or timestamped).
- **Build output**: Static assets. Any framework chosen MUST support static
  export as a first-class mode.
- **Browser support**: Latest 2 stable releases of Chrome, Firefox, Safari, and
  Edge. Graceful degradation for older browsers (no broken layouts).
- **Secrets**: No secrets in the repo. If a build step requires a secret, it
  MUST be sourced from environment variables and documented in `plan.md`.
- **Licensing**: All third-party assets (fonts, images, code snippets) MUST be
  used in compliance with their licenses and attributed where required.

## Development Workflow

1. **Feature inception**: `/speckit-specify` creates `spec.md` on a new feature
   branch. Ambiguous requirements MUST be resolved via `/speckit-clarify`
   before planning.
2. **Planning**: `/speckit-plan` produces `plan.md` (and design artifacts as
   needed). The plan MUST address each applicable principle in a Constitution
   Check section.
3. **Tasks**: `/speckit-tasks` produces `tasks.md`. Tasks MUST be dependency-
   ordered.
4. **Implementation**: `/speckit-implement` (or manual execution) follows
   `tasks.md`. Deviations from the plan MUST be reflected back into `plan.md`
   before merge.
5. **Review gate**: Before merge to `main`, verify (a) all tasks complete or
   explicitly deferred, (b) performance budgets met, (c) accessibility checks
   pass (manual or automated), (d) no new runtime dependencies undocumented.

## Governance

This constitution supersedes ad-hoc practices and informal preferences. When a
conflict arises between this document and any other guidance (READMEs, code
comments, prior conversations), this document wins until amended.

**Amendment procedure**:

1. Open an amendment by editing `.specify/memory/constitution.md` on a feature
   branch.
2. Update the version per the policy below and the `Last Amended` date.
3. Add or update the Sync Impact Report at the top of the file.
4. Propagate changes to any affected templates and docs in the same commit.
5. Merge to `main`.

**Versioning policy** (semantic):

- **MAJOR**: Backward-incompatible governance changes, principle removals, or
  redefinitions that change existing compliance status.
- **MINOR**: New principle or section added, or materially expanded guidance.
- **PATCH**: Clarifications, wording fixes, non-semantic refinements.

**Compliance review**: Every `plan.md` MUST include a Constitution Check
section explicitly affirming compliance with each principle, or naming the
specific deviation and its justification. Unjustified deviations block merge.

**Version**: 1.0.0 | **Ratified**: 2026-05-11 | **Last Amended**: 2026-05-11
