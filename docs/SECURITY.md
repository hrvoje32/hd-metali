# Security

## Baseline

- `.env` files are ignored; `.env.example` has placeholders only.
- `PUBLIC_` variables are considered browser-visible. Secrets must never use that prefix.
- The service-role client is separated into a server-only module and is not used by public UI.
- Zod validates quotation input and future action/API input at the boundary.
- User text remains text; unsafe HTML rendering is prohibited without a documented sanitizer review.
- The project collects no personal data in Task 00.

## Before dynamic release

Enable SSR only with the Vercel adapter and environment configuration in the deployment platform. Add rate limiting, origin/CSRF protections appropriate to the chosen mutation mechanism, request-size limits, structured security logging without sensitive fields, a privacy notice/retention policy, Supabase RLS policy tests and an admin authorization test matrix. Do not trust client role claims or use service-role credentials for ordinary user requests.
