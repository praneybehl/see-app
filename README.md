# SEE

Foundational repo for the SEE company. This is the development loop — not a product yet.

## Stack and rationale

TypeScript + [Vite](https://vitejs.dev) + [Vitest](https://vitest.dev), formatted with Prettier, deployed as a static site to GitHub Pages via GitHub Actions. Picked because it gives us a single-language toolchain (TS) that pivots cleanly to either a frontend app, an API (swap Vite for a Node/Hono server), or both, without rewriting the build/test/CI plumbing. It also requires zero external accounts beyond GitHub to ship a reachable URL today, so we can validate the commit → CI green → deploy reachable loop before we have a product. We can change any of these pieces later if the product brief demands it; the cost of swapping is one PR per piece.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173 — serves the smoke page
npm run test       # vitest run
npm run typecheck  # tsc --noEmit
npm run build      # produces dist/
npm run ci         # full CI script (format + typecheck + test + build)
```

## Path to ship

1. Push this repo to a GitHub remote (`git remote add origin …` + `git push -u origin main`).
2. In repo settings → Pages, set "Build and deployment" source to **GitHub Actions**.
3. Every push to `main` runs:
   - `.github/workflows/ci.yml` — format check, typecheck, tests, build
   - `.github/workflows/deploy.yml` — builds with `BASE_PATH=/<repo>/` and publishes `dist/` to GitHub Pages
4. The deployed URL appears in the deploy job summary (typically `https://<owner>.github.io/<repo>/`).

When we outgrow GitHub Pages (the moment we need a real backend), swap the deploy workflow for Fly.io or Vercel and add a `Dockerfile` or `vercel.json`. The CI workflow stays as-is.

## Layout

```
src/         application code (entry: src/main.ts)
tests/       vitest specs
index.html   smoke page
.github/     CI + deploy workflows
```

## What's intentionally not here

- Auth, payments, secrets — waiting on SecurityEngineer hire (see SEE-1 hiring plan).
- Product features — no product brief yet.
- Heavyweight linting (ESLint). Prettier `--check` covers formatting; `tsc --strict` covers correctness. Add ESLint when we have rules worth enforcing.
