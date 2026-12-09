import Link from '@/components/IntentLink';
import { getService } from '@/lib/serviceData';
import { hasBlogOffer } from '@/components/BlogOfferNote';

/**
 * One contextual sentence from a blog post to the service page that does the
 * thing the post is about. Rendered in app/blog/[slug]/page.tsx straight after
 * BlogOfferNote, and written to read as its second sentence when that note is
 * showing, so a post never carries two competing boxes.
 *
 * Why a hand-written map and not the keyword guess in lib/blogLinks.ts: the
 * map covers the posts that earn the impressions (the top 25 or so by Search
 * Console impressions in content/blog-data/gsc-pages-2026-11-18.csv, plus the
 * newest posts in the same clusters), and each gets a sentence that fits the
 * post. The service each slug points at agrees with SERVICE_RULES in
 * lib/blogLinks.ts, so a post linking to a service page is also one that
 * service page lists under getGuidesFor. Two deliberate differences: local SEO
 * and ChatGPT citation posts go to /services/seo-aeo (blogLinks has no
 * seo-aeo slug yet), and personal branding posts go to
 * /services/personal-branding.
 *
 * Where a comparison page exists for the topic (app/compare/*), the sentence
 * also links to it, so the comparison pages get contextual internal links from
 * the posts that already rank.
 *
 * A slug whose service page does not exist (getService returns nothing) falls
 * back to `fallback`, so a page that is renamed or not yet published can never
 * turn this into a link to a 404.
 */

type ServiceKey =
  | 'video-editing'
  | 'linkedin-ghostwriting'
  | 'personal-branding'
  | 'blog-production'
  | 'ad-creatives'
  | 'websites-funnels'
  | 'automations'
  | 'seo-aeo';

type Copy = {
  /** Sentence text before the anchor. */
  lead: string;
  /** Descriptive anchor text. */
  anchor: string;
  /** Text after the anchor, starting with punctuation or a space. */
  tail: string;
};

const COMPARE_ADS = { href: '/compare/ad-creative-agencies', anchor: 'ad creative agencies compared by published price' };
const COMPARE_AI = { href: '/compare/ai-search-services', anchor: 'AEO and GEO services compared by published price' };

const COPY: Record<ServiceKey, Copy> = {
  'video-editing': {
    lead: 'If you would rather hand the editing off, see how our ',
    anchor: 'video editing service',
    tail: ' turns raw footage into short-form, long-form and course video, with a 48-hour turnaround on short-form edits.',
  },
  'linkedin-ghostwriting': {
    lead: 'If you want posts like these written in your voice and approved by you before they go out, see how our ',
    anchor: 'LinkedIn ghostwriting service',
    tail: ' works.',
  },
  'personal-branding': {
    lead: 'If you want your personal brand run for you, with a founder on the other end of the call, see how our ',
    anchor: 'personal branding service for founders',
    tail: ' works.',
  },
  'blog-production': {
    lead: 'If you want this kind of writing done for you, see how our ',
    anchor: 'blog production service',
    tail: ' writes 1,500 to 2,500 word posts with a working source link on every statistic.',
  },
  'ad-creatives': {
    lead: 'If you want ads like these made for you, see how our ',
    anchor: 'ad creative service',
    tail: ' works',
  },
  'websites-funnels': {
    lead: 'If you want this built for you, see how our ',
    anchor: 'website and sales funnel service',
    tail: ' designs every page around one next step for the visitor.',
  },
  automations: {
    lead: 'If you want this set up for you, see how our ',
    anchor: 'automation service',
    tail: ' builds lead capture and follow-up on the tools you already use, typically live in 10 to 14 business days.',
  },
  'seo-aeo': {
    lead: 'If you want this done for your own site, see how our ',
    anchor: 'SEO and AI search service',
    tail: ' fixes pages, Google Business Profile and structured data first, then writes sourced content',
  },
};

type Entry = {
  service: ServiceKey;
  fallback?: ServiceKey;
  compare?: { href: string; anchor: string };
  /** A more specific page than /services/<service>, with its own sentence. */
  page?: { href: string; copy: Copy };
  /** One extra sentence linking a related offer page (lead, anchor, tail). */
  also?: { lead: string; href: string; anchor: string; tail: string };
};

/**
 * Long-form posts also point at the YouTube offer page. Before 7 Dec 2026 it
 * had no contextual link from any post (ranking diagnosis), because no slug
 * contains "youtube" for offerPageFor in lib/blogLinks.ts to match.
 */
const YOUTUBE_ALSO = {
  lead: 'For long-form, ',
  href: '/youtube-video-editing',
  anchor: 'YouTube video editing',
  tail: ' runs as its own monthly plan: long videos edited, plus the Shorts cut from them.',
};

/** Course posts point at the course offer page, not the general video page. */
const COURSE_PAGE = {
  href: '/coaches/course-video-editing',
  copy: {
    lead: 'If you would rather hand the editing off, see our ',
    anchor: 'course video editing service',
    tail: ' for coaches: your recordings or YouTube videos turned into a finished course, for a fixed price.',
  },
};

