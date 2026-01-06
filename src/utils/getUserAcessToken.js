export function getAccessToken() {
  // Find the supabase auth key (starts with sb-)
  const key = Object.keys(localStorage).find(k =>
    k.startsWith("sb-") && k.endsWith("-auth-token")
  );

  if (!key) return null;

  try {
    const session = JSON.parse(localStorage.getItem(key));

    // Standard Supabase login
    if (session?.access_token) return session.access_token;

    // OAuth login (Google, GitHub, etc.)
    if (session?.provider_token) return session.provider_token;

    return null;
  } catch (e) {
    console.error("Failed parsing Supabase session:", e);
    return null;
  }
}
