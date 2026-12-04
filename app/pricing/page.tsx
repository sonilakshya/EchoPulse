import type { Metadata } from 'next';
import { ogImages } from '@/lib/ogImages';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PlanButton from '@/components/PlanButton';
import Rise from '@/components/pricing/Rise';
import CompareSwitcher from '@/components/pricing/CompareSwitcher';
import BookCallButton from '@/components/pricing/BookCallButton';
import { icps } from '@/lib/icpData';
import { getCaseStudy } from '@/lib/caseStudyData';
import { BOOK_CALL_LABEL, BOOK_CALL_REASSURANCE, FREE_EDITS_URL, type BookablePlanKey } from '@/lib/links';
import {
  FREE_SAMPLE,
  PILOT,
  PRESENCE,
  GROWTH,
  PRICING_CARDS,
  PROMISES,
  PRICE_LADDER_SENTENCE,
  pricingOffers,
  PRICES_UPDATED_ISO,
  PRICES_UPDATED_LABEL,
  type Plan,
  type PlanKey,
} from '@/lib/pricing';
import './pricing.css';

/**
 * /pricing: the full price page.
 *
 * The homepage has a pricing section, but a section cannot rank for "echopulse
 * media pricing" or be linked from an email as the place the numbers live. This
 * page exists so there is one URL that states every price, what each buys,
 * what is left out, and how billing works. Every number comes from
 * lib/pricing.ts; nothing is typed here that would drift when the ladder
 * changes.
 *
 * Reading order: the three priced cards first (Growth featured), the free
 * sample as a one-line strip under them, proof, then a short answer block an
 * AI tool can quote, then Custom, the comparison and the fine print.
 *
 * Server component. Client islands: the plan buttons (intake modal), the
 * phone comparison switcher, the reveal wrapper and the closing call button.
 * Styles live in ./pricing.css under the `ppg-` prefix. The FAQ renders every
 * answer in the HTML (native <details>), so the FAQPage schema below describes
 * what the page actually contains.
 */

const SITE_URL = 'https://echopulse.media';

/** The plan the page steers toward: ink border, badge, the only orange button. */
const FEATURED_PLAN: PlanKey = 'growth';
const FEATURED_BADGE = 'Everything handled';

/** Plans whose card shows the first lines, then a native "See all" disclosure. */
const COLLAPSED_PLANS: PlanKey[] = ['presence', 'growth'];
const VISIBLE_LINES = 6;

/**
 * Growth's monthly output, counted from its scope lines in lib/pricing.ts:
 * 20 social posts, 12 SEO blogs, 10 short-form edits, 10 clips, 2 long-form
 * edits and 6 ad creatives. If a count changes there, change it here; in
 * development, assertInScope() below throws when a count no longer appears in
 * the scope text, so the two cannot drift silently.
 */
const GROWTH_MIX = {
  socialPosts: 20,
  blogs: 12,
  shortEdits: 10,
  clips: 10,
  longForm: 2,
  adCreatives: 6,
} as const;
/** Pieces a month on Growth (60 today). */
const GROWTH_PIECES = Object.values(GROWTH_MIX).reduce((sum, n) => sum + n, 0);
/** Videos a month on Growth: short-form edits, clips and long-form edits (22 today). */
const GROWTH_VIDEOS = GROWTH_MIX.shortEdits + GROWTH_MIX.clips + GROWTH_MIX.longForm;
/** Rounded USD per piece on Growth ($33 today). Growth only; never compared across plans. */
const GROWTH_PER_PIECE = Math.round(GROWTH.priceUsd / GROWTH_PIECES);

/**
 * Throws in development when a phrase this page states about a plan is not in
 * that plan's scope in lib/pricing.ts. Production renders never throw.
 */
function assertInScope(plan: Plan, phrases: string[]) {
  if (process.env.NODE_ENV === 'production') return;
  const text = plan.scope.join(' ').toLowerCase();
  for (const phrase of phrases) {
    if (!text.includes(phrase.toLowerCase())) {
      throw new Error(`/pricing states "${phrase}" for ${plan.name}, but lib/pricing.ts no longer says it.`);
    }
  }
}