/** Slug to service. Ordered by Search Console impressions, 3 months to 18 Nov 2026. */
const MAP: Record<string, Entry> = {
  'best-personal-branding-agencies': { service: 'personal-branding', fallback: 'linkedin-ghostwriting' },
  'online-course-completion-rates-real-data': { service: 'video-editing', page: COURSE_PAGE },
  'video-editing-turnaround-time': { service: 'video-editing', also: YOUTUBE_ALSO },
  'local-seo-ranking-factors-evidence': { service: 'seo-aeo', compare: COMPARE_AI },
  'ugc-ad-hook-scripts-by-product-category': { service: 'ad-creatives', compare: COMPARE_ADS },
  'best-content-agency-for-startups-2026': { service: 'blog-production' },
  'ugc-creator-rates-vs-agency-cost': { service: 'ad-creatives', compare: COMPARE_ADS },
  'course-platform-pricing-compared-2026': { service: 'websites-funnels' },
  'real-estate-video-editing-cost': { service: 'video-editing' },
  'best-video-editing-services-for-founders': { service: 'video-editing', also: YOUTUBE_ALSO },
  'video-editing-retainer-cost-per-month': { service: 'video-editing', also: YOUTUBE_ALSO },
  'short-form-video-editing-cost-per-video': { service: 'video-editing' },
  'meta-ad-specs-2026-sources-disagree': { service: 'ad-creatives', compare: COMPARE_ADS },
  'real-estate-social-media-marketing-cost': { service: 'video-editing' },
  'how-long-should-an-online-course-be': { service: 'video-editing', page: COURSE_PAGE },
  'marketing-automation-cost-for-founders': { service: 'automations' },
  'static-vs-video-ads-how-to-decide': { service: 'ad-creatives', compare: COMPARE_ADS },
  'lead-magnet-formats-for-coaches-ranked': { service: 'websites-funnels' },
  'how-to-choose-a-personal-branding-agency': { service: 'personal-branding', fallback: 'linkedin-ghostwriting' },
  'course-platform-video-specs-2026': { service: 'video-editing', page: COURSE_PAGE },
  'every-sales-funnel-explained-2026-coaching-edition': { service: 'websites-funnels' },
  'b-roll-shot-list-talking-head-video': { service: 'video-editing' },
  'done-for-you-content-agency-explained': { service: 'blog-production' },
  'ai-clipping-tools-vs-video-editor-cost': { service: 'video-editing' },
  'course-launch-email-sequence-template': { service: 'automations' },
  'fair-housing-words-to-avoid-listing-videos': { service: 'video-editing' },
  'linkedin-image-video-specs-2026': { service: 'linkedin-ghostwriting' },
  'real-estate-video-specs-mls-zillow-instagram': { service: 'video-editing' },
  'how-much-does-a-personal-branding-agency-cost': { service: 'personal-branding', fallback: 'linkedin-ghostwriting' },
  'ad-creative-fatigue-meta-ads-2026': { service: 'ad-creatives', compare: COMPARE_ADS },
  '5-automations-every-coaching-business-should-set-up-2026': { service: 'automations' },
  'meta-tiktok-ad-naming-conventions': { service: 'ad-creatives', compare: COMPARE_ADS },
  'real-estate-videographer-cost-vs-diy': { service: 'video-editing' },
  // Same clusters, lower in the export or newer than it.
  'how-much-does-linkedin-ghostwriting-cost-2026': { service: 'linkedin-ghostwriting' },
  'best-linkedin-ghostwriting-agencies-for-founders': { service: 'linkedin-ghostwriting' },
  'linkedin-personal-profile-vs-company-page-2026': { service: 'linkedin-ghostwriting' },
  'executive-branding-services-cost': { service: 'personal-branding', fallback: 'linkedin-ghostwriting' },
  'ad-creative-subscription-published-prices': { service: 'ad-creatives', compare: COMPARE_ADS },
  'meta-andromeda-explained-2026': { service: 'ad-creatives', compare: COMPARE_ADS },
  'how-to-get-cited-by-chatgpt': { service: 'seo-aeo', compare: COMPARE_AI },
  // 7 Dec 2026 ranking diagnosis: posts that had no contextual link to the
  // service page they are about. /services/seo-aeo had links from 2 posts,
  // /services/personal-branding from 4, /youtube-video-editing from none.
  'personal-branding-agency-vs-ghostwriter': { service: 'personal-branding', fallback: 'linkedin-ghostwriting' },
  'personal-brand-positioning-statement': { service: 'personal-branding', fallback: 'linkedin-ghostwriting' },
  'why-founders-get-brand-positioning-wrong-2026': { service: 'personal-branding', fallback: 'linkedin-ghostwriting' },
  'how-to-build-thought-leadership-system-high-ticket-clients-2026': { service: 'personal-branding', fallback: 'linkedin-ghostwriting' },
  'local-seo-pricing-for-service-businesses': { service: 'seo-aeo', compare: COMPARE_AI },
  'google-business-profile-setup-checklist': { service: 'seo-aeo', compare: COMPARE_AI },
  'posting-content-vs-digital-presence': { service: 'seo-aeo', compare: COMPARE_AI },
  'inbound-leads-without-cold-outreach': { service: 'seo-aeo', compare: COMPARE_AI },
  'course-video-editing-cost-2026': { service: 'video-editing', page: COURSE_PAGE },
  'how-to-film-an-online-course-at-home': { service: 'video-editing', page: COURSE_PAGE },
  'course-editor-handoff-brief-template': { service: 'video-editing', page: COURSE_PAGE },
  'cost-to-create-an-online-course-2026': { service: 'video-editing', page: COURSE_PAGE },
  'podcast-editing-cost-2026': { service: 'video-editing', also: YOUTUBE_ALSO },
  'turn-podcast-episode-into-clips': { service: 'video-editing' },
  'hard-to-find-good-video-editor': { service: 'video-editing', also: YOUTUBE_ALSO },
  'ai-real-estate-video-vs-human-editor': { service: 'video-editing' },
  'how-to-add-captions-reels-shorts-tiktok': { service: 'video-editing' },
  'short-form-video-hooks-for-founders': { service: 'video-editing' },
  'ai-linkedin-tools-vs-ghostwriter-cost': { service: 'linkedin-ghostwriting' },
  'linkedin-headline-examples-for-founders': { service: 'linkedin-ghostwriting' },
  'linkedin-post-does-not-read-as-ai': { service: 'linkedin-ghostwriting' },
  'linkedin-post-openers-for-founders': { service: 'linkedin-ghostwriting' },
  'podcast-episode-into-15-linkedin-posts': { service: 'linkedin-ghostwriting' },
  'b2b-blog-writing-cost-per-article': { service: 'blog-production' },
  'how-to-tell-if-blog-post-written-by-ai': { service: 'blog-production' },
  'does-ai-written-content-rank': { service: 'blog-production' },
  'content-agency-cost-per-month': { service: 'blog-production' },
  'done-for-you-content-agency-cost': { service: 'blog-production' },
  'ad-creative-agency-pricing': { service: 'ad-creatives', compare: COMPARE_ADS },
  'how-to-choose-an-ad-creative-agency': { service: 'ad-creatives', compare: COMPARE_ADS },
  'ad-creative-testing-how-long-to-run': { service: 'ad-creatives', compare: COMPARE_ADS },
};

