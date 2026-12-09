import type { Metadata } from 'next';
import Link from '@/components/IntentLink';
import Image from '@/components/SiteImage';
import { ogImages } from '@/lib/ogImages';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FreeAuditForm from '@/components/FreeAuditForm';
import { AuditIcon, type AuditIconName } from '@/components/freeAudit/AuditIcons';
import { FaceCrop, HeroFounder, VISUALS_CSS } from '@/components/freeAudit/Visuals';
import { StickyAuditBar } from '@/components/freeAudit/PageMotion';
import Lit from '@/components/motion/Lit';
import Reveal from '@/components/icp/Reveal';
import { FUNNEL_CSS, CHECK_PATH } from '@/components/icp/funnelStyles';
import SourceTag from './SourceTag';

/**
 * /free-ai-visibility-audit: the AI search side of Lakshya's free audit, as
 * its own landing page.
 *
 * Search intent: "free AI visibility audit", "AI search audit", "AEO audit",
 * "GEO audit", "ChatGPT visibility check", "is my business in ChatGPT".
 * /free-audit keeps "free digital presence audit" and the broader online
 * presence terms (website, social, automation). Each page links to the
 * other once. No copy here is shared with /free-audit.
 *
 * Funnel: the same picker (components/FreeAuditForm.tsx), the same
 * /api/lead call (source "free_audit") and the same Cal.com booking. The
 * page tags its leads `from=ai_visibility_page` through the picker's
 * existing `?from=` query param (see ./SourceTag.tsx), so the lead notes
 * say "Clicked: ai_visibility_page".
 *
 * Organization and Person live once in app/layout.tsx; referenced by @id.
 * Motion: lib/revealOnce via Lit and Reveal, CSS only, reduced-motion safe,
 * never on the H1.
 */

const canonical = 'https://echopulse.media/free-ai-visibility-audit';
const PERSON_ID = 'https://echopulse.media/about/lakshya-soni#person';
const ORG_ID = 'https://echopulse.media/#organization';
const SOURCE = 'ai_visibility_page';
/** 60 characters. */
const TITLE = 'Free AI Visibility Audit: Is ChatGPT Naming You? | EchoPulse';
/** 151 characters. */
const DESCRIPTION =
  'Free AI visibility audit by Lakshya Soni. See if ChatGPT, Perplexity, Gemini, Copilot and Google AI Overviews name your business, and what to fix first.';
const OG_TITLE = 'Free AI visibility audit: is ChatGPT naming you? | EchoPulse Media';
const UPDATED_ISO = '2026-12-08';
const UPDATED_LABEL = '8 December 2026';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical },
  openGraph: {
    title: OG_TITLE,
    description: DESCRIPTION,
    url: canonical,
    siteName: 'EchoPulse Media',
    type: 'website',
    images: ogImages('free-ai-visibility-audit'),
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: DESCRIPTION,
    images: ogImages('free-ai-visibility-audit'),
  },
};

/** 54 words, entity first, quotable on its own. Also the Service description. */
const ANSWER =
  'The EchoPulse Media free AI visibility audit checks whether ChatGPT, Perplexity, Google AI Overviews, Gemini and Copilot name your business when buyers ask for what you sell. Founder Lakshya Soni tests real buyer prompts by hand, records who gets named and why, and sends a written report with ranked fixes within 2 business days.';

const ASK = 'Start my AI visibility audit';

/** The sample report. Same PDF as the Fiverr gig, minus its Fiverr pricing page. Business and numbers are fictional and say so. */
const SAMPLE_PDF = '/resources/echopulse-sample-ai-visibility-audit.pdf';
const SAMPLE_PAGES: Array<{ n: number; src: string; cap: string; alt: string }> = [
  { n: 1, src: '/samples/sample-ai-audit-p01.webp', cap: 'The score', alt: 'Sample AI visibility audit cover: an AI visibility score of 11 out of 100, named in 16 of 80 AI answers' },
  { n: 3, src: '/samples/sample-ai-audit-p03.webp', cap: 'The summary', alt: 'Sample executive summary page: the three biggest problems and the three fastest wins' },
  { n: 7, src: '/samples/sample-ai-audit-p07.webp', cap: 'Every answer, logged', alt: 'Sample scorecard page: 20 buyer questions checked in four AI engines, named or missing in each' },
  { n: 8, src: '/samples/sample-ai-audit-p08.webp', cap: 'Who AI names instead', alt: 'Sample competitor share of voice page: how often each competitor is named in AI answers' },
  { n: 11, src: '/samples/sample-ai-audit-p11.webp', cap: 'What buyers actually read', alt: 'Sample page of real AI answers with notes on why the business was left out' },
  { n: 19, src: '/samples/sample-ai-audit-p19.webp', cap: 'Fixes, ranked', alt: 'Sample ranked fix list: 18 fixes ordered by impact, effort and dependency' },
];

