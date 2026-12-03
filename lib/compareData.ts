import { PRESENCE, GROWTH, PILOT } from '@/lib/pricing';

/**
 * Data for the two comparison pages under /compare (app/compare/*), rendered
 * by components/compare/ComparePage.tsx.
 *
 * Rules for every row:
 *   - Read on the provider's OWN website on the date in READ_DATE. Never a
 *     listicle, a directory or another vendor's blog.
 *   - `price` is the figure as the page states it, or "Not published". Where
 *     the page uses a dash between two numbers it is written with "to", because
 *     this site prints no dashes; the numbers themselves are unchanged.
 *   - `url` is the exact page that was read. Raw copies of every page are kept
 *     outside the repo (see the SEO report for this release).
 *   - EchoPulse is one labelled row, never ranked first, with prices from
 *     lib/pricing.ts only.
 *
 * Re-read every row before changing READ_DATE. Prices on these pages move:
 * between September and December 2026 Superside replaced a $15,000 a month
 * annual minimum with a $499 a month app plan, and Profound retired its $399
 * and $499 plans.
 */

export const READ_DATE = '3 December 2026';
export const READ_DATE_SHORT = '3 Dec 2026';
export const READ_DATE_ISO = '2026-12-03';

export type ProviderType = {
  key: string;
  label: string;
  /** Who this kind of provider suits, one or two sentences. */
  forWho: string;
  /** Where it falls short, one sentence. */
  watch: string;
};

export type Provider = {
  name: string;
  /** The page that was read. */
  url: string;
  type: string;
  forWho: string;
  price: string;
  /** Whether a number is printed on the page as served. */
  published: boolean;
  included: string;
  term: string;
  isEchoPulse?: boolean;
};

export type FaqItem = { q: string; a: string };

export type ComparePageData = {
  slug: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  quickAnswer: string;
  breadcrumbService: { href: string; label: string };
  method: string[];
  types: ProviderType[];
  providers: Provider[];
  checklist: { title: string; text: string }[];
  echoPulse: { heading: string; paragraphs: string[]; facts: { label: string; value: string }[] };
  related: { href: string; label: string; note: string }[];
  faq: FaqItem[];
  ctaHeading: string;
  ctaText: string;
  trackPrefix: string;
};

const GROWTH_AD_LINE = GROWTH.scope.find((s) => s.startsWith('6 ad creatives')) ?? '6 ad creatives a month (4 static, 2 video)';
const PRESENCE_SEARCH_LINE =
  PRESENCE.scope.find((s) => s.startsWith('Pages, Google Business Profile')) ??
  'Pages, Google Business Profile and structured data so you show up on Google and ChatGPT';
const GROWTH_BLOG_LINE = GROWTH.scope.find((s) => s.startsWith('4 long-form SEO blogs')) ?? '4 long-form SEO blogs a month (1,500 to 2,500 words, sourced)';

/* ────────────────────────────────────────────────────────────────────────── */
/* 1. Ad creative agencies                                                   */
/* ────────────────────────────────────────────────────────────────────────── */

