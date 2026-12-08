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
  CHANNEL,
  COURSE_SPRINT,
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
 * Reading order: hero with every price at a glance, the three plans
 * (Growth featured, dark), then Custom, then the separate video editing
 * offers (YouTube Channel, Course Sprint), the free sample strip, proof, a
 * short answer block an AI tool can quote, the comparison and the fine print.
 *
 * Server component. Client islands: the plan buttons (intake modal), the
 * phone comparison switcher and the closing call button. Motion is CSS only
 * (see Rise and ./pricing.css), so every word is visible in the server HTML.
 * The FAQ renders every answer in the HTML (native <details>), so the FAQPage
 * schema below describes what the page actually contains.
 */

const SITE_URL = 'https://echopulse.media';

/** The plan the page steers toward: dark card, badge, the only orange button. */
const FEATURED_PLAN: PlanKey = 'growth';
const FEATURED_BADGE = 'Everything handled';

/**
 * The two video offers sold on their own pages. Shown on /pricing as a
 * separate group under the three plans and Custom, so a buyer sees the whole
 * menu: three plans, then Custom, then these. Prices come from lib/pricing.ts.
 */
const VIDEO_OFFERS = [
  { plan: CHANNEL, href: '/youtube-video-editing', link: 'See the YouTube Channel plan' },
  { plan: COURSE_SPRINT, href: '/coaches/course-video-editing', link: 'See the Course Sprint' },
] as const;

/**
 * Growth's monthly output, counted from its scope lines in lib/pricing.ts:
 * 20 social posts, 12 SEO blogs, 10 short-form edits, 10 clips and 2 long-form
 * edits. Ad creatives (6 a month) are only made for businesses that run ads,
 * so they are never added into a total. No per-piece price is shown anywhere
 * (owner decision, 4 December 2026). If a count changes there, change it here; in
 * development, assertInScope() below throws when a count no longer appears in
 * the scope text, so the two cannot drift silently.
 */
const GROWTH_MIX = {
  socialPosts: 20,
  blogs: 12,
  shortEdits: 10,
  clips: 10,
  longForm: 2,
} as const;
/** Ad creatives a month on Growth, for businesses that run ads. Never counted in a total. */
const GROWTH_AD_CREATIVES = 6;
/** Videos a month on Growth: short-form edits, clips and long-form edits (22 today). */
const GROWTH_VIDEOS = GROWTH_MIX.shortEdits + GROWTH_MIX.clips + GROWTH_MIX.longForm;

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

const PILOT_PHRASES = ['6 short-form video edits', '2 static or carousel posts', '1 long-form SEO blog', 'content audit', '30-day plan', 'strategy session (60 min'];
const PRESENCE_PHRASES = ['8 to 9 short-form videos', '8 photo or carousel posts', 'call every week', 'website tune-up', 'Google Business Profile', 'Up to 5 extra clips', 'post every approved piece', '2 SEO blogs a month'];
const GROWTH_PHRASES = [
  `${GROWTH_MIX.socialPosts} social posts`,
  `${GROWTH_MIX.blogs} SEO blogs`,
  `${GROWTH_MIX.shortEdits} short-form video edits`,
  `${GROWTH_MIX.clips} clips`,
  `${GROWTH_MIX.longForm} long-form edits`,
  `Ad creatives included when you run ads: ${GROWTH_AD_CREATIVES} a month`,
  'Month-one audit',
  'ChatGPT, Claude, Gemini and Perplexity',
  'call every week',
  'Weekly audit',
  'checked and adjusted every week',
  'Website rebuilt',
];
assertInScope(PILOT, PILOT_PHRASES);
assertInScope(PRESENCE, PRESENCE_PHRASES);
assertInScope(GROWTH, GROWTH_PHRASES);

const PRESENCE_COVERS = `8 to 9 short-form videos, 8 photo or carousel posts and 2 SEO blogs a month, a call every week, posting, a website tune-up and Google Business Profile work`;

