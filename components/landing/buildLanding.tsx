import type { Metadata } from 'next';
import OfferLanding from '@/components/landing/OfferLanding';
import { LandingDetails, LandingHero, LandingIntro } from '@/components/landing/LandingSections';
import type { LandingPage } from '@/lib/landingPages';
import { GROWTH, PILOT, PRESENCE } from '@/lib/pricing';
import { AREA_SERVED } from '@/lib/schema';
import { ogImages } from '@/lib/ogImages';

const SITE_URL = 'https://echopulse.media';

export function landingMetadata(page: LandingPage): Metadata {
  const url = `${SITE_URL}/${page.slug}`;
  const full = `${page.metaTitle} | EchoPulse Media`;
  return {
    // absolute: the title already names the offer; the brand rides in OG.
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: full, description: page.metaDescription, url, siteName: 'EchoPulse Media', type: 'website', images: ogImages() },
    twitter: { card: 'summary_large_image', title: full, description: page.metaDescription, images: ogImages() },
  };
}

/** The page: H1 and one ask, the offer sections and the homepage work wall, plus Service, Offer and FAQPage schema that match the visible text. */
export function LandingPageView({ page }: { page: LandingPage }) {
  const url = `${SITE_URL}/${page.slug}`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.hero.eyebrow,
        serviceType: page.serviceType,
        description: page.metaDescription,
        url,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: AREA_SERVED,
        offers: [PILOT, PRESENCE, GROWTH].map((plan) => {
          const monthly = plan.key !== 'pilot';
          return {
            '@type': 'Offer',
            name: plan.name,
            description: plan.tagline,
            price: plan.priceUsd,
            priceCurrency: 'USD',
            priceSpecification: monthly
              ? { '@type': 'UnitPriceSpecification', price: plan.priceUsd, priceCurrency: 'USD', unitCode: 'MON', unitText: 'month' }
              : { '@type': 'PriceSpecification', price: plan.priceUsd, priceCurrency: 'USD' },
            url: plan.key === 'pilot' ? `${SITE_URL}/pilot` : `${SITE_URL}/pricing`,
          };
        }),
      },
      // The page node and its trail. These two search landing pages were the
      // only indexable offer pages with no BreadcrumbList and no WebPage, so
      // nothing tied the Service and the FAQ to a page or the page to the site.
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${url}#service` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: page.hero.eyebrow, item: url },
        ],
      },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <OfferLanding hero={<LandingHero page={page} />} intro={<LandingIntro page={page} />} details={<LandingDetails page={page} />} />
    </>
  );
}
