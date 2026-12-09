import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ogImages } from '@/lib/ogImages';
import NichePage from '@/components/niche/NichePage';
import { getIcp } from '@/lib/icpData';
import { NICHE_PAGES, getNichePage, type NicheServiceSlug } from '@/lib/nicheServiceData';
import type { PlanKey } from '@/lib/pricing';
import { NICHE_PAGES_UPDATED_ISO } from '@/lib/siteMeta';

const SITE_URL = 'https://echopulse.media';

// Only the combinations listed in lib/nicheServiceData.ts exist. With
// dynamicParams = false every other /[icp]/[service] path 404s instead of
// rendering an empty shell. Static routes such as /services/[slug] and
// /case-studies/[slug] are more specific, so they still win.
export const dynamicParams = false;

export function generateStaticParams() {
  return NICHE_PAGES.map((p) => ({ icp: p.icp, service: p.service }));
}

// The three countries the brief names. Narrower than the shared AREA_SERVED
// list on purpose: these pages are written for US, UK and Canadian buyers.
const AREA = [
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'United Kingdom' },
  { '@type': 'Country', name: 'Canada' },
];

const PERSON_ID = `${SITE_URL}/about/lakshya-soni#person`;

// Which plans include each service, by the scopes in lib/pricing.ts. Ad
// creatives are only in Growth (the free sample shows the editing); a site
// tune-up or rebuild is only in the monthly plans; writing starts at the Pilot
// because the free sample is video.
const OFFER_KEYS: Record<NicheServiceSlug, PlanKey[]> = {
  'video-editing': ['free', 'pilot', 'presence', 'growth'],
  'personal-branding': ['free', 'pilot', 'presence', 'growth'],
  'linkedin-ghostwriting': ['pilot', 'presence', 'growth'],
  'websites-funnels': ['presence', 'growth'],
  'ad-creatives': ['free', 'growth'],
  'course-video-editing': [],
};

type Params = Promise<{ icp: string; service: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { icp, service } = await params;
  const page = getNichePage(icp, service);
  if (!page) return {};
  // A page whose intent another page owns points its canonical there
  // (lib/nicheServiceData.ts `canonicalPath`).
  const canonical = `${SITE_URL}${page.canonicalPath ?? `/${page.icp}/${page.service}`}`;
  // `absolute` opts out of the root "%s | EchoPulse Media" template so the tag
  // stays under 60 characters. The short brand suffix is added only if it fits.
  const withBrand = `${page.metaTitle} | EchoPulse`;
  const title = withBrand.length <= 60 ? withBrand : page.metaTitle;
  return {
    title: { absolute: title },
    description: page.metaDescription,
    alternates: { canonical },
    openGraph: {
      title,
      description: page.metaDescription,
      url: canonical,
      siteName: 'EchoPulse Media',
      type: 'website',
      images: ogImages(),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: page.metaDescription,
      images: ogImages(),
    },
  };
}

export default async function NicheServicePage({ params }: { params: Params }) {
  const { icp, service } = await params;
  const page = getNichePage(icp, service);
  if (!page) notFound();

  const icpData = getIcp(page.icp);
  const url = `${SITE_URL}/${page.icp}/${page.service}`;
  const serviceHref = page.serviceLink?.href ?? `/services/${page.service}`;

  // Offers point at the Offer nodes the root layout emits from lib/pricing.ts
  // (pricingOffers(), `/pricing#offer-{key}`), so every price in the graph
  // comes from one place. Each page lists only the plans that include its
  // service. Custom has no published price, so it is never an offer.
  const offers = OFFER_KEYS[page.service].map((k) => ({ '@id': `${SITE_URL}/pricing#offer-${k}` }));

  const audience = {
    '@type': 'BusinessAudience',
    audienceType: page.buyer,
    geographicArea: AREA,
  };

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.h1,
        description: page.capsule,
        inLanguage: 'en',
        dateModified: NICHE_PAGES_UPDATED_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${url}#service` },
        mainEntity: { '@id': `${url}#service` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        audience,
        reviewedBy: { '@id': PERSON_ID },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.h1,
        description: page.capsule,
        serviceType: `${page.serviceName} for ${page.buyer}`,
        url,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: AREA,
        audience,
        offers,
        // The general service page defines /services/{slug}#service.
        isRelatedTo: { '@id': `${SITE_URL}${serviceHref}#service` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'EchoPulse Media', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: icpData?.name ?? page.buyer, item: `${SITE_URL}/${page.icp}` },
          { '@type': 'ListItem', position: 3, name: page.h1, item: url },
        ],
      },
      // Built from the exact list the page renders, so it never marks up a
      // question a reader cannot see.
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: page.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
      <NichePage page={page} />
    </>
  );
}
