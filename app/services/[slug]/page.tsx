import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getService, services } from '@/lib/serviceData';
import { serviceContent } from '@/lib/serviceContent';
import { ogImages } from '@/lib/ogImages';
import { wallClips } from '@/lib/videos';
import { localMedia } from '@/lib/localMedia';
import ServicePageClient from '@/components/ServicePageClient';
import { getGuidesFor, type Guide, type ServiceSlug, withCovers } from '@/lib/blogLinks';
import { resolveServiceView } from '@/components/service/resolve';
import { proofCards } from '@/components/service/proof';
import { ldJson, serviceGraph, SITE_URL } from '@/components/service/schema';
import { SERVICE_SECTIONS_CSS } from '@/components/service/styles';
import {
  FitSection,
  HeroCopy,
  QuickAnswerBand,
  PriceTable,
  ProcessTimeline,
  ProofBlock,
  ServiceFAQ,
} from '@/components/service/sections';
import WorkSamples, { type SampleClip } from '@/components/service/WorkSamples';
import AiEngines from '@/components/service/AiEngines';
import ServiceDiagram from '@/components/service-visuals/ServiceDiagram';
import { diagramFor } from '@/components/service-visuals/diagrams';

// Only the slugs in lib/serviceData.ts are valid here. Without this, an
// unknown slug such as /services/anything rendered at request time with a 200
// and an empty shell (confirmed live on 10 Nov 2026). New services (for
// example personal-branding) are picked up from `services` automatically.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const content = serviceContent[slug];
  const canonical = `${SITE_URL}/services/${slug}`;

  // `absolute` opts out of the root layout's "%s | EchoPulse Media" template,
  // so the brand appears exactly once. serviceContent titles are written with
  // the brand at most once; the fallback carries it once.
  const pageTitle = content?.title?.trim() || `${service.name} Services for Founders | EchoPulse`;
  // `metaDescription`, never `heroSub`: heroSub runs 251 to 448 characters and
  // Google truncates around 155.
  const description = content?.metaDescription?.trim() || service.metaDescription;

  return {
    title: { absolute: pageTitle },
    description,
    alternates: { canonical },
    openGraph: {
      title: pageTitle,
      description,
      url: canonical,
      siteName: 'EchoPulse Media',
      type: 'article',
      images: ogImages(`service-${slug}`),
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description,
      images: ogImages(`service-${slug}`),
    },
  };
}

/** Vertical clips for the video editing page, once each, served like /work. */
function sampleClips(): SampleClip[] {
  return wallClips()
    .filter((c) => c.orientation !== 'horizontal' && !c.youtube && c.preview)
    .slice(0, 10)
    .map((c) => ({
      id: c.id,
      brand: c.brand,
      label: c.label,
      poster: localMedia(c.poster),
      preview: localMedia(c.preview),
      full: c.full,
    }));
}

/**
 * Shortens a guide excerpt on a word boundary, with an ellipsis. GuidesSection
 * cuts anything over 120 characters at character 117, mid-word ("published
 * tu..."), so excerpts arrive here already short enough to be shown whole.
 */
function shortExcerpt(text: string | undefined, max = 120): string | undefined {
  if (!text) return text;
  const clean = text.trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  // Prefer whole sentences when the first ones are long enough to say something.
  const atStop = cut.lastIndexOf('. ');
  if (atStop > 50) return clean.slice(0, atStop + 1);
  const atSpace = cut.lastIndexOf(' ');
  const head = (atSpace > 40 ? cut.slice(0, atSpace) : cut).replace(/[\s,;:.]+$/, '');
  return `${head}…`;
}

/** Guides the copy owner named first, then the keyword-matched ones, no repeats. */
function mergeGuides(named: { slug: string; anchor: string }[], matched: Guide[], limit = 6): Guide[] {
  const out: Guide[] = named.map((g) => {
    const hit = matched.find((m) => m.slug === g.slug);
    return { slug: g.slug, title: g.anchor, excerpt: hit?.excerpt, cover: hit?.cover };
  });
  for (const m of matched) if (!out.some((g) => g.slug === m.slug)) out.push(m);
  return out.slice(0, limit).map((g) => ({ ...g, excerpt: shortExcerpt(g.excerpt) }));
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const content = serviceContent[slug];
  const view = resolveServiceView(service, content);
  const matched = await getGuidesFor({ service: service.slug as ServiceSlug }, 6);
  // Fewer than 3 guides reads as a thin, half-built section (apps-software had
  // 2, one about automations), so the section is left out until there are 3.
  const merged = mergeGuides(view.guides, matched);
  const guides = merged.length >= 3 ? await withCovers(merged) : [];
  const accent = service.accentColor;

  // One @graph: Service (with Offers from lib/pricing.ts where the price table
  // names a plan), BreadcrumbList (Home > Services > this service) and a
  // FAQPage built from the exact list the page renders below.
  const graph = serviceGraph(view, view.quickAnswer);

  const samples = service.slug === 'video-editing' ? sampleClips() : [];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(graph) }} />
      <style>{SERVICE_SECTIONS_CSS}</style>
      {/* <main> lives here, not in ServicePageClient, so the skip link in the
          root layout has a target and the client component stays presentational. */}
      <main id="main">
        <ServicePageClient
          service={service}
          guides={guides}
          subRest={view.subRest}
          slots={{
            heroCopy: <HeroCopy view={view} tagline={service.tagline} accent={accent} />,
            quickAnswer: <QuickAnswerBand view={view} />,
            heroVisual: <ServiceDiagram diagram={diagramFor(service)} accent={accent} id={service.slug} />,
            work: samples.length ? <WorkSamples clips={samples} accent={accent} /> : undefined,
            fit: <FitSection view={view} />,
            aiEngines: service.slug === 'seo-aeo' ? <AiEngines /> : undefined,
            process: <ProcessTimeline view={view} />,
            pricing: <PriceTable view={view} />,
            proof: <ProofBlock cards={proofCards(view.proof, service.slug)} />,
            faq: <ServiceFAQ view={view} />,
          }}
        />
      </main>
    </>
  );
}
