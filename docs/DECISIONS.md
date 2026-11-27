# Decisions

| ID | Decision | Rationale |
| --- | --- | --- |
| D-01 | Astro static-first | Public industrial catalogue pages benefit from small client payloads and caching. |
| D-02 | React islands only | Interactive tools need React; the narrative site does not need hydration by default. |
| D-03 | Server features deferred | There is no authenticated/dynamic requirement in Task 00, so no remote project or SSR is activated. |
| D-04 | Supabase boundary prepared | PostgreSQL, Auth and Storage meet future needs while RLS preserves an explicit authorization model. |
| D-05 | Price is optional on products | Products can be sold in several units and may require quotation; no universal price is assumed. |
| D-06 | No fake content | Reference assets and verified business inputs were unavailable locally, so the shell avoids factual marketing claims. |
| D-07 | shadcn registry only | `components.json` and admin UI location are prepared; actual shadcn components wait for administration scope and a chosen styling strategy. |
| D-08 | Development-only design route | Astro injects the preview only for `dev`, keeping design samples out of the static production build. |
| D-09 | Fontsource local fonts | Barlow Condensed, Manrope and IBM Plex Mono support Latin Extended and avoid a runtime font CDN dependency. |
| D-10 | Logo assets deferred | The chat image offers visual direction but no extractable source file was available to prepare faithful web assets. An approved vector remains a production prerequisite. |
