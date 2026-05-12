# Phase 1 Data Model: Baseline Portfolio Website MVP

**Date**: 2026-05-11

The site has no database. "Data" = typed content files + a TS site-profile
module, both authored by the owner and consumed at build time.

## Entities

### 1. Project

Source: `src/content/projects/<slug>.md` (one file per project).
Type: Astro content collection `projects`.

**Frontmatter fields**:

| Field         | Type                          | Required | Notes                                                            |
| ------------- | ----------------------------- | -------- | ---------------------------------------------------------------- |
| `title`       | string                        | yes      | Display title.                                                   |
| `summary`     | string (1–280 chars)          | yes      | One- to two-sentence summary for index card.                     |
| `tags`        | string[]                      | no       | Lowercase, kebab-case preferred. Defaults to `[]`.               |
| `liveUrl`     | url                           | no       | External demo URL.                                               |
| `repoUrl`     | url                           | no       | Source repository URL.                                           |
| `screenshots` | array of `{ src, alt }`       | no       | `src` is a relative path, processed by `astro:assets`. `alt` required when present. |
| `order`       | number                        | no       | Lower numbers sort first; ties broken by `date` then `title`.    |
| `date`        | date (`YYYY-MM-DD`)           | no       | Used as secondary sort and may render on detail page.            |
| `featured`    | boolean                       | no       | Optional flag for future landing-page highlighting; default `false`. |
| `draft`       | boolean                       | no       | If `true`, excluded from index and detail routes in production.  |

**Body**: Markdown. Rendered on the project detail page.

**Slug**: Derived from the filename (`my-project.md` → slug `my-project`).

**Validation rules**:

- `title` and `summary` non-empty.
- `summary` ≤ 280 chars.
- `liveUrl`/`repoUrl` must be valid URLs when present.
- `screenshots[*].alt` must be non-empty when an entry is present (a11y).
- `date` parses as ISO date when present.

**Ordering on Projects index**:

1. `featured: true` first (stable within group).
2. Then by `order` ascending if present.
3. Then by `date` descending.
4. Then by `title` ascending.

### 2. Post

Source: `src/content/posts/<slug>.md` or `<slug>.mdx`.
Type: Astro content collection `posts`.

**Frontmatter fields**:

| Field      | Type                  | Required | Notes                                                      |
| ---------- | --------------------- | -------- | ---------------------------------------------------------- |
| `title`    | string                | yes      | Post title.                                                |
| `date`     | date (`YYYY-MM-DD`)   | yes      | Publish date. Drives ordering and display.                 |
| `summary`  | string (≤ 280 chars)  | no       | Excerpt for the index.                                     |
| `tags`     | string[]              | no       | Lowercase, kebab-case preferred.                           |
| `draft`    | boolean               | no       | If `true`, excluded from production index and detail.      |

**Body**: Markdown or MDX. Rendered with prose styles on the post page.

**Slug**: From filename.

**Validation rules**:

- `title` non-empty.
- `date` is a valid past or present ISO date (no future-dated posts unless
  `draft: true`).
- `summary` ≤ 280 chars if present.

**Ordering on Writing index**:

1. By `date` descending.
2. Ties broken by `title` ascending.

### 3. Site Profile

Source: `src/data/site.ts` (single TS module exporting a typed object).
Type: Plain TS, not a content collection.

**Shape**:

```ts
export interface SiteProfile {
  name: string;                // e.g., "Alex Song"
  shortPitch: string;          // one to two sentences, landing hero
  bio: string;                 // multi-paragraph plain text or markdown string
  skills: string[];            // short list of skills/areas
  background: string;          // career narrative (plain text or markdown)
  email: string;               // selectable plain text on contact page
  socials: Array<{
    platform: string;          // human label, e.g., "GitHub", "LinkedIn"
    url: string;               // absolute URL
  }>;
  meta: {
    siteTitle: string;         // default <title> base, e.g., "Alex Song — Portfolio"
    description: string;       // default meta description
    canonicalOrigin: string;   // e.g., "https://portfolio.example.com"
  };
}
```

**Validation**: TS types enforce shape at build time. Runtime sanity check
asserts non-empty strings for `name`, `shortPitch`, `email`, and at least one
entry in `socials`.

## Derived data

- **All projects (sorted)**: `getCollection('projects')`, filter out drafts in
  production, sort per rules above. Used by Projects index.
- **All posts (sorted)**: `getCollection('posts')`, filter drafts in
  production, sort newest first. Used by Writing index and (optionally) for
  any "latest posts" widget on landing later.
- **Tags index** (post-MVP optional): union of all `tags` from projects and
  posts. Not rendered at MVP per spec; data shape supports it for free.

## Relationships

- `Project` → none. Standalone entries.
- `Post` → none. Standalone entries.
- `SiteProfile` → consumed by every layout (`Base.astro` reads `meta`, header
  uses `name`, footer uses `email` + `socials`).

## State transitions

None. Content is authored, optionally toggled with `draft: true/false`, and
rebuilt. There are no runtime state changes.

## File / path conventions

```
src/
├── data/
│   └── site.ts
└── content/
    ├── config.ts                 # defineCollection schemas
    ├── projects/
    │   ├── _assets/              # screenshots etc. (underscore-prefixed so
    │   │                         #   Astro does not treat them as entries)
    │   ├── project-one.md
    │   └── project-two.md
    └── posts/
        ├── 2026-05-hello-world.md
        └── 2026-06-some-essay.mdx
```

Filenames for posts may optionally start with the publish date (`YYYY-MM-...`)
for filesystem-level chronological browsing; the canonical sort source is the
`date` field, not the filename.
