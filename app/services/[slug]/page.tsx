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
import VideoHero, { type HeroClip } from '@/components/service-visuals/VideoHero';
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
  const pageTitle = content?.title?.trim() || `${service.name} Services | EchoPulse Media`;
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
      // A service page is not an article; 'article' also invites engines to
      // look for an author and publish date the page does not have.
      type: 'website',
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

/**
 * Real edits for the hero reel on the video-led service pages, picked by
 * their local preview file so each page opens on work that fits its buyer.
 */
const HERO_REELS: Record<string, string[]> = {
  'video-editing': ['075aea233bf55491', 'e2be16d5b35a3cbb', '152d0380f78b0154', '988cc012afff97e7', 'e1c3f5ee66c966d2', '33e5260cdbf75209'],
  'personal-branding': ['988cc012afff97e7', '78a42d5d7c75f3c8', '6c9f8fb63467d920', 'e28d460c022bc77a', '9a4abee1b94bc1d5', '075aea233bf55491'],
  'ad-creatives': ['c2f1fda91d4f3a26', '0f57d75495d2861d', '7b1e0fe97404d382', '50effd2b00d09e83', '2c00fbdf3a4cb5c7', '07560547cce8908b'],
};

function heroClips(slug: string): HeroClip[] {
  const ids = HERO_REELS[slug];
  if (!ids) return [];
  const all = wallClips().map((c) => ({ id: c.id, brand: c.brand, label: c.label, poster: localMedia(c.poster), preview: localMedia(c.preview) }));
  return ids.map((f) => all.find((c) => c.preview === `/media/${f}.mp4`)).filter((c): c is HeroClip => !!c);
}

/**
 * Clips for the video editing page's sample rail, in this order. Picked by
 * local preview file after checking frames: no celebrity footage, no clips
 * naming a brokerage brand in captions, nothing aimed at e-commerce.
 */
const SAMPLE_ORDER = [
  '075aea233bf55491', '6d7ee5d53ba3525c', '152d0380f78b0154', '988cc012afff97e7', 'e2be16d5b35a3cbb',
  '33e5260cdbf75209', '119b872bc25451d3', '9a4abee1b94bc1d5', '7b1e0fe97404d382', '33b76b7861db6daa',
  'e4cd39f901319add', '78a42d5d7c75f3c8', 'e28d460c022bc77a', '6c9f8fb63467d920', 'c2f1fda91d4f3a26',
  '49f578c07c43817b', '70f49c8ca8b53529', '0f57d75495d2861d', '2c00fbdf3a4cb5c7', 'e1c3f5ee66c966d2',
  '4fe237d696e33038', '270308c24997ed35', 'ef004b6de599b5db', '50effd2b00d09e83',
];

function sampleClips(): SampleClip[] {
  const all = wallClips().filter((c) => !c.youtube && c.preview);
  return SAMPLE_ORDER.map((f) => all.find((c) => localMedia(c.preview) === `/media/${f}.mp4`))
    .filter((c): c is NonNullable<typeof c> => !!c)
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

  // One @graph: WebPage, Service (offers point at the /pricing#offer-{key}
  // nodes the layout emits from lib/pricing.ts, for rows that include this
  // service), BreadcrumbList (Home > Services > this service) and a FAQPage
  // built from the exact list the page renders below.
  const graph = serviceGraph(view, view.quickAnswer);

  const samples = service.slug === 'video-editing' ? sampleClips() : [];
  const reel = heroClips(service.slug);
  const diagram = diagramFor(service);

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
            heroVisual: reel.length >= 3
              ? <VideoHero clips={reel} title={diagram.title} steps={diagram.stages} outputs={diagram.output.items} accent={accent} />
              : <ServiceDiagram diagram={diagram} accent={accent} id={service.slug} />,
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