/** The service a post links to, after the fallback check. Exported for tests and audits. */
export function blogServiceFor(slug: string): ServiceKey | null {
  const entry = MAP[slug];
  if (!entry) return null;
  if (getService(entry.service)) return entry.service;
  if (entry.fallback && getService(entry.fallback)) return entry.fallback;
  return null;
}

export default function BlogServiceLink({ slug }: { slug: string }) {
  const service = blogServiceFor(slug);
  if (!service) return null;
  const entry = MAP[slug];
  // The specific page only stands in for the service it belongs to.
  const page = entry.page && service === entry.service ? entry.page : null;
  const copy = page?.copy ?? COPY[service];
  const href = page?.href ?? `/services/${service}`;
  const afterOffer = hasBlogOffer(slug);
  const track = `blog_service_${service}`;

  // Sentences ending without a full stop take the comparison clause (ads, SEO).
  const open = copy.tail.endsWith('.');
  const compare = entry.compare;

  return (
    <>
    <p className={afterOffer ? 'blog-svc blog-svc-after' : 'blog-svc'}>
      {afterOffer ? 'Or, to see the whole service first: ' : copy.lead}
      <Link href={href} data-track-location={track}>
        {afterOffer ? `our ${copy.anchor}` : copy.anchor}
      </Link>
      {afterOffer ? '.' : open ? copy.tail : null}
      {!afterOffer && !open ? (
        <>
          {copy.tail}
          {compare ? (
            <>
              , or compare the options in{' '}
              <Link href={compare.href} data-track-location={`blog_compare_${service}`}>{compare.anchor}</Link>.
            </>
          ) : (
            '.'
          )}
        </>
      ) : null}
      {entry.also ? (
        <>
          {' '}
          {entry.also.lead}
          <Link href={entry.also.href} data-track-location={`blog_also_${service}`}>{entry.also.anchor}</Link>
          {entry.also.tail}
        </>
      ) : null}
    </p>
      <style>{`
        .blog-svc { margin: 32px 0 0; font-size: 16px; line-height: 1.7; color: #3a3732; }
        .blog-svc-after { margin: 12px 0 0; padding: 0 22px; font-size: 15px; }
        .blog-svc a { color: #C9440F; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
      `}</style>
    </>
  );
}
