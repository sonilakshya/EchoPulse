/**
 * Resolves what a /services/[slug] page renders: the copy owner's entry in
 * lib/serviceContent.ts where it exists, the older lib/serviceData.ts copy
 * where it does not. Every field falls back on its own, so a page never breaks
 * while copy is still landing, and a half-filled entry renders what it has.
 *
 * Server-only in practice (it is imported by the route and the server
 * sections), and it never reads lib/caseStudyData.ts, so it stays cheap.
 */
import { sentences } from '@/components/icp/Prose';
import type { ServiceData } from '@/lib/serviceData';
import type { PlanRow, ProofKey, ServiceContent } from '@/lib/serviceContent';

export type ProcessStep = { days?: string; title: string; body: string };

export type ServiceView = {
  slug: string;
  name: string;
  /** Plain H1 from serviceContent. Null means: render the older tagline H1. */
  h1: string | null;
  /** Two sentences, rendered as one paragraph under the H1. */
  quickAnswer: string;
  lede?: string;
  /** heroSub sentences not used by the quick answer (fallback pages only). */
  subRest: string;
  whoFor: string[];
  notFor: string[];
  process: ProcessStep[];
  /** True when the process rows carry day counts from serviceContent. */
  processHasDays: boolean;
  methodTimeline: string;
  priceTable: PlanRow[];
  priceNote?: string;
  proof: ProofKey[];
  faq: { q: string; a: string }[];
  guides: { slug: string; anchor: string }[];
};

/**
 * Proof shown when the copy owner has not chosen any yet. Only published case
 * studies may be used. MagicBNB is site, content, social, ads and tracking, so
 * it stands behind the content and marketing services; Whites & Brights is
 * custom software and an app, so it stands behind the build services; Working
 * With God is a website rebuild, so it stands behind websites-funnels.
 */
const DEFAULT_PROOF: Record<string, ProofKey[]> = {
  'apps-software': ['whites-and-brights'],
  automations: ['whites-and-brights', 'magicbnb'],
  'websites-funnels': ['working-with-god', 'magicbnb'],
};

function nonEmpty<T>(list: T[] | undefined | null): list is T[] {
  return Array.isArray(list) && list.length > 0;
}

export function resolveServiceView(service: ServiceData, content?: ServiceContent): ServiceView {
  const sub = sentences(service.heroSub);
  const qa = content?.quickAnswer?.filter(Boolean);
  const quickAnswer = nonEmpty(qa) ? qa.join(' ') : sub.slice(0, 2).join(' ');
  const subRest = nonEmpty(qa) ? '' : sub.slice(2).join(' ');

  const process: ProcessStep[] = nonEmpty(content?.process)
    ? content.process.map((p) => ({ days: p.days, title: p.title, body: p.body }))
    : service.steps.map((s) => ({ title: s.title, body: s.body }));

  return {
    slug: service.slug,
    name: service.name,
    h1: content?.h1?.trim() || null,
    quickAnswer,
    lede: content?.lede?.trim() || undefined,
    subRest,
    whoFor: content?.whoFor ?? [],
    notFor: content?.notFor ?? [],
    process,
    processHasDays: nonEmpty(content?.process) && content.process.some((p) => !!p.days),
    methodTimeline: service.methodTimeline,
    priceTable: content?.priceTable ?? [],
    priceNote: content?.priceNote,
    proof: nonEmpty(content?.proof) ? [...new Set(content.proof)] : (DEFAULT_PROOF[service.slug] ?? ['magicbnb']),
    faq: nonEmpty(content?.faq) ? content.faq : service.faq,
    guides: content?.guides ?? [],
  };
}
