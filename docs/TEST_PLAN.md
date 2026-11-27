# Test plan

Task 00 establishes four gates:

| Gate | Command | Purpose |
| --- | --- | --- |
| Type/Astro | `pnpm check` | strict TS and Astro diagnostics |
| Lint | `pnpm lint` | static code quality |
| Unit | `pnpm test` | business rule and validation tests |
| Build | `pnpm build` | production artifact generation |

Playwright smoke tests verify language, essential heading and skip navigation at desktop and mobile viewports. Install Chromium once before `pnpm test:e2e` if it is absent. Later work must add tests for malformed input, authorization/RLS, keyboard navigation, reduced motion, search/filter behaviour and calculator boundaries.
