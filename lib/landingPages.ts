/**
 * Copy for the search landing pages. Every EchoPulse fact here comes from
 * lib/pricing.ts (prices and scope), the owner's answers of 25 Nov 2026
 * (we schedule and post approved pieces; comments and DMs are not included),
 * the echopulse-context skill (proof wording) or the published case studies
 * in lib/caseStudyData.ts. Competitor prices in `compare` were read on the
 * vendor's own page on the date in `compare.checked`; re-check them before
 * that date is 90 days old.
 *
 * House rules for this file: no em or en dashes, no reply-time promises, no
 * notice periods, no "no card" lines, proof is MagicBNB and Whites & Brights
 * only, and every price comes from a lib/pricing.ts constant.
 */
import { PRESENCE, GROWTH, PILOT } from './pricing';

export type CompareRow = {
  name: string;
  bestFor: string;
  what: string;
  price: string;
  term: string;
  href?: string;
  /** EchoPulse's own row, visually marked. */
  ours?: boolean;
};

export type LandingPage = {
  slug: string;
  /** Prefix for analytics `location` values, e.g. "pb" gives pb_hero_primary. */
  track: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  audience: string;
  hero: {
    /** Not rendered. The Service schema name. */
    eyebrow: string;
    line1: string;
    line2Plain: string;
    line2Accent: string;
    sub: string;
    subStrong: string;
    /** The fact strip under the hero button: what the monthly plan holds. */
    stats: { value: string; label: string }[];
  };
  answer: { question: string; text: string[] };
  getEyebrow: string;
  getHeading: string;
  /** Optional one line under the "What you get" heading. */
  getIntro?: string;
  gets: { title: string; body: string }[];
  notIncluded: string[];
  compare: {
    question: string;
    /** One or two short sentences shown under the comparison heading. */
    summary: string;
    intro: string;
    checked: string;
    rows: CompareRow[];
    note: string;
  };
  steps: { title: string; body: string }[];
  proofHeading: string;
  proof: { label: string; title: string; body: string; href: string; link: string }[];
  proofNote: string;
  forYou: string[];
  notForYou: string[];
  faqHeading: string;
  faq: { q: string; a: string }[];
  /**
   * Optional plain answer under the hero, for search and AI answers. Keep the
   * first paragraph self-contained and 40 to 60 words.
   */
  what?: { question: string; text: string[] };
  /** Optional "why choose us" section: reasons, then a side-by-side table. */
  why?: {
    heading: string;
    intro: string;
    reasons: { title: string; body: string }[];
    tableHeading: string;
    /**
     * Column labels for the comparison side. Defaults to one column,
     * "Typical package". With more than one label, each row's `them` fills the
     * first column and `more` fills the rest, in order.
     */
    themLabels?: string[];
    table: { feature: string; us: string; them: string; more?: string[] }[];
    tableNote: string;
  };
  /** Optional H2 for the FAQ section. Defaults to "Questions". */
  faqTitle?: string;
  /** Optional internal links block after the FAQ: pricing, service pages, guides. */
  links?: {
    heading: string;
    items: { href: string; label: string; body: string }[];
  };
  /** Optional closing ask at the end of the page. */
  close?: { heading: string; body: string };
};

const P = PRESENCE.priceLabel; // $399
const G = GROWTH.priceLabel; // $1,997
const PI = PILOT.priceLabel; // $299

/**
 * The compact plan comparison shown on every landing page. Short lines only;
 * the full scope lives on /pricing. Prices come from lib/pricing.ts.
 * Growth never leads with ad creatives (owner decision, 4 Dec 2026).
 */
export type LandingPlan = {
  key: 'pilot' | 'presence' | 'growth';
  name: string;
  price: string;
  per: string;
  forLine: string;
  lines: string[];
  featured?: boolean;
  /** Small pill above the name on the featured card. */
  badge?: string;
  /** A bold first line, e.g. what the plan adds over the one below it. */
  lead?: string;
  /** A short value line under the price, shown on the featured card. */
  vs?: string;
};

