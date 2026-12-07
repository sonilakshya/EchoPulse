import type { Metadata } from 'next';
import { ogImages } from '@/lib/ogImages';
import BlogIndexPage from '@/components/blog/BlogIndexPage';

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
  description:
    'The EchoPulse Media blog: sourced guides and price comparisons on video editing, content, personal branding, SEO and AI search, written by the team.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog: Content Agency Pricing and Guides | EchoPulse Media',
    description:
      'The EchoPulse Media blog: sourced guides and price comparisons on video editing, content, personal branding, SEO and AI search, written by the team.',
    url: 'https://echopulse.media/blog',
    siteName: 'EchoPulse Media',
    type: 'website',
    images: ogImages('blog'),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog: Content Agency Pricing and Guides | EchoPulse Media',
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
