import type { IcpKey } from './videos';
import { PILOT, PRESENCE, GROWTH, COURSE_SPRINT, CHANNEL } from './pricing';
import type { IcpPlanCards } from '@/components/icp/ICPPricing';
import type { PipelineConfig } from '@/components/icp/ICPPipelineAnimation';

// ─── ICP landing-page data ───────────────────────────────────────────────────
// One entry per audience landing page (/real-estate, /founders, etc.). These
// are standalone outbound pages — you send a broker the /real-estate link, a
// SaaS founder the /founders link. Each is written to ONE specific pain, with
// hard, sourced industry stats near the hero (see echopulse-icp-service-mapping.md).
//
// Stats here are INDUSTRY figures showing the opportunity — never framed as
// "results we got you". Framing stays "here's what's true in your market".

export interface IcpStat {
  /** The big number, e.g. "73%" or "70%". */
  value: string;
  /** One-line context under the number. */
  label: string;
}

export interface IcpService {
  /** Matches a slug in lib/serviceData.ts so we can deep-link the service page. */
  slug: string;
  name: string;
  /** Why this service matters for THIS segment, one tight line. */
  why: string;
  /** 'Core' | 'High' | 'Medium' — drives the priority badge. */
  weight: 'Core' | 'High' | 'Medium';
}

export interface IcpWhyNow {
  /** Section heading (two-tone: plain + accented clause). */
  headline: string;
  headlineAccent: string;
  /** 2–3 short paragraphs naming the pain + the market shift. Honest, not salesy. */
  body: string[];
}

export interface IcpDeliverable {
  title: string;
  desc: string;
}

// EchoPulse vs a generic marketing agency. Shared across every ICP page — the
// honest structural difference, not a strawman. Framed as "here's the real
// difference", never "agencies are evil".
export interface ComparisonRow {
  feature: string;
  us: string;
  them: string;
}

export const AGENCY_COMPARISON: ComparisonRow[] = [
  { feature: 'What you are buying', us: 'A full content pipeline, handled by one team', them: 'One channel, then upsells for the rest' },
  { feature: 'Who does the work',   us: 'The founder plus a small senior team',          them: 'Junior staff behind an account manager' },
  { feature: 'Who you talk to',     us: 'The person actually building it',                them: 'An account manager relaying messages' },
  { feature: 'Turnaround',          us: '48 hours on short-form edits',                   them: 'Stuck in queues and approval chains' },
  { feature: 'Revisions',           us: "Redone until you would post it under your own name", them: 'Limited rounds, extra rounds cost more' },
  { feature: 'Pricing',             us: 'Flat and predictable',                           them: 'Retainer plus scope creep and hidden fees' },
  { feature: 'Commitment',          us: 'Month to month, no lock-in',                     them: 'Long contracts' },
  { feature: 'Fit',                 us: 'Built around your specific world',               them: 'Generic templates reused across clients' },
];

/**
 * The "why a personal brand matters" education block. Optional per ICP.
 * Founders get the full, data-backed version; other segments can add their own
 * later. Every stat carries a real source string so nothing on the page is an
 * unverifiable claim.
 */
export interface AuthorityStat {
  value: string;
  label: string;
  source: string;
}
export interface AuthorityCase {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  /** 1-2 short intro paragraphs. */
  intro: string[];
  /** 3-4 hard, sourced stats. Omitted where we have no citable figure —
   *  we show mechanism rather than invent a number. */
  stats?: AuthorityStat[];
  /** Two audiences side by side, e.g. B2B vs B2C, each with 3 points. */
  split: {
    left: { tag: string; title: string; points: string[] };
    right: { tag: string; title: string; points: string[] };
  };
  /** The one-line takeaway that closes the section. */
  takeaway: string;
}

export interface IcpData {
  key: IcpKey;
  /** Display name for breadcrumbs / schema. */
  name: string;
  /** Lucide icon name used on the page eyebrow (kept in client map). */
  icon: 'home' | 'rocket' | 'graduation' | 'shopping' | 'briefcase';
  accentColor: string;
  /** <title> + OG title. */
  metaTitle: string;
  /** <meta description>. SEO-optimized, keyword-rich, under ~158 chars. */
  metaDescription: string;
  /** Eyebrow above the hero headline. */
  eyebrow: string;
  /** H1 — written to the segment's specific frustration. */
  heroHeadline: string;
  /** Optional accented fragment shown in the brand orange within the H1. */
  heroHeadlineAccent?: string;
  /** Sub-headline under the H1. */
  heroSub: string;
  /**
   * A self-contained answer near the top of the page, written to be quoted on
   * its own by AI tools: who EchoPulse serves here and what it does. No prices
   * (the page appends those from lib/pricing.ts).
   */
  answer: string;
  /** The pricing question this audience searches for; answered from lib/pricing.ts. */
  priceQuestion: string;
  /** Primary + secondary SEO keywords for this segment (woven into copy). */
  keywords: string[];
  /** "Why this matters in 2026" — the honest problem/market-shift section. */
  whyNow: IcpWhyNow;
  /** Up to 4 hard proof stats shown near the hero + in the market-reality band. */
  stats: IcpStat[];
  /**
   * Config for the animated hero explainer. Shows the whole offer in motion:
   * one input → the studio → four channels → how that compounds into revenue.
   * `count` values must stay true to the plan they describe (see lib/pricing.ts);
   * `outcomes` describe the MECHANISM only, never promised results.
   */
  pipeline: PipelineConfig;
  /** The "why this matters / why us" education block. Renders as its own section. */
  authority: AuthorityCase;
  /** Optional compact founder-background block rendered just under the authority section. */
  founderStory?: { heading: string; body: string; linkLabel: string; href: string };
  /** Optional one-line pointer to a free resource, shown under the work strip. */
  resource?: { text: string; linkLabel: string; href: string };
  /** Concrete deliverables list — what they actually receive. */
  deliverables: IcpDeliverable[];
  /** The before → after transformation, two short strings. */
  transformFrom: string;
  transformTo: string;
  /** Services in priority order — lead with Core, then Highs. */
  services: IcpService[];
  /** The recommended starting combination, plain sentence. */
  starterStack: string;
  /** 3–5 segment-specific FAQs (also emitted as FAQPage JSON-LD). */
  faq: { q: string; a: string }[];
  /**
   * Pricing card copy for this audience: a who-line and 4 to 5 highlights per
   * plan, each true to that plan's scope in lib/pricing.ts. Prices are not
   * set here. The full scope is on /pricing.
   */
  planCards: IcpPlanCards;
  /**
   * Optional structured-data overrides for app/[icp]/page.tsx. When set, the
   * Service node uses this name and type, a BusinessAudience with these
   * countries, and links the /services pages in `services`. Pages without it
   * keep the default Service output.
   */
  schema?: {
    serviceName: string;
    serviceType: string;
    audienceType: string;
    audienceCountries: string[];
  };
}