/** 160 characters or fewer for search snippets (160 when written). */
// Brand SERP pass, 7 Dec 2026: a plain list of the plans and what the page
// holds, with prices from lib/pricing.ts and no sales line. 152 chars.
const DESCRIPTION = `EchoPulse Media plans in USD: 2 free edits, the ${PILOT.priceLabel} 14-day ${PILOT.name}, ${PRESENCE.name} at ${PRESENCE.priceLabel} a month and ${GROWTH.name} at ${GROWTH.priceLabel} a month, and what each includes.`;

export const metadata: Metadata = {
  title: { absolute: 'Pricing | EchoPulse Media' },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    title: 'Pricing | EchoPulse Media',
    description: DESCRIPTION,
    url: `${SITE_URL}/pricing`,
    siteName: 'EchoPulse Media',
    type: 'website',
    images: ogImages('pricing'),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing | EchoPulse Media',
    description: DESCRIPTION,
    images: ogImages('pricing'),
  },
};

/**
 * What each card says before the full scope list: the outcome first, who it
 * suits, four counts, then the full scope, always open. Every count and line
 * restates the plan's scope in lib/pricing.ts (checked by the phrases above).
 */
const CARD_COPY: Record<'pilot' | 'presence' | 'growth', {
  outcome: string;
  forWho: string;
  stats: { n: string; l: string }[];
}> = {
  pilot: {
    outcome: PILOT.tagline,
    forWho: 'For founders, business owners, coaches and real estate agents who want to see real work before paying monthly.',
    stats: [
      { n: '6', l: 'video edits' },
      { n: '2', l: 'posts' },
      { n: '1', l: 'SEO blog' },
      { n: '14', l: 'days' },
    ],
  },
  presence: {
    outcome: PRESENCE.tagline,
    forWho: 'For founders, business owners, coaches and agents who want to show up every week without filming more.',
    stats: [
      { n: '8 to 9', l: 'videos a month' },
      { n: '8', l: 'posts a month' },
      { n: '2', l: 'SEO blogs a month' },
      { n: '1', l: 'call a week' },
    ],
  },
  growth: {
    outcome: GROWTH.tagline,
    forWho: 'For founders, business owners, coaches and agents ready to have their content, website and search handled.',
    stats: [
      { n: String(GROWTH_MIX.blogs), l: 'SEO blogs a month' },
      { n: String(GROWTH_VIDEOS), l: 'videos a month' },
      { n: String(GROWTH_MIX.socialPosts), l: 'social posts a month' },
      { n: '1', l: 'call a week' },
    ],
  },
};

/**
 * The answer block under the cards. Self-contained sentences an AI tool can
 * quote on their own, every number from lib/pricing.ts or the checked phrases
 * above. `lead` and `close` are paragraphs; `plans` render as a list, with the
 * price wrapped in <strong> (the text is the same either way).
 */
