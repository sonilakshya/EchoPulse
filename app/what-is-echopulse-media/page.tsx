import type { Metadata } from 'next';
import { ogImages } from '@/lib/ogImages';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ICPBookButton from '@/components/icp/ICPBookButton';
import { icps } from '@/lib/icpData';
import { getCaseStudy } from '@/lib/caseStudyData';
import { BOOK_CALL_LABEL, BOOK_CALL_REASSURANCE, staticBookingUrl } from '@/lib/links';
import { FREE_SAMPLE, PILOT, PRESENCE, GROWTH, FULL_SYSTEM, PRICE_LADDER_SENTENCE, PROMISES } from '@/lib/pricing';

/**
 * /what-is-echopulse-media: the brand entity page.
 *
 * Why this is a page and not a blog post. The old post at
 * /blog/what-is-echopulse-media-the-definitive-guide-... was unpublished in
 * the July 2026 cleanup, but Search Console kept showing the URL for the
 * queries "what is echopulse media" and "echopulse media" at position ~5
 * and every click landed on a 404. A query about what a company IS wants a
 * factual page, not an opinion piece under /blog/, and a page can carry
 * AboutPage schema tied to the Organization node while a BlogPosting cannot.
 * lib/redirects.ts now 301s the old slug here.
 *
 * November 2026 rewrite: the owner repositioned EchoPulse as a growth partner
 * (content, websites, custom software and CRMs, AI and automation, search),
 * open to businesses of every kind, with five audiences that have their own
 * pages. The first sentence of DEFINITION is the one AI answer engines lift;
 * keep it self-contained.
 *
 * A second reason it has to be plain: "Echopulse" is also the name of a
 * medical ultrasound device made by Theraclion. Some of the brand query is
 * people looking for that. The page says so near the top and in the FAQ.
 *
 * Server component, no client code beyond the booking button. Every fact here
 * must match lib/pricing.ts, lib/serviceData.ts, lib/caseStudyData.ts,
 * app/about/page.tsx and public/llms.txt. If one of those changes, change this.
 * Prices come from lib/pricing.ts only; custom build prices are quoted on a
 * call and are deliberately not printed here.
 */

const SITE_URL = 'https://echopulse.media';
const PAGE_URL = `${SITE_URL}/what-is-echopulse-media`;
const ACCENT = '#E8541A';
const LAST_VERIFIED = '20 November 2026';
const LAST_VERIFIED_ISO = '2026-11-20';
// The one contact email shown on this page. It is the address the site footer
// shows (components/Footer.tsx). Keep the two in step.
const CONTACT_EMAIL = 'support@echopulse.media';

const META_TITLE = 'EchoPulse Media: What It Is, Who Runs It, Services';
const META_DESCRIPTION =
  'EchoPulse Media is a growth partner founded in 2025 by Lakshya Soni in Bhopal, India: content, websites, custom software, AI automation and SEO. Not a device.';

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: META_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: PAGE_URL,
    type: 'website',
    siteName: 'EchoPulse Media',
    images: ogImages('what-is-echopulse-media'),
  },
  twitter: {
    card: 'summary_large_image',
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: ogImages('what-is-echopulse-media'),
  },
};

const SHORT_DEFINITION =
  'EchoPulse Media is a growth partner for founders and businesses, founded in 2025 by Lakshya Soni and based in Bhopal, India.';

/**
 * The hero answer: the two sentences an answer engine can lift whole. The
 * rest of the old one-paragraph definition (where clients are, how to start)
 * now sits in the hero's Key facts card, and DEFINITION keeps the full
 * paragraph for the FAQ and the AboutPage description so the schema still
 * matches visible text.
 */
const HERO_ANSWER = `${SHORT_DEFINITION} It makes the content that builds the founder and the brand, builds websites, funnels and custom software such as CRMs, sets up AI and automation, and gets businesses found on Google and in AI answers.`;

const DEFINITION = `${HERO_ANSWER} Clients are in the United States, the United Kingdom, Canada, Australia, Western Europe and India, and work starts with 2 free edits or a ${PILOT.priceLabel} Pilot, then monthly plans from ${PRESENCE.priceLabel}.`;

const AREAS: {
  key: string;
  title: string;
  line: string;
  examples: string[];
  links: { href: string; label: string }[];
}[] = [
  {
    key: 'content',
    title: 'Content and personal brand',
    line: 'A social media presence for the founder and for the business, made from footage and ideas you already have.',
    examples: [
      'Short-form video for Reels, TikTok and Shorts, edited from your raw footage and back in 48 hours',
      'LinkedIn posts and carousels written in the founder’s own voice',
      'Sourced long-form blogs and static or video ad creative for Meta, TikTok, YouTube and Google',
    ],
    links: [
      { href: '/services/video-editing', label: 'Video editing' },
      { href: '/services/linkedin-ghostwriting', label: 'LinkedIn and social' },
      { href: '/services/blog-production', label: 'Blogs' },
      { href: '/services/ad-creatives', label: 'Ad creatives' },
    ],
  },
  {
    key: 'web',
    title: 'Websites and funnels',
    line: 'Sites built around the one action you want a visitor to take, with the copy written alongside the design.',
    examples: [
      'Brand sites, landing pages, sales funnels and online stores',
      'Booking, payments and your CRM wired in (Stripe, Calendly, Shopify, HubSpot, GoHighLevel)',
      'GA4 and conversion tracking, so you can see which pages bring enquiries. You own the code and the domain.',
    ],
    links: [{ href: '/services/websites-funnels', label: 'Websites and funnels' }],
  },
  {
    key: 'software',
    title: 'Custom software and CRMs',
    line: 'Software shaped around how your team already works, at a fixed price agreed before the build starts.',
    examples: [
      'A custom CRM or internal dashboard that holds the data your team needs in one place',
      'A client portal with onboarding, deliverables, billing, project status and files behind one login',
      'An MVP with logins and payments. The code moves to your GitHub on launch day.',
    ],
    links: [{ href: '/services/apps-software', label: 'Apps and software' }],
  },
  {
    key: 'ai',
    title: 'AI and automation',
    line: 'Systems that take repeat work off the team, built on the tools you already pay for wherever possible.',
    examples: [
      'Lead follow-up: every DM, form and enquiry gets an instant reply and a follow-up sequence',
      'Intake and qualification forms that put only serious buyers on your calendar',
      'Reports that assemble themselves, and AI that drafts email replies your team edits and sends',
    ],
    links: [
      { href: '/services/automations', label: 'Automations' },
      { href: '/services/apps-software', label: 'AI tools' },
    ],
  },
  {
    key: 'search',
    title: 'Search and AI visibility',
    line: 'SEO and AEO: the work of being shown in Google and quoted in answers from tools like ChatGPT.',
    examples: [
      'Pages, titles and structured data fixed first, plus a Google Business Profile that matches the site',
      'Sourced blogs that answer the questions your buyers type into Google',
      'A monthly read of Search Console to decide what to edit and write next',
    ],
    links: [{ href: '/services/seo-aeo', label: 'SEO and AI search' }],
  },
];

/**
 * "What each area includes". Deliverables are condensed from the deliverables
 * arrays in lib/serviceData.ts; each group links to its service page. Keep the
 * numbers (8 to 12 clips, 4 to 8 weeks, 14 days of fixes) in step with that file.
 */
