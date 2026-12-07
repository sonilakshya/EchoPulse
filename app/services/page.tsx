import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ICPBookButton from '@/components/icp/ICPBookButton';
import { icps } from '@/lib/icpData';
import Image from 'next/image';
import { ICP_DESC, pickPosters } from '@/components/WhoWeWorkWith';
import { localMedia } from '@/lib/localMedia';
import { withCovers } from '@/lib/blogLinks';

import { FREE_SAMPLE, PILOT, PRESENCE, GROWTH } from '@/lib/pricing';
import { BOOK_CALL_LABEL, BOOK_CALL_REASSURANCE } from '@/lib/links';
import { ogImages } from '@/lib/ogImages';
import { AUTOMATION_AUDIT, BUILD_BLUEPRINT, serviceContent } from '@/lib/serviceContent';
import { faqNode, ldJson } from '@/components/service/schema';
import { FUNNEL_CSS } from '@/components/icp/funnelStyles';
import GuidesSection from '@/components/GuidesSection';
import { SERVICE_SECTIONS_CSS } from '@/components/service/styles';
import { ProcessTimeline, ProofBlock } from '@/components/service/sections';
import { proofCards } from '@/components/service/proof';
import type { ServiceView } from '@/components/service/resolve';
import { resolvedGroups } from '@/components/services-index/data';
import ServiceGroups from '@/components/services-index/ServiceGroups';
import StartPanel from '@/components/services-index/StartPanel';
import { SERVICES_INDEX_CSS } from '@/components/services-index/styles';

/**
 * /services overview. It used to 404 (nothing lived at the folder root), and
 * the eight service pages had no hub linking them together.
 *
 * Redesign (Dec 2026): the hero says what we do and for whom, with the three
 * ways to start (free edits, Pilot, monthly plans) in a panel on the right.
 * Below it, a short quotable answer paragraph, then the nine services as
 * cards in three groups (components/services-index). Each card carries a
 * price or plan hint built from lib/pricing.ts. The plan cards and matrix
 * further down are built ONLY from the scope lines in lib/pricing.ts.
 */

const SITE_URL = 'https://echopulse.media';
/**
 * The copy owner's hub entry (serviceContent.hub) wins field by field; the
 * strings below are the fallbacks so the page never breaks while copy lands.
 */
const HUB = serviceContent.hub;
/**
 * Title and description are set here, not from serviceContent.hub, because
 * the hub entry is written for founders only and this page now speaks to
 * founders, business owners, coaches and real estate agents. Keep the title
 * under 60 characters and the description under 158.
 */
const H1 = 'Done-for-you content, marketing and software';
const PAGE_TITLE = 'Services | EchoPulse Media';
// Brand SERP pass, 7 Dec 2026: says what EchoPulse Media does, no price or
// offer, since this is a likely sitelink under the brand result. 147 chars.
const DESCRIPTION =
  'What EchoPulse Media does: video editing, LinkedIn and social posts, blogs, ad creative, websites, automations, custom software, SEO and AI search.';
const HUB_FAQ = HUB?.faq ?? [];

