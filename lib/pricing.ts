/**
 * THE price ladder. One file, imported everywhere a price or a scope line is
 * shown: the pricing section, the hero stat strip, the pilot popup, the FAQ,
 * the Organization schema, /pricing, the ICP and service pages, llms.txt
 * (hand-synced, see the note at the top of that file) and the outreach skills.
 *
 * Decided by Lakshya on 10 Nov 2026 after the site, the outreach emails and
 * llms.txt were each telling a different price story:
 *
 *   Free sample  ->  $299 Pilot (14 days)  ->  $399/mo Presence Engine  ->  $1,997/mo Growth
 *
 * The fourth card is "Custom" with no number (the old $4,997 Full System
 * promised staffing the studio does not have).
 *
 * Prices are flat USD worldwide (see lib/useGeoPrice.ts for why). If a number
 * here changes, also update public/llms.txt and the pricing lines in the two
 * echopulse-* outreach skills.
 */

export type PlanKey = 'free' | 'pilot' | 'presence' | 'growth' | 'full';

export interface Plan {
  key: PlanKey;
  name: string;
  /** USD, no decimals. 0 for the free sample. */
  priceUsd: number;
  /** Formatted for display, e.g. "$399". "Free" for the sample. */
  priceLabel: string;
  /** Billing cadence shown next to the price. */
  per: string;
  /** One line under the name. */
  tagline: string;
  /** Short badge above the card. */
  badge: string;
  /** What the client gets. Keep each line checkable; no adjectives. */
  scope: string[];
  /** Call-to-action label. */
  cta: string;
  /** True for the card that gets the dark/featured treatment. */
  featured?: boolean;
  /** One line of terms under the plan's button. Must match the Terms page. */
  terms?: string;
  /** Hidden plans are never rendered. */
  hidden?: boolean;
}

export const FREE_SAMPLE: Plan = {
  key: 'free',
  name: 'Free sample',
  priceUsd: 0,
  priceLabel: 'Free',
  per: 'no card, no call required',
  tagline: 'Send raw footage. Get 2 edited videos back within 48 hours.',
  badge: 'Start here',
  scope: [
    '2 short-form videos edited from footage you already have (a talk, a podcast, a listing tour, a job-site clip)',
    'Captions, hooks, pacing and music, ready to post',
    'Back within 48 hours of receiving the footage',
    'You keep the files whether or not you hire us',
  ],
  cta: 'Get 2 free edits',
};

export const PILOT: Plan = {
  key: 'pilot',
  name: 'Pilot',
  priceUsd: 299,
  priceLabel: '$299',
  per: 'one-off, 14 days',
  tagline: 'Real work on your brand in 14 days, before any monthly plan.',
  badge: 'Try us out',
  scope: [
    'Onboarding strategy session (60 min, recorded) + brand brief',
    '6 short-form video edits',
    '2 static or carousel posts, captions ready',
    '1 long-form SEO blog (1,500 words, sourced)',
    'Content audit + 30-day plan',
    '48-hour turnaround on short-form edits, revised until you are happy',
    'No retainer commitment. You keep everything made.',
  ],
  terms: 'One-off payment. No monthly plan unless you choose one.',
  cta: 'Start the $299 Pilot',
};

export const PRESENCE: Plan = {
  key: 'presence',
  name: 'Presence Engine',
  priceUsd: 399,
  priceLabel: '$399',
  per: '/month, month-to-month',
  tagline: 'Your content done for you every week. Videos, posts, 2 SEO blogs a month and posting, with your site and Google profile kept current.',
  badge: 'Monthly',
  scope: [
    'A 20 to 30 minute call every week: plan the week, go over the numbers, decide what to improve',
    'Monthly content calendar, weekly shot list and help filming',
    '8 to 9 short-form videos a month, edited to perform',
    '8 photo or carousel posts a month, captions ready',
    '2 SEO blogs a month, written to rank on Google and get quoted by AI (1,500 words, sourced)',
    'Up to 5 extra clips a month cut from footage you already have, free',
    'A posting plan, and we schedule and post every approved piece for you',
    'Free website tune-up in month one, then ongoing upgrades',
    'Pages, Google Business Profile and structured data so you show up on Google and ChatGPT',
    'Replies within 3 hours in the workday',
  ],
  terms: 'No card to book. Month to month, 14 days notice to cancel.',
  cta: 'Book a free 15-minute call',
};