const PILOT_PHRASES = ['6 short-form video edits', '2 static or carousel posts', '1 long-form SEO blog', 'content audit', '30-day plan'];
const PRESENCE_PHRASES = ['8 to 9 short-form videos', '8 photo or carousel posts', 'call every week', 'website tune-up', 'Google Business Profile'];
const GROWTH_PHRASES = [
  `${GROWTH_MIX.socialPosts} social posts`,
  `${GROWTH_MIX.blogs} SEO blogs`,
  `${GROWTH_MIX.shortEdits} short-form video edits`,
  `${GROWTH_MIX.clips} clips`,
  `${GROWTH_MIX.longForm} long-form edits`,
  `${GROWTH_MIX.adCreatives} ad creatives`,
  'Month-one audit',
  'Website rebuilt',
];
assertInScope(PILOT, PILOT_PHRASES);
assertInScope(PRESENCE, PRESENCE_PHRASES);
assertInScope(GROWTH, GROWTH_PHRASES);

const PRESENCE_COVERS = `8 to 9 short-form videos and 8 photo or carousel posts a month, a call every week, posting, a website tune-up and Google Business Profile work`;

/** 160 characters or fewer for search snippets (160 when written). */
const DESCRIPTION = `Done-for-you content, video and website plans in USD: 2 free edits, a ${PILOT.priceLabel} 14-day ${PILOT.name}, ${PRESENCE.name} at ${PRESENCE.priceLabel} a month, ${GROWTH.name} at ${GROWTH.priceLabel} a month. No contract.`;

export const metadata: Metadata = {
  title: { absolute: 'EchoPulse Media Pricing: $299 Pilot, $399 or $1,997 a Month' },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    title: 'EchoPulse Media Pricing: $299 Pilot, $399 and $1,997 a Month',
    description:
      'Free sample, $299 Pilot, $399 a month Presence Engine, $1,997 a month Growth. What each includes, what it does not, and how billing works.',
    url: `${SITE_URL}/pricing`,
    siteName: 'EchoPulse Media',
    type: 'website',
    images: ogImages('pricing'),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EchoPulse Media Pricing: $299 Pilot, $399 and $1,997 a Month',
    description:
      'Free sample, $299 Pilot, $399 a month Presence Engine, $1,997 a month Growth. What each includes, what it does not, and how billing works.',
    images: ogImages('pricing'),
  },
};

/**
 * The answer block under the cards. Self-contained sentences, every number
 * from lib/pricing.ts or the checked phrases above.
 */
const ANSWER: string[] = [
  `EchoPulse Media starts with 2 free edited videos: send footage you already have and get them back within 48 hours.`,
  `The ${PILOT.name} costs ${PILOT.priceLabel}, one-off, for 14 days: ${PILOT_PHRASES.slice(0, 3).join(', ')}, a content audit and a 30-day plan.`,
  `${PRESENCE.name} costs ${PRESENCE.priceLabel} a month for 8 to 9 short-form videos and 8 photo or carousel posts a month, a call every week, posting and a website tune-up.`,
  `The ${GROWTH.name} plan costs ${GROWTH.priceLabel} a month for ${GROWTH_MIX.socialPosts} social posts, ${GROWTH_MIX.blogs} SEO blogs, ${GROWTH_VIDEOS} videos and ${GROWTH_MIX.adCreatives} ad creatives a month.`,
  `It also rebuilds your website and starts with an audit of your site, socials and what AI tools say about you.`,
  `Both monthly plans are month-to-month with no contract, every price is in US dollars, and larger scopes are quoted in writing.`,
];

/** The plans in the comparison table, in column order. */
const COMPARE_PLANS: Plan[] = [FREE_SAMPLE, PILOT, PRESENCE, GROWTH];

/**
 * Comparison rows. The cell text is written to match each plan's `scope` in
 * lib/pricing.ts line for line. If a scope line changes there, change the
 * matching cell here; the plan column order is COMPARE_PLANS above. `href`
 * links the row label to the service page that explains that work.
 */
