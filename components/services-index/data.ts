/**
 * Card copy for the /services overview. One entry per service slug in
 * lib/serviceData.ts. Every bullet restates scope already written in
 * lib/serviceData.ts, lib/serviceContent.ts or lib/pricing.ts; nothing here is
 * a new promise. Prices are built from lib/pricing.ts imports only.
 *
 * Copy rules: no em or en dashes, no invented numbers, clients or results.
 */

import { CHANNEL, PILOT, PRESENCE, GROWTH } from '@/lib/pricing';
import { AUTOMATION_AUDIT, BUILD_BLUEPRINT } from '@/lib/serviceContent';
import { services, type ServiceData } from '@/lib/serviceData';

const PI = PILOT.priceLabel;
const P = PRESENCE.priceLabel;
const G = GROWTH.priceLabel;

export interface CardCopy {
  /** One buyer-facing line on the outcome. */
  outcome: string;
  /** Two or three concrete things you get. */
  gets: string[];
  /** Price or plan hint. label + value read as one phrase ("From $399 a month"). */
  price: { label: string; value: string; note: string };
  /** Spans two columns in its group on wide screens. */
  wide?: boolean;
}

const FROM_PRESENCE = (note: string) => ({ label: 'From', value: `${P} a month`, note });

export const CARD_COPY: Record<string, CardCopy> = {
  'personal-branding': {
    outcome: 'Videos and posts in your voice, made and posted for you.',
    gets: [
      'Short videos and LinkedIn posts planned and made from what you tell us',
      'Every piece you approve scheduled and posted for you',
      'Your website and Google profile kept in step with your posts',
    ],
    price: FROM_PRESENCE(`on ${PRESENCE.name}, with a call every week`),
    wide: true,
  },
  'video-editing': {
    outcome: 'Send raw footage. Get finished short videos back within 48 hours.',
    gets: [
      'Reels, TikToks and Shorts with hooks, captions, pacing and music',
      'Long-form YouTube and podcast edits on Growth',
      'Listing tours too; course lessons on the Course Sprint',
    ],
    price: FROM_PRESENCE('or start with 2 free edits'),
  },
  'linkedin-ghostwriting': {
    outcome: 'LinkedIn posts in your voice, without writing them yourself.',
    gets: [
      'Written from your own stories and opinions',
      'Posts and carousels you approve before anything goes out',
      'Scheduled and published for you',
    ],
    price: FROM_PRESENCE(`8 photo or carousel posts a month on ${PRESENCE.name}`),
  },
  'blog-production': {
    outcome: 'Articles that answer what your buyers type into Google and ask ChatGPT.',
    gets: [
      'Sourced long-form posts, 1,500 words, or up to 2,500 on Growth',
      'Written to rank on Google and get quoted by AI',
      'A working source link for every statistic',
    ],
    price: FROM_PRESENCE(`2 blogs a month, or 12 on ${GROWTH.name}`),
  },
  'ad-creatives': {
    outcome: 'New ads every month, made from your own content and footage.',
    gets: [
      'Static and video ads for Meta, TikTok, YouTube and Google',
      'Revised until you would run them, and you keep every file',
      'New versions of the ads that work, with a monthly review',
    ],
    price: { label: 'Included in', value: `${GROWTH.name}, ${G} a month`, note: 'when you run ads' },
  },
  'websites-funnels': {
    outcome: 'A website built to turn visitors into enquiries, not just page views.',
    gets: [
      'Copy, design and build done together, every page leading to one next step',
      'Tested on real phones, with tracking set up at launch',
      'You own the code and the domain',
    ],
    price: { label: 'Builds at a', value: 'fixed price in writing', note: `Tune-up included in ${PRESENCE.name}` },
  },
  'seo-aeo': {
    outcome: 'Be easy to find on Google and in the answers AI tools give.',
    gets: [
      'Pages, structured data and Google Business Profile fixed',
      'Sourced content that answers what your buyers ask',
      'Written for Google, AI Overviews, ChatGPT, Claude and Perplexity to read',
    ],
    price: FROM_PRESENCE(`2 SEO blogs a month, or 12 on ${GROWTH.name}`),
  },
  automations: {
    outcome: 'Every enquiry gets a reply and a follow-up, even on your busiest day.',
    gets: [
      'Instant replies to comments, DMs and form leads',
      'Follow-up emails, lead routing and booking on your calendar',
      'Built on ManyChat, Make.com or the CRM you already use',
    ],
    price: { label: 'Starts with the', value: `${AUTOMATION_AUDIT.name}, ${PI}`, note: 'then builds at a fixed price in writing' },
  },
  'apps-software': {
    outcome: 'Software built around how your business runs.',
    gets: [
      'Dashboards, CRMs, client portals and AI assistants',
      'Written scope, fixed price and delivery date before you pay',
      'Built in Next.js, React and TypeScript, with the code in your own GitHub',
    ],
    price: { label: 'Starts with the', value: `${BUILD_BLUEPRINT.name}, ${PI}`, note: 'then builds at a fixed price in writing' },
  },
};

