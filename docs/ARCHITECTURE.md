# Architecture

## Shape

Astro is the delivery layer: public catalogue and editorial pages are static by default for low JavaScript cost and strong caching. React is configured for isolated interactive surfaces only—search/filtering, quotation basket, calculators, chatbot and future administration UI. GSAP is reserved for progressive-enhancement motion and must respect reduced motion.

`src/lib` contains framework-independent calculation, search, validation, security and database-adapter code. Page components assemble UI; they do not own rules or make privileged database calls. This separation allows future e-commerce flows to reuse product, variant, unit and quotation logic.

## Rendering boundary

The project currently uses `output: 'static'`. When an authenticated admin route, a protected API endpoint or an Astro Action is introduced, switch to `output: 'server'`, add the official `@astrojs/vercel` adapter, and retain prerendering for public routes. This is deliberately deferred: no dynamic feature exists in Task 00.

## Data boundary

Supabase is the future PostgreSQL/Auth/Storage provider. Browser code may use only `PUBLIC_SUPABASE_URL` and an anon key. The service-role key is server-only in `supabase.server.ts` and is never imported by a client island. RLS is the primary data-access boundary; API checks are a second boundary, not a substitute.

## Feature map

| Concern | Home |
| --- | --- |
| Shared shell | `src/components/layout` |
| Product model/search | `src/types`, `src/lib/search`, `src/components/products` |
| Calculations | `src/lib/calculators`, `src/components/calculators` |
| Quotation | `src/lib/validation`, `src/components/quotation`, future `src/actions` |
| Auth/admin | `src/lib/auth`, `src/components/admin`, `src/pages/admin` |
| External boundary | `src/pages/api`, Astro Actions |

Future i18n uses Croatian (`hr`) source strings and locale-aware routes/configuration when a second approved language is introduced. Do not duplicate pages until translations and locale SEO policy exist.
