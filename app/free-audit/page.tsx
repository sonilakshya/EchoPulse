import type { Metadata } from 'next';
import Link from '@/components/IntentLink';
import { ogImages } from '@/lib/ogImages';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FreeAuditForm from '@/components/FreeAuditForm';
import { AuditIcon, type AuditIconName } from '@/components/freeAudit/AuditIcons';
import {
  CallMock,
  FaceCrop,
  FounderBlock,
  HERO_PARTS,
  HeroFounder,
  HeroParts,
  ReportPreview,
  VISUALS_CSS,
} from '@/components/freeAudit/Visuals';
import { ChecksIndex, StickyAuditBar } from '@/components/freeAudit/PageMotion';
import AiAnswerDemo from '@/components/freeAudit/AiAnswerDemo';
import { AiLogo, AI_TOOLS } from '@/components/freeAudit/AiLogos';
import Lit from '@/components/motion/Lit';
import CountUp from '@/components/motion/CountUp';
import Reveal from '@/components/icp/Reveal';
import { GROWTH, PILOT, PRESENCE } from '@/lib/pricing';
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
 *
 * Layout and motion follow content/blog-data/_page-audit/ui-motion.md: ink
 * bands for How it works, the proof and the close; CSS and
 * IntersectionObserver motion only (components/motion, lib/revealOnce),
 * each with a prefers-reduced-motion fallback; never on the H1.
 *
 * The Person node lives once in app/layout.tsx; this page references it by
 * @id only.
 */

const canonical = 'https://echopulse.media/free-audit';
const PERSON_ID = 'https://echopulse.media/about/lakshya-soni#person';
const ORG_ID = 'https://echopulse.media/#organization';
/** Set as title.absolute; carries the brand itself so it reads as an EchoPulse Media page when shown as a sitelink (59 characters). */
const TITLE = 'Free Digital Presence and AI Search Audit | EchoPulse Media';
/** 154 characters. Names the brand so it reads as an EchoPulse Media page when shown as a sitelink. */
const DESCRIPTION =
  'A free audit by Lakshya Soni, founder of EchoPulse Media: what ChatGPT and Google say about your business, plus your site and social, in a written report.';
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

/** About 60 words, quotable on its own. Also the Service description. */
const ANSWER =
  'The EchoPulse Media free digital presence audit shows what ChatGPT, Perplexity, Gemini and Google AI Overviews say when buyers ask for what you sell, and who they name instead. Founder Lakshya Soni runs the searches by hand, reviews your website, Google Business Profile and social profiles, walks you through it in 15 minutes, then sends a written report within 2 business days.';

/** The in-page anchor label. Same words as every other ask on this page. */
const ASK = 'Get my free audit';

