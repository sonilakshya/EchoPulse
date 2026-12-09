'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { trackCallClick, trackPilotClick } from '@/lib/analytics';
import GuidesSection from '@/components/GuidesSection';
import NicheLinks from '@/components/niche/NicheLinks';
import Reveal from '@/components/icp/Reveal';
import { FUNNEL_CSS, ARROW_PATH } from '@/components/icp/funnelStyles';
import type { Guide } from '@/lib/blogLinks';
import Link from '@/components/IntentLink';
import { type ServiceData, services as ALL_SERVICES } from '@/lib/serviceData';
import { useGeoPrice } from '@/lib/useGeoPrice';
import Nav from './Nav';
import Footer from './Footer';
import { BOOK_CALL_LABEL, BOOK_CALL_REASSURANCE, FREE_EDITS_LABEL, FREE_EDITS_URL } from '@/lib/links';
import { PILOT, PRESENCE, PROMISES } from '@/lib/pricing';
import { AUTOMATION_AUDIT, BUILD_BLUEPRINT } from '@/lib/serviceContent';
import { PAGES_UPDATED_LABEL, PAGES_UPDATED_ISO } from '@/lib/siteMeta';

/**
 * Zero-padded list index, 1-based.
 *
 * Four places built this as `0${i + 1}`, which is correct for the first nine
 * items and produces "010" and "011" for the tenth and eleventh. The FAQ on
 * apps-software has eleven entries, so the sequence shipped as 01 through 09,
 * 010, 011. padStart caps the padding at two characters instead of prefixing
 * a zero unconditionally.
 */
function ord(i: number): string {
  return String(i + 1).padStart(2, '0');
}

type ComparisonRow = { feature: string; us: string; them: string };

/**
 * Per-service comparison rows. Each service compares EchoPulse against the
 * relevant alternative for THAT service.
 *
 * EVERY SERVICE IN lib/serviceData.ts MUST HAVE AN ENTRY HERE.
 *
 * This used to end with `|| comparisonsByService['video-editing']`, and
 * apps-software was the one slug with no entry, so the software page spent
 * months telling buyers about shot grammar, colour grades, caption styling and
 * sound design. Nobody caught it because a silent fallback renders a perfectly
 * confident table of the wrong thing. The fallback is gone: a missing entry now
 * drops the section and shouts in the dev console instead of inventing content.
 */
