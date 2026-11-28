/**
 * One date format for every post date on the site.
 *
 * toLocaleDateString() without a timeZone uses the zone of whatever renders
 * it: UTC on the server, the visitor's zone in the browser. A post published
 * at 20:00 UTC on 4 October then read "Oct 5" on /blog (rendered in an Indian
 * browser) and "October 4" inside the article (rendered on the server), and
 * the server and browser copies of /blog disagreed, which is React error #418.
 *
 * Fixed to Asia/Kolkata: the publisher (scripts/publish-blog.mjs) counts
 * publishing days in that zone, so the date shown is the day it was published.
 */
const ZONE = 'Asia/Kolkata';

export function formatPostDate(iso?: string | null, month: 'short' | 'long' = 'short'): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('en-US', { year: 'numeric', month, day: 'numeric', timeZone: ZONE });
}
