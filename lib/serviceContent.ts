/**
 * SEO and conversion content for the /services pages, kept apart from
 * lib/serviceData.ts (the older page copy) so the page template and the copy
 * can be worked on separately.
 *
 * CONTRACT (Dec 2026):
 *  - lib/serviceContent.ts (this file): written by the copy owner. One entry
 *    per service slug in lib/serviceData.ts, plus the hub ('hub').
 *  - components/ServicePageClient.tsx and app/services/[slug]/page.tsx: the
 *    template owner renders these fields when present and falls back to
 *    serviceData when an entry or field is missing.
 *
 * Rules for every string: no em or en dashes, no invented numbers, clients,
 * results or testimonials. Prices only from lib/pricing.ts (import them).
 * Proof only from the MagicBNB and Whites & Brights case studies.
 */

import { FREE_SAMPLE, PILOT, PRESENCE, GROWTH, FULL_SYSTEM } from './pricing';

export type ProofKey = 'magicbnb' | 'whites-and-brights';

export interface PlanRow {
  /** Plan name exactly as in lib/pricing.ts (e.g. "Presence Engine"). */
  plan: string;
  /** Price label built from lib/pricing.ts (e.g. "$399 a month"). */
  price: string;
  /** What this service gets on that plan, in plain words. "Not included" is allowed. */
  includes: string;
  /** Optional link, e.g. "/pricing" or "/pilot". */
  href?: string;
}

export interface ServiceContent {
  /** <title>, ideally 50 to 60 characters, brand at most once, the query people actually type first. */
  title: string;
  /** <meta name="description">, 140 to 158 characters. */
  metaDescription: string;
  /** The page's one visible H1. Plain words, the service plus who it is for; no slogans. */
  h1: string;
  /**
   * Quick Answer box directly under the H1: exactly two sentences.
   * Sentence 1: a plain definition of the service. Sentence 2: who it is for
   * and the starting price (from lib/pricing.ts).
   */
  quickAnswer: [string, string];
  /** Short supporting line under the Quick Answer (positioning), optional. */
  lede?: string;
  whoFor: string[];
  notFor: string[];
  /** Process with day counts, e.g. { days: 'Day 1', title: '...', body: '...' }. */
  process: { days: string; title: string; body: string }[];
  /** Plan rows for the price table (only plans that exist in lib/pricing.ts). */
  priceTable: PlanRow[];
  /** One sentence under the price table, e.g. what is decided on the call. */
  priceNote?: string;
  /** Which published case studies to show in the proof block, in order. */
  proof: ProofKey[];
  /** 8 to 12 questions in the buyer's words, each answer 40 to 90 words. */
  faq: { q: string; a: string }[];
  /** Related guides to link (blog slugs), optional. */
  guides?: { slug: string; anchor: string }[];
}

/* Price labels, always from lib/pricing.ts. */
const PI = PILOT.priceLabel;
const P = PRESENCE.priceLabel;
const G = GROWTH.priceLabel;

const rowFree = (includes: string): PlanRow => ({ plan: FREE_SAMPLE.name, price: FREE_SAMPLE.priceLabel, includes, href: '/free-edits' });
const rowPilot = (includes: string): PlanRow => ({ plan: PILOT.name, price: `${PI}, one-off, 14 days`, includes, href: '/pilot' });
const rowPresence = (includes: string): PlanRow => ({ plan: PRESENCE.name, price: `${P} a month`, includes, href: '/pricing' });
const rowGrowth = (includes: string): PlanRow => ({ plan: GROWTH.name, price: `${G} a month`, includes, href: '/pricing' });
const rowCustom = (includes: string): PlanRow => ({ plan: FULL_SYSTEM.name, price: 'Quoted in writing', includes, href: '/pricing' });

/**
 * The two one-off products sold at the Pilot price for the build services.
 * They are defined in app/terms/page.tsx (section "Pilot, Build Blueprint and
 * Automation Audit"), and the scope words below follow the Terms, so every
 * page that names them describes them the same way. Import these; do not
 * retype the scope.
 */
export const BUILD_BLUEPRINT = {
  name: 'Build Blueprint',
  /** Follows the Terms: "includes ..." */
  scope: 'a scoping call, a written fixed-price scope with a delivery date, and clickable prototype direction within 14 days',
} as const;
export const AUTOMATION_AUDIT = {
  name: 'Automation Audit',
  /** Follows the Terms: "The Automation Audit ..." */
  scope: 'maps your lead flow, shows where leads go cold, and puts your first automation live within 14 days',
} as const;
/** Price table row for the Build Blueprint or the Automation Audit, priced from PILOT. */
const rowOneOff = (name: string, includes: string): PlanRow => ({ plan: name, price: `${PI}, one-off, at the Pilot price`, includes });

/* Shared answers, so the same question gets the same answer on every page. */
const FAQ_CANCEL = {
  q: 'Am I locked into a contract?',
  a: 'No. The free sample and the Pilot carry no commitment, and nothing recurs after the Pilot. Presence Engine and Growth are month to month with no minimum term and no exit fee. To cancel, send written notice, by email is fine, at least 14 days before your next billing date. You keep everything we made for you.',
};
const FAQ_CALL = {
  q: 'What happens on the free call?',
  a: 'You get 15 minutes with Lakshya Soni, the founder. He looks at your site and your last few posts and tells you the first three things he would fix. You do not need anything prepared, and you leave with those three fixes whether or not you work with us.',
};