const comparisonsByService: Record<string, ComparisonRow[]> = {
  // The right-hand column states no figures about other agencies: none of
  // them was sourced. Where a row compares, it says what to check instead.
  // Sourced provider prices live on the /compare pages (lib/compareData.ts).
  'video-editing': [
    { feature: 'Turnaround',          us: '48 hours on short-form edits',                   them: 'Varies; often quoted per project' },
    { feature: 'Format exports',      us: 'Exported for each platform you post to',         them: 'Varies; ask how many exports you get' },
    { feature: 'Revisions',           us: 'No cap on rounds, re-done until you would ship it', them: 'Varies; often a set number of rounds' },
    { feature: 'Who you talk to',     us: 'Lakshya, the founder, on your calls',            them: 'Varies; often an account manager' },
    { feature: 'Start',               us: '2 free edits, then a 14-day Pilot',              them: 'Varies; often the first month paid upfront' },
  ],
  'linkedin-ghostwriting': [
    { feature: 'Where posts start',   us: 'Your own words, from recorded calls',            them: 'Varies; often a written questionnaire' },
    { feature: 'Brief check',         us: 'Scored 8/10 against your brand brief before you see it', them: 'Varies; ask how drafts are checked' },
    { feature: 'Editing',             us: 'A person edits every post and removes AI tells', them: 'Varies; ask who edits the drafts' },
    { feature: 'Posting',             us: 'Scheduled and posted for you on Presence Engine', them: 'Varies; often drafts sent for you to post' },
    { feature: 'Weekly call',         us: 'With the founder, every week on Presence Engine', them: 'Varies; often a monthly check-in' },
    { feature: 'Revisions',           us: 'No cap on rounds',                               them: 'Varies; often a set number of rounds' },
    { feature: 'Start',               us: '14-day paid Pilot, see the work first',          them: 'Varies; often the first month paid upfront' },
  ],
  'seo-aeo': [
    { feature: 'Starting point',      us: 'Your pages, structured data and Google Business Profile', them: 'Varies; ask what changes on your site in month one' },
    { feature: 'Sources',             us: 'Working source link on every statistic',         them: 'Varies; ask to see the sources' },
    { feature: 'Editing',             us: 'A person edits every piece before you see it',   them: 'Varies; ask who edits the drafts' },
    { feature: 'Reporting',           us: 'Impressions, clicks and positions, checked every week on Presence Engine and Growth', them: 'Varies by agency' },
    { feature: 'Guarantees',          us: 'The work, not a position or a citation count',   them: 'Varies; a promised ranking is a reason to ask more questions' },
    { feature: 'Contract',            us: 'Month-to-month, 14 days notice',                 them: 'Varies by agency; check for a minimum term' },
  ],
  'blog-production': [
    { feature: 'Research',            us: 'AI-assisted research, a person checks every source', them: 'Varies; ask who checks the sources' },
    { feature: 'Sources',             us: 'Working source link on every statistic',         them: 'Varies; ask to see the sources' },
    { feature: 'Outline approval',    us: 'Required before drafting',                       them: 'Varies; ask whether you see outlines first' },
    { feature: 'Brief check',         us: 'Scored 8/10 against your brand brief before you see it', them: 'Varies; ask how drafts are checked' },
    { feature: 'With each post',      us: 'Title, meta description, slug and internal link suggestions', them: 'Varies; ask what comes with each post' },
    { feature: 'Review',              us: 'Weekly audit and weekly call on Growth',         them: 'Varies by agency' },
    { feature: 'Start',               us: '14-day paid Pilot with 1 sourced blog',          them: 'Varies; often the first month paid upfront' },
  ],
  'ad-creatives': [
    { feature: 'Output',              us: '6 a month on Growth when you run ads (4 static, 2 video)', them: 'Varies; often sold by hours a day or active requests' },
    { feature: 'Refresh',             us: 'New creative through the month, as ads tire',    them: 'Varies by provider' },
    { feature: 'Versions of winners', us: 'Made within your 6 creatives a month',           them: 'Varies; ask whether extra versions cost more' },
    { feature: 'Cost model',          us: 'Part of the Growth plan, month to month',        them: 'Varies; per piece, per hour or by ad spend' },
    { feature: 'Performance review',  us: 'Monthly, with what to test next',                them: 'Varies by provider' },
    { feature: 'Revisions',           us: 'Revised until you would run it',                 them: 'Varies; often a set number of rounds' },
  ],
  'websites-funnels': [
    { feature: 'Build time',          us: '3 to 4 weeks for a brand site, in writing',      them: 'Varies; often quoted per project' },
    { feature: 'Copywriting',         us: 'Copy written together with the design',          them: 'Varies; ask whether you supply the copy' },
    { feature: 'Platforms',           us: 'Next.js, Framer, Webflow, WordPress, GoHighLevel and more', them: 'Varies by agency' },
    { feature: 'Conversion tracking', us: 'GA4, Meta Pixel and events set up at launch',    them: 'Varies; ask what is tracked at launch' },
    { feature: 'Pre-launch testing',  us: 'Tested on real phones before launch',            them: 'Varies by agency' },
    { feature: 'After launch',        us: '14 days of free fixes after launch',             them: 'Varies; ask what is covered after launch' },
    { feature: 'Revisions',           us: 'No cap on rounds within the agreed scope',       them: 'Varies; often a set number of rounds' },
  ],
  'automations': [
    { feature: 'Setup time',          us: '10 to 14 business days for a typical stack',     them: 'Varies; often quoted per project' },
    { feature: 'Tools',               us: 'Make, ManyChat, GoHighLevel, Zapier or your CRM', them: 'Varies; ask whether you must switch tools' },
    { feature: 'Messages',            us: 'Written for your business and tested end to end', them: 'Varies; ask who writes the messages' },
    { feature: 'Lead qualification',  us: 'Scoring rules and filters built in',             them: 'Varies; ask whether it is included' },
    { feature: 'After launch',        us: '30 days monitored, 14 days of free fixes',       them: 'Varies; ask what is covered after launch' },
    { feature: 'Start',               us: `The ${AUTOMATION_AUDIT.name} at the Pilot price, first automation live within 14 days`, them: 'Varies by agency' },
  ],
  // The price cell is built from lib/pricing.ts.
  'personal-branding': [
    { feature: 'Who you talk to',     us: 'Lakshya Soni, the founder, every week on Presence Engine', them: 'Varies; often an account manager' },
    { feature: 'Scope',               us: 'Posts, short videos, website and search, together', them: 'Varies; some cover one channel only' },
    { feature: 'Price',               us: `Published: free sample, ${PILOT.priceLabel} Pilot, ${PRESENCE.priceLabel} a month`, them: 'Varies; some publish prices, others quote after a call' },
    { feature: 'Posting',             us: 'Scheduled and posted for you on Presence Engine', them: 'Varies; ask who posts' },
    { feature: 'Website',             us: 'Tune-up in month one, then ongoing upgrades',    them: 'Varies; ask whether the website is included' },
    { feature: 'Contract',            us: 'Month to month, 14 days notice',                 them: 'Varies by agency; check for a minimum term' },
    { feature: 'Start',               us: '2 free edits, then a 14-day Pilot',              them: 'Varies; often the first month paid upfront' },
  ],
  // Every row below is drawn from this page's own steps, FAQ and the Terms.
  'apps-software': [
    { feature: 'Scoping',             us: 'Fixed price and delivery date in writing before work starts', them: 'Varies; often hourly billing' },
    { feature: 'Build visibility',    us: 'Working screens you can click, every week',      them: 'Varies; ask what you will see each week' },
    { feature: 'Code ownership',      us: 'In your GitHub, yours once paid',                them: 'Varies; ask where the code lives' },
    { feature: 'Hosting',             us: 'Your account, paid by you directly',             them: 'Varies; some host it on their own account' },
    { feature: 'After launch',        us: '14 days of free fixes, then changes quoted in writing', them: 'Varies; ask what is covered after launch' },
    { feature: 'Handover',            us: 'Code, documentation, a walkthrough and team training', them: 'Varies; ask what the handover includes' },
  ],
};