const COMPARE: { label: string; href?: string; cells: [string, string, string, string] }[] = [
  { label: 'Billing', cells: ['No card, no call', 'One-off, 14 days', 'Monthly, cancel with 14 days notice', 'Monthly, cancel with 14 days notice'] },
  { label: 'Strategy calls', cells: ['None', '60-minute onboarding session, recorded', '20 to 30 minutes every week', 'Onboarding session, then monthly, plus a quarterly brief refresh'] },
  { label: 'Short-form video edits', href: '/services/video-editing', cells: ['2', '6', '8 to 9 a month, plus up to 5 extra clips from existing footage', '10 edits plus 10 clips a month'] },
  { label: 'Long-form video edits', href: '/services/video-editing', cells: ['None', 'None', 'None', '2 a month (YouTube or podcast)'] },
  { label: 'Photo and carousel posts', cells: ['None', '2', '8 a month', '20 social posts a month across platforms'] },
  { label: 'Long-form SEO blogs', href: '/services/blog-production', cells: ['None', '1 (1,500 words, sourced)', 'None', '12 a month (1,500 to 2,500 words, sourced)'] },
  { label: 'Ad creatives', href: '/services/ad-creatives', cells: ['None', 'None', 'None', '6 a month (4 static, 2 video)'] },
  { label: 'Website', href: '/services/websites-funnels', cells: ['None', 'None', 'Free tune-up in month one, then ongoing upgrades', 'Rebuilt in month one, tuned every month after'] },
  { label: 'Search and AI visibility', href: '/services/seo-aeo', cells: ['None', 'Content audit and 30-day plan', 'Pages, Google Business Profile and structured data', 'Full audit in month one of your site, socials and what ChatGPT, Claude, Gemini and Perplexity say about you, then funnel optimization with conversion tracking'] },
  { label: 'Planning', cells: ['None', '30-day plan', 'Monthly calendar, weekly shot list, posting plan', '30-day content calendar, numbers checked and plan adjusted every week, monthly performance review'] },
  { label: 'Turnaround', cells: ['48 hours', '48 hours on short-form edits', '48 hours on short-form edits', '48 hours on short-form edits'] },
  { label: 'Replies', cells: ['Email', 'Within 3 hours in the workday', 'Within 3 hours in the workday', 'Within 3 hours in the workday'] },
  { label: 'You keep the files', cells: ['Yes', 'Yes', 'Yes', 'Yes'] },
  { label: 'Extras', cells: ['None', 'None', 'None', '20% off any custom app or software build'] },
];

/** Market price guides, linked after the comparison. Every URL checked against the build. */
const MARKET_GUIDES: { href: string; text: string }[] = [
  { href: '/blog/content-agency-cost-per-month', text: 'What a content agency costs per month' },
  { href: '/done-for-you-social-media-management', text: 'Done-for-you social media management: what it includes and costs' },
  { href: '/blog/how-much-does-linkedin-ghostwriting-cost-2026', text: 'How much LinkedIn ghostwriting costs in 2026' },
  { href: '/blog/video-editing-retainer-cost-per-month', text: 'What a video editing retainer costs per month' },
  { href: '/blog/short-form-video-editing-cost-per-video', text: 'What short-form video editing costs per video' },
  { href: '/compare/ad-creative-agencies', text: 'Ad creative agencies compared on pricing and terms' },
  { href: '/compare/ai-search-services', text: 'AI search (AEO and GEO) services compared on pricing' },
];

const NOT_INCLUDED: { title: string; body: string }[] = [
  { title: 'Ad spend', body: 'We make the creative. The media budget is paid by you, directly to Meta, Google or TikTok. We never hold or mark up ad money.' },
  { title: 'Filming on location', body: 'We send shot lists and get on a call while you film. We do not fly a crew to you. If you need one, we can recommend local videographers and we will brief them.' },
  { title: 'Paid tools and licences', body: 'Your domain, hosting, email platform, CRM, scheduling tool, premium fonts and any stock footage beyond the standard libraries are billed to you at cost by the vendor.' },
  { title: 'Community management', body: 'Replying to comments and DMs on your behalf is not in any plan. Automations that route them to you are scoped separately on a call.' },
  { title: 'Long-form editing on Pilot and Presence', body: 'Those plans cover short-form. Long-form edits are in Growth, or a single long-form edit can be quoted at a fixed price on a call.' },
  { title: 'Custom software', body: 'Apps and software builds are quoted separately after a scoping call. Growth clients get 20% off the quote.' },
  { title: 'Results', body: 'We guarantee the output, the turnaround and the revisions. We do not guarantee leads, followers or sales, because too much of that sits with your offer and your market.' },
];

