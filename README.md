# HD Metali web

Local foundation for a future Croatian HD METALI website. Task 00 supplies architecture, a deliberately minimal public shell, validation boundaries and test tooling; it does not publish a homepage, product catalogue, database schema or operational integrations.

## Prerequisites

- Node.js 22 or later
- pnpm 10 or later (the project records pnpm 11.21.0)

## Local development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:4321`. The starter pages use `noindex` until approved content and a production URL are available.

The development-only design preview is at `http://localhost:4321/design-system`. It is excluded from production builds.

## Quality checks

```bash
pnpm check
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
```

Playwright requires its browser binary once: `pnpm exec playwright install chromium`.

## Project map

- `src/components` — page and island components, grouped by feature
- `src/lib` — framework-independent business logic, validation, search and security
- `src/pages` — static public routes plus reserved API/admin areas
- `supabase` — future local migrations and policy tests only
- `docs` — decisions, security boundaries and staged delivery plan

Read [the architecture notes](docs/ARCHITECTURE.md) before adding a feature.
