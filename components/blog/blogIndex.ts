import { cache } from 'react';
import type { IndexPost } from '@/components/BlogIndexClient';
import { getAllPosts, resolveCategory } from '@/lib/blog';
import { urlFor } from '@/lib/sanity';
import { BLOG_REDIRECTS } from '@/lib/redirects';
import { topicFor } from '@/components/blog/topics';

/**
 * Server-side data and page maths for the blog index: /blog is page 1 and
 * /blog/page/N are the rest. The routes and the sitemap all read from here, so
 * they can never disagree about how many pages exist or which post is where.
 *
 * Page 1 opens with the newest post as the "Latest post" lead, followed by a
 * full list. Every later page is a full list. So page 1 lists 1 +
 * POSTS_PER_PAGE posts and every other page lists POSTS_PER_PAGE.
 */
export const POSTS_PER_PAGE = 24;
const FEATURED = 1;

/**
 * Every post the index lists, newest first, enriched server-side so the client
 * component carries no server-only imports (Sanity client / image builder).
 *
 * A slug carrying a BLOG_REDIRECTS entry 301s away, so listing it here would
 * hand every reader a card that bounces them to a different URL. Until Sept
 * 2026 this filter was a no-op, because all 65 redirected slugs were also
 * unpublished in Sanity and getAllPosts never returned them. That stopped
 * being true when the MagicBNB case study moved to /case-studies: it is still
 * published, so without this line the index would keep advertising the old
 * path. Same guard the sitemap already applies, for the same reason.
 *
 * Wrapped in cache() so generateMetadata and the page share one fetch.
 */
export const getIndexPosts = cache(async (): Promise<IndexPost[]> => {
  const posts = (await getAllPosts()).filter((post) => !(post.slug in BLOG_REDIRECTS));
  return posts.map((post) => ({
    _id: post._id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    author: post.author,
    readTime: post.readTime,
    publishedAt: post.publishedAt,
    resolvedCategory: resolveCategory(post),
    topic: topicFor(post.service, post.category),
    coverText: post.coverText?.trim() || null,
    updatedAt: updatedDate(post.publishedAt, post.lastChecked),
    imageSrc: post.mainImage?.asset
      ? urlFor(post.mainImage).width(1200).height(630).fit('crop').auto('format').url()
      : post.mainImageUrl || null,
  }));
});

/**
 * The "Updated" date for a post, by the same rule the post page uses
 * (app/blog/[slug]/page.tsx, showUpdated): the stored lastChecked date, and
 * only when it is more than a day after publishing. Never _updatedAt.
 */
function updatedDate(publishedAt?: string, lastChecked?: string): string | null {
  if (!lastChecked || !publishedAt) return null;
  return new Date(lastChecked).getTime() - new Date(publishedAt).getTime() > 24 * 60 * 60 * 1000
    ? lastChecked
    : null;
}

/** Number of index pages for `total` posts. Always at least 1. */
export function pageCount(total: number): number {
  return Math.max(1, Math.ceil((total - FEATURED) / POSTS_PER_PAGE));
}

/** Index range [start, end) of the posts shown on `page` (1-based). */
export function pageRange(page: number, total: number): { start: number; end: number } {
  const start = page === 1 ? 0 : FEATURED + (page - 1) * POSTS_PER_PAGE;
  const end = Math.min(total, FEATURED + page * POSTS_PER_PAGE);
  return { start, end };
}

/** Site path of an index page. Page 1 is /blog itself, never /blog/page/1. */
export function pageHref(page: number): string {
  return page <= 1 ? '/blog' : `/blog/page/${page}`;
}

/**
 * The [page] route segment as a number, or null when it is not a plain
 * positive integer. "02", "2.0" and "+2" are null, so every page has exactly
 * one URL.
 */
export function parsePageParam(raw: string): number | null {
  return /^[1-9]\d{0,5}$/.test(raw) ? Number(raw) : null;
}
