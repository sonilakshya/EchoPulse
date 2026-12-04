import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ICPBookButton from '@/components/icp/ICPBookButton';
import { services } from '@/lib/serviceData';
import { icps } from '@/lib/icpData';
import Image from 'next/image';
import { ICP_DESC, pickPosters } from '@/components/WhoWeWorkWith';
import { localMedia } from '@/lib/localMedia';
import { withCovers } from '@/lib/blogLinks';

import { FREE_SAMPLE, PILOT, PRESENCE, GROWTH } from '@/lib/pricing';
import { BOOK_CALL_LABEL, FREE_EDITS_LABEL, FREE_EDITS_URL } from '@/lib/links';
import { ogImages } from '@/lib/ogImages';
import { AUTOMATION_AUDIT, BUILD_BLUEPRINT, serviceContent } from '@/lib/serviceContent';
import { faqNode, ldJson } from '@/components/service/schema';
import { FUNNEL_CSS } from '@/components/icp/funnelStyles';
import GuidesSection from '@/components/GuidesSection';
import { SERVICE_SECTIONS_CSS } from '@/components/service/styles';
import { ProcessTimeline, ProofBlock } from '@/components/service/sections';
import { proofCards } from '@/components/service/proof';
import type { ServiceView } from '@/components/service/resolve';

/**
 * /services overview. It used to 404 (nothing lived at the folder root), and
 * the eight service pages had no hub linking them together.
 *
 * Owner's rule (Dec 2026): the service rows say what we do, not what it
 * costs. Prices appear once, in the plan matrix, which is built ONLY from the
 * scope lines in lib/pricing.ts. The free sample appears once, as a block
 * under the services list, never in the hero. Change a plan there, then here.
 */

const SITE_URL = 'https://echopulse.media';
/**
 * The copy owner's hub entry (serviceContent.hub) wins field by field; the
 * strings below are the fallbacks so the page never breaks while copy lands.
 */
const HUB = serviceContent.hub;
const TITLE = 'Services: Video, Social, Websites, SEO and Software';
const PAGE_TITLE = HUB?.title?.trim() || `${TITLE} | EchoPulse Media`;
const DESCRIPTION =
  HUB?.metaDescription?.trim() ||
  `Every EchoPulse service in one place: video editing, LinkedIn and social, blogs, ad creative, websites, automations, apps and SEO. Plans from ${PRESENCE.priceLabel} a month, start with 2 free edits.`;
const HUB_FAQ = HUB?.faq ?? [];

/** The hub entry in the shape the shared service sections render. */
const HUB_VIEW: ServiceView = {
  slug: '',
  name: 'Services',
  h1: HUB?.h1?.trim() || null,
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

/**
 * What we actually do in each service, in one or two plain sentences: the
 * work, what you get, and what it does for you. Every line restates scope
 * already written in lib/serviceData.ts, lib/serviceContent.ts or
 * lib/pricing.ts. No prices here: they appear once, in the plan table below.
 */
const WHAT_WE_DO: Record<string, string> = {
  'personal-branding':
    'We plan what you post, edit your short videos, write your LinkedIn posts from what you tell us, and publish everything you approve. Your website and Google profile are kept in step, so people who look you up find one clear story.',
  'video-editing':
    'We edit Reels, TikToks and Shorts with hooks, captions, pacing and music, and cut YouTube videos and podcast episodes into full edits and clips. Short-form edits come back within 48 hours.',
  'linkedin-ghostwriting':
    'We interview you for about an hour, then write LinkedIn posts and carousels from your own stories and opinions. You approve every post before it goes out, and we can schedule and publish it for you.',
  'blog-production':
    'We research, outline and write long-form blogs that answer what your buyers search for, with a working source link for every statistic. You approve the outline first, and a person edits every draft before you see it.',
  'ad-creatives':
    'We make static and video ads for Facebook, Instagram and LinkedIn from your own content, plus new versions of the ones that work. A monthly review shows which ads won and what to test next.',
  'websites-funnels':
    'We write and design your website, landing pages and funnels together, so every page leads to one next step. Each page is tested on real phones, and tracking is set up at launch so you can see where enquiries come from.',
  automations:
    'We set up instant replies to comments, DMs and form leads, follow-up emails and booking, using ManyChat, Make.com and your CRM. Leads that pass the rules you agree land on your calendar.',
  'apps-software':
    'We build the dashboards, CRMs, client portals and AI assistants your business runs on, shaped around how you already work. You get a written scope, a fixed price and a delivery date before you pay, and the code in your own GitHub.',
  'seo-aeo':
    'We fix your pages, structured data and Google Business Profile, then publish sourced content that answers what your buyers ask. The aim is to show up in Google results and be quoted in answers from tools like ChatGPT.',
};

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
  { what: 'Long-form SEO blogs', cells: ['', '1', '', '12 a month'] },
  { what: 'Ad creatives', cells: ['', '', '', 'Included when you run ads, 6 a month'] },
  { what: 'Digital presence and AI search audit', cells: ['', 'Content audit', '', 'Full audit in month one, then a weekly audit'] },
  { what: 'Website', cells: ['', '', 'Tune-up, then upgrades', 'Rebuilt in month one'] },
  { what: 'Google Business Profile and structured data', cells: ['', '', 'Yes', ''] },
  { what: 'Strategy call', cells: ['', '60 min onboarding', 'Every week, 20 to 30 min', 'Every week'] },
];

