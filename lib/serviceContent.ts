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
 * Proof only from the published case studies: MagicBNB, Whites & Brights and
 * Working With God (a website rebuild, so it stands behind websites-funnels).
 */

import { CHANNEL, COURSE_SPRINT, FREE_SAMPLE, PILOT, PRESENCE, GROWTH, FULL_SYSTEM } from './pricing';

export type ProofKey = 'magicbnb' | 'whites-and-brights' | 'working-with-god';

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
  q: 'Am I locked into a contract with EchoPulse?',
  a: 'No. The free sample and the Pilot carry no commitment, and nothing recurs after the Pilot. Presence Engine and Growth are month to month with no minimum term. The cancellation terms are on the pricing page. You keep everything we made for you.',
};
const FAQ_CALL = {
  q: 'What happens on the free 15-minute call with EchoPulse?',
  a: 'You get 15 minutes with Lakshya Soni, the founder. Lakshya looks at your site and your last few posts, and you get the first three things to fix. You do not need anything prepared, and you keep those three fixes whether or not you hire us.',
};

export const serviceContent: Record<string, ServiceContent> = {
  // ─────────────────────────────────────────────────────────────────────────
  // HUB: /services
  // ─────────────────────────────────────────────────────────────────────────
  hub: {
    // Read by app/services/page.tsx for the <title>, description and H1.
    title: 'Content Marketing Agency for Founders | EchoPulse Media',
    metaDescription: 'Done-for-you content marketing for founders and business owners: video editing, LinkedIn posts, SEO blogs, websites and AI search. Run by Lakshya Soni.',
    h1: 'Done-for-you content marketing for founders',
    quickAnswer: [
      'EchoPulse Media is a done-for-you content marketing and growth partner for founders, business owners, business coaches and real estate agents, founded by Lakshya Soni in 2025.',
      `It makes your videos, posts and blogs, runs your website, builds automations and software, and gets you found on Google and in AI answers, starting with 2 free edited videos, then a ${PI} 14-day Pilot or ${P} a month.`,
    ],
    lede: 'For founders, business owners, coaches and real estate agents who want their content, website and search handled. You work directly with Lakshya, the founder.',
    whoFor: [],
    notFor: [],
    process: [
      { days: 'Day 1', title: 'A free 15-minute call', body: 'You talk to Lakshya, the founder, who looks at your site and recent posts. You get the first three things to fix.' },
      { days: 'Days 1 to 14', title: 'The Pilot', body: 'A recorded 60-minute strategy session and brand brief, then 6 short-form edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan. No monthly plan unless you choose one.' },
      { days: 'Every week after', title: 'Presence Engine', body: 'A 20 to 30 minute call each week to plan, go over the numbers and decide what to improve. We make and post the work, and reply within 3 hours in the workday.' },
    ],
    priceTable: [
      rowFree('2 short-form videos edited from footage you already have, back within 48 hours. You keep the files.'),
      rowPilot('Strategy session and brand brief, 6 short-form edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan.'),
      rowPresence('A weekly call, 8 to 9 short videos, 8 posts and 2 SEO blogs a month, posting done for you, a website tune-up and search basics.'),
      rowGrowth('20 social posts, 12 SEO blogs, 10 short-form edits plus 10 clips and 2 long-form edits, a website rebuild, a call and an audit every week, and ad creatives if you run ads.'),
      rowCustom('More volume, a launch, or a website, automation or software build, with scope, price and delivery date in writing.'),
    ],
    priceNote: 'Prices are flat in US dollars worldwide. Monthly plans are month to month, and builds are fixed price in writing before you pay.',
    proof: ['magicbnb', 'whites-and-brights'],
    faq: [
      {
        q: 'What services does EchoPulse offer?',
        a: 'EchoPulse offers video editing, LinkedIn ghostwriting, blog writing, ad creatives, websites and funnels, SEO and AI search, automations and custom software. Personal branding brings the posts, video, website and search work together for one founder. Most clients start with content and their website, and add the rest only when it earns its place.',
      },
      {
        q: 'How much does EchoPulse cost?',
        a: `It starts free with 2 edited videos, then a ${PI} 14-day Pilot, then Presence Engine at ${P} a month or Growth at ${G} a month, both month to month. Websites, automations and software builds get a fixed price, scope and delivery date in writing before you pay anything.`,
      },
      {
        q: 'Why work with EchoPulse instead of a bigger agency?',
        a: 'Because you work directly with Lakshya Soni, the founder, not an account manager. Lakshya takes your calls, and on Presence Engine and Growth you talk every week. Prices are published, scope is in writing, and the work is planned around what your buyers need to see, month after month.',
      },
      {
        q: 'Where should I start with EchoPulse?',
        a: 'With the free 15-minute call, or the free sample if you have footage and would rather see the work first. The Pilot is the next step: 14 days of real work on your brand for a one-off fee, with no monthly plan unless you choose one afterwards. Everything made in the Pilot is yours to keep.',
      },
      {
        q: 'Can I buy one EchoPulse service on its own?',
        a: `Yes. Websites, automations and software are quoted as standalone builds, and automations and software can start with the ${AUTOMATION_AUDIT.name} or the ${BUILD_BLUEPRINT.name}, each a one-off at the Pilot price. Content services sit inside the plans: Presence Engine covers short videos, posts, 2 SEO blogs a month, posting and your website, and Growth raises that to 12 SEO blogs a month and adds long-form edits, a weekly audit and ad creatives if you run ads. Each service page shows what every plan includes.`,
      },
      {
        q: 'Do you edit YouTube videos and online courses?',
        a: `Yes. The ${CHANNEL.name} plan is ${CHANNEL.priceLabel} a month, month to month: 5 long-form YouTube edits, 20 Shorts cut from them and a thumbnail for every long-form video. The ${COURSE_SPRINT.name} is ${COURSE_SPRINT.priceLabel} fixed, about 3 weeks, and turns your recordings or YouTube videos into a finished mini course of 4 to 6 lessons plus a welcome lesson. Both have their own pages, linked from the content services above.`,
      },
      FAQ_CANCEL,
      {
        q: 'Who owns the work EchoPulse makes?',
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
    title: 'Personal Branding Services for Founders | EchoPulse',
    metaDescription: `Personal branding for founders and business owners: LinkedIn posts, short videos and your website, made and posted for you. 2 free edits, then from ${PI}.`,
    h1: 'Personal branding for founders, done for you',
    quickAnswer: [
      'Personal branding is shaping what people find when they look you up: your posts, short videos, website and Google results, planned together and published for you.',
      `It is for founders, business owners, business coaches and real estate agents, and it starts with 2 free edited videos, then a ${PI} 14-day Pilot or ${P} a month.`,
    ],
    lede: 'Your posts, short videos, website and Google results, planned together and posted for you. You work directly with Lakshya, the founder, and talk every week on a monthly plan.',
    whoFor: [
      'Founders whose buyers, investors or hires look them up before saying yes',
      'Business coaches and consultants whose name is the business',
      'Real estate agents who want to be the first name a local buyer or seller trusts',
      'Business owners who want posts, videos and website to tell one story',
      'Anyone who wants one person to call, not an account team',
    ],
    notFor: [
      'You need leads this month. A reputation builds over months, and we commit to the work, not to followers or revenue.',
      'You want press placements, media training or speaking bookings. We do content, your website and search, not PR.',
      'You will not talk, record or review anything. The content starts from you.',
      'You want someone to invent your opinions. We sharpen what you think. We do not supply a point of view.',
    ],
    process: [
      { days: 'Within 48 hours', title: 'See the work first', body: 'Send footage you already have. Get 2 edited videos back, free, and you keep the files.' },
      { days: 'Days 1 to 14', title: `${PILOT.name}, ${PI} one-off`, body: 'A recorded 60-minute strategy session and brand brief, then 6 short-form edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan.' },
      { days: 'Month 1', title: 'Foundations', body: 'On Presence Engine: a content calendar, a weekly shot list, help filming, and a free website tune-up so your site says what your posts say.' },
      { days: 'Every week', title: 'The weekly call', body: 'On Presence Engine, 20 to 30 minutes with Lakshya to plan the week, go over the numbers and decide what to improve. We schedule and post every piece you approve.' },
    ],
    priceTable: [
      rowFree('2 short-form videos edited from footage you already have, back within 48 hours. You keep the files.'),
      rowPilot('Recorded strategy session and brand brief, 6 short-form edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan.'),
      rowPresence('A weekly call, 8 to 9 short videos, 8 photo or carousel posts and 2 SEO blogs a month, posting done for you, a website tune-up, and pages and a Google Business Profile so you show up on Google and in AI answers.'),
      rowGrowth('20 social posts, 12 SEO blogs, 10 short-form edits plus 10 clips and 2 long-form edits, a website rebuild, a call and an audit every week, and ad creatives if you run ads.'),
      rowCustom('More volume, a launch, or a website or app build alongside, with scope, price and delivery date in writing before you pay.'),
    ],
    priceNote: 'Monthly plans are month to month, and you keep everything we make whether or not you continue.',
    proof: ['magicbnb', 'whites-and-brights'],
    faq: [
      {
        q: 'What does a personal branding service actually do?',
        a: 'It plans, makes and publishes the content that shapes what people find when they look you up. With us that means LinkedIn posts and carousels written from your own stories, short videos edited from footage you record, a website that matches, and pages and a Google profile that help you show up in search and AI answers.',
      },
      {
        q: 'How much does personal branding cost?',
        a: `The first 2 edited videos are free. The Pilot is ${PI} for 14 days, one-off. Presence Engine is ${P} a month for a weekly call, 8 to 9 short videos, 8 posts, 2 SEO blogs, posting and a website tune-up. Growth is ${G} a month with 12 SEO blogs, 20 social posts and a website rebuild, with a call and an audit every week. Bigger scopes are quoted in writing first.`,
      },
      {
        q: 'How long does personal branding take to work?',
        a: 'Expect months, not weeks. Month one sets up your brief, your website and your calendar. The months after build a record of consistent, specific posts and videos that people can find and check. We read the numbers on the weekly call and adjust. We do not promise followers or leads, because nobody honest can.',
      },
      {
        q: 'What do I need to do for personal branding?',
        a: 'Show up and approve. Talk to Lakshya on the strategy session and the weekly call, record short clips on your phone from the weekly shot list, and approve each piece before it goes out. We do the planning, editing, writing, scheduling and posting. Expect to give a few hours a month, more in month one.',
      },
      {
        q: 'Do I have to be on camera for personal branding?',
        a: 'No. Posts can come entirely from what you tell us on calls. Short video is a large part of Presence Engine, so it helps if you will record on a phone, and the weekly shot list tells you what to film. If you would rather not appear on camera, we work out the right mix with you on the first call.',
      },
      {
        q: 'Will a personal branding service sound like me?',
        a: 'They should, because everything starts from your own words: the recorded strategy session and brand brief, and the weekly call on Presence Engine and Growth. A person edits every piece, and nothing is posted until you approve it. Expect more notes on the first few pieces while we learn your voice, and fewer after that.',
      },
      {
        q: 'Do I own the personal branding content you make?',
        a: 'Yes. You keep every video, post and brief we make for you, whether or not you continue. Your accounts stay yours too. If we post for you, we use access you grant and you can remove it at any time.',
      },
      {
        q: 'Should I hire an agency, a freelancer or use AI for personal branding?',
        a: 'Hire a team if you want the whole picture handled, because a freelancer or an AI tool gives you posts or clips. We run the whole picture people see: posts, short videos, your website and how you show up on Google and in AI answers, planned together so they say the same thing. A person reviews every piece, and Lakshya is on your calls.',
      },
      {
        q: 'Does a personal branding service include PR or press features?',
        a: 'No. We do content, your website and search visibility. We do not sell press placements, media training or speaking bookings. If you need PR, hire a PR firm. We are happy to work alongside one, so your posts and website back up the coverage when people look you up afterwards.',
      },
      {
        q: 'What personal branding results has EchoPulse gotten?',
        a: 'Two published case studies, MagicBNB and Whites & Brights. MagicBNB, where the work included founder content on Instagram and LinkedIn: daily Google impressions went from 5.8 in April 2026 to 4,803 in 1 to 16 November 2026, one client and not typical. Whites & Brights: one operating system for every outlet plus its website and content, more than US$3,400 saved, by our estimate with the client.',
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
    // 7 Dec 2026 ranking diagnosis: the old title "Video Editing for Founders"
    // was word for word the title of /founders/video-editing, so the two pages
    // competed for one query. This page now owns the head term "video editing
    // services"; the niche page keeps "for founders".
    title: 'Video Editing Services, 2 Free Edits in 48 Hours | EchoPulse',
    metaDescription: `Video editing for founders, coaches and agents: Reels, Shorts, YouTube and podcast edits with captions and hooks. 2 free edits in 48 hours, then from ${PI}.`,
    h1: 'Video editing services, 2 free edits in 48 hours',
    quickAnswer: [
      'Our video editing service cuts your raw footage into finished Reels, TikToks, Shorts, YouTube videos, podcast episodes and listing tours, with captions, hooks, pacing and music done.',
      `It is for founders, business owners, coaches and real estate agents who already record, and it starts with 2 free edits back in 48 hours, then a ${PI} Pilot or ${P} a month.`,
    ],
    lede: 'For founders, coaches and real estate agents who record but never get to the editing. Send footage, get short-form edits back in 48 hours, and work directly with Lakshya.',
    whoFor: [
      'Founders who record talks, podcasts or talking-head clips and never get to editing them',
      'Business coaches and course creators who need short clips and module edits on a steady schedule',
      'Real estate agents and property teams who need listing reels cut for each platform',
      'Business owners who want 8 to 9 short videos a month without hiring an in-house editor',
      'Anyone who wants to judge the editing on their own footage before paying',
    ],
    notFor: [
      'You have no footage and will not record, even on a phone. Editing needs raw material.',
      'You need someone to run your ad spend. We make video and ad creative. We do not manage campaigns.',
      'You need 24-hour turnaround every week. Standard is 48 hours on short-form edits.',
    ],
    process: [
      { days: 'Day 0', title: 'Send footage', body: 'Upload to a shared Google Drive or Dropbox folder with a two-line brief on the goal. Phone footage is fine. The free sample starts here too.' },
      { days: 'Within 48 hours', title: 'Short-form edits back', body: 'Captions, hooks, pacing, music and color, exported for each platform you post to. Long-form takes longer, depending on length.' },
      { days: 'Days 1 to 14', title: `${PILOT.name}, ${PI} one-off`, body: '6 short-form edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan, after a recorded 60-minute strategy session.' },
      { days: 'Every week', title: 'Presence Engine', body: 'A weekly call and shot list, help filming, 8 to 9 edits a month plus up to 5 extra clips, scheduled and posted for you.' },
    ],
    priceTable: [
      rowFree('2 short-form videos edited from footage you already have, back within 48 hours. You keep the files.'),
      rowPilot('6 short-form video edits with a 48-hour turnaround, plus 2 posts, 1 blog, a content audit and a 30-day plan.'),
      rowPresence('8 to 9 short-form videos a month, up to 5 extra clips from footage you have, a weekly shot list, help filming and posting.'),
      rowGrowth('10 short-form edits, 10 clips and 2 long-form edits (YouTube or podcast) a month, alongside every other channel.'),
      rowCustom('Podcast or YouTube editing at volume, course modules and launch content, with a fixed price in writing first.'),
    ],
    priceNote: 'Every edit is re-done until you would ship it under your own name, and you keep every file.',
    proof: ['magicbnb'],
    faq: [
      {
        q: 'How much does video editing cost?',
        a: `The first 2 edits are free. The Pilot is ${PI} for 14 days, one-off, and includes 6 short-form edits. Presence Engine is ${P} a month for 8 to 9 short videos plus up to 5 extra clips. Growth is ${G} a month for 10 short-form edits, 10 clips and 2 long-form edits, plus content, website and search. Larger volumes are quoted in writing before you pay.`,
      },
      {
        q: 'How long does video editing take?',
        a: 'Short-form edits come back within 48 hours of us receiving the footage, on the free sample, the Pilot and Presence Engine. Long-form takes longer and depends on the length of the video. If a launch or a listing date depends on it, say so on the call and we will tell you honestly whether faster is possible that week.',
      },
      {
        q: 'What do I need to do for video editing?',
        a: 'Send footage and a two-line brief: what the video is for, who it is for, and anything to keep or cut. Phone footage is fine. Review the edit and send notes. That is all. On Presence Engine, the weekly shot list tells you what to film, so you know before you press record.',
      },
      {
        q: 'What kinds of video does EchoPulse edit?',
        a: 'Reels, TikToks, YouTube Shorts, YouTube long-form, podcast episodes and highlight clips, course modules, LinkedIn video, talking-head founder content, and listing tours. Each one is cut for where it will be posted, with the right aspect ratio, captions and export settings, not one master file squeezed into every slot.',
      },
      {
        q: 'What if I do not like a video edit?',
        a: 'Tell us what to change and we re-do it. There is no cap on rounds. Each edit is redone until you would post it under your own name. A new brief after you approved, or new footage, counts as new work, and we say so before starting. Most people send fewer notes after the first few edits.',
      },
      {
        q: 'Do I own the edited videos?',
        a: 'Yes. You keep every file we make, whether or not you continue, including the 2 free edits. We send a master file plus exports for each platform you post to. Your raw footage stays yours too, and we do not reuse it for anyone else. You can ask us to delete it when you leave.',
      },
      {
        q: 'Should I hire an agency, a freelancer or use AI for video editing?',
        a: 'Hire an editing team if you want edits that improve month after month, because a freelancer or an AI clipping tool gives you a cut. We start from your brief and your audience, choose the hook, pacing, captions and music for each platform, and a person checks every edit. The team keeps your style on file, and Lakshya is on your calls, so edits improve month after month.',
      },
      {
        q: 'Can I try video editing before paying anything?',
        a: 'Yes. Send footage you already have, such as a talk, a podcast, a listing tour or a phone clip, and get 2 edited short videos back within 48 hours. There is nothing to pay, and you keep the files whether or not you hire us afterwards.',
      },
      {
        q: 'Who edits my videos at EchoPulse?',
        a: 'Lakshya Soni, the founder, takes the calls and reviews the work. Shaurya leads design, and a small team edits against your brief. You are not passed to an account manager, so the person on your call answers for the result. On Presence Engine, replies come within 3 hours in the workday.',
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
    // 7 Dec 2026 ranking diagnosis: "LinkedIn Ghostwriting Services for
    // Founders" competed with /founders/linkedin-ghostwriting ("LinkedIn
    // Ghostwriting for Founders"). This page owns "LinkedIn ghostwriting
    // services"; the niche page keeps "for founders".
    title: 'LinkedIn Ghostwriting Services in Your Own Voice | EchoPulse',
    metaDescription: `LinkedIn ghostwriting for founders and business owners, written from your own recorded words so it sounds like you. You approve every post. From ${PI}.`,
    h1: 'LinkedIn ghostwriting that sounds like you',
    quickAnswer: [
      'LinkedIn ghostwriting means someone else writes the posts and carousels published under your name, and we write ours from your own recorded words, with your approval on every post.',
      `It is for founders, business owners and business coaches with real opinions and stories but no time to write, and it starts with the ${PI} 14-day Pilot (2 posts) or ${P} a month for 8 posts.`,
    ],
    lede: 'For founders, coaches and business owners with real opinions and no time to write. We write from your own recorded words, you approve every post, and you work directly with Lakshya.',
    whoFor: [
      'Founders whose buyers check LinkedIn before they reply to an email',
      'Business coaches, consultants and B2B owners with opinions and client stories and no time to write',
      'Real estate agents who want to be known for their market, not just their listings',
      'Anyone who tried AI tools and got posts that did not sound like them',
    ],
    notFor: [
      'You want posts published without reading them. Nothing goes out until you approve it.',
      'You want someone to invent your opinions. We write down and sharpen what you think.',
      'You need leads this month. A reputation on LinkedIn builds over months, and we do not promise followers or leads.',
      'You want engagement pods, bought followers or automated comments. We do not do them.',
    ],
    process: [
      { days: 'Day 1', title: 'Strategy session', body: 'On the Pilot or Growth, a recorded 60-minute session on your offer, your buyers and your stories, written up as a brand brief you keep. On Presence Engine and Growth, posts are also planned on the weekly call.' },
      { days: 'Days 1 to 14', title: `${PILOT.name}, ${PI} one-off`, body: '2 posts or carousels in your voice, plus 6 short-form edits, 1 sourced blog, a content audit and a 30-day plan.' },
      { days: 'Each month', title: 'A calendar you approve', body: 'A monthly content calendar built from what you told us and the questions your buyers ask. You approve the plan before we write.' },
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
        q: 'How much does LinkedIn ghostwriting cost?',
        a: `The Pilot is ${PI} for 14 days, one-off, and includes 2 posts or carousels written after a recorded strategy session. Presence Engine is ${P} a month for 8 photo or carousel posts, 8 to 9 short videos, 2 SEO blogs and a weekly call. Growth is ${G} a month for 20 social posts plus blogs, video and your website. Prices are fixed and published.`,
      },
      {
        q: 'How many LinkedIn posts do I get a month?',
        a: 'Presence Engine includes 8 photo or carousel posts a month. Growth includes 20 social posts a month across the platforms your buyers use. Carousels count toward those totals. The Pilot includes 2 posts over 14 days, so you can read the writing before choosing a monthly plan.',
      },
      {
        q: 'What do I need to do for LinkedIn ghostwriting?',
        a: 'Talk to us, then approve. You give us the strategy session on the Pilot or Growth, or a weekly call on Presence Engine and Growth. We turn what you say into drafts. You read each draft and reply with changes or a yes. Expect about an hour in month one and a short call each week after.',
      },
      {
        q: 'Will ghostwritten LinkedIn posts sound like me?',
        a: 'They should, because every post starts from your own words, recorded on the strategy session or the weekly call, so the stories and phrases are ones you have used. A person edits every draft and removes the usual AI tells, and you approve each post. Expect more edits on the first few posts while we learn how you talk.',
      },
      {
        q: 'What if I do not like a LinkedIn draft?',
        a: 'Tell us what is off and we rewrite it. There is no cap on revision rounds. We rewrite until you would post it under your own name. Nothing is scheduled or posted until you approve it, so a draft you dislike never goes out.',
      },
      {
        q: 'Do I own my LinkedIn posts and account?',
        a: 'Yes. The account stays yours, and so does everything we write for it, whether or not you continue. To post for you on Presence Engine we use access you grant and can remove at any time. If you would rather post yourself, we send approved posts and images ready to paste.',
      },
      {
        q: 'Should I hire an agency, a freelancer or use AI for LinkedIn ghostwriting?',
        a: 'Hire a team if you want posts that sound like you and fit your wider brand, because a freelance writer usually sends text, and an AI tool writes from a prompt. We write from your recorded words, a person edits every draft, and the posts sit alongside your short videos and website. On Presence Engine you talk to Lakshya, the founder, every week about what is working.',
      },
      {
        q: 'Will people know someone else writes my LinkedIn posts?',
        a: 'Only if you tell them, and many founders do. The ideas, stories and opinions are yours, taken from your recorded calls. We shape them into posts. Because you approve every post, nothing goes out under your name that you would not say yourself in a meeting.',
      },
      {
        q: 'Does LinkedIn ghostwriting guarantee followers or leads?',
        a: 'No. Nobody honest can. We commit to what we control: the number of posts, the quality bar, your approval before anything goes out, and a weekly look at the numbers on Presence Engine and Growth. A reputation on LinkedIn builds over months of consistent, specific posts.',
      },
      {
        q: 'Who writes the LinkedIn posts at EchoPulse?',
        a: 'Lakshya Soni, the founder, leads your account and takes the calls. A small team writes and edits against your brief, and Shaurya, our design lead, handles carousels and visuals. AI helps with transcription and first outlines. A person writes and reviews the final version of every post.',
      },
      FAQ_CANCEL,
      FAQ_CALL,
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
    title: 'SEO Blog Writing Service for Business Owners | EchoPulse',
    metaDescription: `SEO blog writing for founders, coaches and agents: sourced posts of 1,500 to 2,500 words, edited by a person. 2 a month on ${PRESENCE.name}, 12 on ${GROWTH.name}.`,
    h1: 'SEO blog writing, sourced and done for you',
    quickAnswer: [
      'EchoPulse writes long-form blog posts that answer the questions your buyers type into Google and ask ChatGPT, with a working source link on every statistic and a person editing every draft.',
      `It is for founders, business owners, business coaches and real estate agents, starting with 1 blog in the ${PI} Pilot, then 2 blogs a month on Presence Engine at ${P} a month, or 12 a month on Growth at ${G} a month.`,
    ],
    lede: 'For founders, coaches and business owners whose buyers research before they call. We write sourced long-form posts that answer their questions, and you work directly with Lakshya.',
    whoFor: [
      'Founders and business owners whose buyers research for weeks before they call',
      'Business coaches and consultants who want to be found by people searching for help',
      'Real estate agents who want local searches and AI answers to name them',
      'Anyone who tried generic AI posts and does not want to put their name on them',
    ],
    notFor: [
      'You need sales this month. Search content usually takes months to pay off.',
      'You want dozens of short posts. We write fewer, longer, sourced posts.',
      'You have no offer yet. Write about the offer once it exists.',
      'You want a guaranteed ranking. Nobody outside Google controls that.',
    ],
    process: [
      { days: 'Day 1', title: 'Strategy session', body: 'A recorded 60-minute session on your offer, your buyers and where you know more than anyone else. We list the questions your buyers search.' },
      { days: 'Days 1 to 14', title: 'Pilot blog', body: 'On the Pilot you get 1 long-form SEO blog of about 1,500 words, sourced, plus a content audit and a 30-day plan.' },
      { days: 'Each month on Growth', title: 'Outline, then draft', body: 'You approve each outline before research starts. Then 12 posts a month arrive, 1,500 to 2,500 words each, with title, meta description and slug.' },
      { days: 'Every week on Growth', title: 'Check and adjust', body: 'A weekly call and audit: what is ranking, what to refresh and what to write next. Month one also checks what ChatGPT, Claude, Gemini and Perplexity say about you.' },
    ],
    priceTable: [
      rowPilot('1 long-form SEO blog (1,500 words, sourced), plus a content audit and a 30-day plan.'),
      rowPresence('2 SEO blogs a month of about 1,500 words, sourced, alongside your videos, posts, pages and Google Business Profile.'),
      rowGrowth('12 long-form SEO blogs a month (1,500 to 2,500 words, sourced), a weekly call and audit, plus your content, website and AI search handled.'),
      rowCustom('More posts than Growth, or a launch, scoped with a fixed price in writing before you pay.'),
    ],
    priceNote: 'Every statistic carries a working source link, and nothing is delivered until you approve the outline and read the draft.',
    proof: ['magicbnb'],
    faq: [
      {
        q: 'How much does blog writing cost?',
        a: `Blogs come inside plans, not per post: 2 a month on Presence Engine at ${P} a month, or 12 a month on Growth at ${G} a month. Presence Engine posts run about 1,500 words and Growth posts 1,500 to 2,500, alongside your other content and website. The ${PI} Pilot, one-off, includes 1 sourced blog. Larger volumes are quoted in writing.`,
      },
      {
        q: 'How long are SEO blog posts?',
        a: 'Growth posts run 1,500 to 2,500 words and the Pilot blog is about 1,500. The length follows the question. A narrow question gets a short, direct post. A comparison or guide runs longer. We do not pad a post to reach a word count, because readers and search engines both notice.',
      },
      {
        q: 'What do I need to do for blog writing?',
        a: 'Three things. Join the 60-minute strategy session at the start, approve each outline before we research, and read each draft before it is final. Expect more changes on the first few posts. Once the brief is settled and we know your stories and examples, it takes very little of your time.',
      },
      {
        q: 'Who picks the blog topics?',
        a: 'We propose them from your brief, the questions your buyers type into Google, and your Search Console data if you have it. You approve every outline before we research or write, so no post arrives on a topic or angle you would not stand behind under your own name.',
      },
      {
        q: 'Does EchoPulse use AI to write blogs?',
        a: 'AI helps with research and first outlines. A person writes and edits the final draft, checks every statistic against a working source, and cuts the phrases that make posts read as machine-written. If a number cannot be sourced, it comes out of the post instead of going in unsupported.',
      },
      {
        q: 'Should I hire an agency, a freelancer or use AI for blog writing?',
        a: 'Hire a team if you want blogs planned for the long run and tied to your site, because a freelancer sends text and an AI tool sends a draft. We start from your brand brief, plan topics for the long run, source every statistic, and check the results every week on Growth. On Growth the same team also handles your site, your content and your AI search, so the blogs have somewhere to send people.',
      },
      {
        q: 'Will SEO blogs rank on Google or show up in ChatGPT?',
        a: 'Nobody can promise a ranking or a citation, and we do not. We write for what search engines and AI tools lift: a direct answer near the top, question headings and sourced facts. The MagicBNB case study is our published example, with the Search Console numbers and the problems still open. To see where your own site stands first, ask for the free audit at /free-audit.',
      },
      {
        q: 'How long until blogs bring results?',
        a: 'Usually months, not weeks. New posts take time to be crawled, tested and trusted. That is why Growth includes a weekly audit, why we refresh posts that are close to page one, and why we plan topics for the long run instead of publishing a burst of posts and moving on.',
      },
      {
        q: 'Do I own the blog posts, and what if I do not like one?',
        a: 'You keep everything we write, whether or not you continue. If a draft is not right, tell us and we redo it until you would publish it under your own name. Nothing is final without your approval.',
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
    metaDescription: `Static and video ad creative for Meta, TikTok, YouTube and Google, made for founders, coaches and agents who run ads. Included in the Growth plan, ${G} a month.`,
    h1: 'Fresh ad creatives before your ads go stale',
    quickAnswer: [
      'EchoPulse designs and edits static and video ads for Meta, TikTok, YouTube and Google, and makes new versions of whatever is working so your account always has fresh creative.',
      `It is for founders, business owners, business coaches and real estate agents who run paid ads, and it is included in the Growth plan at ${G} a month when you run ads.`,
    ],
    lede: 'For founders, coaches and agents who run paid ads. We make new static and video ads from your own content every month on Growth, and you work directly with Lakshya.',
    whoFor: [
      'Founders and business owners whose ads have gone stale',
      'Business coaches and consultants running ads to a call or a webinar',
      'Real estate agents advertising listings or their own name',
      'Anyone with footage, UGC or product shots that nobody has time to cut into ads',
    ],
    notFor: [
      'You need someone to run your ad spend. We make the creative; you or your media buyer run the campaigns.',
      'You do not run ads and have no plan to. Growth still covers your content, website and AI search.',
      'You want a single one-off batch of ads. Ad creatives come with Growth; one-off batches are quoted on a call if they fit.',
      'Your offer is not selling yet. New creative cannot fix an offer people do not want.',
    ],
    process: [
      { days: 'Day 1', title: 'Strategy session', body: 'We go through your offer, your buyers and your past ads, and review your top performers to pick new angles.' },
      { days: 'Each month', title: 'Hooks and angles', body: 'You choose which angles to produce from a short list of new hooks and visual ideas.' },
      { days: 'Through the month', title: 'Production', body: 'Static designs and video ads cut from your footage, UGC or stock. Delivery dates are set in each month\'s brief.' },
      { days: 'Each month', title: 'Review and iterate', body: 'We read what won and why, then plan what to test next. Your 6 creatives a month include new versions of whatever is working.' },
    ],
    priceTable: [
      rowPilot('Not included. The Pilot covers 6 short-form edits, 2 posts, 1 blog, a content audit and a 30-day plan.'),
      rowPresence('Not included. Presence Engine covers short videos, posts, posting and your website.'),
      rowGrowth('Ad creatives included when you run ads: 6 a month (4 static, 2 video), plus your blogs, social posts, video edits, website and a weekly call and audit.'),
      rowCustom('More ad volume than Growth, or a launch, scoped with a fixed price in writing before you pay.'),
    ],
    priceNote: 'Each creative is revised until you would run it, and you keep every file.',
    proof: ['magicbnb'],
    faq: [
      {
        q: 'How much do ad creatives cost?',
        a: `Ad creatives are included in Growth, ${G} a month, month to month, when you run ads. You get 6 a month, 4 static and 2 video, on top of 12 blogs, 20 social posts, 10 short-form edits, 10 clips and 2 long-form edits. Need more ads or a launch? We quote it in writing before you pay.`,
      },
      {
        q: 'Which platforms does EchoPulse make ads for?',
        a: 'Meta (Facebook and Instagram), TikTok, YouTube and Google. Each ad is exported in the sizes and aspect ratios its placement needs, so you are not cropping a square ad into a story slot at the last minute or losing the headline under the interface.',
      },
      {
        q: 'How often should ad creatives be refreshed?',
        a: 'Refresh them as soon as results start to slip, and bring genuinely new ideas, not new headlines on the same video. Each month we bring fresh angles, make new versions of whatever is performing, and replace ads as their results slip. Meta groups near-identical ads together, as our Andromeda guide explains, so genuinely different creative matters more than small tweaks.',
      },
      {
        q: 'What do I need to send for ad creatives?',
        a: 'For video ads, footage helps most, though we can also work from stock or UGC you already have. For static ads we use your brand assets and product shots. Each month\'s brief lists exactly what we need, and you pick the angles you want made from our short list.',
      },
      {
        q: 'How long do ad creatives take?',
        a: 'Delivery dates are set in each month\'s brief, once we have the assets we need from you. Video ads take longer than statics, and the brief gives you each date up front. New creative lands through the month, so your account is not waiting on one tired ad.',
      },
      {
        q: 'Does EchoPulse run the ads or manage the budget?',
        a: 'No. We make the creative and read the results from your Meta or Google reports to decide what to make next. You or your media buyer run the campaigns and the budget. We are glad to work alongside whoever does that today.',
      },
      {
        q: 'What if I do not like an ad creative, and do I own the files?',
        a: 'We revise it, with no cap on rounds. We revise until you would run it. A new angle or format after you approved the brief counts as a new creative, and we tell you before starting. You keep every file we make, whether or not you continue with us.',
      },
      {
        q: 'Should I hire an agency, a freelancer or use AI for ad creatives?',
        a: 'Hire a team if you want new angles each month that match your content and site, because a freelancer makes what you ask for, and an AI tool makes volume. We start from your brief and past results, pick new angles each month, and the same team runs your content and website, so ads, posts and landing pages say the same thing. Your weekly call covers what the ads are doing.',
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
    metaDescription: `Websites and sales funnels for founders, coaches and agents, copy included. Fixed price and delivery date in writing. Website tune-up from ${P} a month.`,
    h1: 'Websites and funnels built to bring enquiries',
    quickAnswer: [
      'EchoPulse designs, writes and builds websites, landing pages and sales funnels around the one action you want a visitor to take, and tests them on real phones before launch.',
      `It is for founders, business owners, business coaches and real estate agents whose site does not bring enquiries, with a website tune-up included in Presence Engine at ${P} a month and new builds quoted at a fixed price in writing.`,
    ],
    lede: 'For founders, coaches and business owners whose site gets visits but few enquiries. We write, design and build every page around one next step, and you work directly with Lakshya.',
    whoFor: [
      'Founders whose website no longer matches what they sell',
      'Business coaches and consultants who need a sales page or funnel that books calls',
      'Business owners getting visits but no enquiries',
      'Real estate agents who need listing pages and an agent site',
      'Anyone who wants the code, domain and accounts in their own name',
    ],
    notFor: [
      'You want a template site live tomorrow. A proper build takes 1 to 6 weeks.',
      'You want design without copy. We write them together, because the words decide whether a page works.',
      'You have no offer yet. A site cannot sell something that is not defined.',
    ],
    process: [
      { days: 'Day 1', title: 'Free call and scope', body: 'On the free 15-minute call, Lakshya looks at your site and goal. For a new build, you then get a written scope, fixed price and delivery date before you pay.' },
      { days: 'Week 1', title: 'Wireframe and copy', body: 'We map the visitor journey and the one action that matters, then write the copy and design together.' },
      { days: 'Weeks 1 to 6', title: 'Build and test', body: 'Funnels and landing pages take 1 to 2 weeks, brand sites 3 to 4, custom Next.js builds 4 to 6. Every page is tested on real phones.' },
      { days: 'Launch + 14 days', title: 'Free fixes', body: 'Conversion tracking is set up at launch, then 14 days of free fixes. On a monthly plan, we keep tuning the site.' },
    ],
    priceTable: [
      rowPilot('Not included. The Pilot covers content: 6 short-form edits, 2 posts, 1 blog, a content audit and a 30-day plan.'),
      rowPresence('A free website tune-up in month one, then ongoing upgrades, plus pages, Google Business Profile, structured data and 2 SEO blogs a month.'),
      rowGrowth('Your website rebuilt in month one and tuned every month after, plus funnel optimization with conversion tracking.'),
      rowCustom('A new website, funnel or landing page build, with written scope, fixed price and delivery date before you pay.'),
    ],
    priceNote: 'New builds are paid by the milestones in the written scope, and the price only changes if you approve a change.',
    // Working With God is a website rebuild and nothing else, so it is the
    // closest proof for this page. Whites & Brights is mainly a software
    // build and stays on apps-software and automations.
    proof: ['working-with-god', 'magicbnb'],
    faq: [
      {
        q: 'How much does a website cost?',
        a: `It depends on the scope, so every new build gets a fixed price, scope and delivery date in writing before you pay. The price only changes if you approve a change. For ongoing work, Presence Engine at ${P} a month includes a website tune-up in month one and upgrades after, and Growth at ${G} a month includes a full rebuild in month one.`,
      },
      {
        q: 'How long does a website take?',
        a: 'Sales funnels and landing pages take 1 to 2 weeks. Brand websites take 3 to 4 weeks. Custom Next.js builds take 4 to 6 weeks, depending on complexity. The delivery date goes in the written scope before you pay, and days spent waiting on content or approvals from you move it.',
      },
      {
        q: 'What do I need to do for a website build?',
        a: 'Join the free call, tell us the one action you want visitors to take, send your logo, photos and any existing copy, and approve the wireframe and the finished pages. We write the copy and handle the build. Late feedback moves the delivery date, so quick answers keep the date.',
      },
      {
        q: 'Does EchoPulse write the website copy?',
        a: 'Yes. Every project includes conversion copywriting, written with the design so the words and layout point at the same next step. We do not design around placeholder text, and we will not launch a good-looking site with copy that does not say what you do and who it is for.',
      },
      {
        q: 'Can EchoPulse redesign my existing website?',
        a: 'Yes, and it is common. We start by looking at what works and what does not on your current site, including where visitors drop off if you have the data. We keep what works and replace what does not, instead of starting from a blank page.',
      },
      {
        q: 'Do I own the website?',
        a: 'Yes, once it is paid in full. We build in accounts you own wherever we can: your domain, hosting and code repository are in your name and paid by you directly. On handover you get the code, documentation and a walkthrough, so any developer can work on it later.',
      },
      {
        q: 'What if I do not like the website design?',
        a: 'There is no cap on rounds within the agreed scope. We keep refining the copy, layout and flow until you sign off. New pages or features beyond the scope are a change request: we tell you the price and the effect on the date in writing, and nothing is charged until you approve it.',
      },
      {
        q: 'Should I hire an agency, a freelancer or use AI for my website?',
        a: 'Hire a team if you want a site that brings enquiries and keeps improving, because a template or AI builder gives you a layout. A freelancer builds what you brief. We write the copy, build around one action, set up conversion tracking and test on real phones. On a monthly plan, the same team keeps tuning the site and feeds it with content, so it improves after launch.',
      },
      {
        q: 'What happens after a website launches?',
        a: 'Conversion tracking is set up at launch, and you get 14 days of free fixes for anything that does not work as the scope describes. After that you can stay on Presence Engine or Growth so we keep improving the site, hire anyone to extend it, or ask us to quote a change.',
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
    title: 'Marketing Automation Services for Small Business | EchoPulse',
    metaDescription: `Marketing automation for founders, coaches and agents: instant replies, follow-ups and booking on Make.com, ManyChat or your CRM. Audit from ${PI}, one-off.`,
    h1: 'Marketing automation that answers every lead',
    quickAnswer: [
      'Marketing automation is a set of systems that reply to every enquiry, follow up with every lead and put only qualified people on your calendar, built on Make.com, ManyChat, GoHighLevel or the CRM you already use.',
      `It is for founders, coaches, business owners and real estate agents losing leads to slow replies, and it starts with the ${PI} ${AUTOMATION_AUDIT.name}, with full builds quoted at a fixed price in writing.`,
    ],
    lede: 'For founders, coaches and agents losing leads to slow replies. We build the replies, follow-ups and booking in accounts you own, and you work directly with Lakshya.',
    whoFor: [
      'Founders answering the same DMs and emails by hand every day',
      'Coaches and consultants whose leads go cold before anyone follows up',
      'Real estate agents who need every portal and social enquiry answered in minutes',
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
        a: `It starts at ${PI}, one-off, for the ${AUTOMATION_AUDIT.name}, which ${AUTOMATION_AUDIT.scope}. A full stack is then quoted at a fixed price, with the scope and delivery date in writing before you pay. The software itself, such as your CRM, is billed to you directly.`,
      },
      {
        q: 'What should I automate first?',
        a: 'Usually the first reply, so every enquiry gets a fast, useful answer even when you are busy. Then follow-up for people who showed interest but did not book, then qualification so only serious leads reach your calendar. The audit puts these in the right order for your business, based on where your leads actually drop.',
      },
      {
        q: 'How long does marketing automation setup take?',
        a: 'Most full automation stacks are live in 10 to 14 business days from kickoff. A larger build across several platforms with custom integrations gets its own delivery date in the written scope. The Automation Audit puts your first automation live within 14 days, so you see it working before you commit to the full stack.',
      },
      {
        q: 'What do I need to do for marketing automation?',
        a: 'Give us about an hour to walk through how leads reach you today, and access to the tools you already use. Then read and approve the messages we write, and answer test conversations before launch. You do not need to learn Make.com or ManyChat. We build it, test it and show you how it works.',
      },
      {
        q: 'Which tools does EchoPulse build automations with?',
        a: 'Make.com, ManyChat, GoHighLevel, ActiveCampaign, HubSpot, Zapier and Airtable, plus whatever CRM you already use. We work with your existing stack wherever we can, because moving a business onto new software is a cost of its own and rarely the first thing to fix.',
      },
      {
        q: 'Will automated messages sound robotic?',
        a: 'They should not, because every message is written from your brand brief, not pulled from a default template, and we run test conversations end to end before anything goes live, so you read exactly what your leads will receive and can change any of it.',
      },
      {
        q: 'Do I need a large audience for marketing automation to be worth it?',
        a: 'No. What matters is that every inbound message gets answered and every interested person gets followed up, and that holds at any size. A small, engaged list usually converts better than a large cold one. If your volume is too low to justify a build, the audit will say so.',
      },
      {
        q: 'Who owns the automations?',
        a: 'You do. We build in your accounts wherever we can, so the CRM, the automation scenarios and the email tool stay in your name and are paid by you directly. On handover you get documentation and a walkthrough, plus 14 days of free fixes after launch.',
      },
      {
        q: 'What if an automation breaks later?',
        a: 'Platforms change, and automations can break when they do. We watch the first 30 days after launch and fix what we find, and the first 14 days of fixes are free. After that, changes are quoted or billed at a rate we agree with you in advance, and the documentation lets anyone pick it up.',
      },
      {
        q: 'Should I hire an agency, a freelancer or use AI for marketing automation?',
        a: 'Hire a team if you want it mapped, written and tested end to end, because the tools are the same. The difference is the thinking and the finish. We start by mapping where your leads go cold, write every message from your brand brief, test end to end, and hand over documented systems in your accounts. A fixed price and delivery date are agreed in writing before you pay.',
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
    h1: 'Custom software built around your business',
    quickAnswer: [
      'Custom software is a dashboard, CRM, client portal, booking system or AI assistant built around how your business already works, at a fixed price agreed in writing, with the code in your own GitHub.',
      `It is for founders, business owners and growing teams running on spreadsheets and rented tools that almost fit, and it starts with the ${PI} ${BUILD_BLUEPRINT.name}: ${BUILD_BLUEPRINT.scope}.`,
    ],
    lede: 'For owners running the business on spreadsheets and tools that almost fit. You get a fixed price and delivery date in writing before you pay, and you work directly with Lakshya.',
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
        q: 'How long does a custom software build take?',
        a: 'Between 2 and 8 weeks, depending on scope. A single dashboard or portal sits at the short end. A product with logins, payments and several types of user, such as a SaaS MVP, takes 4 to 8 weeks. The delivery date goes in the written scope, and you see working screens every week.',
      },
      {
        q: 'Do I need to be technical to get custom software built?',
        a: 'No. You need to know what you want customers to experience and how you want your team to work. We turn that into software and explain each decision in plain words. Expect a scoping call, a short review of the clickable prototype, and feedback on the working screens each week during the build.',
      },
      {
        q: 'What custom software has EchoPulse built?',
        a: 'For Whites & Brights, a laundry chain in Patna, we built one operating system for every outlet: 13 store screens, a head office panel that sees every outlet live, and Brighty, an assistant that answers staff in Hindi, Hinglish and English. By our estimate with the client, it has saved more than US$3,400 in running costs and losses since launch.',
      },
      {
        q: 'Will I own the code for my custom software?',
        a: 'Yes, once the build is paid in full. The project lives in your own GitHub account, your hosting and accounts are in your name, and on handover you get documentation and a walkthrough. Any developer can extend it later, and you never pay us for access to your own product.',
      },
      {
        q: 'Should I use an off-the-shelf tool instead of custom software?',
        a: 'Often you should, and we will say so. Custom makes sense when your team bends its work around tools that almost fit, when you pay for several subscriptions to do one job, or when the way you serve customers is what sets you apart. The Blueprint is where we check that honestly before you commit to a build.',
      },
      {
        q: 'Should I hire an agency, a freelancer or use a no-code tool for custom software?',
        a: 'Use a no-code tool for simple flows and hire a team for anything your business runs on. No-code tools are quick for simple flows, but you rent them and work inside their limits. A freelancer may build well, with the scope, price and handover left up to you. We write the scope and fixed price first, show working screens weekly, and hand over documented code in your own GitHub, with 14 days of free fixes.',
      },
      {
        q: 'What can an AI tool do for a small business?',
        a: 'Practical work: an assistant that answers staff or customer questions from your own price list and policies, drafts replies your team edits and sends, or sorts incoming enquiries so the serious ones reach you first. Brighty, built for Whites & Brights, runs on the shop\'s own PC with no monthly AI fees.',
      },
      {
        q: 'What if custom software breaks after launch?',
        a: 'Every build includes 14 days of free fixes after launch. After that you can hand the codebase to any developer, or ask us to quote changes in writing. The code is documented so a new engineer can pick it up quickly, and the hosting and accounts are already in your name.',
      },
      {
        q: 'Why hire a small team instead of a large dev agency for custom software?',
        a: 'You talk to the people building it. Lakshya Soni, the founder, leads the build and Shaurya leads design, with a small team around them and no account managers in between. Feedback goes straight to the person making the change, and the price and date are fixed in writing before work starts.',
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
    title: 'SEO and AI Search (AEO) Services for Founders | EchoPulse',
    metaDescription: `SEO and AI search for founders, coaches and agents: pages, structured data and sourced blogs so Google and ChatGPT can find you. From ${P} a month.`,
    h1: 'SEO and AI search services for founders',
    quickAnswer: [
      'SEO and AI search, also called AEO, is the work of making your site easy for Google, AI Overviews, ChatGPT, Claude, Gemini and Perplexity to find, read and quote, through clear pages, structured data and sourced content.',
      `It is for founders, business owners, coaches and real estate agents with a real offer, starting at ${P} a month on Presence Engine with 2 SEO blogs a month, and 12 a month on Growth at ${G} a month.`,
    ],
    lede: 'For founders, coaches and agents whose buyers research on Google or ChatGPT before they call. We fix your pages and publish sourced answers, and you go over the numbers with Lakshya every week.',
    whoFor: [
      'Founders and service businesses whose buyers research on Google or ChatGPT before they call',
      'Real estate agents and local businesses that need a Google Business Profile that matches their site',
      'Coaches and consultants who want to be the answer when buyers ask AI tools',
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
      { days: 'Month 1', title: 'Fix the pages', body: 'On Presence Engine: titles, structured data, your Google Business Profile and a website tune-up. On Growth: your website rebuilt in month one, and a full audit that includes what ChatGPT, Claude, Gemini and Perplexity say about you.' },
      { days: 'Every month', title: 'Publish sourced content', body: 'On Growth, 12 long-form SEO blogs a month on the questions your buyers ask, 1,500 to 2,500 words, sourced and edited by a person.' },
      { days: 'Every week', title: 'Read the numbers', body: 'Impressions, clicks and positions on the weekly Presence Engine call, or on the weekly call and weekly audit on Growth, to decide what to edit next.' },
    ],
    priceTable: [
      rowPilot('1 sourced SEO blog, plus a content audit and a 30-day plan.'),
      rowPresence('Pages, Google Business Profile and structured data so you show up on Google and in AI answers, a website tune-up in month one, and 2 SEO blogs a month.'),
      rowGrowth('A full audit in month one of your site, Google profile and what AI tools say about you, then 12 long-form SEO blogs a month, the website rebuilt and tuned monthly, funnel tracking, and a call and an audit every week.'),
      rowCustom('More content than Growth, or a site build alongside, scoped with a fixed price in writing first.'),
    ],
    priceNote: 'We commit to the work, not to a ranking or a citation count.',
    proof: ['magicbnb'],
    faq: [
      {
        q: 'What is the difference between SEO and AEO?',
        a: 'SEO gets your pages found in Google results. AEO, answer engine optimization, makes those pages easy for AI tools to read and quote in their answers. They overlap heavily: a clear answer near the top, question headings, sourced facts, structured data, and a site search engines already trust. We do both as one job.',
      },
      {
        q: 'How much do SEO and AI search services cost?',
        a: `Presence Engine, ${P} a month, covers your pages, Google Business Profile and structured data, a website tune-up and 2 SEO blogs a month. Growth, ${G} a month, takes that to 12 SEO blogs a month and adds a month-one AI search audit, the website rebuilt in month one and tuned monthly, funnel tracking, and a call and an audit every week. Both are month to month. The ${PI} Pilot includes 1 blog.`,
      },
      {
        q: 'How long does SEO take to work?',
        a: 'Usually months, not weeks. New and changed pages take time to be crawled, tested and trusted, and competitive keywords take longer than long questions. Plan for the long run and judge progress month by month, by impressions and positions first, then clicks and enquiries as pages climb.',
      },
      {
        q: 'What do I need to do for SEO and AI search?',
        a: 'Give us access to your site, your Google Business Profile and Search Console if you have them, and tell us what you sell and who buys. After that, join the weekly call to go over the numbers and decide what to improve. You do not need to write, edit code or learn any SEO tools.',
      },
      {
        q: 'How is EchoPulse different from an SEO agency?',
        a: 'You work with Lakshya Soni, the founder, and the prices are published. We cover Google and AI answers together, include the website work, and read your numbers with you every week. We do not guarantee positions, and we do not sell reports you cannot act on. We commit to the work and show what changed each month.',
      },
      {
        q: 'How do Google, ChatGPT, Claude, Gemini and Perplexity choose what to show?',
        a: 'Google ranks pages in its results, and AI Overviews draw on pages Google has indexed. ChatGPT, Claude, Gemini and Perplexity can search the web and link the sources they use. Nobody can buy a place in them. What helps is clear pages, plain answers, structured data and facts that match across your site and profiles. We do that work and promise no position or citation.',
      },
      {
        q: 'Can anyone guarantee Google rankings or AI citations?',
        a: 'No. Nobody outside Google controls rankings, and we do not promise or publish AI citation counts. We commit to the work: the pages, the structured data, the sourced blogs and the regular review of your numbers, and we show you exactly what changed each month.',
      },
      {
        q: 'Do I need blogs to rank on Google?',
        a: 'Not always. For many small businesses the first gains come from fixing the pages you have, the structured data and the Google Business Profile, which Presence Engine covers along with 2 blogs a month. Blogs help most when your buyers ask many questions before they buy, and Growth includes 12 a month.',
      },
      {
        q: 'What results has EchoPulse gotten with SEO and AI search?',
        a: 'Our published result is MagicBNB: daily Google impressions for magicbnb.io went from 5.8 in April 2026 to 4,803 in 1 to 16 November 2026, source Google Search Console. That is impressions, not sales. It came from the whole marketing system, not search work alone, and it is one client, so do not read it as typical. The MagicBNB case study shows the Search Console export, and the free audit at /free-audit shows where your own site stands.',
      },
      {
        q: 'What did not work on the MagicBNB account?',
        a: 'The click-through rate was still 0.44 percent from 18 August to 16 November 2026, conversions are few, a broken inbound link still sends visitors to a 404, and some pages compete with each other for the same query. The case study lists each one next to what worked.',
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
