import type { Metadata } from 'next';
import Link from 'next/link';
import { ogImages } from '@/lib/ogImages';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FreeAuditForm from '@/components/FreeAuditForm';
import { GROWTH, PILOT, PRESENCE } from '@/lib/pricing';
import { FUNNEL_CSS, CHECK_PATH } from '@/components/icp/funnelStyles';

/**
 * /free-audit: the free audit every non-video blog post now leads with.
 *
 * Offer (owner's answers, 6 Dec 2026): a live walkthrough with Lakshya on the
 * one 15-minute booking event, then a downloadable written report within 2
 * business days of the call. Four parts: AI search (ChatGPT, Perplexity,
 * Google AI Overviews, Gemini), the website, social, and optional automation
 * ideas. For founders, coaches, real estate agents and business owners. No
 * weekly cap.
 *
 * The page states no dollar value for the audit on purpose: any figure would
 * be invented. Depth is shown through what is checked and what is handed over.
 * The debate behind the copy is in content/blog-data/_cta-debate/.
 */

const canonical = 'https://echopulse.media/free-audit';
const TITLE = 'Free Audit: AI Search, Website and Social';
const DESCRIPTION =
  'A free audit for founders, coaches, real estate agents and business owners: what ChatGPT and Google say about you, your website, your social and what to automate.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical },
  openGraph: {
    title: `${TITLE} | EchoPulse Media`,
    description: DESCRIPTION,
    url: canonical,
    siteName: 'EchoPulse Media',
    type: 'website',
    images: ogImages('free-audit'),
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TITLE} | EchoPulse Media`,
    description: DESCRIPTION,
    images: ogImages('free-audit'),
  },
};

/** 40 to 60 words, quotable on its own. Also the Service description. */
const ANSWER =
  'The EchoPulse Media free audit checks four things for founders, coaches, real estate agents and business owners: what ChatGPT, Perplexity and Google AI Overviews say when buyers ask for what you do, your website, your social profiles, and the work you could automate. Lakshya walks you through it live, then sends a written report.';

const PARTS = [
  {
    t: 'AI search',
    d: 'We ask ChatGPT, Perplexity, Gemini and Google AI Overviews the questions your buyers ask, the way they ask them.',
    checks: [
      'Who gets named when someone asks for what you do, where you do it',
      'What AI tools say about you by name, and what they get wrong',
      'Which websites and listings they pull those answers from',
      'What to publish or fix so you are named next time',
    ],
  },
  {
    t: 'Your website',
    d: 'Read the way a buyer and a search engine read it, on a phone first.',
    checks: [
      'Whether the first screen says who you help and what to do next',
      'Speed and layout on a phone',
      'The titles and descriptions Google shows in results',
      'The structured data AI tools read, and the one path to book or buy',
    ],
  },
  {
    t: 'Your social',
    d: 'The profiles a buyer checks before they reply to you.',
    checks: [
      'Whether your headline and bio name the buyer you want',
      'What your recent posts say, and which ones got saves and comments',
      'Whether your name and offer match across LinkedIn, Instagram and Google',
      'The link from each profile to the next step',
    ],
  },
  {
    t: 'What to automate',
    d: 'Optional. Tell us what takes most of your week and we look for the hours.',
    checks: [
      'Enquiries, follow ups, booking and review requests',
      'One to three jobs that could run on their own',
      'Which tools you already pay for that could do it',
      'What it would take to set up, in plain words',
    ],
  },
];

const STEPS = [
  { t: 'Tell us about the business', d: 'Your website, what you sell, where your buyers are and your main social profile. About two minutes.' },
  { t: 'Pick a time with Lakshya', d: 'Lakshya runs the searches and reviews your site and profiles before the call, so the call is spent on what was found.' },
  { t: 'Get the written report', d: 'A downloadable report within 2 business days of the call: screenshots, findings ranked by impact, and fixes you can make yourself.' },
];

const WHO = [
  { href: '/founders', t: 'Founders', q: 'What does ChatGPT say about your company, and who does it suggest instead?' },
  { href: '/coaches', t: 'Coaches and consultants', q: 'Does ChatGPT recommend you when someone asks for a coach like you?' },
  { href: '/real-estate', t: 'Real estate agents', q: 'Which agent does ChatGPT recommend in your city?' },
  { href: '/business-owners', t: 'Business owners', q: 'Who does ChatGPT send customers to in your town?' },
];

const FAQ: Array<{ q: string; a: string }> = [
  {
    q: 'Is the audit really free?',
    a: 'Yes. There is nothing to pay and nothing to sign. You get the live walkthrough and the written report, and both are yours to keep whether or not you work with us.',
  },
  {
    q: 'What exactly do I get?',
    a: 'A 15-minute live call with Lakshya, the founder, where you see the findings on screen. Then a downloadable written report within 2 business days of the call, with screenshots of what AI tools said, every finding ranked by impact, and the fixes in order.',
  },
  {
    q: 'Which AI tools do you check?',
    a: 'ChatGPT, Perplexity, Gemini and Google AI Overviews. Their answers change between people and days, so every answer in the report is saved as a dated screenshot.',
  },
  {
    q: 'What do you need from me?',
    a: 'Your website, what you sell, where your buyers are and your main social profile. If you want automation ideas, tell us what takes most of your week. No logins or passwords.',
  },
  {
    q: 'I do not have a website yet. Can I still get one?',
    a: 'Yes. Paste your Google Business Profile or main social link instead. The audit covers those, plus what AI tools say about you, and what your first site should do.',
  },
  {
    q: 'What if AI tools already recommend me?',
    a: 'Then the report shows which sources they are pulling from and what to keep current, so you stay named, plus the website and social fixes.',
  },
  {
    q: 'Can I make the fixes myself?',
    a: 'Yes. The report is written so you or anyone on your team can work through it. Many fixes are a change to a page title, a profile line or a listing.',
  },
  {
    q: 'What happens after the audit?',
    a: `Nothing, unless you ask. If you want us to make the fixes, Lakshya explains the ${PILOT.priceLabel} Pilot (14 days, one-off) and the monthly plans from ${PRESENCE.priceLabel} a month. All prices are on the pricing page.`,
  },
  {
    q: 'Who runs the audit?',
    a: 'Lakshya Soni, the founder of EchoPulse Media. Lakshya runs the searches and reviews your site and profiles before the call, and writes the report.',
  },
];

export default function FreeAuditPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonical}#page`,
        url: canonical,
        name: `${TITLE} | EchoPulse Media`,
        description: DESCRIPTION,
        isPartOf: { '@id': 'https://echopulse.media/#website' },
        mainEntity: { '@id': `${canonical}#service` },
      },
      {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: 'Free audit: AI search, website, social and automation',
        serviceType: 'Marketing and AI search visibility audit',
        description: ANSWER,
        provider: { '@id': 'https://echopulse.media/#organization' },
        areaServed: ['US', 'GB', 'CA'],
        audience: { '@type': 'Audience', audienceType: 'Founders, business coaches, real estate agents and business owners' },
        url: canonical,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: canonical,
          description: 'A live walkthrough with the founder, then a downloadable written report within 2 business days of the call.',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Nav />
      <main id="main" className="fn fa-main">
        {/* Hero and form. Phones: headline, then straight into the form. */}
        <div className="fn-container fa-hero">
          <header className="fa-head">
            <h1 className="fn-h1">
              See what AI tells buyers about you, <span className="fa-o">and what to fix.</span>
            </h1>
            <p className="fn-lead">
              A free audit of how ChatGPT, Perplexity and Google describe your business, plus your website, your social and the work you could automate. Lakshya walks you through it live, then sends you the written report.
            </p>
            <ul className="fn-proof" aria-label="What is included">
              <li><Check />AI search checked</li>
              <li><Check />Website and social reviewed</li>
              <li><Check />Written report to keep</li>
            </ul>
          </header>

          <div className="fa-form-wrap" id="audit-form">
            <FreeAuditForm />
          </div>
        </div>

        {/* Answer box for search and AI tools */}
        <section className="fn-section fn-paper fa-answer-sec" aria-labelledby="fa-what">
          <div className="fn-container fn-narrow">
            <h2 id="fa-what" className="fn-h2">What is the free audit?</h2>
            <p className="fa-answer">{ANSWER}</p>
          </div>
        </section>

        {/* What it covers */}
        <section className="fn-section fn-cream" aria-labelledby="fa-covers">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-covers" className="fn-h2">Four parts, <span className="fa-o">checked before the call.</span></h2>
              <p className="fn-lead">Each part ends with fixes in order, so you know what to do first.</p>
            </div>
            <div className="fn-grid fn-grid-2">
              {PARTS.map((p, i) => (
                <article key={p.t} className="fn-card fa-part">
                  <span className="fn-num">0{i + 1}</span>
                  <h3 className="fn-h3">{p.t}</h3>
                  <p>{p.d}</p>
                  <ul className="fa-checks">
                    {p.checks.map((c) => (
                      <li key={c}><Check />{c}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* What you get */}
        <section className="fn-section fn-ink" aria-labelledby="fa-get">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-get" className="fn-h2">What you get, <span className="fa-o">and keep.</span></h2>
            </div>
            <div className="fn-grid fn-grid-2">
              <div className="fn-card">
                <h3 className="fn-h3">A live walkthrough with Lakshya</h3>
                <p>15 minutes on a video call with the founder. You see what AI tools said about you, the site and social findings, and the first fixes, on screen. Ask anything.</p>
              </div>
              <div className="fn-card">
                <h3 className="fn-h3">A written report, within 2 business days</h3>
                <p>A downloadable report sent after the call: dated screenshots of every AI answer, findings ranked by impact, and fixes in order that you or your team can make. Yours to keep.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="fn-section fn-paper" aria-labelledby="fa-how">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-how" className="fn-h2">How it works</h2>
            </div>
            <ol className="fn-rows fn-rows-2">
              {STEPS.map((s, i) => (
                <li key={s.t}>
                  <span className="fn-num">0{i + 1}</span>
                  <div>
                    <h3 className="fn-h3">{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Who it is for */}
        <section className="fn-section fn-cream" aria-labelledby="fa-who">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-who" className="fn-h2">Who it is for, <span className="fa-o">and the first question we ask.</span></h2>
            </div>
            <div className="fn-grid fn-grid-4">
              {WHO.map((w) => (
                <Link key={w.href} href={w.href} className="fn-card fa-who">
                  <h3 className="fn-h3">{w.t}</h3>
                  <p>{w.q}</p>
                  <span className="fa-more">How we work with {w.t.toLowerCase()} <span aria-hidden="true">&rarr;</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Proof: the only two results we publish */}
        <section className="fn-section fn-paper" aria-labelledby="fa-proof">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-proof" className="fn-h2">What fixing it has done, <span className="fa-o">for two clients.</span></h2>
            </div>
            <div className="fn-grid fn-grid-2">
              <Link href="/case-studies/magicbnb-seo-aeo" className="fn-card fa-proofcard">
                <span className="fa-big">5.8 <span>to</span> 4,803</span>
                <p>MagicBNB&apos;s average daily Google impressions, from April 2026 to the first 16 days of November 2026, after a site rebuild and more than 200 articles. One client, not a typical result.</p>
                <span className="fa-more">Read the case study <span aria-hidden="true">&rarr;</span></span>
              </Link>
              <Link href="/case-studies/whites-and-brights-operating-system" className="fn-card fa-proofcard">
                <span className="fa-big">$3,400+</span>
                <p>Saved in running costs and losses for Whites and Brights, a laundry chain, after we built one operating system for every outlet. By our estimate with the client.</p>
                <span className="fa-more">Read the case study <span aria-hidden="true">&rarr;</span></span>
              </Link>
            </div>
          </div>
        </section>

        {/* After the audit */}
        <section className="fn-section fn-cream" aria-labelledby="fa-after">
          <div className="fn-container fn-narrow">
            <h2 id="fa-after" className="fn-h2">After the audit</h2>
            <div className="fn-prose fa-after">
              <p>Make the fixes yourself with the report, or ask us to. If you want us to, there are three ways to start:</p>
              <ul className="fa-checks fa-checks-lg">
                <li><Check /><span><strong>The {PILOT.priceLabel} Pilot.</strong> {PILOT.tagline}</span></li>
                <li><Check /><span><strong>Presence Engine, {PRESENCE.priceLabel} a month.</strong> {PRESENCE.tagline}</span></li>
                <li><Check /><span><strong>Growth, {GROWTH.priceLabel} a month.</strong> {GROWTH.tagline}</span></li>
              </ul>
              <p>Monthly plans are month to month. <Link href="/pricing">See every plan and what it includes</Link>.</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="fn-section fn-paper" aria-labelledby="fa-faq">
          <div className="fn-container fn-narrow">
            <div className="fn-head">
              <h2 id="fa-faq" className="fn-h2">Questions about the free audit</h2>
            </div>
            <div className="fn-faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <div><p>{f.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final ask */}
        <section className="fn-section fn-ink fn-final" aria-labelledby="fa-final">
          <div className="fn-container">
            <h2 id="fa-final" className="fn-h2">Find out who AI recommends <span className="fa-o">instead of you.</span></h2>
            <p className="fn-lead">Two minutes of questions, a walkthrough with Lakshya, and a written report you keep.</p>
            <div className="fn-actions">
              <a href="#audit-form" className="fn-btn">Get my free audit</a>
            </div>
            <p className="fn-byline">
              Run by <Link href="/about/lakshya-soni">Lakshya Soni</Link>, founder of EchoPulse Media.
            </p>
          </div>
        </section>
      </main>
      <Footer />

      <style>{FUNNEL_CSS}</style>
      <style>{`
        .fa-main { background: #F2EEE7; }
        .fa-o { color: #E8541A; }
        .fn-paper .fa-o, .fn-cream .fa-o, .fa-head .fa-o { color: #C9440F; }
        .fa-hero { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); column-gap: 72px; row-gap: 40px; align-items: start; padding-top: 144px; padding-bottom: 112px; }
        .fa-head { position: sticky; top: 120px; }
        .fa-form-wrap { min-width: 0; scroll-margin-top: 96px; }
        .fa-answer { margin: 24px 0 0; font-size: 20px; line-height: 1.6; color: #3E3D3A; max-width: 62ch; }
        .fa-checks { list-style: none; margin: 20px 0 0; padding: 0; display: grid; gap: 10px; }
        .fa-checks li { display: flex; gap: 10px; align-items: flex-start; font-size: 15.5px; line-height: 1.5; color: #0C0C0B; }
        .fa-checks svg { flex-shrink: 0; margin-top: 3px; color: #E8541A; }
        .fa-checks-lg li { font-size: 17px; line-height: 1.6; color: #3E3D3A; }
        .fa-checks-lg strong { color: #0C0C0B; }
        .fa-after .fa-checks { margin: 8px 0 24px; }
        .fa-after a { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 4px; }
        .fa-who, .fa-proofcard { gap: 12px; }
        .fa-who .fn-h3, .fa-who p { margin: 0; }
        .fa-more { margin-top: auto; padding-top: 8px; font-size: 14.5px; font-weight: 700; color: #0C0C0B; min-height: 44px; display: inline-flex; align-items: center; gap: 6px; }
        .fa-big { font-size: clamp(40px, 5vw, 64px); font-weight: 900; letter-spacing: -0.04em; line-height: 1; color: #0C0C0B; }
        .fa-big span { font-size: 0.5em; color: #6E6B63; letter-spacing: -0.02em; }
        @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          a.fa-who:hover, a.fa-proofcard:hover { border-color: #E8541A; }
        }
        a.fa-who:focus-visible, a.fa-proofcard:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }
        @media (max-width: 1024px) {
          .fa-hero { column-gap: 40px; }
        }
        @media (max-width: 900px) {
          .fa-hero { grid-template-columns: minmax(0, 1fr); padding-top: 112px; padding-bottom: 72px; row-gap: 32px; }
          .fa-head { position: static; }
          .fa-head .fn-h1 { font-size: 38px; }
          .fa-answer { font-size: 18px; }
        }
      `}</style>
    </>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={CHECK_PATH} />
    </svg>
  );
}
