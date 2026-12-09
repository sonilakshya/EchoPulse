import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ICPBookButton from '@/components/icp/ICPBookButton';

import { FREE_SAMPLE, PILOT, PRESENCE, GROWTH } from '@/lib/pricing';
import { BOOK_CALL_LABEL, BOOK_CALL_REASSURANCE } from '@/lib/links';
import { ogImages } from '@/lib/ogImages';
import { serviceContent } from '@/lib/serviceContent';
import { faqNode, ldJson } from '@/components/service/schema';
import { FUNNEL_CSS } from '@/components/icp/funnelStyles';
import { SERVICE_SECTIONS_CSS } from '@/components/service/styles';
import { ProcessTimeline, ProofBlock } from '@/components/service/sections';
import { proofCards } from '@/components/service/proof';
import type { ServiceView } from '@/components/service/resolve';
import { resolvedGroups } from '@/components/services-index/data';
import ServiceGroups from '@/components/services-index/ServiceGroups';
import HeroEngine from '@/components/services-index/HeroEngine';
import { SERVICES_INDEX_CSS } from '@/components/services-index/styles';

/**
 * /services overview.
 *
 * Order (Dec 2026 declutter): hero with one button, the quotable "What does
 * EchoPulse Media do?" answer band, the nine services as cards in three
 * groups (components/services-index), proof, the process, plans with the
 * compare table, FAQ, and the final call to action. Every price and plan
 * line is built from lib/pricing.ts.
 */

const SITE_URL = 'https://echopulse.media';
const ORG_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/about/lakshya-soni#person`;
/** Title, description and H1 live in the hub entry (serviceContent.hub). */
const HUB = serviceContent.hub;
const H1 = HUB.h1;
const PAGE_TITLE = HUB.title;
const DESCRIPTION = HUB.metaDescription;
/** The H1 split for display: the second clause in the accent colour. */
const H1_LEAD = 'Done-for-you content marketing';
const H1_REST = H1.startsWith(H1_LEAD) ? H1.slice(H1_LEAD.length).trim() : '';
const HUB_FAQ = HUB.faq;

/** The hub entry in the shape the shared service sections render. */
const HUB_VIEW: ServiceView = {
  slug: '',
  name: 'Services',
  h1: H1,
  quickAnswer: HUB.quickAnswer.join(' '),
  lede: HUB.lede,
  subRest: '',
  whoFor: HUB.whoFor,
  notFor: HUB.notFor,
  process: HUB.process,
  processHasDays: HUB.process.some((p) => p.days),
  methodTimeline: '',
  priceTable: HUB.priceTable,
  priceNote: HUB.priceNote,
  proof: HUB.proof,
  faq: HUB_FAQ,
  guides: HUB.guides ?? [],
};

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: { title: PAGE_TITLE, description: DESCRIPTION, url: `${SITE_URL}/services`, siteName: 'EchoPulse Media', type: 'website', images: ogImages() },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: DESCRIPTION, images: ogImages() },
};

const P = PRESENCE.priceLabel;
const G = GROWTH.priceLabel;
const PI = PILOT.priceLabel;

const PLANS = [
  { name: FREE_SAMPLE.name, price: FREE_SAMPLE.priceLabel },
  { name: PILOT.name, price: `${PI}, 14 days` },
  { name: PRESENCE.name, price: `${P} a month` },
  { name: GROWTH.name, price: `${G} a month` },
];

/**
 * Highest count in the first scope line that matches, e.g. "8 to 9 short-form
 * videos" -> 9. Used to add up the Presence Engine value line from
 * lib/pricing.ts instead of retyping a total that could drift.
 */
function scopeCount(scope: string[], match: RegExp): number {
  const line = scope.find((l) => match.test(l));
  if (!line) return 0;
  const head = line.split(match)[0];
  const nums = (head.match(/\d+/g) ?? []).map(Number);
  return nums.length ? Math.max(...nums) : 0;
}
const PRESENCE_PIECES =
  scopeCount(PRESENCE.scope, /short-form videos/) +
  scopeCount(PRESENCE.scope, /photo or carousel posts/) +
  scopeCount(PRESENCE.scope, /SEO blogs/) +
  scopeCount(PRESENCE.scope, /extra clips/);

