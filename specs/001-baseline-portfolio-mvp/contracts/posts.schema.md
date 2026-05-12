# Contract: Posts Content Collection

**Collection name**: `posts`
**Location**: `src/content/posts/*.{md,mdx}`
**Defined in**: `src/content/config.ts`

This contract is the source of truth for authoring a post. Schema changes are
breaking changes for content authors.

## Zod schema (canonical)

```ts
import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    summary: z.string().max(280).optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});
```

## Authoring example (Markdown)

```markdown
---
title: Hello World
date: 2026-05-11
summary: First post on the new portfolio. Notes on stack choice and constitution.
tags: [meta, astro]
---

## Why this stack

Body content here. Standard Markdown features supported.
```

## Authoring example (MDX)

```mdx
---
title: An Essay With a Diagram
date: 2026-06-01
summary: A post that needs one inline component.
tags: [design]
---

import Callout from '../../components/Callout.astro';

<Callout>Inline component support comes from `.mdx`.</Callout>

Regular prose continues.
```

## Production filtering

- Entries with `draft: true` MUST be excluded from production builds.
- Entries with `date` in the future MUST also be excluded from production
  builds (unless `draft: true` is explicitly handled; future-dated non-drafts
  are a build error).

## Sort contract for `/writing` index

1. `date` descending.
2. Ties broken by `title` ascending (case-insensitive).

## URL contract

- Index lives at `/writing/`.
- Each post page lives at `/writing/<slug>/` where `<slug>` is the filename
  stem (date prefix on the filename, if used, is part of the slug).

## Rendering contract

Post rendering MUST support:

- Headings (`h1`–`h6`) with semantic hierarchy.
- Paragraphs.
- Ordered and unordered lists, including nested.
- Inline code and fenced code blocks.
- Links (focusable, accessible name from anchor text).
- Images via `![alt](src)` with required non-empty alt text.
- Blockquotes.

## Validation failures

Astro build MUST fail on any schema violation. Missing `title` or `date`
breaks the build; this is intended.
