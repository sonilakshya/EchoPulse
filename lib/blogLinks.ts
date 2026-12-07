/**
 * Internal-link wiring between the blog and the money pages.
 *
 * Two directions:
 *   1. money page -> posts: "Guides for real estate agents" blocks on every
 *      ICP page and service page (`getGuidesFor`).
 *   2. post -> money pages: every article gets one ICP page and one service
 *      page to point at (`audienceForPost`), used by the in-post CTA.
 *
 * Before this existed (Nov 2026 audit) the 5 ICP pages and 7 service pages
 * linked to zero posts and 93 of 130 posts had no inbound contextual link.
 *
 * Matching is by keywords in the slug + title. It is deliberately simple:
 * a post can only be reached from a money page if a word in its slug says
 * who it is for, which is also a decent test of whether the post should
 * exist at all.
 */
import { getAllPosts, type BlogPostSummary } from '@/lib/blog';
import { urlFor } from '@/lib/sanity';
import { NICHE_INDEX } from '@/lib/nicheIndex';
import { BOOK_CALL_URL, FREE_AUDIT_LABEL, FREE_AUDIT_URL, FREE_EDITS_URL, freeAuditUrl } from '@/lib/links';
import { FREE_SAMPLE, PILOT, PRESENCE, GROWTH } from '@/lib/pricing';

export type IcpKey = 'real-estate' | 'founders' | 'coaches' | 'dtc' | 'business-owners';
export type ServiceSlug =
  | 'video-editing'
  | 'linkedin-ghostwriting'
  | 'blog-production'
  | 'ad-creatives'
  | 'websites-funnels'
  | 'automations'
  | 'apps-software'
  | 'seo-aeo'
  | 'personal-branding';

export const ICP_LABEL: Record<IcpKey, string> = {
  'real-estate': 'real estate agents',
  founders: 'founders',
  coaches: 'coaches and course creators',
  dtc: 'DTC brands',
  'business-owners': 'business owners',
};

export const SERVICE_LABEL: Record<ServiceSlug, string> = {
  'video-editing': 'video editing',
  'linkedin-ghostwriting': 'LinkedIn ghostwriting',
  'blog-production': 'blog production',
  'ad-creatives': 'ad creatives',
  'websites-funnels': 'websites and funnels',
  automations: 'automations',
  'apps-software': 'custom software and apps',
  'seo-aeo': 'SEO and AI search',
  'personal-branding': 'personal branding',
};

/** Keywords (lowercase, matched against slug + title) per ICP, most specific first. */
const ICP_RULES: Array<[IcpKey, string[]]> = [
  ['real-estate', ['real-estate', 'real estate', 'realtor', 'listing', 'mls', 'zillow', 'fair-housing', 'agent', 'property', 'airbnb', 'short-term-rental']],
  ['coaches', ['coach', 'course', 'cohort', 'webinar', 'discovery-call', 'therapist', 'lead-magnet', 'evergreen', 'community-manager', 'testimonial-request', 'presell']],
  ['dtc', ['ugc', 'dtc', 'ecommerce', 'e-commerce', 'shopify', 'ad-creative', 'meta-ad', 'static-vs-video', 'creative-fatigue', 'ad-naming', 'klaviyo', 'product']],
  ['business-owners', ['local-seo', 'google-business', 'small-business', 'reviews', 'service-business', 'contractor', 'hvac', 'plumb', 'roof', 'social-media-manager', 'what-to-automate']],
  ['founders', ['founder', 'saas', 'startup', 'b2b', 'linkedin', 'personal-brand', 'ghostwrit', 'thought-leadership', 'demo', 'pipeline', 'authority']],
];

/** Keywords per service, most specific first. */
const SERVICE_RULES: Array<[ServiceSlug, string[]]> = [
  ['personal-branding', ['personal-brand', 'personal branding', 'executive-brand', 'thought-leadership']],
  ['linkedin-ghostwriting', ['linkedin', 'ghostwrit', 'post-opener', 'headline']],
  ['seo-aeo', ['local-seo', 'google-business', 'chatgpt', 'cited-by', 'aeo', 'geo-', 'ai-search', 'ai-overview', 'seo']],
  ['ad-creatives', ['ad-creative', 'ugc', 'meta-ad', 'static-vs-video', 'creative-fatigue', 'ad-naming', 'ads', 'paid-media']],
  ['websites-funnels', ['website', 'landing-page', 'funnel', 'sales-page', 'course-platform', 'redesign']],
  ['automations', ['automation', 'manychat', 'zapier', 'make-vs', 'crm', 'email-sequence', 'webinar-show-up', 'reviews-scripts', 'what-to-automate']],
  ['blog-production', ['blog', 'content-agency', 'content-marketing', 'ai-written', 'does-ai', 'content-ideas', 'inbound']],
  ['video-editing', ['video', 'editing', 'editor', 'clip', 'podcast', 'reels', 'shorts', 'b-roll', 'talking-head', 'turnaround', 'film', 'captions', 'export-settings', 'safe-zones', 'hook']],
];

