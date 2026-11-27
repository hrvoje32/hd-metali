# Working agreement

- Use `pnpm`; do not create lockfiles for other package managers.
- Keep public pages static unless a route needs authenticated or per-request behaviour.
- Use Astro components by default. Hydrate a React island only for genuine interaction.
- Put business rules in `src/lib`, not in `.astro` or React components.
- Validate every boundary with Zod. Treat browser input and Supabase data as untrusted.
- Never expose a service-role key or use it in browser-imported modules.
- Use Croatian for public UI. Do not publish unverified company facts, inventory, prices or certificates.
- Preserve reduced-motion, keyboard access and visible focus states.
- Do not deploy, create cloud resources, change the live site or create commits without explicit instruction.
