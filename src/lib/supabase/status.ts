export function getSupabaseEnvStatus() {
  const url = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const anonKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const serviceRoleKey = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  return {
    urlConfigured: url,
    anonKeyConfigured: anonKey,
    serviceRoleConfigured: serviceRoleKey,
    readyForLiveDb: url && anonKey,
  };
}