/** Which ICP each plan usually suits, with a link to that audience page. */
const FIT: { icpKey: string; plan: string; why: string }[] = [
  { icpKey: 'founders', plan: `${PRESENCE.name} or ${GROWTH.name}`, why: 'Presence Engine covers a weekly video and post cadence. Growth adds blogs and ad creative when those need to run alongside.' },
  { icpKey: 'coaches', plan: `${PILOT.name}, then ${PRESENCE.name}`, why: 'Coaches have recorded sessions and workshops already. The Pilot turns one into six edited clips in 14 days, and Presence keeps that going every week.' },
  { icpKey: 'real-estate', plan: PRESENCE.name, why: 'Listing tours, walkthroughs and agent intros on a weekly rhythm, plus the Google Business Profile and site work that gets you found locally.' },
  { icpKey: 'business-owners', plan: PRESENCE.name, why: 'One person you can call every week who runs your content and keeps your website current, at a price that does not need a marketing budget line.' },
  { icpKey: 'dtc', plan: GROWTH.name, why: 'Ad creative volume is what DTC needs. Growth is the only plan with ad creatives in it, and the website and funnel work protects the click you paid for.' },
];

/**
 * FAQ. `a` is the exact text in both the visible answer and the FAQPage
 * schema. When `link` is set, its `text` must appear in `a`; that phrase is
 * rendered as the link, so the visible words stay identical to the schema.
 */
const FAQ: { q: string; a: string; link?: { text: string; href: string } }[] = [
  {
    q: 'What does EchoPulse Media cost?',
    a: PRICE_LADDER_SENTENCE,
  },
  {
    q: 'How much does a done-for-you content agency cost per month?',
    a: `At EchoPulse Media, ${PRESENCE.name} is ${PRESENCE.priceLabel} a month and covers ${PRESENCE_COVERS}. ${GROWTH.name} is ${GROWTH.priceLabel} a month and adds ${GROWTH_MIX.blogs} SEO blogs a month, long-form video, ad creatives, a website rebuild and the month-one audit. Both are month-to-month with no contract. For what other studios charge, see our guide to content agency costs.`,
    link: { text: 'our guide to content agency costs', href: '/blog/content-agency-cost-per-month' },
  },
  {
    q: 'Do I have to start with the Pilot?',
    a: `No. The free sample is the lowest-risk way in: you send footage, we send back 2 edited videos within 48 hours, no card and no call. The ${PILOT.priceLabel} Pilot is for seeing real work across video, posts and a blog on your brand over 14 days before any monthly plan. You can also go straight to ${PRESENCE.name} or ${GROWTH.name} after a strategy call.`,
  },
  {
    q: 'Is there a contract or a minimum term?',
    a: `${PROMISES.noContract} Both monthly plans are billed in advance each month. To cancel, send written notice 14 days before your next billing date and the plan ends there. The Pilot is a one-off payment with nothing recurring behind it.`,
  },
  {
    q: 'What currency are prices in, and do they change by country?',
    a: 'All prices are in US dollars and are the same everywhere. Clients in the UK, Canada, Australia and Western Europe pay the USD amount; your card issuer converts it at its rate. Prices shown do not include any sales tax or VAT that your country requires you to self-account for.',
  },
  {
    q: 'How do I pay?',
    a: 'By card, through Razorpay or Dodo Payments depending on how you check out. Card details go to the processor, never to us. Monthly plans are charged on the same date each month. We can invoice for bank transfer on request.',
  },
  {
    q: 'What if I do not like an edit?',
    a: `${PROMISES.revisions}. Revisions within the scope of the plan are unlimited; we keep working on a deliverable until you would publish it. Changing the brief after the edit is done, or adding new footage, is a new deliverable rather than a revision.`,
  },
  {
    q: 'Who owns the content you make?',
    a: `${PROMISES.ownership}. Once an invoice is paid, the finished files are yours to use anywhere, forever. We keep the right to show the work in our portfolio unless you ask us not to.`,
  },
  {
    q: 'Can I buy a single edit without a plan?',
    a: 'Yes. Book a free 15-minute call and tell us the project: a reel, a long-form YouTube video, a podcast episode or repurposing. We quote it at a fixed price with no retainer.',
  },
];