export const LANDING_PLANS: LandingPlan[] = [
  {
    key: 'pilot',
    name: PILOT.name,
    price: PI,
    per: 'one-off, 14 days',
    forLine: 'Real work on your brand before any monthly plan.',
    lines: [
      'Recorded strategy session and a brand brief',
      '6 short-form video edits',
      '2 static or carousel posts',
      '1 SEO blog of 1,500 words',
      'Content audit and a 30-day plan',
    ],
  },
  {
    key: 'presence',
    name: PRESENCE.name,
    price: P,
    per: 'a month, month to month',
    forLine: 'Your content made and posted every week.',
    lines: [
      '8 to 9 short-form videos a month',
      '8 photo or carousel posts a month',
      '2 SEO blogs a month',
      'Every approved piece scheduled and posted',
      'Website and Google Business Profile kept current',
      'A 20 to 30 minute call every week',
    ],
  },
  {
    key: 'growth',
    name: GROWTH.name,
    price: G,
    per: 'a month, month to month',
    forLine: 'We run your content, your website and your search, so the work turns into enquiries.',
    vs: '6 times the SEO blogs and 2.5 times the posts of Presence Engine',
    lead: 'Everything in Presence Engine, plus:',
    lines: [
      '12 SEO blogs a month (Presence Engine has 2)',
      '20 social posts a month (Presence Engine has 8)',
      '10 short videos, 10 clips and 2 long-form edits a month',
      'Website rebuilt in month one, then tuned every month',
      'Month-one audit of what ChatGPT, Gemini and Perplexity say about you',
      'Weekly audit of your numbers and a call every week',
    ],
    featured: true,
    badge: 'Everything handled',
  },
];

const echoRow: CompareRow = {
  name: 'EchoPulse Presence Engine',
  bestFor: 'Founders and owners who want it done every week',
  what: 'Done for you: plan, film with you, edit, write, post, website kept current',
  price: `${P} a month`,
  term: 'Month to month',
  ours: true,
};

/** The same two proof cards on every landing page, worded as the skill states them. */
const PROOF_MAGICBNB = {
  label: 'MagicBNB, analytics software',
  title: '5.8 to 4,803 Google impressions a day',
  body: 'We rebuilt the site, planned and wrote the article library, ran the founder videos and the ads, and set up the tracking. Average daily Google impressions went from 5.8 in April 2026 to 4,803 from 1 to 16 November 2026 (Google Search Console). One client, not a typical result.',
  href: '/case-studies/magicbnb-seo-aeo',
  link: 'Read the MagicBNB case study',
};

const PROOF_WHITES = {
  label: 'Whites & Brights, laundry and dry-cleaning chain',
  title: 'The system the outlets run on, and the customer app',
  body: 'For a laundry and dry-cleaning chain in Patna, India, we designed and built the operating system the outlets run on and the Android app customers order from, and we run its AI-driven marketing. Disclosure: an EchoPulse partner is a director of the client company.',
  href: '/case-studies/whites-and-brights-operating-system',
  link: 'Read the Whites & Brights case study',
};

/**
 * Done-for-you social media management. Target query: "done for you social
 * media management", plus social media management for small business,
 * social media management cost and video-led social media management.
 */