const PARTS: Array<{ id: string; short: string; n: string; t: string; icon: AuditIconName; d: string; checks: string[]; link?: { href: string; text: string } }> = [
  {
    id: 'fa-part-ai',
    short: 'AI search',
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
    id: 'fa-part-site',
    short: 'Website',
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
    id: 'fa-part-social',
    short: 'Social',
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
    id: 'fa-part-auto',
    short: 'Automation',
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

const CHECK_INDEX = PARTS.map((p) => ({ id: p.id, t: p.short, icon: p.icon }));

const STEPS = [
  { t: 'Pick what you want checked.', d: 'Six short steps: who you are, what to check, your biggest headache, where your buyers are, your links and your email. About two minutes, mostly taps.' },
  { t: 'Choose a time with Lakshya.', d: 'The calendar opens right after. Before the call, Lakshya runs your buyer questions in the AI tools and reads your site and profiles on a phone.' },
  { t: 'See it live.', d: '15 minutes on a video call. The AI answers first, then your website and social, then the fixes that matter most.' },
  { t: 'Get the written report.', d: 'Within 2 business days of the call, with dated screenshots and fixes ranked by impact. Make them yourself, or ask EchoPulse to.' },
];

const STEP_ICONS: AuditIconName[] = ['names', 'calendar', 'eye', 'doc'];

/** What an AI search audit is, in one quotable paragraph (also the FAQ answer below). */
const AI_AUDIT_DEF =
  'An AI search audit checks how a business shows up in answers from ChatGPT, Perplexity, Gemini and Google AI Overviews: whether it is named, what is said about it, and which sources the answer comes from. People also call it an AI visibility audit, a GEO audit (generative engine optimization) or an AEO audit (answer engine optimization). They mean the same check. The EchoPulse Media free audit runs it by hand, then adds the website and social review underneath, because those are the pages AI tools read.';

/** An instant scoring tool against the audit Lakshya runs. No competitor is named or scored. */
const TOOL_VS: Array<{ row: string; tool: string; us: string }> = [
  { row: 'Who runs it', tool: 'Software', us: 'Lakshya Soni, founder of EchoPulse Media' },
  { row: 'Questions asked', tool: 'A generic set for your category', us: 'The questions your buyers type, in your area, written for your business' },
  { row: 'Result', tool: 'A score', us: 'Dated screenshots of each AI answer and fixes ranked by impact' },
  { row: 'Beyond AI answers', tool: 'Usually nothing', us: 'Your website, social profiles and, if you want, what to automate' },
  { row: 'Time', tool: 'Minutes', us: 'A 15-minute live walkthrough, then a written report within 2 business days' },
  { row: 'Cost', tool: 'Often free, with a paid tracker after', us: 'Free. The report is yours to keep whether or not you work with EchoPulse' },
];

/** The do-it-yourself check. A plain ordered list on purpose: no HowTo markup. */
const DIY: string[] = [
  'Open ChatGPT, Perplexity and Gemini logged out, or in a private window.',
  'Ask the question a buyer would ask, without your business name. For example: \u201cWho is the best business coach for agency owners in Austin?\u201d',
  'Ask it three or four ways, and again on another day. The answers change.',
  'Ask \u201cWhere did that answer come from?\u201d and note the sites it names.',
  'Ask about your business by name and check every fact: services, prices, area.',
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


const FAQ: Array<{ q: string; a: string; link?: { href: string; text: string; before: string; after: string } }> = [
  {
    q: 'Is the call a sales call?',
    a: 'The call is the audit. The 15 minutes go on what Lakshya Soni found: the AI answers first, then your website and social, then the fixes to make first. If you ask what EchoPulse would do, Lakshya gives you the options and the prices. Either way, the written report follows within 2 business days and is yours to keep whether or not you work with EchoPulse.',
  },
  {
    q: 'Is there a free audit that checks if ChatGPT recommends my business?',
    a: 'Yes. EchoPulse Media runs a free audit for founders, business owners, coaches and real estate agents that checks exactly this. Lakshya Soni, the founder, asks ChatGPT, Perplexity, Gemini and Google AI Overviews the questions your buyers ask, saves each answer as a dated screenshot, and shows you who gets named. You get a 15-minute walkthrough and a written report within 2 business days.',
  },
  {
    q: 'Does ChatGPT recommend my business?',
    a: 'Only a check of real buyer questions tells you, because ChatGPT\u2019s answer changes with the wording, the city and the day. In the EchoPulse free audit, Lakshya Soni runs the questions your buyers actually ask in ChatGPT, Perplexity, Gemini and Google AI Overviews, repeats them, and saves each answer as a dated screenshot. You see who gets named, and whether you do.',
  },
  {
    q: 'What is an AI search audit?',
    a: 'An AI search audit checks whether AI answer tools name your business, what they say about it, and which sources they use. It is also called an AI visibility audit, a GEO audit or an AEO audit. The EchoPulse Media version is free and run by Lakshya Soni by hand, and it also reviews your website and social profiles.',
  },
  {
    q: 'Is the audit really free?',
    a: 'Yes. The EchoPulse Media free digital presence audit costs nothing and there is nothing to sign. Lakshya Soni gives you the 15-minute live walkthrough and the written report, and both are yours to keep whether or not you hire EchoPulse.',
  },
  {
    q: 'What exactly do I get?',
    a: 'Two things. A 15-minute video call where Lakshya Soni shares the findings on screen, then a downloadable written report within 2 business days of the call. The report has dated screenshots of each AI answer, every finding ranked by impact, and the fixes in the order to make them.',
  },
  {
    q: 'How is this different from a free AI visibility tool?',
    a: 'An instant tool gives you a score from a generic set of questions. In the EchoPulse Media audit, Lakshya Soni writes the questions your buyers actually ask, runs each one more than once, and ranks the fixes by impact across AI answers, your website and your social profiles. You also get 15 minutes on a call to ask questions.',
  },
  {
    q: 'How long does the free audit take?',
    a: 'About two minutes to request, then a 15-minute video call with Lakshya Soni. The written report from EchoPulse Media arrives within 2 business days of the call.',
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
      // Lakshya is the Person node defined once in app/layout.tsx; referenced
      // here by @id only (author, reviewedBy, provider).
      {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: 'Free digital presence audit',
        alternateName: ['Free AI search audit', 'Free GEO audit', 'Free AEO audit', 'Free website and social media audit'],
        serviceType: 'AI search visibility, website and social media audit',
        description: ANSWER,
        provider: [{ '@id': ORG_ID }, { '@id': PERSON_ID }],
        areaServed: AREA,
        audience: { '@type': 'BusinessAudience', audienceType: 'Founders, business owners, business coaches and real estate agents' },
        url: canonical,
        offers: {
          '@type': 'Offer',
          '@id': `${canonical}#offer`,
          name: 'Free digital presence audit',
          price: '0',
          priceCurrency: 'USD',
          priceSpecification: { '@type': 'PriceSpecification', price: '0', priceCurrency: 'USD' },
          availability: 'https://schema.org/InStock',
          eligibleRegion: AREA,
          url: canonical,
          description: 'A 15-minute live walkthrough with Lakshya Soni, then a downloadable written report within 2 business days of the call.',
          itemOffered: { '@id': `${canonical}#service` },
          offeredBy: { '@id': ORG_ID },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <Nav />
      <main id="main" className="fn fa-main">
        {/* Hero and the picker. Phones: headline, lead, then straight into step one; the four parts and the founder card follow the picker. */}
        <div className="fn-container fa-hero">
          <header className="fah">
            <h1 className="fn-h1">
              Free digital presence audit for your business, <span className="fa-o">done by Lakshya, not a tool.</span>
            </h1>
            <p className="fn-lead fah-lead">
              6 years in marketing, 5 in SEO. Lakshya checks what buyers and AI tools see, then shows you the fixes live and in writing.
            </p>
          </header>

          <div className="fah-parts">
            <HeroParts />
          </div>

          <div className="fa-form-wrap" id="audit-form">
            <FreeAuditForm />
          </div>

          <div className="fah-by">
            <HeroFounder />
          </div>
        </div>

        {/* Who it is for: one row per audience, the question first. Moved up so the page is about the visitor from the first scroll. */}
        <section className="fn-section fn-paper" aria-labelledby="fa-who">
          <div className="fn-container">
            <Reveal className="fn-head">
              <h2 id="fa-who" className="fn-h2">Who it is for, <span className="fa-o">and the question Lakshya runs first</span></h2>
            </Reveal>
            <Lit as="ul" className="fa-who-list fa-stagger">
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
            </Lit>
            <p className="fa-market">Based in the US, UK or Canada? Lakshya runs the searches the way a buyer in your market would.</p>
          </div>
        </section>

        {/* Answer box for search and AI tools, with the example AI answer in the wider column */}
        <section className="fn-section fn-cream" aria-labelledby="fa-what">
          <div className="fn-container fa-split">
            <Reveal>
              <h2 id="fa-what" className="fn-h2">What is the EchoPulse free digital presence audit?</h2>
              <p className="fa-answer">{ANSWER}</p>
              <ul className="fa-tools" aria-label="AI tools checked">
                {AI_TOOLS.map((t) => (
                  <li key={t.key}><AiLogo tool={t.key} size={16} />{t.long}</li>
                ))}
              </ul>
            </Reveal>
            <div className="fa-ai-wrap">
              <AiAnswerDemo />
            </div>
          </div>
        </section>

        {/* What it checks: a sticky index on the left, AI search as the one dark card, then three ruled rows */}
        <section className="fn-section fn-paper" aria-labelledby="fa-covers">
          <div className="fn-container fa-checks-wrap">
            <div className="fa-checks-side">
              <h2 id="fa-covers" className="fn-h2">What the free audit checks</h2>
              <p className="fn-lead">Four parts, checked by hand before the call. The 15 minutes go on what Lakshya found and what to fix first.</p>
              <ChecksIndex items={CHECK_INDEX} />
            </div>
            <div className="fa-checks-main">
              <article className="fa-feat" id={AI_PART.id}>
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
              <Lit as="ol" className="fa-rows fa-stagger">
                {OTHER_PARTS.map((p) => (
                  <li key={p.t} id={p.id} className="fa-row">
                    <div className="fa-part-top">
                      <span className="fa-part-ico"><AuditIcon name={p.icon} size={24} /></span>
                      <span className="fa-part-n" aria-hidden="true">{p.n}</span>
                    </div>
                    <div className="fa-row-main">
                      <h3 className="fn-h3">{p.t}</h3>
                      <p className="fa-col-d">{p.d}</p>
                      {p.link && (
                        <Link href={p.link.href} className="fa-more">{p.link.text} <span aria-hidden="true">&rarr;</span></Link>
                      )}
                    </div>
                    <ul className="fa-checks fa-row-checks">
                      {p.checks.map((c) => (
                        <li key={c}><Check />{c}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </Lit>
            </div>
          </div>
        </section>

        {/* How it works: the ink band, with a line that fills as you scroll */}
        <section className="fn-section fn-ink" aria-labelledby="fa-how">
          <div className="fn-container">
            <div className="fa-how-head">
              <h2 id="fa-how" className="fn-h2">How it works</h2>
              <a href="#audit-form" className="fn-btn fa-how-top">{ASK}</a>
            </div>
            <Lit as="ol" className="fa-steps" inset="20%">
              {STEPS.map((s, i) => (
                <li key={s.t} style={{ ['--i' as string]: i }}>
                  <span className="fa-step-n">
                    <span>{i + 1}</span>
                    <AuditIcon name={STEP_ICONS[i]} size={20} />
                  </span>
                  <h3 className="fn-h3">{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </Lit>
            <a href="#audit-form" className="fn-btn fa-how-end">{ASK}</a>
          </div>
        </section>

        {/* What you get: the report large on the left, the call smaller on the right, dropped lower */}
        <section className="fn-section fn-cream" aria-labelledby="fa-get">
          <div className="fn-container">
            <Reveal className="fn-head">
              <h2 id="fa-get" className="fn-h2">What you get, <span className="fa-o">and keep.</span></h2>
              <p className="fn-lead">A live walkthrough first, then the written report. Both are yours to keep, whether or not you work with us.</p>
            </Reveal>
            <div className="fa-get">
              <div className="fa-get-call">
                <div className="fa-get-item">
                  <span className="fa-get-n" aria-hidden="true">1</span>
                  <div>
                    <h3 className="fn-h3">A 15-minute live walkthrough with Lakshya</h3>
                    <p>Lakshya shares a screen on a video call. First the AI answers and who got named, then the website and social findings, then the first three fixes. Ask anything.</p>
                  </div>
                </div>
                <Reveal><CallMock /></Reveal>
              </div>
              <div className="fa-get-report">
                <div className="fa-get-item">
                  <span className="fa-get-n is-o" aria-hidden="true">2</span>
                  <div>
                    <h3 className="fn-h3">A written report within 2 business days</h3>
                    <p>A download you keep. Dated screenshots of every AI answer, each finding ranked by impact, and the fixes in order, with what to change and where, so you or anyone on your team can make them.</p>
                  </div>
                </div>
                <Reveal><ReportPreview /></Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* The category, the difference from a scoring tool, and the check anyone can run. No HowTo markup. */}
        <section className="fn-section fn-paper" aria-labelledby="fa-ai-audit">
          <div className="fn-container">
            <div className="fa-geo">
              <Reveal>
                <h2 id="fa-ai-audit" className="fn-h2">What is an AI search audit, or a GEO audit?</h2>
                <p className="fa-def">{AI_AUDIT_DEF}</p>
              </Reveal>
              <div>
                <h2 id="fa-diy" className="fn-h2 fa-h2-sm">How to check what ChatGPT says about your business yourself</h2>
                <ol className="fa-diy">
                  {DIY.map((d) => <li key={d}>{d}</li>)}
                </ol>
                <p className="fa-diy-after">That is what Lakshya does before your call, for every tool, with each answer saved as a dated screenshot. Then the report says what to fix so the answer changes.</p>
                <p className="fa-diy-after">Only want the AI side, in more depth? <Link href="/free-ai-visibility-audit">See the free AI visibility audit</Link>.</p>
              </div>
            </div>
            <div className="fa-vs-wrap">
              <h2 id="fa-vs" className="fn-h2 fa-h2-sm">Free AI audit tool or a person: what is the difference?</h2>
              <div className="fa-vs-scroll">
                <table className="fa-vs">
                  <caption className="sr-only">An instant AI visibility tool compared with the EchoPulse Media free audit</caption>
                  <thead>
                    <tr>
                      <td />
                      <th scope="col">Instant AI visibility tool</th>
                      <th scope="col" className="is-ours">EchoPulse Media free audit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TOOL_VS.map((r) => (
                      <tr key={r.row}>
                        <th scope="row">{r.row}</th>
                        <td data-label="Instant AI visibility tool">{r.tool}</td>
                        <td data-label="EchoPulse Media free audit" className="is-ours"><Check />{r.us}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="fa-vs-note">
                Tools are good for a quick look. A score does not tell you which page to change first. The report does. If you are weighing paid help, see{' '}
                <Link href="/compare/ai-search-services">AEO and GEO services compared by price</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* Who runs it */}
        <section className="fn-section fn-cream" aria-labelledby="fa-founder">
          <div className="fn-container">
            <FounderBlock />
          </div>
        </section>

        {/* Proof: the only two results we publish, on an ink band, counted up once */}
        <section className="fn-section fn-ink" aria-labelledby="fa-proof">
          <div className="fn-container">
            <Reveal className="fn-head">
              <h2 id="fa-proof" className="fn-h2">What this work has done, <span className="fa-o">for two clients</span></h2>
            </Reveal>
            <Lit className="fa-proof fa-stagger" inset="15%">
              <Link href="/case-studies/magicbnb-seo-aeo" className="fn-card fa-proofcard">
                <span className="fa-big">5.8 <span>to</span> <CountUp to={4803} from={5.8} className="fa-big-n" /></span>
                <div className="fa-meters" aria-hidden="true">
                  <div><span className="fa-meter-l">April 2026</span><span className="fa-meter"><i style={{ ['--f' as string]: 5.8 / 4803 }} /></span><b>5.8</b></div>
                  <div><span className="fa-meter-l">1 to 16 Nov 2026</span><span className="fa-meter"><i className="is-o" style={{ ['--f' as string]: 1 }} /></span><b>4,803</b></div>
                </div>
                <p>MagicBNB&apos;s average daily Google impressions, April 2026 against 1 to 16 November 2026 (Google Search Console). Lakshya writes the blog, and EchoPulse rebuilt the site and built the article library. One client, not a typical result.</p>
                <span className="fa-more">Read the MagicBNB case study <span aria-hidden="true">&rarr;</span></span>
              </Link>
              <Link href="/case-studies/whites-and-brights-operating-system" className="fn-card fa-proofcard">
                <span className="fa-part-ico is-o"><AuditIcon name="auto" size={24} /></span>
                <span className="fa-big">Over <CountUp to={3400} prefix="$" delay={150} className="fa-big-n fa-big-n-s" /> <span>saved</span></span>
                <p>For Whites and Brights, a laundry and dry-cleaning chain, after EchoPulse built one operating system for every outlet. By EchoPulse&apos;s estimate with the client.</p>
                <span className="fa-more">Read the Whites and Brights case study <span aria-hidden="true">&rarr;</span></span>
              </Link>
            </Lit>
          </div>
        </section>

        {/* FAQ: heading and a note from Lakshya beside, questions on the right */}
        <section className="fn-section fn-paper" aria-labelledby="fa-faq">
          <div className="fn-container fa-faq-wrap">
            <div className="fa-faq-side">
              <h2 id="fa-faq" className="fn-h2">Questions about the free digital presence audit</h2>
              <div className="fa-ask">
                <FaceCrop size={56} />
                <div>
                  <p className="fa-ask-t">Anything else? Ask Lakshya on the call.</p>
                  <a href="#audit-form" className="fa-ask-link">{ASK} <span aria-hidden="true">&rarr;</span></a>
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

        {/* After the audit: one paragraph, prices from lib/pricing.ts, one link. No buy buttons on this page. */}
        <section className="fn-section fn-cream fa-after-sec" aria-labelledby="fa-after">
          <div className="fn-container">
            <div className="fa-after">
              <h2 id="fa-after" className="fn-h2 fa-h2-sm">After the audit, if you want help</h2>
              <p>
                Most fixes in the report are ones you or your team can make. If you would rather hand them over, there is the {PILOT.priceLabel} {PILOT.name} (14 days, one-off),{' '}
                {PRESENCE.name} at {PRESENCE.priceLabel} a month, or {GROWTH.name} at {GROWTH.priceLabel} a month, which starts with a fuller version of this audit in month one. Lakshya will say on the call which one fits, or that none does yet. Monthly plans are month to month.{' '}
                <Link href="/pricing">See what each plan includes</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* Final ask */}
        <section className="fn-section fn-ink fn-final" id="fa-final" aria-labelledby="fa-final-h">
          <div className="fn-container">
            <FaceCrop size={72} className="fa-final-face" alt="Lakshya Soni" />
            <h2 id="fa-final-h" className="fn-h2">Find out who AI recommends <span className="fa-o">instead of you.</span></h2>
            <p className="fn-lead">Six short steps, 15 minutes with Lakshya, and a written report with your fixes ranked by impact.</p>
            <ul className="fa-final-parts" aria-label="What the audit covers">
              {HERO_PARTS.map((p) => (
                <li key={p.t}><AuditIcon name={p.icon} size={16} />{p.t}</li>
              ))}
            </ul>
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
  .fa-main { background: #F2EEE7; overflow-x: clip; }
  .fa-o { color: #E8541A; }
  .fn-paper .fa-o, .fn-cream .fa-o, .fah .fa-o { color: #C9440F; }

  /* Hero: two equal columns. Left: the H1 and lead, the four parts, the
     founder card pinned to the bottom. Right: the picker. */
  .fa-hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto auto 1fr; grid-template-areas: "head form" "parts form" "by form"; column-gap: 64px; row-gap: 16px; align-items: stretch; padding-top: 136px; padding-bottom: 112px; }
  .fah { grid-area: head; min-width: 0; }
  .fah-parts { grid-area: parts; min-width: 0; }
  .fah-parts .fv-parts { margin-top: 24px; }
  .fah-by { grid-area: by; align-self: end; min-width: 0; }
  .fa-form-wrap { grid-area: form; min-width: 0; display: flex; flex-direction: column; scroll-margin-top: 96px; }
  .fa-form-wrap > .fa-card { flex: 1 0 auto; }
  .fah .fn-h1 { font-size: clamp(40px, 3.6vw, 46px); line-height: 1.02; letter-spacing: -0.04em; margin: 0 0 24px; text-wrap: balance; }
  .fah .fn-h1 .fa-o { display: block; }
  .fah-lead { font-size: 18px; line-height: 1.55; max-width: 44ch; text-wrap: pretty; }

  /* Hero entrance (load, CSS only). Never the H1 or the lead (the LCP text);
     the picker moves without fading so it paints at once. */
  @media (prefers-reduced-motion: no-preference) {
    .fah-parts li { animation: fa-rise .48s cubic-bezier(.16,1,.3,1) both; }
    .fah-parts li:nth-child(1) { animation-delay: 80ms; }
    .fah-parts li:nth-child(2) { animation-delay: 140ms; }
    .fah-parts li:nth-child(3) { animation-delay: 200ms; }
    .fah-parts li:nth-child(4) { animation-delay: 260ms; }
    .fa-form-wrap { animation: fa-lift .48s cubic-bezier(.16,1,.3,1) 120ms both; }
    .fah-by { animation: fa-rise .48s cubic-bezier(.16,1,.3,1) 320ms both; }
  }
  @keyframes fa-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
  @keyframes fa-lift { from { transform: translateY(12px); } to { transform: none; } }

  /* Scroll reveals with stagger (components/motion/Lit): final state in the
     HTML; hidden only once armed below the fold. */
  @media (prefers-reduced-motion: no-preference) {
    .fa-stagger > * { transition: opacity .5s cubic-bezier(.16,1,.3,1), transform .5s cubic-bezier(.16,1,.3,1); }
    .fa-stagger[data-armed]:not([data-lit]) > * { opacity: 0; transform: translateY(16px); }
    .fa-stagger > :nth-child(2) { transition-delay: 60ms; }
    .fa-stagger > :nth-child(3) { transition-delay: 120ms; }
    .fa-stagger > :nth-child(n+4) { transition-delay: 180ms; }
  }

  /* Answer box: 5 / 7, the AI answer mock in the wider column */
  .fa-split { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 72px; align-items: center; }
  .fa-answer { margin: 28px 0 0; padding-left: 22px; border-left: 3px solid #E8541A; font-size: 18px; line-height: 1.6; color: #3E3D3A; max-width: 54ch; }
  .fa-tools { list-style: none; margin: 28px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; max-width: 440px; }
  .fa-tools li { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; background: #fff; border: 1px solid rgba(12,12,11,0.1); font-size: 14px; font-weight: 700; color: #0C0C0B; }
  .fa-ai-wrap { margin-top: -24px; min-width: 0; }

  /* Shared bits */
  .fa-checks { list-style: none; margin: 20px 0 0; padding: 0; display: grid; gap: 12px; }
  .fa-checks li { display: flex; gap: 10px; align-items: flex-start; font-size: 15.5px; line-height: 1.5; color: #0C0C0B; }
  .fa-checks svg { flex-shrink: 0; margin-top: 3px; color: #E8541A; }
  .fa-part-top { display: flex; align-items: center; justify-content: flex-start; gap: 14px; }
  .fa-part-ico { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; width: 52px; height: 52px; border-radius: 14px; background: #0C0C0B; color: #F2EEE7; }
  .fa-part-ico.is-o { background: #E8541A; color: #fff; }
  .fa-part-n { font-size: 15px; font-weight: 800; color: #C9440F; font-variant-numeric: tabular-nums; }
  .fa-pill { align-self: flex-start; padding: 7px 14px; border-radius: 999px; background: #E8541A; color: #fff; font-size: 13px; font-weight: 700; line-height: 1.2; }
  .fa-more { margin-top: auto; padding-top: 8px; font-size: 14.5px; font-weight: 700; color: #0C0C0B; min-height: 44px; display: inline-flex; align-items: center; gap: 6px; text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 2px; text-underline-offset: 4px; }
  .fa-more:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }
  .fa-h2-sm { font-size: clamp(26px, 2.4vw, 34px); }

  /* What it checks: sticky index left (4 / 12), the parts right (8 / 12) */
  .fa-checks-wrap { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 32px 64px; align-items: start; }
  .fa-checks-side { position: sticky; top: 112px; }
  .fa-checks-side .fn-lead { margin-top: 16px; font-size: 17px; }
  .fa-index { list-style: none; margin: 32px 0 0; padding: 0; border-top: 1px solid rgba(12,12,11,0.12); }
  .fa-index li { border-bottom: 1px solid rgba(12,12,11,0.12); }
  .fa-index a { position: relative; display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 4px; font-size: 16px; font-weight: 700; color: #6E6B63; text-decoration: none; transition: color .2s; }
  .fa-index a svg { color: currentColor; }
  .fa-index-n { width: 24px; font-size: 13px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .fa-index a::before { content: ''; position: absolute; left: -16px; top: 14px; bottom: 14px; width: 3px; border-radius: 2px; background: #E8541A; transform: scaleY(0); transition: transform .25s cubic-bezier(.16,1,.3,1); }
  .fa-index a[aria-current="true"] { color: #0C0C0B; }
  .fa-index a[aria-current="true"] .fa-index-n { color: #C9440F; }
  .fa-index a[aria-current="true"]::before { transform: scaleY(1); }
  .fa-index a:hover { color: #0C0C0B; }
  .fa-index a:focus-visible { outline: 3px solid #E8541A; outline-offset: 2px; }
  .fa-feat, .fa-row { scroll-margin-top: 112px; }
  .fa-feat { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 28px 48px; padding: 40px; border-radius: 24px; background: #0C0C0B; color: #F2EEE7; }
  .fa-feat-l { display: flex; flex-direction: column; gap: 16px; }
  .fa-feat .fa-part-n { color: #E8541A; }
  .fa-feat-h { margin: 0; font-size: clamp(22px, 2vw, 28px); font-weight: 900; letter-spacing: -0.03em; line-height: 1.15; text-wrap: balance; }
  .fa-feat-l p { margin: 0; font-size: 16.5px; line-height: 1.6; color: rgba(242,238,231,0.72); max-width: 46ch; }
  .fa-feat .fa-more { color: #F2EEE7; }
  .fa-feat-checks { margin: 0; align-self: center; gap: 0; }
  .fa-feat-checks li { color: #F2EEE7; font-size: 15.5px; padding: 14px 0; border-bottom: 1px solid rgba(242,238,231,0.12); }
  .fa-feat-checks li:first-child { padding-top: 0; }
  .fa-feat-checks li:last-child { border-bottom: 0; padding-bottom: 0; }
  .fa-rows { list-style: none; margin: 24px 0 0; padding: 0; }
  .fa-row { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 8px 24px; padding: 36px 0; border-bottom: 1px solid rgba(12,12,11,0.12); }
  .fa-row:last-child { border-bottom: 0; padding-bottom: 0; }
  .fa-row .fa-part-top { align-self: start; }
  .fa-row-main { min-width: 0; }
  .fa-row-main .fn-h3 { margin: 0 0 6px; }
  .fa-col-d { margin: 0; font-size: 16px; line-height: 1.55; color: #5A574F; max-width: 60ch; }
  .fa-row-main .fa-more { margin-top: 4px; }
  .fa-row-checks { grid-column: 2; margin-top: 8px; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 28px; }
  .fa-row-checks li { font-size: 15px; color: #3E3D3A; }

  /* What you get: report 7 / 12 on the left, the call 5 / 12 on the right, 96px lower */
  .fa-get { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); column-gap: 56px; align-items: start; }
  .fa-get-report { grid-column: 1; grid-row: 1; min-width: 0; display: flex; flex-direction: column; gap: 28px; }
  .fa-get-call { grid-column: 2; grid-row: 1; min-width: 0; display: flex; flex-direction: column; gap: 28px; margin-top: 96px; }
  .fa-get-item { display: flex; gap: 16px; align-items: flex-start; max-width: 52ch; }
  .fa-get-item .fn-h3 { margin: 0 0 8px; }
  .fa-get-item p { margin: 0; font-size: 16px; line-height: 1.6; color: #5A574F; }
  .fa-get-n { flex-shrink: 0; width: 34px; height: 34px; border-radius: 50%; background: #0C0C0B; color: #F2EEE7; font-size: 15px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; margin-top: -3px; }
  .fa-get-n.is-o { background: #E8541A; color: #fff; }

  /* How it works: a track, an orange fill and four nodes. The final state
     (all lit) is the default; motion only ever starts from it. */
  .fa-how-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 64px; }
  .fa-how-end { display: none; }
  .fa-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; position: relative; }
  .fa-steps::before, .fa-steps::after { content: ''; position: absolute; left: 28px; right: calc(25% - 8px); top: 27px; height: 2px; border-radius: 2px; background: rgba(242,238,231,0.18); }
  .fa-steps::after { background: #E8541A; transform-origin: left center; }
  .fa-steps li { position: relative; min-width: 0; }
  .fa-step-n { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; margin-bottom: 24px; border-radius: 50%; background: #1C1B19; border: 1px solid rgba(242,238,231,0.18); color: #F2EEE7; z-index: 1; }
  .fa-step-n::before { content: ''; position: absolute; inset: -1px; border-radius: 50%; background: #E8541A; }
  .fa-step-n svg { position: relative; }
  .fa-step-n > span { position: absolute; top: -4px; right: -6px; z-index: 1; width: 24px; height: 24px; border-radius: 50%; background: #F2EEE7; color: #0C0C0B; font-size: 12px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; }
  .fa-steps .fn-h3 { margin: 0 0 8px; }
  .fa-steps p { margin: 0; font-size: 15.5px; line-height: 1.6; color: rgba(242,238,231,0.66); }
  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      .fa-steps { view-timeline-name: --fa-steps; }
      .fa-steps::after { animation: fa-fill-x linear both; animation-timeline: --fa-steps; animation-range: cover 20% cover 55%; }
      .fa-step-n::before { animation: fa-node linear both; animation-timeline: --fa-steps; animation-range: cover calc(19% + var(--i) * 11.6%) cover calc(22% + var(--i) * 11.6%); }
    }
    @supports not (animation-timeline: view()) {
      .fa-steps[data-armed]::after { transform: scaleX(0); transition: transform .7s cubic-bezier(.16,1,.3,1); }
      .fa-steps[data-armed][data-lit]::after { transform: scaleX(1); }
      .fa-steps[data-armed] .fa-step-n::before { opacity: 0; transition: opacity .3s ease; transition-delay: calc(var(--i) * 120ms + 120ms); }
      .fa-steps[data-armed][data-lit] .fa-step-n::before { opacity: 1; }
    }
  }
  @keyframes fa-fill-x { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  @keyframes fa-fill-y { from { transform: scaleY(0); } to { transform: scaleY(1); } }
  @keyframes fa-node { from { opacity: 0; } to { opacity: 1; } }

  /* Who it is for */
  .fa-who-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid rgba(12,12,11,0.12); }
  .fa-who-list > li { border-bottom: 1px solid rgba(12,12,11,0.12); }
  .fa-who { display: grid; grid-template-columns: 52px minmax(0, 4fr) minmax(0, 5fr) 300px; align-items: center; gap: 16px 32px; padding: 28px 8px; color: #0C0C0B; text-decoration: none; border-radius: 16px; transition: background .2s; }
  .fa-who-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
  .fa-who .fn-h3 { margin: 0; }
  .fa-who-d { font-size: 14.5px; line-height: 1.5; color: #6E6B63; }
  .fa-who-q { font-size: clamp(18px, 1.7vw, 22px); font-weight: 800; letter-spacing: -0.02em; line-height: 1.3; color: #0C0C0B; text-wrap: balance; }
  .fa-who-go { display: inline-flex; align-items: center; justify-content: flex-end; gap: 12px; min-height: 44px; font-size: 14.5px; font-weight: 700; }
  .fa-who-more { text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 2px; text-underline-offset: 4px; white-space: nowrap; }
  .fa-who-arrow { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(12,12,11,0.16); font-size: 18px; transition: background .2s, color .2s, border-color .2s, transform .2s cubic-bezier(.16,1,.3,1); }
  .fa-market { margin: 24px 0 0; font-size: 16px; color: #3E3D3A; }

  /* AI search audit: definition and the DIY check side by side, the table below */
  .fa-geo { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 48px 72px; align-items: start; }
  .fa-def { margin: 24px 0 0; font-size: 18px; line-height: 1.65; color: #3E3D3A; max-width: 56ch; }
  .fa-diy { list-style: none; counter-reset: diy; margin: 24px 0 0; padding: 0; border-top: 1px solid rgba(12,12,11,0.12); }
  .fa-diy li { counter-increment: diy; display: grid; grid-template-columns: 36px minmax(0, 1fr); gap: 12px; padding: 16px 0; border-bottom: 1px solid rgba(12,12,11,0.12); font-size: 16px; line-height: 1.55; color: #0C0C0B; }
  .fa-diy li::before { content: counter(diy, decimal-leading-zero); font-size: 14px; font-weight: 800; color: #C9440F; font-variant-numeric: tabular-nums; padding-top: 2px; }
  .fa-diy-after { margin: 20px 0 0; font-size: 16px; line-height: 1.6; color: #5A574F; max-width: 60ch; }
  .fa-vs-wrap { margin-top: 88px; }
  .fa-vs-scroll { margin-top: 28px; border: 1px solid rgba(12,12,11,0.12); border-radius: 16px; overflow: hidden; background: #fff; }
  .fa-vs { width: 100%; border-collapse: collapse; font-size: 15.5px; line-height: 1.5; }
  .fa-vs th, .fa-vs td { padding: 16px 22px; text-align: left; vertical-align: top; border-top: 1px solid rgba(12,12,11,0.1); }
  .fa-vs thead th, .fa-vs thead td { border-top: 0; background: #F8F5EF; font-size: 14px; font-weight: 800; color: #0C0C0B; }
  .fa-vs thead th.is-ours { background: #0C0C0B; color: #F2EEE7; }
  .fa-vs tbody th { width: 22%; font-weight: 800; color: #0C0C0B; }
  .fa-vs tbody td { width: 36%; color: #5A574F; }
  .fa-vs tbody td.is-ours { color: #0C0C0B; font-weight: 600; background: rgba(232,84,26,0.05); }
  .fa-vs td.is-ours svg { color: #E8541A; margin-right: 8px; vertical-align: -2px; }
  .fa-vs-note { margin: 20px 0 0; font-size: 16px; line-height: 1.6; color: #3E3D3A; max-width: 70ch; }
  .fa-vs-note a, .fa-after a, .fa-diy-after a { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 2px; text-underline-offset: 4px; }

  /* Proof on ink: two translucent cards, MagicBNB 7 / 12 with the meter */
  .fa-proof { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 16px; }
  .fa-proofcard { gap: 16px; }
  .fa-big { display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 10px; font-size: clamp(40px, 5vw, 64px); font-weight: 900; letter-spacing: -0.04em; line-height: 1; color: #F2EEE7; }
  .fa-big > span:not(.u-count):not(.sr-only) { font-size: 0.5em; color: rgba(242,238,231,0.6); letter-spacing: -0.02em; }
  .fa-big-n { min-width: 5ch; }
  .fa-big-n-s { min-width: 6ch; }
  .fa-proofcard .fa-part-ico { width: 44px; height: 44px; border-radius: 12px; }
  .fa-meters { display: grid; gap: 10px; margin: 4px 0; }
  .fa-meters > div { display: grid; grid-template-columns: 120px minmax(0, 1fr) 56px; align-items: center; gap: 12px; font-size: 13px; }
  .fa-meter-l { color: rgba(242,238,231,0.6); font-weight: 600; }
  .fa-meters b { text-align: right; font-weight: 800; font-variant-numeric: tabular-nums; color: #F2EEE7; }
  .fa-meter { height: 12px; border-radius: 99px; background: rgba(242,238,231,0.1); overflow: hidden; }
  .fa-meter i { display: block; height: 100%; border-radius: 99px; background: #F2EEE7; transform-origin: left center; transform: scaleX(max(var(--f, 1), 0.012)); }
  .fa-meter i.is-o { background: #E8541A; }
  @media (prefers-reduced-motion: no-preference) {
    .fa-meter i { transition: transform .6s cubic-bezier(.16,1,.3,1) .2s; }
    [data-armed]:not([data-lit]) .fa-meter i { transform: scaleX(0); }
  }
  .fa-proofcard .fa-more { color: #F2EEE7; }

  /* After the audit: one paragraph, one link */
  .fa-after-sec { padding-top: 0 !important; }
  .fa-after { max-width: 820px; padding-top: 56px; border-top: 1px solid rgba(12,12,11,0.12); }
  .fa-after p { margin: 16px 0 0; font-size: 17px; line-height: 1.65; color: #3E3D3A; }

  /* FAQ */
  .fa-faq-wrap { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 32px 80px; align-items: start; }
  .fa-faq-side { position: sticky; top: 112px; }
  .fa-ask { display: flex; align-items: center; gap: 14px; margin-top: 32px; padding: 14px; border-radius: 18px; background: #fff; border: 1px solid rgba(12,12,11,0.1); }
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

  /* Phone sticky ask: page-local, an anchor back to the picker */
  .fa-sticky { display: none; }
  @media (max-width: 767px) {
    .fa-main { padding-bottom: 76px; }
    .fa-sticky { position: fixed; inset: auto 12px calc(12px + env(safe-area-inset-bottom)) 12px; z-index: 60; display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; border-radius: 999px; background: #E8541A; color: #fff; font: 700 16px/1 Inter, sans-serif; text-decoration: none; box-shadow: 0 10px 24px rgba(12,12,11,0.22); transform: translateY(120%); visibility: hidden; transition: transform .26s cubic-bezier(.16,1,.3,1), visibility 0s linear .26s; }
    .fa-sticky[data-show] { transform: none; visibility: visible; transition: transform .26s cubic-bezier(.16,1,.3,1), visibility 0s; }
    .fa-sticky:focus-visible { outline: 3px solid #0C0C0B; outline-offset: 3px; }
  }
  @media (max-width: 767px) and (prefers-reduced-motion: reduce) {
    .fa-sticky, .fa-sticky[data-show] { transition: none; }
    .fa-sticky { transform: none; opacity: 0; }
    .fa-sticky[data-show] { opacity: 1; }
  }

  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    a.fa-who:hover { background: rgba(12,12,11,0.03); }
    a.fa-who:hover .fa-who-arrow { background: #E8541A; border-color: #E8541A; color: #fff; transform: translateX(3px); }
    a.fa-proofcard:hover { border-color: #E8541A; }
  }
  a.fa-who:focus-visible, a.fa-proofcard:focus-visible, .fn-faq a:focus-visible, .fa-ask-link:focus-visible, .fa-vs-note a:focus-visible, .fa-after a:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }

  @media (max-width: 1100px) {
    .fa-get { column-gap: 32px; }
  }
  @media (max-width: 1024px) {
    .fa-hero { column-gap: 40px; }
    .fa-split, .fa-geo { gap: 48px; }
    .fa-checks-wrap { grid-template-columns: minmax(0, 1fr); }
    .fa-checks-side { position: static; }
    .fa-index { display: none; }
    .fa-feat { padding: 36px; gap: 32px 40px; }
    .fa-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px 32px; }
    .fa-steps::before, .fa-steps::after { display: none; }
    .fa-who { grid-template-columns: 52px minmax(0, 1fr) 44px; }
    .fa-who-q { grid-column: 2 / 3; }
    .fa-who-go { grid-column: 3; grid-row: 1 / span 2; width: auto; }
    .fa-who-more { display: none; }
    .fa-faq-wrap { gap: 32px 48px; }
  }
  @media (max-width: 900px) {
    .fa-hero { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; grid-template-areas: "head" "form" "parts" "by"; padding-top: 132px; padding-bottom: 72px; row-gap: 28px; }
    .fah-parts .fv-parts { margin-top: 0; }
    .fah .fn-h1 { font-size: 38px; }
    .fa-split, .fa-feat, .fa-proof, .fa-faq-wrap, .fa-geo { grid-template-columns: minmax(0, 1fr); }
    .fa-ai-wrap { margin-top: 0; }
    .fa-get { grid-template-columns: minmax(0, 1fr); row-gap: 64px; }
    .fa-get-call, .fa-get-report { grid-column: 1; grid-row: auto; margin-top: 0; }
    .fa-faq-side { position: static; }
    .fa-vs-wrap { margin-top: 64px; }
  }
  @media (max-width: 640px) {
    /* Phones: headline and lead, then step one of the picker. */
    .fa-hero { padding-top: 88px; row-gap: 16px; }
    .fah .fn-h1 { font-size: 32px; line-height: 1.04; margin-bottom: 10px; }
    .fah-lead { font-size: 15.5px; line-height: 1.5; max-width: none; }
    .fa-answer { font-size: 17px; padding-left: 16px; }
    .fa-feat { padding: 24px 20px; border-radius: 20px; }
    .fa-feat-checks li { font-size: 15px; }
    .fa-row { grid-template-columns: minmax(0, 1fr); padding: 28px 0; }
    .fa-row-checks { grid-column: 1; grid-template-columns: minmax(0, 1fr); }
    .fa-how-head { margin-bottom: 40px; }
    .fa-how-top { display: none; }
    .fa-how-end { display: flex; width: 100%; margin-top: 40px; }
    .fa-steps { grid-template-columns: minmax(0, 1fr); gap: 0; }
    .fa-steps li { display: grid; grid-template-columns: 48px minmax(0, 1fr); column-gap: 16px; padding: 20px 0; }
    .fa-steps li:first-child { padding-top: 0; }
    .fa-step-n { grid-row: 1 / span 2; width: 48px; height: 48px; margin: 0; }
    /* The line runs down behind the nodes on phones. */
    .fa-steps::before, .fa-steps::after { display: block; left: 23px; right: auto; top: 24px; bottom: 48px; width: 2px; height: auto; }
    .fa-steps::after { transform-origin: center top; }
    @media (prefers-reduced-motion: no-preference) {
      @supports (animation-timeline: view()) {
        .fa-steps::after { animation-name: fa-fill-y; }
      }
      @supports not (animation-timeline: view()) {
        .fa-steps[data-armed]::after { transform: scaleY(0); }
        .fa-steps[data-armed][data-lit]::after { transform: scaleY(1); }
      }
    }
    /* Who it is for: icon, title and arrow on one line; the note and the question full width below. */
    .fa-who { grid-template-columns: 44px minmax(0, 1fr) 44px; gap: 0 14px; padding: 28px 0; }
    .fa-who-main { display: contents; }
    .fa-who .fa-part-ico { grid-column: 1; grid-row: 1; width: 44px; height: 44px; border-radius: 12px; }
    .fa-who .fn-h3 { grid-column: 2; grid-row: 1; align-self: center; font-size: 19px; }
    .fa-who-d { grid-column: 1 / -1; grid-row: 2; margin-top: 14px; font-size: 15px; }
    .fa-who-q { grid-column: 1 / -1; grid-row: 3; margin-top: 12px; font-size: 18px; }
    .fa-who-go { grid-column: 3; grid-row: 1; }
    .fa-meters > div { grid-template-columns: 112px minmax(0, 1fr) 48px; gap: 10px; font-size: 13px; }
    .fa-proofcard { padding: 24px 20px; }
    .fa-get-item { gap: 14px; }
    .fa-get-item p { font-size: 15.5px; }
    .fa-def { font-size: 17px; }
    .fa-vs-scroll { border: 0; border-radius: 0; background: transparent; overflow: visible; }
    .fa-vs thead { display: none; }
    .fa-vs, .fa-vs tbody, .fa-vs tr, .fa-vs th, .fa-vs td { display: block; width: auto !important; }
    .fa-vs tr { padding: 16px 0; border-top: 1px solid rgba(12,12,11,0.12); }
    .fa-vs th, .fa-vs td { padding: 4px 0; border: 0; }
    .fa-vs tbody th { font-size: 16px; margin-bottom: 6px; }
    .fa-vs td::before { content: attr(data-label) ": "; font-weight: 700; color: #6E6B63; }
    .fa-vs tbody td.is-ours { background: none; }
    .fa-vs td.is-ours svg { display: none; }
    .fa-final-parts li { font-size: 14px; }
  }
`;

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={CHECK_PATH} />
    </svg>
  );
}
