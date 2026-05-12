# Contract: Projects Content Collection

**Collection name**: `projects`
**Location**: `src/content/projects/*.md`
**Defined in**: `src/content/config.ts`

This contract is the source of truth for what authoring a project file looks
like. Any change to the schema is a breaking change for content authors and
MUST be reflected in this document in the same commit.

## Zod schema (canonical)

```ts
import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      summary: z.string().min(1).max(280),
      tags: z.array(z.string()).default([]),
      liveUrl: z.string().url().optional(),
      repoUrl: z.string().url().optional(),
      screenshots: z
        .array(
          z.object({
            src: image(),         // astro:assets-aware
            alt: z.string().min(1),
          }),
        )
        .default([]),
      order: z.number().int().optional(),
      date: z.coerce.date().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});
```

## Authoring example

```markdown
---
title: Portfolio Website
summary: Static portfolio built with Astro, deployed to a self-hosted VPS behind Caddy.
tags: [astro, typescript, static-site]
liveUrl: https://example.com
repoUrl: https://github.com/example/portfolio
screenshots:
  - src: ./_assets/portfolio-home.png
    alt: Landing page showing hero and primary navigation.
order: 1
date: 2026-05-11
featured: true
---

Long-form description of the project goes here. Markdown is fully supported,
including headings, lists, links, and code blocks.
```

## Production filtering

- Entries with `draft: true` MUST be excluded from production builds.
- Drafts MAY be included in `astro dev` for preview purposes.

## Sort contract for `/projects` index

1. `featured === true` group first.
2. Within group, `order` ascending if present (entries without `order` sort
   after entries with `order`).
3. Then `date` descending (entries without `date` sort last).
4. Then `title` ascending (case-insensitive) as final tiebreak.

## URL contract

- Index lives at `/projects/`.
- Each project detail page lives at `/projects/<slug>/` where `<slug>` is the
  filename stem.

## Validation failures

Astro build MUST fail on any schema violation. Authors get a typed error at
build time; no silent fallbacks.
