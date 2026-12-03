import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ICPBookButton from '@/components/icp/ICPBookButton';
import { services } from '@/lib/serviceData';
import { icps } from '@/lib/icpData';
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

const MATRIX: { what: string; cells: [string, string, string, string] }[] = [
  { what: 'Short-form video edits', cells: ['2', '6', '8 to 9 a month', '12 a month, plus 12 clips'] },
  { what: 'Long-form edits (YouTube or podcast)', cells: ['', '', '', '2 a month'] },
  { what: 'Extra clips from footage you have', cells: ['', '', 'Up to 5 a month', ''] },
  { what: 'Photo, carousel or social posts', cells: ['', '2', '8 a month', '20 a month'] },
  { what: 'Long-form SEO blogs', cells: ['', '1', '', '4 a month'] },
  { what: 'Ad creatives', cells: ['', '', '', '6 a month'] },
  { what: 'Website', cells: ['', '', 'Tune-up, then upgrades', 'Rebuilt in month one'] },
  { what: 'Google Business Profile and structured data', cells: ['', '', 'Yes', ''] },
  { what: 'Strategy call', cells: ['', '60 min onboarding', 'Every week, 20 to 30 min', 'Monthly'] },
];

export default function ServicesPage() {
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
            <h1 className="fn-h1 sh-h1">{HUB?.h1?.trim() || 'Content, websites and software for founders and small businesses'}</h1>
            {HUB?.lede ? <p className="sh-lede">{HUB.lede}</p> : null}
            <div className="sh-hero-asks">
              <ICPBookButton label={BOOK_CALL_LABEL} location="services_hero_book" accent="#E8541A" className="fn-btn" />
            </div>
          </div>
        </section>

        {/* The services: name, then what we actually do in it. No prices here. */}
        <section className="sh-sec" aria-labelledby="sh-list-h">
          <div className="fn-container">
            <h2 id="sh-list-h" className="fn-h2 sh-h2">What we do in each service</h2>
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
            <h2 id="sh-matrix-h" className="fn-h2 sh-h2">What each plan includes</h2>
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
            <p className="sh-small">
              Same numbers as the <Link href="/pricing">pricing page</Link>. Automations start with the {AUTOMATION_AUDIT.name} and apps with the {BUILD_BLUEPRINT.name}, each a one-off at the Pilot price. Builds get a fixed price in writing before you pay.
            </p>
          </div>
        </section>

        {HUB_VIEW.proof.length ? <ProofBlock cards={proofCards(HUB_VIEW.proof)} /> : null}

        <section className="sh-sec" aria-labelledby="sh-who-h">
          <div className="fn-container">
            <h2 id="sh-who-h" className="fn-h2 sh-h2">Who we work with</h2>
            <ul className="sh-who">
              {icps.map((i) => (
                <li key={i.key}>
                  <Link href={`/${i.key}`} className="sh-who-link" data-track-location={`services_icp_${i.key}`}>
                    {i.name}<span aria-hidden="true"> →</span>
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
          heading="Guides"
          intro="What it costs, how to choose and how we work."
          guides={HUB_VIEW.guides.map((g) => ({ slug: g.slug, title: g.anchor }))}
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
.sh-table-wrap { overflow-x: auto; border-radius: 16px; border: 1px solid rgba(12,12,11,0.12); background: rgba(255,255,255,0.62); }
.sh-table-wrap:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }
.sh-table { width: 100%; border-collapse: collapse; min-width: 820px; font-size: 15px; }
.sh-table th, .sh-table td { padding: 16px 20px; text-align: left; border-bottom: 1px solid rgba(12,12,11,0.08); vertical-align: top; line-height: 1.45; }
.sh-table thead th { font-size: 15px; font-weight: 800; background: rgba(12,12,11,0.03); }
.sh-table thead th span { display: block; font-size: 13px; font-weight: 600; color: #6E6B63; margin-top: 2px; }
.sh-table tbody th { font-weight: 700; width: 26%; }
.sh-table tbody tr:last-child th, .sh-table tbody tr:last-child td { border-bottom: none; }
.sh-dash { color: #B8B3A9; }

.sh-who { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 12px; }
.sh-who-link { display: inline-flex; align-items: center; min-height: 48px; padding: 0 22px; border-radius: 999px; border: 1px solid rgba(12,12,11,0.16); color: #0C0C0B; font-size: 15px; font-weight: 700; text-decoration: none; }
.sh-who-link:hover { border-color: #E8541A; color: #C9440F; }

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
  .sh-hero { padding: 128px 0 72px !important; text-align: center; }
  .sh-h1 { margin: 0 auto; }
  .sh-lede { margin: 20px auto 0; font-size: 17px; }
  .sh-hero-asks { flex-direction: column; align-items: center; gap: 12px; margin-top: 36px; }
  .sh-hero-asks .fn-btn { width: 100%; max-width: 340px; min-height: 58px; padding: 0 28px; white-space: normal; text-align: center; line-height: 1.25; }
  .sh-end .sh-hero-asks { align-items: stretch; }
  .sh-end .sh-hero-asks .fn-btn { max-width: none; }
  .sh-sec, .sh .guides-section { padding: 64px 0 !important; }
  .sh-h2 { margin-bottom: 28px; }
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
