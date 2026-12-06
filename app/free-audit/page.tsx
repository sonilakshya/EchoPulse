import type { Metadata } from 'next';
import Link from 'next/link';
import { ogImages } from '@/lib/ogImages';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FreeAuditForm from '@/components/FreeAuditForm';
import { AuditIcon, type AuditIconName } from '@/components/freeAudit/AuditIcons';
import {
  AiAnswerMock,
  CallMock,
  FaceCrop,
  FounderBlock,
  HERO_PARTS,
  HeroFounder,
  HeroParts,
  LINKEDIN,
  ReportPreview,
  VISUALS_CSS,
} from '@/components/freeAudit/Visuals';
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
/** Set as title.absolute so the layout does not append the brand (58 characters). */
const TITLE = 'Free Digital Presence Audit and AI Search Audit by Lakshya';
/** 152 characters. */
const DESCRIPTION =
  'Lakshya Soni, 6 years in marketing and 5 in SEO, checks what ChatGPT and Google say about you, your site and social. Free, with a ranked written report.';
const OG_TITLE = 'Free AI visibility audit by Lakshya Soni, 5 years in SEO | EchoPulse Media';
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

/** About 80 words, quotable on its own. Also the Service description. */
const ANSWER =
  'The EchoPulse Media free digital presence audit is a hands-on review of how a business shows up online, run by founder Lakshya Soni, who has 6 years in marketing and 5 in SEO. Lakshya runs real buyer questions in ChatGPT, Perplexity, Gemini and Google AI Overviews (a free AI visibility audit), then checks the website, schema, Google Business Profile, social profiles and the repeat tasks worth automating. It ends with a 15-minute live walkthrough and a written report within 2 business days.';

const PARTS: Array<{ n: string; t: string; icon: AuditIconName; d: string; checks: string[]; link?: { href: string; text: string } }> = [
  {
    n: '01',
    t: 'AI search: does ChatGPT recommend your business?',
    icon: 'ai',
    d: 'Lakshya writes the questions your buyers actually type, then runs each one in four AI tools, more than once, because the answers shift from run to run.',
    checks: [
      'Who ChatGPT, Perplexity, Gemini and Google AI Overviews name when a buyer asks for what you do, in your area',
      'What they say when asked about you by name, and what is wrong: old prices, the wrong area, a service you dropped',
      'The sources behind each answer: review sites, directories, lists and the competitor pages being quoted',
      'Your entity signals: whether your name, services, area and links match everywhere the AI tools look',
      'The schema on your key pages, and whether it states who you are, what you sell and where',
    ],
    link: { href: '/services/seo-aeo', text: 'How we do SEO and AI search' },
  },
  {
    n: '02',
    t: 'Your website, read like a buyer and like Google',
    icon: 'site',
    d: 'Checked on a phone first. That is where most buyers meet you.',
    checks: [
      'Whether the first screen says who you help, where, and what to do next',
      'Page titles and descriptions that get cut off in phone search results',
      'Load speed, layout jumps and buttons too small to tap',
      'Crawler access, structured data and one clear page per service, so AI tools can read you',
      'The path from landing to a call, booking or sale, and the step where people drop',
    ],
    link: { href: '/services/websites-funnels', text: 'How we build websites' },
  },
  {
    n: '03',
    t: 'Your social, the profiles buyers check before they call',
    icon: 'social',
    d: 'LinkedIn, Instagram, Facebook, YouTube or TikTok, whichever brings you buyers.',
    checks: [
      'Whether your name, headline and bio say who you help and what you sell, in one read',
      'Your link in bio, and whether it lands on a page a buyer can act on',
      'Name, phone, hours and services matching across social, your site and your Google Business Profile',
      'Which recent posts earned saves, comments and DMs, and what they have in common',
    ],
  },
  {
    n: '04',
    t: 'What to automate (optional)',
    icon: 'auto',
    d: 'Tell Lakshya what eats your week. Lakshya matches the repeat tasks to the tools you already pay for.',
    checks: [
      'Enquiry replies, lead follow ups, booking reminders and review requests',
      'The one to three repeat tasks worth automating first',
      'Which of your current tools (CRM, calendar, email, forms) can already do them',
      'What the setup takes, in plain words, before anyone builds anything',
    ],
    link: { href: '/services/automations', text: 'How we set up automations' },
  },
];

/** AI search is the part most people start with, so it gets the featured card. */
const [AI_PART, ...OTHER_PARTS] = PARTS;

const STEPS = [
  { t: 'Pick what you want checked.', d: 'Six quick taps: who you are, what to check, your biggest headache, where your buyers are, your links and your email. About two minutes.' },
  { t: 'Choose a time with Lakshya.', d: 'The calendar opens right after. Before the call, Lakshya runs your buyer questions in the AI tools and reads your site and profiles on a phone.' },
  { t: 'See it live.', d: '15 minutes on a video call. The AI answers first, then your website and social, then the fixes that matter most.' },
  { t: 'Get the written report.', d: 'Within 2 business days of the call, with dated screenshots and fixes ranked by impact. Make them yourself, or ask EchoPulse to.' },
];

