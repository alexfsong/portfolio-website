---
title: Dora
summary: A local tool for exploring an unfamiliar codebase. It maps the code first, then an LLM can explain parts of it, and every quote it gives is checked against the source.
tags: [typescript, tree-sitter, sqlite, react]
repoUrl: https://github.com/alexfsong/dora
order: 1
featured: true
draft: true
---

## Why I built it

[Alex: one or two sentences about a codebase you had trouble finding your way around.]

The tools I looked at did one of two things. Some draw the structure of a repository and leave you to
work out what it means. Others ask an LLM for a summary, which is easy to read and hard to check. I
wanted the structure to come from the code, and any explanation to point to the lines it describes.

## How it works

`dora index` reads the Python, TypeScript, JavaScript and Go files in a repository. It uses
tree-sitter to find the functions and classes and the calls between them, and saves the result in a
SQLite file. PageRank estimates which ones matter most, and a clustering step groups them into
subsystems. This part doesn't use an LLM.

`dora serve` opens the map in a browser. You can start from a subsystem, look up what calls a
function, or step through a chain of calls in order.

Explanations are optional. Dora sends the code you're looking at, with some context about the code
around it, to Claude or to a model running locally in Ollama. It shows you what will be sent before
the first request of a session.

## Checking the explanations

The model has to quote the lines it's describing and give their line numbers. Dora opens the file
and compares. If a quote doesn't match, Dora asks again with a stricter prompt. If the second answer
fails too, you see a message saying the explanation couldn't be verified, and the reason.

The first version of this check needed an exact match. I tested it on eight pieces of code from chi,
a Go router, and two of the explanations were rejected. In one of them the model had cited lines 166
to 178 but started its quote at 167, because it skipped a comment. I changed the check to ignore
differences in spacing and to accept a quote found within five lines of where the model said it was.
After that, all eight passed.

Eight examples from one repository is a small test. The check also has a limit: it proves that the
quoted code exists, but the model can quote a line correctly and still explain it badly.

## Known problems

Dora matches calls by name. If two files each have a function called `parse`, it prefers the one in
the same file as the call, and otherwise takes the first one it finds. The links are marked as
inferred because of this. Language servers could resolve many of them properly. The code to run
language servers is in the repository, but the indexer doesn't use it yet.

I also haven't measured accuracy or speed on a large codebase. My accuracy test only covers five
calls that were labeled by hand.

## How I worked

Claude was my main coding assistant on this project. [Alex: which decisions were yours, and what did
you change or reject from what it wrote?]

## What's next

[Alex: is this right?] I want to connect the language servers to the indexer, then test the
explanations on more repositories.