function haystack(p: Pick<BlogPostSummary, 'title' | 'slug'>): string {
  return `${p.slug ?? ''} ${p.title ?? ''}`.toLowerCase();
}

function firstMatch<K extends string>(rules: Array<[K, string[]]>, text: string): K | null {
  for (const [key, words] of rules) {
    if (words.some((w) => text.includes(w))) return key;
  }
  return null;
}

/** Which money pages a post should link to. Falls back to founders + video. */
export function audienceForPost(p: Pick<BlogPostSummary, 'title' | 'slug'>): { icp: IcpKey; service: ServiceSlug } {
  const text = haystack(p);
  return {
    icp: firstMatch(ICP_RULES, text) ?? 'founders',
    service: firstMatch(SERVICE_RULES, text) ?? 'video-editing',
  };
}

const ICP_KEYS = Object.keys(ICP_LABEL) as IcpKey[];
const SERVICE_SLUGS = Object.keys(SERVICE_LABEL) as ServiceSlug[];
/** Publisher keys that have no page of their own, mapped to the page that serves them. */
const ICP_ALIAS: Record<string, IcpKey> = { saas: 'founders', 'home-services': 'business-owners' };

/**
 * The post's audience, from the `icp` and `service` the publisher stored on
 * the Sanity document (scripts/publish-blog.mjs). Each field falls back to the
 * keyword guess on its own, so posts written before those fields existed, or
 * carrying a value this site has no page for, behave exactly as before.
 *
 * Why: the guess reads the slug and title, so an automation post with no
 * automation keyword in its title fell through to video-editing and asked the
 * reader to send footage.
 */
export function audienceFor(
  p: Pick<BlogPostSummary, 'title' | 'slug'>,
  stored?: { icp?: string | null; service?: string | null } | null,
): { icp: IcpKey; service: ServiceSlug } {
  const guess = audienceForPost(p);
  const icp = stored?.icp ? (ICP_ALIAS[stored.icp] ?? stored.icp) : null;
  return {
    icp: ICP_KEYS.find((k) => k === icp) ?? guess.icp,
    service: SERVICE_SLUGS.find((s) => s === stored?.service) ?? guess.service,
  };
}

/**
 * The most specific money page for a post: the niche-plus-service page when
 * that pair is one of the 12 that exist (lib/nicheIndex.ts, the same list
 * NICHE_PAGES is built from), otherwise the audience page.
 */
export function nichePageFor(icp: string, service: string, slug?: string): string {
  const offer = offerPageFor(service, slug);
  if (offer) return offer.href;
  const owner = CANONICAL_OWNER[`${icp}/${service}`];
  if (owner) return owner.href;
  return NICHE_INDEX.some((e) => e.icp === icp && e.service === service) ? `/${icp}/${service}` : `/${icp}`;
}

/**
 * Video posts about courses or YouTube go to the matching offer page
 * (/coaches/course-video-editing, /youtube-video-editing) rather than the
 * general niche page. Course wins when a slug names both: "course" anchors
 * never point at the YouTube page, and YouTube anchors never at the course page.
 */
export function offerPageFor(service: string, slug?: string): { href: string; label: string } | null {
  if (service !== 'video-editing' || !slug) return null;
  if (slug.includes('course')) return { href: '/coaches/course-video-editing', label: 'course video editing for coaches' };
  if (slug.includes('youtube')) return { href: '/youtube-video-editing', label: 'YouTube video editing for coaches and business owners' };
  return null;
}

/**
 * Niche pages whose search intent another page owns (their canonical points
 * there, see `canonicalPath` in lib/nicheServiceData.ts). Posts link straight
 * to the owner so internal links and the canonical agree.
 */
const CANONICAL_OWNER: Record<string, { href: string; label: string }> = {
  'founders/personal-branding': { href: '/services/personal-branding', label: 'personal branding services for founders' },
};

