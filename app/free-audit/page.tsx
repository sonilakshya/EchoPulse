import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ogImages } from '@/lib/ogImages';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FreeAuditForm from '@/components/FreeAuditForm';
import { AuditIcon, type AuditIconName } from '@/components/freeAudit/AuditIcons';
import { AiAnswerMock, FounderBlock, LINKEDIN, ReportPreview, VISUALS_CSS } from '@/components/freeAudit/Visuals';
import { FULL_SYSTEM, GROWTH, PILOT, PRESENCE } from '@/lib/pricing';
import PlanButton from '@/components/PlanButton';
import { FUNNEL_CSS, CHECK_PATH } from '@/components/icp/funnelStyles';

/**
 * /free-audit: the free audit every non-video blog post leads with.
 *
 * Offer (owner's answers, 6 Dec 2026): a live walkthrough with Lakshya on the
 * one 15-minute booking event, then a downloadable written report within 2
 * business days of the call. Four parts: AI search (ChatGPT, Perplexity,
 * Google AI Overviews, Gemini), the website (including the SEO basics Google
 * reads), social, and optional automation ideas. For founders, coaches, real
 * estate agents and business owners. No weekly cap.
 *
 * The request is a step-by-step picker (components/FreeAuditForm.tsx), not a
 * long form: tap a card per question, then the details, then the calendar.
 *
 * The page states no dollar value for the audit on purpose: any figure would
 * be invented. Depth is shown through what is checked and what is handed
 * over. Founder facts come only from /about/lakshya-soni.
 */

const canonical = 'https://echopulse.media/free-audit';
const PERSON_ID = 'https://echopulse.media/about/lakshya-soni#person';
const ORG_ID = 'https://echopulse.media/#organization';
/** Set as title.absolute so the layout does not append the brand (50 characters). */
const TITLE = 'Free Digital Presence Audit: AI Search, Website, Social';
const DESCRIPTION =
  'Lakshya Soni audits your business online: what ChatGPT and Google say about you, your website, your social and what to automate. Free, with a written report.';
const OG_TITLE = 'Free digital presence audit by Lakshya Soni | EchoPulse Media';
const UPDATED_ISO = '2026-12-06';
const UPDATED_LABEL = '6 December 2026';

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
    images: ogImages('free-audit'),
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: DESCRIPTION,
    images: ogImages('free-audit'),
  },
};

/** 56 words, quotable on its own. Also the Service description. */
const ANSWER =
  'The EchoPulse Media free digital presence audit is a full check of how a business shows up online, done by founder Lakshya Soni for founders, business owners, coaches and real estate agents. It covers what ChatGPT, Perplexity, Gemini and Google AI Overviews say when buyers ask for what they do (an AI visibility audit), the website, the social profiles and the manual work that could be automated. Lakshya walks through the findings live, then sends a written report.';

