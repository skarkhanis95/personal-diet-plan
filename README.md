# Diet Dashboard

A personal diet dashboard that reads plans from JSON, tracks weight locally, and exports weekly PDFs. Supports multiple profiles (Husband / Wife). No backend; deployable to Vercel as a static site.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build (static export)

```bash
npm run build
```

Output is in the `out/` directory. Serve with any static host or deploy to Vercel.

## Features

- **Today** – Current week and today’s meals (with optional calories/protein)
- **Week** – Weekly meal grid (table on desktop, accordion on mobile) and “Download weekly plan (PDF)”
- **Progress** – Log weight, edit last entry, view total loss, % progress, and a line chart with target line
- **Profiles** – Switch between Husband and Wife in the navbar; active profile and weight logs are stored in `localStorage`

## Data

- Plan lives in `data/family-plan.json`.
- It defines `profiles` (husband, wife), global `meta` (with `startDate` and `totalWeeks`), and shared `plans`.
- Each meal has a `base` plus optional `overrides.husband` / `overrides.wife`. Week is derived from `meta.startDate` and loops after week 8.

## Deploy to Vercel

Connect the repo to Vercel; build command `npm run build`, output directory `out` (for static export). Or use the Vercel CLI.