export interface ServiceGroup {
  id: string;
  /** Short label, for anywhere a compact name is needed. */
  title: string;
  /** The group's H2: the words people search for. */
  heading: string;
  intro: string;
  /** Optional line under the group's cards, linking related offer pages. */
  also?: { href: string; label: string; note?: string }[];
  slugs: string[];
}

export const GROUPS: ServiceGroup[] = [
  {
    id: 'content',
    title: 'Content',
    heading: 'Content services: video editing, LinkedIn ghostwriting, blogs and ad creatives',
    also: [
      { href: '/youtube-video-editing', label: 'YouTube video editing', note: `${CHANNEL.priceLabel} a month` },
      { href: '/coaches/course-video-editing', label: 'course video editing' },
    ],
    intro: 'Videos, posts, blogs and ads made from what you already know and film. You approve every piece.',
    slugs: ['personal-branding', 'video-editing', 'linkedin-ghostwriting', 'blog-production', 'ad-creatives'],
  },
  {
    id: 'website-search',
    title: 'Website and search',
    heading: 'Website design, SEO and AI search',
    intro: 'A site that turns visitors into enquiries, and the work that gets it found on Google and in AI answers.',
    slugs: ['websites-funnels', 'seo-aeo'],
  },
  {
    id: 'systems',
    title: 'Systems',
    heading: 'Automations and custom software',
    intro: `Automations and software that take repeat work off your team. Automations start with the ${AUTOMATION_AUDIT.name} and apps with the ${BUILD_BLUEPRINT.name}, each a one-off ${PI} at the Pilot price. Builds get a fixed price in writing before you pay.`,
    slugs: ['automations', 'apps-software'],
  },
];

export interface ResolvedGroup extends ServiceGroup {
  items: { service: ServiceData; copy: CardCopy }[];
}

/**
 * Groups with their services resolved from lib/serviceData.ts. A service that
 * exists in serviceData but is not placed in a group (a new one) is appended
 * to the last group so it never silently drops off the page; one with no card
 * copy falls back to its own tagline.
 */
export function resolvedGroups(): ResolvedGroup[] {
  const placed = new Set(GROUPS.flatMap((g) => g.slugs));
  const leftovers = services.filter((s) => !placed.has(s.slug)).map((s) => s.slug);
  return GROUPS.map((g, gi) => {
    const slugs = gi === GROUPS.length - 1 ? [...g.slugs, ...leftovers] : g.slugs;
    const items = slugs.flatMap((slug) => {
      const service = services.find((s) => s.slug === slug);
      if (!service) return [];
      const copy: CardCopy = CARD_COPY[slug] ?? {
        outcome: service.tagline,
        gets: [],
        price: { label: 'Quoted', value: 'on a call', note: '' },
      };
      return [{ service, copy }];
    });
    return { ...g, items };
  }).filter((g) => g.items.length);
}