/**
 * Plan cards, outcome first. Every count is from lib/pricing.ts. Growth shows
 * no piece total or per-piece price (owner decision, 4 December 2026); its
 * value line leads with the blogs and search, and ads are "included when you
 * run ads", never counted.
 */
const PLAN_CARDS: {
  key: string; name: string; price: string; per: string; badge?: string; featured?: boolean;
  outcome: string; value: string; gets: string[];
}[] = [
  {
    key: 'pilot', name: PILOT.name, price: PILOT.priceLabel, per: 'one-off, 14 days',
    outcome: PILOT.tagline,
    value: '9 finished pieces, a content audit and a 30-day plan',
    gets: ['60-minute strategy session and brand brief', '6 short videos, 2 posts, 1 sourced blog', 'Content audit and 30-day plan'],
  },
  {
    key: 'presence', name: PRESENCE.name, price: PRESENCE.priceLabel, per: 'a month',
    outcome: PRESENCE.tagline,
    value: `Up to ${PRESENCE_PIECES} finished pieces a month, plus your website and Google profile`,
    gets: ['8 to 9 short videos and up to 5 extra clips', '8 photo or carousel posts', '2 SEO blogs a month', 'We schedule and post every approved piece', 'Website tune-up, then upgrades', 'Google Business Profile and structured data', '20 to 30 minute call every week'],
  },
  {
    key: 'growth', name: GROWTH.name, price: GROWTH.priceLabel, per: 'a month', badge: 'Everything handled', featured: true,
    outcome: GROWTH.tagline,
    value: '12 SEO blogs a month, plus your content, website and AI search handled. Ad creatives included when you run ads.',
    gets: ['12 SEO blogs a month, written to rank on Google and get quoted by AI', 'Month-one audit of your site, socials and what AI tools like ChatGPT and Claude say about you', '10 short videos, 10 clips and 2 long-form edits', '20 social posts across your platforms', 'Website rebuilt in month one, tuned every month', 'A call every week', 'Weekly audit: your numbers and plan checked and adjusted', 'Ad creatives included when you run ads: 6 a month (4 static, 2 video)', '20% off any custom app or software build'],
  },
];

const MATRIX: { what: string; cells: [string, string, string, string] }[] = [
  { what: 'Short-form video edits', cells: ['2', '6', '8 to 9 a month', '10 a month, plus 10 clips'] },
  { what: 'Long-form edits (YouTube or podcast)', cells: ['', '', '', '2 a month'] },
  { what: 'Extra clips from footage you have', cells: ['', '', 'Up to 5 a month', ''] },
  { what: 'Photo, carousel or social posts', cells: ['', '2', '8 a month', '20 a month'] },
  { what: 'Long-form SEO blogs', cells: ['', '1', '2 a month', '12 a month'] },
  { what: 'Ad creatives', cells: ['', '', '', 'Included when you run ads, 6 a month'] },
  { what: 'Digital presence and AI search audit', cells: ['', 'Content audit', '', 'Full audit in month one, then a weekly audit'] },
  { what: 'Website', cells: ['', '', 'Tune-up, then upgrades', 'Rebuilt in month one'] },
  { what: 'Google Business Profile and structured data', cells: ['', '', 'Yes', 'Audited in month one, fixes ranked and tracked'] },
  { what: 'Strategy call', cells: ['', '60 min onboarding', 'Every week, 20 to 30 min', 'Every week'] },
];

/** Who it is for, as one line of links near the end (paths from lib/icpData.ts keys). */
const AUDIENCES = [
  { href: '/founders', label: 'founders' },
  { href: '/business-owners', label: 'business owners' },
  { href: '/coaches', label: 'coaches' },
  { href: '/real-estate', label: 'real estate agents' },
  { href: '/dtc', label: 'DTC brands' },
];