const AD_PROVIDERS: Provider[] = [
  {
    name: 'Superside',
    url: 'https://www.superside.com/pricing',
    type: 'Design subscription',
    forWho: 'Teams that run their own strategy and order design and ad work as tasks (Pro), or with steady monthly output (Teams).',
    price: 'Pro from $499/mo. Teams from $6K/mo.',
    published: true,
    included: 'Pro: the Superside App (ad account analytics, competitor tracking, a monthly concept report). Creative is paid on top, as tasks with a fixed price, from creative credits in $250 add-ons. Teams: a dedicated creative lead and a creative budget from $4.5K a month.',
    term: 'Month to month. Pro starts with a 14-day trial that needs a card.',
  },
  {
    name: 'Design Pickle',
    url: 'https://designpickle.com/pricing',
    type: 'Design subscription',
    forWho: 'Steady, weekly design demand, sized by design time a day.',
    price: 'From $2,200/month.',
    published: true,
    included: 'Design time every business day from the same creatives, art director oversight, social and ads, decks, video and motion, up to 3 brands.',
    term: 'Monthly, quarterly or annual. Crews above 6 hours a day need a quarterly or annual term. Enterprise is an annual agreement.',
  },
  {
    name: 'Designjoy',
    url: 'https://www.designjoy.co/',
    type: 'Design subscription',
    forWho: 'Static design one request at a time, done by the founder himself (the site says Designjoy is run entirely by Brett).',
    price: '$4,995/month.',
    published: true,
    included: 'One request at a time, 48-hour average delivery, unlimited brands, Webflow development, up to 2 users. Its FAQ says it does not cover video or animated graphics.',
    term: 'Pause or cancel anytime.',
  },
  {
    name: 'Kimp',
    url: 'https://www.kimp.io/pricing/',
    type: 'Design subscription',
    forWho: 'Teams that want graphics, video or both on a flat monthly fee from a dedicated team.',
    price: 'Not published in the page text. The page says it charges flat rates, but the figures load in the browser.',
    published: false,
    included: 'Graphics, Video, or Graphics + Video plans. Each subscription gets 2 to 2.5 hours of a design team per business day and 2 tasks in progress (Graphics + Video: 2 of each).',
    term: 'Monthly, no contract.',
  },
  {
    name: 'ManyPixels',
    url: 'https://www.manypixels.co/pricing',
    type: 'Design subscription',
    forWho: 'Teams that want daily design support, or a part-time designer of their own in their time zone.',
    price: '$699/mo (Advanced), $1,199/mo (Business), $1,399/mo (Assigned designer), $2,599/mo (Design team), billed monthly.',
    published: true,
    included: 'Up to 2 hours a day (Advanced) or 4 hours a day (Business) of design time, or 1 or 2 part-time designers. Digital ads, motion graphics and video editing are on the service list.',
    term: 'No contracts, cancel anytime. Quarterly and yearly billing cost less a month.',
  },
  {
    name: 'Penji',
    url: 'https://penji.co/pricing/',
    type: 'Design subscription',
    forWho: 'Marketing teams and agencies that need fast design production without hiring.',
    price: '$995/mo (Essentials), $1,995/mo (Agency Partner), $4,500/mo (Dedicated Team).',
    published: true,
    included: 'Essentials: ad creatives and social, 2 active projects. Agency Partner adds short-form videos and reels and motion graphics. Dedicated Team adds AI video production and front-end development.',
    term: 'Cancel anytime, no contracts. 30-day money-back guarantee.',
  },
  {
    name: 'Billo',
    url: 'https://billo.app/pricing/',
    type: 'UGC marketplace',
    forWho: 'Brands that want creator-made UGC video ads and can brief creators themselves, or pay for a managed team.',
    price: 'Packs of $1,000, $2,500 or $5,000. Videos start at $99. Managed service from $2000/mo + video costs.',
    published: true,
    included: 'A balance to order videos from vetted creators, up to 10, 28 or 57 videos by pack. The managed service sources creators, writes briefs and edits the videos.',
    term: 'No contracts or automatic charges. A pack balance lasts 12 months.',
  },
  {
    name: 'Insense',
    url: 'https://insense.pro/pricing',
    type: 'UGC marketplace',
    forWho: 'Brands running UGC and influencer campaigns, including Meta partnership ads.',
    price: 'Brand from $500/mo, billed quarterly ($1,500). Creator payments are not included.',
    published: true,
    included: 'Platform access: unlimited campaigns and creators to hire, dedicated support. Creators are paid separately, with a 10% marketplace fee on the Brand plan. Its FAQ puts UGC from $100 per video.',
    term: 'Quarterly (renews every 3 months) or annual. A one-month trial at $650 upgrades to the Brand plan unless cancelled.',
  },
  {
    name: 'Creative Milkshake',
    url: 'https://www.creativemilkshake.com/pricing',
    type: 'Performance creative agency',
    forWho: 'Brands with a media buying team that need direct-response video ads for paid social at volume.',
    price: 'Starting at $7,000. Typical subscriptions $7,000 to $50,000 USD/month.',
    published: true,
    included: 'New concepts and data-driven iterations, real or AI actors, creative strategy, casting, scriptwriting, localization into several languages. Delivery in 3 to 7 weeks by scope.',
    term: 'Not stated on the page.',
  },
  {
    name: 'The Social Outline',
    url: 'https://thesocialoutline.com/pricing',
    type: 'Performance creative agency',
    forWho: 'Apps on Meta spending at least £3,000 a month on ads.',
    price: 'Not published. Custom, quoted after an audit, by ad spend band (up to £20k, up to £75k, £75k+).',
    published: false,
    included: 'Creative strategy, performance creative production, Meta campaign management and monthly reporting.',
    term: 'An initial three-month commitment, then rolling monthly.',
  },
  {
    name: 'Webtonic',
    url: 'https://www.webtonic.io/pricing',
    type: 'Performance creative agency',
    forWho: 'Businesses with at least $500k in annual revenue or $15K a month in ad spend that want a full acquisition system.',
    price: 'Not published. The page says monthly pricing scales with ad spend and is explained on a call.',
    published: false,
    included: 'Creative, ads and the wider acquisition system, built after a setup engagement.',
    term: 'A 3-month setup engagement, then month to month.',
  },
  {
    name: 'Pencil',
    url: 'https://www.trypencil.com/pricing',
    type: 'AI ad tool',
    forWho: 'Solo founders and in-house teams who will generate and test ads themselves with AI.',
    price: '$14 per month (Core) and $55 per month (Growth), billed monthly. Pro is custom.',
    published: true,
    included: '50 (Core) or 250 (Growth) AI generations a month across text, images and video, AI scores, and launching ads on Meta, TikTok, YouTube, Google and LinkedIn.',
    term: 'Cancel anytime. Annual billing costs less a month.',
  },
  {
    name: 'EchoPulse Media',
    url: '/pricing',
    type: 'Content studio retainer',
    forWho: 'Founders and service businesses that want ad creative made by the same small team that makes their content and site, with the founder on the account.',
    price: `${GROWTH.priceLabel}/month (Growth). Ad creatives are not in the ${PRESENCE.priceLabel} Presence Engine or the ${PILOT.priceLabel} Pilot.`,
    published: true,
    included: `${GROWTH_AD_LINE}, alongside 20 social posts, 4 long-form blogs, video edits and the website on the same plan.`,
    term: 'Month to month.',
    isEchoPulse: true,
  },
];

