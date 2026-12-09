/**
 * JSON-LD for the service pages and the /services hub.
 *
 * One <script type="application/ld+json"> per page, holding an @graph, so each
 * node type appears exactly once and nothing is emitted twice on hydration.
 * The FAQPage is built from the same list the page renders, so the schema
 * never claims a question the HTML does not contain. Prices come only from
 * lib/pricing.ts: a price-table row is matched to its plan by name and the
 * plan's own number is used, never the row's display label.
 */
import { AREA_SERVED } from '@/lib/schema';
import { ALL_PLANS, PILOT, type Plan } from '@/lib/pricing';
import { AUTOMATION_AUDIT, BUILD_BLUEPRINT, type PlanRow } from '@/lib/serviceContent';
import type { ServiceView } from './resolve';

export const SITE_URL = 'https://echopulse.media';
const ORG_ID = `${SITE_URL}/#organization`;

/**
 * Who the services are for, stated once so every Service node says the same
 * thing as the hub answer band, llms.txt and the plan copy.
 */
const AUDIENCE = {
  '@type': 'BusinessAudience',
  audienceType: 'Founders, business owners, business coaches and real estate agents',
} as const;

/** One-off products sold at the Pilot price on the build service pages. */
const ONE_OFFS: string[] = [BUILD_BLUEPRINT.name, AUTOMATION_AUDIT.name];

function planFor(row: PlanRow): Plan | undefined {
  const name = row.plan.trim().toLowerCase();
  return ALL_PLANS.find((p) => !p.hidden && p.name.toLowerCase() === name);
}

/** A row that says the service is not part of that plan must not become an Offer. */
function notIncluded(row: PlanRow): boolean {
  return /^not included/i.test(row.includes.trim());
}

function abs(href: string | undefined, fallback = `${SITE_URL}/pricing`): string {
  if (!href) return fallback;
  return href.startsWith('http') ? href : `${SITE_URL}${href.startsWith('/') ? '' : '/'}${href}`;
}

function kebab(s: string): string {
  return s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/**
 * Offers for the price-table rows that include this service.
 *
 *  - Ladder plans (free sample, Pilot, Presence Engine, Growth) are referenced
 *    by @id only. The full Offer nodes, with prices from lib/pricing.ts, are
 *    emitted once in the root layout's Organization (makesOffer:
 *    pricingOffers()) under ids `/pricing#offer-{key}`, so every page joins
 *    the same nodes and no page restates a price that could drift.
 *  - The Build Blueprint and the Automation Audit are one-offs at the Pilot
 *    price. They have no node elsewhere, so they get a page-scoped Offer
 *    priced from PILOT.
 *  - "Not included" rows and Custom (no published number) are left out.
 */
export function offersFor(rows: PlanRow[], pageUrl: string) {
  const seen = new Set<string>();
  const out: Record<string, unknown>[] = [];
  for (const row of rows) {
    if (notIncluded(row)) continue;
    const plan = planFor(row);
    if (plan) {
      if (plan.key === 'full') continue;
      const id = `${SITE_URL}/pricing#offer-${plan.key}`;
      if (seen.has(id)) continue;
      seen.add(id);
      out.push({ '@id': id });
      continue;
    }
    if (ONE_OFFS.includes(row.plan.trim())) {
      const id = `${pageUrl}#offer-${kebab(row.plan)}`;
      if (seen.has(id)) continue;
      seen.add(id);
      const price = String(PILOT.priceUsd);
      out.push({
        '@type': 'Offer',
        '@id': id,
        name: row.plan.trim(),
        price,
        priceCurrency: 'USD',
        priceSpecification: { '@type': 'PriceSpecification', price, priceCurrency: 'USD' },
        availability: 'https://schema.org/InStock',
        description: row.includes,
        url: abs(row.href, pageUrl),
        itemOffered: { '@id': `${pageUrl}#service` },
        offeredBy: { '@id': ORG_ID },
      });
    }
  }
  return out;
}

export function faqNode(faq: { q: string; a: string }[], id: string) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function serviceGraph(view: ServiceView, description: string) {
  const url = `${SITE_URL}/services/${view.slug}`;
  const offers = offersFor(view.priceTable, url);
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: view.h1 || `${view.name} services`,
      description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${url}#service` },
      mainEntity: { '@id': `${url}#service` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      publisher: { '@id': ORG_ID },
    },
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: view.name,
      description,
      serviceType: view.name,
      url,
      mainEntityOfPage: { '@id': `${url}#webpage` },
      provider: { '@id': ORG_ID },
      areaServed: AREA_SERVED,
      audience: AUDIENCE,
      termsOfService: `${SITE_URL}/terms`,
      ...(offers.length ? { offers } : {}),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
        { '@type': 'ListItem', position: 3, name: view.name, item: url },
      ],
    },
  ];
  // Only when the page renders the FAQ (ServiceFAQ returns null on an empty list).
  if (view.faq.length) graph.push(faqNode(view.faq, `${url}#faq`));
  return { '@context': 'https://schema.org', '@graph': graph };
}

/**
 * Serialise for a <script> tag. JSON.stringify leaves "<" alone, so a "</script>"
 * inside any copy string would end the tag early; escaping it keeps the JSON
 * identical once parsed.
 */
export function ldJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
