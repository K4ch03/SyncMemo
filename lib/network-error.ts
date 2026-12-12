// Supabase returns plain objects for database errors, so match on name/message, not on class.
// The wording differs per browser: Chrome / Firefox / Safari.
export function isNetworkError(e: unknown): boolean {
  if (typeof e !== "object" || !e) return false;
  const { name, message } = e as { name?: unknown; message?: unknown };
  return name === "AuthRetryableFetchError" ||
    /failed to fetch|networkerror when attempting to fetch|load failed|fetch failed/i.test(String(message ?? ""));
}
export const retryDelay = (attempt: number) => Math.min(30000, 2000 * 2 ** attempt);
