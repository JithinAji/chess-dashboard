---
name: chess-website
description: Conventions for the chess-website repo — React + TypeScript stack rules, the read-only DEVLOG.md rule, and the glossary/ADR workflow. Use when working in this repository.
---

# Chess Website

Project conventions for this repo. `AGENTS.md` is the source of truth for orientation; this skill is the short, actionable version.

## Hard rules

- **`DEVLOG.md` is the author's.** Read it if useful; never write, edit, reorder, or delete it. Do not add entries on the author's behalf.
- **Never invent commands.** `package.json` does not exist yet. Document only scripts that actually exist.
- **Strict TypeScript.** No `any` to silence errors.
- **Small focused changes.** No scope creep, and no new dependencies without asking.

## Stack

React + TypeScript, built with Vite. The app is not scaffolded; do not assume `src/` or config files exist.

## When a term or decision settles

- **Term** → add it to `GLOSSARY.md` in the same change. One or two sentences, define what it _is_, list rejected synonyms under _Avoid_. No implementation detail, no specs, no general programming concepts.
- **Decision** → offer an ADR only if it is hard to reverse, surprising without context, and a real trade-off. Then write `docs/adr/NNNN-slug.md` (scan for the highest existing number) as a few sentences: context, decision, why.

## Done

- Run typecheck/build if `package.json` defines them.
- Otherwise state exactly what you checked and that no automated check exists.
- Never report an unrun check as passing.
