/**
 * Validates an external URL, allowing only http: and https: schemes.
 * Returns the normalized URL string or null if missing/unsafe/malformed.
 */
export function safeExternalUrl(
  url: string | null | undefined,
): string | null {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}
