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
import { ALL_PLANS, type Plan } from '@/lib/pricing';
import type { PlanRow } from '@/lib/serviceContent';
import type { ServiceView } from './resolve';

export const SITE_URL = 'https://echopulse.media';

function planFor(row: PlanRow): Plan | undefined {
  const name = row.plan.trim().toLowerCase();
  return ALL_PLANS.find((p) => !p.hidden && p.name.toLowerCase() === name);
}

function abs(href: string | undefined): string {
  if (!href) return `${SITE_URL}/pricing`;
  return href.startsWith('http') ? href : `${SITE_URL}${href.startsWith('/') ? '' : '/'}${href}`;
}

/** Offer nodes for the rows that map to a priced (or free) plan. "Custom" has no number and is left out. */
export function offersFor(rows: PlanRow[]) {
  const seen = new Set<string>();
  const out: Record<string, unknown>[] = [];
  for (const row of rows) {
    const plan = planFor(row);
    if (!plan || seen.has(plan.key) || plan.key === 'full') continue;
    seen.add(plan.key);
    const monthly = plan.per.includes('month');
    out.push({
      '@type': 'Offer',
      name: plan.name,
      price: String(plan.priceUsd),
      priceCurrency: 'USD',
      description: row.includes,
      url: abs(row.href),
      ...(monthly
        ? {
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: String(plan.priceUsd),
              priceCurrency: 'USD',
              unitCode: 'MON',
            },
          }
        : {}),
    });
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
  const offers = offersFor(view.priceTable);
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: view.name,
      description,
      serviceType: view.name,
      url,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: AREA_SERVED,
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
