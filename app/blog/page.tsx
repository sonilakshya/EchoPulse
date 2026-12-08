import type { Metadata } from 'next';
import { ogImages } from '@/lib/ogImages';
import BlogIndexPage, { BLOG_INDEX_DESCRIPTION } from '@/components/blog/BlogIndexPage';

// Page 1 of the index. /blog/page/2 onwards live in app/blog/page/[page]; the
// layout, data and page maths for both are in components/blog/.
export const metadata: Metadata = {
  // Titled for the search query, not for the nav label. "Blog" ranks for
  // nothing; "content agency pricing and guides" is closer to what the people
  // we want are actually typing.
  // Brand SERP pass, 7 Dec 2026: leads with "Blog" so it reads as the
  // section when Google shows it as a sitelink, keeps the query terms, and
  // uses the full brand name like every other key page. 57 chars.
  title: { absolute: 'Blog: Content Agency Pricing and Guides | EchoPulse Media' },
  // SEO spec 8 Dec 2026 (content/blog-data/_page-audit/blog-index-seo.md):
  // names the author and the buyers, so the hub agrees with every post's
  // byline. Title unchanged on purpose (it changed on 7 Dec).
  description: BLOG_INDEX_DESCRIPTION,
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog: Content Agency Pricing and Guides | EchoPulse Media',
    description: BLOG_INDEX_DESCRIPTION,
    url: 'https://echopulse.media/blog',
    siteName: 'EchoPulse Media',
    type: 'website',
    images: ogImages('blog'),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog: Content Agency Pricing and Guides | EchoPulse Media',
    description: BLOG_INDEX_DESCRIPTION,
    images: ogImages('blog'),
  },
};

// Revalidate the blog index once a minute. Long enough to keep CDN hits cheap,
// short enough that new posts appear without a redeploy. /blog/page/[page]
// uses the same window so a new post shifts every page at the same time.
export const revalidate = 60;

export default function BlogIndex() {
  return <BlogIndexPage page={1} />;
}
