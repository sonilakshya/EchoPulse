import type { Metadata } from 'next';
import Link from '@/components/IntentLink';
import { ogImages } from '@/lib/ogImages';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { FUNNEL_CSS } from '@/components/icp/funnelStyles';
import { RESOURCES_CSS } from '@/components/resources/styles';
import { LiveGraphic, PlannedGlyph } from '@/components/resources/Graphics';
import ResourceFilter from '@/components/resources/ResourceFilter';
import { AUDIENCES, LIVE_RESOURCES, PLANNED_RESOURCES } from '@/lib/resources';

/**
 * /resources: the free resources hub. Server component; the only client
 * island is the audience filter, which hides cards with CSS, so every card
 * is in the served HTML.
 *
 * Live resources come first and are the only ones in the ItemList JSON-LD.
 * Planned resources are labelled "Coming soon" with no dates and no links to
 * pages that do not exist. Data lives in lib/resources.ts.
 *
 * One ask on the page: the free audit.
 */

const SITE_URL = 'https://echopulse.media';
const canonical = `${SITE_URL}/resources`;
const ORG_ID = `${SITE_URL}/#organization`;
/** 58 characters, matches the H1. */
const TITLE = 'Free Marketing Resources for Founders and Small Businesses';
/** 151 characters. */
const DESCRIPTION =
  'Free marketing tools and checklists from EchoPulse Media for founders, business owners, coaches and real estate agents. Use them today, free on the page.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical },
  openGraph: {
    title: `${TITLE} | EchoPulse Media`,
    description: DESCRIPTION,
    url: canonical,
    siteName: 'EchoPulse Media',
    type: 'website',
    images: ogImages(),
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ogImages(),
  },
};

const LIVE_N = LIVE_RESOURCES.length;
const PLANNED_N = PLANNED_RESOURCES.length;

/** Quotable on its own (about 70 words). Also the CollectionPage description in JSON-LD. */
const ANSWER =
  'EchoPulse Media publishes free marketing resources for founders, business owners, coaches and real estate agents who market their own business. Two are live: Offcut, a free Windows app that saves video transcripts and splits each script into hook, body and call to action, and a 24-shot listing video shot list for real estate agents. More checklists, templates and guides are planned, and each one is free on its own page.';

const ASK = 'Get my free audit';

type Faq = { q: string; a: string; body: React.ReactNode };

