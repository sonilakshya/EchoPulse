import type { Metadata } from 'next';
import { ogImages } from '@/lib/ogImages';
import Link from '@/components/IntentLink';
import Image from '@/components/SiteImage';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ICPBookButton from '@/components/icp/ICPBookButton';
import { BOOK_CALL_LABEL, BOOK_CALL_ANCHOR } from '@/lib/links';
import { FOUNDER_PHOTO } from '@/lib/imageSeo';

/**
 * /about/lakshya-soni: the founder's author page. Server component.
 *
 * Facts only from app/about/page.tsx, public/llms.txt, lib/caseStudyData.ts
 * (magicbnb-seo-aeo, whites-and-brights-operating-system,
 * working-with-god-rebuild, founder-200-real-estate-agents) and the owner's
 * verified list: 6 years in marketing, 5 in SEO, 200+ Canadian real estate
 * agents edited for at a media company, EchoPulse founded in 2025.
 *
 * The full Person node lives in app/layout.tsx; the ProfilePage here names it
 * as mainEntity by the same @id and repeats the core fields so the page
 * stands on its own when read alone.
 *
 * Copy rules: no dashes in copy, "Lakshya" not "he", no eyebrow labels above
 * headlines, no invented numbers. Never name the delivery team member.
 */

const SITE_URL = 'https://echopulse.media';
const PAGE_URL = `${SITE_URL}/about/lakshya-soni`;
const PERSON_ID = `${PAGE_URL}#person`;
const ORG_ID = `${SITE_URL}/#organization`;
const ACCENT = '#E8541A';
const LINKEDIN = 'https://www.linkedin.com/in/lakshyasoni/';
const X_PROFILE = 'https://x.com/Lakshya_Creates';
const EMAIL = 'support@echopulse.media';
const TITLE = 'Lakshya Soni, Founder of EchoPulse Media';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description:
    'Lakshya Soni founded EchoPulse Media in 2025 and runs it from Bhopal, India. 6 years in marketing, 5 in SEO. Background, results, the work Lakshya does on every account, and how to get in touch.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description:
      'Founder and operator of EchoPulse Media: strategy, editing, writing and code. 6 years in marketing, 5 in SEO. Based in Bhopal, India.',
    url: PAGE_URL,
    siteName: 'EchoPulse Media',
    type: 'profile',
    images: ogImages('about-lakshya-soni'),
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    images: ogImages('about-lakshya-soni'),
  },
};

const DEFINITION =
  'Lakshya Soni is the founder and owner of EchoPulse Media, a growth partner for founders and businesses based in Bhopal, India. Lakshya is an engineer and developer who also edits video and writes, so the same person builds the website, cuts the videos and writes the articles.';

/**
 * MagicBNB average daily Google search impressions by month, copied from the
 * case study (lib/caseStudyData.ts, slug magicbnb-seo-aeo; Google Search
 * Console, read 19 November 2026). November covers the 1st to the 16th.
 * Change them there first, then here.
 */
const MAGICBNB_MONTHS: { month: string; short: string; daily: number }[] = [
  { month: 'April 2026', short: 'Apr', daily: 5.8 },
  { month: 'May 2026', short: 'May', daily: 496.6 },
  { month: 'June 2026', short: 'Jun', daily: 1199.4 },
  { month: 'July 2026', short: 'Jul', daily: 1296.0 },
  { month: 'August 2026', short: 'Aug', daily: 1646.3 },
  { month: 'September 2026', short: 'Sep', daily: 2504.3 },
  { month: 'October 2026', short: 'Oct', daily: 2732.1 },
  { month: 'November 2026 (1st to 16th)', short: 'Nov 1 to 16', daily: 4802.9 },
];
const MAGICBNB_MAX = Math.max(...MAGICBNB_MONTHS.map((m) => m.daily));
const fmt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const HERO_STATS: { value: string; label: string }[] = [
  { value: '6', label: 'years in marketing' },
  { value: '5', label: 'years in SEO' },
  { value: '200+', label: 'Canadian real estate agents edited for' },
  { value: '2025', label: 'founded EchoPulse Media' },
];