const AD_TYPES: ProviderType[] = [
  {
    key: 'Design subscription',
    label: 'Design subscriptions',
    forWho: 'Teams that already know what ads to run and need a reliable pair of hands to make them: resizes, statics, simple motion, sometimes video. You write the brief; they produce it.',
    watch: 'Nobody owns whether the ad works. Check whether video is included at all, and how many hours a day your fee buys.',
  },
  {
    key: 'UGC marketplace',
    label: 'UGC marketplaces',
    forWho: 'Brands whose ads run on creator-style video and who can write a brief, pick creators and edit or approve the result.',
    watch: 'The platform fee is rarely the whole cost. Creator payments, edits and extra hooks are billed per video on top.',
  },
  {
    key: 'Performance creative agency',
    label: 'Performance creative agencies',
    forWho: 'Brands with a real ad budget (most of these state a minimum spend or revenue) that want concepts, scripts and testing run for them.',
    watch: 'Highest fees and often a three-month start. Below a few thousand a month in ad spend, a test cannot tell a winner from noise.',
  },
  {
    key: 'AI ad tool',
    label: 'AI ad tools',
    forWho: 'Founders who will do the thinking and the testing themselves and want cheap volume of variations.',
    watch: 'A tool makes variations of what you feed it. It does not decide the angle, and the output still needs a human edit.',
  },
  {
    key: 'Content studio retainer',
    label: 'Content studio retainers',
    forWho: 'Businesses where ads are one part of a wider presence: the same team makes the organic content, the site and the ads, so the message matches everywhere.',
    watch: 'Lower ad volume than a specialist. Built for a steady monthly rhythm, not for 50 new concepts a week.',
  },
];

const AD_FAQ: FaqItem[] = [
  {
    q: 'How much does an ad creative agency cost in 2026?',
    a: `On the providers' own pricing pages, read on ${READ_DATE}: design subscriptions run from $699 a month (ManyPixels) to $6K a month (Superside Teams), Superside's Pro app plan is $499 a month with creative bought on top, and performance creative agencies start at $7,000 a month (Creative Milkshake). UGC platforms charge a platform fee plus creator payments, and AI tools start at $14 a month. Three of the 12 we read publish no figure.`,
  },
  {
    q: 'What is the best ad creative agency?',
    a: 'There is no single best one, because the providers solve different problems. A design subscription suits a team that writes its own briefs. A UGC marketplace suits creator-style video. A performance creative agency suits a brand with a large ad budget and a media buyer. Match the type to your monthly ad spend and to who will decide what the ads say.',
  },
  {
    q: 'Do design subscriptions include video ads?',
    a: "Some do and some do not. Designjoy's FAQ says it does not cover video or animated graphics. Kimp sells video as a separate plan or a combined one. Penji adds short-form video from its $1,995 a month plan. Design Pickle and ManyPixels list video and motion among their services. Check the plan, not the home page.",
  },
  {
    q: 'Is UGC cheaper than an ad creative agency?',
    a: 'Per video, often yes: Billo states videos start at $99 and Insense puts UGC from $100 per video. The total is higher than it looks because the platform fee, extra hooks, captions and edits are added, and someone on your side still writes the brief and picks the winners.',
  },
  {
    q: 'How many ad creatives do I need a month?',
    a: 'Enough to replace the ads that tire, and no more than your budget can test. Meta needs spend behind each ad to read a result, so a small account testing 40 new ads a month learns nothing from most of them. Our guide on ad creative fatigue covers how to tell when an ad has tired.',
  },
  {
    q: 'Why do so many ad creative agencies hide their prices?',
    a: 'Because the fee depends on volume, formats and ad spend, and a quote lets the agency price each client separately. It also means you cannot compare before a sales call. Of the 12 providers on this page, 3 publish no figure in the page text.',
  },
  {
    q: 'Do I need a performance creative agency if I spend under $5,000 a month on ads?',
    a: "Usually not. The Social Outline states a £3,000 minimum monthly ad spend and Webtonic asks for at least $15K a month, because below that level a creative test does not get enough delivery to give a reliable read. At lower spend, a few strong ads made from a clear brief do more than high volume.",
  },
  {
    q: 'What does EchoPulse include for ad creatives?',
    a: `${GROWTH_AD_LINE}, on the ${GROWTH.priceLabel} a month Growth plan, month to month. They are made by the same team that makes your social content, blogs and website, and Lakshya Soni, the founder, is on the account. EchoPulse publishes no ad-account results, so ask for samples on the call rather than a performance claim.`,
  },
  {
    q: 'How did you compare these ad creative providers?',
    a: `We read each provider's own pricing or service page on ${READ_DATE} and copied the price as written, or wrote Not published. No listicle, directory or competitor blog was used for any number. Where a page shows prices only after the browser runs its scripts, we count it as not published in the page text.`,
  },
];