const ANSWER = {
  lead: `EchoPulse Media is a done-for-you content, video, website and AI search studio with four ways to start: a free sample, a ${PILOT.priceLabel} ${PILOT.name}, the ${PRESENCE.priceLabel} a month ${PRESENCE.name} and the ${GROWTH.priceLabel} a month ${GROWTH.name} plan.`,
  plans: [
    { key: 'free', pre: 'The free sample costs ', price: 'nothing', post: `: 2 short-form videos edited from footage you already have, back within 48 hours, with no card and no call.` },
    { key: 'pilot', pre: `The ${PILOT.name} costs `, price: PILOT.priceLabel, post: `, paid once, for 14 days of work: 6 short-form video edits, 2 static or carousel posts, 1 long-form SEO blog, a content audit and a 30-day plan.` },
    { key: 'presence', pre: `${PRESENCE.name} costs `, price: `${PRESENCE.priceLabel} a month`, post: ` for 8 to 9 short-form videos, 8 photo or carousel posts and 2 SEO blogs a month, a call every week, posting and a website tune-up.` },
    { key: 'growth', pre: `${GROWTH.name} costs `, price: `${GROWTH.priceLabel} a month`, post: ` for ${GROWTH_MIX.blogs} SEO blogs, ${GROWTH_MIX.socialPosts} social posts and ${GROWTH_VIDEOS} videos a month, a call every week, a weekly audit of your numbers and plan, a website rebuilt in month one, and a month-one audit of what ChatGPT, Claude, Gemini and Perplexity say about your business. If you run ads, ${GROWTH_AD_CREATIVES} ad creatives a month are included.` },
  ],
  close: `Both monthly plans are month-to-month with no contract, every price is in US dollars, and larger scopes are quoted in writing.`,
};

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
  { label: 'Strategy calls', cells: ['None', '60-minute onboarding session, recorded', '20 to 30 minutes every week', 'A call every week, plus an onboarding session and a quarterly brief refresh'] },
  { label: 'Short-form video edits', href: '/services/video-editing', cells: ['2', '6', '8 to 9 a month, plus up to 5 extra clips from existing footage', '10 edits plus 10 clips a month'] },
  { label: 'Long-form video edits', href: '/services/video-editing', cells: ['None', 'None', 'None', '2 a month (YouTube or podcast)'] },
  { label: 'Photo and carousel posts', cells: ['None', '2', '8 a month', '20 social posts a month across platforms'] },
  { label: 'Long-form SEO blogs', href: '/services/blog-production', cells: ['None', '1 (1,500 words, sourced)', '2 a month (1,500 words, sourced)', '12 a month (1,500 to 2,500 words, sourced)'] },
  { label: 'Ad creatives', href: '/services/ad-creatives', cells: ['None', 'None', 'None', 'Included when you run ads: 6 a month (4 static, 2 video)'] },
  { label: 'Website', href: '/services/websites-funnels', cells: ['None', 'None', 'Free tune-up in month one, then ongoing upgrades', 'Rebuilt in month one, tuned every month after'] },
  { label: 'Search and AI visibility', href: '/services/seo-aeo', cells: ['None', 'Content audit and 30-day plan', 'Pages, Google Business Profile and structured data', 'Full audit in month one of your site, socials and what ChatGPT, Claude, Gemini and Perplexity say about you, then funnel optimization with conversion tracking'] },
  { label: 'Planning', cells: ['None', '30-day plan', 'Monthly calendar, weekly shot list, posting plan', '30-day content calendar every month, weekly audit of the numbers and plan, monthly performance review'] },
  { label: 'Turnaround', cells: ['48 hours', '48 hours on short-form edits', '48 hours on short-form edits', '48 hours on short-form edits'] },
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

/** Service pages linked from the plans section, one per kind of work. */
const SERVICE_LINKS: { href: string; text: string }[] = [
  { href: '/services/video-editing', text: 'Video editing' },
  { href: '/services/blog-production', text: 'SEO blogs' },
  { href: '/services/seo-aeo', text: 'SEO and AI search' },
  { href: '/services/ad-creatives', text: 'Ad creatives' },
  { href: '/services/websites-funnels', text: 'Websites and funnels' },
];

const NOT_INCLUDED: { title: string; body: string }[] = [
  { title: 'Ad spend', body: 'We make the creative. You pay the media budget directly to Meta, Google or TikTok. We never hold or mark up ad money.' },
  { title: 'Filming on location', body: 'We send shot lists and get on a call while you film. We do not fly a crew to you. If you need one, we can recommend local videographers and brief them.' },
  { title: 'Paid tools and licences', body: 'Your domain, hosting, email platform, CRM, scheduling tool, premium fonts and any stock footage beyond the standard libraries are billed to you at cost by the vendor.' },
  { title: 'Community management', body: 'Replying to comments and DMs on your behalf is not in any plan. Automations that route them to you are scoped separately on a call.' },
  { title: 'Long-form editing on Pilot and Presence', body: 'Those plans cover short-form. Long-form edits are in Growth, or a single long-form edit can be quoted at a fixed price on a call.' },
  { title: 'Custom software', body: 'Apps and software builds are quoted separately after a scoping call. Growth clients get 20% off the quote.' },
  { title: 'Results', body: 'We guarantee the output, the turnaround and the revisions. We do not guarantee leads, followers or sales, because too much of that sits with your offer and your market.' },
];