export const icps: IcpData[] = [
  // ── 1. Real Estate Agents — strongest data-backed segment ──────────────────
  {
    key: 'real-estate',
    name: 'Real Estate Agents',
    icon: 'home',
    accentColor: '#f59e0b',
    metaTitle: 'Real Estate Video Editing & Listing Reels',
    metaDescription:
      `Real estate video editing for agents: listing reels, walkthroughs and agent clips from your phone footage, plus your site. 2 free edits, then ${PRESENCE.priceLabel} a month.`,
    eyebrow: 'For Real Estate Agents & Brokerages',
    // Hero rewrite: the old version led with an industry stat ("nine in ten
    // agents skip video"), which is interesting but not about them. This leads
    // with the moment the listing is actually won or lost — the seller deciding
    // who markets their home — because that's the decision the reader is in.
    heroHeadline: 'Listing reels and agent videos,',
    heroHeadlineAccent: 'edited for you.',
    heroSub:
      'Shoot on your phone, or we direct the shoot. We edit the reels, post them, and keep your site and Google profile current so sellers find you.',
    answer:
      'EchoPulse Media is a done-for-you content studio for real estate agents and teams. We edit listing reels, walkthroughs and agent videos from footage you shoot on your phone, or we direct the shoot. We write neighborhood and market guide blogs, post everything you approve, and keep your website and Google Business Profile current so sellers and buyers find you on Google and in AI answers like ChatGPT. Short-form edits come back within 48 hours, and you work directly with the founder, Lakshya Soni.',
    priceQuestion: 'How much does real estate video editing cost?',
    keywords: ['real estate video editing', 'property reels', 'listing video', 'real estate content marketing'],
    whyNow: {
      headline: 'Buyers tour online first.',
      headlineAccent: 'Most agents still show up with a phone photo.',
      body: [
        'The first showing now happens on a screen. Before a buyer ever books a walkthrough, they have scrolled your listing, watched (or not watched) the video, and decided whether you look like the agent who takes the property seriously. A carousel of static photos reads as the bare minimum. A cinematic reel reads as a professional who will market their home the same way.',
        'Here is the opening: almost every agent knows video works, and almost none of them actually ship it consistently. The ones who tried usually hired a videographer once, waited a week for the edit, and quietly gave up. That gap between what works and what agents actually do is the opportunity.',
        'NAR puts consistent video use at about one agent in four. The agents who post a reel for every listing give sellers something to judge before the listing appointment, and give buyers a reason to stop scrolling.',
      ],
    },
    stats: [
      { value: '73%', label: 'of homeowners prefer an agent who uses video (NAR, 2025)' },
      { value: '26%', label: 'of agents use video on every listing. That gap is your edge.' },
      { value: '48 hr', label: 'turnaround on short-form edits' },
      { value: '2', label: 'free edits to start' },
    ],
    pipeline: {
      input: { label: 'You shoot the listing', detail: 'Phone footage, or we direct the shoot' },
      outputs: [
        { label: 'Listing videos', benefit: 'Listings buyers actually watch', count: '8-9/mo', kind: 'reel' },
        { label: 'Just-listed and market posts', benefit: 'Sellers see you every week', count: '8/mo', kind: 'post' },
        { label: 'Extra clips from tours', benefit: 'Up to 5 a month, free', count: '5/mo', kind: 'video' },
        { label: 'Site and Google profile', benefit: 'Found when sellers search', count: 'Month one', kind: 'site' },
      ],
      outcomes: ['Listing views', 'Enquiries', 'Booked viewings'],
    },
    authority: {
      eyebrow: 'Why your personal brand wins listings',
      headline: 'Sellers are not comparing houses.',
      headlineAccent: 'They are comparing agents.',
      intro: [
        'By the time a seller sits across from you, they have already looked you up. They have seen your last few listings, watched a video or scrolled past a carousel of photos, and formed an opinion about how their home will be marketed. That judgement happens before the listing appointment, not during it.',
        'This is why a personal brand is not vanity for an agent. It is the only asset that works while you sleep, and the only one a competing agent cannot copy. Your commission split, your brokerage, your CRM are all replicable. The reputation attached to your face is not.',
      ],
      // Every figure here traces to a named NAR report. The previous version
      // carried three stats sourced to "Industry research, 2026", which is not
      // a source anyone can check. One of them ("9% of agents produce listing
      // video") was also contradicted by NAR's own Real Estate in a Digital Age
      // data, which puts consistent video use at 26%. The replacements make the
      // same argument and survive being fact-checked.
      stats: [
        { value: '73%', label: 'of homeowners are more likely to list with an agent who uses video', source: 'NAR Profile of Home Buyers and Sellers, 2025' },
        { value: '26%', label: 'of agents consistently use video on every listing. That gap is your edge.', source: 'NAR, Real Estate in a Digital Age, 2025' },
        // Replaces an inquiries-uplift figure attributed to NAR that could not
        // be traced to a NAR report. This one is ours and checkable.
        { value: '48 hr', label: 'turnaround on short-form edits', source: 'EchoPulse Media, every plan' },
      ],
      split: {
        left: {
          tag: 'Winning the listing',
          title: 'The seller side',
          points: [
            'Your marketing IS the pitch. Showing a cinematic reel you made for another home does more than any listing presentation slide.',
            'Sellers assume the agent who markets well will also negotiate well. Production quality reads as competence.',
            'Personal-brand video makes you the known quantity before the appointment, so you are not starting from cold.',
          ],
        },
        right: {
          tag: 'Winning the buyer',
          title: 'The buyer side',
          points: [
            'The first showing now happens on a screen. A walkthrough video pre-qualifies buyers so the people who book are serious.',
            'A walkthrough reel gives buyers a reason to stop on your listing in a feed full of photo carousels.',
            'Fewer wasted weekend viewings, because buyers already toured the property before they called you.',
          ],
        },
      },
      takeaway:
        'About three in four agents still do not use video on every listing, by NAR\'s count. Closing that gap on your own listings is one of the cheapest edges you have.',
    },
    deliverables: [
      { title: 'Win more listing appointments', desc: 'Cinematic property reels and walkthrough edits become your listing presentation. Sellers see how their home will be marketed before you say a word, and pick the agent who already looks like the professional.' },
      { title: 'Become the agent they remember', desc: 'Talking-head and agent-intro videos put your face in the feed weekly, so when someone in your farm area finally decides to sell, you are the name that comes to mind first.' },
      { title: 'Book viewings from serious buyers', desc: 'Walkthrough video lets buyers tour before they call. The ones who book have already sold themselves, so weekends stop going to lookers who were never going to offer.' },
      { title: 'One shoot works every channel', desc: 'We export vertical for Reels, TikTok, and Shorts, horizontal for YouTube and your site, and MLS-ready MP4s. You film once; the listing shows up everywhere your buyers are.' },
      { title: 'Hot listings go live hot', desc: 'Drop footage in a shared folder, get the edit back in 48 hours as standard. Momentum is everything in the first week of a listing, and slow edits waste it.' },
    ],
    transformFrom: 'You post the odd phone photo and hope the listing moves.',
    transformTo:
      'Every listing ships with a cinematic reel and an ad behind it, and viewings book while you are showing another house.',
    services: [
      { slug: 'video-editing',      name: 'Real Estate & Cinematic Video', why: 'Property reels, listing walkthroughs, and personal-brand video. The whole ballgame for agents.', weight: 'Core' },
      { slug: 'ad-creatives',       name: 'Ad Creatives',                  why: 'Turn the reels into Meta and Instagram ads that book viewings, not just collect views.',           weight: 'High' },
      { slug: 'linkedin-ghostwriting', name: 'Social & Personal Brand',     why: 'Consistent posting so you stay top-of-mind for referrals between listings.',                       weight: 'Medium' },
      { slug: 'websites-funnels',   name: 'Listing & Lead Pages',          why: 'A fast listing and lead-capture page. Most buyers start on mobile and bounce on slow sites.',     weight: 'Medium' },
      { slug: 'automations',        name: 'Lead Automations',              why: 'Inquiry-to-booked-viewing flows so leads never sit in a DM overnight.',                            weight: 'Medium' },
    ],
    starterStack: 'Start with Listing Video + Ad Creatives. Add personal-brand social once the listing flow is humming.',
    founderStory: {
      heading: 'Edited for 200+ Canadian real estate agents before EchoPulse',
      body: "Before starting EchoPulse, founder Lakshya Soni edited listing tours, agent brand videos and ads for more than 200 Canadian agents as an editor at a real estate media company. Those were that company's clients, not EchoPulse clients.",
      linkLabel: 'Read the founder story',
      href: '/case-studies/founder-200-real-estate-agents',
    },
    resource: {
      text: 'Filming a listing this week?',
      linkLabel: 'Use the room-by-room listing video shot list',
      href: '/resources/listing-video-shot-list',
    },
    // Pricing card copy: one who-line and 4 to 5 highlights per plan, each a
    // restatement of the plan's scope in lib/pricing.ts. Prices come from
    // lib/pricing.ts; the full scope is on /pricing.
    planCards: {
      pilot: {
        who: 'For agents who want to see real work before paying monthly.',
        points: [
          '6 listing or agent-brand reels, edited to perform',
          '2 just listed, just sold or market update posts',
          '1 neighborhood or market guide blog (1,500 words, sourced)',
          'Content audit and a 30-day listing-content plan',
          'No retainer. You keep everything made.',
        ],
      },
      presence: {
        who: 'For agents who want to show up every week without filming more.',
        points: [
          '8 to 9 listing walkthroughs and market videos a month',
          '8 just listed, just sold and area-guide posts a month',
          '2 neighborhood or market guide blogs a month, written to rank on Google',
          'Google Business Profile and neighborhood pages kept current',
          'We schedule and post every approved piece',
        ],
      },
      growth: {
        who: 'For agents and teams ready to have content, site and search handled.',
        points: [
          '12 neighborhood and market guides a month, written to rank and get quoted by AI',
          '20 social posts a month: listings, market updates and your brand',
          '10 property reels, 10 clips and 2 full walkthrough edits a month',
          'Listing or agent site rebuilt in month one, tuned every month after',
          'Month-one audit of what ChatGPT, Claude, Gemini and Perplexity say about you',
        ],
      },
    },
    faq: [
      { q: 'Do I have to shoot the footage myself?', a: 'Either works. If you have a phone or a drone and a steady hand, shoot it and send us the raw clips, and we will guide you on what to capture. If you would rather not, we direct the shot list so a local videographer (or you) captures exactly what the edit needs. Then we handle the cinematic edit, captions, music, and exports.' },
      // These were two FAQs asking the same question. One covered turnaround,
      // the other covered weekends, and both repeated the 48 hours, the rush
      // path and the 30 percent surcharge. To an agent already suspicious of
      // marketers, near-identical answers two rows apart read as padding.
      // Merged into one, which freed a slot for the question he actually had.
      { q: 'How fast do I get a listing reel back, including on a weekend?', a: 'Standard turnaround is 48 hours for a short-form reel, and a listing that goes live on a Saturday is part of that conversation rather than excluded from it. When one cannot wait, message us directly and we will confirm whether 24 hours is possible that week before you send the footage. Rush carries a 30 percent surcharge and is arranged with us directly, not through the order page.' },
      // Every persona who read this page asked what it costs them in hours and
      // could not find an answer. The founders page has carried this reassurance
      // for months; an agent working evenings and weekends needs it more.
      { q: 'How much of my time does this actually take each month?', a: 'Roughly 2 to 3 hours after onboarding. You shoot listing footage on your phone during walkthroughs you are already doing, we send a short shot list so you are not guessing, and the rest is batched approvals. If you would rather not shoot at all, we direct the shoot instead.' },
      { q: 'Can you make ads from the listing videos too?', a: 'Yes. We cut the reel into Meta and Instagram ad variants built to book viewings, with proper aspect ratios, hooks in the first two seconds, and a clear call to action. Ads are included in the Growth plan when you run them: 6 ad creatives a month. The Presence Engine does not include ads.' },
      { q: 'What formats do you deliver for?', a: 'Vertical reels for Instagram, TikTok, and YouTube Shorts; horizontal cuts for YouTube and listing-site embeds; and MLS/portal-ready MP4 exports. One shoot, every format you list on.' },
      { q: 'I tried a videographer once and the turnaround killed me. How is this different?', a: 'That is the exact frustration this is built for. You get a 48-hour standard cycle, a shared folder you drop footage into, revisions until you are satisfied, and one team that knows real estate shot grammar, not a one-off freelancer you have to re-brief every time.' },
    ],
  },

  // ── 2. Founders & Operators — core segment ─────────────────────────────────
  {
    key: 'founders',
    name: 'Founders & Operators',
    icon: 'rocket',
    accentColor: '#E8541A',
    metaTitle: 'Done-For-You Content Agency for Founders',
    metaDescription:
      `Done-for-you content for SaaS, agency and consulting founders: LinkedIn posts, short-form video and 2 SEO blogs a month from ${PRESENCE.priceLabel}, all from one team.`,
    eyebrow: 'For SaaS, Agency & Consulting Founders',
    // Hero rewrite. The old line ("Stop reviewing five freelancers. Run the
    // business.") sold relief from admin — a real pain, but it frames us as a
    // convenience purchase, which is exactly the framing that gets a founder to
    // deprioritise the call. This version names the commercial stakes instead:
    // buyers now decide before they ever contact you, so being absent during
    // that window costs deals. That's a revenue problem, and founders take
    // revenue problems seriously.
    heroHeadline: 'Done-for-you content for founders,',
    heroHeadlineAccent: 'found on Google and AI.',
    heroSub:
      'You record. We edit your videos, write your LinkedIn posts and blogs, post them, and get you found on Google and in AI answers.',
    answer:
      'EchoPulse Media is a done-for-you content studio for founders and operators. We edit your short-form videos and podcast clips, write LinkedIn posts in your voice and SEO blogs on your category, post everything you approve, and keep your website ready so buyers who research you find you on Google and in AI answers like ChatGPT and Perplexity. Short-form edits come back within 48 hours, and you work directly with the founder, Lakshya Soni.',
    priceQuestion: 'How much does done-for-you content for founders cost?',
    keywords: ['done-for-you content studio', 'founder-led content', 'content for SaaS founders', 'LinkedIn content for founders'],
    whyNow: {
      headline: 'Your buyers decide before they ever call.',
      headlineAccent: 'The question is whether you were visible.',
      body: [
        'Most of the B2B buying decision now happens before a founder ever gets on a call. Buyers research quietly, read a few pieces of your content, check whether you sound like someone who knows the problem, and shortlist you (or not) long before they raise a hand. If you are not visible across that window, you are invisible during the exact stretch where the decision gets made.',
        'The trap is that content is the one thing that scales your presence without scaling your calendar, and it is also the first thing that falls off when you are running the company. So most founders end up as the content team: editing clips, writing posts, briefing an ads freelancer, stitching it together at night. You become the bottleneck for the thing that is supposed to grow the business.',
        'The founders winning right now are not the ones posting more. They are the ones who handed the pipeline to one team, kept their name on it, and got their evenings back. Founder-led content still works. Being the founder who personally produces all of it does not.',
      ],
    },
    stats: [
      // Sourced: 6sense 2024 Buyer Experience Report. Kept citable because this
      // page gets sent cold — a prospect who Googles the number should find it.
      { value: '70%', label: 'of the buying journey is done before a buyer contacts sales (6sense, 2024)' },
      { value: '81%', label: 'of buyers already have a preferred vendor at first contact (6sense, 2024)' },
      { value: '1', label: 'team and one bill, instead of five vendors you project-manage' },
      { value: '48 hr', label: 'turnaround on short-form edits' },
    ],
    pipeline: {
      input: { label: 'You record once', detail: 'One call, podcast, or 30 min to camera' },
      outputs: [
        { label: 'LinkedIn posts', benefit: 'Where founder pipeline starts', count: '8/mo', kind: 'post' },
        { label: 'Short-form video', benefit: 'Trust that closes long cycles', count: '8-9/mo', kind: 'reel' },
        { label: 'Extra clips from talks', benefit: 'Up to 5 a month, free', count: '5/mo', kind: 'video' },
        { label: 'Site tune-up', benefit: 'Turns profile visits into calls', count: 'Month one', kind: 'site' },
      ],
      outcomes: ['Visibility', 'Inbound', 'Booked calls'],
    },
    authority: {
      eyebrow: 'Why a founder brand compounds',
      headline: 'Your name is the one asset',
      headlineAccent: 'a competitor cannot copy.',
      intro: [
        'A competitor can copy your pricing page in an afternoon, your feature set in a quarter, and your ad angles the moment they see them working. What they cannot copy is the founder whose thinking your buyers already trust. That is why founder-led content tends to travel further than a company page: people follow people.',
        'And the window where that trust gets built has moved. Buyers now do the majority of their evaluation before they ever raise a hand, which means the content published months before a deal is what shapes the shortlist. You are either present in that window or you are being compared to someone who was.',
      ],
      stats: [
        { value: '73%', label: 'of B2B decision-makers say a company’s thought leadership is a more trustworthy basis for judging it than its marketing materials', source: 'Edelman-LinkedIn B2B Thought Leadership Report, 2024' },
        { value: '75%', label: 'of B2B decision-makers say a piece of thought leadership led them to research a product they were not considering', source: 'Edelman-LinkedIn, 2024' },
        { value: '60%', label: 'of B2B decision-makers say they would pay a premium to work with an organisation that publishes valuable thought leadership', source: 'Edelman-LinkedIn, 2024' },
        { value: '90%', label: 'of B2B decision-makers are more receptive to outreach from companies producing quality thought leadership', source: 'Edelman-LinkedIn, 2024' },
      ],
      split: {
        left: {
          tag: 'If you sell B2B',
          title: 'Long cycles, buying committees',
          points: [
            'Deals are decided by a committee you never meet. Your content is what gets forwarded internally by the one champion who does talk to you.',
            'Thought leadership is the cheapest way to enter an RFP you were not invited to, because it is what makes you a name worth adding.',
            'A visible founder shortens the trust curve on long cycles. The first call starts warm instead of at zero.',
          ],
        },
        right: {
          tag: 'If you sell B2C or creator-led',
          title: 'Attention, speed, and proof',
          points: [
            'Consumer buying is impulsive and social. The founder on camera is a fast way to earn trust.',
            'People follow people more readily than logos.',
            'Your audience becomes an owned distribution channel, so every future launch does not start by renting attention from ads.',
          ],
        },
      },
      takeaway:
        'Founder-led content still works. Being the founder who personally produces all of it does not scale, and that is the only part we take off you.',
    },
    deliverables: [
      // Each card restates a line of a plan in lib/pricing.ts. DM and CRM
      // automations and organic-to-ad recuts were cut: no plan includes them.
      { title: 'Be there when buyers check you', desc: 'LinkedIn posts written from what you say on our weekly call, in your voice, every week. When a buyer quietly looks you up before reaching out, they find your thinking.' },
      { title: 'Build trust before the first call', desc: 'Short videos of you talking, edited to hold attention. Buyers who have watched you for weeks show up to the first call already warm.' },
      { title: 'Get found when they Google you', desc: `Researched blogs on your category: 2 a month on ${PRESENCE.name}, 12 on ${GROWTH.name}. When a buyer searches your name or your space, this is what they find.` },
      { title: 'Show up when buyers ask AI', desc: `Your pages, Google profile and structured data set up so ChatGPT, Perplexity and Google can find and quote you. On ${GROWTH.name}, a month-one audit of what AI tools say about you.` },
      { title: 'Turn profile visits into calls', desc: `A free website tune-up in month one on ${PRESENCE.name}, or a full rebuild on ${GROWTH.name}, so people who check you out can book a call.` },
      { title: 'About 2 to 3 hours a month', desc: 'One weekly call and batched approvals. You review, we make it, and it goes out even on weeks you are buried.' },
    ],
    transformFrom: 'You are the content team, editor, ghostwriter, blogger, and ad guy, and you are burnt out.',
    transformTo:
      'One team ships your LinkedIn, video, blog, and ads. You review, you do not produce. The pipeline runs whether you post that day or not.',
    services: [
      { slug: 'linkedin-ghostwriting', name: 'LinkedIn Ghostwriting',  why: 'The engine. LinkedIn pushes personal profiles far harder than company pages, so founder-led content is where pipeline starts.', weight: 'Core' },
      { slug: 'video-editing',         name: 'Short-Form Video',   why: 'Face-to-camera clips build the trust that closes long B2B cycles, and video out-pulls text on the feed.',                weight: 'High' },
      { slug: 'seo-aeo',               name: 'SEO and AI Search',  why: 'Pages, structured data and sourced blogs so Google and AI tools can find and quote you.',                                weight: 'High' },
      { slug: 'blog-production',       name: 'Blog Production',     why: 'The SEO layer buyers hit when they research you mid-cycle. Ranks, compounds, feeds the pre-call research habit.',          weight: 'High' },
      { slug: 'automations',           name: 'Automations',        why: 'DM flows and CRM glue so inbound interest gets routed and nothing leaks.',                                              weight: 'High' },
      { slug: 'ad-creatives',          name: 'Ad Creatives',       why: 'Amplify the winners once organic proves what resonates.',                                                               weight: 'Medium' },
      { slug: 'websites-funnels',      name: 'Websites & Funnels', why: 'The destination that converts the attention into booked calls.',                                                        weight: 'Medium' },
    ],
    starterStack: 'Start with LinkedIn Ghostwriting + Short-Form Video + Blog. Add Automations once volume justifies it.',
    // Pricing card copy: one who-line and 4 to 5 highlights per plan, each a
    // restatement of the plan's scope in lib/pricing.ts. Prices come from
    // lib/pricing.ts; the full scope is on /pricing.
    planCards: {
      pilot: {
        who: 'For founders who want to see real work before paying monthly.',
        points: [
          '6 founder short-form edits: talking head, demo or podcast clip',
          '2 LinkedIn posts or carousels in your voice',
          '1 long-form SEO blog on your category (1,500 words, sourced)',
          'Content audit and a 30-day inbound plan',
          'No retainer. You keep everything made.',
        ],
      },
      presence: {
        who: 'For founders who want to show up every week without filming more.',
        points: [
          '8 to 9 founder short-form videos a month',
          '8 LinkedIn posts or carousels a month in your voice',
          '2 SEO blogs a month, written to rank on Google and get quoted by AI',
          'A 20 to 30 minute call every week to plan and review the numbers',
          'We schedule and post every approved piece',
        ],
      },
      growth: {
        who: 'For founders ready to have content, website and search handled.',
        points: [
          '12 SEO authority blogs a month, written to rank and get quoted by AI',
          '20 social posts a month, led by LinkedIn',
          '10 short-form edits, 10 clips and 2 long-form edits (YouTube or podcast) a month',
          'Website rebuilt in month one to turn profile visits into booked calls',
          'Month-one audit of what ChatGPT, Claude, Gemini and Perplexity say about you',
        ],
      },
    },
    faq: [
      { q: 'Will the content actually sound like me, not a generic ghostwriter?', a: 'That is the whole point. We open with a recorded onboarding session of about an hour to pull your actual words, opinions, and hot takes, then build a brand brief every writer and editor reads before touching a draft. If the first batch does not sound like you, we redo it at no charge.' },
      { q: 'Can a small team actually handle a full content pipeline?', a: 'The studio is owner-operated. Lakshya Soni runs it, Shaurya leads design, and every deliverable gets senior review before it reaches you. The volume in Growth is scoped to what the team ships on a 48-hour cycle, not stretched past what it can actually review.' },
      { q: 'I already work with a freelancer or two. Can you slot in?', a: 'Yes. You can start by handing us the channel that eats the most of your time, often LinkedIn or video, and add more once you have seen the work. You do not have to fire anyone to start.' },
      { q: 'How much of my time does this take each month?', a: 'After onboarding, plan on 2 to 3 hours a month with us: the weekly call, batched approvals, and sending raw footage for video. The heavy lift is the onboarding interview up front. After that, you approve, we produce.' },
      { q: 'Do you lock me into a contract?', a: `No. After the ${PILOT.priceLabel} 14-day ${PILOT.name}, plans are month to month. We would rather earn the next month than trap you in it.` },
    ],
  },

  // ── 3. Coaches & Course Creators ───────────────────────────────────────────
  {
    key: 'coaches',
    name: 'Coaches & Course Creators',
    icon: 'graduation',
    accentColor: '#8b5cf6',
    // "Cohort", "pre-launch" and "while you teach" all assume a course with
    // an intake date. A fitness coach running an ongoing program read the
    // page and said none of it was his business. "Roster" covers a running
    // client list, a membership and a cohort without coining a new term, and
    // the sub now names all three models outright.
    metaTitle: 'Content & Funnels for Coaches',
    metaDescription:
      `Content and funnels for coaches and course creators running cohorts, ongoing programs or memberships: video and posts from ${PRESENCE.priceLabel} a month, funnels on ${GROWTH.name}.`,
    eyebrow: 'For Coaches & Course Creators',
    heroHeadline: 'Content for coaches,',
    heroHeadlineAccent: 'cut from your sessions.',
    heroSub:
      'Send us your talks, sessions and episodes. We turn them into short videos, posts and blogs, post them, and get you found on Google and in AI answers.',
    answer:
      'EchoPulse Media is a done-for-you content studio for coaches, consultants and course creators. We cut short videos from your talks, sessions and episodes, write authority posts and SEO blogs on the problems your clients search for, and post everything you approve. On the Growth plan we also rebuild the funnel and site that turn viewers into booked calls. Short-form edits come back within 48 hours, and you work directly with the founder, Lakshya Soni.',
    priceQuestion: 'How much does a content agency for coaches cost?',
    keywords: ['content for coaches', 'course launch content', 'evergreen short-form', 'funnel content for creators'],
    whyNow: {
      headline: 'Cold traffic to a sales page',
      headlineAccent: 'barely converts anymore.',
      body: [
        'The money was never in pointing an ad straight at your offer. It is in the warm middle: a lead magnet that earns the email, a nurture sequence that builds trust, then the offer to someone who already wants it. A lead who has had a few useful emails from you is an easier sale than a stranger landing on a sales page.',
        'The problem is that running that machine takes content volume and funnel plumbing most coaches do not have time to build. So the default becomes manual: pushes that drain you, DMs you answer one by one, revenue that swings with how much energy you had that month. You are either heads-down filming or heads-down selling, never both.',
        'Evergreen content and a funnel built to convert change the shape of the business. The top of funnel fills without you filming daily, your site turns viewers into booked calls while you coach, and signing someone becomes an offer to a warm audience instead of starting from zero.',
      ],
    },
    // "~2x qualified leads" and "Multiples higher conversion" were removed.
    // Neither carried a source, and "Multiples" is a hedge word standing in
    // for a number nobody could produce. A hype-literate course creator in
    // the buyer panel spotted both instantly and said they fired her
    // funnel-trick radar, which is the precise opposite of what a stat block
    // is for. Replaced with mechanism and with facts we can actually stand
    // behind, which is the same call already made on the DTC page.
    stats: [
      { value: 'Own it', label: 'an email list is yours, the algorithm is not' },
      { value: 'Evergreen', label: 'content fills the top of funnel without you filming daily' },
      { value: '48 hr', label: 'turnaround on short-form edits' },
      { value: PILOT.priceLabel, label: 'Pilot, and you keep everything we make' },
    ],
    pipeline: {
      input: { label: 'You teach one session', detail: 'A workshop, client call, or 30 min to camera' },
      outputs: [
        { label: 'Evergreen short-form', benefit: 'Fills the funnel every week', count: '8-9/mo', kind: 'reel' },
        { label: 'Photo and carousel posts', benefit: 'Keeps you in the feed', count: '8/mo', kind: 'post' },
        { label: 'Extra clips from sessions', benefit: 'Up to 5 a month, free', count: '5/mo', kind: 'video' },
        { label: 'Site tune-up', benefit: 'Turns viewers into leads', count: 'Month one', kind: 'site' },
      ],
      outcomes: ['Audience', 'Applications', 'Enrolled'],
    },
    authority: {
      eyebrow: 'Why your face is the funnel',
      // Was "People do not buy courses." The page had already been widened at
      // the headline and the FAQ to cover ongoing programs and memberships,
      // then told the coach two sections later that this is about courses
      // after all. A fitness coach running rolling enrolment stopped reading
      // here. "The program" covers a course, a cohort, a membership and a
      // one-to-one roster without inventing a word for them.
      headline: 'People do not buy the program.',
      headlineAccent: 'They buy the person teaching it.',
      intro: [
        'Every coach who out-earns you with a worse program is winning on one thing: trust at scale. A buyer cannot evaluate what you actually teach before paying for it, so they evaluate you: how you explain things, whether your thinking feels worth paying for. Your content is the free sample of your coaching, and it is doing the selling long before your sales page does.',
        'The trap is that trust-building content takes exactly the energy your coaching already consumes. A full week of clients means filming happens at night or not at all. So revenue swings with your energy, and the business never leaves survival mode. The fix is not more effort. It is a machine that keeps teaching-you visible when the real you is off.',
      ],
      split: {
        left: {
          tag: 'Before the sale',
          title: 'Filling the room',
          points: [
            'Evergreen short-form keeps discovery running daily without you filming daily. One workshop becomes weeks of clips.',
            'A lead magnet converts viewers into an email list you own, so the algorithm stops deciding how many people hear your offer.',
            'Posts and SEO blogs that answer real client questions build the trust a cold sales page cannot, before anyone books a call.',
          ],
        },
        right: {
          tag: 'After the sale',
          title: 'Keeping the room',
          points: [
            'Polished session and module edits make the program feel worth what they paid, which is what drives referrals and testimonials.',
            'Consistent content keeps past clients engaged, and a past client is your cheapest future one.',
            'Signing someone becomes an offer to a warm list instead of a sprint from zero every quarter.',
          ],
        },
      },
      takeaway:
        'Your energy should go into teaching. Ours goes into making sure a full room is watching when you do.',
    },
    deliverables: [
      { title: 'Own your audience, not rent it', desc: `On ${GROWTH.name}, your funnel and site rebuilt in month one, with conversion tracking: a lead magnet, opt-in page and booking or sales page feeding the platform you already use. How many people hear your offer stops depending on the algorithm.` },
      { title: 'Stay visible without filming daily', desc: 'One workshop or session becomes weeks of evergreen clips. Discovery keeps running on your worst weeks, which is exactly when it used to stop.' },
      { title: 'Get found when clients search', desc: `SEO blogs on the problems your clients search for: 2 a month on ${PRESENCE.name}, 12 on ${GROWTH.name}. Plus pages and structured data so Google and AI tools like ChatGPT can find and quote you.` },
      { title: 'Make the program feel worth the price', desc: `The ${COURSE_SPRINT.name} (${COURSE_SPRINT.priceLabel}, fixed) turns your recordings into finished lessons with captions, chapter titles and a workbook, uploaded into Kajabi, Teachable, Thinkific or Skool. Production quality is what clients share and refer.` },
      { title: 'Scale cold traffic safely', desc: `When you run ads on ${GROWTH.name}: 6 ad creatives a month that send strangers to the lead magnet instead of straight at your offer, so paid spend feeds the funnel.` },
    ],
    transformFrom: 'Filling the roster is a manual sprint, heads-down filming or heads-down selling, never both, and revenue swings with your energy.',
    transformTo:
      'Evergreen content fills the funnel, your site turns viewers into booked calls, and filling the roster stops depending on how much energy you had that month.',
    services: [
      { slug: 'websites-funnels',      name: 'Funnels & Lead Pages', why: 'The core. Lead magnet, opt-in and booking page. This is what turns scattered content into signed clients.', weight: 'Core' },
      { slug: 'video-editing',         name: 'Short-Form Video',     why: 'Evergreen clips that fill the top of funnel daily, without you filming daily.',                                       weight: 'High' },
      { slug: 'automations',           name: 'Automations',          why: 'Email nurture and DM flows that keep following up with leads while you coach.',                                        weight: 'High' },
      { slug: 'ad-creatives',          name: 'Ad Creatives',         why: 'Drive cold traffic into the lead magnet, not straight at the offer.',                                                 weight: 'Medium' },
      { slug: 'linkedin-ghostwriting', name: 'Social & Authority',   why: 'Authority content that keeps the audience warm, whether enrolment is rolling or opens on a date.',                     weight: 'Medium' },
      { slug: 'blog-production',       name: 'Blog Production',       why: 'Evergreen organic discovery for coaches who want SEO, not just paid.',                                                 weight: 'Medium' },
    ],
    starterStack: 'Start with Funnel + Automations (nurture) + Short-Form Video. Add Ad Creatives to scale once the funnel converts.',
    // Pricing card copy: one who-line and 4 to 5 highlights per plan, each a
    // restatement of the plan's scope in lib/pricing.ts. Prices come from
    // lib/pricing.ts; the full scope is on /pricing.
    planCards: {
      pilot: {
        who: 'For coaches who want to see real work before paying monthly.',
        points: [
          '6 short-form edits from your talks, sessions or episodes',
          '2 authority posts or carousels, captions ready',
          '1 long-form SEO blog that feeds your funnel (1,500 words, sourced)',
          'Content audit and a 30-day content plan',
          'No retainer. You keep everything made.',
        ],
      },
      presence: {
        who: 'For coaches who want to show up every week without filming more.',
        points: [
          '8 to 9 short-form videos a month from your talks and sessions',
          '8 authority posts or carousels a month',
          '2 SEO blogs a month on the problems your clients search for',
          'Up to 5 extra clips a month from episodes you already have, free',
          'We schedule and post every approved piece',
        ],
      },
      growth: {
        who: 'For coaches ready to have content, funnel and search handled.',
        points: [
          '12 SEO blogs a month that bring in and warm up future clients',
          '20 authority and nurture posts a month',
          '10 short-form edits, 10 clips and 2 long-form webinar or session cuts a month',
          'Funnel and site rebuilt in month one, with conversion tracking',
          'Month-one audit of what ChatGPT, Claude, Gemini and Perplexity say about you',
        ],
      },
    },
    faq: [
      { q: 'Can you edit my course or my YouTube channel too?', a: `Yes. The Course Sprint is ${COURSE_SPRINT.priceLabel}, fixed: we turn your recordings or YouTube videos into 4 to 6 lessons plus a welcome lesson, with a workbook, uploaded into Kajabi, Skool, Thinkific or Teachable (see course video editing for coaches). The YouTube Channel plan is ${CHANNEL.priceLabel} a month for 5 long-form edits and 20 Shorts (see YouTube video editing).` },
      { q: 'I already have a course or coaching platform. Do you replace it?', a: 'No, we build the funnel that feeds it. On Growth, your site and funnel are rebuilt in month one with conversion tracking: lead magnet, opt-in, and booking or sales page, sending leads into whatever you already run on, whether that is a cohort platform, an ongoing coaching program, or a membership (Kajabi, Teachable, Thinkific, Skool, and the rest).' },
      { q: 'Can you edit my course modules too, not just marketing content?', a: 'Yes. Module editing, including lecture cuts, lower thirds, chapter markers, and branded intros, is part of our video service, alongside the evergreen short-form that fills your funnel.' },
      { q: 'Do you write email or DM nurture sequences too?', a: 'Not inside a monthly plan. The plans cover the content that warms people up (short videos, posts and SEO blogs) and, on Growth, the funnel pages and conversion tracking. An email or DM sequence that follows up with leads is an Automations build, scoped and priced in writing on a call before you pay.' },
      // Reframed from "I launch live a few times a year" so it answers the
      // coach running rolling enrollment first, then covers launches second.
      // A fitness coach with an ongoing program read this page and concluded
      // none of it was his business, because every question assumed a cart
      // that opens and closes.
      { q: 'I run an ongoing program rather than launching a few times a year. Does this fit?', a: 'Yes. Evergreen content keeps new people finding you and warming toward your program on rolling enrollment, with no cart-open date required. If you do run the occasional live launch as well, the same warmed audience is already primed for it instead of starting from zero.' },
      // Answers the objection a hype-literate coach raises but rarely says out
      // loud: that automated nurture will feel manipulative to an audience
      // built on trust.
      { q: 'Will the content feel fake or manipulative to my audience?', a: 'Only if a stranger writes it. Your videos are cut from your own talks and sessions, and posts and blogs are written from the way you already talk to clients. You approve every piece before it is posted and can pull anything that does not sound like you. Automated email or DM follow-up is not part of a plan; if you add it later as a separately quoted Automations build, you approve every message the same way.' },
    ],
  },

  // ── 4. DTC & E-Commerce ────────────────────────────────────────────────────
  {
    key: 'dtc',
    name: 'DTC & E-Commerce',
    icon: 'shopping',
    accentColor: '#10b981',
    metaTitle: 'DTC Ad Creative on Subscription',
    metaDescription:
      `Ad creative for DTC and e-commerce brands: 6 static and video ads a month on the ${GROWTH.priceLabel} ${GROWTH.name} plan, plus short-form edits and landing pages.`,
    eyebrow: 'For DTC & E-Commerce Brands',
    heroHeadline: 'DTC content and ad creative,',
    heroHeadlineAccent: 'made every month.',
    heroSub:
      'Short videos, posts and SEO blogs every month, plus fresh static and video ads when you run them. Your brand gets found on Google and in AI answers.',
    answer:
      'EchoPulse Media is a done-for-you content studio that also works with DTC and e-commerce brands. We edit short-form and UGC-style videos from footage you already have, make posts and SEO blogs, and post everything you approve. On the Growth plan you also get 6 ad creatives a month when you run ads, and a rebuilt site with conversion tracking. Short-form edits come back within 48 hours, and you work directly with the founder, Lakshya Soni.',
    priceQuestion: 'How much does DTC ad creative and content cost?',
    keywords: ['DTC ad creative', 'UGC video ads', 'ad creative subscription', 'ecommerce content'],
    whyNow: {
      headline: 'Creative fatigue is the bottleneck now.',
      headlineAccent: 'Not your budget.',
      body: [
        'You are not asking whether ads work. You are bleeding because creative dies faster than you can replace it. Ad performance decays in days, not weeks, and by the time you have briefed a new batch, the current one has already spiked your CPA. The account is not broken. The creative pipeline is.',
        'Traditional production cannot keep up with that clock. Brief, shoot, edit, wait a week or two, pay hundreds per asset, and you get two or three pieces right as the last batch fatigues. Meanwhile the teams winning on paid social are running fifteen to twenty-five active variants per campaign and refreshing constantly. Volume is the moat.',
        'A subscription is the literal fix. Fresh creatives land every month, you test, the winners scale, and CPA stays sane instead of climbing every two weeks. The brands that treat creative as a steady pipeline instead of a periodic project are the ones whose numbers hold.',
      ],
    },
    stats: [
      // The four figures here were unsourced industry benchmarks (creative
      // lifespan, frequency ceiling, variant counts, UGC vs polished CPM), the
      // same ones already removed from the authority block below for that
      // reason. Replaced with facts from lib/pricing.ts a buyer can check.
      { value: '4/mo', label: 'static ad creatives on Growth, when you run ads' },
      { value: '2/mo', label: 'video ad creatives on Growth, when you run ads' },
      { value: '48 hr', label: 'turnaround on short-form edits' },
      { value: '2', label: 'free edits to start' },
    ],
    pipeline: {
      input: { label: 'You send product and brief', detail: 'Product footage, UGC, or brand assets' },
      outputs: [
        // Counts corrected September 2026. These read 20/mo, 12/mo and 8/mo,
        // which totalled 40 assets, while the Growth tier rendered directly
        // below on the same page says "6 ad creatives per month (4 static + 2
        // video)". A DTC founder in a buyer panel caught the gap on a single
        // scroll and called it a bait and switch, which is exactly what a
        // roughly 85% shortfall between the pitch and the contract is.
        // The pricing was the truth and the pipeline was aspirational, so the
        // pipeline came down rather than the price going up.
        { label: 'Static ad variants', benefit: 'Growth plan. Beats creative fatigue', count: '4/mo', kind: 'ad' },
        { label: 'Video ads', benefit: 'Growth plan. Stops the scroll', count: '2/mo', kind: 'reel' },
        { label: 'Short-form edits', benefit: 'Growth plan. Converts colder traffic', count: '12/mo', kind: 'video' },
        { label: 'Landing pages', benefit: 'Growth plan. Protects the click you paid for', count: 'Ongoing', kind: 'site' },
      ],
      outcomes: ['Fresh creative', 'Lower CPA', 'More orders'],
    },
    authority: {
      eyebrow: 'Why creative is the lever',
      headline: 'Your ad account is fine.',
      headlineAccent: 'Your creative pipeline is not.',
      intro: [
        'Once targeting went algorithmic, creative became the last real lever in paid social. Meta and TikTok decide who sees the ad; the only input you still control is what the ad is. That is why two brands with identical budgets get wildly different CPAs. The difference is not media buying skill, it is how fast they replace fatigued creative with fresh angles.',
        'Most DTC brands lose this game on cadence, not talent. The designer is busy, the founder approves ads in batches when they can, and by the time a new variant ships the old one has been decaying for a week. Fatigue is not an accident in that system. It is the schedule.',
      ],
      // `stats` deliberately omitted. The three figures that used to sit here
      // (7-14 day creative lifespan, ~3.0 frequency ceiling, 15-25 active
      // variants) were all sourced to "Industry benchmarks", which is not a
      // source a reader can check. Per the note on AuthorityStat above, the
      // rule is to show mechanism rather than invent a number, which is what
      // the coaches segment already does. The intro and the split below make
      // the argument on their own without asking anyone to trust an
      // unverifiable statistic.
      split: {
        left: {
          tag: 'The fatigue cycle',
          title: 'What is happening now',
          points: [
            'A winning ad decays within two weeks, and CPA climbs while you wait on the next batch.',
            'One or two concepts in-market means the algorithm has nothing to optimise between.',
            'Every new batch is a fire drill: brief, wait, revise, ship late.',
          ],
        },
        right: {
          tag: 'The refill system',
          title: 'What changes with us',
          points: [
            'Fresh statics and video ads every month, so replacements exist before fatigue hits.',
            'Each creative sized for the platform it runs on, with the next batch shaped by what your tests show.',
            'When an ad is working, the next creatives build on its angle while it is still winning, not after it dies.',
          ],
        },
      },
      takeaway:
        'You cannot out-bid creative fatigue. You can only out-produce it, and that is a production problem. Our side of the table.',
    },
    deliverables: [
      { title: 'Stop CPA creep before it starts', desc: `On ${GROWTH.name}, when you run ads: 6 fresh ad creatives a month (4 static, 2 video), so a replacement is ready before the current winner fatigues.` },
      { title: 'Convert colder audiences', desc: 'UGC-style and creator-format edits that read as a person, not an ad, mixed with product and offer creative so you test genuinely different ideas.' },
      { title: 'Give the algorithm something new to test', desc: 'Different concepts, captions, and platform-correct ratios across the 6 creatives each month. One or two ads in-market is not a test, it is a coin flip.' },
      { title: 'Protect the click you paid for', desc: `On ${GROWTH.name}, your site rebuilt in month one with conversion tracking, then tuned every month, so the traffic your ads earn stops leaking at the last step.` },
      { title: 'Get found when shoppers search', desc: `SEO blogs on what your buyers search for: 2 a month on ${PRESENCE.name}, 12 on ${GROWTH.name}. Plus pages and structured data so Google and AI tools can find and quote your brand.` },
    ],
    transformFrom: 'You burn through creative every two weeks and scramble, and by the time you brief a new batch the current CPA has already spiked.',
    transformTo:
      'Fresh static and video variants land on a subscription. You test, the winners scale, and CPA stays sane.',
    services: [
      { slug: 'ad-creatives',     name: 'Ad Creatives (Subscription)', why: 'The core. Fresh hooks shipped before fatigue kills CPA. This segment exists for this service.', weight: 'Core' },
      { slug: 'video-editing',    name: 'UGC & Short-Form Video',      why: 'UGC-style variants that out-perform polished brand content on cost and conversion.',             weight: 'High' },
      { slug: 'websites-funnels', name: 'Store & Landing Pages',       why: "Post-click experience that does not waste the click you paid for.",                              weight: 'High' },
      { slug: 'automations',      name: 'Email Automations',           why: 'Post-purchase and follow-up email flows, scoped and quoted on a call.',                           weight: 'Medium' },
      { slug: 'linkedin-ghostwriting', name: 'Brand & Social',         why: 'Organic presence and founder/brand story for brands that want it.',                              weight: 'Medium' },
      { slug: 'blog-production',  name: 'SEO Content',                 why: 'Product and education content for brands playing the organic long game.',                        weight: 'Medium' },
    ],
    starterStack: 'Start with the Ad Creatives subscription + Video Editing. Add email automations, quoted on a call, to lift LTV.',
    // Pricing card copy: one who-line and 4 to 5 highlights per plan, each a
    // restatement of the plan's scope in lib/pricing.ts. Prices come from
    // lib/pricing.ts; the full scope is on /pricing.
    planCards: {
      pilot: {
        who: 'For brands that want to see real work before paying monthly.',
        points: [
          '6 short-form video edits from footage you already have',
          '2 static or carousel posts, captions ready',
          '1 long-form SEO blog (1,500 words, sourced)',
          'Content audit and a 30-day plan',
          'No retainer. You keep everything made.',
        ],
      },
      presence: {
        who: 'For brands that want fresh content every week without more shoots.',
        points: [
          '8 to 9 short-form videos a month, edited to perform',
          '8 photo or carousel posts a month, captions ready',
          '2 SEO blogs a month on what your buyers search for',
          'Up to 5 extra clips a month from footage you already have, free',
          'We schedule and post every approved piece',
        ],
      },
      growth: {
        who: 'For brands ready to have content, website and search handled.',
        points: [
          '12 SEO blogs a month, written to rank on Google and get quoted by AI',
          '10 short-form edits, 10 clips and 2 long-form edits a month',
          '20 social posts a month across the platforms your buyers use',
          'Website rebuilt in month one, with conversion tracking',
          'When you run ads: 6 ad creatives a month (4 static, 2 video)',
        ],
      },
    },
    faq: [
      { q: 'How many ad variants do I get per month?', a: 'On Growth, 6 a month when you run ads: 4 static and 2 video. Ads are not in the Presence Engine. If you need more volume than that, it is a Custom scope, agreed in writing on a call before you pay.' },
      { q: 'Do you do UGC-style ads or only polished brand content?', a: 'Both. UGC-style is quicker and cheaper to make in volume, so we use it to test more ideas, and we keep polished work for the concepts that prove themselves. We mix formats and let your own results decide what scales.' },
      { q: 'Can you edit the footage we already have from creators?', a: 'Yes. Send us raw UGC, product footage, or creator clips and we cut them into your ad creatives, with captions and formats for each platform. On Growth that is 6 a month (4 static, 2 video) when you run ads.' },
      { q: 'Do you actually understand performance marketing, or are you just editors?', a: 'We are not media buyers and we do not run your ad account. That stays with you or your buyer. What we own is the creative pipeline: the hooks, formats and variants built around what performs on Meta and TikTok rather than what looks good in a portfolio. We work from your account data and test results, not guesses.' },
      { q: 'Do you manage the ad spend too?', a: 'Our core is the creative engine, the assets that beat fatigue. We work alongside your media buyer (or can advise on structure), but the subscription is built to keep your creative pipeline full, not to run your ad account.' },
    ],
  },

  // ── 5. Small Business Owners ───────────────────────────────────────────────
  {
    key: 'business-owners',
    // Rewritten 9 December 2026 for search and AI answers. The buyer is the
    // owner-operator of a local or service business (trades and home
    // services, clinics, salons, agencies, shops, restaurants,
    // consultancies) in the US, UK, Canada or Australia, with no time for
    // marketing. "Small business owners" is the phrase they type into Google
    // and ask ChatGPT, so it is the name, the H1 and the section headings
    // (ICPPage builds most headings from `name`). Consultancies are named
    // in the answer and FAQ so a national firm still sees itself here.
    name: 'Small Business Owners',
    icon: 'briefcase',
    accentColor: '#3b82f6',
    // 38 characters; the layout template adds " | EchoPulse Media" (56 total).
    metaTitle: 'Content Marketing for Small Businesses',
    metaDescription:
      `Done-for-you content marketing for small business owners: videos, posts, SEO blogs, your website and Google profile. From ${PRESENCE.priceLabel} a month, month to month.`,
    eyebrow: 'For small business owners',
    heroHeadline: 'Content marketing for',
    heroHeadlineAccent: 'small business owners.',
    // Two sentences, the price is the hard fact on the first screen.
    heroSub:
      `You run the business. We make your videos, posts and SEO blogs, post them, and keep your website and Google profile current, from ${PRESENCE.priceLabel} a month.`,
    answer:
      'EchoPulse Media is a done-for-you content marketing service for small business owners who have no time for marketing: trades and home services, clinics, salons, agencies, shops, restaurants and consultancies in the United States, the United Kingdom, Canada and Australia. EchoPulse makes short videos, social posts and SEO blogs, posts what you approve, and keeps your website, Google Business Profile and structured data current so customers can find you on Google, Google Maps and in AI answers like ChatGPT. You work directly with the founder, Lakshya Soni, who runs EchoPulse from Bhopal, India and works remotely with owners in those countries. Short-form edits come back within 48 hours.',
    priceQuestion: 'How much does content marketing cost for a small business?',
    keywords: [
      'content marketing for small business',
      'small business marketing services',
      'done-for-you marketing for small business',
      'Google Business Profile management',
      'small business website and SEO',
      'get my business found in ChatGPT',
    ],
    // Not rendered on the page today; kept true in case it is.
    whyNow: {
      headline: 'Customers search before they call.',
      headlineAccent: 'Most small businesses go quiet online.',
      body: [
        'Before someone books a plumber, a clinic or a consultant, they search on Google, check the Maps listing and, more and more, ask an AI tool like ChatGPT who to call.',
        'Most owners know they should post, blog and keep the website current. There is never time while running the business, so it stops the first busy week.',
        'EchoPulse does that work every week, so it keeps happening while you run the business.',
      ],
    },
    stats: [
      { value: '2/mo', label: `SEO blogs on ${PRESENCE.name}, 12 on ${GROWTH.name}` },
      { value: '48 hr', label: 'turnaround on short-form edits' },
      { value: PILOT.priceLabel, label: 'Pilot, and you keep everything we make' },
    ],
    pipeline: {
      input: { label: 'Send clips from your phone', detail: 'Job, shop or team footage, and a short weekly call' },
      outputs: [
        { label: 'Short-form video', benefit: 'Puts a face to the business', count: '8-9/mo', kind: 'reel' },
        { label: 'Photo and carousel posts', benefit: 'Keeps you in front of customers', count: '8/mo', kind: 'post' },
        { label: 'Extra clips from your footage', benefit: 'Up to 5 a month, free', count: '5/mo', kind: 'video' },
        { label: 'Site, Google profile, structured data', benefit: 'Easier to find on Google and Maps', count: 'Ongoing', kind: 'site' },
      ],
      outcomes: ['Found in search', 'Enquiries', 'Booked work'],
    },
    authority: {
      eyebrow: 'How small businesses get found',
      headline: 'How does a small business get found',
      headlineAccent: 'on Google and in AI answers?',
      intro: [
        'A small business gets found when three things are in place: a complete, current Google Business Profile, a website that says plainly what you do, where you work and how to book, and regular content that answers the questions customers type into Google and ask ChatGPT. Your Business Profile is the listing people see on Google Maps. AI tools answer from the pages and listings they can read.',
        'Most owners already know this. The problem is time. Posting stops the first busy week, the website has not changed since it went live, and the last agency sent reports instead of work you could see. EchoPulse makes the content and posts it every week, so it keeps happening while you run the business.',
      ],
      split: {
        left: {
          tag: 'Doing it yourself',
          title: 'Where most owners are now',
          points: [
            'Posting stops whenever the business gets busy, which is most weeks.',
            'A website that has not changed in years and brings in few enquiries.',
            'Hard to find on Google Maps, and not named when someone asks ChatGPT for what you do.',
          ],
        },
        right: {
          tag: 'Done for you',
          title: 'What changes with EchoPulse',
          points: [
            `Videos, posts and blogs made and posted every week on ${PRESENCE.name}, from one short weekly call.`,
            'Your website, Google Business Profile and structured data kept current.',
            'One person, Lakshya, who you talk to every week and who checks the numbers with you.',
          ],
        },
      },
      takeaway:
        'Nobody can promise you a Google ranking or a mention in ChatGPT, and we do not. What we promise is the work: made every week, redone until you would post it under your own name, and yours to keep.',
    },
    founderStory: {
      heading: 'Who is behind EchoPulse Media?',
      body: 'Lakshya Soni founded EchoPulse Media in 2025 and runs it from Bhopal, India, with Shaurya leading design and a small delivery team. Lakshya plans your content, joins your weekly call and reviews every piece. Clients are in the United States, the United Kingdom, Canada, Australia, Western Europe and India.',
      linkLabel: 'About Lakshya Soni',
      href: '/about/lakshya-soni',
    },
    resource: {
      text: 'Want to know what Google and ChatGPT say about your business today?',
      linkLabel: 'Get the free digital presence audit',
      href: '/free-audit',
    },
    deliverables: [
      { title: 'Videos and posts every week', desc: `8 to 9 short videos and 8 photo or carousel posts a month on ${PRESENCE.name}, made from job, shop or team footage you film on your phone. We schedule and post every piece you approve.` },
      { title: 'SEO blogs on what customers search', desc: `Researched, sourced blogs that answer the questions your customers type into Google and ask ChatGPT: 2 a month on ${PRESENCE.name}, 12 on ${GROWTH.name}.` },
      { title: 'A website that turns visits into enquiries', desc: `A free website tune-up in month one on ${PRESENCE.name}, then ongoing upgrades, or a full rebuild with conversion tracking on ${GROWTH.name}. You own the code and the domain.` },
      { title: 'Your Google Business Profile, kept current', desc: 'Your Google Business Profile, pages and structured data kept up to date. The Business Profile is the listing customers see on Google Maps, and AI tools read your pages and listings when they answer.' },
      { title: 'One call a week, with Lakshya', desc: `A 20 to 30 minute call every week on ${PRESENCE.name}: plan the week, go over the numbers, decide what to improve. No account manager in between.` },
      { title: 'An audit of what AI says about you', desc: `On ${GROWTH.name}, month one starts with an audit of your site, Google profile, socials and what ChatGPT, Claude, Gemini and Perplexity say about you, with fixes ranked and tracked.` },
    ],
    transformFrom: 'Posting stops when you get busy, and the website brings in little.',
    transformTo:
      'Content goes out every week, and your site and Google profile stay current.',
    // services[0] is the "How ... works" link in the answer band.
    services: [
      { slug: 'seo-aeo',               name: 'SEO and AI Search',     why: 'Pages, structured data and sourced blogs so Google and AI tools can find and quote you.',          weight: 'Core' },
      { slug: 'websites-funnels',      name: 'Websites & Funnels',    why: 'A fast site that says what you do and turns visits into enquiries.',                               weight: 'High' },
      { slug: 'blog-production',       name: 'Blog Production (SEO)', why: 'Sourced blogs on the questions your customers search for.',                                        weight: 'High' },
      { slug: 'video-editing',         name: 'Short-Form Video',      why: 'Short videos from your phone footage that put a face to the business.',                            weight: 'High' },
      { slug: 'automations',           name: 'Automations',           why: 'Capture and route every enquiry so nothing slips while you are on the job.',                       weight: 'Medium' },
      { slug: 'ad-creatives',          name: 'Ad Creatives',          why: 'Static and video ads for when you run paid campaigns.',                                            weight: 'Medium' },
    ],
    starterStack: `Start with ${PRESENCE.name}: weekly content, posting, 2 SEO blogs a month and your Google profile.`,
    planCards: {
      pilot: {
        who: 'For small business owners who want to see real work before paying monthly.',
        points: [
          '6 short-form edits from job, shop or team footage you already have',
          '2 static or carousel posts, captions ready',
          '1 long-form SEO blog on what your customers search for',
          'Content audit and a 30-day plan',
          'No retainer. You keep everything made.',
        ],
      },
      presence: {
        who: 'For small business owners who want to show up every week without the work.',
        points: [
          '8 to 9 short-form videos a month',
          '8 photo or carousel posts a month, captions ready',
          '2 SEO blogs a month on what your customers search for',
          'Google Business Profile, pages and structured data kept current',
          'We schedule and post every approved piece',
        ],
      },
      growth: {
        who: 'For small business owners ready to have content, website and search handled.',
        points: [
          '12 SEO blogs a month, written to rank on Google and get quoted by AI',
          'Website rebuilt in month one, with conversion tracking',
          'Month-one audit of your site, Google profile and what AI tools say about you',
          '20 social posts and 10 short-form edits a month',
          'A call every week and a weekly check of your numbers and plan',
        ],
      },
    },
    // Phrased the way owners ask Google and AI tools; each answer's first
    // sentence answers on its own. The pricing question (from icpFaq) comes
    // first, so this list plus that one makes 8.
    faq: [
      { q: 'Can someone do my small business marketing for me if I have no time?', a: `Yes. On ${PRESENCE.name}, your time is one 20 to 30 minute call a week. EchoPulse Media plans the content, sends a weekly shot list, edits the videos, writes the posts and blogs, and schedules and posts every piece you approve. The only part that needs you is filming, and footage from your phone works.` },
      { q: 'How do I get my small business to show up on Google Maps and in ChatGPT answers?', a: `Start with a complete, current Google Business Profile, a website that says plainly what you do and where, and pages that answer the questions customers ask. On ${PRESENCE.name}, EchoPulse keeps your Google Business Profile, pages and structured data current. On ${GROWTH.name}, month one includes an audit of what ChatGPT, Claude, Gemini and Perplexity say about you. Nobody can guarantee a ranking or an AI mention, and we do not promise either. The free digital presence audit shows where you stand today.` },
      { q: 'Why is my small business website not bringing in customers?', a: `Usually because it does not say clearly what you do, where you work and how to book, or because too few people find it. ${PRESENCE.name} includes a free website tune-up in month one, then ongoing upgrades. ${GROWTH.name} rebuilds the site in month one with conversion tracking. You own the code and the domain either way.` },
      { q: 'How long does SEO take to bring customers to a small business?', a: 'SEO and blogging usually take 3 to 6 months before meaningful search traffic, and nobody can promise a date. For one client, MagicBNB, average daily Google impressions went from 5.8 in April 2026 to 4,803 from 1 to 16 November 2026 (Google Search Console). That is one client, not a typical result. The case study lists what is still not working too.' },
      { q: 'I hired a marketing agency before and got nothing. How is EchoPulse different?', a: `You work with the founder, Lakshya Soni, not an account manager, and you can see the work before any monthly plan. Start with 2 free edits, or a ${PILOT.priceLabel} 14-day ${PILOT.name} where you keep everything made. Monthly plans are month to month, and a weekly call goes over what was made and what the numbers show.` },
      { q: 'Does EchoPulse work with small businesses in the US, UK, Canada and Australia?', a: 'Yes. EchoPulse Media is based in Bhopal, India and works remotely with small business owners in the United States, the United Kingdom, Canada and Australia, as well as Western Europe. Calls are over video, and prices are the same in US dollars everywhere.' },
      { q: 'Is CRM setup or lead follow-up automation included?', a: 'Not in the monthly plans. The plans make the content that brings enquiries in and keep your site and Google profile current. Catching and routing every form fill, DM or call to you or your team is an Automations build, scoped and quoted in writing on a call before you pay, using the tools you already have, or Zapier, Make or a webhook where there is no direct integration.' },
    ],
    schema: {
      serviceName: 'Content marketing for small business owners',
      serviceType: 'Content marketing, website and local search for small businesses',
      audienceType: 'Small business owners: owner-operators of local and service businesses, including trades and home services, clinics, salons, agencies, shops, restaurants and consultancies',
      audienceCountries: ['United States', 'United Kingdom', 'Canada', 'Australia'],
    },
  },
];

