/**
 * Proof cards for the service pages, read straight out of lib/caseStudyData.ts.
 * No figure is typed here: every number, label, date and link comes from the
 * published case study objects, so the service pages can never drift from the
 * case studies they point at.
 */
import { getCaseStudy, type CaseStudy, type CaseStudyMetric } from '@/lib/caseStudyData';
import type { ProofKey } from '@/lib/serviceContent';

export type ProofCard = {
  key: ProofKey;
  client: string;
  industry: string;
  clientUrl: string;
  /** Host only, for the visible link text. */
  clientHost: string;
  result: string;
  metrics: CaseStudyMetric[];
  links: { href: string; label: string }[];
  note?: string;
};

const SOURCES: Record<ProofKey, string[]> = {
  magicbnb: ['magicbnb-seo-aeo'],
  'whites-and-brights': ['whites-and-brights-operating-system', 'whites-and-brights-customer-app'],
};

function host(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** "Result: X." printed under a "Result" label reads twice; drop the prefix. */
function stripResult(line: string): string {
  const rest = line.replace(/^Result:\s*/i, '');
  return rest.charAt(0).toUpperCase() + rest.slice(1);
}

function cardFor(key: ProofKey): ProofCard | null {
  const studies = SOURCES[key].map((s) => getCaseStudy(s)).filter((s): s is CaseStudy => !!s);
  const lead = studies[0];
  if (!lead) return null;

  // Three figures per card. A second study (the Whites & Brights app)
  // contributes its index headline, which is a fact about a different
  // deliverable, not a repeat, in place of the lead study's third figure.
  const extras = studies
    .slice(1)
    .map((s) => s.indexLead)
    .filter((m): m is CaseStudyMetric => !!m)
    .slice(0, 1);
  const metrics = [...lead.heroMetrics.slice(0, 3 - extras.length), ...extras];

  return {
    key,
    client: lead.client,
    industry: lead.industry,
    clientUrl: lead.clientUrl,
    clientHost: host(lead.clientUrl),
    result: stripResult(lead.resultLine),
    metrics,
    links: studies.map((s) => ({
      href: `/case-studies/${s.slug}`,
      label:
        studies.length > 1 && s.partOf
          ? `Read the ${s.partOf.here.name.toLowerCase()} case study`
          : `Read the ${s.shortName} case study`,
    })),
    note: lead.measurement.extra?.find((e) => e.label === 'Disclosure')?.value,
  };
}

export function proofCards(keys: ProofKey[]): ProofCard[] {
  return keys.map(cardFor).filter((c): c is ProofCard => !!c);
}