const PARTS: Array<{ n: string; t: string; icon: AuditIconName; d: string; checks: string[]; link?: { href: string; text: string } }> = [
  {
    n: '01',
    t: 'AI search: does ChatGPT recommend your business?',
    icon: 'ai',
    d: 'We ask the AI tools the questions your buyers ask, the way they ask them, more than once, because the answers change.',
    checks: [
      'Who ChatGPT, Perplexity, Gemini and Google AI Overviews name when someone asks for what you do, where you do it',
      'What they say when someone asks about you by name, and what they get wrong (old prices, wrong area, a service you stopped)',
      'Which websites, directories and review sites they pull those answers from',
      'What the businesses they name have that you do not: reviews, a clear service page, mentions on lists',
      'The first things to publish or fix so you have a fair chance of being named next time',
    ],
    link: { href: '/services/seo-aeo', text: 'How we do SEO and AI search' },
  },
  {
    n: '02',
    t: 'Your website, read like a buyer and like Google',
    icon: 'site',
    d: 'Checked on a phone first, because that is where your buyers are.',
    checks: [
      'Whether the first screen says who you help, where, and what to do next',
      'How fast it loads and whether anything jumps or breaks on a phone',
      'The page titles and descriptions Google shows in search results',
      'Whether AI tools can read it: crawler access, structured data, a plain page for each service',
      'The path from landing to booking, calling or buying, and where people drop',
    ],
    link: { href: '/services/websites-funnels', text: 'How we build websites' },
  },
  {
    n: '03',
    t: 'Your social, the profiles buyers check before they reply',
    icon: 'social',
    d: 'LinkedIn, Instagram, Facebook, YouTube or TikTok, whichever you use most.',
    checks: [
      'Whether your name, headline and bio say who you help and what you sell',
      'Whether your business details match across social, your site and your Google Business Profile',
      'What your recent posts say, and which ones got saves, comments and replies',
      'The link on each profile, and whether it goes somewhere a buyer can act',
    ],
  },
  {
    n: '04',
    t: 'What to automate (optional)',
    icon: 'auto',
    d: 'Tell us what eats your week. Lakshya looks for the hours.',
    checks: [
      'Enquiries, follow ups, booking reminders and review requests',
      'One to three jobs that could run on their own',
      'Which tools you already pay for that could do them',
      'What it would take to set up, in plain words',
    ],
    link: { href: '/services/automations', text: 'How we set up automations' },
  },
];

const STEPS = [
  { t: 'Pick what you want checked.', d: 'Six quick taps: who you are, what to check, your biggest headache, where your buyers are, your links, and where to send the report. About two minutes.' },
  { t: 'Choose a time with Lakshya.', d: 'The calendar opens right after. Lakshya runs your searches and reads your site and profiles before the call.' },
  { t: 'See it live.', d: '15 minutes on a video call: the AI answers first, then the website and social, then what to fix first.' },
  { t: 'Get the written report.', d: 'A downloadable report within 2 business days of the call. Make the fixes yourself, or ask us to.' },
];

const WHO: Array<{ href: string; t: string; icon: AuditIconName; q: string; d?: string; more: string }> = [
  {
    href: '/founders',
    t: 'Founders',
    icon: 'founder',
    q: 'When a buyer asks ChatGPT for a tool or service like ours, do we come up, or does a competitor?',
    more: 'How we work with founders',
  },
  {
    href: '/coaches',
    t: 'Business coaches and consultants',
    icon: 'coach',
    q: 'Does ChatGPT recommend me when someone asks for a coach like me?',
    d: 'A free marketing audit for coaches, with ideas for the admin that eats your week.',
    more: 'How we work with coaches',
  },
  {
    href: '/real-estate',
    t: 'Real estate agents',
    icon: 'home',
    q: 'Which agent does ChatGPT recommend in my city, and why is it not me?',
    d: 'Includes your Google Business Profile and reviews, even if your site is a brokerage template.',
    more: 'How we work with agents',
  },
  {
    href: '/business-owners',
    t: 'Business owners',
    icon: 'store',
    q: 'Who does ChatGPT send customers to in my town?',
    d: 'A free website and marketing audit for small businesses, plus the jobs your office could stop doing by hand.',
    more: 'How we work with business owners',
  },
];

/** Growth's lines on this page, taken from its scope in lib/pricing.ts (month-one audit, blogs, website, posts, weekly call). */
const GROWTH_LINES = [GROWTH.scope[2], GROWTH.scope[3], GROWTH.scope[6], GROWTH.scope[4], GROWTH.scope[0]];

