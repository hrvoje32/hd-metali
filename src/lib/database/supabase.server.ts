import { createClient } from '@supabase/supabase-js';
import { requireServerEnv } from '../../config/env';

/**
 * Server-only client. Import this module exclusively from API routes, Astro
 * actions, middleware, or other server-side code after SSR is enabled.
 */
export function createSupabaseAdminClient(env: Record<string, string | undefined>) {
  const publicUrl = env.PUBLIC_SUPABASE_URL;
  if (!publicUrl) throw new Error('PUBLIC_SUPABASE_URL is required on the server.');

  const { SUPABASE_SERVICE_ROLE_KEY } = requireServerEnv(env);
  return createClient(publicUrl, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
