import NextImage, { type ImageProps } from 'next/image';

/**
 * next/image with the site's resize rules applied (use this, not next/image).
 *
 * lib/imageLoader.ts can only resize Sanity images (Sanity's free image CDN).
 * Everything else (files in /public, Cloudinary stills, emoji) has no resizer
 * behind it, so the loader returned the same URL for every width. next/image
 * then wrote a srcset of 8 to 10 identical URLs and warned "loader does not
 * implement width" on most pages. Those images are now marked `unoptimized`:
 * one plain src, the same file the browser already picked, and a shorter
 * <img> tag. Sanity images keep the loader and a real responsive srcset.
 */
function srcOf(src: ImageProps['src']): string {
  if (typeof src === 'string') return src;
  return 'default' in src ? src.default.src : src.src;
}

export default function Image(props: ImageProps) {
  const resizable = srcOf(props.src).startsWith('https://cdn.sanity.io/');
  return <NextImage {...props} unoptimized={props.unoptimized ?? !resizable} />;
}
