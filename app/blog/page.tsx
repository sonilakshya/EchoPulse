import type { Metadata } from 'next';
import { ogImages } from '@/lib/ogImages';
import BlogIndexPage from '@/components/blog/BlogIndexPage';

// Page 1 of the index. /blog/page/2 onwards live in app/blog/page/[page]; the
// layout, data and page maths for both are in components/blog/.
export const metadata: Metadata = {
  // Titled for the search query, not for the nav label. "Blog" ranks for
  // nothing; "content agency pricing and guides" is closer to what the people
  // we want are actually typing.
  title: { absolute: 'Content Agency Pricing, Guides & Comparisons | EchoPulse' },
  description:
    'Real agency pricing, honest comparisons, and the systems behind founder-led content. Every number sourced, written by the team doing the work.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Content Agency Pricing, Guides & Comparisons | EchoPulse',
    description:
      'Real agency pricing, honest comparisons, and the systems behind founder-led content. Every number sourced.',
    url: 'https://echopulse.media/blog',
    siteName: 'EchoPulse Media',
    type: 'website',
    images: ogImages('blog'),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Content Agency Pricing, Guides & Comparisons | EchoPulse',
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
