# Index — A Job Board

A small, distinctive job board built with Next.js, TypeScript, and Tailwind CSS. Listings are styled as catalog cards in a ledger/index-card aesthetic, browsable, searchable, and filterable, with the ability to file new listings — all backed by the browser's local storage (no backend required).

## Features

### 1. Browse the index (home page, `/`)
- Every job is displayed as a "catalog card" — the page's signature visual element, styled with a punched-hole edge to evoke a library card catalog.
- A sticky search bar filters listings live by title, company, or tag as you type.
- Dropdown filters narrow results by job type (Full-time, Part-time, Contract, Internship) and workplace (Onsite, Remote, Hybrid).
- An entry counter ("N listings on file") updates with the active filters.
- An empty state with a one-click "clear filters" action appears when no listings match.

### 2. View a listing (`/jobs/[id]`)
- Full detail view: title, company, location, workplace badge, type, salary range (formatted per currency), tags, and full description.
- "Apply for this role" button links out to the listing's external apply URL, when provided.
- "Pull this listing" lets the poster remove an entry, with a confirmation prompt to prevent accidental deletion.
- A clean not-found state if a listing ID doesn't exist (e.g., already deleted, or a stale link).

### 3. File a new listing (`/post`)
- A single form to add a new job: title, company, location, workplace, type, salary range and currency, comma-separated tags, description, and an optional apply link.
- Required-field validation (title, company, description) with inline error messaging.
- On successful submission, a "Filed ✓" stamp animates in and the user is redirected to the new listing's detail page.
- New listings appear at the top of the index immediately (sorted by most recently filed).

### 4. Data persistence
- All jobs are stored in the browser's `localStorage` under a single versioned key, seeded with five example listings on first load.
- This keeps the assessment self-contained (no database or API keys required) while still being a fully functional, stateful app. Swapping in a real database (e.g., Postgres via Prisma, or a headless CMS) would only require changing `src/lib/store.ts` — every component already reads/writes through that one module.

## Tech stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with custom design tokens (see `src/app/globals.css`)
- **Fonts:** Fraunces (display), Inter (body), JetBrains Mono (utility/metadata), loaded via `next/font/google`
- **Storage:** Browser `localStorage`, abstracted in `src/lib/store.ts`

## Project structure

```
src/
  app/
    layout.tsx          Root layout, font loading, global metadata
    globals.css          Design tokens, catalog-card styling
    page.tsx              Home: search, filters, listing grid
    post/page.tsx          "File a listing" form
    jobs/[id]/page.tsx     Listing detail page
  components/
    Header.tsx             Site header / nav
    JobCard.tsx             Catalog-card listing preview
  lib/
    types.ts                Job, JobType, Workplace types
    store.ts                 localStorage-backed data layer (read/write/seed)
```

## Running locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Building for production

```bash
npm run build
npm start
```

## CI/CD

`.github/workflows/ci-cd.yml` defines a two-stage pipeline:

1. **Lint & Build** — runs on every push and pull request to `main`. Installs dependencies, runs `next lint`, and runs `next build` to catch type and build errors before merge.
2. **Deploy to Vercel** — runs only on pushes to `main`, after the lint/build job succeeds. Uses the Vercel CLI to pull the project's environment, build, and deploy to production.

### Required GitHub secret

Add this secret in the repository's **Settings → Secrets and variables → Actions**:

- `VERCEL_TOKEN` — a personal access token generated from the [Vercel dashboard](https://vercel.com/account/tokens).

The workflow expects the project to already be linked to Vercel (run `vercel link` once locally so `.vercel/project.json` exists, or set `VERCEL_ORG_ID`/`VERCEL_PROJECT_ID` as additional repo secrets and reference them in the workflow if you'd rather not commit `.vercel/`).

## Notes on the AI-assisted process

This project was scaffolded and built with AI assistance end-to-end: component structure, the design system, the CI/CD workflow, and this documentation were all drafted with AI and then reviewed for correctness (verified locally with `npm run build`).
