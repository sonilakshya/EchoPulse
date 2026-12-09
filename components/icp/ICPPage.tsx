import Link from '@/components/IntentLink';
import Nav, { type NavLink } from '@/components/Nav';
import Footer from '@/components/Footer';
import ICPPricing from './ICPPricing';
import GuidesSection from '@/components/GuidesSection';
import NicheLinks from '@/components/niche/NicheLinks';
import VideoHero, { type HeroClip } from '@/components/service-visuals/VideoHero';
import type { Guide } from '@/lib/blogLinks';
import { type IcpData, icpFaq, icpPriceSentence } from '@/lib/icpData';
import { type VideoEntry } from '@/lib/videos';
import { BOOK_CALL_LABEL_LONG } from '@/lib/links';
import { PILOT } from '@/lib/pricing';
import Reveal from './Reveal';
import ICPBookButton from './ICPBookButton';
import ICPFaq from './ICPFaq';
import ICPWork from './ICPWork';
import ICPHeroDevice from './ICPHeroDevice';
import ICPAuthority from './ICPAuthority';
import { FUNNEL_CSS, CHECK_PATH, ARROW_PATH } from './funnelStyles';
import { PAGES_UPDATED_LABEL, PAGES_UPDATED_ISO } from '@/lib/siteMeta';

// On-page nav for the ICP variant. All same-page anchors.
const ICP_NAV_LINKS: NavLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'How it works', href: '#how' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];
const ICP_SECTION_IDS = ['work', 'how', 'pricing', 'faq'];

// Three short facts under the hero ask, each promised in lib/pricing.ts.
const HERO_PROOF = ['48-hour turnaround', 'Month to month', 'Lakshya reviews every piece'];


/** Four reasons, each one a fact a buyer can check. */
const WHY = [
  { t: 'You work with Lakshya directly', d: 'Lakshya Soni, the founder, plans your content, joins your calls and signs off on every piece. Shaurya leads design. No account manager in between.' },
  { t: 'Edits back in 48 hours', d: 'Short-form edits come back within 48 hours and are redone until you would post them under your own name.' },
  { t: 'Try it before a monthly plan', d: `Start with 2 free edits from footage you already have, then a ${PILOT.priceLabel} 14-day Pilot. Monthly plans are month to month.` },
  { t: 'You keep everything', d: 'Every video, post, blog and page we make is yours, whether or not you continue.' },
];

/** Proof: the two clients we can name, facts from their case studies. */
const PROOF = [
  {
    client: 'MagicBNB',
    what: 'Short-term rental analytics software',
    did: 'We rebuilt the site, planned and wrote the article library, ran the founder videos and the ads, and set up the tracking.',
    result: 'Average daily Google impressions went from 5.8 in April 2026 to 4,803 from 1 to 16 November 2026 (Google Search Console). One client, not a typical result.',
    href: '/case-studies/magicbnb-seo-aeo',
    link: 'Read the MagicBNB case study',
  },
  {
    client: 'Whites & Brights',
    what: 'Laundry and dry-cleaning chain, Patna, India',
    did: 'We designed and built the operating system the outlets run on and the Android app customers order from, and we run their AI-driven marketing.',
    result: 'The outlets run day to day on the system we built, and customers order through the app.',
    href: '/case-studies/whites-and-brights-operating-system',
    link: 'Read the Whites & Brights case study',
  },
];