type Promise = { stat: string; statLabel: string; headline: string; body: string };

/*
 * Promise cards. Every line here is backed by lib/pricing.ts or the Terms
 * (app/terms/page.tsx, "Revisions and our promises", "Fixed-price builds").
 * The 8/10 brief score is a Terms promise for content Deliverables only, so
 * it is not shown on the build pages.
 */
const promiseBrief: Promise = {
  stat: '8/10',
  statLabel: 'Min brief fidelity',
  headline: 'Fits your brief, or we rewrite.',
  body: 'For content, every piece is scored against your brand brief before we send it. Below 8 out of 10, we rewrite it at no charge before you see it.',
};

const promiseRevisions: Promise = {
  stat: '∞',
  statLabel: 'Revisions until right',
  headline: 'Revised until it meets the brief.',
  body: 'No cap on rounds and no per-hour invoicing. We keep revising each piece until it meets the agreed brief and you would publish it under your own name.',
};

const promiseCancel: Promise = {
  stat: '14d',
  statLabel: 'Cancel notice',
  headline: 'Month to month. No lock-in.',
  body: 'No 12-month minimums. We retain you on output, not contracts. If we are not delivering value you can see, you should walk.',
};

const promiseFixedPrice: Promise = {
  stat: 'Fixed',
  statLabel: 'Price in writing first',
  headline: 'You see the price before we start.',
  body: 'Every build is quoted in writing before work begins: the scope, a fixed price and a delivery date. The price only changes if you approve a change request.',
};

// Placeholders (__PILOT_PRICE__, __GROWTH_PRICE__) are patched per locale by
// localizePromises() at render time.
const pilotContent: Promise = {
  stat: '__PILOT_PRICE__',
  statLabel: 'Pilot to start',
  headline: 'See the work before a monthly plan.',
  // Scope mirrors PILOT.scope in lib/pricing.ts (6 edits, 2 posts, 1 blog,
  // onboarding session, audit and 30-day plan). Keep it in step with that file.
  body: 'Send footage and get 2 edited videos free within 48 hours. Then a two-week Pilot at __PILOT_PRICE__: an onboarding session, 6 short-form videos, 2 posts, 1 sourced SEO blog, a content audit and a 30-day plan.',
};

/** Blog page: the part of the Pilot this visitor came for is the blog. */
const pilotBlog: Promise = {
  stat: '__PILOT_PRICE__',
  statLabel: 'Pilot to start',
  headline: 'Read a sourced blog first.',
  body: 'A two-week Pilot at __PILOT_PRICE__ includes 1 long-form SEO blog (1,500 words, sourced), a content audit and a 30-day plan, alongside an onboarding session, 6 short-form edits and 2 posts. Nothing recurs unless you choose a monthly plan.',
};

/** SEO page: the audit and plan come first. */
const pilotSeo: Promise = {
  stat: '__PILOT_PRICE__',
  statLabel: 'Pilot to start',
  headline: 'Start with an audit and a plan.',
  body: 'A two-week Pilot at __PILOT_PRICE__ includes a content audit, a 30-day plan and 1 long-form SEO blog (1,500 words, sourced), alongside an onboarding session, 6 short-form edits and 2 posts. Nothing recurs unless you choose a monthly plan.',
};

/** Ad creatives: neither the free sample nor the Pilot includes ads. */
const growthAds: Promise = {
  stat: '6',
  statLabel: 'Ad creatives a month',
  headline: 'Included in Growth when you run ads.',
  body: 'Growth, at __GROWTH_PRICE__ a month, includes 6 ad creatives a month for businesses that run ads, 4 static and 2 video, made by the team that makes your content and website. The free sample and the Pilot do not include ads.',
};

/**
 * The build services start with their own one-off product at the Pilot price,
 * defined in the Terms. The scope words come from lib/serviceContent.ts, so
 * the card, the process, the price table and the FAQ say the same thing.
 */
const pilotAutomations: Promise = {
  stat: '__PILOT_PRICE__',
  statLabel: `${AUTOMATION_AUDIT.name} to start`,
  headline: 'Find the leaks before you commit.',
  body: `A one-off ${AUTOMATION_AUDIT.name} at __PILOT_PRICE__, the Pilot price. It ${AUTOMATION_AUDIT.scope}. You keep the plan whether or not you continue.`,
};

