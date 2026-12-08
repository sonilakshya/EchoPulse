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
  /**
   * One plain sentence on what this card does and does not show for the page
   * it is on, when the case study is not about that service alone. No figures.
   */
  context?: string;
  /** What we did for this client, one plain line restating the case study's workstreams. */
  did: string;
  /** The case study's hero screenshot, from the delivered work. */
  shot?: { src: string; alt: string; width: number; height: number; caption?: string };
};

/** One line per client on what we did, restating the workstreams in lib/caseStudyData.ts. */
const DID: Record<ProofKey, string> = {
  magicbnb: 'We rebuilt the site, planned and wrote the article library, ran the founder videos and the ads, and set up the tracking.',
  'whites-and-brights': 'We designed and built the operating system the outlets run on, and the Android app customers order from.',
  'working-with-god': 'We split the coaching practice off a shared GoDaddy site and gave it a site of its own: positioning, copy, design, build, tracking and handover.',
};

/**
 * Which MagicBNB workstream stands behind each service page. The figure shown
 * is that workstream's own `stat` from lib/caseStudyData.ts, so the proof
 * matches the service, and the card says where it comes from.
 */
const MAGICBNB_WORKSTREAM: Record<string, string> = {
  'video-editing': 'Founder brand',
  'linkedin-ghostwriting': 'Founder brand',
  'personal-branding': 'Founder brand',
  'blog-production': 'Content architecture',
  'ad-creatives': 'Paid social and ad creative',
  'websites-funnels': 'Site rebuild',
  automations: 'Site visitors, tracking',
};

/**
 * What each card can honestly stand for on each page. Text only: no number is
 * typed here. A slug with no line shows no context line.
 */
const CONTEXT: Record<ProofKey, Record<string, string>> = {
  magicbnb: {
    'video-editing': 'MagicBNB is a full marketing engagement. The first figure is Instagram Reels reach from the founder video work; the others are search figures for the whole system.',
    'linkedin-ghostwriting': 'MagicBNB is a full marketing engagement. The case study publishes no LinkedIn figure, so the first figure is Instagram Reels reach from the same founder-brand work; the others are search figures for the whole system.',
    'personal-branding': 'MagicBNB is a company, not a personal brand. The first figure comes from its founder-brand work; the others are search figures for the whole system.',
    'blog-production': 'MagicBNB is a full marketing engagement. The first figure is the article library we built; the others are search figures for the whole system, not for blogs alone.',
    'ad-creatives': 'Ad spend is shown for scale, not as a result: the case study publishes no ROAS or CPA. The other figures are search results for the whole system.',
    'websites-funnels': 'The MagicBNB work included a full site rebuild. The first figure is from its launch; the others are search figures for the whole system.',
    automations: 'MagicBNB is a marketing engagement, not an automation build. The first figure is from the tracking we set up; the others are search figures for the whole system.',
  },
  'whites-and-brights': {
    'websites-funnels': 'Whites & Brights is mainly a software build. We also built its public website, but these figures are about the operating system and the app.',
    automations: 'Whites & Brights is a custom software build, shown here as our build work, not an automation result.',
    'personal-branding': 'Whites & Brights is a business, not a personal brand. These figures are about the software we built for it.',
  },
  'working-with-god': {
    'websites-funnels': 'A website rebuild for a coaching practice. No traffic or conversion figure is claimed: there was no analytics baseline on the old site.',
  },
};


const SOURCES: Record<ProofKey, string[]> = {
  magicbnb: ['magicbnb-seo-aeo'],
  'whites-and-brights': ['whites-and-brights-operating-system', 'whites-and-brights-customer-app'],
  'working-with-god': ['working-with-god-rebuild'],
};

function host(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/**
 * "Result: X." printed under a "Result" label reads twice; drop the prefix.
 * A line that starts on a figure and runs "A to B" (MagicBNB: "5.8 Google
 * impressions a day in April 2026 to 4,803 a day ...") needs a "From".
 */
function stripResult(line: string): string {
  const rest = line.replace(/^Result:\s*/i, '');
  if (/^[\d$]/.test(rest) && / to [\d$]/.test(rest)) return `From ${rest}`;
  return rest.charAt(0).toUpperCase() + rest.slice(1);
}

function cardFor(key: ProofKey, slug?: string): ProofCard | null {
  const studies = SOURCES[key].map((s) => getCaseStudy(s)).filter((s): s is CaseStudy => !!s);
  const lead = studies[0];
  if (!lead) return null;

  // The workstream figure for this service, first, when the case study has one.
  const prefix = key === 'magicbnb' && slug ? MAGICBNB_WORKSTREAM[slug] : undefined;
  const ws = prefix ? lead.workstreams.find((w) => w.name.startsWith(prefix) && w.stat) : undefined;
  const lead1: CaseStudyMetric[] = ws?.stat ? [{ value: ws.stat.value, label: ws.stat.label, note: [ws.name, ws.when].filter(Boolean).join(', ') }] : [];

  // Three figures per card. A second study (the Whites & Brights app)
  // contributes its index headline, which is a fact about a different
  // deliverable, not a repeat, in place of the lead study's third figure.
  const extras = studies
    .slice(1)
    .map((s) => s.indexLead)
    .filter((m): m is CaseStudyMetric => !!m)
    .slice(0, 1);
  const metrics = [...lead1, ...lead.heroMetrics.slice(0, 3 - extras.length - lead1.length), ...extras];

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
    context: slug ? CONTEXT[key][slug] : undefined,
    did: DID[key],
    shot: lead.heroShot ? { src: lead.heroShot.src, alt: lead.heroShot.alt, width: lead.heroShot.width, height: lead.heroShot.height, caption: lead.heroShot.caption } : undefined,
  };
}

/** Proof cards for a page. Pass the service slug to pick the figures that fit it. */
export function proofCards(keys: ProofKey[], slug?: string): ProofCard[] {
  return keys.map((k) => cardFor(k, slug)).filter((c): c is ProofCard => !!c);
}
