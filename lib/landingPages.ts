/**
 * Copy for the two search landing pages. Every EchoPulse fact here comes
 * from lib/pricing.ts (prices and scope), the owner's answers of 25 Nov 2026
 * (we schedule and post approved pieces; comments and DMs are not included)
 * or the published case studies in lib/caseStudyData.ts. Competitor prices
 * in `compare` were read on the vendor's own page on the date in
 * `compare.checked`; re-check them before that date is 90 days old.
 *
 * No em or en dashes in copy (house style).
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
    eyebrow: string;
    line1: string;
    line2Plain: string;
    line2Accent: string;
    sub: string;
    subStrong: string;
    stats: { value: string; label: string }[];
  };
  answer: { question: string; text: string[] };
  getEyebrow: string;
  getHeading: string;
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
  /** Optional plain definition block under the hero, for search and AI answers. */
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
};

const P = PRESENCE.priceLabel; // $399
const G = GROWTH.priceLabel; // $1,997
const PI = PILOT.priceLabel; // $299

const echoRow: CompareRow = {
  name: 'EchoPulse Presence Engine',
  bestFor: 'Founders and owners who want it done every week',
  what: 'Done for you: plan, film with you, edit, write, post, website kept current',
  price: `${P} a month`,
  term: 'Month to month',
  ours: true,
};

const sharedSteps = [
  {
    title: 'A free 15-minute call',
    body: 'You talk to Lakshya Soni, the founder, who looks at your site and recent posts. You get the first three things to fix, whether or not you hire us.',
  },
  {
    title: 'Plan the month',
    body: 'We agree what you post and where. You get a monthly content calendar, a weekly shot list and help filming.',
  },
  {
    title: 'We make it and post it',
    body: 'You film from the list or send what you already recorded. We edit, write, schedule and post. Nothing goes out until you approve it.',
  },
  {
    title: 'A call every week',
    body: 'A 20 to 30 minute call to plan the week, go over the numbers and decide what to change. Between calls, replies come within 3 hours in the workday.',
  },
];