const INCLUDES: {
  key: string;
  title: string;
  groups: { href: string; label: string; items: { name: string; text: string }[] }[];
}[] = [
  {
    key: 'content',
    title: 'Content and personal brand',
    groups: [
      {
        href: '/services/video-editing',
        label: 'Video editing',
        items: [
          { name: 'Short-form edits', text: 'Reels, TikToks and Shorts with hooks and captions burned in.' },
          { name: 'Long-form and podcasts', text: 'YouTube videos, plus full episode polish and 8 to 12 highlight clips per episode.' },
          { name: 'Course modules', text: 'Lecture cuts, lower thirds, chapter markers and branded intros.' },
          { name: 'Brand films and motion', text: 'Property tours, listing reels, animated logos, music and sound design.' },
        ],
      },
      {
        href: '/services/linkedin-ghostwriting',
        label: 'LinkedIn and social',
        items: [
          { name: 'Posts and carousels', text: '8 a month on Presence Engine, 20 social posts a month on Growth.' },
          { name: 'A brand brief', text: 'Interview transcript, audience map, offer breakdown and story bank. Yours even if you cancel.' },
          { name: 'Profile rewrite and review', text: 'Headline, About and Featured section once a quarter, and a monthly performance review.' },
        ],
      },
      {
        href: '/services/blog-production',
        label: 'Blogs',
        items: [
          { name: 'Long-form blogs', text: '1,500 to 2,500 words, with a working source link on every statistic.' },
          { name: 'SEO and meta pack', text: 'Title, meta description, slug, internal link suggestions and schema recommendation.' },
          { name: 'Distribution pack', text: 'A LinkedIn post, thread, newsletter blurb, cold email pitch and 3 quote graphics per blog.' },
        ],
      },
      {
        href: '/services/ad-creatives',
        label: 'Ad creatives',
        items: [
          { name: 'Static, video and motion ads', text: 'On Growth, if you run ads: 4 static and 2 video ads a month. Video ads run 15 to 60 seconds.' },
          { name: 'Hook variations', text: '3 to 5 variations for each top-performing ad, plus a monthly report on what won.' },
        ],
      },
    ],
  },
  {
    key: 'web',
    title: 'Websites and funnels',
    groups: [
      {
        href: '/services/websites-funnels',
        label: 'Websites and funnels',
        items: [
          { name: 'Sites and stores', text: 'Brand websites, e-commerce stores, listing and property sites.' },
          { name: 'Funnels and landing pages', text: 'Opt-in pages, sales pages, checkout flows, webinar pages and launch pages.' },
          { name: 'Copy written with the design', text: 'Conversion copy is part of every project.' },
          { name: 'Integrations', text: 'Stripe, Calendly, Kajabi, Teachable, GoHighLevel, ActiveCampaign, Shopify or your CRM.' },
          { name: 'Analytics and tracking', text: 'GA4, Meta Pixel, conversion events and a dashboard.' },
        ],
      },
    ],
  },
  {
    key: 'software',
    title: 'Custom software and CRMs',
    groups: [
      {
        href: '/services/apps-software',
        label: 'Apps and software',
        items: [
          { name: 'Client portal', text: 'Onboarding, deliverables, billing, project status, file sharing and support behind one login.' },
          { name: 'Internal dashboard or CRM', text: 'A CRM, project tracker, reporting dashboard or ops console built around how your team works.' },
          { name: 'SaaS MVP', text: 'A working product with logins, payments and dashboards in 4 to 8 weeks.' },
          { name: 'Web app that installs like an app', text: 'A progressive web app with push notifications and offline mode.' },
          { name: 'Handover', text: 'Code transfer, documentation and 14 days of free fixes after launch.' },
        ],
      },
    ],
  },
  {
    key: 'ai',
    title: 'AI and automation',
    groups: [
      {
        href: '/services/automations',
        label: 'Automations',
        items: [
          { name: 'DM automation', text: 'ManyChat flows that answer comments and DMs, qualify leads and drive them to book.' },
          { name: 'Email sequences', text: 'Welcome, nurture, sales and re-engagement emails that send on their own.' },
          { name: 'Booking and qualification', text: 'Calendar booking flows, application forms and scoring rules so only serious buyers reach your calls.' },
          { name: 'CRM setup', text: 'GoHighLevel, HubSpot, ActiveCampaign or your platform, wired so every lead is tracked.' },
          { name: 'Analytics dashboard', text: 'Open rates, booking rates and revenue attributed to each automation.' },
        ],
      },
      {
        href: '/services/apps-software',
        label: 'AI tools',
        items: [
          { name: 'AI tools in the background', text: 'A chatbot in your brand voice, an assistant that drafts email replies, and lead scoring.' },
        ],
      },
    ],
  },
  {
    key: 'search',
    title: 'Search and AI visibility',
    groups: [
      {
        href: '/services/seo-aeo',
        label: 'SEO and AI search',
        items: [
          { name: 'Pages built to be quoted', text: 'A clear definition near the top, question-style headings and short sourced answers.' },
          { name: 'Sourced writing', text: 'Every statistic has a working source link, and a person edits each post.' },
          { name: 'Technical fixes', text: 'Titles, structured data and a Google Business Profile that matches the site.' },
          { name: 'A weekly audit', text: 'On Growth, the numbers and the plan are checked every week, and we change what is not working.' },
        ],
      },
    ],
  },
];

/**
 * "How working with EchoPulse goes". Every timing is one the site already
 * states: lib/pricing.ts (48 hours, 14 days, 3 hours), ServicePageClient
 * (Build Blueprint, Automation Audit), lib/serviceData.ts (10 to 14 business
 * days, 4 to 8 weeks), app/terms/page.tsx (targets, clock starts at payment
 * and footage).
 */
const FLOW: { title: string; what: string; you: string; time: string }[] = [
  {
    title: 'First contact',
    what: 'Two ways in, and neither needs a card. Book a free 15-minute call with Lakshya, or send footage you already have and get 2 edited videos back.',
    you: 'Pick a time on the booking page. Or share a Google Drive, Dropbox or WeTransfer link to raw footage with your name, email and type of business.',
    time: 'The call is 15 minutes. The 2 free edits come back within 48 hours of EchoPulse receiving the footage.',
  },
  {
    title: 'A paid first step: Pilot, Build Blueprint or Automation Audit',
    what: `The ${PILOT.priceLabel} Pilot is a recorded 60-minute strategy session and brand brief, 6 video edits, 2 posts, 1 blog, a content audit and a 30-day plan. For software, the Build Blueprint is a 30-minute scoping call and a written fixed-price scope. For automation, the Automation Audit maps your lead flow and ships the first automation. The Blueprint and the Audit are one-off payments at the Pilot price. None of them is a retainer.`,
    you: 'Pay up front, join the onboarding session and send your footage and answers.',
    time: 'The Pilot runs 14 days from when payment clears and EchoPulse has what it needs. The Blueprint scope and prototype direction, and the first live automation from the Audit, come within 14 days.',
  },
  {
    title: 'Scope in writing',
    what: 'For anything bigger than a listed plan, you get a written scope, a fixed price and a delivery date before you pay. If a build does not fit your stage, Lakshya says so.',
    you: 'Read it, ask questions and approve it. Nothing starts until you do.',
    time: 'This happens before any money moves. The delivery date is set in the written scope.',
  },
  {
    title: 'Delivery and revisions',
    what: 'Work arrives by link or upload. Send revision notes together, in writing. Each piece is revised until you would publish it under your own name.',
    you: 'Send footage and access when asked, review each delivery and send one set of notes.',
    time: 'Short-form edits take 48 hours. An automation stack is typically live in 10 to 14 business days. A SaaS MVP takes 4 to 8 weeks. These are targets, and the clock pauses while EchoPulse waits on you.',
  },
  {
    title: 'Monthly work or handover',
    what: 'On a monthly plan, Presence Engine has a 20 to 30 minute call every week. Growth has a call every week too, plus a weekly audit of the numbers and plan. After a build, the code moves to your GitHub with documentation and a walkthrough.',
    you: 'Keep going, change plan, or stop. For a build, take over the code and accounts.',
    time: 'Plans are month-to-month with no contract. Cancel with 14 days written notice. Builds include 14 days of free fixes after launch.',
  },
];

const STEPS: { price: string; name: string; detail: string }[] = [
  {
    price: FREE_SAMPLE.priceLabel,
    name: FREE_SAMPLE.name,
    detail: `${FREE_SAMPLE.tagline} No card, no call required, and you keep the files.`,
  },
  {
    price: PILOT.priceLabel,
    name: `${PILOT.name}, ${PILOT.per}`,
    detail: 'A recorded strategy session, 6 video edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan. No retainer.',
  },
  {
    price: `${PRESENCE.priceLabel} or ${GROWTH.priceLabel} a month`,
    name: `Monthly: ${PRESENCE.name} or ${GROWTH.name}`,
    detail: `${PRESENCE.name} is a weekly call, video, posts, 2 SEO blogs a month and your website kept current. ${GROWTH.name} is everything done for you: SEO and AI search with 12 SEO blogs a month, all your content, a website rebuilt in month one, a call and an audit every week, and 20% off any custom build. ${PROMISES.noContract}`,
  },
  {
    price: FULL_SYSTEM.priceLabel,
    name: 'Custom builds',
    detail: 'Software, CRMs, client portals, automations, launches or more volume than Growth. Written scope, fixed price and a delivery date before you pay.',
  },
];