export default function ServicesPage() {
  const groups = resolvedGroups();
  const ordered = groups.flatMap((g) => g.items);
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/services#page`,
        name: H1,
        description: DESCRIPTION,
        url: `${SITE_URL}/services`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': ORG_ID },
        mentions: { '@id': PERSON_ID },
        breadcrumb: { '@id': `${SITE_URL}/services#breadcrumb` },
        mainEntity: { '@id': `${SITE_URL}/services#list` },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/services#list`,
        name: 'EchoPulse Media services',
        numberOfItems: ordered.length,
        itemListElement: ordered.map(({ service: s, copy: c }, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Service',
            // Same @id as the Service node on the service's own page
            // (components/service/schema.ts), so the two join up.
            '@id': `${SITE_URL}/services/${s.slug}#service`,
            name: s.name,
            url: `${SITE_URL}/services/${s.slug}`,
            description: c.outcome,
            provider: { '@id': ORG_ID },
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/services#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
        ],
      },
      ...(HUB_FAQ.length ? [faqNode(HUB_FAQ, `${SITE_URL}/services#faq`)] : []),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(graph) }} />
      <style>{FUNNEL_CSS}</style>
      <style>{SERVICE_SECTIONS_CSS}</style>
      <style>{CSS}</style>
      <style>{SERVICES_INDEX_CSS}</style>
      <Nav />
      <main id="main" className="fn sh" style={{ ['--fn-accent' as string]: '#E8541A' }}>
        {/* Hero: what we do and for whom, and one ask. The panel is a plain price anchor. */}
        <section className="sx-hero">
          <div className="fn-container sx-hero-grid">
            <div>
              <h1 className="fn-h1 sx-h1">
                {H1_REST ? <>{H1_LEAD} <span className="sp-acc">{H1_REST}</span></> : H1}
              </h1>
              <p className="sx-lede">
                For founders, business owners, coaches and real estate agents. We make your videos, posts and blogs, run your website, and get you found on Google and in AI answers. You work directly with Lakshya.
              </p>
              <div className="sx-asks">
                <ICPBookButton label={BOOK_CALL_LABEL} location="services_hero_book" accent="#E8541A" className="fn-btn" />
              </div>
            </div>
            <HeroEngine />
          </div>
        </section>

        {/* A self-contained answer an AI tool can quote. */}
        <section className="sx-answer" aria-labelledby="sx-answer-h">
          <div className="fn-container">
            <div className="sx-answer-grid">
              <h2 id="sx-answer-h" className="sx-answer-h">What does EchoPulse Media do?</h2>
              <p className="sx-answer-p">
                <Link href="/">EchoPulse Media</Link> is a done-for-you content marketing and growth partner for founders, business owners, business coaches and real estate agents. <Link href="/about/lakshya-soni">Lakshya Soni</Link> founded it in 2025 and runs it from Bhopal, India, working remotely with clients in the US, UK, Canada, Australia and Western Europe. It makes your content (<Link href="/services/video-editing">short-form and YouTube video editing</Link>, <Link href="/services/linkedin-ghostwriting">LinkedIn ghostwriting</Link>, <Link href="/services/blog-production">SEO blog writing</Link>, <Link href="/services/ad-creatives">ad creatives</Link> and <Link href="/services/personal-branding">personal branding</Link>), builds <Link href="/services/websites-funnels">websites and funnels</Link>, <Link href="/services/automations">automations</Link> and <Link href="/services/apps-software">custom software</Link>, and gets you found on Google and in AI answers through <Link href="/services/seo-aeo">SEO and AI search optimization</Link>. You work directly with Lakshya. In the published <Link href="/case-studies/magicbnb-seo-aeo">MagicBNB case study</Link>, average daily Google impressions went from 5.8 in April 2026 to 4,803 in early November 2026 (one client, not a typical result). Start with 2 free edited videos, a <Link href="/free-audit">free digital presence audit</Link> or the {PI} 14-day Pilot; monthly plans are {P} or {G} a month, month to month.
              </p>
            </div>
          </div>
        </section>

        {/* The services, grouped. Each card is one link to its service page. */}
        <div className="sx-services">
          <div className="fn-container">
            <ServiceGroups groups={groups} />
          </div>
        </div>

        {HUB_VIEW.proof.length ? <ProofBlock cards={proofCards(HUB_VIEW.proof)} /> : null}

        <ProcessTimeline
          view={HUB_VIEW}
          heading="What happens after you book"
          intro="You see the work at every step, and nothing goes out without your sign-off."
        />

        <section id="plans" className="sh-sec sh-plans-sec" aria-labelledby="sh-matrix-h">
          <div className="fn-container">
            <div className="sh-head">
              <h2 id="sh-matrix-h" className="fn-h2 sh-h2">Content marketing plans, <span className="sp-acc">and prices.</span></h2>
              <p className="sh-sub">The monthly plans run month to month. Every plan starts with a free 15-minute call.</p>
            </div>
            <div className="sh-plans">
              {PLAN_CARDS.map((p) => (
                <article key={p.key} className={`sh-plan${p.featured ? ' sh-plan-feat' : ''}`} aria-labelledby={`sh-plan-${p.key}`}>
                  {p.badge ? <span className="sh-plan-badge">{p.badge}</span> : null}
                  <h3 id={`sh-plan-${p.key}`} className="sh-plan-name">{p.name}</h3>
                  <p className="sh-plan-price"><strong>{p.price}</strong> <span>{p.per}</span></p>
                  <p className="sh-plan-outcome">{p.outcome}</p>
                  <p className="sh-plan-value">{p.value}</p>
                  <p className="sh-plan-label">What you get</p>
                  <ul className="sh-plan-gets">
                    {p.gets.map((g) => <li key={g}>{g}</li>)}
                  </ul>
                  <div className="sh-plan-cta">
                    <ICPBookButton label={BOOK_CALL_LABEL} location={`services_plan_${p.key}`} accent="#E8541A" className={p.featured ? 'fn-btn' : 'fn-btn sh-btn-ghost'} />
                  </div>
                </article>
              ))}
            </div>
            <details className="sh-compare">
              <summary>Compare every line, plan by plan</summary>
            <div className="sh-table-wrap" role="region" aria-labelledby="sh-matrix-h" tabIndex={0}>
              <table className="sh-table">
                <thead>
                  <tr>
                    <th scope="col"><span className="sh-sr">Service</span></th>
                    {PLANS.map((p) => (
                      <th scope="col" key={p.name}>{p.name}<span>{p.price}</span></th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MATRIX.map((r) => (
                    <tr key={r.what}>
                      <th scope="row">{r.what}</th>
                      {r.cells.map((c, i) => (
                        <td key={i} data-label={PLANS[i].name} className={c ? undefined : 'sh-empty'}>
                          {c || <span className="sh-dash" aria-label="Not included">·</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </details>
            <p className="sh-small">
              Same numbers as the <Link href="/pricing">pricing page</Link>.
            </p>
          </div>
        </section>

        {HUB_FAQ.length ? (
          <section className="sh-sec" aria-labelledby="sh-faq-h">
            <div className="fn-container">
              <h2 id="sh-faq-h" className="fn-h2 sh-h2">Questions, <span className="sp-acc">answered.</span></h2>
              <div className="fn-faq sh-faq">
                {HUB_FAQ.map((f) => (
                  <details key={f.q}>
                    <summary><h3 className="sh-faq-q">{f.q}</h3></summary>
                    <div><p>{f.a}</p></div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="sh-sec sh-end" data-dark-bg="true">
          <div className="fn-container">
            <h2 className="fn-h2 sh-h2">Not sure which you need? <span className="sp-acc">Ask Lakshya.</span></h2>
            <p className="sh-end-p">Tell Lakshya what you sell and who buys it. In 15 minutes you get the first three things to fix on your site and posts, and which plan fits, whether or not you hire us.</p>
            <div className="sh-hero-asks">
              <ICPBookButton label={BOOK_CALL_LABEL} location="services_end_book" accent="#E8541A" className="fn-btn" />
            </div>
            <p className="sh-end-small">{BOOK_CALL_REASSURANCE}</p>
            <p className="sh-end-small sh-end-who">
              Built for{' '}
              {AUDIENCES.map((a, i) => (
                <span key={a.href}>
                  {i > 0 ? (i === AUDIENCES.length - 1 ? ' and ' : ', ') : null}
                  <Link href={a.href} data-track-location={`services_end_icp_${a.href.slice(1)}`}>{a.label}</Link>
                </span>
              ))}
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

const CSS = `
.sh { background: #F2EEE7; color: #0C0C0B; }
.sh-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.sh-hero-asks { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-top: 40px; }
.sh-sec { padding: 112px 0 !important; }
.sh-h2 { text-wrap: balance; }
.sh-plans-sec { scroll-margin-top: 80px; }
.sh-h2 { margin: 0 0 40px; }
.sh-head { margin: 0 0 40px; max-width: 720px; }
.sh-head .sh-h2 { margin: 0; }
.sh-sub { margin: 14px 0 0; font-size: 17px; line-height: 1.55; color: #55524B; }
.sh-small { font-size: 14px; line-height: 1.6; color: #6E6B63; margin: 20px 0 0; max-width: 72ch; }
.sh-small a { color: #0C0C0B; text-decoration-color: #E8541A; text-underline-offset: 3px; }



/* Plan matrix */
.sh-plans { display: grid; grid-template-columns: 1fr 1fr 1.15fr; gap: 16px; align-items: stretch; padding-top: 14px; }
.sh-plan { position: relative; display: flex; flex-direction: column; padding: 30px 28px 28px; border-radius: 18px; background: #FBF9F5; border: 1px solid rgba(12,12,11,0.1); }
.sh-plan-feat { background: #0C0C0B; color: #F2EEE7; border-color: #0C0C0B; box-shadow: 0 24px 48px -28px rgba(12,12,11,0.5); }
.sh-plan-badge { position: absolute; top: -13px; left: 28px; padding: 6px 12px; border-radius: 999px; background: #E8541A; color: #fff; font-size: 12px; font-weight: 800; }
.sh-plan-name { margin: 0; font-size: 20px; font-weight: 900; letter-spacing: -0.02em; }
.sh-plan-price { margin: 10px 0 0; display: flex; align-items: baseline; gap: 8px; }
.sh-plan-price strong { font-size: 40px; font-weight: 900; letter-spacing: -0.04em; line-height: 1; }
.sh-plan-price span { font-size: 14px; color: #6E6B63; }
.sh-plan-feat .sh-plan-price span { color: rgba(242,238,231,0.6); }
.sh-plan-outcome { margin: 18px 0 0; font-size: 17px; font-weight: 700; line-height: 1.4; }
.sh-plan-value { margin: 12px 0 0; padding: 10px 12px; border-radius: 10px; background: rgba(232,84,26,0.1); color: #B23C0C; font-size: 14px; font-weight: 700; line-height: 1.4; }
.sh-plan-feat .sh-plan-value { background: rgba(232,84,26,0.18); color: #FF9A62; }
.sh-plan-label { margin: 22px 0 8px; font-size: 13px; font-weight: 800; }
.sh-plan ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.sh-plan li { position: relative; padding-left: 24px; font-size: 14.5px; line-height: 1.45; color: #3E3D3A; }
.sh-plan-feat li { color: rgba(242,238,231,0.82); }
.sh-plan-gets li::before { content: ''; position: absolute; left: 5px; top: 8px; width: 6px; height: 6px; border-radius: 50%; background: rgba(12,12,11,0.3); }
.sh-plan-feat .sh-plan-gets li::before { background: rgba(242,238,231,0.4); }
.sh-plan-cta { margin-top: auto; padding-top: 20px; }
.sh-plan-cta .fn-btn { width: 100%; justify-content: center; }
.sh .sh-btn-ghost { background: transparent !important; color: #0C0C0B !important; border: 1.5px solid #0C0C0B !important; box-shadow: none !important; }
.sh-compare { margin-top: 32px; }
.sh-compare > summary { cursor: pointer; display: inline-flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 700; padding: 10px 0; list-style: none; }
.sh-compare > summary::-webkit-details-marker { display: none; }
.sh-compare > summary::after { content: '+'; font-weight: 800; color: #E8541A; font-size: 18px; }
.sh-compare[open] > summary::after { content: '\\2212'; }
.sh-compare .sh-table-wrap { margin-top: 16px; }
@media (max-width: 1024px) { .sh-plans { grid-template-columns: 1fr; max-width: 560px; } }
.sh-table-wrap { overflow-x: auto; border-radius: 16px; border: 1px solid rgba(12,12,11,0.12); background: rgba(255,255,255,0.62); }
.sh-table-wrap:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }
.sh-table { width: 100%; border-collapse: collapse; min-width: 820px; font-size: 15px; }
.sh-table th, .sh-table td { padding: 16px 20px; text-align: left; border-bottom: 1px solid rgba(12,12,11,0.08); vertical-align: top; line-height: 1.45; }
.sh-table thead th { font-size: 15px; font-weight: 800; background: rgba(12,12,11,0.03); }
.sh-table thead th span { display: block; font-size: 13px; font-weight: 600; color: #6E6B63; margin-top: 2px; }
.sh-table tbody th { font-weight: 700; width: 26%; }
.sh-table tbody tr:last-child th, .sh-table tbody tr:last-child td { border-bottom: none; }
.sh-dash { color: #B8B3A9; }

.sh-faq { max-width: 860px; }
.sh-faq-q { margin: 0; font-size: inherit; font-weight: inherit; letter-spacing: inherit; line-height: inherit; }

.sh-end { background: #0C0C0B; color: #F2EEE7; }
.sh-end .sh-h2 { margin-bottom: 16px; color: #F2EEE7; }
.sh-end-p { margin: 0; font-size: 18px; line-height: 1.6; color: rgba(242,238,231,0.72); max-width: 52ch; }
.sh-end-small { margin: 16px 0 0; font-size: 15px; line-height: 1.6; color: rgba(242,238,231,0.6); }
.sh-end-who { margin-top: 28px; padding-top: 20px; border-top: 1px solid rgba(242,238,231,0.14); max-width: 60ch; }
.sh-end-who a { color: #F2EEE7; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 3px; }

@media (max-width: 1024px) {
  .sh-sec { padding: 88px 0 !important; }
}
@media (max-width: 768px) {
  .sh-hero-asks { flex-direction: column; align-items: center; gap: 12px; margin-top: 32px; }
  .sh-hero-asks .fn-btn { width: 100%; max-width: 320px; min-height: 56px; padding: 0 24px; white-space: normal; justify-content: center; text-align: center; line-height: 1.25; box-shadow: 0 10px 24px rgba(232,84,26,0.22); }
  .sh-head { margin: 0 0 28px; }
  .sh-sub { font-size: 16px; }
  .sh-end .sh-hero-asks { align-items: stretch; }
  .sh-end .sh-hero-asks .fn-btn { max-width: none; }
  .sh-sec { padding: 64px 0 !important; }
  .sh-h2 { margin-bottom: 28px; }
  /* Plan matrix becomes one card per service on phones: no sideways scroll,
     and empty plan cells are dropped so each card lists only what is there. */
  .sh-table-wrap { overflow: visible; border: none; background: none; border-radius: 0; }
  .sh-table { min-width: 0; }
  .sh-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .sh-table, .sh-table tbody, .sh-table tr, .sh-table th, .sh-table td { display: block; width: 100% !important; }
  .sh-table tr { background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.12); border-radius: 16px; margin-bottom: 12px; padding: 18px 20px; }
  .sh-table tbody th { border: none; padding: 0 0 10px; font-size: 17px; }
  .sh-table td { border: none; padding: 6px 0; display: flex; justify-content: space-between; gap: 16px; text-align: right; }
  .sh-table td::before { content: attr(data-label); font-weight: 600; color: #6E6B63; text-align: left; flex-shrink: 0; }
  .sh-table td.sh-empty { display: none; }
}
`;
