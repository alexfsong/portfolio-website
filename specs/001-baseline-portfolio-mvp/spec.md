# Feature Specification: Baseline Portfolio Website MVP

**Feature Branch**: `001-baseline-portfolio-mvp`
**Created**: 2026-05-11
**Status**: Draft
**Input**: User description: "Baseline portfolio website MVP. Single static site with these sections/pages: (1) Landing/home with hero introduction and short pitch; (2) About page with bio, skills, background; (3) Projects: index listing projects with title/summary/tags, plus per-project detail pages with description, screenshots, links to live/repo; (4) Blog/Writing: index of posts plus individual post pages, markdown-authored; (5) Contact section/page with email + social links. Site-wide: shared header nav, footer, responsive layout, accessible (WCAG AA), works without JS for primary content. Tech stack TBD during planning."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visitor learns who the owner is and what they do (Priority: P1)

A first-time visitor (recruiter, hiring manager, peer) lands on the home page and within seconds understands the owner's name, role, and value proposition, and can navigate to deeper sections (about, projects, writing, contact) from a persistent header.

**Why this priority**: This is the core purpose of the site. Without a clear landing experience and working navigation, no other section delivers value. Even shipped in isolation, this single page is a viable "calling card" MVP.

**Independent Test**: Deploy only the landing page with header nav (links may stub to "coming soon" placeholders). Verify a visitor with no prior context can state the owner's name, role, and how to contact them after a 10-second look.

**Acceptance Scenarios**:

1. **Given** a visitor arrives at the site root, **When** the page renders, **Then** they see the owner's name, a one-sentence pitch, and at minimum one visible call-to-action (e.g., "See projects" or "Contact").
2. **Given** the landing page is loaded, **When** the visitor scans the header, **Then** persistent links to Home, About, Projects, Writing, and Contact are present and reachable via keyboard tab order.
3. **Given** the visitor disables JavaScript, **When** they reload the landing page, **Then** all primary content (name, pitch, nav links) remains visible and functional.

---

### User Story 2 - Visitor reviews the owner's projects (Priority: P2)

A visitor navigates to the Projects section, scans an index of projects with titles, short summaries, and tags, picks one of interest, opens its detail page, and follows external links to the live demo and/or source repository.

**Why this priority**: Projects are the primary credential a portfolio communicates. P2 because the landing/contact (P1) alone is shippable, but most return value comes from this section.

**Independent Test**: With only Projects index + detail pages live (plus shared nav), verify a visitor can locate a project by tag/title, open its detail page, view screenshots, and click through to an external live/repo link in a new tab.

**Acceptance Scenarios**:

1. **Given** the visitor is on the Projects index, **When** the page renders, **Then** each project shows title, one- to two-sentence summary, and zero or more tags.
2. **Given** the visitor clicks a project entry, **When** the detail page loads, **Then** they see a longer description, at least one screenshot or visual, and clearly labeled external links (live demo, source repository) where available.
3. **Given** a project has no live demo or no repository, **When** the detail page renders, **Then** the missing link is omitted entirely (no broken or placeholder links).
4. **Given** the visitor wants to find projects by topic, **When** they view the index, **Then** tags are visible per entry so they can scan/filter by topic visually.

---

### User Story 3 - Visitor reads the owner's writing (Priority: P2)

A visitor navigates to the Writing section, scans an index of posts ordered by recency, opens a post, and reads it as a clean, focused, accessible long-form page.

**Why this priority**: Writing demonstrates thinking and communication. Equal priority to Projects because both serve the same credential-establishing purpose for different audiences.

**Independent Test**: With only the Writing index + post pages live, verify a visitor can locate the most recent post, open it, and read the full content with proper typography (headings, paragraphs, code blocks, lists rendering correctly).

**Acceptance Scenarios**:

1. **Given** the visitor is on the Writing index, **When** the page renders, **Then** posts are listed newest-first with title, publish date, and a short summary or excerpt.
2. **Given** the visitor clicks a post, **When** the post page loads, **Then** the title, publish date, and full post body are visible with readable typography.
3. **Given** a post contains code blocks, lists, images, or links, **When** rendered, **Then** each element is styled and accessible (alt text on images, semantic headings, focusable links).
4. **Given** no posts exist yet, **When** the visitor views the Writing index, **Then** a clear empty-state message is shown (rather than a broken or blank page).