export const serviceContent: Record<string, ServiceContent> = {
  // ─────────────────────────────────────────────────────────────────────────
  // HUB: /services
  // ─────────────────────────────────────────────────────────────────────────
  hub: {
    title: 'Done-for-You Marketing Services for Founders | EchoPulse',
    metaDescription: `Video editing, LinkedIn posts, websites, SEO and custom software for founders, run 1:1 by founder Lakshya Soni. 2 free edits, then from ${PI}.`,
    h1: 'Marketing and software for founders',
    quickAnswer: [
      'EchoPulse is a small studio that helps founders and their businesses look credible and get found online, through short videos, LinkedIn posts, websites, search visibility, automations and custom software.',
      `It is for founders, coaches and business owners who want one partner for the long run, and it starts with 2 free edited videos, then a ${PI} 14-day Pilot or ${P} a month.`,
    ],
    lede: 'We make your content, run your website and build your tools. You work with Lakshya, the founder.',
    whoFor: [],
    notFor: [],
    process: [
      { days: 'Day 1', title: 'A free 15-minute call', body: 'You talk to Lakshya, the founder. He looks at your site and recent posts and tells you the first three things he would fix.' },
      { days: 'Days 1 to 14', title: 'The Pilot', body: 'A recorded 60-minute strategy session and brand brief, then 6 short-form edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan. No monthly plan unless you choose one.' },
      { days: 'Every week after', title: 'Presence Engine', body: 'A 20 to 30 minute call each week to plan, go over the numbers and decide what to improve. We make and post the work, and reply within 3 hours in the workday.' },
    ],
    priceTable: [
      rowFree('2 short-form videos edited from footage you already have, back within 48 hours. You keep the files.'),
      rowPilot('Strategy session and brand brief, 6 short-form edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan.'),
      rowPresence('A weekly call, 8 to 9 short videos and 8 posts a month, posting done for you, a website tune-up and search basics.'),
      rowGrowth('20 social posts, 12 SEO blogs, 10 short-form edits plus 10 clips and 2 long-form edits, a website rebuild, a call and an audit every week, and ad creatives if you run ads.'),
      rowCustom('More volume, a launch, or a website, automation or software build, with scope, price and delivery date in writing.'),
    ],
    priceNote: 'Prices are flat in US dollars worldwide. Monthly plans are month to month, and builds are fixed price in writing before you pay.',
    proof: ['magicbnb', 'whites-and-brights'],
    faq: [
      {
        q: 'What services does EchoPulse offer?',
        a: 'Video editing, LinkedIn ghostwriting, blog writing, ad creatives, websites and funnels, SEO and AI Search, automations and custom software. Personal branding brings the posts, video, website and search work together for one founder. Most clients start with content and their website, and add the rest only when it earns its place.',
      },
      {
        q: 'How much does EchoPulse cost?',
        a: 'Every plan and its price is in the plan table on this page and on the pricing page: a free sample, a 14-day Pilot, then Presence Engine or Growth, both month to month. Websites, automations and software builds are quoted at a fixed price, with the scope and delivery date in writing before you pay anything.',
      },
      {
        q: 'Why work with EchoPulse instead of a bigger agency?',
        a: 'Because you work with the founder. Lakshya Soni takes the calls and, on Presence Engine, speaks with you every week. Prices are published and scope is in writing. The goal is a presence that keeps building trust in you and your business for years, so the work is planned around what your buyers need to see, month after month.',
      },
      {
        q: 'Who is on the team?',
        a: 'Lakshya Soni, the founder, leads every account and takes the calls. Shaurya, our design lead, runs design. A small team edits, writes and builds alongside them. You are not handed to an account manager you have never met, and the person on your weekly call is the person who answers for the work.',
      },
      {
        q: 'Where should I start?',
        a: 'With the free 15-minute call, or the free sample if you have footage and would rather see the work first. The Pilot is the next step: 14 days of real work on your brand for a one-off fee, with no monthly plan unless you choose one afterwards. Everything made in the Pilot is yours to keep.',
      },
      {
        q: 'Can I buy one service on its own?',
        a: `Yes. Websites, automations and software are quoted as standalone builds, and automations and software can start with the ${AUTOMATION_AUDIT.name} or the ${BUILD_BLUEPRINT.name}, each a one-off at the Pilot price. Content services sit inside the plans: Presence Engine covers short videos, posts, posting and your website, and Growth includes blogs, long-form edits, a weekly audit and ad creatives if you run ads. Each service page shows what every plan includes.`,
      },
      {
        q: 'Am I locked into a contract?',
        a: 'No. The free sample and the Pilot carry no commitment, and nothing recurs after the Pilot. Presence Engine and Growth are month to month, with no minimum term and no exit fee. You keep everything we made for you.',
      },
      {
        q: 'What results can you show?',
        a: 'Two published case studies. MagicBNB: daily Google impressions went from 5.8 in April 2026 to 4,803 in 1 to 16 November 2026, one client and not a typical result. Whites & Brights: one operating system for every outlet, with more than US$3,400 saved in running costs and losses, by our estimate with the client.',
      },
      {
        q: 'Do you work with clients outside the US?',
        a: 'Yes. Prices are in US dollars and the same worldwide, and everything runs remotely: calls, shared folders for footage, and approvals. Your bank may convert at its own rate. Clients in India may be charged in Indian rupees. The weekly call on Presence Engine is booked at a time that works for you.',
      },
      {
        q: 'Who owns the work?',
        a: 'You do. You keep everything we make, whether or not you continue, including the brand brief, the edits, the posts and the blogs. For websites, automations and software, the code and accounts are in your name, and ownership passes to you once the build is paid in full.',
      },
    ],
    guides: [
      { slug: 'done-for-you-content-agency-explained', anchor: 'What a done-for-you content agency does' },
      { slug: 'posting-content-vs-digital-presence', anchor: 'Posting content versus building a digital presence' },
      { slug: 'content-agency-cost-per-month', anchor: 'What a content agency costs per month' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // PERSONAL BRANDING (new): the canonical service page for the cluster.
  // ─────────────────────────────────────────────────────────────────────────
  'personal-branding': {
    title: 'Personal Branding Agency: Done-for-You Services | EchoPulse',
    metaDescription: `Done-for-you personal branding for founders: LinkedIn posts, short videos, your website and search, run 1:1 by founder Lakshya Soni. From ${P} a month.`,
    h1: 'Done-for-you personal branding for founders and business owners',
    quickAnswer: [
      'EchoPulse is a personal branding agency that builds a founder\'s reputation online by planning, making and posting LinkedIn posts and short videos, and keeping their website and Google presence in step with them.',
      `It is for founders and business owners who want to be known and trusted in their field over years, and it starts with 2 free edits, a ${PI} 14-day Pilot, or ${P} a month with a weekly call.`,
    ],
    lede: 'You work 1:1 with Lakshya Soni, the founder: Lakshya takes your calls, and on Presence Engine you speak every week about what to post, what the numbers say and what to improve.',
    whoFor: [
      'Founders whose buyers, investors or hires look them up before saying yes',
      'Consultants, coaches and experts whose name is the business',
      'Business owners who want their posts, videos and website to tell one story',
      'Founders who want one person to call, not an account team',
      'Anyone building a reputation over years rather than chasing one viral month',
    ],
    notFor: [
      'You need leads this month. A reputation builds over months, and we commit to the work, not to followers or revenue.',
      'You want PR placements, media training or speaking bookings. We do content, your website and search visibility, not PR.',
      'You do not want to talk, record or review anything. The content starts from you.',
      'You want someone to invent your opinions. We sharpen what you think; we do not supply a point of view.',
    ],
    process: [
      { days: 'Within 48 hours', title: 'Free sample', body: 'Send footage you already have and get 2 edited videos back. No card, no call, and you keep the files.' },
      { days: 'Days 1 to 14', title: 'Pilot', body: 'A recorded 60-minute strategy session and brand brief, 6 short-form edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan.' },
      { days: 'Month 1', title: 'Foundations', body: 'On Presence Engine: a monthly content calendar, a weekly shot list, help filming, and a free website tune-up so your site says what your posts say.' },
      { days: 'Every week', title: 'The weekly call', body: 'On Presence Engine, 20 to 30 minutes with Lakshya to plan the week, go over the numbers and decide what to improve. We schedule and post every approved piece.' },
    ],
    priceTable: [
      rowFree('2 short-form videos edited from footage you already have, back within 48 hours, so you can judge the work first.'),
      rowPilot('Recorded strategy session and brand brief, 6 short-form edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan.'),
      rowPresence('A weekly call, 8 to 9 short videos and 8 photo or carousel posts a month, posting done for you, a website tune-up, and pages and a Google Business Profile so you show up on Google and ChatGPT.'),
      rowGrowth('20 social posts, 12 SEO blogs, 10 short-form edits plus 10 clips and 2 long-form edits, a website rebuild, a call and an audit every week, and ad creatives if you run ads.'),
      rowCustom('More volume, a launch, or a website or app build alongside, with scope, price and delivery date in writing before you pay.'),
    ],
    priceNote: 'Monthly plans are month to month, and you keep everything we make whether or not you continue.',
    proof: ['magicbnb', 'whites-and-brights'],
    faq: [
      {
        q: 'What does a personal branding agency actually do?',
        a: 'It plans, makes and publishes the content that shapes what people find when they look you up. With us that means LinkedIn posts and carousels written from your own stories, short videos edited from footage you record, a website that matches, and pages and a Google profile that help you show up in search and AI answers.',
      },
      {
        q: 'How much does personal branding cost with EchoPulse?',
        a: `The first 2 edited videos are free. The Pilot is ${PI} for 14 days. Presence Engine, at ${P} a month, covers the weekly call, 8 to 9 short videos, 8 posts, posting and your website. Growth, at ${G} a month, includes 20 social posts, 12 blogs, 10 short-form edits and a website rebuild, with a call and an audit every week, and ad creatives if you run ads. Bigger scopes are quoted in writing first.`,
      },
      {
        q: 'Who will I actually work with?',
        a: 'Lakshya Soni, the founder, takes your calls and leads the work, and on Presence Engine you talk every week. Shaurya, our design lead, handles design and visuals. A small team edits and writes against your brand brief. You are never handed to an account manager you have not met, and on Presence Engine replies come within 3 hours in the workday.',
      },
      {
        q: 'Do I have to be on camera?',
        a: 'No. Posts can come entirely from what you tell us on calls. Short video is a large part of Presence Engine, so it helps if you will record on a phone, and the weekly shot list tells you what to film. If you would rather not appear on camera, we talk through the right mix for you on the first call.',
      },
      {
        q: 'How long does personal branding take to work?',
        a: 'Expect months, not weeks. The first month sets up your brief, your website and your calendar. The months after build a record of consistent, specific posts and videos that people can find and check. We read the numbers on the weekly call and adjust. We do not guarantee followers or leads, because nobody honest can.',
      },
      {
        q: 'How is this different from hiring a LinkedIn ghostwriter?',
        a: 'A ghostwriter writes posts. A personal branding service looks after the whole picture people see: posts, short videos, your website and how you show up on Google and in AI answers, planned together so they say the same thing. If posts are all you need, our LinkedIn ghostwriting service covers that on its own.',
      },
      {
        q: 'Do you do PR or get me featured in the press?',
        a: 'No. We do content, your website and search visibility. We do not sell press placements, media training or speaking bookings. If PR is what you need, hire a PR firm. We are happy to work alongside one, so your posts and your website back up the coverage when people look you up afterwards.',
      },
      {
        q: 'Will the posts and videos sound like me?',
        a: 'That is the standard we work to. Everything starts from your own words: the weekly call on Presence Engine and Growth, and the recorded strategy session and brand brief on the Pilot and Growth. A person edits every piece, and nothing is posted until you approve it. Expect more notes on the first few pieces while we learn your voice, and fewer after that.',
      },
      {
        q: 'What proof do you have?',
        a: 'Two published case studies. MagicBNB, where the work included founder content on Instagram and LinkedIn: daily Google impressions went from 5.8 in April 2026 to 4,803 in 1 to 16 November 2026, one client and not typical. Whites & Brights: one operating system for every outlet plus its website and content, more than US$3,400 saved, by our estimate with the client.',
      },
      FAQ_CANCEL,
      FAQ_CALL,
    ],
    guides: [
      { slug: 'best-personal-branding-agencies', anchor: 'The best personal branding agencies, compared' },
      { slug: 'how-to-choose-a-personal-branding-agency', anchor: 'How to choose a personal branding agency' },
      { slug: 'how-much-does-a-personal-branding-agency-cost', anchor: 'What a personal branding agency costs' },
      { slug: 'personal-branding-agency-vs-ghostwriter', anchor: 'Personal branding agency or ghostwriter' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // VIDEO EDITING
  // ─────────────────────────────────────────────────────────────────────────
  'video-editing': {
    title: 'Video Editing Services for Founders, Free Sample | EchoPulse',
    metaDescription: `Video editing services for founders: Reels, Shorts, YouTube and podcast edits with captions and hooks. 2 free edits back in 48 hours, then from ${PI}.`,
    h1: 'Video editing services for founders and small businesses',
    quickAnswer: [
      'EchoPulse edits short-form and long-form video for founders, including Reels, TikToks, Shorts, YouTube, podcasts and course modules, with captions, hooks, pacing and music done for you.',
      `It is for founders, coaches and business owners who already record and want it edited well, and it starts with 2 free edits back in 48 hours, then the ${PI} Pilot or ${P} a month.`,
    ],
    lede: 'You send footage to a team that learns your style, and Lakshya, the founder, is on your calls, so the edits get sharper month after month instead of starting over each time.',
    whoFor: [
      'Founders who record talks, podcasts or talking-head clips and never get around to editing them',
      'Coaches and course creators who need short clips and module edits on a steady schedule',
      'Business owners who want 8 to 9 short videos a month without hiring an in-house editor',
      'Real estate agents and property teams who need listing reels cut for each platform',
      'Anyone who wants to judge the editing on their own footage before paying',
    ],
    notFor: [
      'You have no footage and will not record, even on a phone. Editing needs raw material to start from.',
      'You need someone to run your ad spend. We make video and ad creative; we do not manage campaigns.',
      'You need a 24-hour turnaround every week as standard. Standard is 48 hours on short-form edits.',
    ],
    process: [
      { days: 'Day 0', title: 'Send footage', body: 'Upload to a shared Google Drive or Dropbox folder with a two-line brief on the goal. The free sample starts here too.' },
      { days: 'Within 48 hours', title: 'Short-form edits back', body: 'Captions, hooks, pacing, music and color, exported for each platform you post to. Long-form takes longer, depending on length.' },
      { days: 'Days 1 to 14', title: 'Pilot', body: '6 short-form edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan, after a recorded 60-minute strategy session.' },
      { days: 'Every week', title: 'Presence Engine', body: 'A weekly call and shot list, help filming, 8 to 9 edits a month plus up to 5 extra clips, scheduled and posted for you.' },
    ],
    priceTable: [
      rowFree('2 short-form videos edited from footage you already have, back within 48 hours. You keep the files.'),
      rowPilot('6 short-form video edits with a 48-hour turnaround each, plus 2 posts, 1 blog, a content audit and a 30-day plan.'),
      rowPresence('8 to 9 short-form videos a month, up to 5 extra clips from footage you have, a weekly shot list, help filming and posting.'),
      rowGrowth('10 short-form edits, 10 clips and 2 long-form edits (YouTube or podcast) a month, alongside every other channel.'),
      rowCustom('Podcast or YouTube editing at volume, course modules and launch content, with a fixed price in writing first.'),
    ],
    priceNote: 'Every edit is re-done until you would ship it under your own name, and you keep every file.',
    proof: ['magicbnb'],
    faq: [
      {
        q: 'How fast do I get my edits back?',
        a: 'Short-form edits come back within 48 hours of us receiving the footage, on the free sample, the Pilot and the monthly plans. Long-form takes longer and depends on the length of the video. If a launch or a listing date depends on it, ask on the call, and we will tell you honestly whether a faster turnaround is possible that week.',
      },
      {
        q: 'How much does video editing cost?',
        a: `The first 2 edits are free. The Pilot is ${PI} for 14 days and includes 6 short-form edits. Presence Engine is ${P} a month for 8 to 9 short videos plus up to 5 extra clips, and Growth is ${G} a month for 10 edits, 10 clips and 2 long-form edits. Larger volumes are quoted in writing before you pay.`,
      },
      {
        q: 'What kinds of video do you edit?',
        a: 'Reels, TikToks, YouTube Shorts, YouTube long-form, podcast episodes and highlight clips, course modules, LinkedIn video, talking-head founder content, and property and listing tours. Each one is cut for where it will be posted, with the right aspect ratio, captions and export settings for that platform rather than one master file squeezed into every slot.',
      },
      {
        q: 'How do I send footage?',
        a: 'We set up a shared Google Drive or Dropbox folder for you. Upload the raw files with a short brief: what the video is for, who it is for, and anything you want kept or cut. Phone footage is fine. On Presence Engine, the weekly shot list tells you what to film before you press record.',
      },
      {
        q: 'How many revisions do I get?',
        a: 'There is no cap on rounds. Each edit is re-done until you would post it under your own name. A change of brief after you approved it, or new footage, counts as new work, and we tell you which before starting. Most founders send fewer notes after the first few edits, once we know their style.',
      },
      {
        q: 'Will my videos look like everyone else\'s template?',
        a: 'No. We start from your brief, your audience and the platform, then choose the hook, pacing, captions and music for that. The team keeps your brief and your past edits on file, and on Presence Engine you talk to Lakshya every week, so the style follows what your audience responds to instead of a preset.',
      },
      {
        q: 'Can I try it before paying anything?',
        a: 'Yes. Send footage you already have, such as a talk, a podcast, a listing tour or a phone clip, and get 2 edited short videos back within 48 hours. No card and no call are needed, and you keep the files whether or not you hire us afterwards.',
      },
      {
        q: 'Who will I actually be working with?',
        a: 'Lakshya Soni, the founder, takes the calls and reviews the work. Shaurya leads design, and a small team edits. You are not passed to an account manager: the person you talk to on the call is the person who answers for the result, and replies come within 3 hours in the workday on Presence Engine.',
      },
      FAQ_CANCEL,
      FAQ_CALL,
    ],
    guides: [
      { slug: 'short-form-video-editing-cost-per-video', anchor: 'What short-form video editing costs per video' },
      { slug: 'video-editing-retainer-cost-per-month', anchor: 'Video editing retainer prices per month' },
      { slug: 'video-editing-turnaround-time', anchor: 'How long video editing takes' },
      { slug: 'best-video-editing-services-for-founders', anchor: 'The best video editing services for founders' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // LINKEDIN GHOSTWRITING
  // ─────────────────────────────────────────────────────────────────────────
  'linkedin-ghostwriting': {
    title: 'LinkedIn Ghostwriting Services for Founders | EchoPulse',
    metaDescription: `LinkedIn ghostwriting for founders, written from your own recorded words so every post sounds like you. You approve each post. ${PI} Pilot, then ${P} a month.`,
    h1: 'LinkedIn ghostwriting for founders and business owners',
    quickAnswer: [
      'LinkedIn ghostwriting means someone writes the posts and carousels that publish under your name; EchoPulse writes them from your own words, recorded on your strategy session or weekly calls, and you approve each one before it goes out.',
      `It is for founders and business owners with real opinions and stories but no time to write, and it starts with the ${PI} 14-day Pilot (2 posts) or ${P} a month for 8 posts.`,
    ],
    lede: 'We are building your reputation over years, not filling a calendar, so your posts, your videos and your website should all say the same thing about you.',
    whoFor: [
      'Founders whose buyers check LinkedIn before they reply to an email',
      'Consultants, coaches and B2B owners with opinions and client stories and no time to write',
      'Founders who tried AI tools and got posts that did not sound like them',
      'Anyone who wants posts, short videos and a website that tell one story, run by one person they can call',
    ],
    notFor: [
      'You want posts published without reading them. Nothing goes out until you approve it.',
      'You want someone to invent your opinions. We write down and sharpen what you think.',
      'You need leads this month. A reputation on LinkedIn builds over months, and we do not guarantee followers or leads.',
      'You want engagement pods, bought followers or automated comments. We do not do them.',
    ],
    process: [
      { days: 'Day 1', title: 'Strategy session', body: 'On the Pilot or Growth, a recorded 60-minute session on your offer, your buyers and your stories, written up as a brand brief you keep. On Presence Engine and Growth, posts are also planned on the weekly call.' },
      { days: 'Days 1 to 14', title: 'Pilot', body: '2 posts or carousels in your voice, plus 6 short-form edits, 1 sourced blog, a content audit and a 30-day plan.' },
      { days: 'Each month', title: 'A calendar you approve', body: 'A monthly content calendar built from what you have told us and the questions your buyers ask. You approve the plan before we write.' },
      { days: 'Every week', title: 'Write, approve, post', body: 'Drafts come to you for approval. On Presence Engine we then schedule and post them, and the weekly call goes over what worked.' },
    ],
    priceTable: [
      rowPilot('2 static or carousel posts with captions, written after a recorded 60-minute strategy session.'),
      rowPresence('8 photo or carousel posts a month, captions ready, scheduled and posted for you, plus a weekly call and 8 to 9 short videos.'),
      rowGrowth('20 social posts a month across the platforms your buyers use, a quarterly brand-brief refresh, a call every week and a weekly audit of the numbers and plan.'),
      rowCustom('More volume than Growth, or a launch, scoped with a fixed price in writing before you pay.'),
    ],
    priceNote: 'Carousels count toward the monthly post total, and nothing is posted until you approve it.',
    proof: ['magicbnb'],
    faq: [
      {
        q: 'How much does LinkedIn ghostwriting cost with you?',
        a: `The Pilot is ${PI} for 14 days and includes 2 posts or carousels written after a recorded strategy session. Presence Engine is ${P} a month for 8 photo or carousel posts, 8 to 9 short videos and a weekly call. Growth is ${G} a month for 20 social posts and every other channel. Prices are fixed and published.`,
      },
      {
        q: 'Will the posts sound like me?',
        a: 'That is the standard we write to. Every post starts from your own words, recorded on the Pilot or Growth strategy session or on the weekly call on Presence Engine and Growth, so the stories and phrases are ones you have actually used. A person edits every draft and removes the usual AI tells, and you approve each post before it goes out. Expect more edits on the first few posts while we learn how you talk.',
      },
      {
        q: 'Will people know someone else writes my posts?',
        a: 'Only if you tell them, and many founders do. The ideas, stories and opinions are yours, taken from your recorded calls and your notes; we shape them into posts. Because you approve every post, nothing goes out under your name that you would not say yourself in a meeting.',
      },
      {
        q: 'How many posts do I get a month?',
        a: 'Presence Engine includes 8 photo or carousel posts a month. Growth includes 20 social posts a month across the platforms your buyers use. Carousels count toward those totals. The Pilot includes 2 posts over 14 days, so you can read the writing before choosing a monthly plan.',
      },
      {
        q: 'Do I have to approve every post?',
        a: 'Yes. You see every draft before it is scheduled. There is no cap on revision rounds: we rewrite until you would post it under your own name. On Presence Engine we then schedule and post it for you; on other plans we send the approved post ready to paste.',
      },
      {
        q: 'Do you need access to my LinkedIn account?',
        a: 'To post for you, yes, through access you grant and can remove at any time. If you would rather post yourself, we send the approved posts and images ready to paste. Either way the account stays yours, and so does everything we write for it.',
      },
      {
        q: 'How is this different from hiring a freelance writer?',
        a: 'A freelance writer usually sends text. With us, the posts come from your own recorded words, they sit alongside your short videos and your website, and on Presence Engine you talk to Lakshya, the founder, every week about what is working. The aim is a reputation that builds over years, not a quota of posts.',
      },
      {
        q: 'Do you guarantee followers or leads?',
        a: 'No. Nobody honest can. We commit to what we control: the number of posts, the quality bar, your approval before anything goes out, and a weekly look at the numbers on Presence Engine. A reputation on LinkedIn builds over months of consistent, specific posts.',
      },
      {
        q: 'Who writes the posts?',
        a: 'Lakshya Soni, the founder, leads your account and takes the calls. A small team writes and edits against your brief, and Shaurya, our design lead, handles carousels and visuals. AI helps with transcription and first outlines; a person writes and reviews the final version of every post.',
      },
      FAQ_CANCEL,
    ],
    guides: [
      { slug: 'how-much-does-linkedin-ghostwriting-cost-2026', anchor: 'What LinkedIn ghostwriting costs in 2026' },
      { slug: 'best-linkedin-ghostwriting-agencies-for-founders', anchor: 'LinkedIn ghostwriting agencies for founders, compared' },
      { slug: 'linkedin-post-does-not-read-as-ai', anchor: 'How to write a LinkedIn post that does not read as AI' },
      { slug: 'personal-branding-agency-vs-ghostwriter', anchor: 'Personal branding agency or ghostwriter' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // BLOG PRODUCTION
  // ─────────────────────────────────────────────────────────────────────────
  'blog-production': {
    title: 'SEO Blog Writing Services for Startups | EchoPulse',
    metaDescription: `SEO blog writing for startups: 1,500 to 2,500 word posts, every statistic sourced, edited by a person. 1 blog in the ${PI} Pilot, 12 a month on Growth.`,
    h1: 'SEO blog writing for startups and founders',
    quickAnswer: [
      'EchoPulse writes long-form blog posts that answer the questions your buyers search on Google and ask ChatGPT, with a working source link on every statistic and a person editing every draft.',
      `It is for founders, business owners, coaches and agents who want search traffic built on accurate content, starting with 1 blog in the ${PI} Pilot, or 12 blogs a month on Growth at ${G} a month.`,
    ],
    lede: 'Blogs pay off over months and years, so we choose topics from what your buyers actually search and keep improving the posts that start to rank.',
    whoFor: [
      'Startups with a product and a clear buyer, and no one with time to write',
      'Founders whose buyers research for weeks before they book a call',
      'B2B and service businesses that want to be quoted in Google and AI answers',
      'Teams that have been burned by unsourced, generic AI posts',
    ],
    notFor: [
      'You need sales this month. Search content usually takes months to pay off.',
      'You want dozens of short posts a month. We write fewer, longer, sourced posts.',
      'You have no product or offer yet. Write about the offer once it exists.',
      'You want a guaranteed ranking. Nobody outside Google controls that.',
    ],
    process: [
      { days: 'Day 1', title: 'Strategy session', body: 'A recorded 60-minute session on your offer, your buyers and where you have real authority. We list the questions your buyers search.' },
      { days: 'Days 1 to 14', title: 'Pilot blog', body: '1 long-form SEO blog of about 1,500 words, sourced, plus a content audit and a 30-day plan.' },
      { days: 'Each month', title: 'Outline, then draft', body: 'On Growth, you approve each outline before research starts, then get 4 posts a month of 1,500 to 2,500 words.' },
      { days: 'Every week', title: 'Review and improve', body: 'A weekly audit on Growth: what is ranking, what to refresh and what to write next.' },
    ],
    priceTable: [
      rowPilot('1 long-form SEO blog (1,500 words, sourced), plus a content audit and a 30-day plan.'),
      rowPresence('Not included. Presence Engine covers your pages, Google Business Profile and structured data, but no blogs.'),
      rowGrowth('12 long-form SEO blogs a month (1,500 to 2,500 words, sourced), with a call and an audit every week.'),
      rowCustom('More posts than Growth, or a launch, scoped with a fixed price in writing before you pay.'),
    ],
    priceNote: 'Every statistic carries a working source link, and nothing is published until you approve it.',
    proof: ['magicbnb'],
    faq: [
      {
        q: 'How much does a blog post cost with EchoPulse?',
        a: `Blogs come inside plans rather than per post. The ${PI} Pilot includes 1 long-form blog of about 1,500 words, alongside 6 short-form edits, 2 posts, an audit and a 30-day plan. Growth, at ${G} a month, includes 12 blogs a month of 1,500 to 2,500 words, plus every other channel. Larger volumes are quoted in writing.`,
      },
      {
        q: 'How long are the blogs?',
        a: 'Growth blogs run 1,500 to 2,500 words, and the Pilot blog is about 1,500. The length follows the question: a post answering a narrow question stays short and direct, and a guide comparing options runs longer. We do not pad a post to hit a word count, because readers and search engines both notice.',
      },
      {
        q: 'Do you use AI to write the blogs?',
        a: 'AI helps with research and first outlines. A person writes and edits the final draft, checks every statistic against a working source, and removes the phrases that make posts read as machine-written. If a number cannot be sourced, it comes out of the post rather than going in unsupported.',
      },
      {
        q: 'Will these posts rank on Google or show up in ChatGPT?',
        a: 'Nobody can promise a ranking or a citation, and we do not. We write for the parts search engines and AI tools lift: a direct answer near the top, question headings and sourced facts. MagicBNB is our published example, with the Search Console numbers and the problems still open on that account.',
      },
      {
        q: 'Who picks the topics?',
        a: 'We propose them from your brief, the questions your buyers type into Google, and your Search Console data if you have it. You approve every outline before we research or write, so no post arrives on a topic or angle you would not stand behind under your own name.',
      },
      {
        q: 'Do you handle the SEO side too?',
        a: 'Each post ships with a title, meta description, slug and internal link suggestions. Your pages, structured data and Google Business Profile are part of Presence Engine, and Growth rebuilds your website in month one and tunes it every month. The SEO and AI Search service page explains what each plan covers.',
      },
      {
        q: 'How much of my time does it take?',
        a: 'A little. The 60-minute strategy session at the start, approving each outline, and a final read of each draft. Founders usually spend more time on the first few posts and much less once the brief is settled and we know which stories and examples to draw on.',
      },
      {
        q: 'How long until blog content pays off?',
        a: 'Usually months, not weeks. New posts take time to be crawled, tested and trusted. That is why Growth includes a weekly audit, we refresh posts that are close to page one, and we plan topics for the long run instead of publishing a burst of posts and moving on.',
      },
      FAQ_CANCEL,
    ],
    guides: [
      { slug: 'b2b-blog-writing-cost-per-article', anchor: 'What B2B blog writing costs per article' },
      { slug: 'does-ai-written-content-rank', anchor: 'Does AI-written content rank?' },
      { slug: 'how-to-get-cited-by-chatgpt', anchor: 'How to get cited by ChatGPT' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // AD CREATIVES
  // ─────────────────────────────────────────────────────────────────────────
  'ad-creatives': {
    title: 'Ad Creative Services for Meta and TikTok Ads | EchoPulse',
    metaDescription: `Ad creative for Meta, TikTok and LinkedIn: 6 ads a month on Growth, 4 static and 2 video, including new versions of what is working. ${G} a month.`,
    h1: 'Ad creative services for brands running paid social',
    quickAnswer: [
      'EchoPulse designs and edits static and video ads for Meta, TikTok, Google, LinkedIn and Pinterest, and makes new versions of whatever is working so your account always has fresh creative.',
      `It is for founders, business owners, coaches and agents who run ads, and it is included in the Growth plan at ${G} a month when you run ads: 6 ad creatives a month, 4 static and 2 video.`,
    ],
    lede: 'Ads are one part of a brand people trust, so the creative is made by the same team that runs your content and website, from the same brief.',
    whoFor: [
      'DTC brands running Meta or TikTok ads that need new creative every month',
      'Founders and service businesses whose ads have gone stale',
      'Teams with footage, UGC or product shots that nobody has time to cut into ads',
      'Brands that want ads, content and website to look and sound like one company',
    ],
    notFor: [
      'You need someone to run your ad spend. We make the creative; you or your media buyer run the campaigns.',
      'You want a single one-off batch of ads. Ad creatives come with Growth; one-off batches are quoted on a call if they fit.',
      'You have no offer that is selling yet. New creative cannot fix an offer people do not want.',
    ],
    process: [
      { days: 'Day 1', title: 'Strategy session', body: 'An onboarding session on your offer, your buyers and your past ads. We review your top performers and pick new angles.' },
      { days: 'Each month', title: 'Hooks and angles', body: 'You choose which angles to produce from a short list of new hooks and visual ideas.' },
      { days: 'Through the month', title: 'Production', body: 'Static designs and video ads cut from your footage, UGC or stock. Delivery dates are set in each month\'s brief.' },
      { days: 'Each month', title: 'Review and iterate', body: 'A monthly performance review: what won, why, and what to test next. New versions of what is working come out of your 6 creatives a month.' },
    ],
    priceTable: [
      rowPilot('Not included. The Pilot covers 6 short-form edits, 2 posts, 1 blog, a content audit and a 30-day plan.'),
      rowPresence('Not included. Presence Engine covers short videos, posts, posting and your website.'),
      rowGrowth('Ad creatives included when you run ads: 6 a month (4 static, 2 video), plus 10 short-form edits, 20 social posts, 12 blogs, a weekly call and a weekly audit.'),
      rowCustom('More ad volume than Growth, or a launch, scoped with a fixed price in writing before you pay.'),
    ],
    priceNote: 'Each creative is revised until you would run it, and you keep every file.',
    proof: ['magicbnb'],
    faq: [
      {
        q: 'How much do ad creatives cost?',
        a: `Ad creatives are included in Growth, ${G} a month, month to month, for businesses that run ads. That is 6 ad creatives a month, 4 static and 2 video, plus 10 short-form edits, 10 clips, 2 long-form edits, 20 social posts and 12 blogs. If you need more ad volume or a launch, we quote it in writing before you pay.`,
      },
      {
        q: 'Which platforms do you make ads for?',
        a: 'Meta (Facebook and Instagram), TikTok, Google Display, LinkedIn and Pinterest. Each ad is exported in the specs and aspect ratios its placement needs, so you are not cropping a square ad into a story slot at the last minute or losing the headline under the interface.',
      },
      {
        q: 'How do you deal with creative fatigue?',
        a: 'With new ideas, not new headlines on the same video. Each month we bring fresh angles, make new versions of whatever is performing within your 6 creatives, and replace ads as their results slip. Meta\'s Andromeda update groups near-identical ads together, as our guide on it explains, so genuinely different creative matters more than many small tweaks.',
      },
      {
        q: 'Do I need to send raw footage?',
        a: 'For video ads, footage helps most, though we can also work from stock footage or UGC you already have. For static and motion graphic ads we work from your existing brand assets and product shots. The brief at the start of each month lists exactly what we need from you.',
      },
      {
        q: 'How fast is the turnaround?',
        a: 'Delivery dates are set in each month\'s brief, once we have the assets we need from you. Motion graphic ads and longer video ads take longer than statics, and the brief gives you each date up front. New creative lands through the month, so your account is not left waiting on one tired ad.',
      },
      {
        q: 'Do you run the ads or manage the budget?',
        a: 'No. We make the creative and read the results from your Meta or Google reports to decide what to make next. Your team or your media buyer runs the campaigns and the budget, and we are happy to work alongside whoever does that today.',
      },
      {
        q: 'How many revisions are included?',
        a: 'There is no cap on rounds per creative. We keep revising until it meets the brief and you would run it. A new angle or a different format after you approved the brief counts as a new creative, and we always tell you that before we start work on it.',
      },
      FAQ_CANCEL,
      FAQ_CALL,
    ],
    guides: [
      { slug: 'ad-creative-agency-pricing', anchor: 'What ad creative agencies charge' },
      { slug: 'how-to-choose-an-ad-creative-agency', anchor: 'How to choose an ad creative agency' },
      { slug: 'static-vs-video-ads-how-to-decide', anchor: 'Static or video ads: how to decide' },
      { slug: 'meta-andromeda-explained-2026', anchor: 'Meta Andromeda explained' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // WEBSITES AND FUNNELS
  // ─────────────────────────────────────────────────────────────────────────
  'websites-funnels': {
    title: 'Website and Sales Funnel Design for Founders | EchoPulse',
    metaDescription: `Websites and sales funnels for founders and small businesses, copy included. Fixed price and delivery date in writing. Tune-up included from ${P} a month.`,
    h1: 'Websites and sales funnels for founders and small businesses',
    quickAnswer: [
      'EchoPulse designs, writes and builds websites, landing pages and sales funnels around the one action you want a visitor to take, and tests them on real phones before launch.',
      `It is for founders, coaches and small businesses whose site does not bring enquiries, with a website tune-up included in Presence Engine at ${P} a month and new builds quoted at a fixed price in writing.`,
    ],
    lede: 'Your website is where people decide whether to trust you, so we keep improving it after launch instead of handing it over and disappearing.',
    whoFor: [
      'Founders whose website no longer matches what they sell',
      'Coaches and consultants who need a sales page or funnel that books calls',
      'Small businesses getting visits but no enquiries',
      'Real estate agents who need listing pages and an agent site',
      'Anyone who wants the code and accounts in their own name',
    ],
    notFor: [
      'You want a template site live tomorrow. A proper build takes 1 to 6 weeks.',
      'You want design without copy. We write them together, because the words decide whether a page works.',
      'You have no offer yet. A site cannot sell something that is not defined.',
    ],
    process: [
      { days: 'Day 1', title: 'Free call and scope', body: 'We look at your site and your goal, then send a written scope, fixed price and delivery date before you pay.' },
      { days: 'Week 1', title: 'Wireframe and copy', body: 'We map the visitor journey and the one action that matters, then write the copy and design together.' },
      { days: 'Weeks 1 to 6', title: 'Build and test', body: 'Funnels and landing pages take 1 to 2 weeks, brand sites 3 to 4, custom Next.js builds 4 to 6, tested on real phones.' },
      { days: 'Launch + 14 days', title: 'Free fixes', body: 'Conversion tracking is set up at launch, then 14 days of free fixes. On a monthly plan, we keep tuning the site.' },
    ],
    priceTable: [
      rowPilot('Not included. The Pilot covers content: 6 short-form edits, 2 posts, 1 blog, a content audit and a 30-day plan.'),
      rowPresence('A free website tune-up in month one, then ongoing upgrades, plus pages, Google Business Profile and structured data.'),
      rowGrowth('Your website rebuilt in month one and tuned every month after, plus funnel optimization with conversion tracking.'),
      rowCustom('A new website, funnel or landing page build, with written scope, fixed price and delivery date before you pay.'),
    ],
    priceNote: 'New builds are paid by the milestones in the written scope, and the price only changes if you approve a change.',
    proof: ['magicbnb', 'whites-and-brights'],
    faq: [
      {
        q: 'How much does a website cost?',
        a: `It depends on scope, so every new build is quoted in writing: fixed price, scope and delivery date before you pay, and the price does not change unless you approve a change. For ongoing work instead, Presence Engine at ${P} a month includes a website tune-up in month one and upgrades after, and Growth at ${G} a month includes a full rebuild.`,
      },
      {
        q: 'How long does a website take?',
        a: 'Sales funnels and landing pages take 1 to 2 weeks. Brand websites take 3 to 4 weeks. Custom Next.js builds take 4 to 6 weeks, depending on complexity. The delivery date goes in the written scope before you pay, and days spent waiting on content or approvals from you move it.',
      },
      {
        q: 'Which platforms do you build on?',
        a: 'Next.js for custom builds, plus Framer, Webflow, WordPress, Kajabi, GoHighLevel and ClickFunnels. We recommend one based on speed, how much you want to edit yourself, and the tools you already pay for, and we explain the trade-off in plain words before you choose.',
      },
      {
        q: 'Do you write the copy?',
        a: 'Yes. Every project includes conversion copywriting, written together with the design so the words and the layout point at the same next step. We do not design around placeholder text, and we will not let a good-looking site launch with copy that does not say what you do and who it is for.',
      },
      {
        q: 'Can you redesign my existing site?',
        a: 'Yes, and it is common. We start by looking at what is and is not working on the current site, including where visitors drop off if you have the data, so we keep what works and replace what does not instead of starting from a blank page.',
      },
      {
        q: 'Will I own the website?',
        a: 'Yes, once it is paid in full. We build in accounts you own wherever we can: your domain, hosting and code repository are in your name and paid by you directly. On handover you get the code, documentation and a walkthrough, so any developer can work on it later.',
      },
      {
        q: 'What happens after launch?',
        a: 'Conversion tracking is set up at launch, and you get 14 days of free fixes for anything that does not work as the scope describes. After that you can keep us on Presence Engine or Growth to keep improving the site, hire anyone to extend it, or ask us to quote a change.',
      },
      {
        q: 'How many revisions do I get?',
        a: 'There is no cap on rounds within the agreed scope. We keep refining the copy, layout and flow until you sign off. New pages or features beyond the scope are a change request: we tell you the price and the effect on the date in writing, and nothing is charged until you approve it.',
      },
      FAQ_CALL,
    ],
    guides: [
      { slug: 'what-to-prepare-before-website-redesign', anchor: 'What to prepare before a website redesign' },
      { slug: 'coaching-website-and-funnel-cost-2026', anchor: 'What a coaching website and funnel cost in 2026' },
      { slug: 'every-sales-funnel-explained-2026-coaching-edition', anchor: 'Every sales funnel, explained' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // AUTOMATIONS
  // ─────────────────────────────────────────────────────────────────────────
  automations: {
    title: 'Marketing Automation Services for Founders | EchoPulse',
    metaDescription: `Lead automation for founders: instant replies, follow-up emails, CRM and booking on Make.com, ManyChat or your CRM. Starts with the ${PI} Automation Audit.`,
    h1: 'Marketing automation for founders and small businesses',
    quickAnswer: [
      'EchoPulse builds the automations that answer every enquiry, follow up with every lead and put only qualified people on your calendar, using Make.com, ManyChat, GoHighLevel or your existing CRM.',
      `It is for founders, coaches and small businesses losing leads to slow replies, and it starts with the ${PI} Automation Audit, a one-off at the Pilot price, with full builds quoted at a fixed price in writing.`,
    ],
    lede: 'Automation should give you time back for years, so we build in accounts you own, write every message from your brand brief, and keep the system simple enough to maintain.',
    whoFor: [
      'Founders answering the same DMs and emails by hand every day',
      'Coaches and consultants whose leads go cold before anyone follows up',
      'Small businesses with a CRM nobody keeps up to date',
      'Teams that want enquiries qualified before they reach the calendar',
    ],
    notFor: [
      'You get a handful of enquiries a month. A good email template and a booking link may be all you need, and we will say so.',
      'You have no offer or lead source yet. There is nothing to automate until leads arrive.',
      'You cannot give us an hour to walk through how leads reach you today. The build depends on it.',
    ],
    process: [
      { days: 'Days 1 to 14', title: AUTOMATION_AUDIT.name, body: `${PI}, one-off at the Pilot price. The Audit ${AUTOMATION_AUDIT.scope}.` },
      { days: 'Before the build', title: 'Written scope', body: 'A written scope with the flows, the tools, a fixed price and a delivery date, agreed before any build starts. You keep the Audit plan either way.' },
      { days: '10 to 14 business days', title: 'Build and test', body: 'DM flows, email sequences, CRM pipeline, qualification and booking, tested end to end. A larger build gets its own date in the written scope.' },
      { days: 'Launch + 30 days', title: 'Monitor and tune', body: 'We watch the first 30 days and tune what is underperforming, with 14 days of free fixes after launch.' },
    ],
    priceTable: [
      rowOneOff(AUTOMATION_AUDIT.name, `The ${AUTOMATION_AUDIT.name} ${AUTOMATION_AUDIT.scope}. You keep the plan whether or not you continue.`),
      rowPresence('Not included.'),
      rowGrowth('Funnel optimization with conversion tracking. Full automation builds are scoped separately.'),
      rowCustom('A full automation stack: DM flows, email sequences, CRM, qualification and booking, at a fixed price in writing before you pay.'),
    ],
    priceNote: 'Software subscriptions such as your CRM or Make.com plan sit in your own accounts and are paid by you directly.',
    proof: ['whites-and-brights', 'magicbnb'],
    faq: [
      {
        q: 'How much does marketing automation cost?',
        a: `Start with the ${AUTOMATION_AUDIT.name}, a one-off ${PI} at the Pilot price. It ${AUTOMATION_AUDIT.scope}. A full stack is then quoted at a fixed price, with the scope and delivery date in writing before you pay. The software itself, such as your CRM, is billed to you directly.`,
      },
      {
        q: 'What should I automate first?',
        a: 'Usually the first reply, so every enquiry gets a fast, useful answer even when you are busy. Then follow-up for people who showed interest but did not book, then qualification so only serious leads reach your calendar. The audit puts these in the right order for your business, based on where your leads actually drop.',
      },
      {
        q: 'How long does setup take?',
        a: 'Most full automation stacks are live in 10 to 14 business days from kickoff. A larger build across several platforms with custom integrations gets its own delivery date in the written scope. The Automation Audit puts your first automation live within 14 days, so you see it working before committing to the full stack.',
      },
      {
        q: 'Which tools do you build with?',
        a: 'Make.com, ManyChat, GoHighLevel, ActiveCampaign, HubSpot, Zapier and Airtable, plus whatever CRM you already use. We work with your existing stack wherever we can, because moving a business onto new software is a cost of its own and rarely the first thing to fix.',
      },
      {
        q: 'Will the messages sound robotic?',
        a: 'Not if they are written properly. Every message is written from your brand brief, not pulled from a default template, and we run test conversations end to end before anything goes live, so you read exactly what your leads will receive and can change any of it.',
      },
      {
        q: 'Do I need a large audience for this to be worth it?',
        a: 'No. What matters is that every inbound message gets answered and every interested person gets followed up, and that holds at any size. A small, engaged list usually converts better than a large cold one. If your volume is too low to justify a build, the audit will say so.',
      },
      {
        q: 'Who owns the automations?',
        a: 'You do. We build in your accounts wherever we can, so the CRM, the automation scenarios and the email tool stay in your name and are paid by you directly. On handover you get documentation and a walkthrough, plus 14 days of free fixes after launch.',
      },
      {
        q: 'What if something breaks later?',
        a: 'Platforms change, and automations can break when they do. We watch the first 30 days after launch and fix what we find, and the first 14 days of fixes are free. After that, changes are quoted or billed at a rate we agree with you in advance, and the documentation lets anyone pick it up.',
      },
      FAQ_CALL,
    ],
    guides: [
      { slug: 'what-to-automate-first-small-business', anchor: 'What to automate first in a small business' },
      { slug: 'marketing-automation-cost-for-founders', anchor: 'What marketing automation costs founders' },
      { slug: '5-automations-every-coaching-business-should-set-up-2026', anchor: 'Five automations every coaching business should set up' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // APPS AND SOFTWARE
  // ─────────────────────────────────────────────────────────────────────────
  'apps-software': {
    title: 'Custom Software Development for Small Businesses | EchoPulse',
    metaDescription: `Custom software for small businesses: dashboards, CRMs, client portals and AI tools at a fixed price, code in your GitHub. Start with a ${PI} Build Blueprint.`,
    h1: 'Custom software and apps for small businesses',
    quickAnswer: [
      'EchoPulse designs and builds custom software for small businesses, such as internal dashboards, CRMs, client portals, booking systems and AI assistants, at a fixed price with the code in your own GitHub.',
      `It is for owners whose team works across spreadsheets and rented tools that almost fit, and it starts with the ${PI} ${BUILD_BLUEPRINT.name}: ${BUILD_BLUEPRINT.scope}.`,
    ],
    lede: 'We built one operating system for every Whites & Brights outlet and still look after it, because software is something your business runs on for years, not a one-time delivery.',
    whoFor: [
      'Owners running the business on spreadsheets, WhatsApp and several rented tools',
      'Multi-location businesses that need every branch on one system',
      'Service businesses that want their own client portal or booking flow',
      'Founders with a SaaS idea who need a first working version',
      'Teams that want an AI assistant built on their own prices and processes',
    ],
    notFor: [
      'An off-the-shelf tool already fits your business. We will tell you if it does.',
      'You need it in days. Builds take 2 to 8 weeks depending on scope.',
      'You want to pay in equity. We work for a fixed price.',
      'You want an open-ended hourly contract. We agree a written scope first.',
    ],
    process: [
      { days: 'Day 1', title: 'Free call', body: 'A 15-minute call on where your customers wait and your team loses time, and whether a build is worth it at all.' },
      { days: 'Days 1 to 14', title: BUILD_BLUEPRINT.name, body: `${PI}, one-off at the Pilot price: ${BUILD_BLUEPRINT.scope}.` },
      { days: 'Weeks 2 to 8', title: 'Build in the open', body: 'Working screens you can click every week, and updates shipped from your feedback. An MVP with logins and payments takes 4 to 8 weeks.' },
      { days: 'Launch + 14 days', title: 'Handover', body: 'Code in your GitHub, documentation, a walkthrough and team training, then 14 days of free fixes.' },
    ],
    priceTable: [
      rowOneOff(BUILD_BLUEPRINT.name, `The ${BUILD_BLUEPRINT.name} includes ${BUILD_BLUEPRINT.scope}. You keep the written scope whether or not you continue.`),
      rowPresence('Not included.'),
      rowGrowth('20% off any custom app or software build.'),
      rowCustom('The build itself: fixed price, scope and delivery date in writing before you pay, paid by milestones.'),
    ],
    priceNote: 'The price in the written scope does not change unless you approve a change request.',
    proof: ['whites-and-brights'],
    faq: [
      {
        q: 'How much does custom software cost?',
        a: `It depends on what it has to do, so every build gets a fixed price in writing before you pay, and that price does not change unless you approve a change. The first step is the ${BUILD_BLUEPRINT.name}, a one-off ${PI} at the Pilot price: ${BUILD_BLUEPRINT.scope}. Growth clients, at ${G} a month, get 20% off any build.`,
      },
      {
        q: 'How long does a build take?',
        a: 'Between 2 and 8 weeks, depending on scope. A single dashboard or portal sits at the short end. A product with logins, payments and several types of user, such as a SaaS MVP, takes 4 to 8 weeks. The delivery date goes in the written scope, and you see working screens every week.',
      },
      {
        q: 'What have you built?',
        a: 'For Whites & Brights, a laundry chain in Patna, we built one operating system for every outlet: 13 store screens, a head office panel that sees every outlet live, and Brighty, an assistant that answers staff in Hindi, Hinglish and English. By our estimate with the client, it has saved more than US$3,400 in running costs and losses since launch.',
      },
      {
        q: 'I am not technical. Can I still work with you?',
        a: 'Yes. You only need to know what you want customers to experience and how you want your team to work. We translate that into software and explain decisions in plain words. Most of the people we build for run service businesses, not engineering teams.',
      },
      {
        q: 'Will I own the code?',
        a: 'Yes, once the build is paid in full. The project lives in your own GitHub account, your hosting and accounts are in your name, and on handover you get documentation and a walkthrough. Any developer can extend it later, and you never pay us for access to your own product.',
      },
      {
        q: 'Why not use an off-the-shelf tool instead?',
        a: 'Often you should, and we will say so. Custom makes sense when your team bends its work around tools that almost fit, when you pay for several subscriptions to do one job, or when the way you serve customers is what sets you apart. The Blueprint is where we check that honestly before you commit to a build.',
      },
      {
        q: 'What can an AI tool do for a small business?',
        a: 'Practical work: an assistant that answers staff or customer questions from your own price list and policies, drafts replies your team edits and sends, or sorts incoming enquiries so the serious ones reach you first. Brighty, built for Whites & Brights, runs on the shop\'s own PC with no monthly AI fees.',
      },
      {
        q: 'What if something breaks after launch?',
        a: 'Every build includes 14 days of free fixes after launch. After that you can hand the codebase to any developer, or ask us to quote changes in writing. The code is documented so a new engineer can pick it up quickly, and the hosting and accounts are already in your name.',
      },
      {
        q: 'Why a small team instead of a large dev agency?',
        a: 'You talk to the people building it. Lakshya Soni, the founder, leads the build and Shaurya leads design, with a small team around them and no account managers in between. Feedback goes straight to the person making the change, and the price and date are fixed in writing before work starts.',
      },
      {
        q: 'Do you take equity instead of cash?',
        a: 'No. A fixed price keeps the relationship simple: your equity stays yours, and our job is to ship working software on the date in the scope, not to negotiate a share of your company. If cash is the constraint, the Blueprint can scope a smaller first version.',
      },
      FAQ_CALL,
    ],
    guides: [
      { slug: 'validate-your-offer-before-you-build-it', anchor: 'Validate your offer before you build it' },
      { slug: 'what-to-automate-first-small-business', anchor: 'What to automate first in a small business' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // SEO AND AI SEARCH (AEO)
  // ─────────────────────────────────────────────────────────────────────────
  'seo-aeo': {
    title: 'SEO and AI Search Services for Founders | EchoPulse',
    metaDescription: `SEO and AI search for founders: pages, structured data and sourced blogs so Google and ChatGPT can find you. From ${P} a month. See the MagicBNB numbers.`,
    h1: 'SEO and AI search services for founders and business owners',
    quickAnswer: [
      'SEO and AI search, also called AEO, is the work of getting your site shown in Google results and quoted in answers from tools like ChatGPT, through clear pages, structured data and sourced content.',
      `It is for founders, business owners, coaches and agents with a real offer who want buyers to find them over the long run, starting at ${P} a month on Presence Engine, with blogs on Growth at ${G} a month.`,
    ],
    lede: 'Search is slow and it compounds, so we go over the numbers with you, every week on Presence Engine, and keep improving the pages that are closest to page one.',
    whoFor: [
      'Founders and service businesses whose buyers research on Google or ChatGPT before they call',
      'Local businesses that need a Google Business Profile that matches their site',
      'Sites that are live but barely shown in search',
      'Teams that want sourced content rather than volume',
    ],
    notFor: [
      'You need customers this month. Search takes months.',
      'You have no product or offer yet.',
      'You want a guaranteed position. Nobody outside Google controls rankings.',
      'You want AI citation counts promised. We do not publish or promise them.',
    ],
    process: [
      { days: 'Week 1', title: 'Look at what is there', body: 'We read your site, your Search Console data if you have it and the questions your buyers search, then send a list of what to fix first.' },
      { days: 'Month 1', title: 'Fix the pages', body: 'On Presence Engine: titles, structured data, your Google Business Profile and a website tune-up. On Growth: your website rebuilt in month one.' },
      { days: 'Every month', title: 'Publish sourced content', body: 'On Growth, 12 long-form SEO blogs a month on the questions your buyers ask, each edited by a person.' },
      { days: 'Every week', title: 'Read the numbers', body: 'Impressions, clicks and positions on the weekly Presence Engine call, or on the weekly call and weekly audit on Growth, to decide what to edit next.' },
    ],
    priceTable: [
      rowPilot('1 sourced SEO blog, plus a content audit and a 30-day plan.'),
      rowPresence('Pages, Google Business Profile and structured data so you show up on Google and ChatGPT, plus a website tune-up in month one. No blogs.'),
      rowGrowth('A full audit in month one of your site, Google profile and what AI tools say about you, then 12 long-form SEO blogs a month, the website rebuilt and tuned monthly, funnel tracking, and a call and an audit every week.'),
      rowCustom('More content than Growth, or a site build alongside, scoped with a fixed price in writing first.'),
    ],
    priceNote: 'We commit to the work, not to a ranking or a citation count.',
    proof: ['magicbnb'],
    faq: [
      {
        q: 'What is AEO?',
        a: 'AEO, answer engine optimization, means making your pages easy for AI tools such as ChatGPT, Perplexity and Google\'s AI answers to read and quote. In practice it overlaps heavily with SEO: a clear definition near the top, question headings, short sourced answers, structured data, and a site search engines already trust.',
      },
      {
        q: 'What is the MagicBNB result?',
        a: 'Daily Google impressions for magicbnb.io went from 5.8 in April 2026 to 4,803 in 1 to 16 November 2026. That is impressions, not sales. It came from the whole marketing system, not search work alone, and it is one client, so do not read it as typical. The case study shows the Search Console export.',
      },
      {
        q: 'What is still not working on that account?',
        a: 'The click-through rate was still 0.44 percent from 18 August to 16 November 2026, conversions are few, a broken inbound link still sends visitors to a 404, and some pages compete with each other for the same query. The case study lists each one next to what worked.',
      },
      {
        q: 'Do you guarantee rankings or AI citations?',
        a: 'No. Nobody outside Google controls rankings, and we do not publish AI citation counts. We commit to the work: the pages, the structured data, the sourced blogs and the regular review of your numbers, and we show you exactly what changed each month.',
      },
      {
        q: 'What do I get at each price?',
        a: `Presence Engine, ${P} a month, covers your pages, Google Business Profile and structured data, with a website tune-up and no blogs. Growth, ${G} a month, includes 12 SEO blogs a month, the month-one AI search audit, the website rebuilt in month one and tuned monthly, funnel tracking, and a call and an audit every week. Both are month to month.`,
      },
      {
        q: 'How long does SEO take to work?',
        a: 'Months. New and changed pages take time to be crawled, tested and trusted, and competitive keywords take longer than long questions. Plan for the long run and judge progress month by month, by impressions and positions first, then clicks and enquiries as pages climb.',
      },
      {
        q: 'Do I need blogs to rank?',
        a: 'Not always. For many small businesses the first gains come from fixing the pages you have, the structured data and the Google Business Profile, which Presence Engine covers. Blogs help when your buyers ask many questions before they buy, and Growth includes 12 a month.',
      },
      {
        q: 'Who is this not for?',
        a: 'Anyone who needs customers this month, since search takes months. Sites with no product or offer yet. Anyone who wants a guaranteed position. And a very small site that mainly needs to look credible, where the Pilot, with its content audit and 30-day plan, is a better first step than a monthly plan.',
      },
      FAQ_CANCEL,
      FAQ_CALL,
    ],
    guides: [
      { slug: 'how-to-get-cited-by-chatgpt', anchor: 'How to get cited by ChatGPT' },
      { slug: 'local-seo-pricing-for-service-businesses', anchor: 'Local SEO pricing for service businesses' },
      { slug: 'google-business-profile-setup-checklist', anchor: 'Google Business Profile setup checklist' },
      { slug: 'local-seo-ranking-factors-evidence', anchor: 'Local SEO ranking factors, with evidence' },
    ],
  },
};