const TIMELINE: { when: string; title: string; body: React.ReactNode }[] = [
  {
    when: '6 years',
    title: 'Marketing, then SEO',
    body: 'Lakshya has spent six years in marketing, five of them in SEO: writing pages and articles that Google ranks and AI tools quote.',
  },
  {
    when: 'Before 2025',
    title: 'Editor at a Canadian real estate media company',
    body: (
      <>
        Lakshya edited listing tours, agent brand videos and ads for more than 200 Canadian real estate agents. Those
        agents were that company&apos;s clients, not EchoPulse clients.{' '}
        <Link href="/case-studies/founder-200-real-estate-agents">Read the founder story</Link>.
      </>
    ),
  },
  {
    when: '2025',
    title: 'Founded EchoPulse Media in Bhopal',
    body: 'One team for the content, the website, the software and search, so a founder hires one partner instead of five vendors. Lakshya runs it with Shaurya (design) and a small delivery team.',
  },
  {
    when: 'Today',
    title: 'Running the work for clients',
    body: (
      <>
        Marketing run end to end for <Link href="/case-studies/magicbnb-seo-aeo">MagicBNB</Link>, an operating system
        and marketing for <Link href="/case-studies/whites-and-brights-operating-system">Whites &amp; Brights</Link>, and a
        new website for <Link href="/case-studies/working-with-god-rebuild">Working With God</Link>.
      </>
    ),
  },
];

const NOW: { n: string; title: string; body: React.ReactNode }[] = [
  {
    n: '01',
    title: 'Builds the sites and tools',
    body: 'Engineering and web development. Lakshya builds the websites, dashboards and internal tools clients run on, in code the client owns.',
  },
  {
    n: '02',
    title: 'Edits the video',
    body: 'Short-form reels, founder videos and ads, cut by the same person who heard the brief.',
  },
  {
    n: '03',
    title: 'Writes for Google and AI search',
    body: (
      <>
        Long-form writing and SEO. Lakshya writes MagicBNB&apos;s blog, plus pricing guides, comparisons and how-tos on{' '}
        <Link href="/blog">the EchoPulse blog</Link>.
      </>
    ),
  },
  {
    n: '04',
    title: 'Grows social accounts',
    body: 'The MagicBNB founder’s brand on Instagram and LinkedIn, and the Instagram and Facebook reels and posts for Whites & Brights.',
  },
];

const WORK_LINKS: { href: string; title: string; note: string }[] = [
  { href: '/case-studies/magicbnb-seo-aeo', title: 'MagicBNB', note: 'Marketing run end to end, with the Search Console export' },
  { href: '/case-studies/whites-and-brights-operating-system', title: 'Whites & Brights', note: 'One operating system for every outlet' },
  { href: '/case-studies/working-with-god-rebuild', title: 'Working With God', note: 'A coaching practice moved to its own website' },
  { href: '/case-studies/founder-200-real-estate-agents', title: 'Founder story', note: 'Editing for 200+ Canadian real estate agents' },
  { href: '/work', title: 'The video work', note: 'Reels, listing tours and ads' },
  { href: '/blog', title: 'The blog', note: 'Pricing guides, comparisons and how-tos' },
];

