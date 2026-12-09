'use client';

import NextLink from 'next/link';
import { useState, type ComponentProps } from 'react';

type Props = ComponentProps<typeof NextLink>;

/**
 * Drop-in replacement for next/link that prefetches on intent (hover, focus,
 * touch) instead of when the link scrolls into view.
 *
 * Why: on Cloudflare Workers every prefetch is a billed Worker request. With
 * the default viewport prefetch, Next 16 sends about 4 RSC requests per
 * visible link, and a phone scrolling the homepage to the footer fired 79 of
 * them (measured 9 Dec 2026), so one page view cost about 80 Worker requests
 * instead of 1. Prefetching on intent keeps clicks fast on desktop (hover
 * starts the fetch 100 to 300 ms before the click) and on phones (touchstart
 * fires before the tap completes), while a view with no clicks costs one
 * request. Pattern from node_modules/next/dist/docs/01-app/02-guides/prefetching.md.
 *
 * An explicit `prefetch` prop from the caller is always respected.
 */
// scroll defaults to false: Next 16.4 scrolls a new page into view by calling
// scrollIntoView on every top-level element of the page, and the last ones
// (style tags after the footer) sent visitors to the bottom of the page.
// components/SmoothScroll.tsx puts every new page at the top (or its #hash).
export default function IntentLink({ prefetch, scroll = false, onMouseEnter, onFocus, onTouchStart, ...rest }: Props) {
  const [intent, setIntent] = useState(false);
  const resolved = prefetch !== undefined ? prefetch : intent ? null : false;
  return (
    <NextLink
      {...rest}
      prefetch={resolved}
      scroll={scroll}
      onMouseEnter={(e) => {
        if (!intent) setIntent(true);
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        if (!intent) setIntent(true);
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        if (!intent) setIntent(true);
        onTouchStart?.(e);
      }}
    />
  );
}