/** Link text to go with nichePageFor: the niche page's own H1, or the audience. */
export function nicheLinkLabel(icp: IcpKey, service: string, slug?: string): string {
  const offer = offerPageFor(service, slug);
  if (offer) return offer.label;
  const owner = CANONICAL_OWNER[`${icp}/${service}`];
  if (owner) return owner.label;
  const hit = NICHE_INDEX.find((e) => e.icp === icp && e.service === service);
  if (!hit) return `how we work with ${ICP_LABEL[icp]}`;
  // Sentence-internal: lower the first letter unless the H1 opens with a name.
  return /^(LinkedIn|DTC)/.test(hit.h1) ? hit.h1 : hit.h1.charAt(0).toLowerCase() + hit.h1.slice(1);
}

/** The 14-day Pilot page (app/pilot). */
export const PILOT_URL = '/pilot';
export const BLOG_CALL_LABEL = 'Book a free 15-minute call';
export const BLOG_SAMPLE_LABEL = 'Get my 2 free edits';

/** Booking link tagged with where in the post it was clicked and which post. */
export function blogBookUrl(medium: string, slug: string): string {
  const sep = BOOK_CALL_URL.includes('?') ? '&' : '?';
  return `${BOOK_CALL_URL}${sep}utm_source=blog&utm_medium=${medium}&utm_campaign=${encodeURIComponent(slug)}`;
}

/**
 * What a blog post asks the reader to do, keyed off the post's service and
 * audience.
 *
 * Video and ad-creative readers have footage, so they get the free sample
 * first and the free audit as the text link. Everyone else gets the free
 * audit (app/free-audit): what AI tools say when buyers ask for what they do,
 * plus their website, social and what to automate, walked through live with
 * Lakshya and followed by a written report. Its headline is a question for the
 * post's audience. Replaced the "first 3 things I'd fix" call card on 6 Dec
 * 2026 (owner: it read as AI slop; the debate is in
 * content/blog-data/_cta-debate/). Plain serialisable data, so server
 * components can hand it to the client ones (footer card, phone bar).
 */
export type BlogAsk = {
  kind: 'sample' | 'audit';
  /** The one button. */
  buttonLabel: string;
  /** Untagged target of the button; tag it with askHref(). */
  buttonHref: string;
  /** The one text link beside it. */
  linkLabel: string;
  /** Untagged target of the link; tag it with askHref(). */
  linkHref: string;
  /** The audience question ("Which agent does ChatGPT recommend in your city?"). */
  question: string;
  /** Lead line of the first in-article card. */
  lead: string;
  /** One line for the compact card further down. */
  short: string;
  /** Closing card. */
  closeHead: string;
  closeSub: string;
};

/** The hook for each audience. The audit answers it for the reader's own business. */
export const AUDIT_QUESTION: Record<IcpKey, string> = {
  founders: 'What does ChatGPT say about your company?',
  coaches: 'Does ChatGPT recommend you when someone needs a coach?',
  'real-estate': 'Which agent does ChatGPT recommend in your city?',
  'business-owners': 'Who does ChatGPT send customers to in your town?',
  dtc: 'What does ChatGPT say about your business?',
};

/** One line on what the audit is, for cards with room for a sub line. */
export const AUDIT_SUB =
  'A free audit of what AI tools, your website and your social say to buyers. Lakshya walks you through it live, then sends a written report you keep.';

/**
 * Tag an internal /free-audit link with the button and the post, so the
 * request shows which article earned it. Other links come back unchanged.
 */
export function askHref(href: string, location: string, slug: string): string {
  return href === FREE_AUDIT_URL ? freeAuditUrl(location, slug) : href;
}