export const SOCIAL_MEDIA: LandingPage = {
  slug: 'done-for-you-social-media-management',
  track: 'smm',
  metaTitle: `Done-for-You Social Media Management | ${P} a Month`,
  metaDescription: `Done-for-you social media management for business owners: 8 to 9 short videos, 8 posts and 2 SEO blogs a month, posted for you. ${P} a month.`,
  serviceType: 'Done-for-you social media management',
  audience: 'Founders, business owners, business coaches and real estate agents',
  hero: {
    eyebrow: 'Done-for-you social media management',
    line1: 'Done-for-you social media',
    line2Plain: 'management, ',
    line2Accent: `${P} a month.`,
    sub: 'We plan your month, help you film, edit your videos, write your posts and blogs, and post everything you approve. Your website and Google profile are kept current too. For founders, business owners, business coaches and real estate agents.',
    subStrong: 'Start with 2 free edits.',
    stats: [
      { value: '8 to 9', label: 'short videos a month' },
      { value: '8', label: 'photo or carousel posts' },
      { value: '2', label: 'SEO blogs a month' },
      { value: 'Weekly', label: 'call with Lakshya' },
    ],
  },
  what: {
    question: 'What is done-for-you social media management?',
    text: [
      `Done-for-you social media management is a service where a team plans, makes and posts your content, so your accounts stay active without you running them. At EchoPulse Media it costs ${P} a month, month to month: 8 to 9 edited short videos, 8 photo or carousel posts and 2 SEO blogs, posted after you approve them.`,
    ],
  },
  getEyebrow: `What you get for ${P} a month`,
  getHeading: `What you get for ${P} a month`,
  getIntro: `This is the ${PRESENCE.name} plan. Month to month, and you keep every file we make.`,
  gets: [
    { title: '8 to 9 short videos', body: 'Edited to perform: hook, captions, pacing and music. Back within 48 hours of footage, plus up to 5 extra clips a month from footage you already have.' },
    { title: '8 photo or carousel posts', body: 'Designed and written with captions ready, so your feed is not only video.' },
    { title: '2 SEO blogs', body: 'About 1,500 words each, sourced, written to rank on Google and to be quoted in AI answers.' },
    { title: 'Scheduled and posted', body: 'A posting plan for each platform. We schedule and post every piece you approve, and nothing goes out before you do.' },
    { title: 'A plan and a call every week', body: 'A monthly content calendar, a weekly shot list, help filming, and a 20 to 30 minute call to go over the numbers.' },
    { title: 'Your website and Google profile', body: 'A free website tune-up in month one, then ongoing upgrades. Your Google Business Profile and structured data kept current.' },
  ],
  notIncluded: [
    'Replying to comments and DMs. Those conversations stay with you.',
    'Running or managing paid ads.',
    `More than 2 blogs a month, and ad creatives. Growth at ${G} a month covers both.`,
  ],
  steps: [
    {
      title: 'Book a free 15-minute call',
      body: 'Lakshya Soni, the founder, looks at your accounts and your site. You leave with the first three things to fix, whether or not you hire us.',
    },
    {
      title: 'Plan the month',
      body: 'We agree the platforms, the topics and how often you post. You get a content calendar and a weekly shot list.',
    },
    {
      title: 'Film, or send what you have',
      body: 'Phone footage is fine and we help you film. We can also cut clips from talks, podcasts or calls you already recorded.',
    },
    {
      title: 'We edit, post and review',
      body: 'You approve every piece before it goes out. Each week we look at the numbers together and change what did not work.',
    },
  ],
  why: {
    heading: 'Why owners pick EchoPulse for their social media',
    intro: 'Cheaper services exist, and so do bigger agencies. These are the four things most published social media packages leave out.',
    reasons: [
      {
        title: 'Video every month, not only graphics',
        body: 'Edited short videos are the core of the plan. Most packages in the price comparison below are built on static posts, with video as an add-on.',
      },
      {
        title: 'We tell you what to film',
        body: 'A weekly shot list and help filming, so you are never stuck on what to post. A few minutes on your phone is enough.',
      },
      {
        title: 'Social, website and search from one team',
        body: 'Social sends people to your site and your Google profile, so we keep both current. The 2 blogs a month give Google and AI tools something accurate to quote.',
      },
      {
        title: 'Lakshya on the call every week',
        body: 'You talk to Lakshya Soni, the founder, every week: the numbers, what worked, what to change. Not an account manager passing notes along.',
      },
    ],
    tableHeading: 'EchoPulse compared with a typical social media package',
    table: [
      { feature: 'Content each month', us: '8 to 9 edited short videos, 8 photo or carousel posts and 2 SEO blogs', them: 'Mostly static posts; video often an add-on' },
      { feature: 'Filming', us: 'Weekly shot list and help filming', them: 'Often you supply the content' },
      { feature: 'Who you talk to', us: 'Lakshya, the founder, every week', them: 'Often an account manager' },
      { feature: 'Website and Google profile', us: 'Included: tune-up, upgrades, Google Business Profile', them: 'Usually a separate service' },
      { feature: 'Commitment', us: 'Month to month, after 2 free edits or a 14-day Pilot', them: 'Varies; some ask for 3 months' },
      { feature: 'Price', us: `${P} a month, published`, them: '$99 to $3,150 a month and up in the comparison below' },
    ],
    tableNote: 'The "typical package" column summarises the published packages in the price comparison below. Check any provider\'s own page before you decide.',
  },
  answer: {
    question: 'How much does done-for-you social media management cost?',
    text: [
      'Of the services we found that publish a monthly price, done-for-you social media management ran from $99 a month for 10 posts on one channel ($99 Social) to $3,150 a month and up (WebFX). The cheapest package we found that bundles edited reels with posting was $499 (255 Advertising). Prices read on 25 November 2026.',
      `EchoPulse is ${P} a month, month to month, for 8 to 9 edited short videos, 8 photo or carousel posts and 2 SEO blogs, scheduled and posted for you, with your website kept current.`,
    ],
  },
  compare: {
    question: 'How do done-for-you social media management prices compare?',
    summary: `Published prices run from $99 a month to $3,150 a month and up. EchoPulse is ${P} a month for video and posts, month to month.`,
    intro: 'Monthly package prices below were read on each company\'s own website. Check what each includes: some count every platform separately, some include replying to comments, some lock you in.',
    checked: '25 November 2026',
    rows: [
      { name: '$99 Social', bestFor: 'Tight budgets that want static posts on one channel', what: '10 posts a month on 1 channel, scheduled and posted. Extra channels $10 each', price: '$99 a month (30 posts: $279)', term: 'No contract, 7 days notice to cancel', href: 'https://www.99dollarsocial.com/pricing' },
      { name: 'DreamHost Pro Services', bestFor: 'Small businesses posting to Facebook, Twitter and Instagram', what: 'Startup: 10 posts each on Facebook, Twitter and Instagram, published for you. Business ($599) adds 10 LinkedIn posts, 20 Instagram Stories and 5 GIFs and videos', price: 'From $399 a month', term: 'Not stated', href: 'https://www.dreamhost.com/pro-services/marketing/social-media-marketing/' },
      { name: '255 Advertising', bestFor: 'Local businesses that also want Meta ads', what: 'Starter: 6 custom designs, 2 professional and 2 edited reels, scheduling and publishing, Meta ads campaign setup and management', price: 'From $499 a month', term: 'Month to month', href: 'https://www.255adv.com/services/social-media-management/pricing' },
      { name: 'Design for Online (UK)', bestFor: 'UK businesses that want comments handled', what: '3 posts a week on 2 channels, with community management', price: '£365 a month', term: 'Price card says a 3-month initial term; its FAQ says month to month', href: 'https://designforonline.com/social-media-management/social-management-pricing/' },
      { name: 'WebFX', bestFor: 'Larger companies that want an account team', what: 'Social post creation, custom graphics and a dedicated account manager', price: 'From $3,150 a month', term: 'Not stated', href: 'https://www.webfx.com/social-media/pricing/' },
      { ...echoRow, href: '/pricing', bestFor: 'Owners who want video-led social run every week', what: '8 to 9 short videos, 8 photo or carousel posts and 2 SEO blogs, scheduled and posted, website kept current. Comments and DMs stay with you' },
    ],
    note: 'EchoPulse is on this list and competes with the others. Every other row links to the page the figure came from.',
  },
  proofHeading: 'Work you can check',
  proof: [PROOF_MAGICBNB, PROOF_WHITES],
  proofNote: 'We have no social media case study with a named client yet, so these two show the same team\'s work on video, websites and search. We do not promise followers, leads or revenue.',
  forYou: [
    'You are a founder, business owner, business coach or real estate agent, and posting every week keeps slipping.',
    'You can give a few minutes of filming and one short call a week.',
    'You want videos, posts and your website handled by one team, not three freelancers.',
  ],
  notForYou: [
    'You want someone to answer every comment and DM.',
    'You want paid ads run and managed.',
    'You want daily posts across ten accounts.',
  ],
  faqHeading: 'Done-for-you social media management: common questions',
  faqTitle: 'Done-for-you social media management: common questions',
  faq: [
    {
      q: 'What is done-for-you social media management?',
      a: 'A service where a team plans, makes and posts your content, so your accounts stay active without you running them. At EchoPulse that means a monthly plan, a weekly shot list with help filming, 8 to 9 edited short videos, 8 photo or carousel posts and 2 SEO blogs a month, posted once you approve them.',
    },
    {
      q: 'How much does done-for-you social media management cost?',
      a: `Published prices we found run from $99 a month for static posts on one channel to $3,150 a month and up for large agencies (read 25 November 2026). EchoPulse is ${P} a month, month to month, for video and posts made and posted for you, plus your website kept current.`,
    },
    {
      q: `What do I get each month for ${P}?`,
      a: 'A content calendar, a weekly shot list and help filming, 8 to 9 edited short videos, up to 5 extra clips from footage you already have, 8 photo or carousel posts, 2 SEO blogs, posting of every approved piece, a 20 to 30 minute call every week, and your website and Google Business Profile kept current.',
    },
    {
      q: 'Why choose EchoPulse over a cheaper service?',
      a: 'Cheaper packages are usually static posts on one channel. With EchoPulse you get edited short videos every month, help filming, a weekly call with the founder, and your website and Google profile looked after, for one published monthly price.',
    },
    {
      q: 'Which platforms do you post to?',
      a: 'The ones your buyers use, usually Instagram, Facebook, LinkedIn, TikTok and YouTube Shorts. We agree the list on the first call, and each video is exported for the platform it goes to.',
    },
    {
      q: 'Do you post for me, and do I approve everything first?',
      a: 'Yes to both. We schedule and post every piece on the posting plan we agree, and nothing goes out until you approve it.',
    },
    {
      q: 'Do you reply to comments and DMs?',
      a: 'No. Community management is not included. Replies to your buyers should come from you, and we would rather say so up front.',
    },
    {
      q: 'How much filming do I have to do?',
      a: 'A little, most weeks. The weekly shot list tells you what to record, we help you film it, and phone footage is fine. Extra clips can also be cut from talks, podcasts or calls you already recorded.',
    },
    {
      q: 'How fast are videos edited?',
      a: 'Short-form edits come back within 48 hours of us receiving the footage, and each one is redone until you would post it under your own name.',
    },
    {
      q: 'Is there a contract, and who owns the content?',
      a: 'There is no long contract. Monthly plans are month to month, and you keep every file we make, whether or not you continue.',
    },
    {
      q: 'What is the difference between Presence Engine and Growth?',
      a: `Presence Engine at ${P} a month keeps you posting every week with videos, posts and 2 blogs. Growth at ${G} a month adds 12 blogs, 20 social posts, more video including long-form edits, a rebuilt website and a weekly audit of your numbers.`,
    },
    {
      q: 'How do I get started?',
      a: `Book a free 15-minute call with Lakshya, get 2 free edits from footage you already have, or run the ${PI} Pilot for 14 days of real work before any monthly plan. You keep everything made.`,
    },
  ],
  links: {
    heading: 'Read more before you decide',
    items: [
      { href: '/pricing', label: 'Every plan and price', body: `The ${PI} Pilot, Presence Engine at ${P} a month and Growth at ${G} a month, with full scope.` },
      { href: '/services/video-editing', label: 'How the video editing works', body: 'Short-form, long-form and podcast editing: the process and the turnaround.' },
      { href: '/services/seo-aeo', label: 'SEO and AI search', body: 'How the blogs, pages and Google profile help you show up on Google and in AI answers.' },
      { href: '/pilot', label: `The ${PI} Pilot`, body: '14 days of real work on your brand before any monthly plan.' },
      { href: '/blog/social-media-manager-cost', label: 'What a social media manager costs', body: 'What hiring someone to run your social media costs, and what the price covers.' },
      { href: '/blog/what-does-a-social-media-manager-do', label: 'What a social media manager does', body: 'The work behind an account that posts every week.' },
      { href: '/blog/social-media-content-calendar-red-flags', label: 'Social media content calendar red flags', body: '8 questions to test a content plan before you approve it.' },
      { href: '/blog/content-agency-cost-per-month', label: 'What a content agency costs per month', body: 'Monthly prices for content agencies, and what each one covers.' },
    ],
  },
  close: {
    heading: 'Hand over your social media this month',
    body: '15 minutes with Lakshya, the founder. You get the first three things to fix on your accounts and site, whether or not you hire us.',
  },
};