const pilotApps: Promise = {
  stat: '__PILOT_PRICE__',
  statLabel: `${BUILD_BLUEPRINT.name} to start`,
  headline: 'Scope it properly before anyone writes code.',
  body: `A one-off ${BUILD_BLUEPRINT.name} at __PILOT_PRICE__, the Pilot price. It includes ${BUILD_BLUEPRINT.scope}. You keep the written scope whether or not you continue, and if a custom build is not right for your stage, we will say so in it.`,
};

/** Patch the price placeholders so non-US visitors see the right currency. */
function localizePromises(list: Promise[], pilotPrice: string, growthPrice: string): Promise[] {
  const patch = (s: string) => s.replace(/__PILOT_PRICE__/g, pilotPrice).replace(/__GROWTH_PRICE__/g, growthPrice);
  return list.map((p) => ({ ...p, stat: patch(p.stat), body: patch(p.body) }));
}

// Website builds are one-off projects, not content retainers. Every card is
// backed by the Terms ("Fixed-price builds") or this page's own process.
const promisesWebsites: Promise[] = [
  {
    stat: 'Fixed',
    statLabel: 'Price in writing first',
    headline: 'You see the price before we start.',
    body: 'Every build is quoted in writing before any work begins: the scope, a fixed price and a delivery date. The price only changes if you approve a change request, and nothing extra is invoiced without your sign-off. On Presence Engine and Growth, website work is part of the monthly plan.',
  },
  {
    stat: 'Phones',
    statLabel: 'Tested before launch',
    headline: 'Checked where your buyers read it.',
    body: 'Every page is tested on real phones before launch, and conversion tracking is set up at launch, so you can see what visitors do from the first day.',
  },
  {
    stat: '∞',
    statLabel: 'Revisions until you are happy',
    headline: 'We refine until you sign off.',
    body: 'No cap on rounds within the agreed scope. We keep refining the copy, layout and flow until you sign off. New pages or features beyond the scope are quoted in writing first.',
  },
  {
    stat: '14d',
    statLabel: 'Free fixes after launch',
    headline: 'Fixes are free for 14 days.',
    body: 'For 14 days after launch we fix, free of charge, anything that does not work as the scope describes. After that, hire any developer to extend it, or keep us on Presence Engine or Growth. The code goes to your own GitHub at handover and is yours once paid.',
  },
];

function getPromisesForSlug(slug: string): Promise[] {
  if (slug === 'websites-funnels') return promisesWebsites;
  if (slug === 'automations') return [promiseFixedPrice, promiseRevisions, promiseCancel, pilotAutomations];
  if (slug === 'apps-software') return [promiseFixedPrice, promiseRevisions, promiseCancel, pilotApps];
  if (slug === 'ad-creatives') return [promiseBrief, promiseRevisions, promiseCancel, growthAds];
  if (slug === 'blog-production') return [promiseBrief, promiseRevisions, promiseCancel, pilotBlog];
  if (slug === 'seo-aeo') return [promiseBrief, promiseRevisions, promiseCancel, pilotSeo];
  return [promiseBrief, promiseRevisions, promiseCancel, pilotContent];
}

