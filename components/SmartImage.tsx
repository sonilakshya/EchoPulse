'use client';

import Image, { type ImageLoader, type ImageProps } from 'next/image';

/**
 * Drop-in replacement for next/image.
 *
 * Images on cdn.sanity.io are resized by Sanity's own image CDN (free, no
 * Vercel Image Optimization transformations used). Everything else (local
 * /public files) still goes through the default next/image optimizer.
 *
 * Vercel's free tier allows 5,000 transformations a month; every blog cover
 * and in-article image used to count against that.
 */
const sanityLoader: ImageLoader = ({ src, width, quality }) => {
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
};

export default function SmartImage(props: ImageProps) {
  const src = typeof props.src === 'string' ? props.src : '';
  if (src.startsWith('https://cdn.sanity.io/')) {
    // eslint-disable-next-line jsx-a11y/alt-text
    return <Image loader={sanityLoader} {...props} />;
  }
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} />;
}
