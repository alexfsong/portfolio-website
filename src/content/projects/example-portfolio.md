---
title: Portfolio Website
summary: Static portfolio built with Astro, deployed to a self-hosted VPS behind Caddy.
tags: [astro, typescript, static-site]
liveUrl: https://portfolio.example.com
repoUrl: https://github.com/alexfsong/portfolio-website
screenshots:
  - src: ./_assets/portfolio-home.svg
    alt: Landing page mockup showing the hero with name, pitch, and primary navigation.
order: 1
date: 2026-05-11
featured: true
---

## Why this exists

This is the portfolio site you're looking at. It is also the first end-to-end exercise of the
Spec Kit workflow on this repository — every page, content collection, and deploy script that
ships was first written down in `spec.md`, `plan.md`, and `tasks.md`.

## Stack

- **Astro** for static generation. Zero client JS by default.
- **Content collections** for `projects` and `posts`. Typed Zod schemas catch bad frontmatter at
  build time.
- **MDX** in reserve for posts that need inline components.
- **Caddy** on a VPS for serving and automatic HTTPS.

## What I learned

Static sites are still the right answer for a portfolio. The biggest wins were spending the
time to write a real constitution and committing to spec-first work — it made every later
decision faster.