---

### User Story 4 - Visitor reads the About page (Priority: P3)

A visitor opens the About page and reads a longer-form bio covering background, skills, and interests.

**Why this priority**: Useful supporting context, but most visitors will form their impression from landing + projects + writing. About is depth-on-demand, not primary path.

**Independent Test**: With only the About page live (plus nav), verify a visitor can read the full bio, skills list, and any background section, with proper heading hierarchy and reading width.

**Acceptance Scenarios**:

1. **Given** the visitor opens the About page, **When** it renders, **Then** a bio paragraph, a skills/expertise area, and a background or career summary are present.
2. **Given** the bio includes external references (former employers, schools, links), **When** rendered, **Then** links open in a new tab and have accessible labels.

---

### User Story 5 - Visitor contacts the owner (Priority: P1)

A visitor decides to reach out and finds an email address and links to the owner's professional social profiles (e.g., LinkedIn, GitHub) within one click of any page.

**Why this priority**: A portfolio that cannot be acted on is broken. Even if every other section is missing, a visitor who wants to hire/reach the owner must be able to. Bundled at P1 with the landing page.

**Independent Test**: With only the contact element live (footer link plus a contact section/page), verify a visitor can copy a working email address and reach at least one verified social profile from any page on the site.

**Acceptance Scenarios**:

1. **Given** the visitor is on any page, **When** they look at the footer, **Then** they see contact options (email and social links) without needing to navigate elsewhere.
2. **Given** the visitor opens the contact section/page, **When** it renders, **Then** the email address is visible and selectable as plain text, and each social link is clearly labeled with the platform name.
3. **Given** the visitor clicks a social link, **When** it activates, **Then** the destination opens in a new tab and points at the correct profile.

---

### Edge Cases

- Empty content states: zero projects in the index, or zero posts in the writing index — show a friendly empty state, never a broken layout.
- Long content: a project with many screenshots or a post with very long body must scroll cleanly without layout shift.
- Missing optional fields: a project without a live link, a post without an excerpt — omit the missing element rather than rendering placeholders.
- JS-disabled: all primary content (text, nav, links, images with alt text) MUST remain usable; only progressive enhancements (e.g., theme toggle, copy-to-clipboard) may degrade.
- Narrow viewports (≤375px): nav collapses to an accessible mobile pattern; no horizontal scroll on body content.
- Reduced-motion preference: any animations respect `prefers-reduced-motion` and are disabled or minimized.
- Broken external link: if a project or post links to a now-dead URL, the page must still render correctly; link rot is acceptable on individual entries but must not break the page.
- Image load failure: alt text remains visible; layout must not collapse.

## Requirements *(mandatory)*

### Functional Requirements

**Site-wide**

- **FR-001**: Site MUST provide a persistent header containing navigation links to Home, About, Projects, Writing, and Contact, present on every page.
- **FR-002**: Site MUST provide a persistent footer containing contact email and at least one professional social link, present on every page.
- **FR-003**: Site MUST be responsive across viewport widths from 320px to 1920px without horizontal overflow.
- **FR-004**: Site MUST meet WCAG 2.1 AA conformance for color contrast, focus visibility, keyboard navigation, and semantic structure.
- **FR-005**: Site MUST render and remain usable for all primary content (text, nav, links, images) with JavaScript disabled.
- **FR-006**: Site MUST provide per-page accessible titles and meta descriptions suitable for search engine indexing and social sharing.
- **FR-007**: Site MUST respect the visitor's `prefers-reduced-motion` and `prefers-color-scheme` preferences where animations or theming are present.

**Landing / Home**

- **FR-010**: Landing page MUST display the owner's name and a one- to two-sentence value-proposition pitch above the fold on a desktop viewport.
- **FR-011**: Landing page MUST present at least one call-to-action linking to either Projects or Contact.

**About**