const FAQ: Array<{ q: string; a: string; link?: { href: string; text: string; before: string; after: string } }> = [
  {
    q: 'Does ChatGPT recommend my business?',
    a: 'Only checking tells you. The answer depends on the question, the city and the day, so Lakshya asks ChatGPT, Perplexity, Gemini and Google AI Overviews the questions your buyers ask, more than once, and saves each answer as a dated screenshot. You see who gets named, including you or not.',
  },
  {
    q: 'Is the audit really free?',
    a: 'Yes. There is nothing to pay and nothing to sign. You get the live walkthrough and the written report, and both are yours to keep whether or not you work with us.',
  },
  {
    q: 'What exactly do I get?',
    a: 'A 15-minute video call with Lakshya Soni, the founder, where you see the findings on screen. Then a downloadable written report within 2 business days of the call, with dated screenshots of the AI answers, every finding ranked by impact, and the fixes in order.',
  },
  {
    q: 'How do I get recommended by ChatGPT?',
    a: 'AI tools name businesses they can find and trust: a clear page for each service and area, accurate listings, reviews, and mentions on sites they already cite. Your report lists which of those you are missing, in order. The full method is in our guide, how to get cited by ChatGPT and Google AI.',
    link: {
      before: 'AI tools name businesses they can find and trust: a clear page for each service and area, accurate listings, reviews, and mentions on sites they already cite. Your report lists which of those you are missing, in order. The full method is in our guide, ',
      href: '/blog/how-to-get-cited-by-chatgpt',
      text: 'how to get cited by ChatGPT and Google AI',
      after: '.',
    },
  },
  {
    q: 'Is this a GEO or AEO audit?',
    a: 'Yes, in part. GEO (generative engine optimization) and AEO (answer engine optimization) both mean getting named in AI answers. The audit covers that, and also your website, your social profiles and, if you want, what you could automate.',
  },
  {
    q: 'If I rank on Google, will ChatGPT recommend me?',
    a: 'Not always. Google rankings help, but AI tools also lean on reviews, directories and lists that mention you. The audit shows both: where you appear on Google and who the AI tools name.',
  },
  {
    q: 'What do you need from me?',
    a: 'Your website, what you sell, where your buyers are, and your main social profile. If you want automation ideas, tell us what takes most of your week. We never ask for logins or passwords.',
  },
  {
    q: 'I do not have a website, or mine is a brokerage template. Can I still get one?',
    a: 'Yes. Give us your Google Business Profile or main social link instead. The audit covers those, what AI tools say about you, and what a first page of your own should do.',
  },
  {
    q: 'Which AI tools do you check?',
    a: 'ChatGPT, Perplexity, Gemini and Google AI Overviews. Each answer is saved as a dated screenshot, because the answers change between people and days.',
  },
  {
    q: 'Can I make the fixes myself?',
    a: 'Yes. The report is written for you or anyone on your team. Many fixes are a change to a page title, a profile line, a listing or a review request.',
  },
  {
    q: 'Who runs the audit?',
    a: 'Lakshya Soni, the founder of EchoPulse Media. Lakshya runs the searches, reviews your site and profiles before the call, takes the call and writes the report. More about Lakshya.',
    link: {
      before: 'Lakshya Soni, the founder of EchoPulse Media. Lakshya runs the searches, reviews your site and profiles before the call, takes the call and writes the report. ',
      href: '/about/lakshya-soni',
      text: 'More about Lakshya',
      after: '.',
    },
  },
  {
    q: 'What happens after the audit?',
    a: `Nothing, unless you ask. If you want EchoPulse to make the fixes, there is a ${PILOT.priceLabel} Pilot (14 days, one-off), Presence Engine at ${PRESENCE.priceLabel} a month, and Growth at ${GROWTH.priceLabel} a month for everything handled. All prices are on the pricing page.`,
    link: {
      before: `Nothing, unless you ask. If you want EchoPulse to make the fixes, there is a ${PILOT.priceLabel} Pilot (14 days, one-off), Presence Engine at ${PRESENCE.priceLabel} a month, and Growth at ${GROWTH.priceLabel} a month for everything handled. All prices are on the `,
      href: '/pricing',
      text: 'pricing page',
      after: '.',
    },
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
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { '@id': 'https://echopulse.media/#website' },
        about: { '@id': `${canonical}#service` },
        mainEntity: { '@id': `${canonical}#service` },
        author: { '@id': PERSON_ID },
        reviewedBy: { '@id': PERSON_ID },
        dateModified: UPDATED_ISO,
        breadcrumb: { '@id': `${canonical}#breadcrumb` },
        primaryImageOfPage: 'https://echopulse.media/lakshya-soni-founder-echopulse-media.jpg',
      },
      {
        // The full Person node lives in app/layout.tsx; repeated here with the
        // same @id so this page alone still ties the audit to a named human.
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Lakshya Soni',
        jobTitle: 'Founder',
        url: 'https://echopulse.media/about/lakshya-soni',
        image: 'https://echopulse.media/lakshya-soni-founder-echopulse-media.jpg',
        sameAs: [LINKEDIN],
        worksFor: { '@id': ORG_ID },
      },
      {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: 'Free digital presence audit',
        alternateName: ['Free AI search audit', 'Free GEO audit', 'Free AEO audit', 'Free website and social media audit'],
        serviceType: 'AI search visibility, website and social media audit',
        description: ANSWER,
        provider: [{ '@id': ORG_ID }, { '@id': PERSON_ID }],
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'Country', name: 'Canada' },
        ],
        audience: { '@type': 'BusinessAudience', audienceType: 'Founders, business owners, business coaches and real estate agents' },
        url: canonical,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: canonical,
          description: 'A 15-minute live walkthrough with Lakshya Soni, then a downloadable written report within 2 business days of the call.',
        },
      },
      {
        // Google stopped showing FAQ rich results in May 2026. Kept because it
        // is valid markup and AI tools quote the visible questions and answers.
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://echopulse.media' },
          { '@type': 'ListItem', position: 2, name: 'Free digital presence audit', item: canonical },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Nav />
      <main id="main" className="fn fa-main">
        {/* Hero and the picker. Phones: headline, then straight into step one. */}
        <div className="fn-container fa-hero">
          <header className="fa-head">
            <h1 className="fn-h1">
              Free digital presence audit for your business, <span className="fa-o">done by Lakshya, not a tool.</span>
            </h1>
            <p className="fn-lead">
              Lakshya Soni, founder of EchoPulse Media, goes through everything a buyer sees before they contact you: what ChatGPT and Google say when someone asks for what you do, your website, your social, and the manual work you could automate. You walk through it together live, then get a written report of what to fix first.
            </p>
            <ul className="fn-proof" aria-label="What is included">
              <li><Check />AI search: who ChatGPT and Google name for you</li>
              <li><Check />Website and social, as buyers see them on a phone</li>
              <li><Check />Automation: the repeat tasks that eat your week</li>
              <li><Check />Written report within 2 business days</li>
            </ul>
            <a href="#audit-form" className="fn-btn fa-jump">Get my free audit</a>
            <div className="fa-by">
              <Image src="/lakshya-soni-founder-echopulse-media.jpg" alt="" width={96} height={96} className="fa-by-img" />
              <p>
                Run by <Link href="/about/lakshya-soni">Lakshya Soni</Link>, founder of EchoPulse Media.{' '}
                <a href={LINKEDIN} target="_blank" rel="me noopener noreferrer">Lakshya on LinkedIn</a>
              </p>
            </div>
          </header>

          <div className="fa-form-wrap" id="audit-form">
            <FreeAuditForm />
          </div>
        </div>

        {/* Answer box for search and AI tools, with the example AI answer */}
        <section className="fn-section fn-paper" aria-labelledby="fa-what">
          <div className="fn-container fa-split">
            <div>
              <h2 id="fa-what" className="fn-h2">What is the EchoPulse free digital presence audit?</h2>
              <p className="fa-answer">{ANSWER}</p>
            </div>
            <AiAnswerMock />
          </div>
        </section>

        {/* What it checks */}
        <section className="fn-section fn-cream" aria-labelledby="fa-covers">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-covers" className="fn-h2">What the free audit checks</h2>
              <p className="fn-lead">Four parts. Lakshya does the checking before the call, so the 15 minutes go on what was found and what to fix first.</p>
            </div>
            <div className="fn-grid fn-grid-2">
              {PARTS.map((p) => (
                <article key={p.t} className="fn-card fa-part">
                  <div className="fa-part-top">
                    <span className="fa-part-ico"><AuditIcon name={p.icon} size={24} /></span>
                    <span className="fa-part-n" aria-hidden="true">{p.n}</span>
                  </div>
                  <h3 className="fn-h3">{p.t}</h3>
                  <p>{p.d}</p>
                  <ul className="fa-checks">
                    {p.checks.map((c) => (
                      <li key={c}><Check />{c}</li>
                    ))}
                  </ul>
                  {p.link && (
                    <Link href={p.link.href} className="fa-more">{p.link.text} <span aria-hidden="true">&rarr;</span></Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* What you get */}
        <section className="fn-section fn-ink" aria-labelledby="fa-get">
          <div className="fn-container fa-split">
            <div>
              <h2 id="fa-get" className="fn-h2">What you get, <span className="fa-o">and keep.</span></h2>
              <div className="fa-get">
                <div>
                  <span className="fa-get-ico"><AuditIcon name="calendar" size={22} /></span>
                  <h3 className="fn-h3">A 15-minute live walkthrough with Lakshya</h3>
                  <p>A video call with the founder. You see the AI answers on screen, with the names of who got recommended, then the website and social findings, then the first fixes. Ask anything.</p>
                </div>
                <div>
                  <span className="fa-get-ico"><AuditIcon name="doc" size={22} /></span>
                  <h3 className="fn-h3">A written report within 2 business days</h3>
                  <p>Sent after the call as a download. Dated screenshots of every AI answer, every finding ranked by how much it matters, and the fixes in order, written so you or anyone on your team can make them. Yours to keep, whether or not you work with us.</p>
                </div>
              </div>
            </div>
            <ReportPreview />
          </div>
        </section>

        {/* Who runs it */}
        <section className="fn-section fn-paper" aria-labelledby="fa-founder">
          <div className="fn-container">
            <FounderBlock />
          </div>
        </section>

        {/* How it works */}
        <section className="fn-section fn-cream" aria-labelledby="fa-how">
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
        <section className="fn-section fn-paper" aria-labelledby="fa-who">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-who" className="fn-h2">Who it is for, <span className="fa-o">and the question we start with</span></h2>
            </div>
            <div className="fn-grid fn-grid-4">
              {WHO.map((w) => (
                <Link key={w.href} href={w.href} className="fn-card fa-who">
                  <span className="fa-part-ico"><AuditIcon name={w.icon} size={22} /></span>
                  <h3 className="fn-h3">{w.t}</h3>
                  <p className="fa-who-q">&ldquo;{w.q}&rdquo;</p>
                  {w.d && <p>{w.d}</p>}
                  <span className="fa-more">{w.more} <span aria-hidden="true">&rarr;</span></span>
                </Link>
              ))}
            </div>
            <p className="fa-market">Based in the US, UK or Canada? Lakshya runs the searches from your market.</p>
          </div>
        </section>

        {/* Proof: the only two results we publish */}
        <section className="fn-section fn-cream" aria-labelledby="fa-proof">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-proof" className="fn-h2">What fixing it has done, <span className="fa-o">for two clients</span></h2>
            </div>
            <div className="fn-grid fn-grid-2">
              <Link href="/case-studies/magicbnb-seo-aeo" className="fn-card fa-proofcard">
                <span className="fa-big">5.8 <span>to</span> 4,803</span>
                <p>MagicBNB&apos;s average daily Google impressions, from April 2026 to 1 to 16 November 2026 (Google Search Console), after EchoPulse rebuilt the site and built the article library. One client, not a typical result.</p>
                <span className="fa-more">Read the MagicBNB case study <span aria-hidden="true">&rarr;</span></span>
              </Link>
              <Link href="/case-studies/whites-and-brights-operating-system" className="fn-card fa-proofcard">
                <span className="fa-big">Over $3,400 <span>saved</span></span>
                <p>For Whites and Brights, a laundry and dry-cleaning chain, after EchoPulse built one operating system for every outlet. By EchoPulse&apos;s estimate with the client.</p>
                <span className="fa-more">Read the Whites and Brights case study <span aria-hidden="true">&rarr;</span></span>
              </Link>
            </div>
          </div>
        </section>

        {/* After the audit: the plans, Growth featured */}
        <section className="fn-section fn-paper" aria-labelledby="fa-after">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-after" className="fn-h2">After the audit</h2>
              <p className="fn-lead">Make the fixes yourself with the report, or ask EchoPulse to make them. If you want help, these are the options. Lakshya will tell you on the call which one fits, or that none does yet.</p>
            </div>
            <div className="fa-plans">
              <article className="fa-plan fa-plan-featured">
                <span className="fa-pill">Everything handled</span>
                <h3 className="fa-plan-name">{GROWTH.name}</h3>
                <p className="fa-plan-price">{GROWTH.priceLabel} <span>a month</span></p>
                <p className="fa-plan-for">For founders, business owners, coaches and agents ready to have their content, website and search handled.</p>
                <p className="fa-plan-tag">{GROWTH.tagline}</p>
                <ul className="fa-checks">
                  {GROWTH_LINES.map((l) => (
                    <li key={l}><Check />{l}</li>
                  ))}
                </ul>
                <div className="fa-plan-btn"><PlanButton planKey="growth" variant="primary" location="free_audit_page" /></div>
              </article>
              <article className="fa-plan">
                <h3 className="fa-plan-name">{PRESENCE.name}</h3>
                <p className="fa-plan-price">{PRESENCE.priceLabel} <span>a month</span></p>
                <p className="fa-plan-for">For founders, business owners, coaches and agents who want to show up every week without filming more.</p>
                <p className="fa-plan-tag">{PRESENCE.tagline}</p>
                <div className="fa-plan-btn"><PlanButton planKey="presence" variant="secondary" location="free_audit_page" /></div>
              </article>
              <article className="fa-plan">
                <h3 className="fa-plan-name">{PILOT.name}</h3>
                <p className="fa-plan-price">{PILOT.priceLabel} <span>one-off</span></p>
                <p className="fa-plan-for">For anyone who wants to see real work before paying monthly.</p>
                <p className="fa-plan-tag">{PILOT.tagline}</p>
                <Link href="/pilot" className="fa-more">What the Pilot includes <span aria-hidden="true">&rarr;</span></Link>
                <div className="fa-plan-btn"><PlanButton planKey="pilot" variant="secondary" location="free_audit_page" /></div>
              </article>
            </div>
            <Link href="/book" className="fa-custom">
              <strong>{FULL_SYSTEM.name}</strong>
              <span>{FULL_SYSTEM.tagline}</span>
              <span className="fa-custom-arrow" aria-hidden="true">&rarr;</span>
            </Link>
            <p className="fa-plans-note">Monthly plans are month to month. <Link href="/pricing">See everything in each plan</Link></p>
          </div>
        </section>

        {/* FAQ */}
        <section className="fn-section fn-cream" aria-labelledby="fa-faq">
          <div className="fn-container fn-narrow">
            <div className="fn-head">
              <h2 id="fa-faq" className="fn-h2">Questions about the free digital presence audit</h2>
            </div>
            <div className="fn-faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <div>
                    <p>
                      {f.link ? (
                        <>
                          {f.link.before}
                          <Link href={f.link.href}>{f.link.text}</Link>
                          {f.link.after}
                        </>
                      ) : (
                        f.a
                      )}
                    </p>
                  </div>
                </details>
              ))}
            </div>
            <p className="fa-updated">Last updated <time dateTime={UPDATED_ISO}>{UPDATED_LABEL}</time>.</p>
          </div>
        </section>

        {/* Final ask */}
        <section className="fn-section fn-ink fn-final" aria-labelledby="fa-final">
          <div className="fn-container">
            <h2 id="fa-final" className="fn-h2">Find out who AI recommends <span className="fa-o">instead of you.</span></h2>
            <p className="fn-lead">Six quick taps, 15 minutes with Lakshya, and a written report you keep.</p>
            <div className="fn-actions">
              <a href="#audit-form" className="fn-btn">Get my free audit</a>
            </div>
            <p className="fn-byline">
              Run by <Link href="/about/lakshya-soni">Lakshya Soni</Link>, founder of <Link href="/">EchoPulse Media</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />

      <style>{FUNNEL_CSS}</style>
      <style>{VISUALS_CSS}</style>
      <style>{`
        .fa-main { background: #F2EEE7; }
        .fa-o { color: #E8541A; }
        .fn-paper .fa-o, .fn-cream .fa-o, .fa-head .fa-o { color: #C9440F; }
        .fa-hero { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); column-gap: 64px; row-gap: 32px; align-items: start; padding-top: 136px; padding-bottom: 112px; }
        .fa-head { position: sticky; top: 120px; }
        .fa-head .fn-h1 { font-size: clamp(38px, 4.2vw, 56px); }
        .fa-by { display: flex; align-items: center; gap: 12px; margin-top: 28px; padding-top: 20px; border-top: 1px solid rgba(12,12,11,0.12); }
        .fa-by-img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
        .fa-by p { margin: 0; font-size: 15px; line-height: 1.5; color: #3E3D3A; }
        .fa-by a { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 3px; }
        .fa-form-wrap { min-width: 0; scroll-margin-top: 96px; }
        .fa-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 64px; align-items: center; }
        .fa-answer { margin: 24px 0 0; font-size: 20px; line-height: 1.6; color: #3E3D3A; max-width: 62ch; }
        .fa-part-ico, .fa-get-ico { display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 14px; background: #0C0C0B; color: #F2EEE7; margin-bottom: 4px; }
        .fa-get-ico { background: #E8541A; color: #fff; margin-bottom: 12px; }
        .fa-get { display: grid; gap: 32px; margin-top: 32px; }
        .fa-get .fn-h3 { margin: 0 0 8px; }
        .fa-get p { margin: 0; color: rgba(242,238,231,0.72); font-size: 16.5px; line-height: 1.6; }
        .fa-checks { list-style: none; margin: 20px 0 0; padding: 0; display: grid; gap: 10px; }
        .fa-checks li { display: flex; gap: 10px; align-items: flex-start; font-size: 15.5px; line-height: 1.5; color: #0C0C0B; }
        .fa-checks svg { flex-shrink: 0; margin-top: 3px; color: #E8541A; }
        .fa-checks-lg li { font-size: 17px; line-height: 1.6; color: #3E3D3A; }
        .fa-checks-lg strong { color: #0C0C0B; }
        .fa-plans-note { margin: 16px 0 0; font-size: 16px; color: #3E3D3A; }
        .fa-plans-note a { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 4px; }
        .fa-who, .fa-proofcard { gap: 12px; }
        .fa-who .fn-h3, .fa-who p { margin: 0; }
        .fa-more { margin-top: auto; padding-top: 8px; font-size: 14.5px; font-weight: 700; color: #0C0C0B; min-height: 44px; display: inline-flex; align-items: center; gap: 6px; }
        .fa-big { font-size: clamp(40px, 5vw, 64px); font-weight: 900; letter-spacing: -0.04em; line-height: 1; color: #0C0C0B; }
        .fa-big span { font-size: 0.5em; color: #6E6B63; letter-spacing: -0.02em; }
        .fn-byline a { color: inherit; }
        .fa-jump { display: none; margin-top: 24px; }
        .fa-part-top { display: flex; align-items: center; justify-content: space-between; }
        .fa-part-n { font-size: 15px; font-weight: 800; color: #C9440F; font-variant-numeric: tabular-nums; }
        .fa-who-q { font-weight: 700; color: #0C0C0B; }
        .fa-market { margin: 24px 0 0; font-size: 16px; color: #3E3D3A; }
        .fa-plans { display: grid; grid-template-columns: 1.25fr 1fr 1fr; gap: 16px; align-items: stretch; }
        .fa-plan { display: flex; flex-direction: column; gap: 10px; padding: 28px; border-radius: 20px; background: #fff; border: 1px solid rgba(12,12,11,0.1); min-width: 0; }
        .fa-plan-featured { background: #0C0C0B; color: #F2EEE7; border-color: #0C0C0B; }
        .fa-pill { align-self: flex-start; padding: 6px 12px; border-radius: 999px; background: #E8541A; color: #fff; font-size: 13px; font-weight: 700; }
        .fa-plan-name { margin: 0; font-size: 22px; font-weight: 900; letter-spacing: -0.02em; }
        .fa-plan-price { margin: 0; font-size: 34px; font-weight: 900; letter-spacing: -0.03em; }
        .fa-plan-price span { font-size: 15px; font-weight: 600; letter-spacing: 0; color: #6E6B63; }
        .fa-plan-featured .fa-plan-price span { color: rgba(242,238,231,0.6); }
        .fa-plan-for { margin: 0; font-size: 15px; line-height: 1.5; color: #5A574F; }
        .fa-plan-tag { margin: 0; font-size: 15.5px; line-height: 1.55; color: #0C0C0B; font-weight: 600; }
        .fa-plan-featured .fa-plan-for { color: rgba(242,238,231,0.66); }
        .fa-plan-featured .fa-plan-tag, .fa-plan-featured .fa-checks li { color: #F2EEE7; }
        .fa-plan .fa-checks { margin-top: 6px; }
        .fa-plan .fa-more { margin-top: 0; padding-top: 0; }
        .fa-plan-btn { margin-top: auto; padding-top: 12px; }
        .fa-custom { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; margin-top: 16px; padding: 18px 22px; border-radius: 16px; border: 1.5px dashed rgba(12,12,11,0.28); color: #0C0C0B; text-decoration: none; font-size: 15.5px; line-height: 1.5; }
        .fa-custom strong { font-size: 17px; }
        .fa-custom span { color: #3E3D3A; flex: 1; min-width: 200px; }
        .fa-custom .fa-custom-arrow { flex: 0; min-width: 0; font-weight: 800; color: #0C0C0B; }
        .fa-updated { margin: 24px 0 0; font-size: 14px; color: #6E6B63; }
        .fn-faq a { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 3px; }
        @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          a.fa-who:hover, a.fa-proofcard:hover, a.fa-custom:hover { border-color: #E8541A; }
        }
        a.fa-who:focus-visible, a.fa-proofcard:focus-visible, a.fa-custom:focus-visible, .fn-faq a:focus-visible, .fa-by a:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }
        @media (max-width: 1024px) {
          .fa-hero { column-gap: 40px; }
          .fa-split { gap: 40px; }
          .fa-plans { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
          .fa-plan-featured { grid-column: 1 / -1; }
        }
        @media (max-width: 900px) {
          .fa-hero { grid-template-columns: minmax(0, 1fr); padding-top: 108px; padding-bottom: 72px; row-gap: 28px; }
          .fa-head { position: static; }
          .fa-head .fn-h1 { font-size: 36px; }
          .fa-by { margin-top: 20px; padding-top: 16px; }
          .fa-split { grid-template-columns: minmax(0, 1fr); }
          .fa-answer { font-size: 18px; }
          .fa-jump { display: inline-flex; }
        }
        @media (max-width: 640px) {
          .fa-plans { grid-template-columns: minmax(0, 1fr); }
          .fa-plan { padding: 22px; }
          /* Phones: headline, one line of copy, then step one of the picker on the first screen. */
          .fa-head .fn-proof, .fa-jump { display: none; }
          .fa-hero { padding-top: 96px; row-gap: 20px; }
          .fa-head .fn-h1 { font-size: 32px; }
          .fa-head .fn-lead { font-size: 16.5px; line-height: 1.55; margin-top: 14px; }
          .fa-by { margin-top: 14px; padding-top: 12px; }
          .fa-by-img { width: 40px; height: 40px; }
          .fa-by p { font-size: 14px; }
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