const STEP_ICONS: AuditIconName[] = ['names', 'calendar', 'eye', 'doc'];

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
    d: 'A free marketing audit for coaches: your bio, your booking page and the admin that eats your week.',
    more: 'How we work with coaches',
  },
  {
    href: '/real-estate',
    t: 'Real estate agents',
    icon: 'home',
    q: 'Which agent does ChatGPT recommend in my city, and why is it not me?',
    d: 'Your Google Business Profile, reviews and listing pages, even if your site is a brokerage template.',
    more: 'How we work with agents',
  },
  {
    href: '/business-owners',
    t: 'Business owners',
    icon: 'store',
    q: 'Who does ChatGPT send customers to in my town?',
    d: 'A free website and marketing audit for small businesses, plus the office jobs that could stop being done by hand.',
    more: 'How we work with business owners',
  },
];

/** Growth's lines on this page, taken from its scope in lib/pricing.ts (month-one audit, blogs, website, posts, weekly call). */
const GROWTH_LINES = [GROWTH.scope[2], GROWTH.scope[3], GROWTH.scope[6], GROWTH.scope[4], GROWTH.scope[0]];

const FAQ: Array<{ q: string; a: string; link?: { href: string; text: string; before: string; after: string } }> = [
  {
    q: 'Does ChatGPT recommend my business?',
    a: 'Only a check tells you, because the answer changes with the wording, the city and the day. In the EchoPulse free audit, Lakshya Soni runs the questions your buyers actually ask in ChatGPT, Perplexity, Gemini and Google AI Overviews, repeats them, and saves each answer as a dated screenshot. You see who gets named, and whether you do.',
  },
  {
    q: 'Is the audit really free?',
    a: 'Yes. The EchoPulse free digital presence audit costs nothing and there is nothing to sign. You get the 15-minute live walkthrough and the written report, and both are yours to keep whether or not you hire EchoPulse.',
  },
  {
    q: 'What exactly do I get?',
    a: 'Two things. A 15-minute video call where Lakshya Soni shares the findings on screen, then a downloadable written report within 2 business days of the call. The report has dated screenshots of each AI answer, every finding ranked by impact, and the fixes in the order to make them.',
  },
  {
    q: 'How do I get recommended by ChatGPT?',
    a: 'AI tools name businesses they can identify and trust. That means one clear page per service and area, schema that states who you are, the same details on your site, Google Business Profile and directories, recent reviews, and mentions on sites the tools already cite. The audit report lists which of these you are missing, in order. The full method is in our guide, how to get cited by ChatGPT and Google AI.',
    link: {
      before: 'AI tools name businesses they can identify and trust. That means one clear page per service and area, schema that states who you are, the same details on your site, Google Business Profile and directories, recent reviews, and mentions on sites the tools already cite. The audit report lists which of these you are missing, in order. The full method is in our guide, ',
      href: '/blog/how-to-get-cited-by-chatgpt',
      text: 'how to get cited by ChatGPT and Google AI',
      after: '.',
    },
  },
  {
    q: 'Is this a GEO or AEO audit?',
    a: 'Yes, in part. GEO (generative engine optimization) and AEO (answer engine optimization) both mean getting named and quoted in AI answers. The EchoPulse audit covers that, plus the SEO basics underneath it, your website, your social profiles and, if you want, the tasks you could automate.',
  },
  {
    q: 'If I rank on Google, will ChatGPT recommend me?',
    a: 'Not always. Google rankings help, but AI tools also weigh reviews, directories, lists and how consistently your business is described across the web. The audit shows both sides: how you appear in Google results and who the AI tools name instead.',
  },
  {
    q: 'What do you need from me?',
    a: 'Your website, what you sell, where your buyers are, and your main social profile. For automation ideas, add what takes most of your week. Lakshya never asks for logins or passwords, because the audit checks only what a buyer can see.',
  },
  {
    q: 'I do not have a website, or mine is a brokerage template. Can I still get one?',
    a: 'Yes. Share your Google Business Profile or main social profile instead. Lakshya audits those, checks what AI tools say about you, and outlines what a first page of your own should cover.',
  },
  {
    q: 'Which AI tools do you check?',
    a: 'ChatGPT, Perplexity, Gemini and Google AI Overviews. Each question is run more than once and every answer is saved as a dated screenshot, because AI answers change with the person, the wording and the day.',
  },
  {
    q: 'Can I make the fixes myself?',
    a: 'Yes. The audit report is written for you or anyone on your team, and each fix says what to change and where. Many of the top fixes are small: a page title, a bio line, a listing detail, a schema block or a review request.',
  },
  {
    q: 'Who runs the audit?',
    a: 'Lakshya Soni, founder of EchoPulse Media, with 6 years in marketing and 5 in SEO. Lakshya runs the AI searches, reviews your site and profiles before the call, takes the call and writes the report. More about Lakshya.',
    link: {
      before: 'Lakshya Soni, founder of EchoPulse Media, with 6 years in marketing and 5 in SEO. Lakshya runs the AI searches, reviews your site and profiles before the call, takes the call and writes the report. ',
      href: '/about/lakshya-soni',
      text: 'More about Lakshya',
      after: '.',
    },
  },
  {
    q: 'What happens after the audit?',
    a: `Nothing, unless you ask. If you want EchoPulse to make the fixes, there is a ${PILOT.priceLabel} Pilot (14 days, one-off), Presence Engine at ${PRESENCE.priceLabel} a month, and Growth at ${GROWTH.priceLabel} a month with content, website and search handled. Every plan is on the pricing page.`,
    link: {
      before: `Nothing, unless you ask. If you want EchoPulse to make the fixes, there is a ${PILOT.priceLabel} Pilot (14 days, one-off), Presence Engine at ${PRESENCE.priceLabel} a month, and Growth at ${GROWTH.priceLabel} a month with content, website and search handled. Every plan is on the `,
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
        description:
          'Founder of EchoPulse Media with 6 years in marketing and 5 years in SEO. Lakshya Soni runs every EchoPulse free digital presence audit and writes the MagicBNB blog.',
        knowsAbout: [
          'Search engine optimization',
          'Answer engine optimization',
          'Generative engine optimization',
          'AI search visibility',
          'Schema markup',
          'Google Business Profile',
          'Content marketing',
          'Social media marketing',
          'Video editing',
          'Website development',
          'Marketing automation',
        ],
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
        {/* Hero and the picker. Phones: headline and the four parts, then straight into step one; the founder card follows the picker. */}
        <div className="fn-container fa-hero">
          <header className="fah">
            <h1 className="fn-h1">
              Free digital presence audit for your business, <span className="fa-o">done by Lakshya, not a tool.</span>
            </h1>
            <p className="fn-lead fah-lead">
              6 years in marketing, 5 in SEO. Lakshya checks what buyers and AI tools see, then shows you the fixes live and in writing.
            </p>
            <HeroParts />
          </header>

          <div className="fa-form-wrap" id="audit-form">
            <FreeAuditForm />
          </div>

          <div className="fah-by">
            <HeroFounder />
          </div>
        </div>

        {/* Answer box for search and AI tools, with the example AI answer */}
        <section className="fn-section fn-paper" aria-labelledby="fa-what">
          <div className="fn-container fa-split">
            <div>
              <h2 id="fa-what" className="fn-h2">What is the EchoPulse free digital presence audit?</h2>
              <p className="fa-answer">{ANSWER}</p>
              <ul className="fa-tools" aria-label="AI tools checked">
                {['ChatGPT', 'Perplexity', 'Gemini', 'Google AI Overviews'].map((t) => (
                  <li key={t}><Check />{t}</li>
                ))}
              </ul>
            </div>
            <AiAnswerMock />
          </div>
        </section>

        {/* What it checks: AI search as the dark featured card, the other three as ruled columns */}
        <section className="fn-section fn-cream" aria-labelledby="fa-covers">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-covers" className="fn-h2">What the free audit checks</h2>
              <p className="fn-lead">Four parts, checked by hand before the call. The 15 minutes go on what Lakshya found and what to fix first.</p>
            </div>
            <article className="fa-feat">
              <div className="fa-feat-l">
                <span className="fa-pill">Where most people start</span>
                <div className="fa-part-top">
                  <span className="fa-part-ico is-o"><AuditIcon name={AI_PART.icon} size={26} /></span>
                  <span className="fa-part-n" aria-hidden="true">{AI_PART.n}</span>
                </div>
                <h3 className="fa-feat-h">{AI_PART.t}</h3>
                <p>{AI_PART.d}</p>
                {AI_PART.link && (
                  <Link href={AI_PART.link.href} className="fa-more">{AI_PART.link.text} <span aria-hidden="true">&rarr;</span></Link>
                )}
              </div>
              <ul className="fa-checks fa-feat-checks">
                {AI_PART.checks.map((c) => (
                  <li key={c}><Check />{c}</li>
                ))}
              </ul>
            </article>
            <div className="fa-cols">
              {OTHER_PARTS.map((p) => (
                <article key={p.t} className="fa-col">
                  <div className="fa-part-top">
                    <span className="fa-part-ico"><AuditIcon name={p.icon} size={24} /></span>
                    <span className="fa-part-n" aria-hidden="true">{p.n}</span>
                  </div>
                  <h3 className="fn-h3">{p.t}</h3>
                  <p className="fa-col-d">{p.d}</p>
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

        {/* What you get: the report page and the live call */}
        <section className="fn-section fn-paper" aria-labelledby="fa-get">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-get" className="fn-h2">What you get, <span className="fa-o">and keep.</span></h2>
              <p className="fn-lead">A live walkthrough first, then the written report. Both are yours to keep, whether or not you work with us.</p>
            </div>
            <div className="fa-get">
              <div className="fa-get-col">
                <div className="fa-get-item">
                  <span className="fa-get-n" aria-hidden="true">1</span>
                  <div>
                    <h3 className="fn-h3">A 15-minute live walkthrough with Lakshya</h3>
                    <p>Lakshya shares a screen on a video call. First the AI answers and who got named, then the website and social findings, then the first three fixes. Ask anything.</p>
                  </div>
                </div>
                <CallMock />
              </div>
              <div className="fa-get-col">
                <div className="fa-get-item">
                  <span className="fa-get-n is-o" aria-hidden="true">2</span>
                  <div>
                    <h3 className="fn-h3">A written report within 2 business days</h3>
                    <p>A download you keep. Dated screenshots of every AI answer, each finding ranked by impact, and the fixes in order, with what to change and where, so you or anyone on your team can make them.</p>
                  </div>
                </div>
                <ReportPreview />
              </div>
            </div>
          </div>
        </section>

        {/* How it works: the dark band */}
        <section className="fn-section fn-ink" aria-labelledby="fa-how">
          <div className="fn-container">
            <div className="fa-how-head">
              <h2 id="fa-how" className="fn-h2">How it works</h2>
              <a href="#audit-form" className="fn-btn">Get my free audit</a>
            </div>
            <ol className="fa-steps">
              {STEPS.map((s, i) => (
                <li key={s.t}>
                  <span className="fa-step-n">
                    <span>{i + 1}</span>
                    <AuditIcon name={STEP_ICONS[i]} size={20} />
                  </span>
                  <h3 className="fn-h3">{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Who runs it */}
        <section className="fn-section fn-cream" aria-labelledby="fa-founder">
          <div className="fn-container">
            <FounderBlock />
          </div>
        </section>

        {/* Who it is for: one row per audience, the question first */}
        <section className="fn-section fn-paper" aria-labelledby="fa-who">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-who" className="fn-h2">Who it is for, <span className="fa-o">and the question Lakshya runs first</span></h2>
            </div>
            <ul className="fa-who-list">
              {WHO.map((w) => (
                <li key={w.href}>
                  <Link href={w.href} className="fa-who">
                    <span className="fa-part-ico"><AuditIcon name={w.icon} size={22} /></span>
                    <div className="fa-who-main">
                      <h3 className="fn-h3">{w.t}</h3>
                      {w.d && <span className="fa-who-d">{w.d}</span>}
                    </div>
                    <span className="fa-who-q">&ldquo;{w.q}&rdquo;</span>
                    <span className="fa-who-go">
                      <span className="fa-who-more">{w.more}</span>
                      <span className="fa-who-arrow" aria-hidden="true">&rarr;</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="fa-market">Based in the US, UK or Canada? Lakshya runs the searches the way a buyer in your market would.</p>
          </div>
        </section>

        {/* Proof: the only two results we publish */}
        <section className="fn-section fn-cream" aria-labelledby="fa-proof">
          <div className="fn-container">
            <div className="fn-head">
              <h2 id="fa-proof" className="fn-h2">What this work has done, <span className="fa-o">for two clients</span></h2>
            </div>
            <div className="fa-proof">
              <Link href="/case-studies/magicbnb-seo-aeo" className="fn-card fa-proofcard">
                <span className="fa-big">5.8 <span>to</span> 4,803</span>
                <div className="fa-bars" aria-hidden="true">
                  <div><span className="fa-bar-l">April 2026</span><span className="fa-bar"><i style={{ width: `${(5.8 / 4803) * 100}%` }} /></span><b>5.8</b></div>
                  <div><span className="fa-bar-l">1 to 16 Nov 2026</span><span className="fa-bar"><i className="is-o" style={{ width: '100%' }} /></span><b>4,803</b></div>
                </div>
                <p>MagicBNB&apos;s average daily Google impressions, April 2026 against 1 to 16 November 2026 (Google Search Console). Lakshya writes the blog, and EchoPulse rebuilt the site and built the article library. One client, not a typical result.</p>
                <span className="fa-more">Read the MagicBNB case study <span aria-hidden="true">&rarr;</span></span>
              </Link>
              <Link href="/case-studies/whites-and-brights-operating-system" className="fn-card fa-proofcard fa-proof-dark">
                <span className="fa-part-ico is-o"><AuditIcon name="auto" size={24} /></span>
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
              <p className="fn-lead">The report is written so you can make every fix yourself. If you would rather hand it over, these are the options. Lakshya will say on the call which one fits, or that none does yet.</p>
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

        {/* FAQ: heading and a note from Lakshya beside, questions on the right */}
        <section className="fn-section fn-cream" aria-labelledby="fa-faq">
          <div className="fn-container fa-faq-wrap">
            <div className="fa-faq-side">
              <h2 id="fa-faq" className="fn-h2">Questions about the free digital presence audit</h2>
              <div className="fa-ask">
                <FaceCrop size={56} />
                <div>
                  <p className="fa-ask-t">Anything else? Ask Lakshya on the call.</p>
                  <a href="#audit-form" className="fa-ask-link">Get my free audit <span aria-hidden="true">&rarr;</span></a>
                </div>
              </div>
            </div>
            <div>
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
          </div>
        </section>

        {/* Final ask */}
        <section className="fn-section fn-ink fn-final" aria-labelledby="fa-final">
          <div className="fn-container">
            <FaceCrop size={72} className="fa-final-face" alt="Lakshya Soni" />
            <h2 id="fa-final" className="fn-h2">Find out who AI recommends <span className="fa-o">instead of you.</span></h2>
            <p className="fn-lead">Six quick taps, 15 minutes with Lakshya, and a written report with your fixes ranked by impact.</p>
            <ul className="fa-final-parts" aria-label="What the audit covers">
              {HERO_PARTS.map((p) => (
                <li key={p.t}><AuditIcon name={p.icon} size={16} />{p.t}</li>
              ))}
            </ul>
            <div className="fn-actions">
              <a href="#audit-form" className="fn-btn">Get my free audit</a>
            </div>
            <p className="fn-byline">
              Run by <Link href="/about/lakshya-soni">Lakshya Soni</Link>, founder of <Link href="/">EchoPulse Media</Link>. 6 years in marketing, 5 in SEO.
            </p>
          </div>
        </section>
      </main>
      <Footer />

      <style>{FUNNEL_CSS}</style>
      <style>{VISUALS_CSS}</style>
      <style>{PAGE_CSS}</style>
    </>
  );
}

const PAGE_CSS = `
  .fa-main { background: #F2EEE7; overflow-x: clip; }
  .fa-o { color: #E8541A; }
  .fn-paper .fa-o, .fn-cream .fa-o, .fah .fa-o { color: #C9440F; }

  /* Hero: two equal columns on one grid. The H1 and the picker card share a
     top edge; the founder card is pinned to the bottom of the left column so
     it ends on the same line as the picker card. */
  .fa-hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto 1fr; grid-template-areas: "head form" "by form"; column-gap: 64px; row-gap: 16px; align-items: stretch; padding-top: 136px; padding-bottom: 112px; }
  .fah { grid-area: head; min-width: 0; }
  .fah-by { grid-area: by; align-self: end; min-width: 0; }
  .fa-form-wrap { grid-area: form; min-width: 0; display: flex; flex-direction: column; scroll-margin-top: 96px; }
  .fa-form-wrap > .fa-card { flex: 1 0 auto; }
  .fah .fn-h1 { font-size: clamp(40px, 3.6vw, 46px); line-height: 1.02; letter-spacing: -0.04em; margin: 0 0 24px; text-wrap: balance; }
  .fah .fn-h1 .fa-o { display: block; }
  .fah-lead { font-size: 18px; line-height: 1.55; max-width: 44ch; text-wrap: pretty; }

  /* Answer box */
  .fa-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 72px; align-items: center; }
  .fa-answer { margin: 28px 0 0; padding-left: 22px; border-left: 3px solid #E8541A; font-size: 19px; line-height: 1.65; color: #3E3D3A; max-width: 60ch; }
  .fa-tools { list-style: none; margin: 28px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
  .fa-tools li { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; background: #fff; border: 1px solid rgba(12,12,11,0.1); font-size: 14px; font-weight: 700; color: #0C0C0B; }
  .fa-tools svg { color: #E8541A; }

  /* Shared bits */
  .fa-checks { list-style: none; margin: 20px 0 0; padding: 0; display: grid; gap: 12px; }
  .fa-checks li { display: flex; gap: 10px; align-items: flex-start; font-size: 15.5px; line-height: 1.5; color: #0C0C0B; }
  .fa-checks svg { flex-shrink: 0; margin-top: 3px; color: #E8541A; }
  .fa-part-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .fa-part-ico { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; width: 52px; height: 52px; border-radius: 14px; background: #0C0C0B; color: #F2EEE7; }
  .fa-part-ico.is-o { background: #E8541A; color: #fff; }
  .fa-part-n { font-size: 15px; font-weight: 800; color: #C9440F; font-variant-numeric: tabular-nums; }
  .fa-pill { align-self: flex-start; padding: 7px 14px; border-radius: 999px; background: #E8541A; color: #fff; font-size: 13px; font-weight: 700; line-height: 1.2; }
  .fa-more { margin-top: auto; padding-top: 8px; font-size: 14.5px; font-weight: 700; color: #0C0C0B; min-height: 44px; display: inline-flex; align-items: center; gap: 6px; text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 2px; text-underline-offset: 4px; }
  .fa-more:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }

  /* What it checks */
  .fa-feat { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 32px 64px; padding: 44px; border-radius: 24px; background: #0C0C0B; color: #F2EEE7; box-shadow: 0 30px 70px rgba(232,84,26,0.12); }
  .fa-feat-l { display: flex; flex-direction: column; gap: 16px; }
  .fa-feat-l .fa-part-top { justify-content: flex-start; gap: 14px; }
  .fa-feat .fa-part-n { color: #E8541A; }
  .fa-feat-h { margin: 0; font-size: clamp(24px, 2.4vw, 32px); font-weight: 900; letter-spacing: -0.03em; line-height: 1.12; text-wrap: balance; }
  .fa-feat-l p { margin: 0; font-size: 17px; line-height: 1.6; color: rgba(242,238,231,0.72); max-width: 46ch; }
  .fa-feat .fa-more { color: #F2EEE7; }
  .fa-feat-checks { margin: 0; align-self: center; gap: 0; }
  .fa-feat-checks li { color: #F2EEE7; font-size: 16px; padding: 14px 0; border-bottom: 1px solid rgba(242,238,231,0.12); }
  .fa-feat-checks li:first-child { padding-top: 0; }
  .fa-feat-checks li:last-child { border-bottom: 0; padding-bottom: 0; }
  .fa-cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 56px; border-top: 1px solid rgba(12,12,11,0.14); }
  .fa-col { display: flex; flex-direction: column; gap: 12px; padding: 36px 32px 0; min-width: 0; }
  .fa-col:first-child { padding-left: 0; }
  .fa-col:last-child { padding-right: 0; }
  .fa-col + .fa-col { border-left: 1px solid rgba(12,12,11,0.14); }
  .fa-col .fa-part-top { margin-bottom: 8px; }
  .fa-col .fn-h3 { margin: 0; }
  .fa-col-d { margin: 0; font-size: 16px; line-height: 1.55; color: #5A574F; }
  .fa-col .fa-checks { margin-top: 8px; }
  .fa-col .fa-checks li { font-size: 15px; color: #3E3D3A; }

  /* What you get */
  /* Two equal columns on a shared subgrid: the two headings share a row and
     the two mocks start and end on the same lines. */
  .fa-get { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto 1fr; column-gap: 56px; row-gap: 32px; }
  .fa-get-col { display: grid; grid-row: span 2; grid-template-rows: subgrid; min-width: 0; }
  .fa-get-item { display: flex; gap: 16px; align-items: flex-start; max-width: 52ch; }
  .fa-get-item .fn-h3 { margin: 0 0 8px; }
  .fa-get-item p { margin: 0; font-size: 16px; line-height: 1.6; color: #5A574F; }
  .fa-get-n { flex-shrink: 0; width: 34px; height: 34px; border-radius: 50%; background: #0C0C0B; color: #F2EEE7; font-size: 15px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; margin-top: -3px; }
  .fa-get-n.is-o { background: #E8541A; color: #fff; }

  /* How it works */
  .fa-how-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 64px; }
  .fa-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; position: relative; }
  .fa-steps::before { content: ''; position: absolute; left: 28px; right: 28px; top: 28px; height: 1px; background: rgba(242,238,231,0.18); }
  .fa-steps li { position: relative; min-width: 0; }
  .fa-step-n { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; margin-bottom: 24px; border-radius: 50%; background: #1C1B19; border: 1px solid rgba(242,238,231,0.18); color: #F2EEE7; }
  .fa-step-n > span { position: absolute; top: -4px; right: -6px; width: 24px; height: 24px; border-radius: 50%; background: #F2EEE7; color: #0C0C0B; font-size: 12px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; }
  .fa-steps li:first-child .fa-step-n { background: #E8541A; border-color: #E8541A; color: #fff; }
  .fa-steps .fn-h3 { margin: 0 0 8px; }
  .fa-steps p { margin: 0; font-size: 15.5px; line-height: 1.6; color: rgba(242,238,231,0.66); }

  /* Who it is for */
  .fa-who-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid rgba(12,12,11,0.12); }
  .fa-who-list > li { border-bottom: 1px solid rgba(12,12,11,0.12); }
  .fa-who { display: grid; grid-template-columns: 52px minmax(0, 4fr) minmax(0, 5fr) 272px; align-items: center; gap: 16px 32px; padding: 28px 8px; color: #0C0C0B; text-decoration: none; border-radius: 16px; transition: background .2s; }
  .fa-who-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
  .fa-who .fn-h3 { margin: 0; }
  .fa-who-d { font-size: 14.5px; line-height: 1.5; color: #6E6B63; }
  .fa-who-q { font-size: clamp(18px, 1.7vw, 22px); font-weight: 800; letter-spacing: -0.02em; line-height: 1.3; color: #0C0C0B; text-wrap: balance; }
  .fa-who-go { display: inline-flex; align-items: center; justify-content: flex-end; gap: 12px; min-height: 44px; font-size: 14.5px; font-weight: 700; }
  .fa-who-more { text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 2px; text-underline-offset: 4px; }
  .fa-who-arrow { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(12,12,11,0.16); font-size: 18px; transition: background .2s, color .2s, border-color .2s; }
  .fa-market { margin: 24px 0 0; font-size: 16px; color: #3E3D3A; }

  /* Proof */
  .fa-proof { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 16px; }
  .fa-proofcard { gap: 16px; }
  .fa-big { font-size: clamp(40px, 5vw, 64px); font-weight: 900; letter-spacing: -0.04em; line-height: 1; color: #0C0C0B; }
  .fa-big span { font-size: 0.5em; color: #6E6B63; letter-spacing: -0.02em; }
  .fa-bars { display: grid; gap: 10px; margin: 4px 0; }
  .fa-bars > div { display: grid; grid-template-columns: 120px minmax(0, 1fr) 56px; align-items: center; gap: 12px; font-size: 13px; }
  .fa-bar-l { color: #6E6B63; font-weight: 600; }
  .fa-bars b { text-align: right; font-weight: 800; font-variant-numeric: tabular-nums; }
  .fa-bar { height: 12px; border-radius: 99px; background: rgba(12,12,11,0.06); overflow: hidden; }
  .fa-bar i { display: block; height: 100%; min-width: 3px; border-radius: 99px; background: #0C0C0B; }
  .fa-bar i.is-o { background: #E8541A; }
  .fn-cream .fa-proof-dark, .fa-proof-dark { background: #0C0C0B; border-color: #0C0C0B; color: #F2EEE7; }
  .fa-proof-dark .fa-big { color: #F2EEE7; font-size: clamp(36px, 3.8vw, 52px); }
  .fa-proof-dark .fa-big span { color: rgba(242,238,231,0.6); }
  .fa-proof-dark p { color: rgba(242,238,231,0.7); }
  .fa-proof-dark .fa-more { color: #F2EEE7; }

  /* Plans */
  .fa-plans-note { margin: 16px 0 0; font-size: 16px; color: #3E3D3A; }
  .fa-plans-note a { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 4px; }
  .fa-plans { display: grid; grid-template-columns: 1.25fr 1fr 1fr; gap: 16px; align-items: stretch; }
  .fa-plan { display: flex; flex-direction: column; gap: 10px; padding: 28px; border-radius: 20px; background: #fff; border: 1px solid rgba(12,12,11,0.1); min-width: 0; }
  .fa-plan-featured { background: #0C0C0B; color: #F2EEE7; border-color: #0C0C0B; box-shadow: 0 30px 70px rgba(232,84,26,0.12); }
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

  /* FAQ */
  .fa-faq-wrap { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 32px 80px; align-items: start; }
  .fa-faq-side { position: sticky; top: 112px; }
  .fa-ask { display: flex; align-items: center; gap: 14px; margin-top: 32px; padding: 14px; border-radius: 18px; background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.1); }
  .fa-ask-t { margin: 0; font-size: 15.5px; font-weight: 800; line-height: 1.35; color: #0C0C0B; }
  .fa-ask-link { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-size: 14.5px; font-weight: 700; color: #0C0C0B; text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 2px; text-underline-offset: 4px; }
  .fa-updated { margin: 24px 0 0; font-size: 14px; color: #6E6B63; }
  .fn-faq a { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 3px; }

  /* Final */
  .fa-final-face { margin: 0 auto 28px; border-radius: 50%; box-shadow: 0 0 0 4px #0C0C0B, 0 0 0 6px #E8541A; }
  .fa-final-parts { list-style: none; margin: 28px auto 0; padding: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
  .fa-final-parts li { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; border: 1px solid rgba(242,238,231,0.18); font-size: 14px; font-weight: 700; color: #F2EEE7; }
  .fa-final-parts svg { color: #E8541A; }
  .fn-byline a { color: inherit; }

  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    a.fa-who:hover { background: rgba(12,12,11,0.03); }
    a.fa-who:hover .fa-who-arrow { background: #E8541A; border-color: #E8541A; color: #fff; }
    a.fa-proofcard:hover, a.fa-custom:hover { border-color: #E8541A; }
  }
  a.fa-who:focus-visible, a.fa-proofcard:focus-visible, a.fa-custom:focus-visible, .fn-faq a:focus-visible, .fa-ask-link:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }

  @media (max-width: 1100px) {
    .fa-get { column-gap: 32px; }
  }
  @media (max-width: 1024px) {
    .fa-hero { column-gap: 40px; }
    .fa-split { gap: 48px; }
    .fa-feat { padding: 36px; gap: 32px 40px; }
    .fa-col { padding: 32px 24px 0; }
    .fa-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px 32px; }
    .fa-steps::before { display: none; }
    .fa-who { grid-template-columns: 52px minmax(0, 1fr) 44px; }
    .fa-who-q { grid-column: 2 / 3; }
    .fa-who-go { grid-column: 3; grid-row: 1 / span 2; width: auto; }
    .fa-who-more { display: none; }
    .fa-plans { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
    .fa-plan-featured { grid-column: 1 / -1; }
    .fa-faq-wrap { gap: 32px 48px; }
  }
  @media (max-width: 900px) {
    .fa-hero { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; grid-template-areas: "head" "form" "by"; padding-top: 108px; padding-bottom: 72px; row-gap: 28px; }
    .fah .fn-h1 { font-size: 38px; }
    .fa-split, .fa-feat, .fa-proof, .fa-faq-wrap { grid-template-columns: minmax(0, 1fr); }
    .fa-get { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; row-gap: 64px; }
    .fa-get-col { grid-row: auto; grid-template-rows: none; row-gap: 28px; }
    .fa-cols { grid-template-columns: minmax(0, 1fr); border-top: 0; margin-top: 16px; }
    .fa-col, .fa-col:first-child, .fa-col:last-child { padding: 32px 0; }
    .fa-col + .fa-col { border-left: 0; border-top: 1px solid rgba(12,12,11,0.14); }
    .fa-col:last-child { padding-bottom: 0; }
    .fa-faq-side { position: static; }
  }
  @media (max-width: 640px) {
    /* Phones: headline, one line of copy and the four parts, then step one of the picker. */
    .fa-hero { padding-top: 92px; row-gap: 20px; }
    .fah .fn-h1 { font-size: 31px; line-height: 1.04; margin-bottom: 12px; }
    .fah-lead { font-size: 15.5px; line-height: 1.5; max-width: none; }
    .fa-answer { font-size: 17px; padding-left: 16px; }
    .fa-feat { padding: 24px 20px; border-radius: 20px; }
    .fa-feat-checks li { font-size: 15px; }
    .fa-how-head { margin-bottom: 40px; }
    .fa-how-head .fn-btn { width: 100%; }
    .fa-steps { grid-template-columns: minmax(0, 1fr); gap: 0; }
    .fa-steps li { display: grid; grid-template-columns: 48px minmax(0, 1fr); column-gap: 16px; padding: 20px 0; border-top: 1px solid rgba(242,238,231,0.12); }
    .fa-steps li:first-child { border-top: 0; padding-top: 0; }
    .fa-step-n { grid-row: 1 / span 2; width: 48px; height: 48px; margin: 0; }
    /* Who it is for: icon, title and arrow on one line; the note and the question full width below. */
    .fa-who { grid-template-columns: 44px minmax(0, 1fr) 44px; gap: 0 14px; padding: 28px 0; }
    .fa-who-main { display: contents; }
    .fa-who .fa-part-ico { grid-column: 1; grid-row: 1; width: 44px; height: 44px; border-radius: 12px; }
    .fa-who .fn-h3 { grid-column: 2; grid-row: 1; align-self: center; font-size: 19px; }
    .fa-who-d { grid-column: 1 / -1; grid-row: 2; margin-top: 14px; font-size: 15px; }
    .fa-who-q { grid-column: 1 / -1; grid-row: 3; margin-top: 12px; font-size: 18px; }
    .fa-who-go { grid-column: 3; grid-row: 1; }
    .fa-bars > div { grid-template-columns: 112px minmax(0, 1fr) 48px; gap: 10px; font-size: 12.5px; }
    .fa-proofcard { padding: 24px 20px; }
    .fa-custom { flex-direction: column; align-items: flex-start; gap: 6px; padding: 20px; position: relative; padding-right: 56px; }
    .fa-custom span { min-width: 0; flex: none; }
    .fa-custom .fa-custom-arrow { position: absolute; right: 20px; top: 50%; transform: translateY(-50%); }
    .fa-get-item { gap: 14px; }
    .fa-get-item p { font-size: 15.5px; }
    .fa-final-parts li { font-size: 14px; }
    .fa-plans { grid-template-columns: minmax(0, 1fr); }
    .fa-plan { padding: 22px; }
  }
`;

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={CHECK_PATH} />
    </svg>
  );
}