/**
 * What happens after a plan button is pressed. Every line restates something
 * the site already says: the intake modal (components/PlanIntakeModal.tsx),
 * the booking reassurance (lib/links.ts), the onboarding session in the plan
 * scopes and the billing terms below.
 */
const NEXT_STEPS: { title: string; body: string }[] = [
  { title: 'A short intake', body: 'Pick a plan and answer a few quick questions. No card is needed to book.' },
  { title: 'A free 15-minute call', body: BOOK_CALL_REASSURANCE },
  { title: 'Onboarding', body: 'A strategy session sets your brief and plan. Work starts when payment clears.' },
  { title: 'First edits', body: `${PROMISES.turnaround}, counted from when we have the footage.` },
];

/** "$399" + "/month" + "month-to-month", or "$299" + "" + "one-off, 14 days". */
function priceParts(p: Plan): { amount: string; unit: string; note: string } {
  if (p.per.startsWith('/')) {
    const [unit, ...rest] = p.per.split(', ');
    return { amount: p.priceLabel, unit, note: rest.join(', ') };
  }
  return { amount: p.priceLabel, unit: '', note: p.per };
}

function Check() {
  return (
    <svg className="ppg-check" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8.25 6.5 11.25 12.5 4.75" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Renders `text`, turning the first occurrence of `link.text` into a link. */
function withLink(text: string, link?: { text: string; href: string }): ReactNode {
  if (!link) return text;
  const at = text.indexOf(link.text);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <Link href={link.href} className="ppg-textlink">{link.text}</Link>
      {text.slice(at + link.text.length)}
    </>
  );
}

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const featured = plan.key === FEATURED_PLAN;
  const { amount, unit, note } = priceParts(plan);
  const collapse = COLLAPSED_PLANS.includes(plan.key) && plan.scope.length > VISIBLE_LINES;
  const shown = collapse ? plan.scope.slice(0, VISIBLE_LINES) : plan.scope;
  const rest = collapse ? plan.scope.slice(VISIBLE_LINES) : [];
  return (
    <Rise
      as="article"
      lift
      delay={index * 0.06}
      id={`plan-${plan.key}`}
      labelledBy={`plan-${plan.key}-name`}
      className={`ppg-card${featured ? ' ppg-card-featured' : ''}`}
    >
      <div className="ppg-card-head">
        <h3 id={`plan-${plan.key}-name`} className="ppg-card-name">
          {plan.key === 'pilot' ? (
            <Link href="/pilot" className="ppg-card-name-link">{plan.name}</Link>
          ) : (
            plan.name
          )}
        </h3>
        {featured && <span className="ppg-badge">{FEATURED_BADGE}</span>}
      </div>
      <p className="ppg-card-price">
        <span className="ppg-amount">{amount}</span>
        {unit && <span className="ppg-unit">{unit}</span>}
      </p>
      <p className="ppg-card-note">{note}</p>
      <div className="ppg-card-for">
        <p>{plan.tagline}</p>
        {plan.key === 'growth' && (
          <p className="ppg-card-math">
            {GROWTH_PIECES} pieces a month, about ${GROWTH_PER_PIECE} each, plus a rebuilt website.
          </p>
        )}
      </div>
      <div className="ppg-card-list">
        <ul className="ppg-checks" aria-label={`${plan.name} includes`}>
          {shown.map((line) => (
            <li key={line}><Check />{line}</li>
          ))}
        </ul>
        {rest.length > 0 && (
          <details className="ppg-more">
            <summary className="ppg-more-sum">See all {plan.scope.length} included</summary>
            <ul className="ppg-checks" aria-label={`More in ${plan.name}`}>
              {rest.map((line) => (
                <li key={line}><Check />{line}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
      <div className="ppg-card-cta">
        <PlanButton planKey={plan.key as BookablePlanKey} variant={featured ? 'primary' : 'secondary'} />
      </div>
    </Rise>
  );
}

/** Full-width band for Custom: same parts as a card, laid out across the row. */
function PlanBand({ plan, action, priceText }: { plan: Plan; action: ReactNode; priceText: string }) {
  const id = `plan-${plan.key}`;
  return (
    <Rise className="ppg-band" id={id} labelledBy={`${id}-name`}>
      <div className="ppg-band-head">
        <h3 id={`${id}-name`} className="ppg-card-name">{plan.name}</h3>
        <p className="ppg-card-price ppg-card-price-text">
          <span className="ppg-sr">{plan.priceLabel}, </span>{priceText}
        </p>
        <p className="ppg-card-for">{plan.tagline}</p>
      </div>
      <div className="ppg-band-body">
        <ul className="ppg-checks ppg-checks-2" aria-label={`${plan.name} includes`}>
          {plan.scope.map((line) => (
            <li key={line}><Check />{line}</li>
          ))}
        </ul>
        <div className="ppg-band-cta">{action}</div>
      </div>
    </Rise>
  );
}

export default function PricingPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/pricing#webpage`,
        url: `${SITE_URL}/pricing`,
        name: 'EchoPulse Media Pricing',
        description: DESCRIPTION,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        mainEntity: { '@id': `${SITE_URL}/pricing#catalog` },
        breadcrumb: { '@id': `${SITE_URL}/pricing#breadcrumb` },
        dateModified: PRICES_UPDATED_ISO,
        inLanguage: 'en',
      },
      {
        '@type': 'OfferCatalog',
        '@id': `${SITE_URL}/pricing#catalog`,
        name: 'EchoPulse Media plans',
        url: `${SITE_URL}/pricing`,
        itemListElement: pricingOffers(),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/pricing#faq`,
        mainEntity: FAQ.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/pricing#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Pricing', item: `${SITE_URL}/pricing` },
        ],
      },
    ],
  };

  const proofMetrics = (getCaseStudy('magicbnb-seo-aeo')?.heroMetrics ?? []).slice(0, 3);
  const pricedCards = PRICING_CARDS.filter((p) => p.priceUsd > 0);
  const customPlan = PRICING_CARDS.find((p) => p.priceUsd <= 0);

  const switcherPlans = COMPARE_PLANS.map((p) => {
    const { amount, unit } = priceParts(p);
    return { key: p.key, name: p.name, short: p.key === 'free' ? 'Free' : p.name.split(' ')[0], price: `${amount}${unit.replace('/month', '/mo')}` };
  });
  const switcherInitial = Math.max(0, COMPARE_PLANS.findIndex((p) => p.key === FEATURED_PLAN));

  return (
    <>
      <Nav />

      <main id="main" className="ppg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="ppg-hero" aria-labelledby="ppg-title">
          <div className="ppg-wrap">
            <nav aria-label="Breadcrumb" className="ppg-crumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li aria-current="page">Pricing</li>
              </ol>
            </nav>
            <h1 id="ppg-title" className="ppg-h1">EchoPulse Media pricing: every plan and what it gets you</h1>
            <p className="ppg-lede">
              Videos, posts, blogs, ads and your website, made for you every month. You work with Lakshya Soni,
              the founder. Prices in US dollars.
            </p>
          </div>
        </section>

        {/* ── Plan cards ────────────────────────────────────────────────── */}
        <section className="ppg-sec ppg-sec-tight ppg-sec-plans" aria-labelledby="plans-heading">
          <div className="ppg-wrap">
            <h2 id="plans-heading" className="ppg-h2 ppg-h2-plans">Three plans. Growth covers every channel.</h2>
            <div className="ppg-cards">
              {pricedCards.map((plan, i) => (
                <PlanCard key={plan.key} plan={plan} index={i} />
              ))}
            </div>

            <p className="ppg-only">
              Growth is the only plan with monthly blogs, ad creative, long-form video and a full website rebuild.
            </p>

            <div className="ppg-free" id="free-sample">
              <p className="ppg-free-text">
                Not ready to pay? Send footage you already have and get 2 edited videos back in 48 hours, free.
              </p>
              <Link href={FREE_EDITS_URL} data-track-location="pricing_page_free_card" className="ppg-btn-line">
                <span>{FREE_SAMPLE.cta}</span><Arrow />
              </Link>
            </div>

            {proofMetrics.length > 0 && (
              <aside className="ppg-proof" aria-label="Proof from a client engagement">
                <p className="ppg-proof-title">What the full-coverage work did for MagicBNB</p>
                <ul className="ppg-proof-list">
                  {proofMetrics.map((m) => (
                    <li key={m.label}>
                      <span className="ppg-proof-val">{m.value}</span>
                      <span className="ppg-proof-label">{m.label}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/case-studies/magicbnb-seo-aeo" className="ppg-textlink">See the MagicBNB case study</Link>
              </aside>
            )}
          </div>
        </section>

        {/* ── Answer block, then Custom ─────────────────────────────────── */}
        <section className="ppg-sec ppg-sec-answer" aria-labelledby="cost-heading">
          <div className="ppg-wrap">
            <div className="ppg-answer">
              <h2 id="cost-heading" className="ppg-h2">How much does EchoPulse Media cost?</h2>
              <p className="ppg-answer-body">{ANSWER.join(' ')}</p>
              <p className="ppg-updated">
                Prices last updated <time dateTime={PRICES_UPDATED_ISO}>{PRICES_UPDATED_LABEL}</time>.
              </p>
            </div>

            {customPlan && (
              <PlanBand
                plan={customPlan}
                priceText={customPlan.per.charAt(0).toUpperCase() + customPlan.per.slice(1)}
                action={
                  <>
                    <PlanButton planKey={customPlan.key as BookablePlanKey} variant="secondary" />
                    <Link href="/case-studies/whites-and-brights-operating-system" className="ppg-textlink ppg-tap">
                      See the Whites &amp; Brights build
                    </Link>
                  </>
                }
              />
            )}

            <ul className="ppg-promises" aria-label="Every plan includes">
              {[PROMISES.replies, PROMISES.turnaround, PROMISES.revisions, PROMISES.ownership].map((p) => (
                <li key={p}><Check />{p}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── What happens next ─────────────────────────────────────────── */}
        <section className="ppg-sec" aria-labelledby="next-heading">
          <div className="ppg-wrap">
            <header className="ppg-head">
              <h2 id="next-heading" className="ppg-h2">What happens next</h2>
            </header>
            <ol className="ppg-next">
              {NEXT_STEPS.map((s, i) => (
                <Rise as="li" key={s.title} delay={i * 0.06} className="ppg-next-step">
                  <span className="ppg-next-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="ppg-next-title">{s.title}</h3>
                  <p className="ppg-next-body">{s.body}</p>
                </Rise>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Comparison ────────────────────────────────────────────────── */}
        <section className="ppg-sec" aria-labelledby="compare-heading">
          <div className="ppg-wrap">
            <header className="ppg-head">
              <h2 id="compare-heading" className="ppg-h2">Compare plans</h2>
            </header>

            <div className="ppg-table-wrap">
              <table className="ppg-table">
                <caption className="ppg-sr">What each plan includes, from the free sample to Growth</caption>
                <thead>
                  <tr>
                    <th scope="col" className="ppg-th-corner">What you get</th>
                    {COMPARE_PLANS.map((p) => {
                      const { amount, unit } = priceParts(p);
                      return (
                        <th scope="col" key={p.key} data-featured={p.key === FEATURED_PLAN ? '' : undefined}>
                          <span className="ppg-th-name">{p.name}</span>
                          <span className="ppg-th-price">{amount}{unit}</span>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">
                        {row.href ? <Link href={row.href} className="ppg-row-link">{row.label}</Link> : row.label}
                      </th>
                      {row.cells.map((cell, i) => (
                        <td key={COMPARE_PLANS[i].key} data-none={cell === 'None' ? '' : undefined}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="ppg-switch">
              <CompareSwitcher plans={switcherPlans} rows={COMPARE} initial={switcherInitial} />
            </div>

            <p className="ppg-after-table">
              Need more than Growth? <a href="#plan-full" className="ppg-textlink ppg-tap">Custom scopes</a> are quoted on a call.
            </p>
          </div>
        </section>

        {/* ── Market prices ─────────────────────────────────────────────── */}
        <section className="ppg-sec" aria-labelledby="market-heading">
          <div className="ppg-wrap ppg-split">
            <header className="ppg-split-head">
              <h2 id="market-heading" className="ppg-h2">What other studios charge</h2>
            </header>
            <ul className="ppg-guides">
              {MARKET_GUIDES.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="ppg-guide-link">
                    <span>{g.text}</span><Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Not included ──────────────────────────────────────────────── */}
        <section className="ppg-sec" aria-labelledby="not-heading">
          <div className="ppg-wrap ppg-split">
            <header className="ppg-split-head">
              <h2 id="not-heading" className="ppg-h2">What is not included</h2>
            </header>
            <dl className="ppg-rows">
              {NOT_INCLUDED.map((item) => (
                <div key={item.title} className="ppg-row">
                  <dt>{item.title}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Billing ───────────────────────────────────────────────────── */}
        <section className="ppg-sec" aria-labelledby="billing-heading">
          <div className="ppg-wrap ppg-split">
            <header className="ppg-split-head">
              <h2 id="billing-heading" className="ppg-h2">How billing works</h2>
            </header>
            <div>
              <dl className="ppg-rows">
                <div className="ppg-row"><dt>Month-to-month</dt><dd>{PROMISES.noContract} Monthly plans are charged in advance on the same date each month.</dd></div>
                <div className="ppg-row"><dt>14 days notice</dt><dd>To cancel, send written notice 14 days before the next billing date. The current month is not refunded, and the work for it is finished.</dd></div>
                <div className="ppg-row"><dt>Card, through Razorpay or Dodo Payments</dt><dd>Your card details go to the processor. We never see them. Bank transfer is available on request for monthly plans.</dd></div>
                <div className="ppg-row"><dt>USD, worldwide</dt><dd>One price everywhere, in US dollars. Your bank converts at its rate. Taxes your country requires you to self-account for are not included.</dd></div>
                <div className="ppg-row"><dt>Work starts when payment clears</dt><dd>The 48-hour turnaround on short-form edits starts when we have the footage.</dd></div>
                <div className="ppg-row"><dt>The Pilot is one payment</dt><dd>Nothing recurs after it unless you choose a monthly plan.</dd></div>
              </dl>
              <p className="ppg-small">
                The binding version of all of this is in the <Link href="/terms" className="ppg-textlink ppg-tap">Terms of Service</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* ── Who each plan fits ────────────────────────────────────────── */}
        <section className="ppg-sec" aria-labelledby="fit-heading">
          <div className="ppg-wrap ppg-split">
            <header className="ppg-split-head">
              <h2 id="fit-heading" className="ppg-h2">Who each plan fits</h2>
            </header>
            <ul className="ppg-rows ppg-fit">
              {FIT.map((f) => {
                const icp = icps.find((i) => i.key === f.icpKey);
                if (!icp) return null;
                return (
                  <li key={f.icpKey} className="ppg-row">
                    <h3 className="ppg-fit-who">
                      <Link href={`/${icp.key}`} className="ppg-fit-link">
                        <span>{icp.name}</span><Arrow />
                      </Link>
                    </h3>
                    <div>
                      <p className="ppg-fit-plan">{f.plan}</p>
                      <p className="ppg-fit-why">{f.why}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────────────── */}
        <section className="ppg-sec" aria-labelledby="faq-heading">
          <div className="ppg-wrap ppg-split">
            <header className="ppg-split-head">
              <h2 id="faq-heading" className="ppg-h2">Pricing questions, answered</h2>
            </header>
            <div className="ppg-faq">
              {FAQ.map((f, i) => (
                <details key={f.q} className="ppg-faq-item" open={i === 0}>
                  <summary className="ppg-faq-q">
                    <span>{f.q}</span>
                    <span className="ppg-faq-icon" aria-hidden="true" />
                  </summary>
                  <div className="ppg-faq-a">
                    <p>{withLink(f.a, f.link)}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Closing ask ───────────────────────────────────────────────── */}
        <section className="ppg-sec ppg-sec-last" aria-labelledby="cta-heading">
          <div className="ppg-wrap">
            <Rise className="ppg-cta">
              <h2 id="cta-heading" className="ppg-cta-title">Not sure which one? Ask.</h2>
              <p className="ppg-cta-body">
                Show Lakshya what you have now. You leave the call knowing which plan fits.
              </p>
              <div className="ppg-cta-actions">
                <BookCallButton label={BOOK_CALL_LABEL} location="pricing_page_final" />
                <Link href={FREE_EDITS_URL} data-track-location="pricing_page_final_free" className="ppg-cta-alt">
                  Or start with 2 free edits
                </Link>
              </div>
            </Rise>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