export const GROWTH: Plan = {
  key: 'growth',
  name: 'Growth',
  priceUsd: 1997,
  priceLabel: '$1,997',
  per: '/month, month-to-month',
  tagline: 'Everything done for you: SEO and AI search, all your content, your website. We find the problems and fix them.',
  badge: 'Full coverage',
  scope: [
    'A call every week: plan the week, go over the numbers, decide what to improve',
    'Weekly audit: your numbers and the plan checked and adjusted every week, plus a monthly performance review',
    'Month-one audit of your site, Google profile, socials and what ChatGPT, Claude, Gemini and Perplexity say about you, with fixes ranked and tracked',
    '12 SEO blogs a month, written to rank on Google and get quoted by AI (1,500 to 2,500 words, sourced)',
    '20 social posts a month across the platforms your buyers use',
    '10 short-form video edits + 10 clips + 2 long-form edits (YouTube or podcast)',
    'Website rebuilt in month one, tuned every month after',
    'Funnel optimization with conversion tracking',
    'A 30-day content calendar every month',
    'Onboarding strategy session + quarterly brand-brief refresh',
    'Ad creatives included when you run ads: 6 a month (4 static, 2 video)',
    '20% off any custom app or software build',
  ],
  terms: 'No card to book. Month to month, 14 days notice to cancel.',
  cta: 'Book a free 15-minute call',
  featured: true,
};

export const FULL_SYSTEM: Plan = {
  key: 'full',
  name: 'Custom',
  priceUsd: 0,
  priceLabel: 'Custom',
  per: 'scoped on a call',
  tagline: 'More volume than Growth, a launch, or a build. Scoped in writing before any money moves.',
  badge: 'Talk to me',
  scope: [
    'Podcast or YouTube editing at volume',
    'Course modules and launch content',
    'A website, funnel or app build alongside the content',
    'Written scope, fixed price and a delivery date before you pay',
  ],
  terms: 'Scope, fixed price and delivery date in writing before you pay.',
  cta: 'Book a free 15-minute call',
  // The old "Full System" at $4,997 promised a dedicated account lead and a
  // quarterly app build, which an owner-operated studio cannot staff. It is
  // now a custom card with no number; the number is set on the call.
};

/** Every plan, in ladder order, including hidden ones. */
export const ALL_PLANS: Plan[] = [FREE_SAMPLE, PILOT, PRESENCE, GROWTH, FULL_SYSTEM];

/** Plans that may be rendered on the site. */
export const VISIBLE_PLANS: Plan[] = ALL_PLANS.filter((p) => !p.hidden);

/** The plans shown as pricing cards (the free sample is a CTA, not a card). */
export const PRICING_CARDS: Plan[] = VISIBLE_PLANS.filter((p) => p.key !== 'free');

/** One-line ladder for FAQs, llms.txt and outreach. */
export const PRICE_LADDER_SENTENCE =
  'Start with 2 free edited videos. Then a $299 14-day Pilot, a $399-a-month Presence Engine, or the $1,997-a-month Growth plan. Bigger scopes are quoted on a call. Both monthly plans are month-to-month.';

/** Promises that appear next to prices. Use these words, not variants. */
export const PROMISES = {
  replies: 'Replies within 3 hours in the workday',
  turnaround: '48-hour turnaround on short-form edits',
  revisions: 'Re-done until you would ship it under your own name',
  ownership: 'You keep everything made, whether or not you continue',
  noContract: 'Month-to-month. No contract.',
} as const;

/** The day the prices or plan scopes last changed. Used by /pricing, its schema and the sitemap. */
export const PRICES_UPDATED_ISO = '2026-12-04';
export const PRICES_UPDATED_LABEL = '4 December 2026';

const ORG_ID = 'https://echopulse.media/#organization';
const MONTHLY: PlanKey[] = ['presence', 'growth'];

/**
 * schema.org Offer nodes, one per priced plan (Custom has no price and is
 * left out). Each offers a Service, not a Product, so no merchant-listing
 * rules apply. Monthly plans carry a UnitPriceSpecification per month; the
 * Pilot is a one-off 14-day engagement.
 */
export function pricingOffers() {
  const site = 'https://echopulse.media';
  return VISIBLE_PLANS.filter((p) => p.key !== 'full').map((p) => {
    const monthly = MONTHLY.includes(p.key);
    const scope = p.scope.map((s) => s.replace(/\.$/, '')).join('; ');
    const price = String(p.priceUsd);
    return {
      '@type': 'Offer',
      '@id': `${site}/pricing#offer-${p.key}`,
      name: p.name,
      url: p.key === 'free' ? `${site}/free-edits` : `${site}/pricing`,
      price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      priceSpecification: monthly
        ? {
            '@type': 'UnitPriceSpecification',
            price,
            priceCurrency: 'USD',
            unitCode: 'MON',
            unitText: 'month',
            referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
          }
        : { '@type': 'PriceSpecification', price, priceCurrency: 'USD' },
      ...(p.key === 'pilot' ? { eligibleDuration: { '@type': 'QuantitativeValue', value: 14, unitCode: 'DAY' } } : {}),
      itemOffered: {
        '@type': 'Service',
        name: p.name,
        description: `${p.tagline} ${scope}.`,
        provider: { '@id': ORG_ID },
      },
      offeredBy: { '@id': ORG_ID },
    };
  });
}