export const AD_CREATIVE_COMPARE: ComparePageData = {
  slug: 'ad-creative-agencies',
  path: '/compare/ad-creative-agencies',
  metaTitle: 'Ad Creative Agencies 2026: Pricing and Terms, 12 Compared',
  metaDescription:
    '12 ad creative agencies, subscriptions and UGC platforms read on their own sites on 3 Dec 2026: prices from $499 to $7,000+ a month, terms and inclusions.',
  h1: 'Ad creative agencies compared: prices, terms and what you get',
  eyebrow: `Comparison, read ${READ_DATE}`,
  quickAnswer: `Across 12 ad creative providers we read on their own websites on ${READ_DATE}, design subscriptions publish $699 to $6K a month (ManyPixels to Superside Teams), performance creative agencies start at $7,000 a month (Creative Milkshake), UGC platforms start at $500 a month before creator fees and AI tools at $14, and 3 of the 12 publish no figure. Superside's $499 a month Pro plan covers its app only, with creative bought on top, so compare what each fee includes, not the headline number.`,
  breadcrumbService: { href: '/services/ad-creatives', label: 'Ad Creatives' },
  method: [
    `We read each provider's own pricing or service page on ${READ_DATE}. No listicle, directory or other vendor's blog was used for any figure.`,
    'Prices are copied as the page states them. Where a page prints no number in its text, the row says Not published, even if a sales call would give one.',
    'We chose providers that sell ad creative to small and mid-size brands in four forms: design subscriptions, UGC marketplaces, performance creative agencies and AI tools. The list is not ranked.',
    'EchoPulse is included as one labelled row with prices from our own pricing page. We make money if you hire us, so weigh our row with that in mind.',
  ],
  types: AD_TYPES,
  providers: AD_PROVIDERS,
  checklist: [
    { title: 'Do you need video?', text: 'If your account runs on video, strike every provider whose plan excludes it before looking at price.' },
    { title: 'Who writes the brief?', text: 'A subscription makes what you ask for. If nobody on your side decides the angle and the hook, pay for a provider that does.' },
    { title: 'What does the fee actually buy?', text: 'Hours a day, active requests, credits or a fixed number of ads. Convert each to ads per month before comparing.' },
    { title: 'Can your ad spend read the test?', text: 'More creatives only help if each one gets enough spend to show a result. Match volume to budget.' },
    { title: 'What is the minimum term?', text: 'Month to month, a 3-month start, quarterly billing or annual. Write it down before the first payment.' },
    { title: 'Who owns the files?', text: 'Ask for source files and usage rights in writing, especially for creator and actor content.' },
    { title: 'Is the price on the page?', text: 'A published price is the same for everyone. A quote is not. Neither is wrong, but you should know which you are getting.' },
  ],
  echoPulse: {
    heading: 'Where EchoPulse fits, honestly',
    paragraphs: [
      `EchoPulse Media is a small content studio, not an ad creative factory. Ad creatives are part of the ${GROWTH.priceLabel} a month Growth plan: ${GROWTH_AD_LINE.charAt(0).toLowerCase()}${GROWTH_AD_LINE.slice(1)}, made by the same team that makes your social content, blogs and website, so the ads say what the rest of your presence says.`,
      'You work 1:1 with Lakshya Soni, the founder, not an account manager. The aim is long-term growth: building the presence and credibility that make an ad believable when someone clicks it and checks who you are. If you want the lowest price per ad, or 50 new concepts a week, a design subscription or a performance creative agency on this page will suit you better, and we will say so on the call.',
      'We do not publish ad-account results such as ROAS or CPA for clients, so we make no performance claim here. Ask to see samples on the call.',
    ],
    facts: [
      { label: 'Plan with ad creatives', value: `Growth, ${GROWTH.priceLabel}/month, month to month` },
      { label: 'Ad creatives', value: GROWTH_AD_LINE },
      { label: 'Who you work with', value: 'Lakshya Soni, the founder, 1:1' },
      { label: 'Published ad results', value: 'None. Ask for samples on the call.' },
    ],
  },
  related: [
    { href: '/blog/ad-creative-subscription-published-prices', label: 'Ad creative subscriptions: who publishes a price', note: 'The September 2026 read of four subscription services.' },
    { href: '/blog/meta-andromeda-explained-2026', label: 'Meta Andromeda explained', note: 'Why Meta now rewards different creatives, not more of the same.' },
    { href: '/blog/ad-creative-fatigue-meta-ads-2026', label: 'Ad creative fatigue on Meta', note: 'How to tell when an ad has tired and what to replace it with.' },
    { href: '/services/ad-creatives', label: 'How the EchoPulse Ad Creatives service works', note: 'Formats, delivery and what Growth includes.' },
  ],
  faq: AD_FAQ,
  ctaHeading: 'Not sure which type you need?',
  ctaText: 'Book a free 15-minute call. Tell Lakshya your ad spend and what you run today, and he will tell you which kind of provider on this page fits, even when it is not EchoPulse.',
  trackPrefix: 'compare_ads',
};