/** The hub entry in the shape the shared service sections render. */
const HUB_VIEW: ServiceView = {
  slug: '',
  name: 'Services',
  h1: H1,
  quickAnswer: HUB?.quickAnswer?.join(' ') ?? '',
  lede: HUB?.lede,
  subRest: '',
  whoFor: HUB?.whoFor ?? [],
  notFor: HUB?.notFor ?? [],
  process: HUB?.process ?? [],
  processHasDays: !!HUB?.process?.some((p) => p.days),
  methodTimeline: '',
  priceTable: HUB?.priceTable ?? [],
  priceNote: HUB?.priceNote,
  proof: HUB?.proof ?? [],
  faq: HUB_FAQ,
  guides: HUB?.guides ?? [],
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
 * Plan cards, outcome first. Every count is from lib/pricing.ts. Growth shows
 * no piece total or per-piece price (owner decision, 4 December 2026); its
 * value line leads with the blogs and search, and ads are "included when you
 * run ads", never counted. The
 * "what changes" lines restate scope as what the founder stops doing or
 * starts having, never a promised number.
 */
const PLAN_CARDS: {
  key: string; name: string; price: string; per: string; badge?: string; featured?: boolean;
  outcome: string; value: string; changes: string[]; gets: string[]; who: string;
}[] = [
  {
    key: 'pilot', name: PILOT.name, price: PILOT.priceLabel, per: 'one-off, 14 days',
    outcome: PILOT.tagline,
    value: '9 finished pieces, a content audit and a 30-day plan',
    who: 'For founders, business owners, coaches and real estate agents who want to see real work before paying monthly.',
    changes: ['You see real work on your brand in 14 days', 'You leave with a plan you can run with or without us'],
    gets: ['60-minute strategy session and brand brief', '6 short videos, 2 posts, 1 sourced blog', 'Content audit and 30-day plan'],
  },
  {
    key: 'presence', name: PRESENCE.name, price: PRESENCE.priceLabel, per: 'a month',
    outcome: PRESENCE.tagline,
    value: 'Up to 22 finished pieces a month, plus your website and Google profile',
    who: 'For founders, business owners, coaches and agents who want to show up every week without filming more.',
    changes: ['You stop planning, editing and posting', 'Your site and Google profile stay current', 'A weekly call keeps it pointed at what works'],
    gets: ['8 to 9 short videos and up to 5 extra clips', '8 photo or carousel posts', 'Website tune-up, then upgrades', 'Google Business Profile and structured data', '20 to 30 minute call every week'],
  },
  {
    key: 'growth', name: GROWTH.name, price: GROWTH.priceLabel, per: 'a month', badge: 'Everything handled', featured: true,
    outcome: GROWTH.tagline,
    value: '12 SEO blogs a month, plus your content, website and AI search handled. Ad creatives included when you run ads.',
    who: 'For founders, business owners, coaches and agents ready to have their content, website and search handled.',
    changes: ['You know how buyers find you on Google and in AI answers, and what to fix first', 'You show up every day on social and in Google, and in ads if you run them', 'Your website is rebuilt to turn visitors into calls, with tracking on every step', 'A call and an audit every week, so more goes into what brings in buyers'],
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
  { what: 'Google Business Profile and structured data', cells: ['', '', 'Yes', ''] },
  { what: 'Strategy call', cells: ['', '60 min onboarding', 'Every week, 20 to 30 min', 'Every week'] },
];

export default async function ServicesPage() {
  const posters = pickPosters();
  const groups = resolvedGroups();
  const ordered = groups.flatMap((g) => g.items);
  const hubGuides = await withCovers(HUB_VIEW.guides.map((g) => ({ slug: g.slug, title: g.anchor })));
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
        about: { '@id': `${SITE_URL}/#organization` },
        mainEntity: {
          '@type': 'ItemList',
          name: 'EchoPulse Media services',
          numberOfItems: ordered.length,
          itemListElement: ordered.map(({ service: s, copy: c }, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${SITE_URL}/services/${s.slug}`,
            name: s.name,
            description: c.outcome,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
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
        {/* Hero: what we do and for whom, one ask, and the three ways to start. */}
        <section className="sx-hero">
          <div className="fn-container sx-hero-grid">
            <div>
              <h1 className="fn-h1 sx-h1">{H1}</h1>
              <p className="sx-lede">
                For founders, business owners, coaches and real estate agents. We make your videos, posts and blogs, run your website and search, and build the automations and software behind them. You work directly with Lakshya, the founder. Not sure where to start? Get a <Link href="/free-audit?from=services" className="sx-inline">free audit of your online presence</Link>.
              </p>
              <div className="sx-asks">
                <ICPBookButton label={BOOK_CALL_LABEL} location="services_hero_book" accent="#E8541A" className="fn-btn" />
                <p className="sx-reassure">{BOOK_CALL_REASSURANCE} You leave with the first three things to fix.</p>
              </div>
            </div>
            <StartPanel />
          </div>
        </section>

        {/* A self-contained answer an AI tool can quote, plus a jump index. */}
        <section className="sx-answer" aria-labelledby="sx-answer-h">
          <div className="fn-container">
            <div className="sx-answer-grid">
              <h2 id="sx-answer-h" className="sx-answer-h">What does EchoPulse Media do?</h2>
              <div>
                <p className="sx-answer-p">
                  <Link href="/">EchoPulse Media</Link> is a done-for-you content, marketing and software studio for founders, business owners, business coaches and real estate agents. It edits short-form and long-form video, writes LinkedIn posts and SEO blogs, makes ad creatives, builds and runs websites, gets businesses found on Google and in AI answers, and builds automations and custom software. Clients work directly with Lakshya Soni, who founded it in 2025. You can start with 2 free edited videos or a {PI} 14-day Pilot, and monthly plans run from {P} to {G} a month.
                </p>
                <ul className="sx-jump" aria-label="Jump to a group of services">
                  {groups.map((g) => (
                    <li key={g.id}>
                      <a href={`#${g.id}`}>{g.title} <span>{g.items.length}</span></a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* The services, grouped. Each card is one link to its service page. */}
        <div className="sx-services">
          <div className="fn-container">
            <ServiceGroups groups={groups} />
          </div>
        </div>

        <ProcessTimeline view={HUB_VIEW} />

        <section id="plans" className="sh-sec sh-plans-sec" aria-labelledby="sh-matrix-h">
          <div className="fn-container">
            <div className="sh-head">
              <h2 id="sh-matrix-h" className="fn-h2 sh-h2">Plans, and what changes for you</h2>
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
                  <p className="sh-plan-label">What changes</p>
                  <ul className="sh-plan-changes">
                    {p.changes.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                  <p className="sh-plan-label">What you get</p>
                  <ul className="sh-plan-gets">
                    {p.gets.map((g) => <li key={g}>{g}</li>)}
                  </ul>
                  <p className="sh-plan-who">{p.who}</p>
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
              Same numbers as the <Link href="/pricing">pricing page</Link>. Automations start with the {AUTOMATION_AUDIT.name} and apps with the {BUILD_BLUEPRINT.name}, each a one-off at the Pilot price. Builds get a fixed price in writing before you pay.
            </p>
          </div>
        </section>

        {HUB_VIEW.proof.length ? <ProofBlock cards={proofCards(HUB_VIEW.proof)} /> : null}

        <section className="sh-sec" aria-labelledby="sh-who-h">
          <div className="fn-container">
            <div className="sh-head">
              <h2 id="sh-who-h" className="fn-h2 sh-h2">Built for businesses like yours</h2>
              <p className="sh-sub">Real edits from each kind of business we work with. Open yours to see the content and the plan we would run.</p>
            </div>
            <ul className="sh-who">
              {icps.map((i) => (
                <li key={i.key}>
                  <Link href={`/${i.key}`} className="sh-who-card" data-track-location={`services_icp_${i.key}`}>
                    <span className="sh-who-shot">
                      {posters[i.key] ? (
                        <Image src={localMedia(posters[i.key]!.poster)} alt={`A frame from a ${i.name.toLowerCase()} edit`} fill sizes="(max-width: 640px) 100vw, 240px" />
                      ) : null}
                      <span className="sh-who-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" /></svg></span>
                    </span>
                    <span className="sh-who-text">
                    <span className="sh-who-name">{i.name}</span>
                    {ICP_DESC[i.key] ? <span className="sh-who-desc">{ICP_DESC[i.key]}</span> : null}
                    <span className="sh-who-more">See the work and plan<span aria-hidden="true"> →</span></span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {HUB_FAQ.length ? (
          <section className="sh-sec" aria-labelledby="sh-faq-h">
            <div className="fn-container">
              <h2 id="sh-faq-h" className="fn-h2 sh-h2">Questions</h2>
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

        <GuidesSection
          heading="Guides on pricing and hiring"
          guides={hubGuides}
        />

        <section className="sh-sec sh-end" data-dark-bg="true">
          <div className="fn-container">
            <h2 className="fn-h2 sh-h2">Not sure which you need?</h2>
            <p className="sh-end-p">Tell Lakshya what you sell and who buys it. In 15 minutes you will know which service to start with and what it costs.</p>
            <div className="sh-hero-asks">
              <ICPBookButton label={BOOK_CALL_LABEL} location="services_end_book" accent="#E8541A" className="fn-btn" />
            </div>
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
.sh-plan { position: relative; display: flex; flex-direction: column; padding: 30px 28px 28px; border-radius: 22px; background: #FBF9F5; border: 1px solid rgba(12,12,11,0.1); }
.sh-plan-feat { background: #0C0C0B; color: #F2EEE7; border-color: #0C0C0B; box-shadow: 0 30px 60px -30px rgba(232,84,26,0.55); }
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
.sh-plan-changes li::before { content: ''; position: absolute; left: 2px; top: 5px; width: 11px; height: 6px; border-left: 2px solid #E8541A; border-bottom: 2px solid #E8541A; transform: rotate(-45deg); }
.sh-plan-gets li::before { content: ''; position: absolute; left: 5px; top: 8px; width: 6px; height: 6px; border-radius: 50%; background: rgba(12,12,11,0.3); }
.sh-plan-feat .sh-plan-gets li::before { background: rgba(242,238,231,0.4); }
.sh-plan-who { margin: 22px 0 0; font-size: 13.5px; color: #6E6B63; }
.sh-plan-feat .sh-plan-who { color: rgba(242,238,231,0.6); }
.sh-plan-cta { margin-top: auto; padding-top: 20px; }
.sh-plan-cta .fn-btn { width: 100%; justify-content: center; }
.sh .sh-btn-ghost { background: transparent !important; color: #0C0C0B !important; border: 1.5px solid #0C0C0B !important; box-shadow: none !important; }
.sh-compare { margin-top: 32px; }
.sh-compare > summary { cursor: pointer; display: inline-flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 700; padding: 10px 0; list-style: none; }
.sh-compare > summary::-webkit-details-marker { display: none; }
.sh-compare > summary::after { content: '+'; font-weight: 800; color: #E8541A; font-size: 18px; }
.sh-compare[open] > summary::after { content: '\\2212'; }
.sh-compare .sh-table-wrap { margin-top: 16px; }
@media (max-width: 1024px) { .sh-plans { grid-template-columns: 1fr; max-width: 560px; } .sh-plan-feat { order: -1; } }
.sh-table-wrap { overflow-x: auto; border-radius: 16px; border: 1px solid rgba(12,12,11,0.12); background: rgba(255,255,255,0.62); }
.sh-table-wrap:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }
.sh-table { width: 100%; border-collapse: collapse; min-width: 820px; font-size: 15px; }
.sh-table th, .sh-table td { padding: 16px 20px; text-align: left; border-bottom: 1px solid rgba(12,12,11,0.08); vertical-align: top; line-height: 1.45; }
.sh-table thead th { font-size: 15px; font-weight: 800; background: rgba(12,12,11,0.03); }
.sh-table thead th span { display: block; font-size: 13px; font-weight: 600; color: #6E6B63; margin-top: 2px; }
.sh-table tbody th { font-weight: 700; width: 26%; }
.sh-table tbody tr:last-child th, .sh-table tbody tr:last-child td { border-bottom: none; }
.sh-dash { color: #B8B3A9; }

.sh-who { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px; }
.sh-who li { display: flex; }
.sh-who-card { flex: 1; display: flex; flex-direction: column; border-radius: 18px; overflow: hidden; border: 1px solid rgba(12,12,11,0.1); background: #FBF9F5; color: #0C0C0B; text-decoration: none; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
.sh-who-card:hover { transform: translateY(-4px); border-color: rgba(232,84,26,0.5); box-shadow: 0 18px 40px -20px rgba(12,12,11,0.28); }
.sh-who-card:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }
.sh-who-shot { position: relative; display: block; aspect-ratio: 4 / 5; background: #0C0C0B; overflow: hidden; }
.sh-who-shot img { object-fit: cover; transition: transform .6s cubic-bezier(.16,1,.3,1); }
.sh-who-card:hover .sh-who-shot img { transform: scale(1.05); }
.sh-who-shot::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 55%, rgba(12,12,11,0.45)); }
.sh-who-play { position: absolute; left: 14px; bottom: 14px; z-index: 1; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: rgba(242,238,231,0.92); color: #0C0C0B; }
.sh-who-play svg { width: 14px; height: 14px; margin-left: 2px; }
.sh-who-text { display: flex; flex-direction: column; flex: 1; gap: 8px; padding: 18px 18px 20px; }
.sh-who-name { font-size: 17px; font-weight: 800; letter-spacing: -0.015em; line-height: 1.25; }
.sh-who-desc { font-size: 14px; line-height: 1.5; color: #55524B; flex: 1; }
.sh-who-more { margin-top: 4px; font-size: 13.5px; font-weight: 700; color: #C9440F; }
@media (max-width: 1100px) { .sh-who { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 640px) {
  .sh-who { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .sh-who-card { flex-direction: row; }
  .sh-who-shot { width: 116px; flex-shrink: 0; aspect-ratio: auto; min-height: 170px; }
  .sh-who-play { width: 30px; height: 30px; left: 10px; bottom: 10px; }
  .sh-who-text { padding: 16px; }
}

.sh-faq { max-width: 860px; }
.sh-faq-q { margin: 0; font-size: inherit; font-weight: inherit; letter-spacing: inherit; line-height: inherit; }

.sh-end { background: #0C0C0B; color: #F2EEE7; }
.sh-end .sh-h2 { margin-bottom: 16px; color: #F2EEE7; }
.sh-end-p { margin: 0; font-size: 18px; line-height: 1.6; color: rgba(242,238,231,0.72); max-width: 52ch; }

/* The shared guides block, pulled onto the same left edge. */
.sh .guides-section { padding: 112px 0 !important; }

@media (max-width: 1024px) {
  .sh-sec, .sh .guides-section { padding: 88px 0 !important; }
}
@media (max-width: 768px) {
  .sh-hero-asks { flex-direction: column; align-items: center; gap: 12px; margin-top: 32px; }
  .sh-hero-asks .fn-btn { width: 100%; max-width: 320px; min-height: 56px; padding: 0 24px; white-space: normal; justify-content: center; text-align: center; line-height: 1.25; box-shadow: 0 10px 24px rgba(232,84,26,0.22); }
  .sh-head { margin: 0 0 28px; }
  .sh-sub { font-size: 16px; }
  .sh-end .sh-hero-asks { align-items: stretch; }
  .sh-end .sh-hero-asks .fn-btn { max-width: none; }
  .sh-sec, .sh .guides-section { padding: 64px 0 !important; }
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