/** Which ICP each plan usually suits, with a link to that audience page. */
const FIT: { icpKey: string; plan: string; why: string }[] = [
  { icpKey: 'real-estate', plan: PRESENCE.name, why: 'Listing tours, walkthroughs and agent intros every week, plus the Google Business Profile and site work that gets you found locally.' },
  { icpKey: 'coaches', plan: `${PILOT.name}, then ${PRESENCE.name}`, why: 'You already have recorded sessions and workshops. The Pilot turns them into six edited clips in 14 days. Presence keeps it going every week.' },
  { icpKey: 'business-owners', plan: PRESENCE.name, why: 'One person you can call every week who runs your content and keeps your website current, at a price that does not need a marketing budget line.' },
  { icpKey: 'founders', plan: `${PRESENCE.name} or ${GROWTH.name}`, why: 'Presence Engine covers weekly video, posts and 2 SEO blogs a month. Growth adds 12 blogs a month, a weekly audit, a rebuilt website and ad creative if you run ads.' },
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
    a: `At EchoPulse Media, ${PRESENCE.name} is ${PRESENCE.priceLabel} a month and covers ${PRESENCE_COVERS}. ${GROWTH.name} is ${GROWTH.priceLabel} a month and adds ${GROWTH_MIX.blogs} SEO blogs a month, long-form video, a weekly audit, a website rebuild, the month-one audit and ad creatives if you run ads. Both are month-to-month with no contract. For what other studios charge, see our guide to content agency costs.`,
    link: { text: 'our guide to content agency costs', href: '/blog/content-agency-cost-per-month' },
  },
  {
    q: 'What do I get on the Growth plan?',
    a: `${GROWTH.name} costs ${GROWTH.priceLabel} a month. It includes ${GROWTH_MIX.blogs} SEO blogs a month, ${GROWTH_MIX.socialPosts} social posts, ${GROWTH_MIX.shortEdits} short-form video edits, ${GROWTH_MIX.clips} clips, ${GROWTH_MIX.longForm} long-form edits a month. You get a call every week, and a weekly audit where the numbers and the plan are checked and adjusted. Month one starts with an audit of your site, Google profile, socials and what ChatGPT, Claude, Gemini and Perplexity say about you, and your website is rebuilt. If you run ads, ${GROWTH_AD_CREATIVES} ad creatives a month are included (4 static, 2 video).`,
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
      <path d="M3.5 8.25 6.5 11.25 12.5 4.75" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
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
  const copy = CARD_COPY[plan.key as keyof typeof CARD_COPY];
  if (!copy) return null;
  return (
    <Rise
      as="article"
      index={index}
      id={`plan-${plan.key}`}
      labelledBy={`plan-${plan.key}-name`}
      className={`ppg-card${featured ? ' ppg-card-featured' : ''}`}
    >
      <div className="ppg-card-head">
        {featured && <span className="ppg-badge">{FEATURED_BADGE}</span>}
        <h3 id={`plan-${plan.key}-name`} className="ppg-card-name">
          {plan.key === 'pilot' ? (
            <Link href="/pilot" className="ppg-card-name-link">{plan.name}</Link>
          ) : (
            plan.name
          )}
        </h3>
      </div>

      <div className="ppg-card-pricebox">
        <p className="ppg-card-price">
          <span className="ppg-amount">{amount}</span>
          {unit && <span className="ppg-unit">{unit}</span>}
        </p>
        <p className="ppg-card-note">{note}</p>
      </div>

      <div className="ppg-card-for">
        <p className="ppg-card-outcome">{copy.outcome}</p>
        <p className="ppg-card-who">{copy.forWho}</p>
      </div>

      <dl className="ppg-stats" aria-label={`${plan.name} in numbers`}>
        {copy.stats.map((s) => (
          <div key={s.l} className="ppg-stat">
            <dt>{s.l}</dt>
            <dd>{s.n}</dd>
          </div>
        ))}
      </dl>

      {/* The full scope, always visible: no "Everything in" dropdown. */}
      <div className="ppg-card-points">
        <ul className="ppg-checks" aria-label={`Everything in ${plan.name}`}>
          {plan.scope.map((line) => (
            <li key={line}><Check />{line}</li>
          ))}
        </ul>
        {plan.key === 'growth' && (
          <p className="ppg-card-math">
            {GROWTH_MIX.blogs} SEO blogs a month, plus your content, website and AI search handled. Ad creatives included when you run ads.
          </p>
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
        <h3 id={`${id}-name`} className="ppg-band-name">Need more than Growth? {plan.name}.</h3>
        <p className="ppg-band-price">
          <span className="ppg-sr">{plan.priceLabel}, </span>{priceText}
        </p>
        <p className="ppg-band-for">{plan.tagline}</p>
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

  /** Every price at a glance in the hero, each linking to its card. */
  const glance = COMPARE_PLANS.map((p) => {
    const { amount, unit } = priceParts(p);
    const sub: Record<string, string> = {
      free: '2 edited videos',
      pilot: 'once, 14 days',
      presence: 'month to month',
      growth: FEATURED_BADGE.toLowerCase(),
    };
    return {
      key: p.key,
      name: p.name,
      price: amount,
      unit: unit.replace('/month', '/mo'),
      sub: sub[p.key] ?? '',
      href: p.key === 'free' ? '#free-sample' : `#plan-${p.key}`,
    };
  });

  return (
    <>
      <Nav />

      <main id="main" className="ppg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />

        {/* Hero */}
        <section className="ppg-hero" aria-labelledby="ppg-title">
          <div className="ppg-wrap ppg-hero-in">
            <nav aria-label="Breadcrumb" className="ppg-crumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li aria-current="page">Pricing</li>
              </ol>
            </nav>
            <h1 id="ppg-title" className="ppg-h1">
              EchoPulse Media pricing. <span className="ppg-acc">Every plan, what it costs, what you get.</span>
            </h1>
            <p className="ppg-lede">
              We make your videos, posts, blogs, ads and website for you, every month. You work directly with
              Lakshya Soni, the founder. All prices are in US dollars.
            </p>
            <nav aria-label="Plans at a glance" className="ppg-glance">
              <ul>
                {glance.map((g) => (
                  <li key={g.key}>
                    <a href={g.href} className={`ppg-glance-item${g.key === FEATURED_PLAN ? ' is-featured' : ''}`}>
                      <span className="ppg-glance-name">{g.name}</span>
                      <span className="ppg-glance-price">
                        {g.price}
                        {g.unit && <span className="ppg-glance-unit">{g.unit}</span>}
                      </span>
                      <span className="ppg-glance-sub">{g.sub}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {/* Plan cards */}
        <section className="ppg-sec ppg-sec-plans" aria-labelledby="plans-heading">
          <div className="ppg-wrap">
            <header className="ppg-head">
              <h2 id="plans-heading" className="ppg-h2">
                Three plans. <span className="ppg-acc">Pick by how much you want handled.</span>
              </h2>
              <p className="ppg-sub">
                {PILOT.name} to see the work. {PRESENCE.name} to show up every week. {GROWTH.name} to have your
                content, website and search run for you. Monthly plans run month to month.
              </p>
            </header>

            <div className="ppg-cards">
              {pricedCards.map((plan, i) => (
                <PlanCard key={plan.key} plan={plan} index={i} />
              ))}
            </div>

            <p className="ppg-only">
              Growth takes blogs from 2 to 12 a month, and is the only plan with ad creative, long-form video and a full website rebuild.
            </p>

            {customPlan && (
              <div className="ppg-group">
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
              </div>
            )}

            <div className="ppg-offers" aria-labelledby="offers-heading">
              <div className="ppg-offers-head">
                <h3 id="offers-heading" className="ppg-offers-title">Video editing offers</h3>
                <p className="ppg-offers-sub">
                  Separate from the three plans, for YouTube channels and course creators. Each has its own page.
                </p>
              </div>
              <ul className="ppg-offers-list">
                {VIDEO_OFFERS.map((o) => (
                  <li key={o.plan.key} className="ppg-offer">
                    <h4 className="ppg-offer-name">{o.plan.name}</h4>
                    <p className="ppg-offer-price">
                      <span className="ppg-offer-amount">{o.plan.priceLabel}</span>
                      <span className="ppg-offer-per">{o.plan.per.startsWith('/') ? o.plan.per : `, ${o.plan.per}`}</span>
                    </p>
                    <p className="ppg-offer-for">{o.plan.tagline}</p>
                    <Link href={o.href} className="ppg-textlink ppg-tap" data-track-location="pricing_page_video_offer">
                      {o.link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Rise className="ppg-free" id="free-sample">
              <div className="ppg-free-copy">
                <h3 className="ppg-free-title">Not ready to pay? Start free.</h3>
                <p className="ppg-free-text">
                  Send footage you already have. Get 2 edited videos back in 48 hours. No card, no call.
                </p>
              </div>
              <Link href={FREE_EDITS_URL} data-track-location="pricing_page_free_card" className="ppg-btn-line">
                <span>{FREE_SAMPLE.cta}</span><Arrow />
              </Link>
            </Rise>

            <p className="ppg-audit">
              <Link href="/free-audit?from=pricing" data-track-location="pricing_page_free_audit">Not sure which plan? Start with a free audit</Link>
            </p>

            <p className="ppg-services">
              <span className="ppg-services-label">How each part works:</span>
              {SERVICE_LINKS.map((s) => (
                <Link key={s.href} href={s.href} className="ppg-chip">{s.text}</Link>
              ))}
            </p>
          </div>
        </section>

        {/* Proof */}
        {proofMetrics.length > 0 && (
          <section className="ppg-sec ppg-sec-proof" aria-labelledby="proof-heading">
            <div className="ppg-wrap">
              <Rise className="ppg-proof">
                <div className="ppg-proof-head">
                  <h2 id="proof-heading" className="ppg-proof-title">What full-coverage work did for MagicBNB</h2>
                  <p className="ppg-proof-intro">
                    Site, SEO and AI search content, social and ad creative, run together for one software company.
                  </p>
                  <Link href="/case-studies/magicbnb-seo-aeo" className="ppg-textlink ppg-tap">Read the MagicBNB case study</Link>
                </div>
                <ul className="ppg-proof-list">
                  {proofMetrics.map((m) => (
                    <li key={m.label}>
                      <span className="ppg-proof-val">{m.value}</span>
                      <span className="ppg-proof-label">{m.label}</span>
                      {m.note && <span className="ppg-proof-note">{m.note}</span>}
                    </li>
                  ))}
                </ul>
              </Rise>
            </div>
          </section>
        )}

        {/* Answer block */}
        <section className="ppg-sec ppg-sec-answer" aria-labelledby="cost-heading">
          <div className="ppg-wrap">
            <div className="ppg-answer">
              <div className="ppg-answer-head">
                <h2 id="cost-heading" className="ppg-h2">How much does EchoPulse Media cost?</h2>
                <p className="ppg-updated">
                  Prices last updated <time dateTime={PRICES_UPDATED_ISO}>{PRICES_UPDATED_LABEL}</time>.
                </p>
              </div>
              <div className="ppg-answer-body">
                <p className="ppg-answer-lead">{ANSWER.lead}</p>
                <ul className="ppg-answer-list">
                  {ANSWER.plans.map((a) => (
                    <li key={a.key}>
                      <p>{a.pre}<strong>{a.price}</strong>{a.post}</p>
                    </li>
                  ))}
                </ul>
                <p className="ppg-answer-close">{ANSWER.close}</p>
              </div>
            </div>

            <ul className="ppg-promises" aria-label="Every plan includes">
              {[PROMISES.turnaround, PROMISES.revisions, PROMISES.ownership, 'One price in US dollars, worldwide'].map((p) => (
                <li key={p}><Check />{p}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* What happens next */}
        <section className="ppg-sec" aria-labelledby="next-heading">
          <div className="ppg-wrap">
            <header className="ppg-head">
              <h2 id="next-heading" className="ppg-h2">What happens after you pick a plan</h2>
            </header>
            <ol className="ppg-next">
              {NEXT_STEPS.map((s, i) => (
                <Rise as="li" key={s.title} index={i} className="ppg-next-step">
                  <span className="ppg-next-num" aria-hidden="true">{i + 1}</span>
                  <h3 className="ppg-next-title">{s.title}</h3>
                  <p className="ppg-next-body">{s.body}</p>
                </Rise>
              ))}
            </ol>
          </div>
        </section>

        {/* Comparison */}
        <section className="ppg-sec" aria-labelledby="compare-heading">
          <div className="ppg-wrap">
            <header className="ppg-head">
              <h2 id="compare-heading" className="ppg-h2">Compare plans side by side</h2>
              <p className="ppg-sub">The same rows for every plan, from the free sample to Growth.</p>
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
                        <td
                          key={COMPARE_PLANS[i].key}
                          data-none={cell === 'None' ? '' : undefined}
                          data-featured={COMPARE_PLANS[i].key === FEATURED_PLAN ? '' : undefined}
                        >
                          {cell}
                        </td>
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

        {/* Market prices */}
        <section className="ppg-sec" aria-labelledby="market-heading">
          <div className="ppg-wrap ppg-split">
            <header className="ppg-split-head">
              <h2 id="market-heading" className="ppg-h2">What other studios charge</h2>
              <p className="ppg-sub">Our guides to market prices, so you can compare.</p>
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

        {/* Not included */}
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

        {/* Billing */}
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

        {/* Who each plan fits */}
        <section className="ppg-sec" aria-labelledby="fit-heading">
          <div className="ppg-wrap">
            <header className="ppg-head">
              <h2 id="fit-heading" className="ppg-h2">Which plan fits your business</h2>
            </header>
            <ul className="ppg-fit">
              {FIT.map((f, i) => {
                const icp = icps.find((x) => x.key === f.icpKey);
                if (!icp) return null;
                return (
                  <Rise as="li" key={f.icpKey} index={i % 3} className="ppg-fit-card">
                    <h3 className="ppg-fit-who">
                      <Link href={`/${icp.key}`} className="ppg-fit-link">
                        <span>{icp.name}</span><Arrow />
                      </Link>
                    </h3>
                    <p className="ppg-fit-plan">{f.plan}</p>
                    <p className="ppg-fit-why">{f.why}</p>
                  </Rise>
                );
              })}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="ppg-sec" aria-labelledby="faq-heading">
          <div className="ppg-wrap ppg-split">
            <header className="ppg-split-head">
              <h2 id="faq-heading" className="ppg-h2">Pricing questions, answered</h2>
            </header>
            <div className="ppg-faq">
              {FAQ.map((f, i) => (
                <details key={f.q} className="ppg-faq-item" open={i === 0}>
                  <summary className="ppg-faq-q">
                    <h3 className="ppg-faq-qt">{f.q}</h3>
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

        {/* Closing ask */}
        <section className="ppg-sec ppg-sec-last" aria-labelledby="cta-heading">
          <div className="ppg-wrap">
            <Rise className="ppg-cta">
              <h2 id="cta-heading" className="ppg-cta-title">
                Not sure which plan? <span className="ppg-acc">Ask Lakshya.</span>
              </h2>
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