/* ────────────────────────────────────────────────────────────────────────── */
/* 2. AI search (AEO and GEO) services                                       */
/* ────────────────────────────────────────────────────────────────────────── */

const AI_PROVIDERS: Provider[] = [
  {
    name: 'WebFX',
    url: 'https://www.webfx.com/seo/services/ai-search-optimization/',
    type: 'SEO agency with a GEO plan',
    forWho: 'Businesses that want a priced GEO plan with tracking software included.',
    price: 'GEO Solutions starting at $3,000/month.',
    published: true,
    included: 'AI query research and a targeting strategy, content assets for authority, and its own AI visibility tracking software across 10 answer engines.',
    term: 'Not stated on the page.',
  },
  {
    name: 'SEO.com',
    url: 'https://www.seo.com/services/geo/',
    type: 'SEO agency with a GEO plan',
    forWho: 'Businesses that want GEO built on a solid traditional SEO base.',
    price: 'Starting at $3,000/month.',
    published: true,
    included: 'Prompt targeting, answer-first content and brand mentions, in a plan customised to the business.',
    term: 'Not stated on the page.',
  },
  {
    name: 'The Marketing Agency',
    url: 'https://themarketingagency.ca/pricing-packages/',
    type: 'SEO agency with a GEO plan',
    forWho: 'Canadian and North American businesses that want a monthly GEO retainer.',
    price: 'Most clients invest between $2,000 and $15,000 a month.',
    published: true,
    included: 'GEO scoped by how many AI platforms and markets you target, how crowded the category is, and how much content needs rebuilding.',
    term: 'Monthly. No minimum stated.',
  },
  {
    name: 'iPullRank',
    url: 'https://ipullrank.com/services/ai-search',
    type: 'AI search specialist',
    forWho: 'Startups to Fortune 500 brands, in three stages: Emerging, Growth and Elite.',
    price: 'Investment range $30K to $150K (Emerging), $150K to $500K (Growth), $500K+ (Elite). The page does not say per month or per year.',
    published: true,
    included: 'From an AI search visibility baseline and topic strategy (Emerging) to measurement frameworks, technical roadmaps and execution support (Growth).',
    term: 'Not stated on the page.',
  },
  {
    name: 'NoGood',
    url: 'https://nogood.io/answer-engine-optimization-aeo/',
    type: 'AI search specialist',
    forWho: 'Brands that want AEO run by a dedicated team, including PR and social citation building.',
    price: 'Not published. Engagements start with an AI visibility audit that sets the budget.',
    published: false,
    included: 'Audit, strategy and technical foundations, content, PR and social citation building, and ongoing measurement.',
    term: 'Not stated on the page.',
  },
  {
    name: 'Siege Media',
    url: 'https://www.siegemedia.com/services/geo',
    type: 'AI search specialist',
    forWho: 'SaaS, fintech, ecommerce, cybersecurity, education and travel brands already investing in SEO or content.',
    price: 'Not published.',
    published: false,
    included: 'GEO across editorial, Reddit and owned content, with AI referral traffic and branded search reported alongside organic results.',
    term: 'Asks clients to commit to a 6+ month horizon.',
  },
  {
    name: 'Searchbloom',
    url: 'https://www.searchbloom.com/answer-engine-optimization/',
    type: 'SEO agency with a GEO plan',
    forWho: 'Ecommerce, enterprise and lead generation businesses.',
    price: 'Not published. Every engagement is custom-scoped.',
    published: false,
    included: 'An AI visibility baseline, entity and Knowledge Graph work, AI crawler access, structured data, answer-first content, earned citations and digital PR, and citation monitoring.',
    term: 'Not stated on the page.',
  },
  {
    name: 'Victorious',
    url: 'https://victorious.com/services/answer-engine-optimization/',
    type: 'SEO agency with a GEO plan',
    forWho: 'Mid-size and larger companies with an SEO budget.',
    price: 'Not published. Its enquiry form starts at a monthly SEO budget of $5,000 to $10,000.',
    published: false,
    included: 'Audit and strategy, AI-friendly content formatting, technical work, and a core team: SEO strategist, content lead, technical specialist and account manager.',
    term: 'Not stated on the page.',
  },
  {
    name: 'Exposure Ninja',
    url: 'https://exposureninja.com/services/ai-search-optimisation/',
    type: 'SEO agency with a GEO plan',
    forWho: 'Mid-market and enterprise businesses, often alongside SEO, PPC or content work.',
    price: 'Not published. Scoped in a consultation, then a proposal.',
    published: false,
    included: 'Technical work for AI readability, content creation and refreshes, and digital PR for mentions on sites AI tools cite. Audits are sold only as part of a wider campaign.',
    term: 'Rolling short-term contracts.',
  },
  {
    name: 'Peec AI',
    url: 'https://peec.ai/pricing',
    type: 'AI visibility tool',
    forWho: 'SEO and content teams that do the work themselves and need to measure it.',
    price: '$95/mo (Starter), $245/mo (Pro), $495/mo (Advanced), billed monthly. Enterprise is custom.',
    published: true,
    included: '50, 150 or 350 tracked prompts across 3 AI models, daily tracking, unlimited users.',
    term: 'Monthly. Enterprise is annual.',
  },
  {
    name: 'Semrush AI Visibility Toolkit',
    url: 'https://www.semrush.com/kb/1493-ai-toolkit',
    type: 'AI visibility tool',
    forWho: 'Teams already on Semrush that want AI visibility reports in the same place.',
    price: '$99 per month.',
    published: true,
    included: '1 project, brand performance reports, 25 tracked prompts and an AI search site audit. No free trial.',
    term: 'Monthly.',
  },
  {
    name: 'Profound',
    url: 'https://www.tryprofound.com/pricing',
    type: 'AI visibility tool',
    forWho: 'Enterprise marketing teams.',
    price: 'Not published. Enterprise plans with custom pricing. The page says its $399 and $499 plans were retired in September 2026.',
    published: false,
    included: 'Structured prompts across AI platforms, tracking citations, sentiment, ranking and competitors, plus credit-based Agents.',
    term: 'Not stated on the page.',
  },
  {
    name: 'EchoPulse Media',
    url: '/pricing',
    type: 'Content studio retainer',
    forWho: 'Founders and service businesses that want search basics done as part of a wider presence, with the founder on the account.',
    price: `${PRESENCE.priceLabel}/month (Presence Engine). Sourced blogs from ${GROWTH.priceLabel}/month (Growth).`,
    published: true,
    included: `Presence Engine: ${PRESENCE_SEARCH_LINE.charAt(0).toLowerCase()}${PRESENCE_SEARCH_LINE.slice(1)}, with weekly video and posts. Growth includes ${GROWTH_BLOG_LINE.charAt(0).toLowerCase()}${GROWTH_BLOG_LINE.slice(1)}.`,
    term: 'Month to month.',
    isEchoPulse: true,
  },
];