const ENGINES: Array<{ t: string; d: string }> = [
  { t: 'ChatGPT', d: 'The AI name most buyers know. Its search draws partly on Bing.' },
  { t: 'Perplexity', d: 'Shows its sources. Likes lists, dated pages and mentions on other sites.' },
  { t: 'Google AI Overviews', d: 'Sits above the results. Mostly quotes pages that already rank.' },
  { t: 'Gemini', d: 'Built on Google. Leans on what Google knows about you as a business.' },
  { t: 'Copilot', d: 'Microsoft’s assistant, built on Bing. Easy to forget, still asked.' },
];

const PROMPTS: Array<{ t: string; ex: string }> = [
  { t: 'Best in my area', ex: 'Who is the best HVAC company in Columbus?' },
  { t: 'Compare', ex: 'Which payroll software is best for small clinics?' },
  { t: 'The problem', ex: 'My AC is leaking water. Who can fix it today near me?' },
  { t: 'Your name', ex: 'What do you know about [your business]? Is it any good?' },
  { t: 'Price', ex: 'How much does a leadership coach cost a month?' },
];

const FACTORS: Array<{ icon: AuditIconName; t: string; d: string; check: string }> = [
  {
    icon: 'names',
    t: 'Entity consistency',
    d: 'AI tools stitch you together from many pages. Mismatched names, areas or services make you a weaker answer.',
    check: 'Your name, services, area and links across your site, Google Business Profile, LinkedIn and directories.',
  },
  {
    icon: 'site',
    t: 'Crawl access for AI bots',
    d: 'If a bot cannot read your pages, its engine cannot quote them.',
    check: 'Your robots.txt and firewall rules for OAI-SearchBot, GPTBot, PerplexityBot, Bingbot and Googlebot.',
  },
  {
    icon: 'star',
    t: 'Citations from other sites',
    d: 'Engines trust what others say about you more than what you say yourself.',
    check: 'The reviews, lists, directories and articles each answer quotes, and where you are missing.',
  },
  {
    icon: 'doc',
    t: 'Structured data',
    d: 'Schema tells machines who you are, what you sell and where, in plain fields.',
    check: 'The schema on your key pages: Organization, LocalBusiness or Service, and FAQ where it fits.',
  },
];

const REPORT: string[] = [
  'A dated screenshot of every answer, per engine and per prompt',
  'Who gets named instead of you, and the sources behind them',
  'What each engine says about you by name, with wrong facts flagged',
  'Your entity, crawl access, citation and schema gaps',
  'Fixes ranked by impact, with what to change and where',
];

const STEPS: Array<{ t: string; d: string }> = [
  { t: 'Answer six quick questions', d: 'Mostly taps. About two minutes.' },
  { t: 'Pick a time with Lakshya', d: '15 minutes on a video call. The AI answers come first.' },
  { t: 'Get the written report', d: 'Within 2 business days of the call. Yours to keep.' },
];

const FAQ: Array<{ q: string; a: string }> = [
  {
    q: 'What does a free AI visibility audit check?',
    a: 'Whether AI engines name your business when buyers ask for what you sell, what they say about you, and which sites they quote. In the EchoPulse Media audit, Lakshya Soni also checks the causes: entity consistency, AI crawler access, citations and structured data.',
  },
  {
    q: 'Which AI engines are checked?',
    a: 'Five: ChatGPT, Perplexity, Google AI Overviews, Gemini and Microsoft Copilot. Each prompt is run more than once, logged out and set to your market, and every answer is saved as a dated screenshot.',
  },
  {
    q: 'Why does ChatGPT name my competitor and not me?',
    a: 'Usually because other sites mention them more, their details match everywhere, or their pages answer the question directly. ChatGPT search also draws partly on Bing, so a site Bing barely knows is easy to skip. The report shows which of these applies to you.',
  },
  {
    q: 'Is this an AEO audit or a GEO audit?',
    a: 'Both names fit. AEO (answer engine optimization) and GEO (generative engine optimization) both mean getting named and quoted in AI answers. This audit shows where you stand today and what to fix first.',
  },
  {
    q: 'Can blocking AI bots keep me out of AI answers?',
    a: 'It can. If robots.txt or a firewall blocks crawlers such as OAI-SearchBot, PerplexityBot or Bingbot, those engines may not read your pages. Lakshya checks your rules and flags any that shut out an engine your buyers use.',
  },
  {
    q: 'Does schema markup help with ChatGPT and Google AI Overviews?',
    a: 'It helps engines read who you are, what you sell and where, but it is not a switch. Schema works alongside clear pages, consistent details and mentions on other sites. The report lists the schema your key pages are missing.',
  },
  {
    q: 'Why test the same prompt more than once?',
    a: 'AI answers change with the wording, the location and the day, so one run can mislead. Repeating each prompt shows whether you are named every time, some of the time, or never.',
  },
  {
    q: 'What do I get, and when?',
    a: 'A 15-minute video call where Lakshya walks you through the AI answers, then a written report within 2 business days of the call. It costs nothing and both are yours to keep.',
  },
];