const FOR_TYPES = [
  'Service businesses',
  'Local businesses',
  'B2B and SaaS companies',
  'E-commerce brands',
  'Coaches and course creators',
  'Agencies',
  'Professional firms',
];

const NOT_FOR: { title: string; body: string }[] = [
  { title: 'A one-off logo or a single graphic', body: 'EchoPulse works on the systems that bring in and serve customers. A logo on its own is better bought from a designer who does only that.' },
  { title: 'Replacing a large in-house team', body: 'A small team does the work. A company that needs a department’s worth of headcount should hire one.' },
  { title: 'Customers from search this month', body: 'Search takes months to show results. If you need sales this month, start with content or a funnel instead.' },
  { title: 'Guaranteed leads, rankings or revenue', body: 'EchoPulse commits to the work, the turnaround and the revisions. It does not guarantee outcomes it does not control, and says so before month one.' },
];

const CASES: { slug: string; figure: string; text: string; label: string }[] = [
  {
    slug: 'whites-and-brights-operating-system',
    figure: '$3,400+',
    text: 'Whites & Brights, a laundry chain in Patna: one operating system for every outlet. More than US$3,400 saved in running costs and losses since launch, by EchoPulse\'s estimate with the client. Disclosure: Shaurya, EchoPulse\'s design partner, was later made a director of WNB Cleantech, the company behind Whites & Brights.',
    label: 'Read the Whites & Brights system case study',
  },
  {
    slug: 'whites-and-brights-customer-app',
    figure: 'Live on Google Play',
    text: 'Whites & Brights customer app: an Android app whose orders land in the store panel, ready for a pickup driver. Same disclosure applies.',
    label: 'Read the Whites & Brights app case study',
  },
  {
    slug: 'magicbnb-seo-aeo',
    figure: '5.8 to 4,803',
    text: 'MagicBNB: average daily Google impressions, April 2026 against 1 to 16 November 2026 (Google Search Console). One client, not a typical result.',
    label: 'Read the MagicBNB case study',
  },
];

const FAQ: { q: string; a: string }[] = [
  { q: 'What is EchoPulse Media?', a: DEFINITION },
  {
    q: 'Is EchoPulse Media legit?',
    a: 'Yes. EchoPulse Media is a real business, founded in 2025 and run by Lakshya Soni from Bhopal, India. You can check its work: magicbnb.io and whitesandbrights.com are live client sites, the Whites and Brights app is on Google Play, and the MagicBNB case study shows the Search Console screenshots behind its numbers. It publishes no client counts and no results it cannot show.',
  },
  {
    q: 'Who owns EchoPulse Media?',
    a: 'Lakshya Soni. Lakshya founded it in 2025 and owns it as a sole proprietor, trading as EchoPulse Media. Shaurya is a partner and the design lead.',
  },
  {
    q: 'Where is EchoPulse based?',
    a: 'Bhopal, Madhya Pradesh, India. The team works remotely with clients in the United States, the United Kingdom, Canada, Australia, Western Europe and India. Any listing that puts EchoPulse Media in another city is out of date.',
  },
  {
    q: 'Is EchoPulse the same as the Echopulse medical device?',
    a: 'No. Echopulse is also the name of an ultrasound device made by Theraclion, a French medical technology company, used to treat thyroid nodules. EchoPulse Media has no connection to it, and no connection to the ECHOPulse echocardiogram research model or the EchoPulse heart diagnosis device from IIT (ISM) Dhanbad.',
  },
  {
    q: 'Is EchoPulse Media connected to echopulse.in or other companies called EchoPulse?',
    a: 'No. EchoPulse Media is not affiliated with echopulse.in (an AI social comment tool), EchoPulse AS (construction safety software), EchoPulse Cloud, Rezono\'s EchoPulse BI, EcoPulse in Austin, or any other company, app or tool with a similar name. Its only website is echopulse.media.',
  },
  {
    q: 'Are there reviews of EchoPulse Media?',
    a: 'EchoPulse Media does not show star ratings or quotes on its site. Each case study names the client, links to the live work and explains how every figure was measured, so you can check it directly. When a client agrees to speak on the record, EchoPulse introduces you on a call.',
  },
  {
    q: 'Is EchoPulse Media an agency?',
    a: 'It is a small, owner-operated team, not an agency with account managers. Lakshya Soni leads every account and reviews every deliverable before it reaches you. Shaurya leads design.',
  },
  { q: 'What does EchoPulse Media cost?', a: PRICE_LADDER_SENTENCE },
  {
    q: 'Is EchoPulse Media taking new clients?',
    a: `Yes. As of ${LAST_VERIFIED}, EchoPulse is taking on new clients. Start with 2 free edits, the $299 Pilot, or a free 15-minute call with Lakshya.`,
  },
  {
    q: 'How do I contact EchoPulse Media?',
    a: `Email ${CONTACT_EMAIL} or book a free 15-minute call with Lakshya from this page. Replies come within 3 hours in the workday.`,
  },
  {
    q: 'Do you build custom CRMs?',
    a: 'Yes. EchoPulse builds custom CRMs, client portals and internal dashboards around how your team already works. Each build has a written scope, a fixed price and a delivery date before you pay, and the code moves to your GitHub at launch with documentation and 14 days of free fixes. If an existing CRM such as HubSpot or GoHighLevel fits, the work is setting it up and connecting it instead.',
  },
  {
    q: 'Can you add AI to our existing tools?',
    a: 'Usually, yes. Automations are built on Make, Zapier, ManyChat and the CRM you already use. Typical jobs are instant replies and follow-up for new leads, intake and qualification forms, reports that assemble themselves, and AI that drafts email replies for your team to edit. A typical automation stack is live in 10 to 14 business days.',
  },
  {
    q: 'Which time zones do you work in?',
    a: 'EchoPulse works India working hours, which overlap UK and Western European mornings and US East Coast mornings. Clients are in the United States, the United Kingdom, Canada, Australia, Western Europe and India. Replies come within 3 hours in the workday. Turnaround times such as 48 hours are targets that start when payment has cleared and EchoPulse has your footage. If you need someone reachable in your own time zone late in your day, say so on the call.',
  },
  {
    q: 'Who owns the videos and code EchoPulse makes?',
    a: 'You do. Your raw footage and anything else you supply always stays yours. Final deliverables, such as the edited video, written content, designs, website and code, become yours once they are delivered and paid for in full. Before full payment you can review them but not publish them. The 2 free edits and everything made in the Pilot are yours to keep whether or not you hire EchoPulse. EchoPulse keeps its own tools and templates, and may show the work in its portfolio unless you ask it not to.',
  },
  {
    q: 'How do I pay?',
    a: 'By card, through Razorpay or Dodo Payments depending on how you check out. Card details go to the processor and never reach EchoPulse. Prices are in US dollars and the same everywhere, and clients in India may be charged in rupees. Bank transfer is available on request against an invoice. Plans, the Pilot and one-off orders are paid in advance, and work starts when payment clears. The 2 free edits need no card.',
  },
  {
    q: 'Can I see work before paying?',
    a: 'Yes. Send footage you already have and EchoPulse returns 2 edited videos within 48 hours, with no card and no call. You keep the files. You can also book a free 15-minute call, where Lakshya tells you the first three things to fix, with no obligation. The case studies link to live client work you can open yourself.',
  },
  {
    q: 'Can I cancel a monthly plan?',
    a: 'Yes. Plans are month-to-month with no contract. Send written notice, and email is fine, at least 14 days before your next billing date. The plan then ends after the month you have paid for. The Pilot is a one-off payment, so there is nothing to cancel after it.',
  },
  {
    q: 'Why did Lakshya Soni start EchoPulse Media?',
    a: 'Lakshya was a video editor at a Canadian real estate media company and edited for more than 200 Canadian real estate agents there, and saw agents paying premium prices for average edits, edits going out that Lakshya would not have signed, and editors treated as replaceable. Lakshya started EchoPulse in 2025 to do the opposite: the price is on the page, the person who hears the brief does the work, and nothing ships until you would post it under your own name.',
  },
  {
    q: 'How long does a project take?',
    a: 'Short-form edits take 48 hours. The Pilot runs 14 days. A Build Blueprint or Automation Audit delivers within 14 days. A typical automation stack is live in 10 to 14 business days and a SaaS MVP takes 4 to 8 weeks. Custom build dates are set in the written scope before you pay. These are targets, and they start when payment has cleared and EchoPulse has what it needs from you.',
  },
];

