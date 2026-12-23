/**
 * Path for a URL hash left over from hash routing ("#/familia" -> "/familia"),
 * or null when the hash is a plain in-page anchor ("#team") or empty.
 */
export function legacyHashPath(hash: string): string | null {
  return hash.startsWith('#/') ? hash.slice(1) : null
}
