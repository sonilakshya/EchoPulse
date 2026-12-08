import { PILOT, PRESENCE, GROWTH, COURSE_SPRINT, CHANNEL } from './pricing';

const PILOT_P = PILOT.priceLabel;
const PRESENCE_P = PRESENCE.priceLabel;
const GROWTH_P = GROWTH.priceLabel;

export interface ServiceData {
  slug: string;
  name: string;
  tagline: string;
  heroSub: string;
  /**
   * <meta description>, 120 to 160 chars.
   *
   * Separate from `heroSub` on purpose. `heroSub` is a 2 to 4 sentence pitch
   * paragraph written for someone already on the page; it runs 251 to 448
   * characters. Google truncates snippets around 155, so using it as the
   * description meant every service page got cut mid-sentence and the actual
   * value proposition never reached the SERP. lib/icpData.ts already keeps
   * these fields separate; this matches that.
   */
  metaDescription: string;
  accentColor: string;
  problemHeadline: string;
  problemBody: string;
  problemPoints: string[];
  solutionHeadline: string;
  solutionBody: string;
  steps: { num: string; title: string; body: string }[];
  /**
   * The delivery time shown in the Method section header, e.g.
   * "48-HOUR TURNAROUND" or "2 TO 8 WEEKS BY SCOPE".
   *
   * This exists because the header used to compute the timeline as
   * `steps.length * 2` and print "6 TO 7 DAYS", which is arithmetic on a step
   * count rather than a delivery estimate. Every service has three steps, so
   * every page promised 6 to 7 days, including the one whose own FAQ says a
   * SaaS MVP takes 4 to 8 weeks and the one whose pricing table lists 4 to 6
   * week builds. A buyer who read both had been given two different answers by
   * the same page.
   *
   * Must match a claim this service already makes in its own copy. Check
   * `steps`, `faq` and `deliverables` before changing it.
   */
  methodTimeline: string;
  /** `href` adds a text link under the card (`linkLabel`, default "See the details"). */
  deliverables: { icon: string; title: string; desc: string; href?: string; linkLabel?: string }[];
  result: { client: string; role: string; stat: string; statLabel: string; body: string };
  testimonial: { quote: string; name: string; role: string };
  faq: { q: string; a: string }[];
}