/**
 * Personal branding landing page. Target query: "affordable personal branding
 * for founders", plus personal branding agency for founders, founder personal
 * brand, LinkedIn personal branding and done-for-you personal branding. FAQ
 * questions are phrased the way buyers asked them in Search Console
 * (content/blog-data/gsc-buyer-queries-2026-11-25.csv).
 *
 * Proof is MagicBNB and Whites & Brights only. Steps are this page's own (no
 * reply-time promise), not `sharedSteps`.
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
    sub: 'We plan what you say, help you film it, edit your videos, write your posts and blogs, and post what you approve. For founders, business owners, business coaches and real estate agents who sell on trust.',
    subStrong: 'Start with 2 free edits.',
    stats: [
      { value: P, label: 'a month, month to month' },
      { value: '8 to 9', label: 'short videos a month' },
      { value: '8', label: 'photo or carousel posts a month' },
      { value: '2', label: 'SEO blogs a month' },
    ],
  },
  what: {
    question: 'What is affordable personal branding for founders?',
    text: [
      `Affordable personal branding for founders is a done-for-you service that keeps a founder visible every week without a big agency retainer. A team plans your content, helps you film, edits your videos, writes your posts in your voice and publishes what you approve. At EchoPulse Media it costs ${P} a month, month to month.`,
      'Each month that means 8 to 9 edited short videos, 8 photo or carousel posts, 2 SEO blogs, a call every week with Lakshya Soni, the founder, and your website and Google Business Profile kept current. It is built for founders, business owners, business coaches and real estate agents.',
    ],
  },
  why: {
    heading: 'Why founders pick EchoPulse over the other options',
    intro: 'There are four ways to build a founder personal brand: do it yourself with tools, hire freelancers, sign with a big agency, or hand it to a small team that does all of it. This is what the last option looks like here.',
    reasons: [
      {
        title: 'One team for the whole job',
        body: 'Videos, LinkedIn posts, blogs, posting and your website come from the same team and the same plan. You do not hire a video editor, a ghostwriter and a web developer and then explain your business three times.',
      },
      {
        title: 'Written in your voice, from you',
        body: 'Everything starts from you talking: a recorded onboarding session, a brand brief and what you film each week. We tighten what you think. We do not invent your opinions, and nothing goes out until you approve it.',
      },
      {
        title: 'Lakshya on the call every week',
        body: 'A 20 to 30 minute call every week with Lakshya Soni, the founder, to plan the week, look at the numbers and decide what to change. You talk to the person who answers for the work.',
      },
      {
        title: 'Found on Google and in AI answers, not only in the feed',
        body: 'People look you up before they buy. 2 SEO blogs a month, your website, your Google Business Profile and structured data mean Google, ChatGPT and Perplexity have something accurate to show and quote. It is the same work behind the MagicBNB result further down.',
      },
      {
        title: 'A price you can read before the call',
        body: `${P} a month, published, month to month. What is included is written down, and so is what is not: comments, DMs, PR and paid ads stay outside this plan.`,
      },
      {
        title: 'See the work before you pay monthly',
        body: `Send footage for 2 free edits, or run the ${PI} Pilot for 14 days of real work. You keep every file we make, whether or not you continue.`,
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
        more: ['$2,000 to $5,000 a month and up in our comparison below', 'Tool subscriptions plus your own hours'],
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
      `EchoPulse's Presence Engine is ${P} a month, month to month. The gap is mostly scope: higher prices buy strategy, PR, speaking or outbound. ${P} buys the weekly work that makes a founder visible and findable: videos, posts, blogs, posting and a website that is kept current.`,
    ],
  },
  getEyebrow: `What you get each month for ${P}`,
  getHeading: `What you get each month for ${P}`,
  gets: [
    { title: 'A plan and a call every week', body: 'A monthly content calendar, a weekly shot list so you know what to film, and a 20 to 30 minute call to go over the numbers and decide what to change.' },
    { title: '8 to 9 edited short videos', body: 'Hooks, captions, pacing and music, back within 48 hours of footage. Plus up to 5 extra clips a month cut from talks, podcasts or calls you already recorded, at no extra cost.' },
    { title: '8 photo or carousel posts', body: 'Written in your voice with captions ready, for LinkedIn and the other platforms your buyers use.' },
    { title: '2 SEO blogs', body: 'Sourced articles of about 1,500 words that answer what your buyers search, published under your name or your company\'s.' },
    { title: 'Posted for you', body: 'A posting plan that says what goes where and when. We schedule and post every piece you approve.' },
    { title: 'Your website and Google profile', body: 'A free website tune-up in month one, then ongoing upgrades, plus your Google Business Profile and structured data kept current.' },
  ],
  notIncluded: [
    'Replying to comments and DMs. Those conversations are yours.',
    'PR, press placements and speaking bookings.',
    `Ad creatives, and more than 2 blogs a month. Growth at ${G} a month has 12 blogs and ad creatives when you run ads.`,
  ],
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
  steps: [
    {
      title: 'A free 15-minute call',
      body: 'Lakshya Soni looks at your site, your LinkedIn and your recent posts. You get the first three things to fix, whether or not you hire us.',
    },
    {
      title: 'Try it first',
      body: `Get 2 free edits from footage you already have, or run the ${PI} Pilot: a recorded strategy session, a brand brief, 6 video edits, 2 posts, 1 blog and a 30-day plan in 14 days.`,
    },
    {
      title: 'Plan the month',
      body: 'We agree what you talk about, where it goes and how often. You get a monthly calendar and a weekly shot list, and we help you film.',
    },
    {
      title: 'We make it and post it',
      body: 'We edit, write, schedule and post. You approve every piece, and we meet every week to look at what worked and change what did not.',
    },
  ],
  proofHeading: 'Work you can check',
  proof: [
    {
      label: 'MagicBNB, SaaS',
      title: '5.8 to 4,803 Google impressions a day',
      body: 'We rebuilt the site, wrote the article library, ran the founder videos on Instagram and LinkedIn, and made the ads. Average daily Google impressions went from 5.8 in April 2026 to 4,803 from 1 to 16 November 2026 (Search Console). One client, not a typical result.',
      href: '/case-studies/magicbnb-seo-aeo',
      link: 'Read the MagicBNB case study',
    },
    {
      label: 'Whites & Brights, laundry chain',
      title: 'A business system, an app and the marketing',
      body: 'For a multi-outlet laundry chain in Patna, India, we built the operating system the outlets run on and the Android app customers order from, and we run its marketing. Disclosure: an EchoPulse partner is a director of the client company.',
      href: '/case-studies/whites-and-brights-operating-system',
      link: 'Read the Whites & Brights case study',
    },
  ],
  proofNote: 'We have no personal branding case study with a named founder yet, so we show the work behind these two instead. We do not promise followers, leads or revenue.',
  forYou: [
    'You are a founder, business owner, business coach or real estate agent, and people buy from you because they trust you.',
    'Buyers, hires or investors look you up before they say yes, and what they find is out of date.',
    'You can give one call a week and a little filming, and want everything else handled.',
  ],
  notForYou: [
    'You run an online store and need product ads more than a founder\'s voice.',
    'You want PR, press features or a speaking agent.',
    'You want someone to answer your comments and DMs, or to post without your approval.',
  ],
  faqHeading: 'Personal branding for founders: common questions',
  faqTitle: 'Personal branding for founders: common questions',
  faq: [
    {
      q: 'What is affordable personal branding for founders?',
      a: `A done-for-you service that keeps a founder visible every week without a big agency retainer. At EchoPulse Media that means a team plans your content, helps you film, edits 8 to 9 short videos, writes 8 posts and 2 SEO blogs, and posts what you approve, for ${P} a month, month to month.`,
    },
    {
      q: 'How much does personal branding cost for a founder?',
      a: `Published prices we found run from $650 a month for LinkedIn engagement to $2,000 to $5,000 a month for ongoing programmes and $21,000 for a strategy project (read 25 November 2026). EchoPulse is ${P} a month for videos, posts, blogs, posting and your website. Growth is ${G} a month for more of everything.`,
    },
    {
      q: 'Is personal branding worth it for a small business owner?',
      a: 'It is worth it if people buy from you because they trust you, as with founders, coaches, consultants and agents. Buyers often look you up first, and an active profile with recent videos and posts answers their questions before the call. It builds over months, so it suits owners who can keep going. It is a poor fit if you need sales this week.',
    },
    {
      q: 'What does a personal branding agency for founders actually deliver?',
      a: 'It plans, makes and publishes the content people find when they look you up. With EchoPulse that is a monthly calendar, a weekly shot list, 8 to 9 edited short videos, 8 photo or carousel posts, 2 SEO blogs, posting of every approved piece, a call every week, and your website and Google Business Profile kept current.',
    },
    {
      q: 'Who is this for?',
      a: 'Founders, business owners, business coaches and real estate agents: people whose name sells the business. It is not built for online stores that mainly need product ads.',
    },
    {
      q: 'Do you do LinkedIn personal branding?',
      a: 'Yes. Posts and carousels are written in your voice for LinkedIn, and short videos are cut for LinkedIn as well as Instagram, TikTok and YouTube Shorts. We agree which platforms on the first call. If you only want LinkedIn posts written, see the LinkedIn ghostwriting service.',
    },
    {
      q: 'Do I have to be on camera?',
      a: 'Video works best with your face in it, and the weekly shot list and filming help make that easy. If you are not ready, extra clips can come from talks, podcasts or calls you already recorded, and the 8 photo or carousel posts need no filming.',
    },
    {
      q: 'Should I hire a freelancer, a big agency or do it myself?',
      a: 'DIY tools are cheapest in money but cost the most hours. A freelancer usually covers one skill, so you manage several people. A big agency suits PR, speaking or a large budget. A small done-for-you team like EchoPulse suits a founder who wants video, posts, blogs and a website handled for one monthly price.',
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
      a: 'No long contract. Plans are month to month. You own and keep every file we make, whether or not you continue.',
    },
    {
      q: 'How do I start?',
      a: `Book a free 15-minute call with Lakshya, get 2 free edits from footage you already have, or run the ${PI} Pilot for 14 days and keep everything made.`,
    },
  ],
  links: {
    heading: 'Read before you hire anyone',
    items: [
      { href: '/pricing', label: 'Every plan and price', body: `Free sample, the ${PI} Pilot, Presence Engine at ${P} a month and Growth at ${G} a month, side by side.` },
      { href: '/services/personal-branding', label: 'How the personal branding service works', body: 'The full service page: the process, the deliverables and the questions founders ask.' },
      { href: '/founders/personal-branding', label: 'Personal branding for founders', body: 'What we make for founders, from LinkedIn posts to short videos, and what each plan includes.' },
      { href: '/pilot', label: `The ${PI} Pilot`, body: '14 days of real work on your brand before any monthly plan.' },
      { href: '/blog/how-much-does-a-personal-branding-agency-cost', label: 'What a personal branding agency costs', body: 'A guide to what personal branding agencies charge.' },
      { href: '/blog/how-to-choose-a-personal-branding-agency', label: 'How to choose a personal branding agency', body: 'What to look for before you sign with one.' },
      { href: '/blog/personal-branding-agency-vs-ghostwriter', label: 'Personal branding agency or ghostwriter', body: 'Which one to hire, and when.' },
      { href: '/blog/best-personal-branding-agencies', label: 'The best personal branding agencies, compared', body: 'A side-by-side look at the agencies founders shortlist.' },
    ],
  },
};

export const SOCIAL_MEDIA: LandingPage = {
  slug: 'done-for-you-social-media-management',
  track: 'smm',
  metaTitle: `Done-for-You Social Media Management | ${P} a Month`,
  metaDescription: `Done-for-you social media management: 8 to 9 edited short videos and 8 posts a month, filmed with you and posted for you, plus a weekly call. ${P} a month.`,
  serviceType: 'Done-for-you social media management',
  audience: 'Founders, business owners, coaches and real estate agents',
  hero: {
    eyebrow: 'Done-for-you social media management',
    line1: 'Done-for-you social media',
    line2Plain: 'management, ',
    line2Accent: `${P} a month.`,
    sub: 'For founders, business owners, coaches and real estate agents. We plan your month, help you film, edit your videos, write your posts and post everything you approve. One team, one call a week, and your website kept current too.',
    subStrong: 'Start with 2 free edits.',
    stats: [
      { value: '8 to 9', label: 'edited short videos a month' },
      { value: '8', label: 'photo or carousel posts a month' },
      { value: 'Weekly', label: 'call with the founder' },
      { value: '2 free', label: 'edits before you pay' },
    ],
  },
  what: {
    question: 'What is done-for-you social media management?',
    text: [
      'Done-for-you social media management means a team plans, makes and posts your content for you, so your accounts stay active without you running them. You approve the work. They do the rest.',
      `At EchoPulse Media that is video-led: every month you get 8 to 9 edited short videos, 8 photo or carousel posts and 2 SEO blogs, a weekly shot list with help filming, and every approved piece scheduled and posted. It costs ${P} a month, month to month, and includes your website and Google Business Profile.`,
    ],
  },
  why: {
    heading: 'Why owners choose EchoPulse',
    intro: 'Cheaper services exist, and so do bigger agencies. This is what you get here that most published social media packages do not include.',
    reasons: [
      {
        title: 'Video every month, not just graphics',
        body: 'You get 8 to 9 edited short videos a month, plus up to 5 extra clips from footage you already have. Most packages in our price comparison below are built on static posts, with video as an add-on or a handful of reels.',
      },
      {
        title: 'We help you film',
        body: 'Every week you get a shot list that says what to record, and we help you film it. You are never left wondering what to post or staring at a blank camera.',
      },
      {
        title: 'The founder on your weekly call',
        body: 'A 20 to 30 minute call every week with Lakshya Soni, the founder: plan the week, look at the numbers, decide what to change. You talk to the person answerable for the result, not a ticket queue.',
      },
      {
        title: 'Your website and Google profile included',
        body: 'Social sends people to your site, so we keep it working. A free tune-up in month one, ongoing upgrades, and your Google Business Profile, so you show up on Google and ChatGPT as well as in the feed.',
      },
      {
        title: 'Try it before you commit',
        body: `Start with 2 free edits from footage you already have, or the ${PI} Pilot for 14 days. After that it is month to month, and you keep everything we make.`,
      },
      {
        title: 'Clear prices and a clear scope',
        body: 'Every price is published. What is included is in writing, and what is not is said up front: comments and DMs stay with you, and we do not run paid ads on this plan.',
      },
    ],
    tableHeading: 'EchoPulse compared with a typical social media package',
    table: [
      { feature: 'Content each month', us: '8 to 9 edited short videos, 8 photo or carousel posts and 2 SEO blogs', them: 'Mostly static posts; video often an add-on' },
      { feature: 'Filming', us: 'Weekly shot list and help filming', them: 'Varies; often you supply the content' },
      { feature: 'Who you talk to', us: 'Lakshya, the founder, on a call every week', them: 'Varies; often an account manager' },
      { feature: 'Website and Google profile', us: 'Included: tune-up, upgrades, Google Business Profile', them: 'Usually a separate service' },
      { feature: 'Posting', us: 'Every approved piece scheduled and posted', them: 'Usually included' },
      { feature: 'Commitment', us: 'Month to month, after 2 free edits or a 14-day Pilot', them: 'Varies; some ask for a 3-month term' },
      { feature: 'Price', us: `${P} a month, published`, them: '$99 to $3,150+ a month in our comparison below' },
    ],
    tableNote: 'The "typical package" column summarises the published packages in the price comparison below. Check any provider\'s own page before you decide.',
  },
  answer: {
    question: 'How much does done-for-you social media management cost?',
    text: [
      `Of the services we found that publish a monthly price, done-for-you social media management ran from $99 a month for 10 posts on one channel ($99 Social) to $3,150 a month and up (WebFX). The cheapest package we found that bundles edited reels with posting was $499 (255 Advertising). Prices read on 25 November 2026.`,
      `EchoPulse is ${P} a month, month to month, for 8 to 9 edited short videos, 8 photo or carousel posts and 2 SEO blogs, scheduled and posted for you, plus your website kept current. Replying to comments and DMs is not included.`,
    ],
  },
  getEyebrow: 'What you get every month',
  getHeading: 'From an idea to a posted video, without you in the middle.',
  gets: [
    { title: 'A plan, a shot list and a weekly call', body: 'A monthly content calendar, a weekly shot list so you know what to film, and a 20 to 30 minute call every week to go over the numbers and decide what to change.' },
    { title: '8 to 9 edited short videos', body: 'Hooks, captions, pacing and music, back within 48 hours of footage. Plus up to 5 extra clips a month from footage you already have, at no extra cost.' },
    { title: '8 photo or carousel posts', body: 'Written and designed with captions ready, so your feed is not only video.' },
    { title: 'Scheduled and posted', body: 'A posting plan that says what goes where and when. We post every piece you approve. Nothing goes out without your yes.' },
    { title: '2 SEO blogs a month', body: 'Sourced articles of about 1,500 words that answer what your buyers search, so Google and ChatGPT have something to find and quote.' },
    { title: 'Website and Google profile', body: 'A free tune-up in month one, ongoing upgrades, and your Google Business Profile and structured data kept current.' },
  ],
  notIncluded: [
    'Replying to comments and DMs (community management). Those stay with you.',
    'Running or managing paid ads.',
    `Ad creatives, and more than 2 SEO blogs a month. Growth at ${G} a month has 12 blogs and ad creatives.`,
  ],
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
      { ...echoRow, bestFor: 'Owners who want video-led social run every week', what: '8 to 9 short videos and 8 photo or carousel posts, scheduled and posted, website kept current. Comments and DMs stay with you' },
    ],
    note: 'EchoPulse is on this list and competes with the others. Every other row links to the page the figure came from.',
  },
  steps: sharedSteps,
  proofHeading: 'What is public, so you can check us',
  proof: [
    {
      label: 'Whites & Brights, laundry chain',
      title: 'Reels and posts for a laundry chain',
      body: 'EchoPulse runs the Instagram and Facebook content for a multi-outlet laundry chain in Patna: AI-generated video reels, animated explainers and campaign posts, each one ending on WhatsApp and the website. Disclosure: an EchoPulse partner is a director of the client company.',
      href: '/case-studies/whites-and-brights-operating-system',
      link: 'See the work and the disclosure',
    },
    {
      label: 'Founder story',
      title: 'Edited for 200+ Canadian real estate agents',
      body: 'Before EchoPulse, Lakshya was an editor at a Canadian real estate media company, cutting listing tours and agent personal brand videos for more than 200 agents. A background, not a client result.',
      href: '/case-studies/founder-200-real-estate-agents',
      link: 'Read the founder story',
    },
  ],
  proofNote: 'No public reviews yet. We would rather say that than invent them.',
  forYou: [
    'You run a business and know you should post every week, but it keeps slipping.',
    'You can spare a few minutes of filming and one short call a week.',
    'You want one team for the videos, the posts and the website, not three freelancers.',
  ],
  notForYou: [
    'You need someone to reply to every comment and DM.',
    'You want paid ads run and optimised. That is a different job.',
    'You want 30 posts a day across ten accounts.',
  ],
  faqHeading: 'Questions owners ask before handing over their social media',
  faq: [
    {
      q: 'What is done-for-you social media management?',
      a: 'A team plans, makes and posts your content for you, so your accounts stay active without you running them. At EchoPulse that means a monthly plan, a weekly shot list with help filming, 8 to 9 edited short videos, 8 photo or carousel posts and 2 SEO blogs a month, all scheduled and posted once you approve them.',
    },
    {
      q: 'How much does done-for-you social media management cost?',
      a: `Published prices we found run from $99 a month for static posts on one channel to $3,150 a month and up for large agencies. EchoPulse is ${P} a month, month to month, for video and posts made and posted for you, plus your website kept current.`,
    },
    {
      q: 'Why choose EchoPulse over a cheaper service?',
      a: 'Cheaper packages are usually static posts on one channel. With EchoPulse you get edited short videos every month, help filming, a weekly call with the founder, and your website and Google Business Profile looked after, for one monthly price with no lock-in.',
    },
    {
      q: 'Which platforms do you post to?',
      a: 'The ones your buyers use, usually Instagram, Facebook, LinkedIn, TikTok and YouTube Shorts. We agree the list and what goes where on the first call, and each video is exported for the platform it is posted to.',
    },
    {
      q: 'Do you actually post for us?',
      a: 'Yes. We schedule and post every piece you approve, on the posting plan we agree. Nothing goes out without your approval.',
    },
    {
      q: 'Do you reply to comments and DMs?',
      a: 'No. Community management is not included. Replies to your buyers should come from you, and we would rather say so up front.',
    },
    {
      q: 'Do we need to film?',
      a: 'A little, most weeks. The weekly shot list tells you what to record, we help you film it, and phone footage is fine. Extra clips can also be cut from footage you already have.',
    },
    {
      q: 'How fast are videos edited?',
      a: 'Short-form edits come back within 48 hours of us receiving the footage, and each one is redone until you would post it under your own name.',
    },
    {
      q: 'Who owns the content?',
      a: 'You do. You keep every file we make, whether or not you continue.',
    },
    {
      q: 'Is there a contract?',
      a: 'No contract. It is month to month, with 14 days notice to cancel.',
    },
    {
      q: 'What if we need more?',
      a: `Growth at ${G} a month takes blogs to 12 a month and adds 20 social posts, more video including long-form edits, a weekly audit, a rebuilt website, and ad creatives when you run ads. It keeps the call every week.`,
    },
    {
      q: 'How do we start?',
      a: `Get 2 free edits from footage you already have, book a free 15-minute call, or run the ${PI} Pilot for 14 days and keep everything made.`,
    },
  ],
};
