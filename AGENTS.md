# AGENTS.md

## Project Overview

**Finance Bro** is a trilingual (English, French, Arabic — with RTL support) corporate-finance study platform built from the CH01–CH02 course material in `docs/`. It is meant for students revising on their own and for the teacher using it in class: lesson reader, Excel-free calculators, and a floating glossary.

- **Stack:** Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript, Tailwind CSS 4, GSAP (landing only), Vitest + Testing Library.
- **Routes:** `/[lang]` landing page and `/[lang]/dashboard` with `tools`, `lessons`, `settings`. `src/proxy.ts` redirects locale-less paths using `Accept-Language`; supported locales are `en`, `fr`, `ar`.
- **Features:** 38 finance calculators (interest, discount, annuities, loans, bonds, equities, valuation) with amortization schedules; 17 lessons translated into all three languages; searchable glossary widget; dark/light theme and widget visibility persisted in `localStorage`; print-friendly lesson view.
- **Design:** the landing page is antigravity-led (glass surfaces, isometric grid, GSAP scroll motion) on the Expo palette; dashboard and inner pages follow `DESIGN.md` strictly — monochrome, no gradients, Inter, pill geometry, generous spacing.
- **Source gaps:** `CH02 complet .md` references 20 missing formula images and the lessons are condensed rather than verbatim. Items needing teacher/user review are tracked in `docs/NEEDS_INTERVENTION.md`.

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm test` — Vitest test suite

Run `npm run lint` and `npm test` after changes to verify code correctness.

## Project Structure (feature-based)

- `src/app/` — routes, layouts, `globals.css`. Top composition layer only.
- `src/features/<feature>/` — one folder per business domain (e.g. `landing/`, `auth/`, `portal/`). Inside a feature, organize files by kind exactly like the shared modules below (`components/`, `hooks/`, `utils/`, `types/`, `constants/`, `lib/`) instead of leaving them flat — but create **only the folders that feature actually needs** (e.g. no `constants/` if it has none). Never import from another feature.
- `src/components/`, `src/hooks/`, `src/utils/`, `src/types/`, `src/constants/`, `src/lib/`, `src/db/` — shared modules used by both `app` and features. Never import from `app` or `features`.

Dependency flow is strictly unidirectional: shared → features → app. Component files are named `PascalCase.tsx`. Tests are colocated with their code as `*.test.ts(x)`.

## Git Workflow (branching & release)

- **`main` is production.** It is the only branch that gets deployed to Vercel (production). Never commit directly to `main` for feature work.
- **`dev` is the working branch.** All development happens here. Run `npm run lint` and `npm test` before pushing.
- **Feature work**: create a feature branch off `dev` (e.g. `feat/...`, `fix/...`), open a Pull Request into `dev`, review, then merge.
- **Releasing**: open a Pull Request from `dev` into `main` and merge it manually (with approval) to ship to production. Vercel deploys `main` automatically.
- **Hotfixes**: branch off `main`, fix, PR into `main` (and back-merge into `dev`).
- Keep `main` and `dev` in sync: after a release, `dev` should be reset/fast-forwarded to `main`.

## Project Rules

- Always read and strictly adhere to the styling constraints defined in @DESIGN.md when building frontend components.
- Every new feature, component, utility, or route must ship with extensive tests alongside it (`*.test.ts(x)` colocated in the same folder). Cover rendering, user interactions, error states, and edge cases — not just the happy path. Run `npm test` and keep the suite green.
- **New Tailwind classes need the dev CSS rebuilt.** Turbopack caches the CSS
  module by the content of `src/app/globals.css`, and the Tailwind scan is frozen
  inside that cache entry — so a class that only appears in a brand new file is
  missing from the stylesheet until the CSS is rebuilt. Changing the *content* of
  `globals.css` (a `touch` is not enough) or deleting `.next/dev/cache/turbopack`
  and restarting `npm run dev` does it. Check the served CSS before assuming a
  layout bug is in your markup.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
