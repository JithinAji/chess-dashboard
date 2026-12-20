# AGENTS.md — Chess Website

A React + TypeScript boilerplate page for the chess website. This file is orientation only: pointers instead of copies, so every fact lives in one place.

## Start here

- **`DEVLOG.md` is the author's journal.** Read it for the story behind a step; never write, edit, reorder, or delete it. It is not a place for agents to log work.
- **Before naming any domain concept**, read [`GLOSSARY.md`](./GLOSSARY.md). It is canonical: use its terms verbatim and honour its _Avoid_ synonyms. If a term you need is missing, propose it before using it.
- **Workflow skills live in [`.agents/skills/`](./.agents/skills/).** `chess-website` holds this project's conventions; `grill-with-docs` runs a design interview that writes glossary terms and ADRs as decisions settle.

## Stack & status

- **React + TypeScript**, built with **Vite**.
- **The app is scaffolded as a featureless boilerplate page.** Entry points are `src/main.tsx` and `src/App.tsx`; build config lives in `vite.config.ts` and `tsconfig*.json`.

## Commands

- `npm install` — install dependencies.
- `npm run dev` — start the Vite development server.
- `npm run build` — type-check and build for production.
- `npm run typecheck` — type-check without emitting files.
- `npm run lint` — run Oxlint.
- `npm run preview` — preview the production build locally.

## Conventions

- **Small, focused changes.** Do not expand scope or add dependencies without asking.
- **Strict TypeScript.** No `any` to silence the compiler; fix the type or surface the decision.
- **Follow existing patterns.** Read neighbouring files before adding a new one; match naming, structure, and imports.
- **Comments explain _why_**, not what the code already says.
- **Boilerplate means boilerplate.** The page is deliberately featureless; chess behaviour arrives as an explicit decision, not as a guess.

## Glossary & ADRs

- **Terms resolve inline.** When a term is settled, add it to `GLOSSARY.md` in the same change: one or two sentences, what it _is_, rejected synonyms under _Avoid_. Language only — no implementation detail, no specs.
- **ADRs sparingly.** Create `docs/adr/NNNN-slug.md` only when a decision is hard to reverse, surprising without context, _and_ the result of a real trade-off. A few sentences — context, decision, why — is the whole template. Scan for the highest existing number before adding one.
- **Neither exists yet.** No `docs/adr/` until the first real decision; `GLOSSARY.md` is a skeleton until the first term resolves.

## Verification

Done means:

1. If `package.json` defines a typecheck or build script, it passes.
2. If it does not, say so and list what you actually checked by hand.
3. Never claim a check passed unless you ran it. Report untested behaviour instead of assuming it works.
