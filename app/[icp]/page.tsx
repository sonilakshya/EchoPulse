import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ogImages } from '@/lib/ogImages';
import { getIcp, icps, icpFaq, icpPriceSentence } from '@/lib/icpData';
import { videosForIcp, wallClips, cloudinaryParts, type IcpKey, type VideoEntry } from '@/lib/videos';
import { localMedia } from '@/lib/localMedia';
import type { HeroClip } from '@/components/service-visuals/VideoHero';
import ICPPage from '@/components/icp/ICPPage';
import { getGuidesFor } from '@/lib/blogLinks';
import { AREA_SERVED } from '@/lib/schema';
import { PAGES_UPDATED_ISO } from '@/lib/siteMeta';

const SITE_URL = 'https://echopulse.media';
// Nodes defined once in the root layout's graph (app/layout.tsx), referenced
// here by @id only. The offer ids come from pricingOffers() in lib/pricing.ts.
const PERSON_ID = `${SITE_URL}/about/lakshya-soni#person`;
const OFFER_KEYS = ['pilot', 'presence', 'growth'] as const;

// Only the 5 ICP slugs are valid here. dynamicParams=false makes every other
// path under this dynamic segment 404 instead of rendering an empty page, so
// /[icp] can't swallow unknown top-level URLs.
export const dynamicParams = false;

/**
 * Real edits for each buyer page's hero, by local preview file
 * (public/media/<hash>.mp4). Picked after checking frames: only clips from the
 * vetted service-page set, no celebrity footage, no brokerage branding, and on
 * every page but /dtc nothing aimed at e-commerce. Real estate shows only
 * property and agent reels.
 */
const ICP_HERO_REELS: Record<IcpKey, string[]> = {
  'real-estate': ['119b872bc25451d3', 'e4cd39f901319add', '152d0380f78b0154', '270308c24997ed35', '70f49c8ca8b53529', '2c00fbdf3a4cb5c7'],
  founders: ['075aea233bf55491', '78a42d5d7c75f3c8', '33e5260cdbf75209', '9a4abee1b94bc1d5', 'e28d460c022bc77a', '33b76b7861db6daa'],
  coaches: ['988cc012afff97e7', 'e2be16d5b35a3cbb', '6d7ee5d53ba3525c', '78a42d5d7c75f3c8', '33b76b7861db6daa', '4fe237d696e33038'],
  'business-owners': ['e1c3f5ee66c966d2', '33e5260cdbf75209', '7b1e0fe97404d382', '4fe237d696e33038', 'c2f1fda91d4f3a26', '0f57d75495d2861d'],
  dtc: ['0f57d75495d2861d', 'c2f1fda91d4f3a26', '50effd2b00d09e83', '7b1e0fe97404d382', 'ef004b6de599b5db', '075aea233bf55491'],
};

function heroClipsFor(icp: IcpKey): HeroClip[] {
  const all = wallClips().filter((c) => !c.youtube && c.preview);
  return ICP_HERO_REELS[icp]
    .map((h) => all.find((c) => localMedia(c.preview) === `/media/${h}.mp4`))
    .filter((c): c is NonNullable<typeof c> => !!c)
    .map((c) => ({ id: c.id, brand: c.brand, label: c.label, poster: localMedia(c.poster), preview: localMedia(c.preview) }));
}

/** The work rail: the hero's clips first, in the same order, then the rest. */
function orderWork(list: VideoEntry[], hero: HeroClip[]): VideoEntry[] {
  const rank = (v: VideoEntry) => {
    const p = cloudinaryParts(v.url);
    const i = p ? hero.findIndex((h) => h.id === `${p.cloud}/${p.path}`) : -1;
    return i === -1 ? hero.length : i;
  };
  return list.map((v, i) => ({ v, i, r: rank(v) })).sort((a, b) => a.r - b.r || a.i - b.i).map((x) => x.v);
}

export function generateStaticParams() {
  return icps.map((i) => ({ icp: i.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ icp: string }> }): Promise<Metadata> {
  const { icp } = await params;
  const data = getIcp(icp);
  if (!data) return {};
  const canonical = `${SITE_URL}/${data.key}`;
  // data.metaTitle is the short descriptive part only (no brand suffix). The
  // root layout template appends " | EchoPulse Media" for the document <title>,
  // so we keep the tag under ~60 chars and avoid the brand doubling up. OG /
  // Twitter titles carry the full brand form explicitly.
  const fullTitle = `${data.metaTitle} | EchoPulse Media`;
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description: data.metaDescription,
      url: canonical,
      siteName: 'EchoPulse Media',
      type: 'website',
      images: ogImages(),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: data.metaDescription,
      images: ogImages(),
    },
  };
}

export default async function IcpLandingPage({ params }: { params: Promise<{ icp: string }> }) {
  const { icp } = await params;
  const data = getIcp(icp);
  if (!data) notFound();

  const heroClips = heroClipsFor(data.key);
  const pageVideos = orderWork(videosForIcp(data.key), heroClips);
  // Internal links into the blog (the audit found these pages linked to 0 posts).
  const guides = await getGuidesFor({ icp: data.key }, 6);
  const url = `${SITE_URL}/${data.key}`;

  // Service + FAQ structured data so these outbound pages are citable by
  // answer engines and eligible for rich results. The provider points back at
  // the homepage Organization entity (#organization) for a single brand graph.
  // A page can override the Service name, type and audience through
  // data.schema; without it the output is the default below.
  const s = data.schema;
  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: s ? s.serviceName : `Done-for-you content for ${data.name}`,
    description: s ? `${data.answer} ${icpPriceSentence()}` : data.metaDescription,
    serviceType: s ? s.serviceType : 'Done-for-you content marketing',
    url,
    provider: { '@id': `${SITE_URL}/#organization` },
    audience: s
      ? {
          '@type': 'BusinessAudience',
          audienceType: s.audienceType,
          geographicArea: s.audienceCountries.map((name) => ({ '@type': 'Country', name })),
        }
      : { '@type': 'Audience', audienceType: data.name },
    areaServed: AREA_SERVED,
    offers: OFFER_KEYS.map((k) => ({ '@id': `${SITE_URL}/pricing#offer-${k}` })),
    // The service pages each define a Service node at /services/{slug}#service
    // (app/services/page.tsx).
    ...(s && { isRelatedTo: data.services.map((x) => ({ '@id': `${SITE_URL}/services/${x.slug}#service` })) }),
  };

  // The page itself: who reviewed it and when it last changed (the same date
  // as the visible byline).
  const webPageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: `${data.metaTitle} | EchoPulse Media`,
    description: data.metaDescription,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${url}#service` },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    ...(s && { audience: serviceLd.audience }),
    reviewedBy: { '@id': PERSON_ID },
    dateModified: PAGES_UPDATED_ISO,
    inLanguage: 'en',
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: icpFaq(data).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'EchoPulse Media', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: data.name, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <ICPPage data={data} videos={pageVideos} guides={guides} heroClips={heroClips} />
    </>
  );
}
