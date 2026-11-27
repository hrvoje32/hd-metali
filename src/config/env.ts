import { z } from 'zod';

const publicEnvSchema = z.object({
  PUBLIC_SITE_URL: z.url().optional(),
  PUBLIC_SUPABASE_URL: z.url().optional(),
  PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),
});

export function getPublicEnv(env: Record<string, string | undefined>) {
  return publicEnvSchema.parse(env);
}

/** Validate server-only runtime configuration before enabling authenticated routes. */
export function requireServerEnv(env: Record<string, string | undefined>) {
  return z
    .object({
      SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
    })
    .parse(env);
}
