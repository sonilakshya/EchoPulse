import { createClient } from 'next-sanity';
import { createImageUrlBuilder } from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url';

/**
 * Sanity client for EchoPulse blog.
 *
 * Project + dataset are set in the Sanity Studio (blog-for-echopulse/sanity.config.ts).
 * We mirror them here so the main Next.js app can query the same content.
 *
 * Env vars (set in .env.local for dev; in prod they are `vars` in wrangler.jsonc
 * on the Cloudflare Worker). Read-only and public by design: never put a
 * Sanity token in a NEXT_PUBLIC_* variable.
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=qkz53g2a
 *   NEXT_PUBLIC_SANITY_DATASET=production
 *
 * Defaults are fine for now — the project is public-readable.
 */
export const SANITY_PROJECT_ID =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'qkz53g2a';
export const SANITY_DATASET =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const SANITY_API_VERSION = '2024-01-01';

export const sanityClient = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  apiVersion: SANITY_API_VERSION,
  // Off on purpose. Pages now cache Sanity reads for a day and rely on the
  // /api/revalidate webhook for freshness. The webhook fires the moment a
  // post is published, and Sanity's API CDN can still hand back the previous
  // version for a short while after that; with the CDN on, the page would
  // re-render from the stale copy and keep it for up to 24 hours. Next's own
  // fetch cache sits in front of this client, so Sanity only sees a request
  // when a page actually re-renders (build, webhook, or the daily window).
  useCdn: false,
  perspective: 'published',
});

/**
 * Cache tag on every Sanity read. /api/revalidate calls
 * revalidateTag(SANITY_TAG) so every page that reads Sanity (home, /blog,
 * /blog/page/N, posts, /services, ICP pages, sitemap, RSS) refreshes together,
 * including any page added later that uses these helpers.
 */
export const SANITY_TAG = 'sanity';

/**
 * One hour. Freshness comes from the webhook; this is only the safety net if
 * a webhook call is ever missed. Route segment `revalidate` exports must be
 * literals, so pages repeat 3600 rather than import this.
 */
export const SANITY_REVALIDATE_SECONDS = 3600;

/** Fetch options for every cached Sanity read. */
export const SANITY_FETCH_OPTIONS = {
  next: { revalidate: SANITY_REVALIDATE_SECONDS, tags: [SANITY_TAG] },
};

const builder = createImageUrlBuilder(sanityClient);

/**
 * Use to build URLs for any Sanity image asset (the `mainImage` field, inline
 * block images, etc.). Example:
 *
 *   <img src={urlFor(post.mainImage).width(1200).height(630).url()} />
 */
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

// Alias for backward-compat with app/blogs/** which was written against the
// old export name `client`.
export const client = sanityClient;

export interface BlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  excerpt?: string;
  author?: string;
  readTime?: number;
  mainImage?: unknown;
  mainImageUrl?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  content?: any[];
}
