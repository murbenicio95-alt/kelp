/** Returns null while .env.local is missing or still has placeholder values. */
export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";

  const isValid =
    URL.canParse(url) &&
    /^https?:/.test(url) &&
    /^[A-Za-z0-9._-]{20,}$/.test(key);

  return isValid ? { url, key } : null;
}