- **FR-020**: About page MUST contain a bio section, a skills/expertise summary, and a background or career narrative, each with a semantic heading.

**Projects**

- **FR-030**: Projects index page MUST list each project with its title, one- to two-sentence summary, and zero or more tags.
- **FR-031**: Projects index MUST link each entry to its corresponding detail page.
- **FR-032**: Each project detail page MUST display the project title, full description, at least one visual (screenshot or image) when available, and any of the following external links present in the project's data: live demo URL, source repository URL.
- **FR-033**: Project entries MUST be authored as content files (one file per project) so that adding/editing a project does not require code changes to layout or templates.
- **FR-034**: Project content MUST support an ordering signal (e.g., explicit order field or date) so the owner controls the index order.

**Writing / Blog**

- **FR-040**: Writing index page MUST list posts ordered newest-first, with each entry showing title, publish date, and a summary or excerpt.
- **FR-041**: Each post page MUST display the title, publish date, and full post body rendered from Markdown.
- **FR-042**: Posts MUST be authored as Markdown files, one file per post, with frontmatter capturing at minimum title, date, and optional summary.
- **FR-043**: Post rendering MUST support headings, paragraphs, lists, links, inline code, code blocks, images (with alt text), and blockquotes.
- **FR-044**: Writing index MUST display an empty-state message when no posts exist.

**Contact**

- **FR-050**: Contact section/page MUST display the owner's email address as selectable plain text.
- **FR-051**: Contact section/page MUST list links to the owner's professional social profiles, each labeled with the platform name.
- **FR-052**: Contact links to external profiles MUST open in a new tab with appropriate `rel` attributes for safety (`noopener noreferrer`).

### Key Entities

- **Project**: Represents a single portfolio project. Attributes: title, slug, summary, full description, tags (list), screenshots/images (list with alt text), live URL (optional), repository URL (optional), order/date for sorting, optional featured flag.
- **Post**: Represents a single piece of writing. Attributes: title, slug, publish date, summary/excerpt (optional), body (Markdown), optional tags, optional draft flag.
- **Site Profile**: Owner-level identity used across pages. Attributes: name, short pitch, longer bio, skills list, background narrative, contact email, social links (list of platform + URL pairs).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can identify the owner's name, role, and primary contact method within 10 seconds of landing.
- **SC-002**: 100% of pages remain fully usable (primary content visible, navigation functional) with JavaScript disabled.
- **SC-003**: Site achieves WCAG 2.1 AA conformance on every shipped page, verified by automated audit (e.g., axe-core) with zero critical or serious violations.
- **SC-004**: Lighthouse Performance score is at least 90 on the landing page under mobile simulation with default throttling.
- **SC-005**: Largest Contentful Paint on the landing page is under 2.5 seconds on a simulated 4G connection.
- **SC-006**: From any page, a visitor can reach the contact email in at most one click (footer or contact-page link).
- **SC-007**: Adding a new project or post requires editing or creating a single content file with no template or build-configuration changes.
- **SC-008**: Site renders without horizontal scroll on viewport widths from 320px through 1920px.
- **SC-009**: All external links to social profiles and project live/repo URLs are valid (HTTP 200) at launch.

## Assumptions

- Audience is primarily recruiters, hiring managers, and technical peers — not anonymous mass traffic. No need to plan for high-concurrency load.
- Content volume at launch is small: under 20 projects and under 30 posts. Index pages can render all entries without pagination; pagination can be added later if needed.
- Owner authors content directly in the repository (Markdown for posts, structured content files for projects). No CMS, no auth, no editor UI is in scope for v1.
- Hosting is static (CDN-fronted). No server runtime, no database, no user accounts.
- English-only at launch. No internationalization in scope for v1.
- No contact form in v1 — `mailto:` and social links are sufficient. A contact form may be added later if spam volume warrants.
- No analytics in v1 unless added as an explicit later feature; if added, it must be privacy-respecting and not block the no-JS requirement for primary content.
- Search across writing/projects is out of scope for v1; tags are sufficient as discovery aids at this content volume.
- Comments on posts are out of scope.
- Owner controls all content; no user-generated content, no moderation surface.
