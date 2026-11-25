/**
 * Readable file names for Sanity CDN images, for Google Images.
 *
 * Sanity serves any image under a "vanity" file name appended to its path:
 *   https://cdn.sanity.io/images/<p>/<d>/<hash>-1200x630.png/<name>.png?w=...
 * returns the same image (checked on this project's CDN, 25 Nov 2026). Google
 * reads the file name as a weak relevance signal, so a cover served as
 * `.../how-to-get-cited-by-chatgpt.png` says what it shows, where the hash
 * says nothing. Non-Sanity URLs are returned unchanged.
 */
export function withVanityName(url: string | null | undefined, name: string): string | undefined {
  if (!url) return undefined;
  const m = url.match(/^(https:\/\/cdn\.sanity\.io\/images\/[^?]+?\.(png|jpe?g|webp|gif))(\?.*)?$/i);
  if (!m) return url;
  const base = m[1];
  if (/\/[^/]+\.(png|jpe?g|webp|gif)\/[^/]+$/i.test(base)) return url; // already has one
  const safe = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 90) || 'image';
  return `${base}/${safe}.${m[2].toLowerCase()}${m[3] ?? ''}`;
}

/** The founder photo and the logo, with names Google can read. */
export const FOUNDER_PHOTO = {
  url: 'https://echopulse.media/lakshya-soni-founder-echopulse-media.jpg',
  width: 1487,
  height: 1594,
  caption: 'Lakshya Soni, founder of EchoPulse Media',
};
export const BRAND_LOGO = {
  url: 'https://echopulse.media/echopulse-media-logo.png',
  width: 512,
  height: 512,
  caption: 'EchoPulse Media logo',
};