const AI_TYPES: ProviderType[] = [
  {
    key: 'SEO agency with a GEO plan',
    label: 'SEO agencies with a GEO plan',
    forWho: 'Businesses that want one firm for Google rankings and AI answers, with a team, reporting and a monthly retainer.',
    watch: 'Some GEO plans are SEO with a new label. Ask what changes on your site and off it in month one.',
  },
  {
    key: 'AI search specialist',
    label: 'AI search specialists',
    forWho: 'Larger brands where AI answers already affect revenue, with the budget for research, content and PR at scale.',
    watch: 'Few publish prices. The one on this page that does, iPullRank, starts at a $30K investment range.',
  },
  {
    key: 'AI visibility tool',
    label: 'AI visibility tools',
    forWho: 'Teams that will do the work themselves and need to see whether ChatGPT, Perplexity and AI Overviews mention them.',
    watch: 'A tool measures. It does not fix pages, write content or earn the mentions that change the answer.',
  },
  {
    key: 'Content studio retainer',
    label: 'Content studio retainers',
    forWho: 'Smaller businesses whose first job is to be findable and credible at all: correct pages, structured data, a matching Google Business Profile and content that answers buyer questions.',
    watch: 'Not built for enterprise prompt tracking across dozens of markets.',
  },
];

const AI_FAQ: FaqItem[] = [
  {
    q: 'How much do AI search optimization services cost?',
    a: `On the providers' own pages, read on ${READ_DATE}: agencies that publish a number start at $2,000 to $3,000 a month (The Marketing Agency, WebFX, SEO.com), iPullRank's lowest stage is a $30K to $150K investment range, and tracking tools cost $95 to $495 a month (Peec AI) or $99 a month (Semrush). Six of the 12 publish no price.`,
  },
  {
    q: 'What is the difference between AEO and GEO?',
    a: 'Both mean getting your business named in AI-generated answers. GEO (generative engine optimization) usually refers to chat tools such as ChatGPT, Gemini and Perplexity. AEO (answer engine optimization) also covers Google AI Overviews, AI Mode, featured snippets and voice answers. Most agencies on this page treat them as one discipline.',
  },
  {
    q: 'What does an AEO agency actually do?',
    a: 'The common parts, across the pages we read: an audit of where AI answers mention you, technical fixes so AI crawlers can read the site, structured data, content that answers buyer questions directly, and mentions on the other sites AI tools cite (press, Reddit, YouTube, review sites). Then tracking, to see whether the answers change.',
  },
  {
    q: 'Can an agency guarantee that ChatGPT will recommend my business?',
    a: "No. WebFX's own FAQ says no agency, contractor or freelancer can guarantee placements in AI search and calls a guarantee a red flag. AI answers change with the model, the wording of the question and the user. A provider can improve the inputs and measure the results, not promise the output.",
  },
  {
    q: 'Do I need an AI visibility tool or an agency?',
    a: 'A tool if you have someone who will act on what it shows. An agency if nobody on your team has the time to fix pages, write content and earn mentions. Many small businesses need neither yet: they need correct pages, structured data and a Google Business Profile that matches the site.',
  },
  {
    q: 'How long does AI search optimization take to show results?',
    a: "Months, not weeks. Siege Media asks clients to commit to a 6+ month horizon. In EchoPulse's MagicBNB case study, the first two months produced nothing visible, and daily Google impressions went from 5.8 in April 2026 to 4,803 in 1 to 16 November 2026. That is one client, not a typical result.",
  },
  {
    q: 'Is AEO different from regular SEO?',
    a: 'It builds on it. AI tools draw on pages that search engines can already crawl and trust, so the SEO basics come first. AEO adds answer-first writing, structured data, entity work (making it clear who you are) and mentions on other sites, because AI answers lean on what others say about you.',
  },
  {
    q: 'What does EchoPulse include for SEO and AI Search?',
    a: `The ${PRESENCE.priceLabel} a month Presence Engine includes ${PRESENCE_SEARCH_LINE.charAt(0).toLowerCase()}${PRESENCE_SEARCH_LINE.slice(1)}, alongside weekly video and posts. The ${GROWTH.priceLabel} a month Growth plan includes ${GROWTH_BLOG_LINE.charAt(0).toLowerCase()}${GROWTH_BLOG_LINE.slice(1)}. Both are month to month, and you work 1:1 with Lakshya Soni, the founder.`,
  },
  {
    q: 'How did you compare these AI search providers?',
    a: `We read each provider's own service or pricing page on ${READ_DATE} and copied the price as written, or wrote Not published. No listicle, directory or competitor blog was used for any number. Prices on these pages change often: Profound retired its $399 and $499 plans in September 2026.`,
  },
];