export function getIcp(key: string): IcpData | undefined {
  return icps.find((i) => i.key === key);
}

/** One sentence on price, from lib/pricing.ts, appended to each page's answer. */
export function icpPriceSentence(): string {
  return `Plans start with 2 free edits, then a ${PILOT.priceLabel} 14-day ${PILOT.name}. ${PRESENCE.name} is ${PRESENCE.priceLabel} a month and ${GROWTH.name} is ${GROWTH.priceLabel} a month, both month to month.`;
}

/**
 * The FAQ shown on an ICP page and emitted as its FAQPage JSON-LD, so the two
 * always match: the audience's pricing question first (answered from
 * lib/pricing.ts), then the page's own questions.
 */
export function icpFaq(data: IcpData): { q: string; a: string }[] {
  const price = {
    q: data.priceQuestion,
    a: `At EchoPulse Media you can start with 2 free edited videos, then a ${PILOT.priceLabel} ${PILOT.name}: 14 days, 6 short-form edits, 2 posts and 1 SEO blog, paid once. ${PRESENCE.name} is ${PRESENCE.priceLabel} a month for 8 to 9 short-form videos, 8 posts and 2 SEO blogs a month, with posting and a weekly call. ${GROWTH.name} is ${GROWTH.priceLabel} a month for 12 SEO blogs, 20 social posts and 22 video edits a month, a website rebuilt in month one and a month-one audit of what AI tools say about you. Both monthly plans are month to month. Every line of each plan is on the pricing page.`,
  };
  return [price, ...data.faq];
}
