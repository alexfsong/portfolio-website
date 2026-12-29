---
title: Montessori
summary: An AI tutor that teaches by asking questions. It remembers what you know between sessions and tests you on it again later.
tags: [typescript, next.js, postgres, mcp]
repoUrl: https://github.com/alexfsong/Montessori
order: 2
featured: true
draft: true
---

## Where it started

I used Jane Street's open-source `socratic-tutor` skill for Claude to study Kubernetes, and stayed
with it for five or six hours in one day. It asked me questions and built on my answers. LLMs already
have the material from most classes, and this convinced me they could be an engaging way to learn it.

Two things got in the way of studying for longer than a day. To carry on in a new chat, you had to
copy a block of saved state into it. The tutor also scored my progress itself, and it was generous.

## What I added

**A record.** A server stores each topic, every graded answer and my level in each skill. I can study
in a Claude chat, which reads the record through an MCP connector, or in a small web app. It's a
Next.js app on Vercel with a Postgres database on Neon.

**Rules for levels.** The model still grades each answer, but code decides whether my level changes.
Going up takes two correct answers, and at least one has to be without a hint. Getting a review
question wrong later brings the level back down.

**Reviews.** The server uses FSRS, an open-source spaced repetition algorithm, to decide when I
should see something again. The tutor works those questions into the conversation without announcing
them.

## What changed after I used it

The first version had a dashboard with a message to copy, a re-test form and a list of things to
watch for. When I used it, I couldn't tell what I was supposed to do there. I removed all of that and
moved everything into the conversation.

The instructions for the tutor had grown to about 330 lines, and most of them were about saving data.
I moved that work to the server, and the instructions are now about 110 lines, close to the length of
the original skill.

I also found a case where asking questions doesn't work. While I was studying model benchmarks, the
tutor kept hinting at a setting it had never told me about, and I guessed wrong. Now it tells me a
fact before it asks a question that depends on it.

## Where it is now

I'm the only person using it. Most of the teaching still comes from Jane Street's skill and from the
model. My part is the memory, the level rules and the review schedule.

I don't know yet whether it helps me remember more. I added a report that checks whether I can still
answer correctly a week and a month after reaching a level. [Alex: add a result here once you have
one.]

## How I worked

Claude was my main coding assistant on this project. [Alex: which decisions were yours, and what did
you change or reject from what it wrote?]

## What's next

First I want to find out whether what I learn lasts. After that, I want the teaching to adapt to the
person using it, and to let other adults try it.
