import { createClient } from '@supabase/supabase-js';
import { getPublicEnv } from '../../config/env';

/** Browser client intentionally has access only to the anon key. */
export function createSupabaseBrowserClient(env: Record<string, string | undefined>) {
  const { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY } = getPublicEnv(env);
  if (!PUBLIC_SUPABASE_URL || !PUBLIC_SUPABASE_ANON_KEY) {
    throw new Error('Public Supabase configuration is not available.');
  }
  return createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY);
}