function Icon({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function ICPPage({
  data,
  videos,
  guides = [],
  heroClips = [],
}: {
  data: IcpData;
  videos: VideoEntry[];
  guides?: Guide[];
  heroClips?: HeroClip[];
}) {
  const accent = data.accentColor;
  // The audience as it reads mid-sentence: "founders and operators",
  // "DTC and e-commerce brands".
  const audience = data.key === 'dtc' ? 'DTC and e-commerce brands' : data.name.toLowerCase().replace(' & ', ' and ');
  const core = data.services[0];
  const faq = icpFaq(data);

  // How it works: the same four steps everywhere; step two speaks in this
  // audience's words (from the pipeline config).
  const steps = [
    { t: 'Book a free 15-minute call', d: 'Lakshya looks at your site and your last few posts and names the first three things to fix.' },
    { t: data.pipeline.input.label, d: `${data.pipeline.input.detail}.` },
    { t: 'We make it and post it', d: 'Short-form edits come back within 48 hours. You approve, we schedule and post.' },
    { t: 'We check the numbers every week', d: 'A weekly call on what worked, what to change and what to make next.' },
  ];

  const deviceAlt = `How EchoPulse works for ${audience}: ${data.pipeline.input.label.toLowerCase()}, and EchoPulse produces ${data.pipeline.outputs
    .map((o) => o.label.toLowerCase())
    .join(', ')}.`;

  return (
    <>
      <Nav links={ICP_NAV_LINKS} sectionIds={ICP_SECTION_IDS} observeCurrentPage />

      {/* id="main": target of the layout's skip-to-content link. */}
      <main id="main" className="fn icp" style={{ ['--fn-accent' as string]: accent }}>
        {/* ── 1. HERO (ink): headline, short lede, one ask, real edits ── */}
        <section className="icp-hero fn-ink" data-dark-bg="true">
          <div aria-hidden="true" className="icp-hero-wash" style={{ background: `radial-gradient(ellipse 60% 55% at 78% 30%, ${accent}14 0%, ${accent}00 70%)` }} />
          <div className="fn-container icp-hero-grid">
            <div className="icp-hero-copy">
              <h1 className="fn-h1 icp-h1">
                {data.heroHeadline}
                {data.heroHeadlineAccent && (
                  <> <span style={{ color: accent }}>{data.heroHeadlineAccent}</span></>
                )}
              </h1>
              <p className="fn-lead icp-hero-sub">{data.heroSub}</p>
              <div className="fn-actions icp-hero-actions">
                <ICPBookButton label={BOOK_CALL_LABEL_LONG} location="icp_hero" accent={accent} className="fn-btn" />
              </div>
              <ul className="fn-proof" aria-label="What every plan includes">
                {HERO_PROOF.map((p) => (
                  <li key={p}><Icon d={CHECK_PATH} />{p}</li>
                ))}
              </ul>
            </div>
            <div className="icp-hero-visual">
              {heroClips.length >= 3 ? (
                <VideoHero
                  clips={heroClips}
                  title={`Edits we cut for ${audience}`}
                  steps={[
                    { label: data.pipeline.input.label, detail: data.pipeline.input.detail },
                    { label: 'We edit and write', detail: 'Short-form back within 48 hours' },
                    { label: 'We post it', detail: 'After you approve it' },
                  ]}
                  outputs={data.pipeline.outputs.map((o) => o.label)}
                  accent={accent}
                />
              ) : (
                <ICPHeroDevice accent={accent} alt={deviceAlt} pipeline={data.pipeline} />
              )}
            </div>
          </div>
        </section>

        {/* ── 2. THE ANSWER (cream): one self-contained paragraph an AI tool
             can quote, with the price line from lib/pricing.ts ── */}
        <section className="fn-cream icp-answer" aria-labelledby="icp-answer-h">
          <div className="fn-container icp-answer-in">
            <h2 id="icp-answer-h" className="icp-answer-h">What does EchoPulse Media do for {audience}?</h2>
            <div>
              <p className="icp-answer-p">{data.answer} {icpPriceSentence()}</p>
              <p className="icp-answer-links">
                <Link href={`/services/${core.slug}`} className="fn-textlink">How {core.name.toLowerCase().replace(/linkedin/g, 'LinkedIn').replace(/\bseo\b/g, 'SEO').replace(/\bai\b/g, 'AI')} works</Link>
                <Link href="/pricing" className="fn-textlink">See every plan</Link>
                <Link href="/case-studies" className="fn-textlink">Case studies</Link>
                {core.slug !== 'seo-aeo' && (
                  <Link href="/services/seo-aeo" className="fn-textlink">How we get you found on Google and AI</Link>
                )}
              </p>
            </div>
          </div>
        </section>

        {/* ── 3. WHAT YOU GET (paper): outcomes as cards, services as links ── */}
        <section className="fn-section fn-paper icp-get" aria-labelledby="icp-get-h">
          <div className="fn-container">
            <Reveal className="fn-head">
              <h2 id="icp-get-h" className="fn-h2">What {audience} get, <span style={{ color: accent }}>and what it does.</span></h2>
            </Reveal>
            <ul className="icp-get-grid">
              {data.deliverables.map((d) => (
                <li key={d.title} className="icp-get-card">
                  <h3 className="icp-get-t">{d.title}</h3>
                  <p className="icp-get-d">{d.desc}</p>
                </li>
              ))}
            </ul>
            <div className="icp-svc">
              <p className="icp-svc-label">How each part works:</p>
              <ul className="icp-svc-chips">
                {data.services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="icp-chip">{s.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── 4. HOW IT WORKS (ink): four steps, then the ask ── */}
        <section id="how" className="fn-section fn-ink" data-dark-bg="true" aria-labelledby="icp-how-h">
          <div className="fn-container">
            <Reveal className="fn-head">
              <h2 id="icp-how-h" className="fn-h2">How it works for {audience}, <span style={{ color: accent }}>start to first post.</span></h2>
            </Reveal>
            <ol className="icp-steps">
              {steps.map((s, i) => (
                <li key={s.t} className="icp-step">
                  <span className="icp-step-n" aria-hidden="true">{i + 1}</span>
                  <h3 className="icp-step-t">{s.t}</h3>
                  <p className="icp-step-d">{s.d}</p>
                </li>
              ))}
            </ol>
            <div className="icp-mid-ask">
              <p className="icp-mid-ask-text">
                <strong>Want this running for you?</strong> 15 minutes with Lakshya. You get the first three things to fix on your site and posts, whether or not you hire us.
              </p>
              <ICPBookButton label={BOOK_CALL_LABEL_LONG} location="icp_mid" accent={accent} className="fn-btn" />
            </div>
          </div>
        </section>

        {/* ── 5. WORK (ink): this audience's own edits first ── */}
        <section id="work" className="fn-ink icp-work" data-dark-bg="true" aria-labelledby="icp-work-h">
          <div className="fn-container icp-work-head">
            <h2 id="icp-work-h" className="fn-h2">
              More edits we cut for <span style={{ color: accent }}>{audience}</span>.
            </h2>
          </div>
          {videos.length > 0 ? (
            <ICPWork videos={videos} accent={accent} />
          ) : (
            <div className="fn-container">
              <div className="icp-work-placeholder">
                We have not published work for this segment yet.{' '}
                <Link href="/work" style={{ color: accent, fontWeight: 700 }}>See all our work</Link>.
              </div>
            </div>
          )}
          {data.resource && (
            <div className="fn-container">
              <p className="icp-work-resource">
                {data.resource.text}{' '}
                <Link href={data.resource.href} style={{ color: accent }}>{data.resource.linkLabel}</Link>
              </p>
            </div>
          )}
        </section>

        {/* ── 6. PROOF (cream): the two clients we can name, right after the work ── */}
        <section className="fn-section fn-cream" aria-labelledby="icp-proof-h">
          <div className="fn-container">
            <Reveal className="fn-head">
              <h2 id="icp-proof-h" className="fn-h2">What we built <span style={{ color: accent }}>for real clients.</span></h2>
            </Reveal>
            <div className="icp-proof">
              {PROOF.map((p) => (
                <article key={p.client} className="icp-proof-card" aria-labelledby={`icp-proof-${p.client.replace(/\W+/g, '')}`}>
                  <h3 id={`icp-proof-${p.client.replace(/\W+/g, '')}`} className="icp-proof-client">{p.client}</h3>
                  <p className="icp-proof-what">{p.what}</p>
                  <p className="icp-proof-did">{p.did}</p>
                  <p className="icp-proof-result">{p.result}</p>
                  <Link href={p.href} className="icp-proof-link">
                    {p.link} <Icon d={ARROW_PATH} size={14} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. EDUCATION (paper): the case for this audience, sourced ── */}
        <ICPAuthority
          data={data.authority}
          accent={accent}
          footer={
            data.founderStory ? (
              <div className="icp-founder">
                <h3 className="fn-h3 icp-founder-h">{data.founderStory.heading}</h3>
                <div>
                  <p className="fn-body icp-founder-p">{data.founderStory.body}</p>
                  <Link href={data.founderStory.href} className="fn-textlink">
                    {data.founderStory.linkLabel}
                  </Link>
                </div>
              </div>
            ) : null
          }
        />

        {/* ── 8. WHY ECHOPULSE (cream): four checkable reasons ── */}
        <section className="fn-section fn-cream" aria-labelledby="icp-why-h">
          <div className="fn-container">
            <Reveal className="fn-head">
              <h2 id="icp-why-h" className="fn-h2">Why {audience} pick <span style={{ color: accent }}>EchoPulse Media.</span></h2>
            </Reveal>
            <ul className="icp-why">
              {WHY.map((w) => (
                <li key={w.t} className="icp-why-card">
                  <span className="icp-why-mark" aria-hidden="true"><Icon d={CHECK_PATH} size={14} /></span>
                  <h3 className="icp-why-t">{w.t}</h3>
                  <p className="icp-why-d">{w.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── 9. PRICING: compact cards; the full scope is on /pricing ── */}
        <section id="pricing" className="icp-pricing-wrap">
          <ICPPricing cards={data.planCards} />
        </section>

        {/* ── 10. FAQ (cream): pricing question first; same list as the
             FAQPage JSON-LD in app/[icp]/page.tsx ── */}
        <section id="faq" className="fn-section fn-cream" aria-labelledby="icp-faq-h">
          <div className="fn-container fn-split">
            <Reveal className="fn-split-sticky">
              <h2 id="icp-faq-h" className="fn-h2">Questions {audience} <span style={{ color: accent }}>ask before booking.</span></h2>
            </Reveal>
            <ICPFaq faq={faq} accent={accent} />
          </div>
        </section>

        {/* ── 11. FINAL ASK (ink): one button ── */}
        <section className="fn-section fn-ink icp-final" data-dark-bg="true">
          <div aria-hidden="true" className="icp-hero-wash" style={{ background: `radial-gradient(ellipse 55% 60% at 50% 45%, ${accent}12 0%, ${accent}00 70%)` }} />
          <div className="fn-container fn-final">
            <Reveal>
              <h2 className="fn-h2">Ready to stop doing it all yourself?</h2>
              <p className="fn-lead">
                15 minutes with Lakshya, the founder. Lakshya looks at your site and your last few posts and names the first three things to fix.
              </p>
              <div className="fn-actions">
                <ICPBookButton label={BOOK_CALL_LABEL_LONG} location="icp_final" accent={accent} className="fn-btn" />
              </div>
              <p className="fn-byline">
                Written and reviewed by <Link href="/about/lakshya-soni">Lakshya Soni</Link>, founder. Last updated{' '}
                <time dateTime={PAGES_UPDATED_ISO}>{PAGES_UPDATED_LABEL}</time>.
              </p>
            </Reveal>
          </div>
        </section>
        {/* ── 12. GUIDES (cream, light so it does not run into the ink final ask) ── */}
        <GuidesSection
          heading={`Guides for ${audience}`}
          intro="Pricing guides, comparisons and how-tos we wrote for this audience."
          guides={guides}
        />

        {/* ── 13. BY SERVICE ── */}
        <NicheLinks mode="icp" value={data.key} />

      </main>

      <Footer />

      <style>{FUNNEL_CSS}</style>
      <style>{`
        /* Hero */
        .icp-hero { position: relative; overflow: hidden; padding: 148px 0 72px; }
        .icp-hero-wash { position: absolute; inset: 0; pointer-events: none; }
        .icp-hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 56px; align-items: center; }
        .icp-h1 { max-width: 14ch; }
        .icp-hero-sub { margin-top: 24px; margin-bottom: 32px; max-width: 34em; }
        .icp-hero-visual { width: 100%; max-width: 460px; justify-self: end; }

        /* Answer band */
        .icp-answer { padding: 72px 0; border-bottom: 1px solid var(--fn-line); }
        .icp-answer-in { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 16px 64px; align-items: start; }
        .icp-answer-h { margin: 0; font-size: 24px; line-height: 1.25; font-weight: 800; letter-spacing: -0.02em; text-wrap: balance; }
        .icp-answer-p { margin: 0; font-size: 18px; line-height: 1.65; color: var(--fn-text); max-width: 66ch; }
        .icp-answer-links { margin: 12px 0 0; display: flex; flex-wrap: wrap; gap: 0 24px; }
        .icp-answer-links .fn-textlink { text-decoration-color: color-mix(in srgb, var(--fn-accent) 60%, transparent); text-decoration-thickness: 1.5px; font-weight: 700; }

        /* What you get */
        .icp-get-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        /* Subgrid: titles and descriptions share rows across a row of cards,
           so the descriptions start on the same line. */
        .icp-get-card { display: grid; grid-row: span 2; grid-template-rows: subgrid; row-gap: 8px; align-content: start; padding: 28px 24px; border-radius: 18px; background: #fff; border: 1px solid var(--fn-line); }
        .icp-get-t { margin: 0; font-size: 18px; line-height: 1.3; font-weight: 800; letter-spacing: -0.015em; }
        .icp-get-d { margin: 0; font-size: 15px; line-height: 1.6; color: var(--fn-text); }
        .icp-svc { margin-top: 28px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; }
        .icp-svc-label { margin: 0; font-size: 15px; font-weight: 700; color: var(--fn-ink); }
        .icp-svc-chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
        .icp-chip { display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--fn-line); background: #fff; font-size: 14px; font-weight: 600; color: var(--fn-ink); text-decoration: none; transition: border-color .2s ease, transform .2s cubic-bezier(.16,1,.3,1); }
        .icp-chip:focus-visible { outline: 3px solid var(--fn-accent); outline-offset: 2px; }

        /* How it works */
        .icp-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
        .icp-step { padding: 28px 24px; border-radius: 18px; border: 1px solid var(--fn-line-dark); background: rgba(255,255,255,0.035); }
        .icp-step-n { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--fn-accent); color: #0C0C0B; font-size: 14px; font-weight: 800; }
        .icp-step-t { margin: 16px 0 0; font-size: 18px; line-height: 1.3; font-weight: 800; letter-spacing: -0.015em; color: #F2EEE7; }
        .icp-step-d { margin: 8px 0 0; font-size: 15px; line-height: 1.6; color: rgba(242,238,231,0.68); }
        .icp-mid-ask { margin-top: 40px; padding: 28px 32px; border-radius: 18px; border: 1px solid rgba(242,238,231,0.14); background: rgba(255,255,255,0.035); display: flex; align-items: center; justify-content: space-between; gap: 20px 40px; flex-wrap: wrap; }
        .icp-mid-ask-text { margin: 0; font-size: 17px; line-height: 1.55; color: rgba(242,238,231,0.72); max-width: 52ch; }
        .icp-mid-ask-text strong { color: #F2EEE7; display: block; font-size: 20px; margin-bottom: 4px; letter-spacing: -0.01em; }

        /* Work strip */
        .icp-work { padding: 8px 0 96px; scroll-margin-top: 96px; }
        .icp-work-head { margin-bottom: 32px; }
        .icp-work .icp-rail { padding-left: max(56px, calc((100vw - 1088px) / 2)) !important; padding-right: max(56px, calc((100vw - 1088px) / 2)) !important; }
        .icp-work-resource { margin: 16px 0 0; text-align: center; font-size: 15px; line-height: 1.6; color: rgba(242,238,231,0.66); }
        .icp-work-resource a { font-weight: 700; text-decoration: underline; text-underline-offset: 4px; display: inline-flex; min-height: 44px; align-items: center; }
        .icp-work-placeholder { border: 1px dashed rgba(242,238,231,0.25); border-radius: 16px; padding: 40px 28px; text-align: center; color: rgba(242,238,231,0.66); font-size: 16px; line-height: 1.65; max-width: 720px; margin: 0 auto; }

        /* Founder background, closing the education section */
        .icp-founder { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 16px 80px; margin-top: 64px; padding-top: 40px; border-top: 1px solid rgba(12,12,11,0.12); }
        .icp-founder-h { font-size: 24px; margin: 0; max-width: 20ch; }
        .icp-founder-p { margin: 0 0 8px; }

        /* Why EchoPulse */
        .icp-why { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
        .icp-why-card { padding: 28px 24px; border-radius: 18px; background: #fff; border: 1px solid var(--fn-line); }
        .icp-why-mark { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: color-mix(in srgb, var(--fn-accent) 16%, transparent); color: var(--fn-accent); }
        .icp-why-t { margin: 14px 0 0; font-size: 18px; line-height: 1.3; font-weight: 800; letter-spacing: -0.01em; }
        .icp-why-d { margin: 8px 0 0; font-size: 15px; line-height: 1.6; color: var(--fn-text); }

        /* Proof */
        .icp-proof { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .icp-proof-card { display: flex; flex-direction: column; padding: 28px 24px; border-radius: 18px; background: #fff; border: 1px solid var(--fn-line); }
        .icp-proof-client { margin: 0; font-size: 22px; font-weight: 900; letter-spacing: -0.02em; }
        .icp-proof-what { margin: 4px 0 0; font-size: 14px; color: var(--fn-muted); }
        .icp-proof-did { margin: 16px 0 0; font-size: 16px; line-height: 1.6; color: var(--fn-text); }
        .icp-proof-result { margin: 12px 0 0; padding: 14px 16px; border-radius: 12px; background: color-mix(in srgb, var(--fn-accent) 8%, transparent); font-size: 15px; line-height: 1.55; color: var(--fn-ink); font-weight: 600; }
        .icp-proof-link { margin-top: auto; padding-top: 16px; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: 15px; font-weight: 700; color: var(--fn-ink); text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--fn-accent) 60%, transparent); text-decoration-thickness: 1.5px; text-underline-offset: 5px; }
        .icp-proof-link svg { color: var(--fn-accent); transition: transform .25s cubic-bezier(.16,1,.3,1); }
        /* The link stretches over its card, so the whole card is clickable;
           the focus ring moves to the card. */
        .icp-proof-link::before { content: ''; position: absolute; inset: 0; border-radius: inherit; }
        .icp-proof-link:focus-visible { outline: none; }
        .icp-proof-card:has(.icp-proof-link:focus-visible) { outline: 3px solid var(--fn-accent); outline-offset: 3px; }

        .icp-pricing-wrap { scroll-margin-top: 96px; background: #F2EEE7; }
        .icp-final { overflow: hidden; }
        .icp-final .fn-container { position: relative; z-index: 1; }

        /* One hover system for every card on the page: a ::after layer with
           the accent border and a soft shadow fades in, and the card lifts.
           Only transform, opacity and border-color animate. Hover is off
           while Lenis is scrolling so cards do not flicker under a
           stationary pointer. */
        .icp-get-card, .icp-why-card, .icp-step, .icp-proof-card { position: relative; transition: transform .25s cubic-bezier(.16,1,.3,1); }
        .icp-get-card::after, .icp-why-card::after, .icp-step::after, .icp-proof-card::after {
          content: ''; position: absolute; inset: -1px; border-radius: inherit; pointer-events: none;
          border: 1px solid color-mix(in srgb, var(--fn-accent) 45%, transparent);
          box-shadow: 0 20px 40px -24px rgba(12,12,11,.30);
          opacity: 0; transition: opacity .25s ease;
        }
        .icp-step::after { border-color: rgba(242,238,231,.30); box-shadow: 0 20px 40px -20px rgba(0,0,0,.65); }
        /* The site swaps the system cursor for a custom dot only on a fine
           pointer; touch keeps its affordance. */
        @media (hover: hover) and (pointer: fine) {
          .icp-book-btn, .icp-faq-card, .icp-proof-card, .icp-proof-link { cursor: none; }
          :root:not(.lenis-scrolling) .icp-get-card:hover::after,
          :root:not(.lenis-scrolling) .icp-why-card:hover::after,
          :root:not(.lenis-scrolling) .icp-step:hover::after,
          :root:not(.lenis-scrolling) .icp-proof-card:hover::after { opacity: 1; }
          :root:not(.lenis-scrolling) .icp-chip:hover { border-color: var(--fn-accent); }
        }
        @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          :root:not(.lenis-scrolling) .icp-get-card:hover,
          :root:not(.lenis-scrolling) .icp-why-card:hover,
          :root:not(.lenis-scrolling) .icp-step:hover { transform: translateY(-3px); }
          :root:not(.lenis-scrolling) .icp-proof-card:hover { transform: translateY(-4px); }
          :root:not(.lenis-scrolling) .icp-proof-card:hover .icp-proof-link svg { transform: translateX(3px); }
          :root:not(.lenis-scrolling) .icp-chip:hover { transform: translateY(-1px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .icp-get-card, .icp-why-card, .icp-step, .icp-proof-card,
          .icp-get-card::after, .icp-why-card::after, .icp-step::after, .icp-proof-card::after,
          .icp-chip, .icp-proof-link svg { transition: none; }
        }

        @media (max-width: 1024px) {
          .icp-hero { padding: 132px 0 56px; }
          .icp-hero-grid { grid-template-columns: minmax(0, 1fr); gap: 40px; }
          .icp-hero-visual { justify-self: start; max-width: 460px; }
          .icp-answer-in { grid-template-columns: minmax(0, 1fr); }
          .icp-get-grid, .icp-why { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .icp-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .icp-founder { grid-template-columns: minmax(0, 1fr); }
          .icp-work .icp-rail { padding-left: 40px !important; padding-right: 40px !important; }
        }
        @media (max-width: 768px) {
          /* globals.css forces section padding on phones; the hero states its own. */
          .icp-hero { padding: 136px 0 56px !important; }
          .icp .fn-container { padding-left: 20px; padding-right: 20px; }
          .icp-h1 { font-size: 36px; letter-spacing: -0.03em !important; line-height: 1.06 !important; }
          .icp-hero-sub { font-size: 17px; line-height: 1.6; margin-top: 20px; margin-bottom: 32px; color: rgba(242,238,231,0.72); }
          .icp-hero-actions .fn-btn { width: 100%; min-height: 56px; }
          .icp-hero-grid { gap: 56px; }
          .icp-hero-visual { justify-self: stretch; max-width: none; }
          /* Phones: the tick row is the clutter; the facts live in the sections below. */
          .icp-hero .fn-proof { display: none; }
          .icp-answer { padding: 48px 0; }
          .icp-answer-h { font-size: 21px; }
          .icp-answer-p { font-size: 17px; }
          .icp-get-grid, .icp-why, .icp-steps, .icp-proof { grid-template-columns: minmax(0, 1fr); gap: 12px; }
          .icp-get-card, .icp-why-card, .icp-step, .icp-proof-card { padding: 20px; }
          .icp-work { padding: 0 0 64px !important; }
          .icp-work .icp-rail { padding-left: 20px !important; padding-right: 20px !important; }
          .icp-founder { margin-top: 48px; padding-top: 32px; }
          .icp-mid-ask { padding: 22px 20px; margin-top: 28px; }
          .icp-mid-ask .fn-btn { width: 100%; }
        }
        @media (max-width: 374px) {
          .icp-h1 { font-size: 32px; }
          .icp .fn-container { padding-left: 16px; padding-right: 16px; }
          .icp-work .icp-rail { padding-left: 16px !important; padding-right: 16px !important; }
        }
      `}</style>
    </>
  );
}