export function blogAskFor(service: ServiceSlug, icp: IcpKey = 'founders'): BlogAsk {
  const question = AUDIT_QUESTION[icp] ?? AUDIT_QUESTION.founders;
  if (service === 'video-editing' || service === 'ad-creatives') {
    return {
      kind: 'sample',
      buttonLabel: BLOG_SAMPLE_LABEL,
      buttonHref: FREE_EDITS_URL,
      linkLabel: 'Or get a free audit of your AI search, site and social',
      linkHref: FREE_AUDIT_URL,
      question,
      lead: 'Reading this because you need it done? Send raw footage and get 2 edited videos back free within 48 hours.',
      short: 'Want this done for you? Send footage, get 2 edited videos back free within 48 hours.',
      closeHead: 'Send footage. Get 2 edited videos back, free.',
      closeSub: 'Back within 48 hours. You keep the files whether or not you hire us.',
    };
  }
  const audit = {
    kind: 'audit' as const,
    buttonLabel: FREE_AUDIT_LABEL,
    buttonHref: FREE_AUDIT_URL,
    question,
    lead: `${question} Find out with a free audit of your AI search, website and social. Lakshya walks you through it live, then sends a written report within 2 business days.`,
    short: `${question} Get a free audit of your AI search, website and social.`,
    closeHead: question,
    closeSub:
      'A free audit of what ChatGPT, Google, your website and your social say to buyers, plus what you could automate. Walked through live with Lakshya, with a written report you keep.',
  };
  if (service === 'blog-production' || service === 'seo-aeo') {
    return { ...audit, linkLabel: 'See what this did for MagicBNB', linkHref: '/case-studies/magicbnb-seo-aeo' };
  }
  if (service === 'linkedin-ghostwriting' || service === 'personal-branding') {
    return { ...audit, linkLabel: `See the ${PILOT.priceLabel} Pilot`, linkHref: PILOT_URL };
  }
  return { ...audit, linkLabel: 'See prices', linkHref: '/pricing' };
}

/** True for posts about what something costs. They get the price line. */
export function isPricingPost(slug: string): boolean {
  return /cost|price|pricing|rates/.test(slug.toLowerCase());
}

/** Where EchoPulse sits in a price range, built from lib/pricing.ts. */
export const BLOG_PRICE_LINE = `Where EchoPulse sits in this range: ${FREE_SAMPLE.cta.replace(/^Get /, '')}, ${PILOT.priceLabel} Pilot, ${PRESENCE.priceLabel} a month, ${GROWTH.priceLabel} a month. Month-to-month.`;

export type Guide = { title: string; slug: string; excerpt?: string; cover?: string };

function coverOf(p: BlogPostSummary): string | undefined {
  try {
    if (p.mainImage?.asset) return urlFor(p.mainImage).width(720).height(378).fit('crop').auto('format').url();
  } catch {
    /* fall through to the typed URL */
  }
  return p.mainImageUrl || undefined;
}

/** Fills in each guide's blog cover from Sanity. A failed fetch leaves guides as they are. */
export async function withCovers(guides: Guide[]): Promise<Guide[]> {
  if (!guides.length) return guides;
  let posts: BlogPostSummary[] = [];
  try {
    posts = await getAllPosts();
  } catch {
    return guides;
  }
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  return guides.map((g) => {
    const p = bySlug.get(g.slug);
    return p ? { ...g, cover: g.cover ?? coverOf(p), excerpt: g.excerpt ?? p.excerpt } : g;
  });
}

/**
 * Posts to list on a money page. Scores by keyword hits for the ICP and/or
 * service, prefers posts whose slug names a price or a comparison (those are
 * the ones buyers read), newest first on ties.
 */
export async function getGuidesFor(
  target: { icp?: IcpKey; service?: ServiceSlug },
  limit = 6,
): Promise<Guide[]> {
  let posts: BlogPostSummary[] = [];
  try {
    posts = await getAllPosts();
  } catch {
    return [];
  }
  const icpWords = target.icp ? (ICP_RULES.find(([k]) => k === target.icp)?.[1] ?? []) : [];
  const svcWords = target.service ? (SERVICE_RULES.find(([k]) => k === target.service)?.[1] ?? []) : [];
  const BUYER_WORDS = ['cost', 'price', 'pricing', 'best', 'vs', 'rates', 'how-much', 'how-to-choose', 'specs', 'template', 'checklist'];

  const scored = posts
    .map((p) => {
      const text = haystack(p);
      const icpHits = icpWords.filter((w) => text.includes(w)).length;
      const svcHits = svcWords.filter((w) => text.includes(w)).length;
      const buyer = BUYER_WORDS.some((w) => text.includes(w)) ? 1 : 0;
      // A post must match the ICP when one is given, and the service when
      // only a service is given; otherwise it is not "for" this page.
      const qualifies = target.icp ? icpHits > 0 : svcHits > 0;
      return { p, score: icpHits * 3 + svcHits * 2 + buyer, qualifies };
    })
    .filter((x) => x.qualifies)
    .sort((a, b) => b.score - a.score || (b.p.publishedAt ?? '').localeCompare(a.p.publishedAt ?? ''));

  return scored.slice(0, limit).map(({ p }) => ({
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    cover: coverOf(p),
  }));
}