const FAQS: Faq[] = [
  {
    q: 'Are these resources really free?',
    a: 'Yes. The listing video shot list is complete on its page, and the email form there only sends a printable copy. Offcut is a free Windows app that runs on your PC with no account.',
    body: (
      <p>
        Yes. The <Link href="/resources/listing-video-shot-list">listing video shot list</Link> is complete on its page, and the email form there only sends a printable copy. <Link href="/resources/offcut">Offcut</Link> is a free Windows app that runs on your PC with no account.
      </p>
    ),
  },
  {
    q: 'Who makes these resources?',
    a: 'The EchoPulse Media team, led by founder Lakshya Soni. Each one comes out of the same work the team does for clients: video editing, content, websites, and SEO and AI search.',
    body: (
      <p>
        The <Link href="/">EchoPulse Media</Link> team, led by founder <Link href="/about/lakshya-soni">Lakshya Soni</Link>. Each one comes out of the same work the team does for clients: video editing, content, websites, and SEO and AI search.
      </p>
    ),
  },
  {
    q: 'When will the coming soon resources be ready?',
    a: 'There are no fixed dates. Each one goes live on this page once it is complete and checked. If you want one sooner, tell Lakshya on a free audit call; requests help decide what gets made next.',
    body: (
      <p>
        There are no fixed dates. Each one goes live on this page once it is complete and checked. If you want one sooner, tell Lakshya on a <Link href="/free-audit">free audit call</Link>; requests help decide what gets made next.
      </p>
    ),
  },
  {
    q: 'Can EchoPulse Media do this work for me instead?',
    a: 'Yes. EchoPulse Media does video editing, LinkedIn ghostwriting, blogs, websites, and SEO and AI search as a done-for-you service. The easiest start is the free audit, where Lakshya shows you what ChatGPT and Google say about your business and the first things to fix.',
    body: (
      <p>
        Yes. EchoPulse Media does <Link href="/services/video-editing">video editing</Link>, <Link href="/services/linkedin-ghostwriting">LinkedIn ghostwriting</Link>, <Link href="/services/blog-production">blogs</Link>, <Link href="/services/websites-funnels">websites</Link>, and <Link href="/services/seo-aeo">SEO and AI search</Link> as a done-for-you service. The easiest start is the <Link href="/free-audit">free audit</Link>, where Lakshya shows you what ChatGPT and Google say about your business and the first things to fix.
      </p>
    ),
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${canonical}#collection`,
      url: canonical,
      name: TITLE,
      description: ANSWER,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': ORG_ID },
      breadcrumb: { '@id': `${canonical}#breadcrumb` },
      mainEntity: { '@id': `${canonical}#live` },
    },
    {
      '@type': 'ItemList',
      '@id': `${canonical}#live`,
      name: 'Free marketing resources from EchoPulse Media',
      numberOfItems: LIVE_N,
      itemListElement: LIVE_RESOURCES.map((r, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_URL}${r.href}`,
        item: {
          '@type': r.schemaType,
          '@id': r.schemaId,
          name: r.name,
          url: `${SITE_URL}${r.href}`,
          description: r.summary,
          isAccessibleForFree: true,
          publisher: { '@id': ORG_ID },
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Resources', item: canonical },
      ],
    },
  ],
};

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function audienceList(keys: readonly string[]): string {
  const labels = AUDIENCES.filter((a) => keys.includes(a.key)).map((a) => a.label.toLowerCase());
  if (labels.length <= 1) return labels.join('');
  return `${labels.slice(0, -1).join(', ')} and ${labels[labels.length - 1]}`;
}

export default function ResourcesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <style>{FUNNEL_CSS}</style>
      <style>{RESOURCES_CSS}</style>
      <Nav />
      <main id="main" className="fn rs" style={{ ['--fn-accent' as string]: '#E8541A' }}>
        {/* Hero: what is here and who it is for, with an honest count. */}
        <section className="rs-hero" aria-labelledby="rs-h1">
          <div className="fn-container rs-hero-grid">
            <div>
              <nav aria-label="Breadcrumb">
                <ol className="rs-crumbs">
                  <li><Link href="/" data-cursor-hover>Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">Resources</li>
                </ol>
              </nav>
              <h1 id="rs-h1" className="fn-h1 rs-h1">
                Free marketing resources <span className="sp-acc">for founders and small businesses.</span>
              </h1>
              <p className="rs-lede">
                Tools and checklists for video, content and getting found on Google and in AI answers. Made by the EchoPulse Media team for founders, business owners, coaches and real estate agents, and free to use on the page.
              </p>
            </div>
            <nav className="rs-index" aria-label="On this page">
              <a className="rs-index-row is-live" href="#live" data-cursor-hover>
                <span className="rs-index-n">{LIVE_N}</span>
                <span>
                  <span className="rs-index-t">Live now</span>
                  <span className="rs-index-s">Free to use today</span>
                </span>
              </a>
              <a className="rs-index-row" href="#coming-soon" data-cursor-hover>
                <span className="rs-index-n">{PLANNED_N}</span>
                <span>
                  <span className="rs-index-t">Coming soon</span>
                  <span className="rs-index-s">Checklists, templates and guides in the works</span>
                </span>
              </a>
              <a className="rs-index-row" href="#faq" data-cursor-hover>
                <span className="rs-index-n">{FAQS.length}</span>
                <span>
                  <span className="rs-index-t">Questions answered</span>
                  <span className="rs-index-s">Cost, who makes them, what is next</span>
                </span>
              </a>
            </nav>
          </div>
        </section>

        {/* A self-contained answer an AI tool can quote. */}
        <section className="rs-answer" aria-labelledby="rs-answer-h">
          <div className="fn-container">
            <div className="rs-answer-grid">
              <h2 id="rs-answer-h" className="rs-answer-h">What free resources does EchoPulse Media offer?</h2>
              <p className="rs-answer-p">
                <Link href="/">EchoPulse Media</Link> publishes free marketing resources for founders, business owners, coaches and real estate agents who market their own business. Two are live: <Link href="/resources/offcut">Offcut</Link>, a free Windows app that saves video transcripts and splits each script into hook, body and call to action, and a <Link href="/resources/listing-video-shot-list">24-shot listing video shot list</Link> for real estate agents. More checklists, templates and guides are planned, and each one is free on its own page.
              </p>
            </div>
          </div>
        </section>

        <div id="rs-hub" className="rs-hub">
          {/* Live resources */}
          <section id="live" className="rs-sec" aria-labelledby="rs-live-h">
            <div className="fn-container">
              <ResourceFilter targetId="rs-hub" />
              <div className="rs-head">
                <h2 id="rs-live-h" className="fn-h2">Use these today</h2>
                <p className="rs-head-p">Complete and free. Open one and use it now.</p>
              </div>
              <ul className="rs-list rs-live">
                {LIVE_RESOURCES.map((r) => (
                  <li key={r.id} className="rs-item" data-aud={r.audience.join(' ')}>
                    <article className="rs-card">
                      <LiveGraphic kind={r.graphic} />
                      <div className="rs-card-body">
                        <div className="rs-tags">
                          <span className="rs-type">{r.type}</span>
                          <span className="rs-free">Free</span>
                        </div>
                        <p className="rs-for">{r.forLine}</p>
                        <h3 className="rs-title">
                          <Link href={r.href} className="rs-link" data-cursor-hover>{r.title}</Link>
                        </h3>
                        <p className="rs-summary">{r.summary}</p>
                        <ul className="rs-gets" aria-label="What you get">
                          {r.gets.map((g) => <li key={g}>{g}</li>)}
                        </ul>
                        <div className="rs-foot">
                          <dl className="rs-meta">
                            {r.meta.map((m) => (
                              <div key={m.k}>
                                <dt>{m.k}</dt>
                                <dd>{m.v}</dd>
                              </div>
                            ))}
                          </dl>
                          <span className="rs-go" aria-hidden="true">{r.cta} <Arrow /></span>
                        </div>
                      </div>
                    </article>
                  </li>
                ))}
                <li className="rs-empty">
                  <p>Nothing live for this group yet. See what is coming below.</p>
                </li>
              </ul>
            </div>
          </section>

          {/* Planned resources: clearly not live, no links to missing pages. */}
          <section id="coming-soon" className="rs-sec rs-sec-tight" aria-labelledby="rs-soon-h">
            <div className="fn-container">
              <div className="rs-head">
                <h2 id="rs-soon-h" className="fn-h2">Coming soon</h2>
                <p className="rs-head-p">Planned, not dated. Each one goes live here when it is complete and checked.</p>
              </div>
              <ul className="rs-list rs-planned">
                {PLANNED_RESOURCES.map((p) => (
                  <li key={p.id} className="rs-item" data-aud={p.audience.join(' ')}>
                    <article className="rs-plan" aria-label={`${p.title}, coming soon`}>
                      <div className="rs-plan-top">
                        <PlannedGlyph icon={p.icon} />
                        <span className="rs-badge">Coming soon</span>
                      </div>
                      <p className="rs-plan-type">{p.type}</p>
                      <h3 className="rs-plan-title">{p.title}</h3>
                      <p className="rs-plan-sum">{p.summary}</p>
                      <div className="rs-plan-foot">
                        <p className="rs-plan-aud">For {audienceList(p.audience)}</p>
                        <p className="rs-plan-rel">
                          Related: <Link href={p.related.href} data-cursor-hover>{p.related.text}</Link>
                        </p>
                      </div>
                    </article>
                  </li>
                ))}
                <li className="rs-empty">
                  <p>Nothing planned for this group yet. Tell Lakshya what would help on a free audit call.</p>
                </li>
              </ul>
              <div className="rs-want">
                <p><strong>Want one of these first?</strong> Tell Lakshya which one on your free audit call. Requests help decide what gets made next.</p>
                <Link href="/free-audit" data-cursor-hover>See the free audit <Arrow /></Link>
              </div>
            </div>
          </section>
        </div>

        {/* FAQ: every answer is in the served HTML (native details). */}
        <section id="faq" className="rs-sec rs-sec-tight" aria-labelledby="rs-faq-h">
          <div className="fn-container rs-faq-grid">
            <h2 id="rs-faq-h" className="fn-h2">Questions</h2>
            <div className="fn-faq">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary data-cursor-hover>{f.q}</summary>
                  <div>{f.body}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* The one ask. */}
        <section className="fn-ink rs-final" data-dark-bg="true" aria-labelledby="rs-final-h">
          <div className="fn-container">
            <h2 id="rs-final-h" className="fn-h2">Rather have it done <span className="sp-acc">for you?</span></h2>
            <p className="rs-final-p">
              Lakshya checks what ChatGPT and Google say about your business, reviews your website and social, and walks you through the first things to fix. You get a written report after the call.
            </p>
            <Link href="/free-audit" className="fn-btn" data-cursor-hover>{ASK} <Arrow /></Link>
            <p className="rs-final-alt">
              Or see <Link href="/services" data-cursor-hover>all services</Link> and read the <Link href="/blog" data-cursor-hover>blog</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

