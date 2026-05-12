---
title: Hello, world
date: 2026-05-11
summary: First post on the new portfolio. Notes on the stack, the constitution, and why I bothered.
tags: [meta, astro]
---

## Why a new portfolio

The previous version was a half-finished Next.js app from a year and a half ago. It had three
projects on it, no writing, and a footer that linked to a Twitter account I no longer use.

This rewrite is small in scope on purpose. I wanted to:

1. Practice the Spec Kit workflow on a real (if simple) project.
2. Get the constitution out of my head and onto disk.
3. Have somewhere I'd actually want to put new writing.

## The stack

- **Astro** for static generation.
- **Content collections** for projects and posts. Zod schemas catch bad frontmatter at build
  time, which is exactly the kind of guardrail I want when I'm authoring at 11pm.
- **Caddy** on a VPS.

That's it. No CMS, no database, no contact form, no analytics.

## What I learned writing this

The friction in a portfolio isn't the code. It's deciding what goes on it. Spec-first work
helped — by the time I started writing Astro components, the decisions were behind me.

```ts
const out = sortProjects(filterProductionProjects(projects));
```

Small block of code, big payoff in not having to remember the sort rule.

> Constraints are productive. Saying "no comments section" up front saved me a week of
> bikeshedding.

More posts soon.