const ARROW = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function LakshyaSoniPage() {
  const FACTS: { label: string; value: React.ReactNode }[] = [
    { label: 'Name', value: 'Lakshya Soni' },
    { label: 'Role', value: 'Founder and operator of EchoPulse Media: strategy, editing, writing and code' },
    { label: 'From', value: 'Bhopal, Madhya Pradesh, India' },
    { label: 'Based in', value: 'Bhopal, India' },
    { label: 'Experience', value: '6 years in marketing, 5 of them in SEO' },
    {
      label: 'What Lakshya does personally',
      value:
        'Engineering and web development (Lakshya builds the sites, dashboards and tools), video editing, long-form writing and SEO, and growing social media accounts.',
    },
    {
      label: 'Writing for MagicBNB',
      value: (
        <>
          Writes MagicBNB&apos;s blog. Google search impressions grew from 5.8 a day in April 2026 to 4,803 a day in 1 to 16
          November 2026, with 1,624 clicks from 19 February to 16 November 2026.{' '}
          <Link href="/case-studies/magicbnb-seo-aeo">The case study</Link>.
        </>
      ),
    },
    { label: 'Founded EchoPulse', value: '2025' },
    { label: 'Team', value: 'Shaurya (design) and a small delivery team' },
    {
      label: 'Background',
      value:
        'Before EchoPulse, an editor at a Canadian real estate media company, where Lakshya edited listing tours, agent brand videos and ads for more than 200 Canadian real estate agents. Those agents were that company\'s clients, not EchoPulse clients.',
    },
    { label: 'Email', value: <a href={`mailto:${EMAIL}`}>{EMAIL}</a> },
    { label: 'LinkedIn', value: <a href={LINKEDIN} rel="noopener noreferrer" target="_blank">linkedin.com/in/lakshyasoni</a> },
    { label: 'Company', value: <Link href="/what-is-echopulse-media">EchoPulse Media</Link> },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DEFINITION,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        primaryImageOfPage: { '@id': `${PAGE_URL}#photo` },
        inLanguage: 'en',
        about: { '@id': PERSON_ID },
        // Same @id as the Person node in app/layout.tsx, so the two merge into
        // one entity. Only fields that agree with (or add to) that node: a
        // second description and a shorter knowsAbout list gave the one
        // person two conflicting bios. The bio and the full knowsAbout list
        // live in the layout node; the page's own definition is on the
        // ProfilePage above.
        mainEntity: {
          '@id': PERSON_ID,
          '@type': 'Person',
          name: 'Lakshya Soni',
          jobTitle: 'Founder',
          url: PAGE_URL,
          image: { '@id': `${PAGE_URL}#photo` },
          email: `mailto:${EMAIL}`,
          worksFor: { '@id': ORG_ID },
          homeLocation: {
            '@type': 'Place',
            name: 'Bhopal, Madhya Pradesh, India',
            address: { '@type': 'PostalAddress', addressLocality: 'Bhopal', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' },
          },
          sameAs: [LINKEDIN, X_PROFILE],
        },
      },
      {
        '@type': 'ImageObject',
        '@id': `${PAGE_URL}#photo`,
        url: FOUNDER_PHOTO.url,
        contentUrl: FOUNDER_PHOTO.url,
        width: FOUNDER_PHOTO.width,
        height: FOUNDER_PHOTO.height,
        caption: FOUNDER_PHOTO.caption,
        creditText: 'EchoPulse Media',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
          { '@type': 'ListItem', position: 3, name: 'Lakshya Soni', item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <Nav />

      <main id="main" className="au-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="au-hero">
          <div className="au-wrap">
            <nav aria-label="Breadcrumb" className="au-crumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/about">About</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Lakshya Soni</span>
            </nav>

            <div className="au-hero-grid">
              <div className="au-hero-copy">
                <h1 className="au-h1">
                  Lakshya Soni, <span className="au-o">founder of EchoPulse Media.</span>
                </h1>
                <p className="au-lede">{DEFINITION}</p>
                <div className="au-hero-actions">
                  <ICPBookButton label={BOOK_CALL_LABEL} location="author_page_hero" accent={ACCENT} size="lg" fullWidthMobile />
                  <a href={LINKEDIN} className="au-btn-ghost" rel="noopener noreferrer" target="_blank">
                    Lakshya on LinkedIn
                  </a>
                </div>
              </div>

              <figure className="au-photo-card">
                <Image
                  src="/lakshya-soni-founder-echopulse-media.jpg"
                  alt="Lakshya Soni, founder of EchoPulse Media"
                  width={FOUNDER_PHOTO.width}
                  height={FOUNDER_PHOTO.height}
                  className="au-photo"
                  sizes="(max-width: 900px) 92vw, 440px"
                  preload
                />
                <figcaption className="au-photo-cap">
                  <span className="au-photo-name">Lakshya Soni</span>
                  <span className="au-photo-role">Founder, EchoPulse Media. Bhopal, India.</span>
                </figcaption>
              </figure>
            </div>

            <ul className="au-stats" aria-label="Lakshya Soni in numbers">
              {HERO_STATS.map((s) => (
                <li key={s.label}>
                  <span className="au-stat-v">{s.value}</span>
                  <span className="au-stat-l">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Proof ────────────────────────────────────────── */}
        <section className="au-ink" aria-labelledby="results-heading">
          <div className="au-wrap">
            <div className="au-head">
              <h2 id="results-heading" className="au-h2">
                Real clients, <span className="au-o">real numbers.</span>
              </h2>
              <p className="au-sub">Three clients Lakshya&apos;s team works for. Every figure comes from the client&apos;s own data or is labelled as an estimate.</p>
            </div>

            <div className="au-proof">
              <article className="au-proof-main">
                <div className="au-proof-top">
                  <h3 className="au-h3">MagicBNB</h3>
                  <span className="au-pill">Google Search Console</span>
                </div>
                <p className="au-big">
                  5.8 <span className="au-big-to">to</span> <span className="au-o">4,803</span>
                </p>
                <p className="au-big-l">Average daily Google search impressions, April 2026 against 1 to 16 November 2026.</p>

                <div className="au-chart-wrap">
                  <table className="au-chart">
                    <caption>MagicBNB average daily Google search impressions by month (Google Search Console, read 19 November 2026)</caption>
                    <thead>
                      <tr>
                        <th scope="col">Month</th>
                        <th scope="col">Impressions a day</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MAGICBNB_MONTHS.map((m) => (
                        <tr key={m.month}>
                          <th scope="row">
                            <span className="au-m-long">{m.month}</span>
                            <span className="au-m-short" aria-hidden="true">{m.short}</span>
                          </th>
                          <td>
                            <span className="au-bar-track" aria-hidden="true">
                              <span
                                className="au-bar"
                                style={{ width: `${Math.max((m.daily / MAGICBNB_MAX) * 100, 0.8)}%` }}
                              />
                            </span>
                            <span className="au-bar-v">{fmt(m.daily)}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="au-proof-sec">
                  <strong>+220% sessions</strong> in the 90 days to 16 November 2026 against the 90 days before (6,819 against 2,129).
                </p>
                <p className="au-note-ink">
                  One client, not a typical result. Impressions are not clicks: the click-through rate was 0.44 percent from 18
                  August to 16 November 2026, and the result comes from the whole marketing system (a rebuilt site, the
                  articles, social and ads), not the writing alone.{' '}
                  <Link href="/case-studies/magicbnb-seo-aeo">The case study</Link> has the export and what is still not working.
                </p>
              </article>

              <div className="au-proof-side">
                <article className="au-proof-card">
                  <h3 className="au-h3">Whites &amp; Brights</h3>
                  <p className="au-mid">
                    <span className="au-o">$3,400+</span> saved
                  </p>
                  <p className="au-card-p">
                    More than $3,400 saved in running costs and losses, by EchoPulse&apos;s estimate with the client. One
                    operating system for every outlet of a laundry chain in Patna, plus the website and marketing.
                  </p>
                  <Link href="/case-studies/whites-and-brights-operating-system" className="au-more">
                    Read the case study {ARROW}
                  </Link>
                </article>

                <article className="au-proof-card">
                  <h3 className="au-h3">Working With God</h3>
                  <p className="au-mid">A new website</p>
                  <p className="au-card-p">
                    EchoPulse replaced the website for Working With God, the coaching practice of Dr. Eliyahu Lotzar, and
                    moved it to its own site. No traffic figures are claimed.
                  </p>
                  <Link href="/case-studies/working-with-god-rebuild" className="au-more">
                    Read the case study {ARROW}
                  </Link>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ── Timeline ─────────────────────────────────────── */}
        <section className="au-sec" aria-labelledby="path-heading">
          <div className="au-wrap au-split">
            <div className="au-head au-sticky">
              <h2 id="path-heading" className="au-h2">
                How Lakshya got here, <span className="au-o">step by step.</span>
              </h2>
              <p className="au-sub">From the editing desk to running the whole marketing system for clients.</p>
            </div>
            <ol className="au-timeline">
              {TIMELINE.map((t) => (
                <li key={t.title}>
                  <span className="au-when">{t.when}</span>
                  <h3 className="au-h3">{t.title}</h3>
                  <p>{t.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── What Lakshya does now ────────────────────────── */}
        <section className="au-sec au-sec-tight" aria-labelledby="now-heading">
          <div className="au-wrap">
            <div className="au-head">
              <h2 id="now-heading" className="au-h2">
                What Lakshya does now, <span className="au-o">by hand.</span>
              </h2>
              <p className="au-sub">
                The same person builds the website, cuts the videos and writes the articles. Through{' '}
                <Link href="/">EchoPulse Media</Link>, that work is run for clients every week.
              </p>
            </div>
            <ul className="au-now">
              {NOW.map((c) => (
                <li key={c.n}>
                  <span className="au-n" aria-hidden="true">{c.n}</span>
                  <h3 className="au-h3">{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Facts ────────────────────────────────────────── */}
        <section className="au-sec au-sec-tight" aria-labelledby="facts-heading">
          <div className="au-wrap au-split">
            <div className="au-head">
              <h2 id="facts-heading" className="au-h2">
                Lakshya Soni <span className="au-o">at a glance.</span>
              </h2>
              <p className="au-sub">
                This is the Lakshya Soni who founded EchoPulse Media. Lakshya is not connected to other people or companies
                of the same name. For the company, see <Link href="/what-is-echopulse-media">what EchoPulse Media is</Link>.
              </p>
            </div>
            <div className="au-card">
              <table className="au-facts">
                <tbody>
                  {FACTS.map((f) => (
                    <tr key={f.label}>
                      <th scope="row">{f.label}</th>
                      <td>{f.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── Where to see the work ────────────────────────── */}
        <section className="au-sec au-sec-tight" aria-labelledby="work-heading">
          <div className="au-wrap">
            <div className="au-head">
              <h2 id="work-heading" className="au-h2">
                See the work <span className="au-o">for yourself.</span>
              </h2>
            </div>
            <ul className="au-links">
              {WORK_LINKS.map((w) => (
                <li key={w.href}>
                  <Link href={w.href}>
                    <span className="au-link-t">{w.title}</span>
                    <span className="au-link-n">{w.note}</span>
                    <span className="au-link-a">{ARROW}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Closing CTA ──────────────────────────────────── */}
        <section className="au-sec au-cta-sec" id={BOOK_CALL_ANCHOR.slice(1)} aria-labelledby="cta-heading">
          <div className="au-wrap">
            <div className="au-cta">
              <div className="au-cta-copy">
                <h2 id="cta-heading" className="au-h2">
                  Book a call with EchoPulse. <span className="au-o">Talk to Lakshya.</span>
                </h2>
                <p>
                  15 minutes with Lakshya, the founder. You get the first three things to fix on your site and posts,
                  whether or not you hire EchoPulse.
                </p>
              </div>
              <div className="au-cta-actions">
                <ICPBookButton label={BOOK_CALL_LABEL} location="author_page" accent={ACCENT} size="lg" fullWidthMobile />
                <p className="au-cta-alt">
                  Or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </p>
                <Link href="/about" className="au-cta-alt au-cta-link">About EchoPulse Media</Link>
              </div>
            </div>
          </div>
        </section>

        <style>{`
          .au-page { background: #F2EEE7; color: #0C0C0B; font-family: Inter, sans-serif; overflow-x: clip; }
          .au-wrap { max-width: 1180px; margin: 0 auto; padding: 0 40px; }
          .au-page p, .au-page li, .au-page td { line-height: 1.65; color: #4A4740; font-size: 16px; }
          .au-page a { color: #0C0C0B; font-weight: 600; text-decoration: underline; text-decoration-color: ${ACCENT}; text-decoration-thickness: 1.5px; text-underline-offset: 3px; overflow-wrap: anywhere; }
          .au-page a:hover { color: ${ACCENT}; }
          .au-o { color: #C9440F; }
          .au-ink .au-o { color: ${ACCENT}; }

          .au-h1 { font-size: clamp(40px, 5vw, 68px); font-weight: 900; letter-spacing: -0.045em; line-height: 0.98; margin: 0 0 28px; text-wrap: balance; }
          .au-h2 { font-size: clamp(30px, 3.8vw, 48px); font-weight: 900; letter-spacing: -0.04em; line-height: 1.04; margin: 0; text-wrap: balance; }
          .au-h3 { font-size: 19px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.25; margin: 0; color: #0C0C0B; }
          .au-ink .au-h3, .au-cta .au-h3 { color: #F2EEE7; }
          .au-head { max-width: 720px; margin-bottom: 44px; }
          .au-sub { font-size: 17.5px !important; margin: 18px 0 0; color: #55524B !important; }

          /* Hero */
          .au-hero { padding: 132px 0 72px; }
          .au-crumb { display: flex; flex-wrap: wrap; gap: 10px; font-size: 13px; color: #A8A49B; margin-bottom: 40px; }
          .au-crumb a { color: #6E6B63 !important; text-decoration: none !important; font-weight: 500 !important; }
          .au-crumb a:hover { color: #0C0C0B !important; }
          .au-hero-grid { display: grid; grid-template-columns: minmax(0, 1fr) 420px; gap: 72px; align-items: center; }
          .au-lede { font-size: 19px !important; color: #2E2C28 !important; line-height: 1.6 !important; max-width: 620px; margin: 0 0 34px; }
          .au-hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
          .au-btn-ghost { display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 28px; border-radius: 100px; border: 1px solid rgba(12,12,11,0.16); background: rgba(255,255,255,0.55); font-size: 15px; text-decoration: none !important; transition: background .25s, color .25s, border-color .25s; }
          .au-btn-ghost:hover { background: #0C0C0B; color: #F2EEE7 !important; border-color: #0C0C0B; }

          .au-photo-card { position: relative; margin: 0; border-radius: 28px; overflow: hidden; background: #0C0C0B; box-shadow: 0 24px 60px rgba(12,12,11,0.14); }
          .au-photo { display: block; width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; object-position: 48% 55%; }
          .au-photo-cap { position: absolute; left: 14px; right: 14px; bottom: 14px; display: flex; flex-direction: column; gap: 2px; padding: 14px 18px; border-radius: 18px; background: rgba(255,255,255,0.78); backdrop-filter: blur(16px) saturate(160%); -webkit-backdrop-filter: blur(16px) saturate(160%); border: 1px solid rgba(255,255,255,0.9); }
          .au-photo-name { font-size: 16px; font-weight: 800; letter-spacing: -0.02em; color: #0C0C0B; }
          .au-photo-role { font-size: 13px; color: #55524B; }

          .au-stats { list-style: none; padding: 0; margin: 64px 0 0; display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid rgba(255,255,255,0.9); border-radius: 24px; background: rgba(255,255,255,0.55); backdrop-filter: blur(20px) saturate(180%); -webkit-backdrop-filter: blur(20px) saturate(180%); box-shadow: 0 8px 32px rgba(12,12,11,0.05); }
          .au-stats li { display: flex; flex-direction: column; gap: 4px; padding: 24px 28px; }
          .au-stats li + li { border-left: 1px solid rgba(12,12,11,0.08); }
          .au-stat-v { font-size: 38px; font-weight: 900; letter-spacing: -0.04em; line-height: 1; color: #0C0C0B; }
          .au-stats li:first-child .au-stat-v { color: ${ACCENT}; }
          .au-stat-l { font-size: 14px; line-height: 1.4; color: #6E6B63; }

          /* Ink proof */
          .au-ink { background: #0C0C0B; color: #F2EEE7; padding: 112px 0; }
          .au-ink .au-sub { color: rgba(242,238,231,0.66) !important; }
          .au-ink a { color: #F2EEE7; }
          .au-proof { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); gap: 20px; }
          .au-proof-main, .au-proof-card { border-radius: 24px; background: #171715; border: 1px solid rgba(242,238,231,0.08); }
          .au-proof-main { padding: 36px; }
          .au-proof-side { display: grid; gap: 20px; }
          .au-proof-card { padding: 30px; display: flex; flex-direction: column; }
          .au-proof-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
          .au-pill { font-size: 12px; font-weight: 700; padding: 6px 12px; border-radius: 100px; background: ${ACCENT}; color: #fff; }
          .au-big { font-size: clamp(48px, 6vw, 84px) !important; font-weight: 900; letter-spacing: -0.05em; line-height: 1 !important; color: #F2EEE7 !important; margin: 26px 0 10px; font-variant-numeric: tabular-nums; }
          .au-big-to { font-size: 0.4em; font-weight: 700; letter-spacing: -0.01em; color: rgba(242,238,231,0.5); vertical-align: middle; }
          .au-big-l { font-size: 15px !important; color: rgba(242,238,231,0.7) !important; margin: 0 0 28px; }
          .au-chart-wrap { border-top: 1px solid rgba(242,238,231,0.1); padding-top: 18px; }
          .au-chart { width: 100%; border-collapse: collapse; }
          .au-chart caption { text-align: left; font-size: 12.5px; color: rgba(242,238,231,0.5); padding: 0 0 12px; line-height: 1.5; }
          .au-chart thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
          .au-chart th, .au-chart td { padding: 5px 0; vertical-align: middle; }
          .au-chart tbody th { width: 112px; text-align: left; font-size: 13px; font-weight: 600; color: rgba(242,238,231,0.72); padding-right: 14px; white-space: nowrap; }
          .au-m-short { display: none; }
          .au-chart td { display: flex; align-items: center; gap: 12px; color: #F2EEE7 !important; }
          .au-bar-track { flex: 1 1 auto; height: 10px; border-radius: 100px; background: rgba(242,238,231,0.07); overflow: hidden; }
          .au-bar { display: block; height: 100%; border-radius: 100px; background: rgba(242,238,231,0.42); }
          .au-chart tbody tr:last-child .au-bar { background: ${ACCENT}; }
          .au-bar-v { flex: 0 0 64px; text-align: right; font-size: 13.5px; font-weight: 800; font-variant-numeric: tabular-nums; color: #F2EEE7; }
          .au-proof-sec { margin: 26px 0 0; font-size: 15.5px !important; color: rgba(242,238,231,0.78) !important; }
          .au-proof-sec strong { color: #F2EEE7; font-weight: 800; }
          .au-note-ink { margin: 12px 0 0; font-size: 13.5px !important; color: rgba(242,238,231,0.5) !important; line-height: 1.6 !important; }
          .au-mid { font-size: 40px !important; font-weight: 900; letter-spacing: -0.04em; line-height: 1.05 !important; color: #F2EEE7 !important; margin: 18px 0 12px; }
          .au-card-p { font-size: 15px !important; color: rgba(242,238,231,0.7) !important; margin: 0 0 22px; }
          .au-more { margin-top: auto; display: inline-flex; align-items: center; gap: 8px; font-size: 14.5px; text-decoration: none !important; color: #F2EEE7 !important; }
          .au-more svg { color: ${ACCENT}; transition: transform .25s; }
          .au-more:hover svg { transform: translateX(3px); }

          /* Cream sections */
          .au-sec { padding: 112px 0; }
          .au-sec-tight { padding-top: 0; }
          .au-split { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 72px; align-items: start; }
          .au-sticky { position: sticky; top: 120px; }

          .au-timeline { list-style: none; margin: 0; padding: 0; position: relative; }
          .au-timeline::before { content: ''; position: absolute; left: 7px; top: 10px; bottom: 10px; width: 2px; background: rgba(12,12,11,0.1); }
          .au-timeline li { position: relative; padding: 0 0 40px 44px; }
          .au-timeline li:last-child { padding-bottom: 0; }
          .au-timeline li::before { content: ''; position: absolute; left: 0; top: 4px; width: 16px; height: 16px; border-radius: 50%; background: #F2EEE7; border: 2px solid #0C0C0B; box-sizing: border-box; }
          .au-timeline li:last-child::before { background: ${ACCENT}; border-color: ${ACCENT}; }
          .au-when { display: block; font-size: 14px; font-weight: 800; color: #C9440F; margin-bottom: 6px; }
          .au-timeline p { margin: 8px 0 0; }

          .au-now { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
          .au-now li { display: flex; flex-direction: column; gap: 12px; padding: 28px; border-radius: 24px; background: rgba(255,255,255,0.62); border: 1px solid rgba(255,255,255,0.9); box-shadow: 0 6px 24px rgba(12,12,11,0.04); }
          .au-now p { margin: 0; font-size: 15px !important; }
          .au-n { font-size: 13px; font-weight: 800; color: #C9440F; font-variant-numeric: tabular-nums; }

          .au-card { border-radius: 24px; background: rgba(255,255,255,0.62); border: 1px solid rgba(255,255,255,0.9); box-shadow: 0 6px 24px rgba(12,12,11,0.04); padding: 8px 28px; }
          .au-facts { width: 100%; border-collapse: collapse; text-align: left; }
          .au-facts th, .au-facts td { padding: 16px 0; border-bottom: 1px solid rgba(12,12,11,0.08); font-size: 15px !important; vertical-align: top; line-height: 1.55 !important; }
          .au-facts tr:last-child th, .au-facts tr:last-child td { border-bottom: none; }
          .au-facts th { font-weight: 700; color: #0C0C0B; width: 170px; padding-right: 24px; }

          .au-links { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
          .au-links a { position: relative; display: flex; flex-direction: column; gap: 4px; height: 100%; box-sizing: border-box; padding: 22px 56px 22px 24px; border-radius: 20px; background: rgba(255,255,255,0.62); border: 1px solid rgba(255,255,255,0.9); text-decoration: none !important; transition: background .25s, transform .25s; }
          .au-links a:hover { background: #fff; transform: translateY(-2px); color: #0C0C0B !important; }
          .au-link-t { font-size: 17px; font-weight: 800; letter-spacing: -0.02em; }
          .au-link-n { font-size: 14px; font-weight: 500; color: #6E6B63; line-height: 1.45; }
          .au-link-a { position: absolute; right: 22px; top: 50%; transform: translateY(-50%); color: ${ACCENT}; }

          .au-cta-sec { padding-bottom: 128px; }
          .au-cta { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 48px; align-items: center; padding: 64px; border-radius: 32px; background: #0C0C0B; color: #F2EEE7; }
          .au-cta .au-o { color: ${ACCENT}; }
          .au-cta-copy p { margin: 18px 0 0; color: rgba(242,238,231,0.72) !important; font-size: 17px !important; max-width: 520px; }
          .au-cta-actions { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
          .au-cta-alt { margin: 0; font-size: 14.5px !important; color: rgba(242,238,231,0.66) !important; }
          .au-cta a { color: #F2EEE7; }
          .au-cta-link { font-weight: 600; }

          @media (max-width: 1080px) {
            .au-now { grid-template-columns: repeat(2, 1fr); }
            .au-links { grid-template-columns: repeat(2, 1fr); }
          }
          @media (max-width: 900px) {
            .au-wrap { padding: 0 24px; }
            .au-hero { padding: 112px 0 56px; }
            .au-hero-grid { grid-template-columns: 1fr; gap: 36px; }
            .au-photo-card { max-width: 440px; }
            .au-stats { grid-template-columns: repeat(2, 1fr); margin-top: 40px; }
            .au-stats li:nth-child(3) { border-left: none; }
            .au-stats li:nth-child(n+3) { border-top: 1px solid rgba(12,12,11,0.08); }
            .au-ink, .au-sec { padding: 80px 0; }
            .au-sec-tight { padding-top: 0; }
            .au-proof { grid-template-columns: 1fr; }
            .au-split { grid-template-columns: 1fr; gap: 0; }
            .au-sticky { position: static; }
            .au-cta { grid-template-columns: 1fr; padding: 44px 32px; gap: 28px; }
          }
          @media (max-width: 640px) {
            .au-wrap { padding: 0 16px; }
            .au-hero { padding: 100px 0 48px; }
            .au-crumb { margin-bottom: 28px; }
            .au-h1 { font-size: 40px; line-height: 1.02; margin-bottom: 20px; }
            .au-h2 { font-size: 31px; line-height: 1.08; }
            .au-head { margin-bottom: 32px; }
            .au-sub { font-size: 16px !important; }
            .au-lede { font-size: 17px !important; margin-bottom: 28px; }
            .au-hero-actions { flex-direction: column; align-items: stretch; }
            .au-btn-ghost { width: 100%; box-sizing: border-box; }
            .au-photo-card { max-width: none; border-radius: 24px; }
            .au-photo { aspect-ratio: 1 / 1; object-position: 46% 58%; }
            .au-stats li { padding: 18px 18px; }
            .au-stat-v { font-size: 30px; }
            .au-stat-l { font-size: 13px; }
            .au-ink, .au-sec { padding: 64px 0; }
            .au-sec-tight { padding-top: 0; }
            .au-proof-main { padding: 24px 20px; }
            .au-proof-card { padding: 24px 20px; }
            .au-mid { font-size: 34px !important; }
            .au-chart tbody th { width: 76px; padding-right: 10px; }
            .au-m-long { display: none; }
            .au-m-short { display: inline; }
            .au-bar-v { flex-basis: 56px; font-size: 12.5px; }
            .au-chart td { gap: 8px; }
            .au-now { grid-template-columns: 1fr; gap: 12px; }
            .au-now li { padding: 22px 20px; }
            .au-card { padding: 4px 20px; }
            .au-facts, .au-facts tbody, .au-facts tr, .au-facts th, .au-facts td { display: block; width: auto; }
            .au-facts tr { padding: 14px 0; border-bottom: 1px solid rgba(12,12,11,0.08); }
            .au-facts tr:last-child { border-bottom: none; }
            .au-facts th { padding: 0 0 4px; border-bottom: none; font-size: 12px !important; letter-spacing: 0.4px; text-transform: uppercase; color: #8A857B; }
            .au-facts td { padding: 0; border-bottom: none; font-size: 15.5px !important; }
            .au-links { grid-template-columns: 1fr; gap: 10px; }
            .au-links a { padding: 18px 52px 18px 20px; }
            .au-cta-sec { padding-bottom: 88px; }
            .au-cta { padding: 36px 22px; border-radius: 24px; }
            .au-cta-actions { align-items: stretch; }
          }
        `}</style>
      </main>

      <Footer />
    </>
  );
}
