/**
 * Addresses that used to be real and are not any more.
 *
 * Code defaults are easy to change. CMS content is not, because it outlives the
 * deploy that introduced it and needs someone with Studio access to touch it. A
 * retired address sitting in a Sanity document will therefore keep rendering
 * long after every default in this repo has moved on, and every click on it is a
 * bounce we never see.
 *
 * So the denylist is the backstop. Anything here is stripped at the point of
 * render regardless of where it came from, which means retiring an address is a
 * code change rather than a request to whoever holds the CMS credentials.
 */
const RETIRED_EMAILS = new Set(["kshetra@psychedelicsafari.guide"]);

/** Returns the address, or undefined if it has been retired. */
export function liveEmail(email: string | undefined | null): string | undefined {
  const trimmed = email?.trim();
  if (!trimmed) return undefined;
  return RETIRED_EMAILS.has(trimmed.toLowerCase()) ? undefined : trimmed;
}

/**
 * Returns the href, or the fallback if it is a `mailto:` pointing at a retired
 * address. Circuit event CTAs are stored as free-text hrefs, so a dead mailbox
 * can hide in there as easily as in a plain email field.
 */
export function liveHref(href: string | undefined | null, fallback: string): string {
  const trimmed = href?.trim();
  if (!trimmed) return fallback;
  const mailto = /^mailto:([^?]+)/i.exec(trimmed);
  if (mailto && RETIRED_EMAILS.has(mailto[1].trim().toLowerCase())) return fallback;
  return trimmed;
}
