'use client';

/**
 * Site-wide next/image loader (next.config.ts images.loaderFile).
 *
 * Vercel Image Optimization is never used, so the free plan's 5,000
 * transformations a month can not run out:
 *   - cdn.sanity.io images are resized by Sanity's own image CDN (free).
 *   - Everything else (files in /public, already small WebP/JPG) is served
 *     as-is from Vercel's static CDN. Keep new images in /public small
 *     (WebP, about 1000px wide) since nothing resizes them.
 *
 * Render images through components/SiteImage, not next/image directly: it
 * marks the non-Sanity ones `unoptimized`, so they get one plain src instead
 * of a srcset of identical URLs (and no "loader does not implement width"
 * warning).
 */
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (src.startsWith('https://cdn.sanity.io/')) {
    const url = new URL(src);
    const p = url.searchParams;
    const oldW = Number(p.get('w'));
    const oldH = Number(p.get('h'));
    // Keep a cropped aspect ratio (e.g. w=1200&h=630&fit=crop) when resizing.
    if (oldW > 0 && oldH > 0) p.set('h', String(Math.round((oldH * width) / oldW)));
    p.set('w', String(width));
    p.set('q', String(quality || 75));
    p.set('auto', 'format');
    if (!p.has('fit')) p.set('fit', 'max');
    return url.toString();
  }
  return src;
}