/**
 * Personal branding landing page. Target query: "affordable personal branding
 * for founders", plus personal branding agency for founders, founder personal
 * brand, LinkedIn personal branding and done-for-you personal branding. FAQ
 * questions are phrased the way buyers asked them in Search Console
 * (content/blog-data/gsc-buyer-queries-2026-11-25.csv).
 */
export const PERSONAL_BRANDING: LandingPage = {
  slug: 'affordable-personal-branding-for-founders',
  track: 'pb',
  metaTitle: `Affordable Personal Branding for Founders | ${P} a Month`,
  metaDescription: `Done-for-you personal branding for founders and business owners: short videos, LinkedIn posts, 2 SEO blogs and posting, ${P} a month. Try 2 free edits.`,
  serviceType: 'Personal branding for founders',
  audience: 'Founders, business owners, business coaches and real estate agents',
  hero: {
    eyebrow: 'Affordable personal branding for founders',
    line1: 'Affordable personal branding',
    line2Plain: 'for founders, ',
    line2Accent: `${P} a month.`,
    sub: 'We plan what you say, help you film it, edit your videos, write your posts and blogs in your voice, and post what you approve. For founders, business owners, business coaches and real estate agents who sell on trust.',
    subStrong: 'Start with 2 free edits.',
    stats: [
      { value: '8 to 9', label: 'short videos a month' },
      { value: '8', label: 'photo or carousel posts' },
      { value: '2', label: 'SEO blogs a month' },
      { value: 'Weekly', label: 'call with Lakshya' },
    ],
  },
  what: {
    question: 'What is affordable personal branding for founders?',
    text: [
      `Affordable personal branding for founders is a done-for-you service that keeps a founder visible every week without a big agency retainer. A team plans your content, helps you film, edits your videos, writes your posts in your voice and publishes what you approve. At EchoPulse Media it costs ${P} a month, month to month.`,
    ],
  },
  getEyebrow: `What you get for ${P} a month`,
  getHeading: `What you get for ${P} a month`,
  getIntro: `This is the ${PRESENCE.name} plan. Month to month, and you keep every file we make.`,
  gets: [
    { title: '8 to 9 short videos', body: 'Hooks, captions, pacing and music, back within 48 hours of footage. Plus up to 5 extra clips a month from talks, podcasts or calls you already recorded.' },
    { title: '8 photo or carousel posts', body: 'Written in your voice with captions ready, for LinkedIn and the other platforms your buyers use.' },
    { title: '2 SEO blogs', body: 'Sourced articles of about 1,500 words that answer what your buyers search, under your name or your company\'s.' },
    { title: 'Posted for you', body: 'A posting plan that says what goes where and when. We schedule and post every piece you approve.' },
    { title: 'A plan and a call every week', body: 'A monthly content calendar, a weekly shot list so you know what to film, and a 20 to 30 minute call to decide what to change.' },
    { title: 'Your website and Google profile', body: 'A free website tune-up in month one, then ongoing upgrades. Your Google Business Profile and structured data kept current.' },
  ],
  notIncluded: [
    'Replying to comments and DMs. Those conversations are yours.',
    'PR, press placements and speaking bookings.',
    `More than 2 blogs a month, and ad creatives. Growth at ${G} a month covers both.`,
  ],
  steps: [
    {
      title: 'Book a free 15-minute call',
      body: 'Lakshya Soni, the founder, looks at your site, your LinkedIn and your recent posts. You leave with the first three things to fix, whether or not you hire us.',
    },
    {
      title: 'Find your voice',
      body: 'A recorded session on what you believe and who you sell to becomes a brand brief. Every post starts from it.',
    },
    {
      title: 'Plan and film',
      body: 'A monthly calendar and a weekly shot list. You film a few minutes on your phone, and we help you do it.',
    },
    {
      title: 'We make it and post it',
      body: 'We edit, write, schedule and post. You approve every piece, and each week we look at what worked and change what did not.',
    },
  ],
  why: {
    heading: 'Why founders pick EchoPulse over the other options',
    intro: 'You can build a founder brand with DIY tools, freelancers, a big agency or a small team that does all of it. This is what the last option looks like here.',
    reasons: [
      {
        title: 'One team for the whole job',
        body: 'Videos, LinkedIn posts, blogs, posting and your website come from one team and one plan. You do not brief an editor, a ghostwriter and a web developer separately.',
      },
      {
        title: 'Your voice, not ours',
        body: 'Everything starts from you talking: the recorded session, the brand brief and what you film each week. We sharpen what you think. We do not invent your opinions.',
      },
      {
        title: 'Lakshya on the call every week',
        body: 'A 20 to 30 minute call with Lakshya Soni, the founder, to look at the numbers and decide what to change. You talk to the person who answers for the work.',
      },
      {
        title: 'Found on Google and in AI answers',
        body: 'People look you up before they buy. Blogs, your website, your Google profile and structured data give Google, ChatGPT and Perplexity something accurate to show and quote.',
      },
    ],
    tableHeading: 'EchoPulse compared with a freelancer, a big agency and DIY tools',
    themLabels: ['Freelancer', 'Big agency', 'DIY tools'],
    table: [
      {
        feature: 'What you get',
        us: 'Short videos, posts, 2 SEO blogs, posting and your website, from one team',
        them: 'Usually one skill: editing or writing',
        more: ['Strategy, PR or speaking, often with content as an extra', 'Templates and scheduling; you make everything'],
      },
      {
        feature: 'Your time each week',
        us: 'One call and some filming from a shot list',
        them: 'Briefing and managing each person',
        more: ['Meetings and approvals', 'Most of it: planning, filming, editing, writing, posting'],
      },
      {
        feature: 'Who you deal with',
        us: 'Lakshya, the founder, every week',
        them: 'The freelancer, if available',
        more: ['Often an account manager', 'Nobody'],
      },
      {
        feature: 'Google and AI search',
        us: 'Blogs, website, Google profile and structured data included',
        them: 'Rarely included',
        more: ['Sometimes, at a higher tier', 'Not included'],
      },
      {
        feature: 'Price',
        us: `${P} a month, published`,
        them: 'Per post or per video, and it adds up across several people',
        more: ['$2,000 to $5,000 a month and up in the comparison below', 'Tool subscriptions plus your own hours'],
      },
      {
        feature: 'Commitment',
        us: 'Month to month, after 2 free edits or a 14-day Pilot',
        them: 'Varies by person',
        more: ['Often 3 months or a project fee', 'None'],
      },
    ],
    tableNote: 'The agency price range comes from the published prices in the comparison below. Freelancer and tool costs vary too much to give one honest figure, so the table describes them instead.',
  },
  answer: {
    question: 'How much does personal branding cost for a founder?',
    text: [
      'Of the founder branding services we found that publish a price, the lowest monthly plan was $650 (Windmill Growth). Ongoing programmes started at $2,000 to $5,000 a month (Brand of a Leader, Sculpt), and strategy projects started at $21,000 (SimplyBe). Prices read on each company\'s own site on 25 November 2026.',
      `EchoPulse's Presence Engine is ${P} a month, month to month. The gap is mostly scope: higher prices buy strategy, PR, speaking or outbound. ${P} buys the weekly work that makes a founder visible and findable: videos, posts, blogs, posting and a website kept current.`,
    ],
  },
  compare: {
    question: 'How do personal branding services for founders compare on price?',
    summary: `Published prices run from $650 a month to $21,000 a project. EchoPulse is ${P} a month, month to month.`,
    intro: 'Prices below were read on each company\'s own website. Where a company does not publish a price, the table says so instead of guessing.',
    checked: '25 November 2026',
    rows: [
      { name: 'Windmill Growth', bestFor: 'Founders who want LinkedIn engagement and outbound handled', what: 'Growth ($650): inbound and outbound engagement, a success manager and monthly analytics. LinkedIn Outbound is $999. Founder OS ($3,999 a month) adds up to 5 posts a week and inbox management', price: 'From $650 a month', term: 'Not published', href: 'https://windmillgrowth.com/' },
      { name: 'Brand of a Leader', bestFor: 'Founders and executives who want coaching on their brand', what: 'Thought leadership visibility programme. LinkedIn profile rebrand $1,000 one-off', price: '$2,000 a month', term: 'Not published', href: 'https://www.brandofaleader.com/' },
      { name: 'Sculpt', bestFor: 'B2B companies with an executive programme', what: 'Executive strategy enablement: consulting and thought leadership content support', price: 'From $5,000 a month', term: 'Not published', href: 'https://wearesculpt.com/services/social-media-marketing/' },
      { name: 'Prestidge Group', bestFor: 'C-level executives who want press and speaking', what: 'Executive visibility. The figure is a budget floor in its enquiry form, not a price list', price: 'Budget above $4,000 a month', term: 'Not published', href: 'https://prestidgegroup.com/packages' },
      { name: 'SimplyBe', bestFor: 'Leaders who want a strategy roadmap and have in-house staff to carry it out', what: 'Strategy project, 6 to 12 weeks', price: 'From $21,000 per project', term: 'Project', href: 'https://simplybeagency.com/about' },
      { name: 'Claire Bahn Group', bestFor: 'C-suite leaders and investors', what: 'Executive branding services', price: 'Not published', term: '3 months', href: 'https://clairebahn.com/executive-branding-services/' },
      { ...echoRow, href: '/services/personal-branding', what: 'Done for you: weekly call, 8 to 9 short videos, 8 photo or carousel posts, 2 SEO blogs, scheduled and posted, website kept current' },
    ],
    note: 'EchoPulse is on this list and competes with the others. Every other row links to the page the figure came from, so you can check it.',
  },
  proofHeading: 'Work you can check',
  proof: [PROOF_MAGICBNB, PROOF_WHITES],
  proofNote: 'We have no personal branding case study with a named founder yet, so these two show the same team\'s work on video, websites and search. We do not promise followers, leads or revenue.',
  forYou: [
    'You are a founder, business owner, business coach or real estate agent, and people buy from you because they trust you.',
    'Buyers, hires or investors look you up before they say yes, and what they find is out of date.',
    'You can give one call a week and a little filming, and want everything else handled.',
  ],
  notForYou: [
    'You need sales this week. A personal brand builds over months.',
    'You want PR, press features or a speaking agent.',
    'You want someone to answer your comments and DMs, or to post without your approval.',
  ],
  faqHeading: 'Personal branding for founders: common questions',
  faqTitle: 'Personal branding for founders: common questions',
  faq: [
    {
      q: 'What is affordable personal branding for founders?',
      a: `A done-for-you service that keeps a founder visible every week without a big agency retainer. At EchoPulse Media a team plans your content, helps you film, edits 8 to 9 short videos, writes 8 posts and 2 SEO blogs, and posts what you approve, for ${P} a month, month to month.`,
    },
    {
      q: 'How much does personal branding cost for a founder?',
      a: `Published prices we found run from $650 a month for LinkedIn engagement to $2,000 to $5,000 a month for ongoing programmes and $21,000 for a strategy project (read 25 November 2026). EchoPulse is ${P} a month for videos, posts, blogs, posting and your website. Growth is ${G} a month for more of everything.`,
    },
    {
      q: 'Is personal branding worth it for a small business owner?',
      a: 'It is worth it if people buy from you because they trust you, as with founders, coaches, consultants and agents. Buyers often look you up first, and recent videos and posts answer their questions before the call. It builds over months, so it suits owners who can keep going. It is a poor fit if you need sales this week.',
    },
    {
      q: 'What does a personal branding agency for founders actually deliver?',
      a: 'It plans, makes and publishes what people find when they look you up. With EchoPulse that is a monthly calendar, a weekly shot list, 8 to 9 edited short videos, 8 photo or carousel posts, 2 SEO blogs, posting of every approved piece, a call every week, and your website and Google Business Profile kept current.',
    },
    {
      q: 'Who is personal branding for?',
      a: 'Founders, business owners, business coaches and real estate agents: people whose name sells the business, and whose buyers look them up before they say yes.',
    },
    {
      q: 'Do you do LinkedIn personal branding?',
      a: 'Yes. Posts and carousels are written in your voice for LinkedIn, and short videos are cut for LinkedIn as well as Instagram, TikTok and YouTube Shorts. We agree which platforms on the first call. If you only want LinkedIn posts written, see the LinkedIn ghostwriting service.',
    },
    {
      q: 'Do I have to be on camera?',
      a: 'Video works best with your face in it, and the weekly shot list and filming help make that easy. If you are not ready, clips can come from talks, podcasts or calls you already recorded, and the 8 photo or carousel posts need no filming.',
    },
    {
      q: 'Should I hire a freelancer, a big agency or do it myself?',
      a: 'DIY tools cost the least money and the most hours. A freelancer usually covers one skill, so you manage several people. A big agency suits PR, speaking or a large budget. A small done-for-you team like EchoPulse suits a founder who wants video, posts, blogs and a website handled for one monthly price.',
    },
    {
      q: 'How long does it take to see results from personal branding?',
      a: 'Expect months, not weeks. We guarantee what we control: the number of pieces, a 48-hour turnaround on short-form edits, and changes until you would post it under your own name. We do not promise followers, leads or revenue.',
    },
    {
      q: 'Do you post for me and reply to comments?',
      a: 'We schedule and post every piece you approve. We do not reply to comments or DMs; those conversations should come from you.',
    },
    {
      q: 'Is there a contract, and who owns the content?',
      a: 'There is no long contract. Monthly plans are month to month, and you keep every file we make, whether or not you continue.',
    },
    {
      q: 'How do I get started?',
      a: `Book a free 15-minute call with Lakshya, get 2 free edits from footage you already have, or run the ${PI} Pilot for 14 days of real work before any monthly plan. You keep everything made.`,
    },
  ],
  links: {
    heading: 'Read more before you hire anyone',
    items: [
      { href: '/pricing', label: 'Every plan and price', body: `The ${PI} Pilot, Presence Engine at ${P} a month and Growth at ${G} a month, with full scope.` },
      { href: '/services/personal-branding', label: 'How the personal branding service works', body: 'The process, the deliverables and the questions founders ask.' },
      { href: '/founders/linkedin-ghostwriting', label: 'LinkedIn ghostwriting for founders', body: 'Posts and carousels written from your own recorded words, approved by you.' },
      { href: '/pilot', label: `The ${PI} Pilot`, body: '14 days of real work on your brand before any monthly plan.' },
      { href: '/blog/how-much-does-a-personal-branding-agency-cost', label: 'What a personal branding agency costs', body: 'What personal branding agencies charge, and what the price buys.' },
      { href: '/blog/how-to-choose-a-personal-branding-agency', label: 'How to choose a personal branding agency', body: 'What to check before you sign with one.' },
      { href: '/blog/personal-branding-agency-vs-ghostwriter', label: 'Personal branding agency or ghostwriter', body: 'Which one to hire, and when.' },
      { href: '/blog/best-personal-branding-agencies', label: 'The best personal branding agencies, compared', body: 'The agencies founders shortlist, side by side.' },
    ],
  },
  close: {
    heading: 'Start your founder brand this month',
    body: '15 minutes with Lakshya, the founder. You get the first three things to fix on your profile, site and posts, whether or not you hire us.',
  },
};