export default async function ServicesPage() {
  const posters = pickPosters();
  const hubGuides = await withCovers(HUB_VIEW.guides.map((g) => ({ slug: g.slug, title: g.anchor })));
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/services#page`,
        name: HUB?.h1?.trim() || TITLE,
        description: DESCRIPTION,
        url: `${SITE_URL}/services`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: services.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${SITE_URL}/services/${s.slug}`,
            name: s.name,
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
      <Nav />
      <main id="main" className="fn sh" style={{ ['--fn-accent' as string]: '#E8541A' }}>
        {/* Hero: the H1, one line on what we do, one ask. Centred on phones. */}
        <section className="sh-hero">
          <div className="fn-container">
            <h1 className="fn-h1 sh-h1">{HUB?.h1?.trim() || 'Marketing and software for founders'}</h1>
            {HUB?.lede ? <p className="sh-lede">{HUB.lede}</p> : null}
            <div className="sh-hero-asks">
              <ICPBookButton label={BOOK_CALL_LABEL} location="services_hero_book" accent="#E8541A" className="fn-btn" />
            </div>
          </div>
        </section>

        {/* The services: name, then what we actually do in it. No prices here. */}
        <section className="sh-sec" aria-labelledby="sh-list-h">
          <div className="fn-container">
            <div className="sh-head">
              <h2 id="sh-list-h" className="fn-h2 sh-h2">Our services</h2>
              <p className="sh-sub">Nine ways we take work off your plate. Each page shows how it runs and what you get.</p>
            </div>
            <ul className="sh-list">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="sh-row" data-track-location={`services_card_${s.slug}`}>
                    <span className="sh-row-head">
                      <span className="sh-name">{s.name}</span>
                      <span className="sh-arrow" aria-hidden="true">→</span>
                    </span>
                    <span className="sh-tag">{WHAT_WE_DO[s.slug] ?? s.tagline}</span>
                    <span className="sh-more">Read the {s.name} page</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="sh-free">
              <p className="sh-free-p">Not ready for a call? Send us footage and we will edit 2 videos free. They come back within 48 hours, and you keep the files.</p>
              <a href={FREE_EDITS_URL} className="sh-free-link" data-track-location="services_free_edits">{FREE_EDITS_LABEL}</a>
            </div>
          </div>
        </section>

        <ProcessTimeline view={HUB_VIEW} />

        <section className="sh-sec" aria-labelledby="sh-matrix-h">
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
.sh-hero { padding: 200px 0 120px !important; }
.sh-h1 { max-width: 16ch; margin: 0; }
.sh-lede { margin: 24px 0 0; font-size: 19px; line-height: 1.6; color: #3E3D3A; max-width: 56ch; }
.sh-hero-asks { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-top: 40px; }
.sh-sec { padding: 112px 0 !important; }
.sh-h2 { margin: 0 0 40px; }
.sh-head { margin: 0 0 40px; max-width: 720px; }
.sh-head .sh-h2 { margin: 0; }
.sh-sub { margin: 14px 0 0; font-size: 17px; line-height: 1.55; color: #55524B; }
.sh-h1, .sh-h2 { text-wrap: balance; }
.sh-lede { text-wrap: pretty; }
.sh-small { font-size: 14px; line-height: 1.6; color: #6E6B63; margin: 20px 0 0; max-width: 72ch; }
.sh-small a { color: #0C0C0B; text-decoration-color: #E8541A; text-underline-offset: 3px; }

/* Services: ruled rows in two columns, every row on the same left edge. */
.sh-list { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 56px; border-top: 1px solid rgba(12,12,11,0.12); }
.sh-list > li { border-bottom: 1px solid rgba(12,12,11,0.12); }
.sh-row { display: flex; flex-direction: column; gap: 8px; height: 100%; padding: 28px 0 32px; color: inherit; text-decoration: none; }
.sh-row-head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; }
.sh-name { font-size: 22px; font-weight: 900; letter-spacing: -0.02em; line-height: 1.25; }
.sh-arrow { font-weight: 700; color: #E8541A; transition: transform .2s; }
.sh-row:hover .sh-name { color: #C9440F; }
.sh-row:hover .sh-arrow { transform: translateX(4px); }
.sh-row:focus-visible { outline: 3px solid #E8541A; outline-offset: 4px; border-radius: 4px; }
.sh-tag { font-size: 16px; line-height: 1.5; color: #3E3D3A; }
.sh-more { margin-top: 4px; font-size: 14px; font-weight: 700; color: #0C0C0B; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 4px; }

/* The free sample: one quiet block under the list, not in the hero. */
.sh-free { margin-top: 48px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px; padding: 28px 32px; border-radius: 16px; background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.12); }
.sh-free-p { margin: 0; font-size: 17px; line-height: 1.6; color: #3E3D3A; max-width: 60ch; }
.sh-free-link { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 24px; border-radius: 999px; border: 1.5px solid #0C0C0B; color: #0C0C0B; font-size: 15px; font-weight: 700; text-decoration: none; white-space: nowrap; }
.sh-free-link:hover { border-color: #E8541A; color: #C9440F; }
.sh-free-link:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }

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
  .sh-hero { padding: 168px 0 96px !important; }
  .sh-sec, .sh .guides-section { padding: 88px 0 !important; }
}
@media (max-width: 768px) {
  /* Hero centred on phones; everything below stays on the left edge. */
  .sh-hero { padding: 128px 0 48px !important; text-align: center; }
  .sh-h1 { margin: 0 auto; max-width: 11ch; }
  .sh-lede { margin: 18px auto 0; font-size: 17px; line-height: 1.55; max-width: 30ch; }
  .sh-hero-asks { flex-direction: column; align-items: center; gap: 12px; margin-top: 32px; }
  .sh-hero-asks .fn-btn { width: 100%; max-width: 320px; min-height: 56px; padding: 0 24px; white-space: normal; justify-content: center; text-align: center; line-height: 1.25; box-shadow: 0 10px 24px rgba(232,84,26,0.22); }
  .sh-head { margin: 0 0 28px; }
  .sh-sub { font-size: 16px; }
  .sh-end .sh-hero-asks { align-items: stretch; }
  .sh-end .sh-hero-asks .fn-btn { max-width: none; }
  .sh-sec, .sh .guides-section { padding: 64px 0 !important; }
  .sh-h2 { margin-bottom: 28px; }
  .sh-hero + .sh-sec { padding-top: 40px !important; }
  .sh-free { margin-top: 32px; padding: 24px 20px; flex-direction: column; align-items: stretch; }
  .sh-free-p { font-size: 16px; }
  .sh-list { grid-template-columns: minmax(0, 1fr); }
  .sh-row { padding: 24px 0 26px; }
  .sh-name { font-size: 20px; }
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