export default function WhatIsEchoPulseMediaPage() {
  const cases = CASES.map((c) => ({ ...c, study: getCaseStudy(c.slug) })).filter((c) => c.study);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'What Is EchoPulse Media?',
        description: DEFINITION,
        dateModified: LAST_VERIFIED_ISO,
        about: { '@id': `${SITE_URL}/#organization` },
        mainEntity: { '@id': `${SITE_URL}/#organization` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
        inLanguage: 'en',
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        // The H1 and the two-sentence hero answer are the parts a voice or
        // AI assistant should read out. Both are visible text.
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.wi-h1', '.wi-lede'] },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}/og/what-is-echopulse-media.png` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        isPartOf: { '@id': `${PAGE_URL}#webpage` },
        mainEntity: FAQ.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'What is EchoPulse Media', item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <Nav />

      <main id="main" className="wi-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />

        {/* ── 1. Definition first ───────────────────────────────────────── */}
        <section className="wi-hero">
          <nav aria-label="Breadcrumb" className="wi-crumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>What is EchoPulse Media</span>
          </nav>
          <div className="wi-hero-grid">
            <div className="wi-hero-main">
              <h1 className="wi-h1">What is EchoPulse Media?</h1>
              <p className="wi-lede">{HERO_ANSWER}</p>

              <p className="wi-status">
                <span className="wi-status-dot" aria-hidden="true" />
                <span><strong>Taking on new clients</strong> as of {LAST_VERIFIED}.</span>
              </p>

              <div className="wi-cta-row">
                <ICPBookButton label={BOOK_CALL_LABEL} location="what_is_hero" accent={ACCENT} className="wi-btn wi-btn-primary" />
                <Link href="/pricing" className="wi-btn wi-btn-secondary">See prices</Link>
                <Link href="/" className="wi-quiet-link">
                  Visit the EchoPulse Media homepage <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
              <p className="wi-reassure">{BOOK_CALL_REASSURANCE}</p>
            </div>

            <aside className="wi-card" aria-labelledby="key-facts-heading">
              <h2 id="key-facts-heading" className="wi-card-title">Key facts</h2>
              <dl className="wi-kf">
                <div><dt>Founded</dt><dd>2025</dd></div>
                <div><dt>Founder</dt><dd><Link href="/about/lakshya-soni">Lakshya Soni</Link></dd></div>
                <div><dt>Based in</dt><dd>Bhopal, India</dd></div>
                <div>
                  <dt>What it does</dt>
                  <dd>Content, websites and funnels, custom software such as CRMs, AI and automation, and SEO and AI search</dd>
                </div>
                <div><dt>Who it serves</dt><dd>Founders and businesses of every kind</dd></div>
                <div>
                  <dt>Clients in</dt>
                  <dd>United States, United Kingdom, Canada, Australia, Western Europe and India</dd>
                </div>
                <div>
                  <dt>How to start</dt>
                  <dd>
                    <Link href="/free-audit">Free digital presence audit</Link>, 2 free edits or the {PILOT.priceLabel} Pilot, then monthly plans from {PRESENCE.priceLabel}.{' '}
                    <Link href="/pricing">Prices</Link>
                  </dd>
                </div>
                <div><dt>Website</dt><dd>echopulse.media</dd></div>
              </dl>
              <p className="wi-meta">Last verified: {LAST_VERIFIED}.</p>
            </aside>
          </div>

          <p className="wi-disambig">
            Not to be confused with the Echopulse thyroid treatment device made by Theraclion, the ECHOPulse
            echocardiogram research model, the EchoPulse heart diagnosis device from IIT (ISM) Dhanbad, the
            website echopulse.in, Rezono&apos;s EchoPulse BI tool, or EcoPulse in Austin, Texas. EchoPulse Media has
            no connection to any of them. Its only website is echopulse.media.
          </p>
        </section>

        {/* ── Facts ──────────────────────────────────────────────────────── */}
        <section className="wi-facts-sec" id="facts" aria-labelledby="facts-heading">
          <h2 id="facts-heading" className="wi-h2">EchoPulse Media at a glance</h2>
          <table className="wi-table">
            <tbody>
              <tr><th scope="row">Name</th><td>EchoPulse Media</td></tr>
              <tr><th scope="row">Also written as</th><td>EchoPulse, Echo Pulse, Echo Pulse Media</td></tr>
              <tr><th scope="row">Legal form</th><td>Sole proprietorship. EchoPulse Media is the trading name of Lakshya Soni.</td></tr>
              <tr><th scope="row">Founder and owner</th><td><Link href="/about/lakshya-soni">Lakshya Soni</Link></td></tr>
              <tr><th scope="row">Founded</th><td>2025</td></tr>
              <tr><th scope="row">Based in</th><td>Bhopal, Madhya Pradesh, India. The team works remotely.</td></tr>
              <tr><th scope="row">Clients in</th><td>United States, United Kingdom, Canada, Australia, Western Europe and India</td></tr>
              <tr><th scope="row">Team</th><td>Lakshya Soni, founder. Shaurya, partner and design lead. A small delivery team.</td></tr>
              <tr><th scope="row">Services</th><td>Content and personal brand. Websites and funnels. Custom software and CRMs. AI and automation. Search and AI visibility.</td></tr>
              <tr>
                <th scope="row">Prices start at</th>
                <td>
                  {FREE_SAMPLE.priceLabel}: 2 edited videos. Then the {PILOT.priceLabel} Pilot, or monthly plans from {PRESENCE.priceLabel}. Custom builds are quoted on a call.{' '}
                  <Link href="/pricing">See prices</Link>
                </td>
              </tr>
              <tr><th scope="row">Status</th><td>Taking on new clients as of {LAST_VERIFIED}.</td></tr>
              <tr>
                <th scope="row">Book a call</th>
                <td>
                  <a href={staticBookingUrl('what_is_facts')} data-track-location="what_is_facts" target="_blank" rel="noopener noreferrer">Free 15-minute call with Lakshya</a>
                </td>
              </tr>
              <tr><th scope="row">Email</th><td><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></td></tr>
              <tr><th scope="row">Official website</th><td>echopulse.media. No other domain belongs to EchoPulse Media.</td></tr>
              <tr>
                <th scope="row">Official profiles</th>
                <td>
                  <a href="https://www.linkedin.com/in/lakshyasoni/" rel="me noopener noreferrer">Lakshya Soni on LinkedIn</a>,{' '}
                  <a href="https://x.com/Lakshya_Creates" rel="me noopener noreferrer">Lakshya Soni on X</a>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* ── Why EchoPulse exists ───────────────────────────────────────── */}
        <section className="wi-why" id="why" aria-labelledby="why-heading">
          <h2 id="why-heading" className="wi-h2">Why EchoPulse exists</h2>
          <p>
            Before EchoPulse, Lakshya Soni was a video editor at a Canadian real estate media company. Lakshya edited
            listing tours, agent brand videos and ads for more than 200 Canadian real estate agents. They were
            that company&apos;s clients, not EchoPulse clients. From the editing desk Lakshya saw agents paying premium
            prices for average edits, edits going out that Lakshya would not have signed, and editors treated as
            replaceable.
          </p>
          <p>
            Lakshya started EchoPulse in 2025 to do the opposite. The price is on the page. The person who hears the
            brief does the work. Nothing ships until you would post it under your own name. Lakshya had also seen
            founders manage five vendors who never talk to each other, so one small team now covers the content,
            the website, the software and the search work.{' '}
            <Link href="/case-studies/founder-200-real-estate-agents">Read the founder story</Link> or{' '}
            <Link href="/about">the About page</Link>.
          </p>
        </section>

        {/* ── 2. What we do ──────────────────────────────────────────────── */}
        <section className="wi-do" aria-labelledby="do-heading">
          <h2 id="do-heading" className="wi-h2">Five areas, one team</h2>
          <p className="wi-intro">
            One team covers the work a growing business would otherwise split between a video editor, a web
            developer, an automation freelancer and an SEO contractor. You can start with one area and add the others.
          </p>
          <div className="wi-areas">
            {AREAS.map((a, i) => (
              <article key={a.key} className="wi-area">
                <span className="wi-area-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{a.title}</h3>
                <p className="wi-area-line">{a.line}</p>
                <ul>
                  {a.examples.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
                <div className="wi-area-links">
                  {a.links.map((l) => (
                    <Link key={l.href + l.label} href={l.href}>{l.label} <span aria-hidden="true">&rarr;</span></Link>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <h3 className="wi-h3">What each area includes</h3>
          <p className="wi-intro">
            These are the deliverables, taken from the service pages. Each heading links to the page with the full
            scope and its questions.
          </p>
          <div className="wi-incl-grid">
            {INCLUDES.map((a) => (
              <article key={a.key} className="wi-incl">
                <h4>{a.title}</h4>
                {a.groups.map((g) => (
                  <div key={g.href + g.label} className="wi-incl-group">
                    <p className="wi-incl-svc">
                      <Link href={g.href}>{g.label} <span aria-hidden="true">&rarr;</span></Link>
                    </p>
                    <ul>
                      {g.items.map((it) => (
                        <li key={it.name}><strong>{it.name}.</strong> {it.text}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </section>

        {/* ── 5. Proof ───────────────────────────────────────────────────── */}
        <section className="wi-proof" aria-labelledby="proof-heading">
          <h2 id="proof-heading" className="wi-h2">Three case studies you can check</h2>
          <p className="wi-intro">Each one names the client and says how the figure was measured. One client is never a typical result.</p>
          <ul className="wi-cases">
            {cases.map((c) => (
              <li key={c.slug}>
                <span className="wi-case-figure">{c.figure}</span>
                <span className="wi-case-text">{c.text}</span>
                <Link href={`/case-studies/${c.slug}`}>{c.label}</Link>
              </li>
            ))}
          </ul>
          <p className="wi-tools">
            <strong>An example of the custom tools EchoPulse builds:</strong> for the MagicBNB account, EchoPulse
            built a tracking dashboard that collects search, analytics, ads, Instagram and site behaviour data
            every day into one place, and an MCP server that lets an AI assistant read those numbers directly.
            The same approach applies to reporting and internal tools for other businesses.
          </p>
          <p className="wi-after-steps">
            All case studies are at <Link href="/case-studies">/case-studies</Link>, including what is still not working.
          </p>
        </section>

        {/* ── Verify ─────────────────────────────────────────────────────── */}
        <section className="wi-verify" id="verify" aria-labelledby="verify-heading">
          <h2 id="verify-heading" className="wi-h2">How to verify EchoPulse Media</h2>
          <p className="wi-intro">You do not have to take our word for it. Each item below is public.</p>
          <ol className="wi-verify-list">
            <li>
              Open the client sites:{' '}
              <a href="https://magicbnb.io" target="_blank" rel="noopener noreferrer">magicbnb.io</a> and{' '}
              <a href="https://whitesandbrights.com" target="_blank" rel="noopener noreferrer">whitesandbrights.com</a>.
              Each one is live and matches its case study.
            </li>
            <li>
              <a href="https://play.google.com/store/apps/details?id=com.whitesandbrights.app" target="_blank" rel="noopener noreferrer">Install the Whites and Brights app from Google Play.</a>{' '}
              EchoPulse built it.
            </li>
            <li>
              <Link href="/case-studies/magicbnb-seo-aeo#export">See the Google Search Console screenshots behind the MagicBNB numbers.</Link>
            </li>
            <li>
              Check the founder: <Link href="/about/lakshya-soni">Lakshya Soni&apos;s page</Link> lists Lakshya&apos;s background and LinkedIn.
            </li>
            <li>
              <a href={staticBookingUrl('what_is_verify')} data-track-location="what_is_verify" target="_blank" rel="noopener noreferrer">Book a free 15-minute call</a>{' '}
              and ask anything. When a client agrees to speak on the record, we introduce you.
            </li>
          </ol>
        </section>

        {/* ── How working with EchoPulse goes ────────────────────────────── */}
        <section className="wi-flow-sec" id="process" aria-labelledby="flow-heading">
          <h2 id="flow-heading" className="wi-h2">How working with EchoPulse goes</h2>
          <p className="wi-intro">
            Five steps, from first contact to ongoing work. Each one says what you do and how long it takes.
          </p>
          <ol className="wi-flow">
            {FLOW.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.what}</p>
                <dl>
                  <div><dt>You</dt><dd>{f.you}</dd></div>
                  <div><dt>How long</dt><dd>{f.time}</dd></div>
                </dl>
              </li>
            ))}
          </ol>
        </section>

        {/* ── 3. How we work with you ────────────────────────────────────── */}
        <section className="wi-how" aria-labelledby="how-heading">
          <h2 id="how-heading" className="wi-h2">Start small, then go monthly or build</h2>
          <ol className="wi-steps">
            {STEPS.map((s, i) => (
              <li key={s.name}>
                <span className="wi-step-num" aria-hidden="true">{i + 1}</span>
                <div>
                  <p className="wi-step-price">{s.price}</p>
                  <h3>{s.name}</h3>
                  <p>{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="wi-after-steps">
            Prices are flat USD worldwide. <Link href="/pricing">See what each plan includes</Link>.
          </p>

          <div className="wi-call">
            <h3>What happens on the 15-minute call</h3>
            <ul>
              <li>You talk to Lakshya, the founder, not a sales rep.</li>
              <li>Lakshya looks at your site and your last few posts and tells you the first three things to fix.</li>
              <li>If a build or automation fits, you get a written scope, a fixed price and a delivery date afterwards. If it does not fit your stage, Lakshya says so.</li>
              <li>No obligation to buy anything.</li>
            </ul>
          </div>
        </section>

        {/* ── 4. Who it is for, and not for ──────────────────────────────── */}
        <section className="wi-who" aria-labelledby="who-heading">
          <h2 id="who-heading" className="wi-h2">Founders and businesses of every kind</h2>
          <ul className="wi-tags" aria-label="Kinds of business EchoPulse works with">
            {FOR_TYPES.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p>
            The common thread: a business with a real offer that wants to grow, has no time to run the
            marketing and systems itself, and would rather have one team than four vendors. Five audiences
            have their own pages with plans and examples:
          </p>
          <ul className="wi-who-list">
            {icps.map((icp) => (
              <li key={icp.key}>
                <Link href={`/${icp.key}`}>{icp.name}</Link>
              </li>
            ))}
          </ul>

          <h3 className="wi-h3">Who it is not for</h3>
          <dl className="wi-not-list">
            {NOT_FOR.map((n) => (
              <div key={n.title}>
                <dt>{n.title}</dt>
                <dd>{n.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── 6. The team ────────────────────────────────────────────────── */}
        <section className="wi-team" aria-labelledby="team-heading">
          <h2 id="team-heading" className="wi-h2">A small team, no account managers</h2>
          <ul className="wi-people">
            <li>
              <span className="wi-person-name"><Link href="/about/lakshya-soni">Lakshya Soni</Link></span>
              <span className="wi-person-role">Founder and owner. Strategy, editing, writing and code.</span>
              <span className="wi-person-note">Takes the free 15-minute calls and the weekly calls. Edits, writes, runs the marketing and ships the code. Leads every account and reviews every deliverable before you see it, so the person checking your work has done the work.</span>
            </li>
            <li>
              <span className="wi-person-name">Shaurya</span>
              <span className="wi-person-role">Partner and design lead</span>
              <span className="wi-person-note">Leads design across content, websites and builds, from marketing creative to app design. Also a director of WNB Cleantech, the company behind Whites &amp; Brights, which is disclosed on those case studies.</span>
            </li>
          </ul>
        </section>

        {/* ── Communication and payment ──────────────────────────────────── */}
        <section className="wi-comm" id="communication" aria-labelledby="comm-heading">
          <h2 id="comm-heading" className="wi-h2">How we communicate and get paid</h2>
          <table className="wi-table">
            <tbody>
              <tr><th scope="row">Time zones</th><td>EchoPulse works India working hours, which overlap UK and Western European mornings and US East Coast mornings. Clients are in the United States, the United Kingdom, Canada, Australia, Western Europe and India.</td></tr>
              <tr><th scope="row">Reply time</th><td>{PROMISES.replies}.</td></tr>
              <tr>
                <th scope="row">Channels</th>
                <td>
                  Email at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. A free 15-minute call booked on the{' '}
                  <a href={staticBookingUrl('what_is_comm')} data-track-location="what_is_comm" target="_blank" rel="noopener noreferrer">booking page</a>.
                  On Presence Engine, a 20 to 30 minute call every week. On Growth, a call every week too. You share footage by Google Drive, Dropbox or WeTransfer link.
                </td>
              </tr>
              <tr><th scope="row">Currency</th><td>US dollars, the same price everywhere. Your bank or card issuer converts at its own rate. Clients in India may be charged in rupees.</td></tr>
              <tr><th scope="row">Payment methods</th><td>Card, through Razorpay (mainly India) or Dodo Payments (clients outside India). Card details go to the processor, never to EchoPulse. Bank transfer is available on request against an invoice.</td></tr>
              <tr><th scope="row">When you pay</th><td>In advance. Work starts when payment has cleared. The 2 free edits need no card.</td></tr>
              <tr><th scope="row">Cancelling</th><td>Month-to-month, no contract. Send written notice at least 14 days before your next billing date. Email is fine.</td></tr>
              <tr><th scope="row">Who owns the work</th><td>You do. Final deliverables are yours once delivered and paid for in full. Your raw materials are always yours. EchoPulse keeps its own tools and templates.</td></tr>
              <tr><th scope="row">Your files</th><td>EchoPulse keeps footage and project files for 90 days after final delivery, then deletes them, so download what you need within that time.</td></tr>
            </tbody>
          </table>
        </section>

        {/* ── Policies ───────────────────────────────────────────────────── */}
        <section className="wi-policies" id="policies" aria-labelledby="policies-heading">
          <h2 id="policies-heading" className="wi-h2">Terms and privacy</h2>
          <ul className="wi-policy-list">
            <li>
              <Link href="/terms">Terms of Service</Link>
              <span>Plain-language terms for plans, payment, revisions, ownership and disputes, with regional terms for the US, EU, UK, Canada, Australia and India.</span>
            </li>
            <li>
              <Link href="/privacy">Privacy Policy</Link>
              <span>What is collected, which tools process it, how long it is kept, and your rights under GDPR, CCPA and PIPEDA. Analytics load only after you allow them.</span>
            </li>
          </ul>
        </section>

        {/* ── 7. FAQ ─────────────────────────────────────────────────────── */}
        <section className="wi-faq" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="wi-h2">Questions about EchoPulse Media</h2>
          <dl className="wi-faq-list">
            {FAQ.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── 8. CTA ─────────────────────────────────────────────────────── */}
        <section className="wi-cta" aria-labelledby="cta-heading">
          <p className="wi-status wi-status-dark">
            <span className="wi-status-dot" aria-hidden="true" />
            <span><strong>Taking on new clients</strong></span>
          </p>
          <h2 id="cta-heading" className="wi-h2">Tell us where the business is stuck</h2>
          <p>Book a free 15-minute call and Lakshya will tell you the first three things to fix, whether that is content, the website, a manual process or search.</p>
          <div className="wi-cta-row">
            <ICPBookButton label={BOOK_CALL_LABEL} location="what_is_page" accent={ACCENT} className="wi-btn wi-btn-primary" />
            <Link href="/pricing" className="wi-btn wi-btn-secondary wi-btn-dark">See prices</Link>
          </div>
          <p className="wi-reassure wi-reassure-dark">
            Prefer a direct link?{' '}
            <a href={staticBookingUrl('what_is_cta_link')} data-track-location="what_is_cta_link" rel="noopener noreferrer" target="_blank">Open the booking page</a>.
          </p>
        </section>

        <style>{`
          .wi-page { background: #F2EEE7; color: #0C0C0B; font-family: Inter, sans-serif; overflow-x: clip; }
          .wi-page > section { max-width: 1120px; margin: 0 auto; padding: 72px 24px; border-top: 1px solid rgba(12,12,11,0.08); box-sizing: border-box; }
          .wi-page p, .wi-page li, .wi-page dd { line-height: 1.7; color: #4A4740; font-size: 16px; }
          .wi-page a { color: #0C0C0B; font-weight: 600; text-decoration: underline; text-decoration-color: ${ACCENT}; text-underline-offset: 3px; overflow-wrap: anywhere; }
          .wi-page a:hover { color: ${ACCENT}; }

          .wi-h1 { font-size: clamp(40px, 5.2vw, 68px); font-weight: 900; letter-spacing: -0.045em; line-height: 1; margin: 0 0 24px; color: #0C0C0B; }
          .wi-h2 { font-size: clamp(26px, 3.2vw, 38px); font-weight: 800; letter-spacing: -0.03em; line-height: 1.12; margin: 0 0 18px; color: #0C0C0B; }
          .wi-h3 { font-size: 21px; font-weight: 800; letter-spacing: -0.02em; margin: 44px 0 16px; }
          .wi-intro { max-width: 700px; margin: 0 0 28px; }

          /* Hero */
          .wi-page > .wi-hero { padding-top: 140px; padding-bottom: 72px; border-top: none; }
          .wi-crumb { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: 13px; color: #8A867D; margin: 0 0 28px; }
          .wi-page .wi-crumb a { color: #6E6B63; text-decoration: none; font-weight: 500; display: inline-flex; align-items: center; min-height: 44px; margin: -12px 0; }
          .wi-page .wi-crumb a:hover { color: ${ACCENT}; }
          .wi-hero-grid { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr); gap: 56px; align-items: start; }
          .wi-hero-main { min-width: 0; }
          .wi-page .wi-lede { font-size: 19px; line-height: 1.65; color: #2E2C28; max-width: 580px; margin: 0 0 28px; }

          .wi-page .wi-status { display: inline-flex; align-items: center; gap: 10px; padding: 7px 14px; border-radius: 999px; background: rgba(22,163,74,0.09); border: 1px solid rgba(22,163,74,0.26); font-size: 13.5px; line-height: 1.4; color: #14532D; margin: 0 0 24px; }
          .wi-page .wi-status strong { color: #14532D; font-weight: 800; }
          .wi-status-dot { flex: 0 0 8px; width: 8px; height: 8px; border-radius: 50%; background: #16A34A; box-shadow: 0 0 0 3px rgba(22,163,74,0.18); }
          .wi-page .wi-status-dark { background: rgba(74,222,128,0.12); border-color: rgba(74,222,128,0.35); color: #BBF7D0; }
          .wi-page .wi-status-dark strong { color: #BBF7D0; }
          .wi-status-dark .wi-status-dot { background: #4ADE80; }

          /* CTA row: every control is 52px tall and centred on one line. */
          .wi-cta-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
          .wi-page .wi-btn { box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: 9px; height: 52px; padding: 0 26px; border-radius: 999px; border: 1.5px solid transparent; font-family: Inter, sans-serif; font-size: 15px; font-weight: 700; line-height: 1; white-space: nowrap; text-decoration: none; cursor: pointer; touch-action: manipulation; transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease; }
          .wi-page .wi-btn-primary { color: #fff; box-shadow: 0 6px 20px rgba(232,84,26,0.28); }
          .wi-page .wi-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 10px 26px rgba(232,84,26,0.34); }
          .wi-page a.wi-btn-secondary { color: #0C0C0B; background: transparent; border-color: #0C0C0B; }
          .wi-page a.wi-btn-secondary:hover { color: #F2EEE7; background: #0C0C0B; }
          .wi-page a.wi-btn-dark { color: #F2EEE7; border-color: rgba(242,238,231,0.7); }
          .wi-page a.wi-btn-dark:hover { color: #0C0C0B; background: #F2EEE7; border-color: #F2EEE7; }
          .wi-page .wi-btn:focus-visible, .wi-page .wi-quiet-link:focus-visible { outline: 2px solid ${ACCENT}; outline-offset: 3px; }
          .wi-page a.wi-quiet-link { display: inline-flex; align-items: center; gap: 6px; min-height: 52px; padding: 0 6px; font-size: 15px; font-weight: 600; color: #4A4740; text-decoration: none; }
          .wi-page a.wi-quiet-link:hover { color: ${ACCENT}; }
          .wi-page .wi-reassure { font-size: 14px; color: #6E6B63; margin: 12px 0 0; }

          /* Key facts card */
          .wi-card { box-sizing: border-box; padding: 28px 28px 22px; border-radius: 24px; background: #FBF9F5; border: 1px solid rgba(12,12,11,0.1); box-shadow: 0 1px 2px rgba(12,12,11,0.04), 0 12px 32px rgba(12,12,11,0.06); }
          .wi-card-title { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.2; margin: 0 0 14px; color: #0C0C0B; }
          .wi-kf { margin: 0; }
          .wi-kf > div { display: grid; grid-template-columns: 116px minmax(0, 1fr); gap: 16px; padding: 11px 0; border-top: 1px solid rgba(12,12,11,0.08); }
          .wi-kf dt { font-size: 13.5px; font-weight: 600; color: #6E6B63; line-height: 1.55; }
          .wi-page .wi-kf dd { margin: 0; font-size: 15px; line-height: 1.55; color: #0C0C0B; font-weight: 500; }
          .wi-page .wi-meta { font-size: 13px; color: #8A867D; margin: 0; padding-top: 14px; border-top: 1px solid rgba(12,12,11,0.08); }
          .wi-page .wi-disambig { max-width: 820px; margin: 48px 0 0; font-size: 13px; line-height: 1.65; color: #8A867D; }

          .wi-people { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
          .wi-table { width: 100%; max-width: 880px; border-collapse: collapse; border-top: 1px solid rgba(12,12,11,0.12); }
          .wi-faq-list { margin: 0; max-width: 820px; }

          .wi-page > .wi-cta { max-width: none; background: #0C0C0B; border-top: none; padding: 88px max(24px, calc((100% - 1072px) / 2)) 120px; }
          .wi-cta .wi-h2 { color: #F2EEE7; }
          .wi-page .wi-cta p { max-width: 640px; color: rgba(242,238,231,0.75); margin: 0 0 28px; }
          .wi-page .wi-cta .wi-status { margin: 0 0 20px; }
          .wi-page .wi-cta .wi-status-dark { color: #BBF7D0; }
          .wi-page .wi-cta p.wi-reassure-dark { color: rgba(242,238,231,0.6); margin: 16px 0 0; font-size: 14px; }
          .wi-page .wi-reassure-dark a { color: #F2EEE7; }
          .wi-page a { color: #0C0C0B; font-weight: 600; text-decoration: underline; text-decoration-color: ${ACCENT}; text-underline-offset: 3px; overflow-wrap: anywhere; }
          .wi-page a:hover { color: ${ACCENT}; }

          .wi-h3 { font-size: 21px; font-weight: 800; letter-spacing: -0.02em; margin: 44px 0 16px; }
          .wi-intro { max-width: 700px; margin: 0 0 28px; }




          .wi-areas { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
          .wi-area { position: relative; padding: 26px 24px 18px; border: 1px solid rgba(12,12,11,0.1); border-radius: 20px; background: rgba(255,255,255,0.5); display: flex; flex-direction: column; }
          .wi-area:last-child:nth-child(odd) { grid-column: 1 / -1; }
          .wi-area-num { font-size: 12px; font-weight: 800; letter-spacing: 1.5px; color: ${ACCENT}; }
          .wi-area h3 { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; margin: 6px 0 8px; color: #0C0C0B; }
          .wi-area-line { margin: 0 0 12px; font-size: 15px !important; color: #2E2C28 !important; }
          .wi-area ul { margin: 0 0 14px; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px; }
          .wi-area li { position: relative; padding-left: 18px; font-size: 15px; line-height: 1.55; }
          .wi-area li::before { content: ''; position: absolute; left: 0; top: 0.6em; width: 7px; height: 7px; border-radius: 2px; background: ${ACCENT}; }
          .wi-area-links { margin-top: auto; display: flex; flex-wrap: wrap; gap: 0 20px; border-top: 1px solid rgba(12,12,11,0.08); padding-top: 4px; }
          .wi-area-links a { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-size: 14.5px; text-decoration: none; }

          .wi-steps { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; counter-reset: none; }
          .wi-steps li { position: relative; display: flex; flex-direction: column; gap: 14px; padding: 22px 20px; border: 1px solid rgba(12,12,11,0.1); border-radius: 18px; background: rgba(255,255,255,0.45); }
          .wi-steps li:last-child { background: #0C0C0B; border-color: #0C0C0B; }
          .wi-steps li:last-child h3, .wi-steps li:last-child .wi-step-price { color: #F2EEE7 !important; }
          .wi-steps li:last-child p:not(.wi-step-price) { color: rgba(242,238,231,0.75); }
          .wi-steps li:last-child .wi-step-num { background: ${ACCENT}; }
          .wi-steps h3 { font-size: 16px; font-weight: 800; letter-spacing: -0.01em; margin: 0 0 6px; color: #0C0C0B; line-height: 1.3; }
          .wi-steps p { margin: 0; font-size: 14.5px !important; line-height: 1.6; }
          .wi-step-price { font-size: 22px !important; font-weight: 900; letter-spacing: -0.03em; color: #0C0C0B !important; line-height: 1.15 !important; margin: 0 0 6px !important; }
          .wi-step-num { width: 32px; height: 32px; border-radius: 50%; background: #0C0C0B; color: #F2EEE7; font-weight: 800; font-size: 13px; display: inline-flex; align-items: center; justify-content: center; }
          .wi-after-steps { margin: 18px 0 0; font-size: 15px !important; }

          .wi-call { margin-top: 32px; padding: 24px; border-radius: 18px; border-left: 4px solid ${ACCENT}; background: rgba(255,255,255,0.6); }
          .wi-call h3 { font-size: 18px; font-weight: 800; margin: 0 0 10px; color: #0C0C0B; }
          .wi-call ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px; }
          .wi-call li { position: relative; padding-left: 18px; font-size: 15.5px; }
          .wi-call li::before { content: ''; position: absolute; left: 0; top: 0.7em; width: 7px; height: 7px; border-radius: 50%; background: ${ACCENT}; }

          .wi-tags { list-style: none; padding: 0; margin: 0 0 20px; display: flex; flex-wrap: wrap; gap: 8px; }
          .wi-tags li { padding: 7px 14px; border-radius: 999px; background: #0C0C0B; color: #F2EEE7; font-size: 14px; font-weight: 600; line-height: 1.4; }
          .wi-who-list { list-style: none; padding: 0; margin: 4px 0 0; display: flex; flex-wrap: wrap; gap: 10px; }
          .wi-who-list a { display: inline-flex; align-items: center; min-height: 44px; padding: 8px 18px; border: 1px solid rgba(12,12,11,0.14); border-radius: 999px; font-size: 14.5px; text-decoration: none; background: rgba(255,255,255,0.5); }
          .wi-who-list a:hover { background: #0C0C0B; color: #F2EEE7; border-color: #0C0C0B; }

          .wi-not-list { margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 36px; }
          .wi-not-list > div { padding-left: 16px; border-left: 2px solid rgba(12,12,11,0.15); }
          .wi-not-list dt { font-size: 16.5px; font-weight: 800; letter-spacing: -0.01em; margin: 0 0 4px; }
          .wi-not-list dd { margin: 0; font-size: 15px !important; }

          .wi-cases { list-style: none; padding: 0; margin: 0 0 20px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
          .wi-cases li:last-child:nth-child(odd) { grid-column: 1 / -1; }
          .wi-cases li { display: flex; flex-direction: column; gap: 10px; padding: 24px; border-radius: 20px; background: #0C0C0B; }
          .wi-case-figure { font-size: clamp(26px, 3.2vw, 34px); font-weight: 900; letter-spacing: -0.03em; color: #F2EEE7; line-height: 1.1; }
          .wi-case-text { font-size: 14.5px; color: rgba(242,238,231,0.78); line-height: 1.6; }
          .wi-page .wi-cases a { color: #F2EEE7; display: inline-flex; align-items: center; min-height: 44px; margin-top: auto; font-size: 14.5px; }
          .wi-page .wi-cases a:hover { color: ${ACCENT}; }
          .wi-tools { max-width: 780px; padding: 18px 20px; border-radius: 16px; background: rgba(255,255,255,0.55); border: 1px solid rgba(12,12,11,0.08); margin: 0 0 4px; font-size: 15.5px !important; }
          .wi-tools strong { color: #0C0C0B; }

          .wi-people li { display: flex; flex-direction: column; gap: 4px; padding: 22px; border: 1px solid rgba(12,12,11,0.1); border-radius: 18px; background: rgba(255,255,255,0.5); }
          .wi-person-name { font-size: 19px; font-weight: 800; color: #0C0C0B; letter-spacing: -0.02em; }
          .wi-person-name a { display: inline-flex; align-items: center; min-height: 44px; margin: -10px 0; }
          .wi-person-role { font-size: 14.5px; font-weight: 600; color: #2E2C28; }
          .wi-person-note { font-size: 14.5px; color: #4A4740; line-height: 1.55; }
          .wi-table th, .wi-table td { text-align: left; vertical-align: top; padding: 14px 0; border-bottom: 1px solid rgba(12,12,11,0.08); font-size: 15.5px; line-height: 1.65; }
          .wi-table th { width: 190px; padding-right: 24px; font-weight: 700; color: #0C0C0B; }
          .wi-table td { color: #4A4740; overflow-wrap: anywhere; }

          .wi-verify-list { margin: 0; padding: 0; list-style: none; counter-reset: verify; display: flex; flex-direction: column; gap: 10px; max-width: 780px; }
          .wi-verify-list li { counter-increment: verify; position: relative; padding: 16px 18px 16px 62px; border: 1px solid rgba(12,12,11,0.1); border-radius: 16px; background: rgba(255,255,255,0.5); font-size: 15.5px; }
          .wi-verify-list li::before { content: counter(verify); position: absolute; left: 18px; top: 16px; width: 30px; height: 30px; border-radius: 50%; background: #0C0C0B; color: #F2EEE7; font-weight: 800; font-size: 13px; display: inline-flex; align-items: center; justify-content: center; }

          .wi-faq-list > div { padding: 20px 0; border-bottom: 1px solid rgba(12,12,11,0.08); }
          .wi-faq-list > div:last-child { border-bottom: none; }
          .wi-faq-list dt { font-size: 18px; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 6px; }
          .wi-faq-list dd { margin: 0; }


          .wi-why p { max-width: 720px; margin: 0 0 16px; }
          .wi-why p:last-child { margin-bottom: 0; }

          .wi-incl-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
          .wi-incl { padding: 24px; border: 1px solid rgba(12,12,11,0.1); border-radius: 20px; background: rgba(255,255,255,0.5); }
          .wi-incl:last-child:nth-child(odd) { grid-column: 1 / -1; }
          .wi-incl h4 { font-size: 18px; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 8px; color: #0C0C0B; }
          .wi-incl-group { border-top: 1px solid rgba(12,12,11,0.08); padding-top: 8px; margin-top: 8px; }
          .wi-incl-svc { margin: 0 !important; }
          .wi-incl-svc a { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: 15px; text-decoration: none; }
          .wi-incl ul { margin: 0 0 8px; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px; }
          .wi-incl li { position: relative; padding-left: 16px; font-size: 14.5px; line-height: 1.55; }
          .wi-incl li::before { content: ''; position: absolute; left: 0; top: 0.6em; width: 6px; height: 6px; border-radius: 2px; background: ${ACCENT}; }
          .wi-incl li strong { color: #0C0C0B; }

          .wi-flow { margin: 0; padding: 0; list-style: none; counter-reset: flow; display: flex; flex-direction: column; gap: 16px; max-width: 780px; }
          .wi-flow li { counter-increment: flow; position: relative; padding: 24px 24px 24px 72px; border: 1px solid rgba(12,12,11,0.1); border-radius: 18px; background: rgba(255,255,255,0.5); }
          .wi-flow li::before { content: counter(flow); position: absolute; left: 24px; top: 24px; width: 32px; height: 32px; border-radius: 50%; background: #0C0C0B; color: #F2EEE7; font-weight: 800; font-size: 14px; display: inline-flex; align-items: center; justify-content: center; }
          .wi-flow h3 { font-size: 18px; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 8px; color: #0C0C0B; line-height: 1.3; }
          .wi-flow p { margin: 0 0 16px; font-size: 15.5px; }
          .wi-flow dl { margin: 0; display: flex; flex-direction: column; gap: 8px; }
          .wi-flow dl > div { display: grid; grid-template-columns: 80px minmax(0, 1fr); gap: 16px; padding-top: 8px; border-top: 1px solid rgba(12,12,11,0.08); }
          .wi-flow dt { font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: ${ACCENT}; line-height: 1.9; }
          .wi-flow dd { margin: 0; font-size: 15px; line-height: 1.6; }

          .wi-policy-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
          .wi-policy-list li { display: flex; flex-direction: column; gap: 8px; padding: 24px; border: 1px solid rgba(12,12,11,0.1); border-radius: 18px; background: rgba(255,255,255,0.5); }
          .wi-policy-list a { font-size: 18px; font-weight: 800; letter-spacing: -0.02em; text-decoration-thickness: 2px; }
          .wi-policy-list span { font-size: 15px; line-height: 1.6; color: #4A4740; }

          @media (max-width: 900px) {
            .wi-hero-grid { grid-template-columns: 1fr; gap: 36px; }
            .wi-page .wi-lede { max-width: 640px; }
            .wi-card { max-width: 640px; }
            .wi-incl-grid, .wi-policy-list { grid-template-columns: 1fr; }
            .wi-incl:last-child:nth-child(odd) { grid-column: auto; }
            .wi-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          }
          @media (max-width: 760px) {
            .wi-page > section { padding: 52px 20px; }
            .wi-page > .wi-hero { padding-top: 110px; padding-bottom: 52px; }
            .wi-page .wi-lede { font-size: 17.5px; }
            .wi-people { grid-template-columns: 1fr; }
            .wi-card { padding: 22px 20px 18px; border-radius: 20px; }
            .wi-kf > div { grid-template-columns: 100px minmax(0, 1fr); gap: 12px; }
            .wi-page .wi-disambig { margin-top: 36px; }
            .wi-areas, .wi-not-list, .wi-cases, .wi-steps { grid-template-columns: 1fr; }
            .wi-area:last-child:nth-child(odd) { grid-column: auto; }
            .wi-steps li { flex-direction: row; align-items: flex-start; }
            .wi-step-num { flex: 0 0 32px; }
            .wi-page .wi-status { border-radius: 14px; align-items: flex-start; }
            .wi-status-dot { margin-top: 5px; }
            .wi-table, .wi-table tbody, .wi-table tr, .wi-table th, .wi-table td { display: block; width: 100%; }
            .wi-table tr { padding: 14px 0; border-bottom: 1px solid rgba(12,12,11,0.08); }
            .wi-table th, .wi-table td { padding: 0; border-bottom: none; }
            .wi-table th { font-size: 12px; letter-spacing: 0.6px; text-transform: uppercase; color: #8A867D; margin-bottom: 2px; }
            .wi-table td { padding-bottom: 0; }
            .wi-table a { display: inline-block; padding: 10px 0; margin: -10px 0; }
            .wi-flow li { padding: 24px 16px 16px; }
            .wi-flow li::before { position: static; margin-bottom: 8px; }
            .wi-flow dl > div { grid-template-columns: 1fr; gap: 0; }
            .wi-incl { padding: 16px; }
            .wi-verify-list li { padding: 14px 14px 14px 56px; }
            .wi-verify-list li::before { left: 14px; top: 14px; }
            .wi-cases li:last-child:nth-child(odd) { grid-column: auto; }
            .wi-cta-row { flex-direction: column; align-items: stretch; gap: 10px; }
            .wi-page .wi-btn { width: 100%; }
            .wi-page a.wi-quiet-link { justify-content: center; min-height: 48px; }
            .wi-page > .wi-cta { padding: 60px 20px 112px; }
          }
          @media (prefers-reduced-motion: reduce) {
            .wi-page .wi-btn { transition: none; }
            .wi-page .wi-btn-primary:hover { transform: none; }
          }
        `}</style>
      </main>

      <Footer />
    </>
  );
}
