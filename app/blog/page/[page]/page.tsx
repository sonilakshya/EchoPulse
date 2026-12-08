import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { ogImages } from '@/lib/ogImages';
import BlogIndexPage, { pageDescription } from '@/components/blog/BlogIndexPage';
import { getIndexPosts, pageCount, pageHref, parsePageParam } from '@/components/blog/blogIndex';

/**
 * /blog/page/2, /blog/page/3 ... : the rest of the blog index, one plain
 * server-rendered page each, so every post is a real link a crawler can reach
 * without running the filter script. Page 1 is /blog itself.
 */

// Same window as /blog: a new post moves every page along by one at once.
// The Sanity webhook (/api/revalidate) refreshes them all on publish.
export const revalidate = 86400;

type Params = { params: Promise<{ page: string }> };


export async function generateStaticParams() {
  // If Sanity is unreachable at build time, build anyway: the pages then
  // render on first request instead of failing the deploy.
  const posts = await getIndexPosts().catch(() => []);
  const total = pageCount(posts.length);
  return Array.from({ length: Math.max(0, total - 1) }, (_, i) => ({ page: String(i + 2) }));
}

/**
 * The page number when it exists, else 404. /blog/page/1 is a duplicate of
 * /blog, so it 308s there instead of rendering a second copy.
 */
async function resolvePage(raw: string): Promise<{ page: number; totalPages: number }> {
  const page = parsePageParam(raw);
  if (page === null) notFound();
  if (page === 1) permanentRedirect('/blog');
  const totalPages = pageCount((await getIndexPosts()).length);
  if (page > totalPages) notFound();
  return { page, totalPages };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { page, totalPages } = await resolvePage((await params).page);
  // Same words as page 1's title so the series reads as one set (SEO spec,
  // blog-index-seo.md, section 1).
  const title = `Blog: Content Agency Pricing and Guides, Page ${page} | EchoPulse Media`;
  const description = pageDescription(page, totalPages);
  const path = pageHref(page);
  return {
    title: { absolute: title },
    description,
    // Each page is its own document with its own posts, so it is canonical to
    // itself. Pointing it at /blog would tell Google to drop these posts' only
    // crawl path from the index.
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `https://echopulse.media${path}`,
      siteName: 'EchoPulse Media',
      type: 'website',
      images: ogImages('blog'),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImages('blog'),
    },
  };
}

export default async function BlogIndexPageN({ params }: Params) {
  const { page } = await resolvePage((await params).page);
  return <BlogIndexPage page={page} />;
}