function Icon({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/**
 * Desktop-only floating pill once the hero has scrolled away. It carries the
 * page's own primary ask, so it never competes with the buttons in the page,
 * and hides when the final ask is on screen. Phones use MobileStickyCTA.
 */
function StickyBottomCTA({ accentColor, children }: { accentColor: string; children: React.ReactNode }) {
  const [show, setShow] = useState(false);
  const [finalCtaInView, setFinalCtaInView] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setShow(window.scrollY > 700);
        raf = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let observer: IntersectionObserver | null = null;
    let retry: ReturnType<typeof setTimeout> | undefined;
    const attach = () => {
      const el = document.getElementById('final-cta');
      if (!el) {
        retry = setTimeout(attach, 200);
        return;
      }
      observer = new IntersectionObserver(
        ([entry]) => setFinalCtaInView(entry.isIntersecting),
        { threshold: 0, rootMargin: '0px 0px -20% 0px' },
      );
      observer.observe(el);
    };
    attach();

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
      if (retry) clearTimeout(retry);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const visible = show && !finalCtaInView;

  return (
    // A CSS transition (same distance, duration and curve as the framer-motion
    // version it replaced), so service pages do not load framer-motion up front.
    <div
      className="svc-sticky-cta"
      style={{
        transform: `translateY(${visible ? 0 : 90}px)`,
        opacity: visible ? 1 : 0,
        transition: 'transform 0.45s cubic-bezier(0.16,1,0.3,1), opacity 0.45s cubic-bezier(0.16,1,0.3,1)',
        pointerEvents: visible ? 'auto' : 'none',
        ['--fn-accent' as string]: accentColor,
      }}
    >
      <span className="svc-sticky-text">Ready to start?</span>
      {children}
    </div>
  );
}

/**
 * Cross-links to three sibling services, so no service page is a dead end.
 *
 * The three services that follow this one in lib/serviceData.ts, wrapping
 * round. Taking the first three of the list meant a service added at the end
 * (personal-branding, Dec 2026) was never linked from any sibling.
 */
function RelatedServices({ currentSlug }: { currentSlug: string }) {
  const at = Math.max(0, ALL_SERVICES.findIndex((s) => s.slug === currentSlug));
  const list = [1, 2, 3]
    .map((k) => ALL_SERVICES[(at + k) % ALL_SERVICES.length])
    .filter((s, i, arr) => s && s.slug !== currentSlug && arr.findIndex((x) => x.slug === s.slug) === i);
  return (
    <div className="svc-related">
      <div className="fn-grid fn-grid-3">
        {list.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} data-cursor-hover className="fn-card svc-related-card">
            <span className="svc-related-dot" style={{ background: s.accentColor }} aria-hidden="true" />
            <h3 className="fn-h3">{s.name}</h3>
            <p>{s.tagline}</p>
            <span className="svc-related-more" style={{ color: s.accentColor }}>
              See this service <Icon d={ARROW_PATH} size={14} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * Server-rendered pieces of the page, built in app/services/[slug]/page.tsx
 * from lib/serviceContent.ts (with lib/serviceData.ts fallbacks) and passed in
 * as slots. Their text is in the first HTML response and none of it is
 * re-rendered here; this component only places them between the interactive
 * parts (booking buttons, sticky CTA, geo-priced promise cards).
 */
export type ServiceSlots = {
  /** Breadcrumb, H1, Quick Answer and lede. */
  heroCopy: ReactNode;
  /** Quick Answer and lede, rendered as a band directly under the hero. */
  quickAnswer?: ReactNode;
  /** The hero motion graphic (components/service-visuals/ServiceDiagram). */
  heroVisual?: ReactNode;
  /** Playable work samples, video editing only. */
  work?: ReactNode;
  fit?: ReactNode;
  /** How AI answer engines pick sources, SEO and AI search only. */
  aiEngines?: ReactNode;
  process?: ReactNode;
  pricing?: ReactNode;
  proof?: ReactNode;
  faq?: ReactNode;
};

export default function ServicePageClient({
  service,
  guides = [],
  slots,
  subRest = '',
}: {
  service: ServiceData;
  guides?: Guide[];
  slots: ServiceSlots;
  /** heroSub sentences the Quick Answer did not use, shown under "What you get". */
  subRest?: string;
}) {
  const accent = service.accentColor;
  // No fallback. A service with no rows of its own renders no comparison
  // section, which is a visible gap someone will fix, rather than a confident
  // table about a different service.
  const comparisonRows = comparisonsByService[service.slug];
  if (process.env.NODE_ENV !== 'production' && !comparisonRows) {
    console.error(
      `[ServicePageClient] No comparison rows for service "${service.slug}". ` +
        'Add an entry to comparisonsByService in this file. The section is being skipped.',
    );
  }

  // Patches the __PILOT_PRICE__ placeholder from useGeoPrice so the promise
  // card never drifts from the pricing section.
  const { currency: localCurrency, prices: localPrices } = useGeoPrice();
  const localizedPromises = localizePromises(
    getPromisesForSlug(service.slug),
    `${localCurrency}${localPrices.pilot}`,
    `${localCurrency}${localPrices.growth}`,
  );

  // Every booking button opens the same booking modal (BookCallModal).
  const bookCall = (where: string) => {
    trackCallClick(`service_${service.slug}${where ? `_${where}` : ''}`);
    (window as unknown as { openBookCallModal?: () => void }).openBookCallModal?.();
  };

  // The free sample is two edited videos, so it is the primary ask only on the
  // video editing page, where that is what the visitor came for. Neither the
  // sample nor the Pilot includes ads, so ad creatives leads with the call like
  // every other page. Whichever it is, it is the same ask at the hero,
  // mid-page and end.
  const offersFreeEdits = service.slug === 'video-editing';
  // One-off builds are fixed price in writing, not month to month.
  const isBuild = service.slug === 'apps-software' || service.slug === 'websites-funnels' || service.slug === 'automations';

  const primary = (where: string, className = 'fn-btn') =>
    offersFreeEdits ? (
      <Link
        href={FREE_EDITS_URL}
        data-cursor-hover
        className={className}
        onClick={() => trackPilotClick(`service_${service.slug}_${where}_free_edits`)}
      >
        {FREE_EDITS_LABEL}
        <Icon d={ARROW_PATH} size={15} />
      </Link>
    ) : (
      <button type="button" data-cursor-hover className={className} onClick={() => bookCall(where)}>
        {BOOK_CALL_LABEL}
        <Icon d={ARROW_PATH} size={15} />
      </button>
    );

  const altAsk = (where: string) =>
    offersFreeEdits ? (
      <p className="fn-alt-ask">
        Prefer to talk first?{' '}
        <button type="button" data-cursor-hover onClick={() => bookCall(where)}>
          {BOOK_CALL_LABEL}
        </button>
      </p>
    ) : (
      <p className="fn-alt-ask">{BOOK_CALL_REASSURANCE}</p>
    );

  return (
    <div className="fn svc" style={{ ['--fn-accent' as string]: accent }}>
      <Nav />
      <StickyBottomCTA accentColor={accent}>{primary('sticky', 'fn-btn svc-sticky-btn')}</StickyBottomCTA>

      {/* ── HERO (ink) ── */}
      <section data-dark-bg="true" className="svc-hero fn-ink">
        <div aria-hidden="true" className="svc-wash" style={{ background: `radial-gradient(ellipse 60% 55% at 78% 30%, ${accent}14 0%, ${accent}00 70%)` }} />
        <div className="fn-container svc-hero-grid">
          <div className="svc-hero-copy">
            {slots.heroCopy}
            <div className="fn-actions">
              <button type="button" data-cursor-hover className="fn-btn" onClick={() => bookCall('hero')}>
                {BOOK_CALL_LABEL}
                <Icon d={ARROW_PATH} size={15} />
              </button>
            </div>
          </div>
          {slots.heroVisual ? <div className="svc-hero-visual">{slots.heroVisual}</div> : null}
        </div>
      </section>
      {slots.quickAnswer}

      {/* ── WORK (ink), straight under the hero, where there is work to show ── */}
      {slots.work ? (
        <section data-dark-bg="true" className="svc-work fn-ink" aria-labelledby="svc-work-h">
          <div className="fn-container svc-work-head">
            <h2 id="svc-work-h" className="svc-work-h">Edits we have cut</h2>
            <Link href="/work" className="fn-textlink">See all work</Link>
          </div>
          {slots.work}
        </section>
      ) : null}

      {/* ── WHO THIS IS FOR (paper) ── */}
      {slots.fit}

      {/* ── DELIVERABLES (cream) ── */}
      <section id="deliverables" className="fn-section fn-cream">
        <div className="fn-container fn-split">
          <Reveal className="fn-split-sticky">
            <h2 className="fn-h2">What the work <span style={{ color: accent }}>includes.</span></h2>
            {subRest ? <p className="fn-body svc-sub-rest">{subRest}</p> : null}
          </Reveal>
          <ol className="fn-rows fn-rows-2">
            {service.deliverables.map((d, i) => (
              <Reveal as="li" key={d.title} delay={Math.min(i * 0.04, 0.2)}>
                <span className="fn-num" style={{ color: accent }}>{ord(i)}</span>
                <div>
                  <h3 className="fn-h3">{d.title}</h3>
                  <p>{d.desc}</p>
                  {d.href ? (
                    <Link href={d.href} className="fn-textlink" data-track-location={`service_${service.slug.replace(/-/g, '_')}_deliverable`} style={{ fontWeight: 700, textDecorationColor: accent }}>
                      {d.linkLabel ?? 'See the details'}
                    </Link>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── AI SEARCH ENGINES (paper), SEO and AI search only ── */}
      {slots.aiEngines}

      {/* ── PROCESS (ink), PRICE (cream), PROOF (cream) ── */}
      {slots.process}
      {slots.pricing}
      {slots.proof}

      {/* ── COMPARISON (paper), only where this service has its own rows ── */}
      {comparisonRows && (
        <section className="fn-section fn-paper">
          <div className="fn-container">
            <Reveal className="fn-head">
              <h2 className="fn-h2">The difference, line by <span style={{ color: accent }}>line.</span></h2>
              <p className="fn-lead">Terms vary from one agency to the next, so the right-hand column says what to check rather than what every agency does.</p>
            </Reveal>
            <Reveal>
              <div className="fn-cmp" role="table" aria-label="EchoPulse compared with a generic agency">
                <div className="fn-cmp-row fn-cmp-head" role="row">
                  <div role="columnheader">Feature</div>
                  <div role="columnheader" style={{ color: accent }}>EchoPulse</div>
                  <div role="columnheader">Generic agency</div>
                </div>
                {comparisonRows.map((row) => (
                  <div key={row.feature} className="fn-cmp-row" role="row">
                    <div className="fn-cmp-feature" role="rowheader">{row.feature}</div>
                    <div role="cell">
                      <span className="fn-cmp-mark" style={{ color: accent }} aria-hidden="true">✓</span>
                      <span><span className="svc-sr">EchoPulse: </span>{row.us}</span>
                    </div>
                    <div className="fn-cmp-them" role="cell">
                      <span className="fn-cmp-mark" style={{ color: '#6E6B63' }} aria-hidden="true">?</span>
                      <span><span className="svc-sr">Generic agency: </span>{row.them}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── PROMISE (cream), closed by the mid-page ask ── */}
      <section className="fn-section fn-cream">
        <div className="fn-container">
          <Reveal className="fn-head">
            <h2 className="fn-h2">What we <span style={{ color: accent }}>commit to.</span></h2>
            <p className="fn-lead">Rework to bring a piece to the agreed brief is never invoiced. These commitments come with the work.</p>
          </Reveal>
          <div className="fn-grid fn-grid-4">
            {localizedPromises.map((p, i) => (
              <Reveal key={p.stat} delay={Math.min(i * 0.06, 0.24)}>
                <div className="fn-card svc-promise">
                  <span className="svc-promise-stat" style={{ color: accent }}>{p.stat}</span>
                  <span className="svc-promise-label">{p.statLabel}</span>
                  <h3 className="fn-h3">{p.headline}</h3>
                  <p>{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="svc-mid-ask">
              <p className="svc-mid-text">
                {offersFreeEdits ? (
                  <><strong>Judge the work first.</strong> Send footage you already have and get 2 edited videos back within 48 hours, free. No call needed.</>
                ) : (
                  <><strong>Free 15-minute call.</strong> Lakshya looks at your site and your last few posts and tells you the first three things to fix, whether or not you hire us.</>
                )}
              </p>
              {primary('mid')}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── GUIDES ── */}
      <GuidesSection
        heading={`Guides on ${service.name}`}
        guides={guides}
      />

      {/* ── FAQ (cream): server-rendered details/summary, every answer in the
           HTML, the same list the FAQPage schema is built from ── */}
      {slots.faq}

      {/* ── FOR YOUR NICHE ── */}
      <NicheLinks mode="service" value={service.slug} />

      {/* ── FINAL ASK (ink) ── */}
      <section id="final-cta" data-dark-bg="true" className="fn-section fn-ink svc-final">
        <div aria-hidden="true" className="svc-wash" style={{ background: `radial-gradient(ellipse 55% 60% at 50% 35%, ${accent}12 0%, ${accent}00 70%)` }} />
        <div className="fn-container">
          <Reveal className="fn-final">
            {offersFreeEdits ? (
              <h2 className="fn-h2">Judge the edits on <span style={{ color: accent }}>your own footage.</span></h2>
            ) : (
              <h2 className="fn-h2">Talk to <span style={{ color: accent }}>Lakshya first.</span></h2>
            )}
            <p className="fn-lead">
              {offersFreeEdits
                ? 'Send footage you already have and get 2 edited videos back within 48 hours, free. No call needed.'
                : '15 minutes with Lakshya, the founder. You get the first three things to fix on your site and your posts, whether or not you hire us.'}
            </p>
            <div className="fn-actions">{primary('final')}</div>
            {offersFreeEdits ? altAsk('final') : (
              <p className="fn-alt-ask">
                {isBuild ? 'Fixed price in writing before you pay.' : PROMISES.noContract} <Link href="/services">Or see all services</Link>.
              </p>
            )}
          </Reveal>
          <RelatedServices currentSlug={service.slug} />
          <p className="fn-byline">
            Written and reviewed by <Link href="/about/lakshya-soni">Lakshya Soni</Link>, founder. Last updated{' '}
            <time dateTime={PAGES_UPDATED_ISO}>{PAGES_UPDATED_LABEL}</time>.
          </p>
        </div>
      </section>

      {/* Service pages ended at the final band with no footer, the only
          funnel template without the site's links, contact and legal row. */}
      <Footer />

      <style>{FUNNEL_CSS}</style>
      <style>{`
        .svc-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
        .svc-wash { position: absolute; inset: 0; pointer-events: none; }

        /* Hero */
        .svc-hero { position: relative; overflow: hidden; padding: 128px 0 72px; min-height: min(88svh, 760px); display: flex; align-items: center; }
        .svc-hero > .fn-container { width: 100%; }
        .svc-hero .sp-h1 { margin: 0 0 40px; }
        .svc-hero .fn-alt-ask { margin-top: 20px; }
        .svc-hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 64px; align-items: center; }
        .svc-h1 { max-width: 15ch; }
        .svc-lede + .fn-actions { margin-top: 32px; }
        /* Hero enters once on load (headline, lede, button), never on scroll */
        @media (prefers-reduced-motion: no-preference) {
          .svc-hero-copy > * { animation: svc-enter .7s cubic-bezier(.16,1,.3,1) both; }
          .svc-hero-copy > *:nth-child(2) { animation-delay: 90ms; }
          .svc-hero-copy > *:nth-child(3) { animation-delay: 180ms; }
          .svc-hero-copy > *:nth-child(4) { animation-delay: 260ms; }
          @keyframes svc-enter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        }
        .svc-lede { margin: 22px 0 0; max-width: 46ch; font-size: 18px; line-height: 1.6; color: rgba(242,238,231,0.74); text-wrap: pretty; }
        @media (max-width: 768px) { .svc-lede { font-size: 16.5px; margin-top: 16px; } }
        .svc-hero-copy .sp-qa:last-child, .svc-hero-copy .sp-qa:has(+ .fn-actions) { margin-bottom: 40px; }
        .svc-hero-visual { width: 100%; max-width: 480px; justify-self: end; }

        /* Work and proof strips continue the hero's dark field */
        .svc-work { padding: 0 0 96px; }
        .svc-work-head { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding-top: 48px; border-top: 1px solid rgba(242,238,231,0.14); margin-bottom: 24px; }
        .svc-work-head::before { content: none; }
        .svc-work-h { margin: 0; font-size: 20px !important; line-height: 1.3 !important; font-weight: 800; letter-spacing: -0.015em !important; }

        .svc-sub-rest { margin: 24px 0 0; font-size: 16px; color: #6E6B63; max-width: 40ch; }

        .svc-promise-stat { display: block; font-size: 40px; font-weight: 900; letter-spacing: -0.04em; line-height: 1; }
        .svc-promise-label { display: block; font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: #6E6B63; margin: 12px 0 24px; padding-bottom: 24px; border-bottom: 1px solid rgba(12,12,11,0.12); }
        .svc-promise p { font-size: 15px; }

        .svc-mid-ask { margin-top: 40px; padding: 32px 40px; border-radius: 16px; background: #0C0C0B; color: #F2EEE7; display: flex; align-items: center; justify-content: space-between; gap: 24px 40px; flex-wrap: wrap; }
        .svc-mid-text { margin: 0; font-size: 17px; line-height: 1.55; color: rgba(242,238,231,0.72); max-width: 56ch; }
        .svc-mid-text strong { color: #F2EEE7; display: block; font-size: 20px; margin-bottom: 4px; letter-spacing: -0.01em; }

        .svc .fn .guides-section, .svc .guides-section { background: #F8F5EF !important; }

        .svc-final { overflow: hidden; }
        .svc-final .fn-container { position: relative; z-index: 1; }
        .svc-related { margin-top: 96px; padding-top: 48px; border-top: 1px solid rgba(242,238,231,0.14); }
        .svc-related-card p { flex: 1; margin-bottom: 24px; }
        .svc-related-card .fn-h3 { color: #F2EEE7; }
        .svc-related-dot { width: 10px; height: 10px; border-radius: 50%; margin-bottom: 16px; }
        .svc-related-more { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; }

        .svc-sticky-cta { position: fixed; bottom: 24px; right: 24px; left: auto; margin: 0; width: max-content; max-width: calc(100vw - 32px); z-index: 480; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 8px 8px 8px 24px; background: #0C0C0B; border: 1px solid rgba(255,255,255,0.12); border-radius: 999px; box-shadow: 0 16px 48px rgba(12,12,11,0.4); }
        .svc-sticky-text { font-size: 14px; font-weight: 600; color: #F2EEE7; white-space: nowrap; }
        .svc-sticky-btn { min-height: 44px !important; padding: 0 20px !important; font-size: 14px !important; box-shadow: none !important; }

        @media (hover: hover) and (pointer: fine) {
          .svc-faq-toggle { cursor: none; }
        }
        @media (max-width: 1024px) {
          .svc-hero { padding: 136px 0 72px; }
          .svc-hero-grid { grid-template-columns: minmax(0, 1fr); gap: 48px; }
          .svc-hero-visual { justify-self: start; }
        }
        @media (max-width: 768px) {
          .svc-hero { padding: 120px 0 48px !important; min-height: 0; display: block; }
          .svc-h1 { font-size: 34px; }
          /* Phones: left aligned, one reading edge, clear steps between H1, lede and button */
          .svc-hero-copy { text-align: left; }
          .svc-hero .sp-h1 { margin: 0 !important; max-width: 12em; line-height: 1.04 !important; letter-spacing: -0.035em; text-wrap: balance; }
          .svc-hero .svc-lede { margin-top: 18px; font-size: 16.5px; line-height: 1.6; max-width: 34ch; color: rgba(242,238,231,0.7); }
          .svc-hero .fn-actions { justify-content: flex-start; margin-top: 32px !important; }
          .svc-hero .fn-actions .fn-btn { width: 100%; min-height: 56px; padding: 0 24px; justify-content: center; margin: 0; }
          .svc-hero .fn-alt-ask { margin-top: 18px; }
          .svc-hero-copy .sp-qa:last-child, .svc-hero-copy .sp-qa:has(+ .fn-actions) { margin-bottom: 32px; }
          /* The diagram is real text at readable sizes (13px and up), so it
             stays on phones, under the ask. The old product mocks were
             hidden here because their labels dropped to 7 to 9px. */
          .svc-hero-visual { display: none; }
          /* The video reel is the proof, so it stays on phones, under the ask. */
          .svc-hero-visual:has(.vh) { display: block; max-width: none; margin-top: 40px; }
          .svc-hero-ticks { display: none !important; }
          .svc-work { padding: 0 0 72px !important; }
          .svc-work-head { padding-top: 40px; }
          .svc-mid-ask { padding: 24px; }
          .svc-mid-ask .fn-btn { width: 100%; }
          .svc-related { margin-top: 64px; padding-top: 40px; }
          /* Phones get MobileStickyCTA instead of the floating pill. */
          .svc-sticky-cta { display: none !important; }
        }
        @media (max-width: 374px) {
          .svc-h1 { font-size: 30px; }
        }
      `}</style>
    </div>
  );
}
