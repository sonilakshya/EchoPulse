import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';
import HomeLatestPosts from '@/components/HomeLatestPosts';
import { HOME_TITLE, HOME_DESCRIPTION, BRAND_NAME } from '@/lib/siteMeta';
import { OG_DEFAULT } from '@/lib/ogImages';

// The homepage is the result for the brand query, so its snippet says who
// EchoPulse Media is, not what it costs. Strings live in lib/siteMeta.ts.
export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/' },
};

// Cached for a day. New posts reach the homepage through the Sanity webhook
// (/api/revalidate), not a timer; the day is only the safety net.
export const revalidate = 86400;

const SITE_URL = 'https://echopulse.media';

/**
 * The homepage as a WebPage node. The root layout declares the Organization,
 * the founder Person and the WebSite on every route, but nothing said which
 * page is the home of that entity, so the graph had no page node tying the
 * three together for the brand query. This one does: the page is about the
 * Organization, belongs to the WebSite, and names its FAQ. Everything is an
 * @id reference to a node declared once elsewhere.
 */
const homeLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: HOME_TITLE,
  description: HOME_DESCRIPTION,
  inLanguage: 'en',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#organization` },
  mentions: { '@id': `${SITE_URL}/about/lakshya-soni#person` },
  publisher: { '@id': `${SITE_URL}/#organization` },
  hasPart: { '@id': `${SITE_URL}/#faq` },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: `${SITE_URL}${OG_DEFAULT.url}`,
    width: OG_DEFAULT.width,
    height: OG_DEFAULT.height,
    caption: `${BRAND_NAME} homepage`,
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeLd) }} />
      <HomeClient latestPosts={<HomeLatestPosts />} />
    </>
  );
}