export const AI_SEARCH_COMPARE: ComparePageData = {
  slug: 'ai-search-services',
  path: '/compare/ai-search-services',
  metaTitle: 'AEO and GEO Agency Pricing: AI Search Services Compared',
  metaDescription:
    'We read 12 AEO and GEO agencies and tools on their own sites on 3 Dec 2026: agencies from $2,000 a month, tools from $95, and 6 with no published price.',
  h1: 'AI search optimization services compared: AEO and GEO agencies and tools',
  eyebrow: `Comparison, read ${READ_DATE}`,
  quickAnswer: `Of 12 AI search (AEO and GEO) providers we read on their own websites on ${READ_DATE}, agencies that publish a price start at $2,000 to $3,000 a month (The Marketing Agency, WebFX, SEO.com) and tracking tools cost $95 to $495 a month, while 6 of the 12 publish no price at all. A tool only measures whether AI answers mention you; the fee for an agency pays for the work that changes the answer: pages, structured data, sourced content and mentions on other sites.`,
  breadcrumbService: { href: '/services/seo-aeo', label: 'SEO and AI Search' },
  method: [
    `We read each provider's own service or pricing page on ${READ_DATE}. No listicle, directory or other vendor's blog was used for any figure.`,
    'Prices are copied as the page states them. Where a page prints no number, the row says Not published, even if a proposal would give one.',
    'We chose providers that sell AEO or GEO as a named service or product, in three forms: SEO agencies with a GEO plan, AI search specialists and AI visibility tools. The list is not ranked.',
    'EchoPulse is included as one labelled row with prices from our own pricing page. We make money if you hire us, so weigh our row with that in mind.',
  ],
  types: AI_TYPES,
  providers: AI_PROVIDERS,
  checklist: [
    { title: 'Are the basics done?', text: 'Correct titles, crawlable pages, structured data and a Google Business Profile that matches the site come before any AI-specific work.' },
    { title: 'What changes in month one?', text: 'Ask for the list of pages, schema and content the provider will ship, not only the reports it will send.' },
    { title: 'How is visibility measured?', text: 'Which prompts, which AI tools, how often, and who chose the prompts. Prompts you would never be asked are easy to win.' },
    { title: 'Is off-site work included?', text: 'AI answers lean on what other sites say about you. Ask whether PR, reviews and community mentions are in the fee or extra.' },
    { title: 'Is anything guaranteed?', text: 'A guaranteed ChatGPT placement is a reason to walk away. No one controls the answer.' },
    { title: 'What is the minimum term?', text: 'Siege Media asks for a 6+ month horizon; most others on this page do not state a term. Know the commitment before the audit fee.' },
    { title: 'Is the price on the page?', text: 'Half of the providers here publish none. A published price is the same for everyone; a proposal is not.' },
  ],
  echoPulse: {
    heading: 'Where EchoPulse fits, honestly',
    paragraphs: [
      `EchoPulse Media is a small content studio, not a GEO specialist. Search is part of the ${PRESENCE.priceLabel} a month Presence Engine: ${PRESENCE_SEARCH_LINE.charAt(0).toLowerCase()}${PRESENCE_SEARCH_LINE.slice(1)}, run alongside your weekly video and posts. Growth, at ${GROWTH.priceLabel} a month, includes sourced long-form blogs that answer what your buyers ask.`,
      'You work 1:1 with Lakshya Soni, the founder. The aim is long-term: building the presence and credibility that make Google and AI tools trust you enough to show and quote you. That takes months. If you need enterprise prompt tracking across many markets, a specialist or a tool on this page will suit you better.',
      'Our one published search case is MagicBNB, a software client: average daily Google impressions went from 5.8 in April 2026 to 4,803 in 1 to 16 November 2026, measured in Google Search Console. That is one client, not a typical result, and it measures impressions, not AI answers.',
    ],
    facts: [
      { label: 'Plan with SEO and AI Search basics', value: `Presence Engine, ${PRESENCE.priceLabel}/month, month to month` },
      { label: 'Plan with sourced blogs', value: `Growth, ${GROWTH.priceLabel}/month, month to month` },
      { label: 'Who you work with', value: 'Lakshya Soni, the founder, 1:1' },
      { label: 'Published search case', value: 'MagicBNB: 5.8 to 4,803 Google impressions a day (April to November 2026)' },
    ],
  },
  related: [
    { href: '/blog/how-to-get-cited-by-chatgpt', label: 'How to get cited by ChatGPT', note: 'What makes a page quotable, with sources.' },
    { href: '/case-studies/magicbnb-seo-aeo', label: 'MagicBNB case study', note: 'The full search data, method and what was not counted.' },
    { href: '/services/seo-aeo', label: 'How the EchoPulse SEO and AI Search service works', note: 'What is fixed first and what runs every month.' },
  ],
  faq: AI_FAQ,
  ctaHeading: 'Not sure where to start?',
  ctaText: 'Book a free 15-minute call. Lakshya will look at how Google and ChatGPT see your business today and tell you the first three things he would fix, even if you do them yourself.',
  trackPrefix: 'compare_ai',
};