/** Hero visual: five engines, one buyer prompt. Placeholder results, labelled as an example. */
const MOCK: Array<{ t: string; r: string; kind: 'miss' | 'hit' | 'warn' }> = [
  { t: 'ChatGPT', r: 'Not named', kind: 'miss' },
  { t: 'Perplexity', r: 'Named 3rd', kind: 'hit' },
  { t: 'Google AI Overviews', r: 'Not named', kind: 'miss' },
  { t: 'Gemini', r: 'Named, old phone number', kind: 'warn' },
  { t: 'Copilot', r: 'Not named', kind: 'miss' },
];

function AiResultsMock() {
  return (
    <figure className="av-mock" aria-label="Example layout of AI visibility results: one buyer prompt checked in five AI engines, named in two of five">
      <div className="av-mock-win">
        <div className="av-mock-top">
          <span className="av-mock-h"><AuditIcon name="ai" size={16} />AI visibility check</span>
          <span className="fv-tag fv-tag-o">Example layout</span>
        </div>
        <p className="av-mock-q">
          <span>Buyer prompt</span>
          Who is the best HVAC company in Columbus?
        </p>
        <Lit as="ul" className="av-mock-rows av-stagger" inset="4%">
          {MOCK.map((m) => (
            <li key={m.t} className={`is-${m.kind}`}>
              <b>{m.t}</b>
              <em>
                <i aria-hidden="true">{m.kind === 'miss' ? <XMark /> : <Check size={12} />}</i>
                {m.r}
              </em>
            </li>
          ))}
        </Lit>
        <div className="av-mock-foot">
          <span className="av-mock-score">Named in <b>2 of 5</b> engines</span>
          <span className="av-mock-bar" aria-hidden="true">
            {MOCK.map((m) => <i key={m.t} className={m.kind === 'miss' ? undefined : 'is-on'} />)}
          </span>
        </div>
      </div>
      <figcaption className="fv-cap">Example layout with placeholder results, not a real business.</figcaption>
    </figure>
  );
}

export default function FreeAiVisibilityAuditPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonical}#page`,
        url: canonical,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { '@id': 'https://echopulse.media/#website' },
        about: { '@id': `${canonical}#service` },
        mainEntity: { '@id': `${canonical}#service` },
        author: { '@id': PERSON_ID },
        reviewedBy: { '@id': PERSON_ID },
        publisher: { '@id': ORG_ID },
        dateModified: UPDATED_ISO,
        breadcrumb: { '@id': `${canonical}#breadcrumb` },
        primaryImageOfPage: 'https://echopulse.media/lakshya-soni-founder-echopulse-media.jpg',
      },
      {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: 'Free AI visibility audit',
        alternateName: ['AI search audit', 'AEO audit', 'GEO audit', 'ChatGPT visibility check'],
        serviceType: 'AI search visibility audit',
        description: ANSWER,
        provider: [{ '@id': ORG_ID }, { '@id': PERSON_ID }],
        // The AI audit is delivered as part of the free digital presence audit.
        isRelatedTo: { '@id': 'https://echopulse.media/free-audit#service' },
        areaServed: AREA,
        audience: { '@type': 'BusinessAudience', audienceType: 'Founders, business owners, business coaches and real estate agents' },
        url: canonical,
        offers: {
          '@type': 'Offer',
          '@id': `${canonical}#offer`,
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: canonical,
          description: 'A 15-minute video call with Lakshya Soni, then a written report within 2 business days of the call.',
          offeredBy: { '@id': ORG_ID },
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://echopulse.media' },
          { '@type': 'ListItem', position: 2, name: 'Free AI visibility audit', item: canonical },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <Nav />
      <main id="main" className="fn av-main">
        {/* Hero: the promise and the button on the left, the example results on the right */}
        <div className="fn-container av-hero">
          <header className="avh">
            <h1 className="fn-h1">
              Free AI visibility audit: is ChatGPT naming you, <span className="av-o">or your competitor?</span>
            </h1>
            <p className="fn-lead avh-lead">
              Lakshya asks five AI engines what your buyers ask. You see who gets named, why, and what to fix.
            </p>
            <div className="avh-actions">
              <a href="#audit-form" className="fn-btn">{ASK}</a>
              <span className="avh-note">Free. 15 minutes with Lakshya, then a written report.</span>
            </div>
            <div className="avh-by">
              <HeroFounder />
            </div>
          </header>
          <div className="avh-vis">
            <AiResultsMock />
          </div>
        </div>

        {/* Answer block, written to be quoted whole */}
        <section className="fn-section fn-paper av-answer-sec" aria-labelledby="av-what">
          <div className="fn-container">
            <Reveal className="av-answer-wrap">
              <h2 id="av-what" className="fn-h2 av-h2-sm">What is a free AI visibility audit?</h2>
              <p className="av-answer">{ANSWER}</p>
            </Reveal>
          </div>
        </section>

        {/* The engines */}
        <section className="fn-section fn-cream" aria-labelledby="av-engines">
          <div className="fn-container">
            <Reveal className="fn-head">
              <h2 id="av-engines" className="fn-h2">Five AI engines, <span className="av-o">checked by hand.</span></h2>
              <p className="fn-lead">Each one builds its answer differently. So each one gets its own check.</p>
            </Reveal>
            <Lit as="ul" className="av-engines av-stagger">
              {ENGINES.map((e, i) => (
                <li key={e.t} className={i === 0 ? 'is-first' : undefined}>
                  <span className="av-ico"><AuditIcon name="ai" size={20} /></span>
                  <h3 className="fn-h3">{e.t}</h3>
                  <p>{e.d}</p>
                </li>
              ))}
            </Lit>
          </div>
        </section>

        {/* The prompts, on ink */}
        <section className="fn-section fn-ink" aria-labelledby="av-prompts">
          <div className="fn-container av-prompts-wrap">
            <div>
              <h2 id="av-prompts" className="fn-h2">The prompts your buyers <span className="av-o">actually type.</span></h2>
              <p className="fn-lead av-prompts-lead">Written for your business and your market. Run logged out, more than once, because answers shift.</p>
            </div>
            <Lit as="ul" className="av-prompts av-stagger">
              {PROMPTS.map((p) => (
                <li key={p.t}>
                  <span className="av-prompt-t">{p.t}</span>
                  <span className="av-prompt-ex">&ldquo;{p.ex}&rdquo;</span>
                </li>
              ))}
            </Lit>
          </div>
        </section>

        {/* What affects being named */}
        <section className="fn-section fn-paper" aria-labelledby="av-factors">
          <div className="fn-container">
            <Reveal className="fn-head">
              <h2 id="av-factors" className="fn-h2">What decides <span className="av-o">who gets named.</span></h2>
              <p className="fn-lead">Four things move AI answers most. The audit checks each one.</p>
            </Reveal>
            <Lit as="ol" className="av-factors av-stagger">
              {FACTORS.map((f, i) => (
                <li key={f.t}>
                  <div className="av-factor-top">
                    <span className={`av-ico${i === 0 ? ' is-o' : ''}`}><AuditIcon name={f.icon} size={22} /></span>
                    <span className="av-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="fn-h3">{f.t}</h3>
                  <p>{f.d}</p>
                  <p className="av-factor-check"><Check /><span><b>Lakshya checks:</b> {f.check}</span></p>
                </li>
              ))}
            </Lit>
          </div>
        </section>

        {/* The picker: same form and lead flow as /free-audit, tagged from this page */}
        <section className="fn-section fn-cream" aria-labelledby="av-start">
          <div className="fn-container av-start">
            <div className="av-start-side">
              <h2 id="av-start" className="fn-h2">Start your free <span className="av-o">AI visibility audit.</span></h2>
              <ol className="av-steps">
                {STEPS.map((s, i) => (
                  <li key={s.t}>
                    <span className={`av-step-n${i === 0 ? ' is-o' : ''}`}>{i + 1}</span>
                    <div>
                      <h3 className="fn-h3">{s.t}</h3>
                      <p>{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href="/case-studies/magicbnb-seo-aeo" className="av-proof">
                <span className="av-proof-n">5.8 <span>to</span> 4,803</span>
                <span className="av-proof-d">MagicBNB&apos;s average daily Google impressions, April 2026 against 1 to 16 November 2026 (Google Search Console). One client, not a typical result.</span>
                <span className="av-more">Read the MagicBNB case study <span aria-hidden="true">&rarr;</span></span>
              </Link>
            </div>
            <div className="av-form-wrap" id="audit-form">
              <SourceTag from={SOURCE} />
              <FreeAuditForm />
            </div>
          </div>
        </section>

        {/* The report */}
        <section className="fn-section fn-paper" aria-labelledby="av-report">
          <div className="fn-container av-report-wrap">
            <Reveal>
              <h2 id="av-report" className="fn-h2">What the report <span className="av-o">covers.</span></h2>
              <p className="fn-lead av-report-lead">Plain words, so you or your team can make every fix.</p>
            </Reveal>
            <Lit as="ul" className="av-report av-stagger">
              {REPORT.map((r, i) => (
                <li key={r}>
                  <span className="av-report-n" aria-hidden="true">{i + 1}</span>
                  {r}
                </li>
              ))}
            </Lit>
          </div>
          <div className="fn-container">
            <p className="av-cross">
              Want your website, social and automation checked too?{' '}
              <Link href="/free-audit">See the full digital presence audit</Link>.
            </p>
          </div>
        </section>

        {/* Sample report */}
        <section className="fn-section fn-ink" aria-labelledby="av-sample">
          <div className="fn-container">
            <Reveal>
              <h2 id="av-sample" className="fn-h2">See a sample report, <span className="av-o">page by page.</span></h2>
              <p className="fn-lead av-sample-lead">The business, competitors and numbers in it are made up, so no real company is exposed. The method and the format are the ones we use.</p>
            </Reveal>
            <Lit as="ul" className="av-sample av-stagger">
              {SAMPLE_PAGES.map((p) => (
                <li key={p.n}>
                  <a href={`${SAMPLE_PDF}#page=${p.n}`} target="_blank" rel="noopener" data-track-location="ai_sample_page">
                    <Image src={p.src} alt={p.alt} width={900} height={1273} sizes="(max-width: 640px) 70vw, (max-width: 900px) 40vw, 30vw" />
                    <span className="av-sample-cap"><span className="av-sample-n">Page {p.n}</span>{p.cap}</span>
                  </a>
                </li>
              ))}
            </Lit>
            <div className="av-sample-actions">
              <a href={SAMPLE_PDF} className="fn-btn" download data-track-location="ai_sample_download">Download the sample (PDF, 22 pages)</a>
              <a href="#audit-form" className="av-sample-ask">{ASK}</a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="fn-section fn-cream" aria-labelledby="av-faq">
          <div className="fn-container av-faq-wrap">
            <div className="av-faq-side">
              <h2 id="av-faq" className="fn-h2">AI search audit questions</h2>
              <div className="av-ask">
                <FaceCrop size={56} />
                <div>
                  <p className="av-ask-t">Anything else? Ask Lakshya on the call.</p>
                  <a href="#audit-form" className="av-ask-link">{ASK} <span aria-hidden="true">&rarr;</span></a>
                </div>
              </div>
            </div>
            <div>
              <div className="fn-faq">
                {FAQ.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <div><p>{f.a}</p></div>
                  </details>
                ))}
              </div>
              <p className="av-updated">Last updated <time dateTime={UPDATED_ISO}>{UPDATED_LABEL}</time>.</p>
            </div>
          </div>
        </section>

        {/* Final ask */}
        <section className="fn-section fn-ink fn-final" id="fa-final" aria-labelledby="av-final-h">
          <div className="fn-container">
            <FaceCrop size={72} className="av-final-face" alt="Lakshya Soni" />
            <h2 id="av-final-h" className="fn-h2">See what AI tells your buyers, <span className="av-o">then change it.</span></h2>
            <p className="fn-lead">Five engines, your buyers&apos; prompts, and a written report with the fixes in order.</p>
            <div className="fn-actions">
              <a href="#audit-form" className="fn-btn">{ASK}</a>
            </div>
            <p className="fn-byline">
              Run by <Link href="/about/lakshya-soni">Lakshya Soni</Link>, founder of <Link href="/">EchoPulse Media</Link>. 6 years in marketing, 5 in SEO.
            </p>
          </div>
        </section>
      </main>
      <StickyAuditBar label={ASK} />
      <Footer />

      <style>{FUNNEL_CSS}</style>
      <style>{VISUALS_CSS}</style>
      <style>{PAGE_CSS}</style>
    </>
  );
}

const AREA = [
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'United Kingdom' },
  { '@type': 'Country', name: 'Canada' },
];

const PAGE_CSS = `
  .av-main { background: #F2EEE7; overflow-x: clip; }
  .av-o { color: #E8541A; }
  .fn-paper .av-o, .fn-cream .av-o, .avh .av-o { color: #C9440F; }
  .av-h2-sm { font-size: clamp(26px, 2.4vw, 34px); }

  /* Hero: 6 / 6. Left the promise, the button and the founder card; right the example results. */
  .av-hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: 64px; align-items: center; padding-top: 136px; padding-bottom: 104px; }
  .avh { min-width: 0; }
  .avh .fn-h1 { font-size: clamp(40px, 3.8vw, 52px); line-height: 1.02; letter-spacing: -0.04em; margin: 0 0 20px; }
  .avh .fn-h1 .av-o { display: block; }
  .avh-lead { font-size: 18px; line-height: 1.55; max-width: 42ch; text-wrap: pretty; }
  .avh-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; margin-top: 32px; }
  .avh-note { font-size: 14.5px; line-height: 1.45; color: #5A574F; max-width: 30ch; }
  .avh-by { margin-top: 40px; max-width: 520px; }
  .avh-vis { min-width: 0; }

  /* Hero entrance, CSS only, never the H1 or the lead */
  @media (prefers-reduced-motion: no-preference) {
    .avh-actions { animation: av-rise .48s cubic-bezier(.16,1,.3,1) 80ms both; }
    .avh-by { animation: av-rise .48s cubic-bezier(.16,1,.3,1) 200ms both; }
    .avh-vis { animation: av-lift .56s cubic-bezier(.16,1,.3,1) 120ms both; }
  }
  @keyframes av-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
  @keyframes av-lift { from { transform: translateY(16px); } to { transform: none; } }

  /* Staggered reveals (components/motion/Lit + lib/revealOnce). Final state is in the HTML. */
  @media (prefers-reduced-motion: no-preference) {
    .av-stagger > * { transition: opacity .5s cubic-bezier(.16,1,.3,1), transform .5s cubic-bezier(.16,1,.3,1); }
    .av-stagger[data-armed]:not([data-lit]) > * { opacity: 0; transform: translateY(14px); }
    .av-stagger > :nth-child(2) { transition-delay: 60ms; }
    .av-stagger > :nth-child(3) { transition-delay: 120ms; }
    .av-stagger > :nth-child(4) { transition-delay: 180ms; }
    .av-stagger > :nth-child(n+5) { transition-delay: 240ms; }
  }

  /* Example results mock */
  .av-mock { margin: 0; min-width: 0; }
  .av-mock-win { background: #fff; border: 1px solid rgba(12,12,11,0.12); border-radius: 22px; padding: 20px; box-shadow: 0 24px 60px rgba(12,12,11,0.08); }
  .av-mock-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 16px; border-bottom: 1px solid rgba(12,12,11,0.08); }
  .av-mock-h { display: inline-flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 800; letter-spacing: -0.01em; color: #0C0C0B; }
  .av-mock-h svg { color: #E8541A; }
  .av-mock-q { margin: 18px 0 0; display: flex; flex-direction: column; gap: 4px; padding: 14px 16px; border-radius: 16px 16px 4px 16px; background: #0C0C0B; color: #F2EEE7; font-size: 16px; font-weight: 700; line-height: 1.4; }
  .av-mock-q span { font-size: 12px; font-weight: 700; color: rgba(242,238,231,0.6); }
  .av-mock-rows { list-style: none; margin: 14px 0 0; padding: 0; display: grid; gap: 8px; }
  .av-mock-rows li { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 52px; padding: 10px 14px; border-radius: 12px; background: #F8F5EF; border: 1px solid rgba(12,12,11,0.06); }
  .av-mock-rows b { font-size: 15px; font-weight: 800; color: #0C0C0B; min-width: 0; }
  .av-mock-rows em { display: inline-flex; align-items: center; gap: 8px; flex-shrink: 0; font-style: normal; font-size: 13px; font-weight: 700; color: #0C0C0B; text-align: right; }
  .av-mock-rows em i { flex-shrink: 0; width: 20px; height: 20px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; }
  .av-mock-rows li.is-miss { border: 1.5px dashed rgba(232,84,26,0.55); background: rgba(232,84,26,0.04); }
  .av-mock-rows li.is-miss em { color: #C9440F; }
  .av-mock-rows li.is-miss em i { background: #E8541A; color: #fff; }
  .av-mock-rows li.is-hit em i { background: #0C0C0B; color: #F2EEE7; }
  .av-mock-rows li.is-warn em i { background: rgba(12,12,11,0.1); color: #0C0C0B; }
  .av-mock-foot { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 16px; padding-top: 16px; border-top: 1px solid rgba(12,12,11,0.08); }
  .av-mock-score { font-size: 14px; font-weight: 600; color: #5A574F; }
  .av-mock-score b { color: #0C0C0B; font-weight: 900; }
  .av-mock-bar { display: inline-flex; gap: 4px; }
  .av-mock-bar i { width: 22px; height: 8px; border-radius: 99px; background: rgba(12,12,11,0.1); }
  .av-mock-bar i.is-on { background: #E8541A; }

  /* Answer block */
  .av-answer-sec { padding-top: 96px !important; padding-bottom: 96px !important; }
  .av-answer-wrap { max-width: 820px; }
  .av-answer { margin: 20px 0 0; padding-left: 22px; border-left: 3px solid #E8541A; font-size: 19px; line-height: 1.6; color: #3E3D3A; max-width: 60ch; }

  /* Shared bits */
  .av-ico { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; width: 48px; height: 48px; border-radius: 14px; background: #0C0C0B; color: #F2EEE7; }
  .av-ico.is-o { background: #E8541A; color: #fff; }
  .av-n { font-size: 15px; font-weight: 800; color: #C9440F; font-variant-numeric: tabular-nums; }
  .av-more { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-size: 14.5px; font-weight: 700; color: #0C0C0B; text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 2px; text-underline-offset: 4px; }

  /* Engines: five frosted cards, ChatGPT first in orange */
  .av-engines { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
  .av-engines li { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 24px 20px; border-radius: 18px; background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.1); }
  .av-engines li.is-first .av-ico { background: #E8541A; color: #fff; }
  .av-engines .fn-h3 { margin: 4px 0 0; font-size: 18px; }
  .av-engines p { margin: 0; font-size: 15px; line-height: 1.55; color: #5A574F; }

  /* Prompts on ink */
  .av-prompts-wrap { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 48px 72px; align-items: start; }
  .av-prompts-lead { margin-top: 20px; font-size: 18px; }
  .av-prompts { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
  .av-prompts li { display: grid; grid-template-columns: 150px minmax(0, 1fr); align-items: center; gap: 8px 20px; padding: 18px 20px; border-radius: 16px; background: rgba(255,255,255,0.04); border: 1px solid rgba(242,238,231,0.14); }
  .av-prompt-t { font-size: 13.5px; font-weight: 800; color: #E8541A; }
  .av-prompt-ex { font-size: 17px; font-weight: 700; letter-spacing: -0.01em; line-height: 1.4; color: #F2EEE7; }

  /* Factors: four cards in a 2 x 2 */
  .av-factors { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  .av-factors li { display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 32px; border-radius: 20px; background: #fff; border: 1px solid rgba(12,12,11,0.1); }
  .av-factor-top { display: flex; align-items: center; gap: 14px; margin-bottom: 8px; }
  .av-factors .fn-h3 { margin: 0; font-size: 21px; }
  .av-factors p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A574F; }
  .av-factors .av-factor-check { display: flex; gap: 10px; align-items: flex-start; margin-top: auto; padding-top: 16px; border-top: 1px solid rgba(12,12,11,0.08); font-size: 15px; color: #0C0C0B; }
  .av-factor-check svg { flex-shrink: 0; margin-top: 3px; color: #E8541A; }
  .av-factor-check b { font-weight: 800; }

  /* Start: steps and proof on the left, the picker on the right */
  .av-start { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 48px 64px; align-items: start; }
  .av-start-side { min-width: 0; position: sticky; top: 112px; }
  .av-steps { list-style: none; margin: 32px 0 0; padding: 0; border-top: 1px solid rgba(12,12,11,0.12); }
  .av-steps li { display: flex; gap: 16px; align-items: flex-start; padding: 18px 0; border-bottom: 1px solid rgba(12,12,11,0.12); }
  .av-steps .fn-h3 { margin: 0 0 4px; font-size: 18px; }
  .av-steps p { margin: 0; font-size: 15.5px; line-height: 1.5; color: #5A574F; }
  .av-step-n { flex-shrink: 0; width: 32px; height: 32px; border-radius: 50%; background: #0C0C0B; color: #F2EEE7; font-size: 14px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; }
  .av-step-n.is-o { background: #E8541A; color: #fff; }
  .av-proof { display: flex; flex-direction: column; gap: 8px; margin-top: 28px; padding: 24px; border-radius: 18px; background: #0C0C0B; color: #F2EEE7; text-decoration: none; }
  .av-proof-n { font-size: 36px; font-weight: 900; letter-spacing: -0.04em; line-height: 1; }
  .av-proof-n span { font-size: 0.5em; color: rgba(242,238,231,0.6); letter-spacing: -0.02em; }
  .av-proof-d { font-size: 14px; line-height: 1.5; color: rgba(242,238,231,0.7); }
  .av-proof .av-more { color: #F2EEE7; }
  .av-form-wrap { min-width: 0; scroll-margin-top: 96px; }

  /* Report */
  .av-report-wrap { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 40px 72px; align-items: start; }
  .av-report-lead { margin-top: 20px; font-size: 18px; }
  .av-report { list-style: none; margin: 0; padding: 0; border-top: 1px solid rgba(12,12,11,0.12); }
  .av-report li { display: flex; align-items: center; gap: 16px; min-height: 64px; padding: 14px 0; border-bottom: 1px solid rgba(12,12,11,0.12); font-size: 17px; font-weight: 700; letter-spacing: -0.01em; line-height: 1.4; color: #0C0C0B; }
  .av-report-n { flex-shrink: 0; width: 30px; height: 30px; border-radius: 9px; border: 1px solid rgba(12,12,11,0.18); background: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; }
  .av-report li:first-child .av-report-n { background: #E8541A; border-color: #E8541A; color: #fff; }
  .av-cross { margin: 64px 0 0; padding: 20px 24px; border-radius: 16px; background: #fff; border: 1px solid rgba(12,12,11,0.1); font-size: 16.5px; line-height: 1.55; color: #3E3D3A; }
  .av-cross a, .fn-faq a { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 2px; text-underline-offset: 4px; display: inline-block; padding: 10px 0; margin: -10px 0; }

  /* FAQ */
  .av-faq-wrap { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 32px 80px; align-items: start; }
  .av-faq-side { position: sticky; top: 112px; }
  .av-ask { display: flex; align-items: center; gap: 14px; margin-top: 32px; padding: 14px; border-radius: 18px; background: #fff; border: 1px solid rgba(12,12,11,0.1); }
  .av-ask-t { margin: 0; font-size: 15.5px; font-weight: 800; line-height: 1.35; color: #0C0C0B; }
  .av-ask-link { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-size: 14.5px; font-weight: 700; color: #0C0C0B; text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 2px; text-underline-offset: 4px; }
  .av-updated { margin: 24px 0 0; font-size: 14px; color: #6E6B63; }

  /* Final */
  .av-final-face { margin: 0 auto 28px; border-radius: 50%; box-shadow: 0 0 0 4px #0C0C0B, 0 0 0 6px #E8541A; }
  .fn-byline a { color: inherit; }

  .av-more:focus-visible, .av-proof:focus-visible, .av-cross a:focus-visible, .av-ask-link:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }
  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    .av-proof { transition: transform .2s cubic-bezier(.16,1,.3,1); }
    .av-proof:hover { transform: translateY(-2px); }
  }

  /* Phone sticky ask (components/freeAudit/PageMotion StickyAuditBar) */
  .fa-sticky { display: none; }
  @media (max-width: 767px) {
    .av-main { padding-bottom: 76px; }
    .fa-sticky { position: fixed; inset: auto 12px calc(12px + env(safe-area-inset-bottom)) 12px; z-index: 60; display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; border-radius: 999px; background: #E8541A; color: #fff; font: 700 16px/1 Inter, sans-serif; text-decoration: none; box-shadow: 0 10px 24px rgba(12,12,11,0.22); transform: translateY(120%); visibility: hidden; transition: transform .26s cubic-bezier(.16,1,.3,1), visibility 0s linear .26s; }
    .fa-sticky[data-show] { transform: none; visibility: visible; transition: transform .26s cubic-bezier(.16,1,.3,1), visibility 0s; }
    .fa-sticky:focus-visible { outline: 3px solid #0C0C0B; outline-offset: 3px; }
  }
  @media (max-width: 767px) and (prefers-reduced-motion: reduce) {
    .fa-sticky, .fa-sticky[data-show] { transition: none; }
    .fa-sticky { transform: none; opacity: 0; }
    .fa-sticky[data-show] { opacity: 1; }
  }

  @media (max-width: 1100px) {
    .av-engines { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  /* Sample report */
  .av-sample-lead { margin-top: 20px; font-size: 18px; max-width: 640px; }
  .av-sample { list-style: none; margin: 48px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px 24px; }
  .av-sample a { display: block; color: #F2EEE7; text-decoration: none; }
  .av-sample img { display: block; width: 100%; height: auto; border-radius: 10px; box-shadow: 0 18px 40px rgba(0,0,0,0.45); transition: transform .3s ease; }
  .av-sample-cap { display: flex; align-items: baseline; gap: 10px; margin-top: 14px; font-size: 16px; font-weight: 800; letter-spacing: -0.01em; }
  .av-sample-n { font-size: 13px; font-weight: 700; color: #E8541A; }
  .av-sample-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-top: 48px; }
  .av-sample-ask { display: inline-flex; align-items: center; min-height: 44px; font-size: 16px; font-weight: 700; color: #F2EEE7; text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 2px; text-underline-offset: 4px; }
  @media (hover: hover) and (pointer: fine) { .av-sample a:hover img { transform: translateY(-4px); } }
  @media (prefers-reduced-motion: reduce) { .av-sample img { transition: none; } }
  @media (max-width: 900px) { .av-sample { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 640px) {
    .av-sample { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 16px; width: calc(100% + 48px); max-width: none; margin: 32px -24px 0; padding: 0 24px 16px; scroll-padding-left: 24px; }
    .av-sample li { flex: 0 0 72%; scroll-snap-align: start; }
    .av-sample-actions { margin-top: 28px; }
    .av-sample-actions .fn-btn { width: 100%; }
    .av-sample-ask { display: none; }
  }
  @media (max-width: 1024px) {
    .av-hero { column-gap: 40px; }
    .av-prompts-wrap, .av-report-wrap, .av-start { gap: 40px 48px; }
    .av-faq-wrap { gap: 32px 48px; }
  }
  @media (max-width: 900px) {
    .av-hero { grid-template-columns: minmax(0, 1fr); row-gap: 48px; padding-top: 112px; padding-bottom: 80px; }
    .avh-by { max-width: none; }
    .av-prompts-wrap, .av-report-wrap, .av-start, .av-faq-wrap { grid-template-columns: minmax(0, 1fr); }
    .av-start-side, .av-faq-side { position: static; }
    .av-engines { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 640px) {
    .av-hero { padding-top: 96px; padding-bottom: 64px; row-gap: 40px; }
    .avh .fn-h1 { font-size: 34px; line-height: 1.04; margin-bottom: 14px; }
    .avh-lead { font-size: 16.5px; line-height: 1.5; max-width: none; }
    .avh-actions { margin-top: 24px; }
    .avh-actions .fn-btn { width: 100%; }
    .avh-note { max-width: none; }
    .avh-by { margin-top: 32px; }
    .av-mock-win { padding: 16px; border-radius: 20px; }
    .av-mock-q { font-size: 15px; }
    .av-mock-rows li { padding: 10px 12px; }
    .av-mock-rows b { font-size: 14px; }
    .av-mock-rows em { font-size: 12.5px; }
    .av-mock-foot { flex-wrap: wrap; }
    .av-answer-sec { padding-top: 64px !important; padding-bottom: 64px !important; }
    .av-answer { font-size: 17px; padding-left: 16px; }
    .av-engines { grid-template-columns: minmax(0, 1fr); gap: 10px; }
    .av-engines li { display: grid; grid-template-columns: 44px minmax(0, 1fr); column-gap: 14px; row-gap: 4px; padding: 18px 16px; }
    .av-engines .av-ico { grid-row: 1 / span 2; width: 44px; height: 44px; border-radius: 12px; }
    .av-engines .fn-h3 { margin: 0; align-self: end; }
    .av-prompts li { grid-template-columns: minmax(0, 1fr); padding: 16px; }
    .av-prompt-ex { font-size: 16px; }
    .av-factors { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    .av-factors li { padding: 24px 20px; }
    .av-proof-n { font-size: 32px; }
    .av-report li { font-size: 16px; }
    .av-cross { margin-top: 48px; padding: 18px; }
  }
`;

function Check({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={CHECK_PATH} />
    </svg>
  );
}

function XMark() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
