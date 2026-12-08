/**
 * The reading topics on /blog.
 *
 * Until Dec 2026 the index filtered on the Sanity `category` field, which is
 * mostly the word "Guide" (59 of 117 posts) plus a long tail of one-post
 * labels, so readers met fifteen chips that said little. Every post also
 * carries a `service` field (the EchoPulse service it supports), and those six
 * values split the library into groups a reader actually thinks in. Posts
 * without a service fall back to their category; a post that maps to nothing
 * still lists under "All posts", it just gets no topic tab or section.
 *
 * Pure data with no server imports: the client filter reads it too.
 */
export type TopicKey = 'video' | 'linkedin' | 'search' | 'websites' | 'ads' | 'automation' | 'software';

export type Topic = {
  key: TopicKey;
  /** Full name: the topic's H3 in "Browse by topic". */
  label: string;
  /** Short name: the topic on each post's meta line. */
  short: string;
  /** Shortest name: the icon tab in the filter bar (the icon carries the rest). */
  tab: string;
  /** One line under the topic, written from the posts in it. */
  blurb: string;
  /** The matching service page, linked once per topic. */
  href: string;
  /** Anchor text for that link (from the SEO spec, blog-index-seo.md). */
  linkText: string;
  /**
   * The guides shown under the topic, in order. Picked from the posts with the
   * most Google impressions (Search Console export of 18 Nov 2026), with each
   * topic's main price guide kept in. Missing slugs drop out and the newest
   * posts in the topic fill the gap, so the list never goes short.
   */
  picks: string[];
};

/** A topic needs this many posts to get a tab or a section. */
export const MIN_TOPIC_POSTS = 3;

/** Display order (SEO spec, section 5). */
export const TOPICS: Topic[] = [
  {
    key: 'video',
    label: 'Video editing',
    short: 'Video editing',
    tab: 'Video',
    blurb: 'What editors charge, how fast they deliver, and the specs, hooks and shot lists behind short and long videos.',
    href: '/services/video-editing',
    linkText: 'video editing services',
    picks: [
      'short-form-video-editing-cost-per-video',
      'video-editing-turnaround-time',
      'best-video-editing-services-for-founders',
      'real-estate-video-editing-cost',
      'online-course-completion-rates-real-data',
    ],
  },
  {
    key: 'linkedin',
    label: 'LinkedIn ghostwriting and personal branding',
    short: 'LinkedIn and branding',
    tab: 'LinkedIn',
    blurb: 'Ghostwriter and agency prices, how to choose one, and the post and profile formats founders use.',
    href: '/services/linkedin-ghostwriting',
    linkText: 'LinkedIn ghostwriting in your own voice',
    picks: [
      'how-much-does-linkedin-ghostwriting-cost-2026',
      'best-personal-branding-agencies',
      'how-much-does-a-personal-branding-agency-cost',
      'how-to-choose-a-personal-branding-agency',
      'linkedin-image-video-specs-2026',
    ],
  },
  {
    key: 'search',
    label: 'Blogs, SEO and AI search',
    short: 'SEO and AI search',
    tab: 'SEO and AI search',
    blurb: 'Getting cited by ChatGPT and Google AI, and what content agencies and blog writers charge.',
    href: '/services/seo-aeo',
    linkText: 'SEO and AI search service',
    picks: [
      'how-to-get-cited-by-chatgpt',
      'best-content-agency-for-startups-2026',
      'done-for-you-content-agency-cost',
      'done-for-you-content-agency-explained',
      'the-agency-model-is-broken-why-your-brand-needs-a-technical-growth-partner-echopulse-media-vs',
    ],
  },
  {
    key: 'websites',
    label: 'Websites and funnels',
    short: 'Websites and funnels',
    tab: 'Websites',
    blurb: 'Website, funnel and course platform costs, local SEO and the lead magnets coaches use.',
    href: '/services/websites-funnels',
    linkText: 'websites and funnels',
    picks: [
      'coaching-website-and-funnel-cost-2026',
      'local-seo-ranking-factors-evidence',
      'course-platform-pricing-compared-2026',
      'every-sales-funnel-explained-2026-coaching-edition',
      'lead-magnet-formats-for-coaches-ranked',
    ],
  },
  {
    key: 'ads',
    label: 'Ad creatives',
    short: 'Ad creatives',
    tab: 'Ad creatives',
    blurb: 'Ad creative agency and UGC prices, specs, testing windows and hooks for Meta and TikTok.',
    href: '/services/ad-creatives',
    linkText: 'ad creative services',
    picks: [
      'ad-creative-agency-pricing',
      'ugc-ad-hook-scripts-by-product-category',
      'ugc-creator-rates-vs-agency-cost',
      'meta-ad-specs-2026-sources-disagree',
      'static-vs-video-ads-how-to-decide',
    ],
  },
  {
    key: 'automation',
    label: 'Automations',
    short: 'Automations',
    tab: 'Automations',
    blurb: 'What to automate first, what it costs, and the email and review scripts that follow up for you.',
    href: '/services/automations',
    linkText: 'automation services',
    picks: [
      'marketing-automation-cost-for-founders',
      'what-to-automate-first-small-business',
      '5-automations-every-coaching-business-should-set-up-2026',
      'course-launch-email-sequence-template',
      'how-to-ask-for-reviews-scripts',
    ],
  },
  {
    key: 'software',
    label: 'Custom software',
    short: 'Custom software',
    tab: 'Software',
    blurb: 'Building web apps, internal tools and client portals.',
    href: '/services/apps-software',
    linkText: 'custom software and apps',
    picks: [],
  },
];

const BY_SERVICE: Record<string, TopicKey> = {
  'video-editing': 'video',
  'websites-funnels': 'websites',
  'linkedin-ghostwriting': 'linkedin',
  'personal-branding': 'linkedin',
  'blog-production': 'search',
  'seo-aeo': 'search',
  'ad-creatives': 'ads',
  automations: 'automation',
  'apps-software': 'software',
};

const BY_CATEGORY: Record<string, TopicKey> = {
  video: 'video',
  funnels: 'websites',
  'real estate': 'websites',
  'founder brand': 'linkedin',
  authority: 'linkedin',
  social: 'linkedin',
  seo: 'search',
  'ai & search': 'search',
  'ai marketing': 'search',
  'content ops': 'search',
  automation: 'automation',
};

/** The topic a post belongs to, or null when nothing maps. */
export function topicFor(service?: string | null, category?: string | null): TopicKey | null {
  if (service && BY_SERVICE[service]) return BY_SERVICE[service];
  const c = category?.trim().toLowerCase();
  if (c && BY_CATEGORY[c]) return BY_CATEGORY[c];
  return null;
}

export function topicByKey(key: string | null | undefined): Topic | undefined {
  return TOPICS.find((t) => t.key === key);
}