export const services: ServiceData[] = [
  // Personal branding (added Dec 2026). The canonical SERVICE page for the
  // personal branding cluster ("personal branding agency", "done-for-you
  // personal branding services"). /founders/personal-branding (niche page) and
  // /affordable-personal-branding-for-founders (price-led landing page) link
  // here. Every deliverable below is a scope line in lib/pricing.ts; nothing
  // here is new. No personal-branding case study exists, so the result block
  // shows MagicBNB with its limits stated.
  {
    slug: 'personal-branding',
    name: 'Personal Branding',
    tagline: 'Posts, short videos, your website and search, planned together.',
    heroSub: `Done-for-you personal branding for founders: we plan what you post, edit your short videos, write your LinkedIn posts, publish everything you approve, and keep your website and Google presence saying the same thing. You work 1:1 with Lakshya Soni, the founder, on a weekly call. Month to month at ${PRESENCE_P}.`,
    metaDescription: `Done-for-you personal branding for founders: LinkedIn posts, short videos, your website and search, run 1:1 by founder Lakshya Soni. From ${PRESENCE_P} a month.`,
    accentColor: '#e11d48',
    problemHeadline: 'People look you up before they reply. What do they find?',
    problemBody: 'Buyers, investors and hires search your name before they say yes. Too often they find a LinkedIn profile that went quiet months ago, a few videos with no captions, and a website that describes the business you had two years ago. None of it is wrong, but none of it builds trust, and you do not have the hours to fix it yourself.',
    problemPoints: [
      'Posts that start strong and stop after three weeks',
      'Footage on your phone that never gets edited',
      'A website that no longer matches what you sell or say',
      'Nobody looking at the numbers to decide what to post next',
      'Agencies that hand you to an account manager after the sales call',
    ],
    solutionHeadline: 'Your posts, videos, website and search, planned together and run with you every week.',
    solutionBody: 'We start from what you tell us on the first calls, then plan the month with you: what to film, what to post and what to fix on your website. We edit the videos, write the posts, schedule and publish everything you approve, and keep your pages and Google Business Profile in shape so you show up on Google and ChatGPT. Every week, Lakshya goes over the numbers with you and decides what to improve next.',
    methodTimeline: 'WEEKLY CALL, MONTH-TO-MONTH',
    steps: [
      { num: '01', title: 'See the work first', body: `Send footage you already have and get 2 edited videos back within 48 hours, free. Or start with the ${PILOT_P} Pilot: 14 days with a recorded strategy session, a brand brief, 6 short-form edits, 2 posts, 1 sourced blog, a content audit and a 30-day plan.` },
      { num: '02', title: 'Set the foundations', body: 'In month one on Presence Engine: a monthly content calendar, a weekly shot list and help filming, plus a free website tune-up so your site says what your posts say.' },
      { num: '03', title: 'Every week after', body: 'A 20 to 30 minute call with Lakshya to plan the week, go over the numbers and decide what to improve. We schedule and post every approved piece, and reply within 3 hours in the workday.' },
    ],
    deliverables: [
      { icon: '📞', title: 'A weekly call with the founder', desc: '20 to 30 minutes every week with Lakshya Soni: plan the week, go over the numbers, decide what to improve.' },
      { icon: '🗓️', title: 'A plan you approve', desc: 'A monthly content calendar, a weekly shot list and help filming, so you know what to record before you press record.' },
      { icon: '🎬', title: '8 to 9 short videos a month', desc: 'Short-form videos with hooks, captions and pacing done, plus up to 5 extra clips a month cut from footage you already have, free.' },
      { icon: '✍️', title: '8 posts a month in your voice', desc: 'Photo or carousel posts with captions ready, written from what you tell us on the weekly call. Nothing goes out until you approve it.' },
      { icon: '📤', title: 'Posted for you', desc: 'A posting plan for what goes where and when, and we schedule and post every piece you approve.' },
      { icon: '🌐', title: 'Your website, kept current', desc: 'A free website tune-up in month one, then ongoing upgrades, so the page people land on says what you say.' },
      { icon: '🔎', title: 'Found on Google and ChatGPT', desc: 'Pages, your Google Business Profile and structured data, so people who search your name or your field can find you.' },
    ],
    result: {
      client: 'MagicBNB, a software company',
      role: 'Full marketing, including founder content on Instagram and LinkedIn',
      stat: '5.8 to 4,803',
      statLabel: 'average daily Google impressions, April 2026 against 1 to 16 November 2026',
      body: 'This came from the whole marketing system: the site, the content plan, articles, Instagram and LinkedIn founder content, ads and tracking. It measures search impressions for a company, not a personal brand, and it is one client, not a typical result. The click-through rate was still 0.44 percent from 18 August to 16 November 2026. The full case study prints the export and what is still broken.',
    },
    testimonial: {
      quote: 'I take the calls myself because personal branding only works when the person running it understands what you actually think. A reputation is built over years, and I would rather be on that call every week than hand you to someone who has never met you.',
      name: 'Lakshya Soni',
      role: 'Founder, EchoPulse',
    },
    faq: [
      { q: 'What does a personal branding agency actually do?', a: 'It plans, makes and publishes the content that shapes what people find when they look you up. With us that means LinkedIn posts and carousels written from your own stories, short videos edited from footage you record, a website that matches, and pages and a Google profile that help you show up in search and AI answers.' },
      { q: 'What does it cost?', a: `The sample of 2 edited videos is free. The Pilot is ${PILOT_P} for 14 days. Presence Engine is ${PRESENCE_P} a month and Growth is ${GROWTH_P} a month, both month to month. Bigger scopes are quoted in writing first.` },
      { q: 'Who will I actually work with?', a: 'Lakshya Soni, the founder, takes your calls and leads the work. Shaurya, our design lead, handles design. A small team edits and writes against your brief. You are not handed to an account manager you have never met.' },
      { q: 'Do you do PR or get me into the press?', a: 'No. We do content, your website and search visibility. We do not sell press placements, media training or speaking bookings. If PR is what you need, hire a PR firm; we are happy to work alongside one.' },
      { q: 'Do you guarantee followers or leads?', a: 'No. We commit to what we control: the number of posts and videos, a 48-hour turnaround on short-form edits, re-dos until you would post it under your own name, and a weekly look at the numbers. A reputation builds over months.' },
      { q: 'What actually happens on the call?', a: '15 minutes with Lakshya, the founder. Lakshya looks at your site and your last few posts and tells you the first three things to fix.' },
    ],
  },
  {
    slug: 'video-editing',
    name: 'Video Editing',
    tagline: 'Short and long-form video edited for each platform.',
    heroSub: 'Whatever needs cutting, we cut it. YouTube long-form, podcast episodes and highlight cuts, course module edits, Reels and TikToks, cinematic property work, talking-head founder content. One team cuts all of it, paced for the platform each video is going to. Short-form edits come back in 48 hours; long-form depends on the length.',
    metaDescription: 'Video editing for founders: Reels, YouTube long-form, podcasts, and course modules. One team, every format. Short-form edits back in 48 hours.',
    accentColor: '#E8541A',
    problemHeadline: 'Great footage. Mediocre results.',
    problemBody: 'You record, post, and watch the views stall. The drop-off is brutal, the engagement is flat, and you cannot tell whether the content or the edit is the problem. In our experience it is almost always the edit.',
    problemPoints: [
      'Slow intros that lose viewers in the first 2 seconds on mobile',
      'No retention hooks, no pattern interrupts, no story arc',
      'Generic captions and static text overlays that add zero energy',
      'No platform-specific formatting for Reels, TikTok, Shorts, YouTube, or course modules',
    ],
    solutionHeadline: 'Every kind of edit. One team.',
    solutionBody: 'YouTube long-form, podcast cuts, course modules, short-form for the algorithm, cinematic real estate, talking-head founder content, motion graphic ads. Speed ramps, sound design, captions, color grade. Whatever the format demands, we cut it with the shot grammar tuned to where it is shipping, and you deal with one team for all of it.',
    methodTimeline: '48-HOUR TURNAROUND',
    steps: [
      { num: '01', title: 'You Send Footage', body: 'Upload anything: podcast episode, YouTube vlog, course module, drone footage, walkthrough, talking head, ad. Drop it in our shared folder with a 2-line brief on the goal.' },
      { num: '02', title: 'We Edit and Optimize', body: 'Editor cuts retention-first, applies sound design, color grade, and adds platform-specific captions. Optional motion graphic add-ons. 48-hour standard turnaround on short-form edits.' },
      { num: '03', title: 'You Approve and Ship', body: 'Revisions until you are satisfied. We deliver master file plus mobile-optimized exports for every platform you publish to.' },
    ],
    deliverables: [
      { icon: '🎬', title: 'Short-form edits', desc: 'Reels, TikToks and Shorts with hooks, captions, pacing and music, exported for each platform. 8 to 9 a month on Presence Engine, 10 a month on Growth.' },
      { icon: '📺', title: 'YouTube long-form', desc: `Educational videos, workshops and talks, cut for watch time. The YouTube Channel plan is ${CHANNEL.priceLabel} a month for 5 long-form edits and 20 Shorts.`, href: '/youtube-video-editing', linkLabel: 'YouTube video editing for coaches and business owners' },
      { icon: '🎙️', title: 'Podcast edits and highlights', desc: 'Full episode edits count toward the 2 long-form edits a month on Growth, or are quoted on Custom, with highlight clips counted in your monthly clip total.' },
      { icon: '🎓', title: 'Course module editing', desc: `Lessons, workbook and upload for Kajabi, Teachable, Thinkific or Skool, or your YouTube videos turned into a course. The Course Sprint is ${COURSE_SPRINT.priceLabel}, fixed.`, href: '/coaches/course-video-editing', linkLabel: 'Course video editing for coaches' },
      { icon: '🏠', title: 'Listing tours and brand films', desc: 'Lakshya edited listing tours for more than 200 agents at a Canadian real estate media company before EchoPulse. Short listing reels count as short-form edits; longer films are quoted on Custom.' },
      { icon: '✨', title: 'Motion and sound design', desc: 'Animated logos, kinetic text, sound effects and audio mastering beyond a standard edit. Quoted on Custom.' },
    ],
    result: {
      client: 'EchoPulse',
      role: 'Production benchmarks',
      stat: '48 hr',
      statLabel: 'turnaround on short-form edits',
      body: 'Before EchoPulse, Lakshya edited listing tours for more than 200 agents at a Canadian real estate media company. Short-form edits come back within 48 hours, re-done until you would ship them under your own name.',
    },
    testimonial: {
      quote: 'Good editing is mostly listening. The first few edits teach us how you talk and what your audience stays for, and every edit after that should need fewer notes. That only happens when the same people keep working with you month after month.',
      name: 'Lakshya Soni',
      role: 'Founder, EchoPulse',
    },
    faq: [
      { q: 'How fast is the turnaround?', a: 'Standard is 48 hours per short-form edit. Long-form takes longer, depending on the length of the video. If something is genuinely time-sensitive, a launch date or a listing going live, ask on the call or in the shared folder and we will tell you honestly whether a faster turnaround is possible that week.' },
      { q: 'How do I send footage?', a: 'We set up a shared Google Drive or Dropbox folder for each client. Upload your raw footage with a brief. We handle the rest.' },
      { q: 'Do you edit for all platforms?', a: 'Yes. Reels, TikTok, YouTube Shorts, YouTube long-form, LinkedIn video, podcast video, and listing-site MP4 exports are all standard.' },
      { q: 'What actually happens on the call?', a: '15 minutes with Lakshya, the founder. Lakshya looks at your site and your last few posts and tells you the first three things to fix.' },
    ],
  },
  {
    slug: 'linkedin-ghostwriting',
    name: 'LinkedIn Ghostwriting',
    tagline: 'LinkedIn posts and carousels written from your own words.',
    heroSub: 'LinkedIn posts and carousels for founders, written from a recorded onboarding interview of about an hour so they sound like you. You approve every post, then we schedule and publish it. Written to earn replies from real buyers and to build a reputation that lasts, with Lakshya, the founder, on your calls.',
    metaDescription: 'Done-for-you LinkedIn ghostwriting for founders, written from a recorded interview of about an hour so posts sound like you. You approve every draft.',
    accentColor: '#8b5cf6',
    problemHeadline: 'Most LinkedIn content reads like a robot wrote it. Your audience knows.',
    problemBody: 'You hire someone to write for you. The posts come back sounding like every other founder on the feed. Your audience can tell. Replies dry up. The post gets likes from bots and nothing from real buyers, real prospects, or real referrals. Your name is on it, but nothing about it sounds like you.',
    problemPoints: [
      'Generic hooks anyone could have written ("Here is the thing...")',
      'Em-dashes stuffed in as commas, twelve to a post',
      'Recycled buzzwords (delve, leverage, navigate, tapestry) in every paragraph',
      'No real stories, no specific POVs, no business context, just bland advice',
    ],
    solutionHeadline: 'One onboarding session. Posts that fit your business.',
    solutionBody: 'Every client starts with a recorded onboarding interview of about an hour at kickoff. We cover your offer, your buyers, your competitors, your wins, and the way you already talk about what you do. That session becomes the brief our writers work from on every post. Every draft gets read by a human who knows the brief, and rewritten if it sounds generic. Result: posts that fit your business and your buyers.',
    methodTimeline: 'MONTHLY CALENDAR, MONTH-TO-MONTH',
    steps: [
      { num: '01', title: 'Onboarding Interview', body: 'A recorded session of about an hour. We cover your offer, your buyers, your competitors, the wins you talk about, and the way you already describe your business. Compiled into a structured brief the whole team works from.' },
      { num: '02', title: 'Editorial Calendar', body: 'Monthly content calendar built from your brief, the questions your buyers actually ask, and what your audience responds to. We pick topics that earn replies as well as impressions. You approve each calendar before we write.' },
      { num: '03', title: 'Write, Edit, Ship', body: 'Drafts written against the brief. Read by a human editor who flags anything that sounds like generic LinkedIn. Rewritten until it fits. You approve every post before it publishes.' },
    ],
    deliverables: [
      { icon: '✍️', title: 'Posts', desc: '8 photo or carousel posts a month on Presence Engine, 20 social posts a month on Growth, and 2 in the Pilot. Each one is built on a story or an opinion you gave us.' },
      { icon: '📊', title: 'Carousels', desc: 'Carousels count toward your monthly post total, with the slides designed by our design lead.' },
      { icon: '🎙️', title: 'Brand brief', desc: 'On the Pilot and Growth, a brand brief written up from your recorded strategy session: your offer, your buyers, your stories and the phrases to avoid. You keep it if you leave.' },
      { icon: '📅', title: 'Posted for you on Presence Engine', desc: 'A posting plan for what goes where and when, and we schedule and post every piece you approve. On other plans you get approved posts ready to paste.' },
      { icon: '📈', title: 'The numbers', desc: 'On Presence Engine, the weekly call goes over impressions, comments, profile visits and messages from buyers. Growth has the same weekly call, plus a weekly audit of the numbers and plan.' },
    ],
    result: {
      client: 'Onboarding Interview',
      role: 'Kickoff standard',
      stat: '1 hour',
      statLabel: 'recorded onboarding session',
      body: 'Every engagement starts with a recorded onboarding session of about an hour where we map your offer, your buyer, and the way you already talk about your business. The transcript becomes the source brief for every post we write for you, for as long as you stay. Refreshed quarterly to stay aligned with how the business is evolving.',
    },
    testimonial: {
      quote: 'The structured onboarding brief is the whole difference. Without it you are guessing at someone\'s voice. With it you are working from the way they already describe their own business.',
      name: 'Lakshya Soni',
      role: 'Founder, EchoPulse',
    },
    faq: [
      { q: 'How is this different from hiring a freelance writer?', a: 'A freelance writer usually sends text. We start from a structured brand brief built from a recorded interview of about an hour with you, write against it, and post for you once you approve. On Presence Engine you also talk to Lakshya, the founder, every week about what is working, so the posts build on each other over months.' },
      { q: 'Will my audience know it is written by someone else?', a: 'That is the bar we write to. The brand brief is built from a recorded interview of about an hour, so every post is anchored to phrases and stories you have actually used, not to a template. You approve each draft before it goes out, so nothing publishes in a voice you would not use yourself.' },
      { q: 'How many posts per month?', a: `Presence Engine at ${PRESENCE_P} a month includes 8 photo or carousel posts a month. Growth at ${GROWTH_P} a month includes 20 social posts a month. Carousels count toward those totals.` },
      { q: 'Do I have to approve every post?', a: 'Yes. You see every draft before it publishes. Revisions are unlimited until you are satisfied with the post. Expect more changes on the first few posts while we learn how you talk, and fewer after that.' },
      { q: 'What actually happens on the call?', a: '15 minutes with Lakshya, the founder. Lakshya looks at your site and your last few posts and tells you the first three things to fix.' },
    ],
  },
  {
    slug: 'blog-production',
    name: 'Blog Production',
    tagline: 'Sourced blogs written for Google and AI answers.',
    heroSub: 'Long-form blogs written to rank on Google and to be quoted by ChatGPT, Claude and Perplexity when your buyers ask the questions you sell the answers to. Every statistic has a working source link, and a person edits every draft before you see it.',
    metaDescription: 'SEO blog writing for Google and AI answers such as ChatGPT and Perplexity: sourced statistics, outlines you approve, and a person editing every draft.',
    accentColor: '#f59e0b',
    problemHeadline: 'Your blog reads like a robot wrote it. Your readers can tell.',
    problemBody: 'You signed up for a content agency. They send you 4 blogs per month. 1,500 words each of vague, recycled prose with zero specific examples. Readers leave in seconds. Search traffic stays flat. Nobody is signing up.',
    problemPoints: [
      'Generic outlines with no specific angle or point of view',
      'Vague language: "many companies," "studies show," "experts say"',
      'Recycled buzzwords (delve, navigate, tapestry, in today\'s fast-paced world)',
      'No real examples, no real numbers, no real customer stories',
    ],
    solutionHeadline: 'Real research. Real writing. Human editing.',
    solutionBody: 'Every blog goes through eight steps: brand strategy, topic research, SERP analysis, outline approval, source research, draft, human edit, then title, meta description and slug. Real data, real customer examples, real expert quotes (with working source links). A human editor rewrites anything that sounds like generic AI output. The piece ships when it fits your business, not before.',
    methodTimeline: '2 SOURCED BLOGS A MONTH ON PRESENCE ENGINE, 12 ON GROWTH',
    steps: [
      { num: '01', title: 'Topic and Outline', body: 'Monthly topic calendar built from your brief, the questions your buyers are searching, and where you have real authority. You approve each outline before we research or write.' },
      { num: '02', title: 'Research and Draft', body: 'Real statistics with real source links. Real customer examples. Real expert quotes. The first draft is written against your brief, not pulled from a template.' },
      { num: '03', title: 'Edit and Ship', body: 'A human editor reads the draft, flags anything generic, rewrites until it sounds like your business. Each post comes with a title, meta description and slug.' },
    ],
    deliverables: [
      { icon: '📝', title: 'Long-form blogs', desc: '12 a month of 1,500 to 2,500 words on Growth, 2 a month of about 1,500 words on Presence Engine, and 1 of about 1,500 words in the Pilot. A person writes and edits the final draft.' },
      { icon: '🔬', title: 'Sourced statistics', desc: 'Every statistic and quote has a working source link. If a number cannot be sourced, it comes out of the post.' },
      { icon: '🎯', title: 'Title, meta and slug', desc: 'Each post comes with a title, meta description, slug and internal link suggestions.' },
      { icon: '✅', title: 'Outline approval', desc: 'You approve each outline before we research or write, so no post arrives on a topic or angle you would not stand behind.' },
      { icon: '📈', title: 'Weekly audit on Growth', desc: 'Every week we check what is ranking, what to refresh and what to write next, and adjust the plan.' },
    ],
    result: {
      client: 'How we keep the quality high',
      role: 'Three human checkpoints, every blog',
      stat: '3',
      statLabel: 'human checkpoints per blog',
      body: 'Three human checkpoints catch what AI misses: outline approval before research, source verification after research, and a final read for tone and fit before shipping. Those checks are what stop a draft you would never publish under your own name from reaching you.',
    },
    testimonial: {
      quote: 'Every statistic in a post we write has a working source link. If we cannot source a number, it does not go in, even when it would make the post more persuasive.',
      name: 'Lakshya Soni',
      role: 'Founder, EchoPulse',
    },
    faq: [
      { q: 'How long are the blogs?', a: 'Growth blogs are 1,500 to 2,500 words, and the Pilot blog is about 1,500. The length follows the question, and we do not pad.' },
      { q: 'Do you write generic listicles?', a: 'No. Every piece has a thesis. If we cannot find a specific angle or point of view your audience cares about, we propose a different topic.' },
      { q: 'How do you avoid blogs that sound like AI wrote them?', a: 'A human editor reads every draft and flags anything generic. We keep a running list of banned phrases (delve, navigate, in today\'s fast-paced world, and so on). If a draft does not fit your business, we rewrite until it does.' },
      { q: 'Do you provide SEO?', a: 'Yes. Every blog comes with a title, meta description, slug and internal link suggestions.' },
      { q: 'What actually happens on the call?', a: '15 minutes with Lakshya, the founder. Lakshya looks at your site and your last few posts and tells you the first three things to fix.' },
    ],
  },
  {
    slug: 'ad-creatives',
    name: 'Ad Creatives',
    tagline: 'Static and video ads, made from your content.',
    heroSub: 'Static and video ads for paid social. If you run ads, Growth includes six ad creatives a month, 4 static and 2 video, including new versions of whatever is working, so your account always has fresh creative.',
    metaDescription: 'Ad creative on the Growth plan: 6 ads a month, 4 static and 2 video, including new versions of what is working, made by the team behind your content.',
    accentColor: '#3b82f6',
    problemHeadline: 'Your best ad will wear out. Have the next one ready.',
    problemBody: 'An ad that works keeps getting the spend until its results slip, and Meta now groups near-identical ads together as one creative, so new headlines on the same video do not count as new ideas. The fix is genuinely new creative. But your in-house designer is overwhelmed and your freelancer is slow, so the same three variations keep running long after they stopped working, and the budget keeps going out the door behind them.',
    problemPoints: [
      'Same 3 ad variations running for 6+ weeks while CPAs creep up',
      'No fresh hooks, no new angles, no new visual language',
      'Slow turnaround from designers means creative refresh is always behind',
      'Generic ad templates that look identical to every competitor in your category',
    ],
    solutionHeadline: 'A creative subscription that ships before fatigue hits.',
    solutionBody: 'For businesses that run ads, Growth includes 6 ad creatives a month, 4 static and 2 video, built around new hooks for your audience. Delivery dates are set in each month\'s brief, and each creative is revised until you would run it.',
    methodTimeline: 'MONTHLY BRIEF, MONTH-TO-MONTH',
    steps: [
      { num: '01', title: 'Strategy and Hook Lab', body: 'Monthly creative kickoff: review last month\'s top performers, brainstorm new hooks, identify visual angles. Your team picks the angles you want produced.' },
      { num: '02', title: 'Production', body: 'Static designs in Figma, video ads cut from your existing footage or stock, motion graphic ads built in After Effects. Delivery dates are set in each month\'s brief.' },
      { num: '03', title: 'Iterate Based on Data', body: 'You ship. We monitor performance via your Meta or Google reports. Top performers get variations. Underperformers inform next month\'s creative direction.' },
    ],
    deliverables: [
      { icon: '🖼️', title: 'Static image ads', desc: 'Single-image and carousel ads for Facebook, Instagram and LinkedIn. 4 a month on Growth.' },
      { icon: '🎥', title: 'Video ads', desc: '15 to 60 second video ads cut from your footage, UGC or stock. 2 a month on Growth.' },
      { icon: '✨', title: 'Motion graphic ads', desc: 'Animated text ads, product showcases and explainers built in After Effects. Each one counts as one of your 2 video ads a month.' },
      { icon: '🎯', title: 'New versions of what works', desc: 'New versions of your best-performing ads come out of your 6 creatives a month, not on top of them.' },
      { icon: '📊', title: 'Monthly review', desc: 'A monthly report on which creatives won, why, and what to test next.' },
      { icon: '🚀', title: 'Creative through the month', desc: 'New creative lands through the month on the dates in the brief, so your account is not left waiting on one tired ad.' },
    ],
    result: {
      client: 'Subscription Model',
      role: 'Production rhythm',
      stat: '6',
      statLabel: 'ad creatives a month on Growth',
      body: 'Growth includes 6 ad creatives a month, 4 static and 2 video, with delivery dates set in each month\'s brief. That lets you replace ads as they tire instead of running the same few for months.',
    },
    testimonial: {
      quote: 'Most brands spend far more on media than on the ads that media shows. Having the next creative ready before the current one tires is the most useful thing a creative partner can do for that budget.',
      name: 'Lakshya Soni',
      role: 'Founder, EchoPulse',
    },
    faq: [
      { q: 'What platforms do you produce ads for?', a: 'Meta (Facebook + Instagram), TikTok, Google Display, LinkedIn, and Pinterest. Each ad is exported in the right specs and aspect ratios for the target platform.' },
      { q: 'Do I need to send you raw footage?', a: 'For video ads, yes. Though we can also use stock footage or existing UGC if you have it. For static and motion graphic ads, we work from your existing brand assets.' },
      // Replaces the two entries removed here in Sept 2026. Both restated the
      // "Our Promise" grid on the same page word for word (unlimited
      // revisions, month to month with 14 days notice), so the reader met the
      // same two facts twice within one scroll. This one answers the question
      // the page's whole argument rests on and is not answered anywhere else.
      { q: 'How do you actually stop creative fatigue?', a: 'Volume and rotation, not one hero ad. Growth gives you 6 creatives a month, 4 static and 2 video, new versions of whatever is performing come out of those 6, and we replace ads as they tire. Fatigue is a math problem: the fix is having the next creative ready before the current one dies.' },
      { q: 'What actually happens on the call?', a: '15 minutes with Lakshya, the founder. Lakshya looks at your site and your last few posts and tells you the first three things to fix.' },
    ],
  },
  {
    slug: 'websites-funnels',
    name: 'Websites and Funnels',
    tagline: 'Websites, landing pages and funnels, copy included.',
    heroSub: 'Fast websites for founders, coaches, business owners, real estate agents, and DTC brands. Brand sites, e-commerce stores, landing pages, property listings, course platforms, sales funnels, portfolios. Copy and design are written together, every page points to one next step, and every page is tested on real phones before launch.',
    metaDescription: 'Websites and sales funnels for founders, with conversion copy written in and tested on real phones before launch. Fixed price and delivery date in writing.',
    accentColor: '#10b981',
    problemHeadline: 'A pretty website that does not get you customers.',
    problemBody: 'Traffic lands on your site, scrolls for 8 seconds, and leaves. No inquiry. No booking. No sale. Your designer made it look beautiful, but the layout is wrong, the copy is fluff, and the call-to-action is buried. A beautiful site that does not convert is an expensive business card.',
    problemPoints: [
      'Hero section that does not tell visitors what you do or who you help',
      'No clear call-to-action above the fold',
      'Long contact forms that kill momentum instead of booking calls',
      'Generic stock photography that screams "we did not have a budget for real visuals"',
    ],
    solutionHeadline: 'Built around one next step.',
    solutionBody: 'We design and build around the one action you want a visitor to take. Each section has a job, and anything that does not help a visitor get in touch comes out. Every page is tested on real phones before launch.',
    methodTimeline: '1 TO 6 WEEKS BY SCOPE',
    steps: [
      { num: '01', title: 'Strategy and Wireframe', body: 'We map your visitor journey, define the single most important action, and wireframe a conversion-optimized layout before a single pixel is designed.' },
      { num: '02', title: 'Design and Copywriting', body: 'Copy and design developed simultaneously so the message reinforces the visual hierarchy. Conversion-driven copywriting included on every project.' },
      { num: '03', title: 'Build, Launch, Optimize', body: 'Built in Next.js, Framer, Webflow, or your platform of choice. Pre-launch testing on real devices. Conversion tracking set up, then 14 days of free fixes after launch.' },
    ],
    deliverables: [
      { icon: '🌐', title: 'Brand websites', desc: 'Marketing sites with home, about, services and contact pages, each page built around the next step you want a visitor to take.' },
      { icon: '🛍️', title: 'Online stores', desc: 'Shopify or custom-built stores, with product pages and a checkout flow written and designed together.' },
      { icon: '🏠', title: 'Listing and property sites', desc: 'Real estate listing pages, property showcase sites and agent sites, each listing with a clear way to book a viewing.' },
      { icon: '🎯', title: 'Sales funnels and landing pages', desc: 'Opt-in pages, sales pages, checkout flows, webinar pages and launch pages.' },
      { icon: '✍️', title: 'Copy included', desc: 'AI helps with research and first outlines; a person writes and reviews the final copy, together with the design so the words and the layout point at the same next step.' },
      { icon: '🔗', title: 'Integrations', desc: 'Stripe, Calendly, Kajabi, Teachable, GoHighLevel, ActiveCampaign, Shopify or your CRM, connected so leads and orders reach the tools you already use.' },
      { icon: '📊', title: 'Analytics and tracking', desc: 'GA4, Meta Pixel and conversion events set up at launch, so you can see which pages bring enquiries and where visitors drop off.' },
    ],
    result: {
      client: 'Performance Standard',
      role: 'Build engineering',
      stat: '14 days',
      statLabel: 'of free fixes after launch',
      body: 'Every page is tested on real phones before launch, conversion tracking is set up at launch, and for 14 days after launch we fix free of charge anything that does not work as the scope describes.',
    },
    testimonial: {
      quote: 'My background is computer science engineering. Performance is not a feature for me. It is the baseline. A slow page loses people before they read a word.',
      name: 'Lakshya Soni',
      role: 'Founder, EchoPulse',
    },
    faq: [
      { q: 'Which platforms do you build on?', a: 'Next.js (custom), Framer, Webflow, WordPress, Kajabi, GoHighLevel, ClickFunnels. We recommend based on your speed, customization, and team requirements.' },
      { q: 'Do you write the copy?', a: 'Yes. Every project includes conversion copywriting. We do not design around placeholder text and we do not let clients ship a beautiful site with weak copy.' },
      { q: 'How long does a website take?', a: 'Brand websites: 3 to 4 weeks. Sales funnels and landing pages: 1 to 2 weeks. Custom Next.js builds: 4 to 6 weeks depending on complexity.' },
      { q: 'Can you redesign my existing site?', a: 'Yes. Redesigns are common. We audit what is and is not converting before starting, so we keep what works and replace what does not.' },
      { q: 'What actually happens on the call?', a: '15 minutes with Lakshya, the founder. Lakshya looks at your site and your last few posts and tells you the first three things to fix.' },
    ],
  },
  {
    slug: 'automations',
    name: 'Automations',
    tagline: 'Replies, follow-ups and booking that run on their own.',
    heroSub: 'Custom AI agents and automation stacks that catch every lead the second it comes in, qualify it for you, and only put the serious ones on your calendar. Built with Make.com, ManyChat, GoHighLevel, and your existing CRM. A typical stack is live in 10 to 14 business days.',
    metaDescription: 'Automation stacks that catch every lead, qualify it, and book only serious buyers. Built on Make.com, ManyChat and your CRM. Live in 10 to 14 business days.',
    accentColor: '#E8541A',
    problemHeadline: 'You are doing manual work a system should be handling.',
    problemBody: 'Every day you reply to the same DMs, chase leads who never respond, and watch warm prospects go cold because the follow-up slipped. This is not a people problem. It is a systems problem. One well-built automation stack ends it.',
    problemPoints: [
      'DMs and comments going unanswered for hours or days',
      'Leads falling through the cracks with no automated follow-up',
      'Manually sending the same welcome and nurture emails over and over',
      'No system to qualify leads before they hit your calendar',
    ],
    solutionHeadline: 'One stack. Every lead captured. Every call booked.',
    solutionBody: 'We build your full automation stack using Make.com, ManyChat, GoHighLevel, ActiveCampaign, and your existing CRM. Every inquiry gets an instant response. Every interested prospect gets nurtured. Every qualified lead lands on your calendar pre-qualified.',
    methodTimeline: 'LIVE IN 10 TO 14 DAYS',
    steps: [
      { num: '01', title: 'Audit and Strategy', body: 'We map your full customer journey from first touchpoint to booked call and identify every gap where leads are slipping through. Output is a documented automation blueprint.' },
      { num: '02', title: 'Build and Integrate', body: 'We build your DM flows, email sequences, CRM pipelines, qualification forms, and calendar integration. Tested end-to-end before it goes live.' },
      { num: '03', title: 'Launch and Optimize', body: 'We go live, monitor for the first 30 days, and tune open rates, response rates, and conversion rates. The first 14 days of fixes are free; later changes are quoted before we start.' },
    ],
    deliverables: [
      { icon: '💬', title: 'DM automation', desc: 'ManyChat flows responding instantly to comments and DMs, qualifying leads, and driving them to book.' },
      { icon: '📧', title: 'Email sequences', desc: 'Welcome flows, nurture sequences, sales emails, and re-engagement campaigns that send on their own once a lead signs up.' },
      { icon: '📅', title: 'Calendar booking', desc: 'Booking flows that put people who pass your qualification rules on your calendar.' },
      { icon: '🔗', title: 'CRM setup', desc: 'GoHighLevel, HubSpot, ActiveCampaign, or your platform of choice. Wired so every lead is tracked end-to-end.' },
      { icon: '🎯', title: 'Lead qualification', desc: 'Application forms, scoring rules and filters you agree, so the people who reach your calls meet them.' },
      { icon: '📊', title: 'Analytics dashboard', desc: 'Live reporting on open rates, booking rates, and revenue attributed to each automation.' },
    ],
    result: {
      client: 'Stack Architecture',
      role: 'Build standard',
      stat: '14 days',
      statLabel: 'standard build time',
      body: 'A typical full automation stack (DM flows, email sequences, CRM pipelines, lead qualification, and calendar integration) takes 10 to 14 business days from kickoff to launch. A larger multi-platform build gets its own date in the written scope.',
    },
    testimonial: {
      quote: 'Automation is not the goal. The goal is your time back. The automation is just how we get there.',
      name: 'Lakshya Soni',
      role: 'Founder, EchoPulse',
    },
    faq: [
      { q: 'Which platforms do you build on?', a: 'Make.com, ManyChat, GoHighLevel, ActiveCampaign, HubSpot, Zapier, Airtable, and your CRM of choice. We work with your existing stack wherever possible.' },
      { q: 'How long does setup take?', a: 'Most full automation stacks are live in 10 to 14 business days. A larger multi-platform build gets its own date in the written scope.' },
      { q: 'Do I need a large audience?', a: 'No. Automation works at any audience size, and a small engaged list converts better than a large cold one. What matters is that every inbound message gets answered and every interested person gets followed up, which is exactly what the system handles. The size of the audience is what you grow next, not a prerequisite for the system to pay for itself.' },
      { q: 'Will the messages sound robotic?', a: 'Not if they are written properly. Every message is written against your brand brief, not pulled from a default template, and we run test conversations end to end before anything goes live so you can read exactly what your audience will receive.' },
      { q: 'What actually happens on the call?', a: '15 minutes with Lakshya, the founder. Lakshya looks at your site and your last few posts and tells you the first three things to fix.' },
    ],
  },
  {
    slug: 'apps-software',
    name: 'Custom Software and Apps',
    tagline: 'Software built around how your business already works.',
    heroSub: 'Internal dashboards, CRMs, client portals, booking flows and AI assistants, designed and built around the way your business actually runs. You get a written scope, a fixed price and a delivery date before you pay, working screens every week during the build, and the code in your own GitHub on launch day.',
    metaDescription: 'Custom software for small businesses: dashboards, CRMs, client portals and AI tools at a fixed price in writing. Code in your GitHub, yours once paid.',
    accentColor: '#06b6d4',
    problemHeadline: 'Your business has outgrown the tools it runs on.',
    problemBody: 'Orders live in one tool, customers in another, and the real numbers in a spreadsheet someone updates on Fridays. Staff call the owner or head office for answers a system should give them. Each tool almost fits, so your team bends its work around the software instead of the other way around, and it shows up as slow service, mistakes and evenings spent stitching data together.',
    problemPoints: [
      'Orders, customers and payments spread across tools that do not talk to each other',
      'A spreadsheet as the only place the real numbers live',
      'Staff asking the owner or head office the same questions every day',
      'Each location or team member working a slightly different way',
      'A client portal that is a shared folder and a long email thread',
    ],
    solutionHeadline: 'One system, built around your business, owned by you.',
    solutionBody: 'We design and build the software your team works in every day and the parts your customers see: a dashboard that shows every location live, a CRM shaped like your sales process, a portal where clients find everything after they pay, an assistant that answers from your own price list. Fixed price, fixed timeline, and the code handed over on launch day. For Whites & Brights we built one operating system for every outlet, and we still look after it.',
    methodTimeline: '2 TO 8 WEEKS BY SCOPE',
    steps: [
      { num: '01', title: 'Scope it in writing', body: `A free 15-minute call on where your customers wait and your team loses time. Then the ${PILOT_P} Build Blueprint: a written scope, a fixed price, a delivery date and clickable prototype direction within 14 days. If a custom build is not right for your stage, the Blueprint says so.` },
      { num: '02', title: 'Build in the open', body: 'Every week you get working screens you can click through, not mockups or status decks. You give feedback, we ship updates in days, and the people who will use it daily get a say in how it works.' },
      { num: '03', title: 'Ship and hand over the keys', body: 'Goes live with domain, hosting, analytics and team training done. You get the code in your GitHub, the documentation, a walkthrough video and 14 days of free fixes. After that, extend it with any developer, or ask us to quote changes in writing.' },
    ],
    deliverables: [
      { icon: '⚙️', title: 'Internal dashboards and operating systems', desc: 'Billing, orders, stock, staff and reports in one place, with every location visible live. Built around how your team already works, not how a generic tool thinks it should.' },
      { icon: '📇', title: 'A CRM shaped like your sales process', desc: 'The fields, stages and reminders your team actually uses, and nothing it does not.' },
      { icon: '💼', title: 'Client portals', desc: 'Onboarding, deliverables, billing, project status and files in one branded place your clients log into after they pay.' },
      { icon: '🤖', title: 'AI assistants that do real work', desc: 'An assistant that answers staff or customer questions from your own prices and policies, drafts replies your team edits and sends, or sorts incoming enquiries so the serious ones reach you first.' },
      { icon: '🚀', title: 'Your SaaS idea as a working product', desc: 'A first version with logins, payments and dashboards in 4 to 8 weeks, so you can sign up real users and learn what matters.' },
      { icon: '📱', title: 'Installable web apps', desc: 'Progressive web apps that install to the home screen, work on every device from one codebase, and update without app store approvals.' },
      { icon: '✨', title: 'Websites with motion and 3D', desc: 'For premium offers: pages where products and scenes move as the visitor scrolls, still built to load fast on mobile.' },
    ],
    result: {
      client: 'Whites & Brights, a laundry chain in Patna',
      role: 'One operating system for every outlet',
      stat: '$3,400+',
      statLabel: 'saved in running costs and losses, by our estimate with the client',
      body: 'We built the operating system that runs every Whites & Brights outlet: 13 store screens, a head office panel that sees every outlet live, and Brighty, an assistant that answers staff in Hindi, Hinglish and English at 0 monthly AI fees. By EchoPulse\'s estimate with the client, it has saved more than US$3,400 in running costs and losses since launch; the breakdown is not published. Lakshya Soni, the founder, led the product and engineering, and Shaurya, our design lead, led the design.',
    },
    testimonial: {
      quote: 'A business is only as good as the experience it gives customers and the system its team works in. We build both around how the business already operates, and we build them to last for years.',
      name: 'Lakshya Soni',
      role: 'Founder, EchoPulse',
    },
    faq: [
      { q: 'How much does custom software cost?', a: `It depends on what it has to do, so every build gets a fixed price in writing before you pay, and it does not change unless you approve a change. The first step is the Build Blueprint at ${PILOT_P}, which gives you the written scope, price and delivery date. Growth clients, at ${GROWTH_P} a month, get 20% off any build.` },
      { q: 'Will a custom client portal save me money on subscriptions?', a: 'Sometimes, and you can check it against your own invoices. Add up what you pay each month for the tools a portal would replace, and compare that with the fixed price in the Blueprint. If the numbers do not work for your business, we will tell you on the call rather than sell you a build.' },
      { q: 'I am not technical. Can I still work with you?', a: 'Yes. You do not need to know how it works. You only need to know what you want customers to experience and how you want your team to work. We translate the rest into software and explain every decision in plain words.' },
      { q: 'Why not use Webflow, Wix or an off-the-shelf tool?', a: 'Often you should, and we will say so. A custom build makes sense when your team bends its work around tools that almost fit, when the way you serve customers is what sets you apart, or when you need data from several places on one screen. If you go custom, you own it and can extend it whenever you want.' },
      { q: 'What does an immersive 3D website actually do for conversions?', a: 'Static sites have one job: communicate. 3D and motion sites do a second job: make the brand stick. The honest answer on numbers is that it depends on your offer and traffic, and we would rather tell you that than quote a multiple we cannot stand behind. It is worth it when being memorable changes the decision, such as high-ticket coaching, premium products and courses.' },
      { q: 'What does an AI tool actually do for my business?', a: 'Practical work. An assistant that answers staff or customer questions from your own price list and policies. An email helper that drafts replies your team edits and sends. A system that sorts incoming enquiries so your calendar fills with serious buyers. Brighty, built for Whites & Brights, runs on the shop\'s own PC with no monthly AI fees.' },
      { q: 'Will I really own the code?', a: 'Yes, once the build is paid in full. The project lives in your own GitHub account, and on full payment every line of it is yours. You can hire any developer to extend it. We do not hold code hostage, we do not host your product on our own account unless you ask, and you never pay us for access to your own product.' },
      { q: 'What if something breaks after launch?', a: '14 days of free fixes come with every build. After that, you can hire us per change at a rate we agree, hand the codebase to any developer, or ask us to quote changes in writing. We ship documented code, so any engineer can pick it up.' },
      { q: 'How does this work if I am already on a content plan?', a: `Growth clients, at ${GROWTH_P} a month, get 20% off any custom build. Standalone clients are welcome too, no monthly plan required.` },
      { q: 'Why work with a small team instead of a dev agency?', a: 'You talk to the people building it. Lakshya Soni, the founder, leads the build and Shaurya leads design, with a small team around them and no account managers in between. Feedback goes straight to the person making the change, and the scope, price and delivery date are fixed in writing before work starts.' },
      { q: 'Do you take equity instead of cash?', a: 'No. Fixed pricing keeps the relationship clean. Your equity should stay yours. Our incentive is shipping you working software, not negotiating a cap table.' },
      { q: 'What actually happens on the call?', a: '15 minutes with Lakshya, the founder. Lakshya looks at your site and your last few posts and tells you the first three things to fix.' },
    ],
  },
  {
    slug: 'seo-aeo',
    name: 'SEO and AI Search',
    tagline: 'Pages, structured data and sourced content for Google and AI search.',
    heroSub: `SEO and AI search is the work of getting your site shown in Google results and quoted in answers from tools like ChatGPT. It is part of the Growth plan, ${GROWTH_P} a month, month-to-month. The Presence Engine, ${PRESENCE_P} a month, covers the basics: your pages, Google Business Profile and structured data.`,
    metaDescription: `SEO and AI search for founders: pages, structured data and sourced blogs, from ${PRESENCE_P} a month. The MagicBNB numbers, and what is still broken.`,
    accentColor: '#f59e0b',
    problemHeadline: 'Your site is live, and almost nobody sees it in search.',
    problemBody: 'A site can be well designed and still be shown in Google a handful of times a day. Search engines and AI tools read your pages, your structure and the sources you cite before they show you to anyone. If those are thin, so is your reach.',
    problemPoints: [
      'Few pages that answer the questions your buyers type into Google',
      'Pages with no clear definition near the top for an AI tool to quote',
      'Missing or wrong structured data, titles and descriptions',
      'No Google Business Profile, or one that does not match your site',
      'Nobody reading the Search Console numbers every week',
    ],
    solutionHeadline: 'Pages, structure and sourced writing, measured every week.',
    solutionBody: 'We fix the pages and structured data first, then write blogs that answer real questions with working source links, and read your Search Console numbers to decide what to edit next. A person edits every piece before you see it.',
    methodTimeline: 'MONTHLY, MONTH-TO-MONTH',
    steps: [
      { num: '01', title: 'Look at what is there', body: 'We read your site, your Search Console data if you have it, and the questions your buyers search. You get a written list of what to fix first.' },
      { num: '02', title: 'Fix the pages and publish', body: 'Pages, titles, structured data and a Google Business Profile first. Then sourced blogs on the questions your buyers ask, each edited by a person.' },
      { num: '03', title: 'Read the numbers and adjust', body: 'Each month we review impressions, clicks and positions, and decide which pages to improve and what to write next.' },
    ],
    deliverables: [
      { icon: '🔎', title: `Presence Engine, ${PRESENCE_P} a month`, desc: 'Pages, Google Business Profile and structured data so you show up on Google and ChatGPT, plus a free website tune-up in month one and 2 SEO blogs a month.' },
      { icon: '📈', title: `Growth, ${GROWTH_P} a month`, desc: '12 long-form SEO blogs a month (1,500 to 2,500 words, sourced), the website rebuilt in month one and tuned every month after, and funnel optimization with conversion tracking.' },
      { icon: '📊', title: 'A weekly audit and a weekly call', desc: 'On Growth, the numbers and the plan are checked every week, and a call every week decides what changes next.' },
      { icon: '🧱', title: 'Pages built to be quoted', desc: 'A clear definition near the top of a page, question-style headings and short sourced answers, which are the parts search engines and AI tools lift.' },
      { icon: '✍️', title: 'Sourced writing', desc: 'Every statistic carries a working source link, and a person edits each post before it reaches you.' },
    ],
    result: {
      client: 'MagicBNB, a software company',
      role: 'One engagement, not a typical result',
      stat: '5.8 to 4,803',
      statLabel: 'average daily Google impressions, April 2026 against 1 to 16 November 2026',
      body: 'This is the one published search result, and it comes from the whole marketing system, not search work alone. It is not a promise for your site. The same export shows a click-through rate under half a percent, a small number of conversions and a broken link still sending visitors to a 404. The full case study prints all of it.',
    },
    testimonial: {
      quote: 'We have one published search case study. It lists what is still broken next to what worked, and we would rather you read that than a quote.',
      name: 'Lakshya Soni',
      role: 'Founder, EchoPulse',
    },
    faq: [
      { q: 'What is the MagicBNB result?', a: 'Daily Google impressions for magicbnb.io went from 5.8 in April 2026 to 4,803 in 1 to 16 November 2026. That is impressions, not sales. It came from the whole marketing system, and it is one case, so do not read it as typical. See /case-studies/magicbnb-seo-aeo for the export.' },
      { q: 'What is still not working on that case?', a: 'Click-through rate is still under half a percent, conversions are few, a broken inbound link still sends visitors to a 404, and some pages compete with each other for the same query. The case study lists each one with its status.' },
      { q: 'Do you guarantee rankings or AI citations?', a: 'No. Nobody outside Google controls rankings, and we do not publish AI citation counts. We commit to the work: the pages, the structured data, the sourced blogs and the weekly audit on Growth.' },
      { q: 'What do I get at each price?', a: `Presence Engine, ${PRESENCE_P} a month, covers pages, Google Business Profile, structured data and 2 SEO blogs a month. Growth, ${GROWTH_P} a month, includes 12 SEO blogs a month, the month-one AI search audit, the website rebuilt in month one and tuned monthly, funnel tracking, and a call and an audit every week. Both are month-to-month.` },
      { q: 'Who is this not for?', a: 'Anyone who needs customers this month, since search takes months. Sites with no product or offer yet. Anyone who wants a guaranteed position. And a very small site with a tight budget, where the free sample or the Pilot is a better first step.' },
      { q: 'What actually happens on the call?', a: '15 minutes with Lakshya, the founder. Lakshya looks at your site and your last few posts and tells you the first three things to fix.' },
    ],
  },
];

export function getService(slug: string): ServiceData | undefined {
  return services.find(s => s.slug === slug);
}