/* ------------------------------------------------------------------------ *
 * Offer-page plans. Same shape as Plan, but kept out of PlanKey, ALL_PLANS
 * and PRICING_CARDS on purpose: those feed /pricing, PlanButton and the
 * intake modal, which are built for the social ladder above. These two are
 * sold on their own pages (/coaches/course-video-editing and
 * /youtube-video-editing) and booked through a plain call link.
 * ------------------------------------------------------------------------ */

export type OfferPlanKey = 'course-sprint' | 'channel';
export type OfferPlan = Omit<Plan, 'key'> & { key: OfferPlanKey };

/** Fixed-price course build. The first 3 projects get the founding price. */
export const COURSE_SPRINT: OfferPlan = {
  key: 'course-sprint',
  name: 'Course Sprint',
  priceUsd: 1997,
  priceLabel: '$1,997',
  per: 'fixed price, about 3 weeks',
  tagline: 'Your recordings or YouTube videos, turned into a finished mini course.',
  badge: 'Fixed price',
  scope: [
    'We pick which recordings become lessons and map the modules',
    '4 to 6 lessons plus a welcome lesson, up to 40 finished minutes',
    'From up to 6 hours of raw footage or existing YouTube videos',
    'Edited for clarity: dead air, retakes and tangents cut',
    'Captions, chapter titles and a thumbnail for every lesson',
    'A workbook for the course',
    'Uploaded into Kajabi, Skool, Thinkific, Teachable or your platform',
    'Delivery date agreed in writing before we start',
  ],
  terms: 'One payment. Bigger courses are extra Sprints or quoted on a call.',
  cta: 'Book a course call',
};

/** Founding price for the first 3 Course Sprints, in return for permission to show the work. */
export const COURSE_SPRINT_FOUNDING = {
  priceUsd: 1497,
  priceLabel: '$1,497',
  spots: 3,
  condition: 'for the first 3 projects, in return for written permission to show the work',
} as const;

/** Free lesson edit for course buyers, offered after a call. */
export const COURSE_FREE_LESSON = 'One course lesson edited free, up to 6 finished minutes, after a call';

/** Monthly YouTube editor. */
export const CHANNEL: OfferPlan = {
  key: 'channel',
  name: 'YouTube Channel',
  priceUsd: 997,
  priceLabel: '$997',
  per: '/month',
  tagline: 'A monthly editor for your channel: long videos plus the Shorts cut from them.',
  badge: 'Monthly',
  featured: true,
  scope: [
    '5 long-form YouTube video edits a month',
    '20 Shorts cut from those videos',
    'A thumbnail for every long-form video',
    'Chapters, captions and titles suggested for each upload',
    'A weekly check-in on what to film next',
    'Re-done until you would ship it under your own name',
  ],
  terms: 'Month-to-month. No contract.',
  cta: 'Book a channel call',
};

/** schema.org Offer node for one of the offer-page plans. */
export function offerPlanSchema(p: OfferPlan, pageUrl: string, serviceId?: string) {
  const price = String(p.priceUsd);
  const monthly = p.key === 'channel';
  return {
    '@type': 'Offer',
    '@id': `${pageUrl}#offer-${p.key}`,
    name: p.name,
    url: pageUrl,
    price,
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    priceSpecification: monthly
      ? {
          '@type': 'UnitPriceSpecification',
          price,
          priceCurrency: 'USD',
          unitCode: 'MON',
          unitText: 'month',
          referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
        }
      : { '@type': 'PriceSpecification', price, priceCurrency: 'USD' },
    description: `${p.tagline} ${p.scope.join('; ')}.`,
    // On the plan's own page, point at that page's Service node instead of
    // describing a second Service.
    itemOffered: serviceId
      ? { '@id': serviceId }
      : {
          '@type': 'Service',
          name: p.name,
          description: `${p.tagline} ${p.scope.join('; ')}.`,
          provider: { '@id': ORG_ID },
        },
    offeredBy: { '@id': ORG_ID },
  };
}

/**
 * The Course Sprint founding price as a schema.org Offer, built from
 * COURSE_SPRINT_FOUNDING so it cannot drift from the visible price. Remove
 * the call (and the visible founding lines) the day the last founding spot
 * is taken: a stale LimitedAvailability offer misstates the price.
 */
export function foundingOfferSchema(pageUrl: string, serviceId: string) {
  const price = String(COURSE_SPRINT_FOUNDING.priceUsd);
  return {
    '@type': 'Offer',
    '@id': `${pageUrl}#offer-course-sprint-founding`,
    name: `${COURSE_SPRINT.name}, founding price`,
    url: pageUrl,
    price,
    priceCurrency: 'USD',
    availability: 'https://schema.org/LimitedAvailability',
    priceSpecification: { '@type': 'PriceSpecification', price, priceCurrency: 'USD' },
    description: `The founding price ${COURSE_SPRINT_FOUNDING.condition}.`,
    itemOffered: { '@id': serviceId },
    offeredBy: { '@id': ORG_ID },
  };
}
