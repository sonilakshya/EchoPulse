import {
  CHANNEL,
  COURSE_FREE_LESSON,
  COURSE_SPRINT,
  COURSE_SPRINT_FOUNDING,
  FREE_SAMPLE,
  PROMISES,
  type OfferPlan,
} from './pricing';

/**
 * Copy for the two video offer pages:
 *   /youtube-video-editing          the monthly YouTube Channel plan
 *   /coaches/course-video-editing   the fixed-price Course Sprint
 *
 * Research and the page specs: content/blog-data/_course-page/ (personas.md,
 * offer.md, seo.md). Prices come from lib/pricing.ts only. Every outside fact
 * carries its source and the day it was read (6 December 2026).
 *
 * Inline links in any paragraph use [text](/href). External links open in a
 * new tab with rel="noopener nofollow".
 *
 * House rules: no em or en dashes, no invented clients, results or reviews,
 * no reply-time promises, no notice periods, "Lakshya" not "he".
 */

export interface OfferCard {
  key: string;
  badge?: string;
  name: string;
  price: string;
  per: string;
  forLine: string;
  note?: string;
  lines: string[];
  cta: { label: string; href: string; booking?: boolean };
  featured?: boolean;
}

export interface OfferSection {
  id: string;
  heading: string;
  paras: string[];
  list?: string[];
  /** `dated` is a visible line directly above the table ("Prices read ..."). */
  table?: { caption: string; head: string[]; rows: string[][]; note?: string; dated?: string };
}

/** Line icons drawn in components/videoOffer/Icons.tsx. */
export type OfferIcon =
  | 'coach' | 'consult' | 'founder' | 'home' | 'youtube' | 'folder' | 'cut' | 'review' | 'upload'
  | 'phone' | 'call' | 'map' | 'gift' | 'captions' | 'workbook' | 'shorts' | 'thumb' | 'chat' | 'film';

/** A second clause shown in orange after a heading (the house headline move). */
type Accent = { accent?: string };

export interface CompareColumn {
  name: string;
  price: string;
  best: string;
  ours?: boolean;
  /** One value per CompareData.rows label, in the same order. */
  values: string[];
}

export interface VideoOfferPage {
  /** Which hero visual and real-work player the page gets. */
  kind: 'youtube' | 'course';
  path: string;
  track: string;
  metaTitle: string;
  metaDescription: string;
  serviceName: string;
  serviceType: string;
  audience: string;
  breadcrumb: { name: string; href: string }[];
  hero: {
    line1: string;
    accent: string;
    sub: string;
    facts: { value: string; label: string }[];
    /** The price, read straight from lib/pricing, and the line under it. */
    price: { main: string; note: string };
    /** One-line ticks: what gets edited, what comes back, how it works, who does it. */
    chips: string[];
    /** The text link beside the main button. */
    secondary: { label: string; href: string };
    /** One line under the buttons: what the call is, and the free way in. */
    micro?: string;
  };
  answer: { q: string; a: string[] };
  whoFor: { heading: string; intro: string; items: { icon: OfferIcon; title: string; body: string }[] } & Accent;
  problem: { heading: string; items: string[]; turn: string } & Accent;
  work: { heading: string; intro: string; note: string } & Accent;
  gets: { heading: string; intro: string; items: { title: string; body: string; icon: OfferIcon }[]; notIncluded: string[]; notHeading: string } & Accent;
  steps: { heading: string; intro?: string; items: { title: string; body: string; icon: OfferIcon; when?: string }[] } & Accent;
  plans: { heading: string; intro: string; cards: OfferCard[]; mainPlan: OfferPlan; door?: { title: string; body: string } } & Accent;
  compare: { heading: string; intro: string; rows: string[]; cols: CompareColumn[] } & Accent;
  sections: OfferSection[];
  founder: { heading: string; paras: string[] };
  proof: { heading: string; paras: string[]; video?: { id: string; title: string; label: string } };
  /** The lead under the proof strip heading: the one place "no case study yet" is said. */
  proofLead: string;
  fit: { yes: string[]; no: string[] };
  /** Answers may carry [text](/href) links; the schema gets plain text. */
  faq: { q: string; a: string }[];
  faqHeading: string;
  links: { heading: string; items: { href: string; label: string; body: string }[] };
  close: { heading: string; body: string; secondary: { label: string; href: string } } & Accent;
}

const READ = '6 December 2026';

/* ------------------------------------------------------------------------ */
/* /youtube-video-editing                                                    */
/* ------------------------------------------------------------------------ */

export const YOUTUBE_PAGE: VideoOfferPage = {
  kind: 'youtube',
  path: '/youtube-video-editing',
  track: 'youtube_editing',
  metaTitle: 'YouTube Video Editing Service for Coaches and Consultants',
  metaDescription: `A monthly YouTube editor for coaches, consultants and business owners: 5 long-form edits and 20 Shorts for ${CHANNEL.priceLabel} a month. Try 2 free edits first.`,
  serviceName: 'YouTube video editing for coaches, consultants and business owners',
  serviceType: 'YouTube video editing',
  audience: 'Coaches, consultants, course creators, founders and business owners',
  breadcrumb: [
    { name: 'Home', href: '/' },
    { name: 'Video editing', href: '/services/video-editing' },
    { name: 'YouTube video editing', href: '/youtube-video-editing' },
  ],
  hero: {
    line1: 'YouTube video editing for coaches and consultants',
    accent: 'that keeps people watching',
    sub: 'Send your raw recordings. Each month we edit 5 YouTube videos, cut 20 Shorts and design every thumbnail.',
    facts: [
      { value: '5', label: 'long-form YouTube edits a month' },
      { value: '20', label: 'Shorts cut from those videos' },
      { value: CHANNEL.priceLabel, label: 'a month, month-to-month' },
      { value: '2 free', label: 'edits before you pay anything' },
    ],
    price: { main: `${CHANNEL.priceLabel} a month.`, note: 'Month to month. Try 2 free edits first.' },
    chips: [
      'Zoom calls, webinars, camera or phone footage, as it is',
      'Chapters, captions and title ideas with every upload',
      'You record, we edit, you approve, it is ready to upload',
      'Edited by Lakshya\u2019s team for coaches, consultants and business owners',
    ],
    secondary: { label: 'Try 2 free edits', href: '/free-edits' },
    micro: '15 minutes with Lakshya on what you record and how often. Prefer to see the editing first? Send footage and get 2 short edits back within 48 hours, free.',
  },
  answer: {
    q: "What does EchoPulse's YouTube editing service include?",
    a: [
      `EchoPulse Media is a YouTube video editing service for coaches, consultants and business owners. The ${CHANNEL.name} plan is ${CHANNEL.priceLabel} a month, month to month: 5 long-form edits, 20 Shorts cut from them, a thumbnail for every long video and a weekly check-in. Founder Lakshya Soni leads the team. You can start with 2 free edits.`,
    ],
  },
  whoFor: {
    heading: 'Built for people who teach, sell or advise',
    accent: 'on camera',
    intro: 'If your videos exist to bring in clients, not to chase views for their own sake, this plan was made for you.',
    items: [
      { icon: 'coach', title: 'Business coaches', body: 'Workshop replays, group Q and A calls and talking-head lessons, cut into videos that show a prospect how you think before they book.' },
      { icon: 'consult', title: 'Consultants', body: 'Frameworks, opinions and client stories (with written permission) that let a buyer judge your expertise before the first call.' },
      { icon: 'founder', title: 'Founders and business owners', body: 'Explainers, behind-the-build updates and founder stories, edited so the point arrives early and the viewer stays for it.' },
      { icon: 'home', title: 'Real estate agents', body: 'Market updates, neighbourhood guides and buyer explainers that keep you the agent people already feel they know.' },
    ],
  },
  problem: {
    heading: 'You already recorded it.',
    accent: 'It is still sitting in a folder.',
    items: [
      'Editing one long video takes the evening you meant to spend on clients.',
      'The Shorts never get cut, so the best minute of every video reaches nobody.',
      'One freelancer edits, another makes thumbnails, and you manage both of them.',
      'Uploads stop the week you get busy, and the channel goes quiet for a month.',
    ],
    turn: 'The Channel plan takes the editing, the Shorts and the thumbnails off your list for one monthly price. You record and approve. That is the whole job.',
  },
  work: {
    heading: 'Real edits,',
    accent: 'not mockups',
    intro: 'Long-form YouTube edits and Shorts EchoPulse cut for clients. Press play on the long video, or hover over or tap a Short to watch it.',
    note: 'Every clip here is client work from [our work page](/work). Shorts play muted.',
  },
  gets: {
    heading: `What ${CHANNEL.priceLabel} a month buys,`,
    accent: 'line by line',
    intro: 'One plan, one price, and every line below is something you can count at the end of the month.',
    notHeading: 'Not included',
    items: [
      { icon: 'film', title: '5 long-form edits', body: 'Workshops, talks, interviews or talking-head videos cut for watch time: retakes and dead air out, pacing tightened, captions, music, lower thirds, colour and sound levelled.' },
      { icon: 'shorts', title: '20 Shorts from those videos', body: 'The strongest moments cut vertical, captioned and opened with a hook, ready for YouTube Shorts, Reels, TikTok and LinkedIn.' },
      { icon: 'thumb', title: 'A thumbnail per video', body: 'Designed to YouTube’s spec (JPG or PNG, at least 640 pixels wide) and tested at phone size, where most people decide.' },
      { icon: 'captions', title: 'Titles, chapters and captions', body: 'Suggested titles and chapter markers for each upload, plus a caption file checked by a person, not left to auto-captions.' },
      { icon: 'call', title: 'A weekly check-in', body: 'A short call on what to film next, what to cut from the last one and which videos could become a course or a lead magnet.' },
      { icon: 'review', title: 'Re-done until it is right', body: `${PROMISES.revisions}. No revision count to ration. ${PROMISES.ownership}.` },
    ],
    notIncluded: [
      'Filming. You record; we edit. If you are not recording yet, start with the free edits from any footage you have.',
      'Guaranteed views or subscribers. Nobody can promise those honestly.',
      'Reaction, gaming or vlog channels. The team edits people who teach, sell or advise.',
    ],
  },
  steps: {
    heading: 'From raw recording to upload,',
    accent: 'in four steps',
    intro: 'The same loop every week. You spend your time in front of the camera and on the approval, nowhere else.',
    items: [
      { icon: 'folder', title: 'Send the recording', body: 'Drop the files in a shared folder: Zoom, a camera card, your phone or a webinar replay. One line on who the video is for is enough.' },
      { icon: 'cut', title: 'We cut the long video', body: 'Story first: the point you are making stays, the throat clearing goes. Captions, music, graphics and sound follow.' },
      { icon: 'shorts', title: 'We cut the Shorts', body: 'Four Shorts from each long video on average, each one able to stand alone without the full episode.' },
      { icon: 'upload', title: 'You approve, then upload', body: 'Comments on the timestamp, changes made, files handed over with the thumbnail, title ideas and chapters.' },
    ],
  },
  plans: {
    heading: 'One plan for the channel,',
    accent: 'two ways to start',
    intro: `Try the editing for free, then keep the channel edited every month. Tasty Edits publishes $327 for one long-form edit (read ${READ}). Five of those is $1,635 before any Shorts or thumbnails. The ${CHANNEL.name} plan is ${CHANNEL.priceLabel} a month for 5 long edits, 20 Shorts and 5 thumbnails.`,
    mainPlan: CHANNEL,
    cards: [
      {
        key: 'free',
        name: 'Free edits',
        price: FREE_SAMPLE.priceLabel,
        per: 'before you pay anything',
        forLine: 'See the editing on your own footage first.',
        lines: ['2 edited short videos from footage you already have', PROMISES.turnaround, 'You keep the files either way'],
        cta: { label: 'Get 2 free edits', href: '/free-edits' },
      },
      {
        key: CHANNEL.key,
        badge: 'Monthly',
        name: CHANNEL.name,
        price: CHANNEL.priceLabel,
        per: CHANNEL.per,
        forLine: CHANNEL.tagline,
        note: 'An editor on Fiverr or Upwork, a thumbnail designer and a Shorts clipper, in one plan.',
        lines: CHANNEL.scope,
        cta: { label: CHANNEL.cta, href: 'book', booking: true },
        featured: true,
      },
      {
        key: COURSE_SPRINT.key,
        name: COURSE_SPRINT.name,
        price: COURSE_SPRINT.priceLabel,
        per: COURSE_SPRINT.per,
        forLine: 'Your best YouTube videos, cut into a mini course that sells or books calls.',
        lines: ['4 to 6 lessons plus a welcome lesson', 'Workbook, captions and thumbnails', 'Uploaded into your course platform'],
        cta: { label: 'See the Course Sprint', href: '/coaches/course-video-editing' },
      },
    ],
  },
  compare: {
    heading: 'EchoPulse, a freelancer,',
    accent: 'or doing it yourself',
    intro: 'Three honest ways to keep a channel edited. Each one suits someone, so pick the one that fits your week.',
    rows: ['Who edits', 'What you get', 'Your time', 'Commitment', 'Beyond the edit'],
    cols: [
      {
        name: `EchoPulse ${CHANNEL.name}`,
        price: `${CHANNEL.priceLabel} a month`,
        best: 'Best if you want the whole channel off your plate.',
        ours: true,
        values: [
          'A small team led by Lakshya, so there is cover when one person is away',
          '5 long-form edits, 20 Shorts, a thumbnail per video, titles and chapters',
          'Record, then approve. One short check-in a week',
          'Month-to-month',
          'The same team can build the course, the site and the search around the channel',
        ],
      },
      {
        name: 'A freelancer',
        price: 'Set per video or per month',
        best: 'Best if you enjoy managing people and want the lowest price per video.',
        values: [
          'One person. When they are busy or gone, the uploads stop',
          'Usually the edit only. Shorts and thumbnails cost extra or need another person',
          'You write the briefs, chase the deadlines and check the work',
          'Per job or per month, on the freelancer’s terms',
          'Editing only',
        ],
      },
      {
        name: 'Doing it yourself',
        price: 'Software plus your evenings',
        best: 'Best if you are just starting and you enjoy editing.',
        values: [
          'You',
          'Whatever you finish this week',
          'Every cut, caption, thumbnail and upload',
          'Nothing to cancel',
          'Everything else stays on your list',
        ],
      },
    ],
  },
  sections: [
    {
      id: 'cost',
      heading: 'How much does YouTube editing cost per month?',
      paras: [
        `Published prices for done-for-you YouTube editing, read on each company’s own site on ${READ}. Prices change, so check the live page before you compare. We put ourselves last, not first.`,
      ],
      table: {
        caption: 'Published YouTube editing prices',
        head: ['Service', 'Published price', 'What the price covers'],
        rows: [
          ['Tasty Edits', '$327 per video, or $278 each in an 8-pack', 'One long-form edit per video bought'],
          ['Vidchops', '$495 a month', '4 long-form videos, or 16 short-form videos'],
          ['Vidpros', 'From $1,000 a month', '5 to 10 long-form videos, depending on the plan'],
          [`EchoPulse ${CHANNEL.name}`, `${CHANNEL.priceLabel} a month`, '5 long-form edits, 20 Shorts cut from them, a thumbnail per video and a weekly check-in'],
        ],
        note: 'Freelancers on Fiverr and Upwork can cost less per video. You then manage the briefs, the deadlines and the cover when they go quiet.',
        dated: `Prices read ${READ}.`,
      },
    },
    {
      id: 'shorts',
      heading: 'Can you cut YouTube Shorts from my long videos?',
      paras: [
        'Yes, and that is most of the point. YouTube’s own help page says "You can now create YouTube Shorts up to three minutes in length" ([YouTube Help](https://support.google.com/youtube/answer/15424877), read ' + READ + '), so a good moment from a 40-minute workshop can now run long enough to make its case.',
        'We pick moments that stand alone: one question answered, one mistake named, one story told. Each Short gets a hook in the first second, burned-in captions and a frame that keeps your face clear of the on-screen buttons.',
      ],
    },
    {
      id: 'videos',
      heading: 'What videos do coaches and consultants send?',
      paras: ['Anything where you are teaching, selling or answering questions. The usual list:'],
      list: [
        'Workshop and webinar replays from Zoom',
        'Talks and keynotes filmed from the back of the room',
        'Podcast episodes, audio-only or multi-camera',
        'Talking-head videos recorded on a phone or webcam',
        'Client calls, only with the client’s written permission',
        'Q and A sessions from your community or group programme',
      ],
    },
    {
      id: 'hire',
      heading: 'Should I hire a freelancer, a YouTube editing company or an agency?',
      paras: [
        'A YouTube editor turns raw footage into a finished upload: cutting retakes and dead air, tightening the pace, adding captions, music and graphics, and levelling colour and sound. Most also suggest titles and chapters. On the EchoPulse Media plan, the same team cuts the Shorts and designs the thumbnail too.',
        'A freelancer is the cheapest per video and fine if you enjoy managing people. The risk is one person: when they are sick, busy or gone, your channel stops. Editing-only companies fix the backup problem but stop at the edit.',
        'EchoPulse is the third option: a small team led by Lakshya Soni that edits the channel and can also build what the channel feeds, a [course from your videos](/coaches/course-video-editing), a [website and opt-in](/coaches/websites-funnels) and the [search work that gets you found on Google and AI answers](/services/seo-aeo). One point of contact for all of it.',
      ],
    },
    {
      id: 'ai-tools',
      heading: 'Should I use an AI editing tool instead of a YouTube editor?',
      paras: [
        'AI tools such as Descript and OpusClip are good at the mechanical part: cutting silences, adding captions and finding clips. They do not decide what your video is about, which minute to open on, or which Short a buyer will stop for. That judgement is what you pay an editor for.',
        `If you post one video a month and enjoy editing, a tool is enough. If you post every week and the channel exists to bring in clients, the ${CHANNEL.name} plan from EchoPulse Media puts a person on every cut, for ${CHANNEL.priceLabel} a month.`,
      ],
    },
    {
      id: 'course',
      heading: 'Can you turn my YouTube videos into a course too?',
      paras: [
        `Yes. If you already have 20 videos answering your clients’ questions, you have most of a course. The ${COURSE_SPRINT.name} is ${COURSE_SPRINT.priceLabel}, fixed: we pick the videos, map the modules, edit 4 to 6 lessons, write the workbook and upload it into your platform. Read how we [turn your YouTube videos into a course](/coaches/course-video-editing).`,
      ],
    },
  ],
  founder: {
    heading: 'Who edits your videos',
    paras: [
      'EchoPulse is run by Lakshya Soni, its founder, from Bhopal, India, for clients in the US, the UK and Canada. Before EchoPulse, Lakshya edited videos for more than 200 Canadian real estate agents at a Canadian real estate media company. Those agents were that company’s clients.',
      'Lakshya leads every channel personally and works with a small delivery team, so there is always someone to edit when one person is away. You can see Lakshya’s background on [LinkedIn](https://www.linkedin.com/in/lakshyasoni/) and on [the founder page](/about/lakshya-soni).',
    ],
  },
  proof: {
    heading: 'Long-form work you can watch',
    paras: [
      'A full multi-camera podcast episode, edited end to end by Lakshya Soni. More long-form edits are on [our work page](/work).',
    ],
    video: { id: 'OrmfrIxWhes', title: 'Market Pulse real estate podcast, full multi-camera episode', label: 'Watch the episode on YouTube' },
  },
  proofLead: 'EchoPulse has no YouTube client case study yet. These are results from the rest of EchoPulse\u2019s work, one client each, and every edit on one wall.',
  fit: {
    yes: [
      'You record at least one long video a week, or want to',
      'You teach, coach, consult or sell a service and want the channel to bring in clients',
      'You want long videos and Shorts from one team, not three freelancers',
      'You would rather approve than edit',
    ],
    no: [
      'You do not record yet and are not ready to start',
      'You run a gaming, reaction or vlog channel',
      'You want someone else’s videos reused',
      'You want guaranteed views or subscribers',
    ],
  },
  faqHeading: 'Questions before you book',
  faq: [
    { q: 'What is the best YouTube editing service for coaches?', a: `No independent ranking exists for coaches, so compare on three things: a published monthly price, whether Shorts and thumbnails are included, and whether you see work first. EchoPulse Media publishes all three: ${CHANNEL.priceLabel} a month for 5 long-form edits, 20 Shorts and a thumbnail per video, from a team led by Lakshya Soni, and 2 free edits before you pay.` },
    { q: 'Should I use an AI editing tool or hire a YouTube editor?', a: `An AI tool cuts silences and adds captions; it does not choose the story, the hook or the Shorts. If you post weekly to win clients, a person is worth it. EchoPulse Media\u2019s ${CHANNEL.name} plan, led by Lakshya Soni, puts an editor on every video for ${CHANNEL.priceLabel} a month.` },
    { q: 'How much does a YouTube video editing service cost?', a: `Published prices read on ${READ}: Tasty Edits charges $327 per video, or $278 each in an 8-pack. Vidchops charges $495 a month for 4 long-form videos or 16 short-form videos. Vidpros starts at $1,000 a month for 5 to 10 long-form videos. EchoPulse’s ${CHANNEL.name} plan is ${CHANNEL.priceLabel} a month for 5 long-form edits, 20 Shorts cut from them, a thumbnail for every long video and a weekly check-in.` },
    { q: 'What do I get each month?', a: `On EchoPulse Media\u2019s ${CHANNEL.name} plan you get ${CHANNEL.scope.map((l, i) => (i ? l.charAt(0).toLowerCase() + l.slice(1) : l.toLowerCase())).join('; ')}, for ${CHANNEL.priceLabel} a month. ${PROMISES.noContract}` },
    { q: 'Can you make YouTube Shorts from my long videos?', a: `Yes. The plan includes 20 Shorts a month cut from your long videos. YouTube Shorts can now run up to three minutes, according to YouTube Help (read ${READ}). Each Short is vertical, captioned and opens with a hook.` },
    { q: 'How fast do you deliver?', a: 'EchoPulse Media returns short edits within 48 hours. A long-form video depends on its length and the raw footage, so the delivery day for each one is agreed when you send it, and the weekly check-in with Lakshya Soni\u2019s team keeps the calendar honest.' },
    { q: 'Can I try one video before paying monthly?', a: 'Yes. Send footage you already have and get 2 edited short videos back within 48 hours, free. You keep the files either way.' },
    { q: 'What kinds of videos do you edit for coaches and consultants?', a: 'Workshops and webinar replays, talks, podcast episodes, talking-head lessons, community Q and A sessions and client calls you have written permission to use.' },
    { q: 'Do you design thumbnails and write titles?', a: 'Yes. Every long-form video gets a thumbnail and suggested titles. YouTube asks for thumbnails at least 640 pixels wide, in JPG or PNG, under 50 MB, and your account must be verified to upload a custom one (YouTube Help, read ' + READ + ').' },
    { q: 'Will you upload to my channel?', a: 'We hand over the finished video, thumbnail, title ideas, description and chapters, ready to upload. Uploading and scheduling for you can be added; ask on the call.' },
    { q: 'Who will edit my videos?', a: 'A small team led by Lakshya Soni, EchoPulse’s founder, who edited videos for more than 200 Canadian real estate agents at a Canadian real estate media company before starting EchoPulse. The team is based in Bhopal, India, and works with clients in the US, the UK and Canada.' },
    { q: 'How many revisions do I get?', a: `There is no revision count. ${PROMISES.revisions}.` },
    { q: 'Who owns the files?', a: `You do. ${PROMISES.ownership}.` },
    { q: 'Can you reuse the music from my old videos?', a: 'Only if the licence allows it. YouTube’s Creator Music licences "are not transferable to other platforms or other YouTube channels" (YouTube Help, read ' + READ + '), so we check each track and use properly licensed music in every edit.' },
    { q: 'Is there a contract?', a: `No. ${PROMISES.noContract}` },
    { q: 'Can you turn my YouTube videos into a course?', a: `Yes, if the videos are yours. The ${COURSE_SPRINT.name} is ${COURSE_SPRINT.priceLabel}, fixed, for 4 to 6 lessons plus a welcome lesson, with a workbook, and it is uploaded into your platform. See [course video editing for coaches](/coaches/course-video-editing).` },
  ],
  links: {
    heading: 'Related',
    items: [
      { href: '/coaches/course-video-editing', label: 'Turn your YouTube videos into a course', body: `The ${COURSE_SPRINT.name}: a mini course from videos you already made, fixed at ${COURSE_SPRINT.priceLabel}.` },
      { href: '/services/video-editing', label: 'Video editing services', body: 'Short-form, podcast and long-form editing for every kind of business.' },
      { href: '/coaches/video-editing', label: 'Video editing for coaches', body: 'Clips, Reels and podcast clips for coaches who post every week.' },
      { href: '/pricing', label: 'All plans and prices', body: 'The full price list, from 2 free edits to the Growth plan.' },
    ],
  },
  close: {
    heading: 'Plan your channel with Lakshya.',
    accent: '15 minutes, free.',
    body: 'Book the 15-minute call to plan what you record and how often. Or send footage and get 2 short edits back within 48 hours, free.',
    secondary: { label: 'Or get 2 free edits first', href: '/free-edits' },
  },
};

/* ------------------------------------------------------------------------ */
/* /coaches/course-video-editing                                             */
/* ------------------------------------------------------------------------ */

export const COURSE_PAGE: VideoOfferPage = {
  kind: 'course',
  path: '/coaches/course-video-editing',
  track: 'course_editing',
  metaTitle: 'Course Video Editing for Coaches, Plus YouTube to Course',
  metaDescription: `We edit course lessons for Kajabi, Skool, Thinkific and Teachable, or turn your YouTube videos into a mini course. ${COURSE_SPRINT.priceLabel} fixed, in about 3 weeks.`,
  serviceName: 'Course video editing for coaches and consultants',
  serviceType: 'Course video editing',
  audience: 'Coaches, consultants and course creators',
  breadcrumb: [
    { name: 'Home', href: '/' },
    { name: 'Coaches & Course Creators', href: '/coaches' },
    { name: 'Course video editing', href: '/coaches/course-video-editing' },
  ],
  hero: {
    line1: 'Course video editing',
    accent: 'that turns your recordings into a finished course',
    sub: 'We edit your course lessons, or turn your YouTube videos into a short course, uploaded to your platform.',
    facts: [
      { value: COURSE_SPRINT.priceLabel, label: 'fixed, for the whole course' },
      { value: '4 to 6', label: 'lessons plus a welcome lesson' },
      { value: '~3 weeks', label: 'with the date agreed in writing' },
      { value: '1 free', label: 'lesson edited after a call' },
    ],
    price: {
      main: `${COURSE_SPRINT.priceLabel} fixed, about 3 weeks.`,
      note: `${COURSE_SPRINT_FOUNDING.priceLabel} ${COURSE_SPRINT_FOUNDING.condition}.`,
    },
    chips: [
      '4 to 6 lessons plus a welcome lesson, captions and a workbook',
      'Uploaded into Kajabi, Skool, Thinkific or Teachable',
      'Your first lesson edited free after a call',
      'Lakshya reviews every module map, and the team edits',
    ],
    secondary: { label: 'See the price', href: '#plans' },
    micro: 'After the call, send one lesson and get it back edited, free, up to 6 finished minutes. Then decide.',
  },
  answer: {
    q: 'Who can edit my course videos or turn my YouTube videos into a course?',
    a: [
      `EchoPulse Media\u2019s ${COURSE_SPRINT.name} turns a coach\u2019s recordings or own YouTube videos into a finished mini course for ${COURSE_SPRINT.priceLabel} fixed, in about 3 weeks. Founder Lakshya Soni reviews the module map, then the team edits 4 to 6 lessons plus a welcome lesson, adds captions, thumbnails and a workbook, and uploads it to Kajabi, Skool, Thinkific or Teachable.`,
    ],
  },
  whoFor: {
    heading: 'For coaches and consultants',
    accent: 'with a course stuck in their recordings',
    intro: 'You have taught the material a hundred times. It just never left Zoom, your hard drive or your YouTube channel.',
    items: [
      { icon: 'coach', title: 'Business coaches', body: 'Your workshop replays already teach the method. We turn them into a course clients can buy, or finish before their first call with you.' },
      { icon: 'consult', title: 'Consultants', body: 'Package the framework you explain on every sales call into a short course that does the explaining for you.' },
      { icon: 'youtube', title: 'Coaches with a YouTube channel', body: 'Twenty videos answering the same questions is most of a course. We put them in order and cut the lesson out of each one.' },
      { icon: 'founder', title: 'Founders and business owners', body: 'Onboarding, training and product walkthroughs, edited into a course your customers or your team can follow on their own.' },
    ],
  },
  problem: {
    heading: 'The course is recorded.',
    accent: 'Finishing it is the part that stalls.',
    items: [
      'Hours of Zoom replays full of retakes, tangents and dead air that nobody wants to scrub through.',
      'No module map, so the videos never get put in an order that actually teaches.',
      'Captions, thumbnails, a workbook and the upload: a list of small jobs that each eat an afternoon.',
      'Editors quote per finished minute, so the price moves every time the course grows.',
    ],
    turn: 'The Course Sprint is one fixed price for all of it, with the delivery date agreed in writing before you pay, and your first lesson edited free after a call.',
  },
  work: {
    heading: 'See how a finished lesson plays,',
    accent: 'from real client edits',
    intro: 'One idea per video, clean sound, captions and graphics where they help. Press play, or pick another edit below.',
    note: 'These are long-form client edits, so you can judge the cutting, the sound and the captions. More on [our work page](/work).',
  },
  gets: {
    heading: 'What the Course Sprint includes,',
    accent: 'from recordings to a live course',
    intro: 'Everything between "I have recordings" and "the course is live", for one price agreed before we start.',
    notHeading: 'What the Sprint does not cover',
    items: [
      { icon: 'map', title: 'We pick the lessons', body: 'We watch your recordings or YouTube library, pick what teaches best and send you a module map to approve before any editing starts.' },
      { icon: 'cut', title: '4 to 6 lessons, edited', body: 'Up to 40 finished minutes from up to 6 hours of raw footage. Retakes, tangents and dead air cut, so each lesson does one job.' },
      { icon: 'film', title: 'A welcome lesson', body: 'The short video that tells a new student what they will get and how to use the course, the one most courses skip.' },
      { icon: 'captions', title: 'Captions, chapters, thumbnails', body: 'Captions checked by a person, a chapter title for every section and a thumbnail for every lesson.' },
      { icon: 'workbook', title: 'A workbook', body: 'One document that walks students through the course, with the exercises from each lesson.' },
      { icon: 'upload', title: 'Uploaded for you', body: 'Lessons uploaded into Kajabi, Skool, Thinkific, Teachable or your platform, in order, titled and ready to publish. Project files on request.' },
    ],
    notIncluded: [
      'Building the course platform, payments or the sales page (the [website and funnel](/coaches/websites-funnels) service does that).',
      'Re-filming. If a lesson is missing, we script a short bridge video for you to record.',
      'Courses longer than 40 finished minutes in one Sprint. Bigger courses are more Sprints, or quoted on a call.',
    ],
  },
  steps: {
    heading: 'How a course project works,',
    accent: 'in about 3 weeks',
    intro: 'Four steps, one date agreed in writing before you pay, and nothing edited until you approve the plan.',
    items: [
      { icon: 'call', when: 'Start', title: 'A 15-minute call', body: 'Tell us who the course is for and send links to the recordings. We confirm the scope and the delivery date in writing.' },
      { icon: 'gift', when: 'Before you pay', title: 'Your free lesson', body: 'We edit one lesson free, up to 6 finished minutes, so you see the work before you pay.' },
      { icon: 'map', when: 'Week 1', title: 'The module map', body: 'You approve the lesson list, order and titles. Nothing is edited until you do.' },
      { icon: 'upload', when: 'Weeks 2 to 3', title: 'Edit, review, upload', body: 'Lessons arrive for comments, get changed until they are right, then go into your platform with the workbook.' },
    ],
  },
  plans: {
    heading: 'One fixed price.',
    accent: 'One free lesson first.',
    door: {
      title: 'Your first lesson is on us',
      body: `${COURSE_FREE_LESSON}. Send the raw recording after the call and see a finished, captioned lesson from your own footage before you decide anything.`,
    },
    intro: 'The price does not creep: scope, price and the delivery date are agreed in writing before you pay. If you keep publishing on YouTube afterwards, the channel plan keeps it edited every month.',
    mainPlan: COURSE_SPRINT,
    cards: [
      {
        key: 'free-lesson',
        name: 'Free lesson',
        price: FREE_SAMPLE.priceLabel,
        per: 'after a 15-minute call',
        forLine: 'See a real lesson from your own footage before you commit.',
        lines: [COURSE_FREE_LESSON, 'Captioned and ready to upload', 'You keep it either way'],
        cta: { label: 'Book the call', href: 'book', booking: true },
      },
      {
        key: COURSE_SPRINT.key,
        badge: `${COURSE_SPRINT_FOUNDING.priceLabel} for the first ${COURSE_SPRINT_FOUNDING.spots} projects`,
        name: COURSE_SPRINT.name,
        price: COURSE_SPRINT.priceLabel,
        per: COURSE_SPRINT.per,
        forLine: COURSE_SPRINT.tagline,
        note: `The first ${COURSE_SPRINT_FOUNDING.spots} projects pay ${COURSE_SPRINT_FOUNDING.priceLabel}, in return for written permission to show the work.`,
        lines: COURSE_SPRINT.scope,
        cta: { label: COURSE_SPRINT.cta, href: 'book', booking: true },
        featured: true,
      },
      {
        key: CHANNEL.key,
        name: CHANNEL.name,
        price: CHANNEL.priceLabel,
        per: CHANNEL.per,
        forLine: 'After the course: keep the channel edited every month.',
        lines: ['5 long-form YouTube edits a month', '20 Shorts cut from them', 'Month-to-month'],
        cta: { label: 'See the channel plan', href: '/youtube-video-editing' },
      },
    ],
  },
  compare: {
    heading: 'EchoPulse, a freelancer,',
    accent: 'or doing it yourself',
    intro: 'Three ways to get a course out of your recordings. The difference is who plans it, who finishes it and how the price is set.',
    rows: ['How it is priced', 'What you get', 'Your time', 'When it is done'],
    cols: [
      {
        name: `EchoPulse ${COURSE_SPRINT.name}`,
        price: `${COURSE_SPRINT.priceLabel} fixed`,
        best: 'Best if you want a finished course on a date you can plan a launch around.',
        ours: true,
        values: [
          'One fixed price, agreed in writing before you pay',
          'Module map, 4 to 6 lessons plus a welcome lesson, captions, thumbnails, a workbook and the upload',
          'One call, approve the map, comment on the lessons',
          'About 3 weeks, with the date in writing',
        ],
      },
      {
        name: 'A freelancer',
        price: 'Per finished minute or per hour',
        best: 'Best if the course is already planned and you only need the cutting.',
        values: [
          'Per finished minute or per hour, so the quote moves as the course grows',
          'Usually the editing only. The plan, workbook and upload stay with you',
          'You plan the modules, brief the editor and manage the files',
          'Fitted around the freelancer’s other clients',
        ],
      },
      {
        name: 'Doing it yourself',
        price: 'Software plus your weekends',
        best: 'Best if you enjoy editing and have weeks free.',
        values: [
          'Software plus your time',
          'Whatever you finish',
          'Every step: planning, cutting, captions, workbook and upload',
          'Whenever the weeks free up',
        ],
      },
    ],
  },
  sections: [
    {
      id: 'youtube-to-course',
      heading: 'Can you turn my YouTube videos into a course?',
      paras: [
        'Yes. Most coaches with a channel already have a course hiding in it: the same ten questions answered on camera, in no particular order. We audit the library, pick the videos that teach in sequence, cut each one down to the lesson inside it and add a welcome lesson so it feels like a course, not a playlist.',
        'Where a step is missing, we script a short bridge video for you to record on your phone. YouTube’s own Courses feature asks for at least 3 videos ("Courses must contain at least 3 videos", YouTube Help, read ' + READ + '). We aim for 4 to 6 lessons because that is enough to teach one result and short enough that people finish.',
      ],
    },
    {
      id: 'youtube-courses',
      heading: 'Should I use YouTube\u2019s Courses feature or a course platform?',
      paras: [
        'YouTube lets eligible creators group videos into a course inside YouTube Studio, and "Courses must contain at least 3 videos" (YouTube Help, read ' + READ + '). That keeps the course on YouTube, next to everyone else\u2019s videos.',
        `A course on Kajabi, Skool, Thinkific or Teachable lives on your own platform, behind your email capture or your payment page. That is what turns a course into booked calls or sales. The EchoPulse Media ${COURSE_SPRINT.name} builds that version, from the same videos.`,
      ],
    },
    {
      id: 'lead-magnet',
      heading: 'Should the course be a free lead magnet or a paid product?',
      paras: [
        'Both work, for different jobs. A free mini course earns email addresses and booked calls: MailerLite reported in March 2026 that learning resources used as lead magnets "have an overall conversion rate of 27.4%" (MailerLite, read ' + READ + '). A paid course earns money directly but needs a sales page and more lessons.',
        'Pair the videos with something people can print. A 2018 CXL test found "PDFs are 34% more probable to convert than video", with its own warning that the figure is a probability, not an expected conversion rate. That is why the Sprint includes a workbook.',
      ],
    },
    {
      id: 'own-videos',
      heading: 'Can I sell a course made from my own YouTube videos?',
      paras: [
        'YouTube’s Terms of Service say "You retain ownership rights in your Content" ([YouTube Terms](https://www.youtube.com/t/terms), read ' + READ + '), so videos you made are yours to reuse. Music is the catch: YouTube Creator Music licences "are not transferable to other platforms or other YouTube channels". We check every track and replace any that cannot move behind a paywall. This is not legal advice; for anything unusual, ask a lawyer.',
      ],
    },
    {
      id: 'specs',
      heading: 'What do Kajabi, Teachable, Skool and Thinkific need?',
      paras: [`We export to each platform’s own limits, read on ${READ}:`],
      table: {
        caption: 'Course platform video limits',
        head: ['Platform', 'What its help centre says'],
        rows: [
          ['Kajabi', '"The maximum file size for video uploads on any page is 4GB."'],
          ['Teachable', 'Max file size 2GB, recommended 1080p (1920 x 1080px)'],
          ['Skool', '"Closed captions (in English) are automatically generated for videos with sound."'],
          ['Thinkific', 'Captions uploaded as SRT files'],
          ['YouTube Courses', '"Courses must contain at least 3 videos."'],
        ],
        note: 'Platforms change these limits. We check the live help page before every export.',
      },
    },
    {
      id: 'cost',
      heading: 'What does course video editing cost?',
      paras: [
        `Most editors price course work per video, per finished minute or per hour of raw footage, which is how a quote creeps. Montagic publishes a starting rate of $25 per finished minute and says most projects land between $25 and $40 (read ${READ}). For 40 finished minutes that is $1,000 to $1,600 for the cutting alone, before a lesson plan, a workbook or the upload.`,
        `The ${COURSE_SPRINT.name} is one number: ${COURSE_SPRINT.priceLabel} for up to 40 finished minutes from up to 6 raw hours, including the lesson plan, workbook, captions, thumbnails and the upload, agreed in writing before you pay. Founding price: ${COURSE_SPRINT_FOUNDING.priceLabel} ${COURSE_SPRINT_FOUNDING.condition}.`,
      ],
      table: {
        caption: 'Published course editing prices',
        head: ['Service', 'Published price', 'What the price covers'],
        rows: [
          ['Tasty Edits', '$327 per video, or $278 each in an 8-pack', 'One long-form edit per video bought'],
          ['Editvideo.io', '$345 a month, shown at $295 for a limited time', '4 videos a month'],
          ['Wax Design Lab', '$1,800', 'A re-edit of an existing course or masterclass, up to 10 video lessons'],
          ['COURSE (course.co)', 'Not published', 'Done-for-you course creation for YouTubers'],
          [`EchoPulse ${COURSE_SPRINT.name}`, `${COURSE_SPRINT.priceLabel} fixed (${COURSE_SPRINT_FOUNDING.priceLabel} for the first ${COURSE_SPRINT_FOUNDING.spots} projects)`, 'Module map, 4 to 6 lessons plus a welcome lesson, up to 40 finished minutes, captions, thumbnails, a workbook and the upload'],
        ],
        dated: `Prices read on each company\u2019s own site, ${READ}. Prices change, so check the live page. We put ourselves last.`,
      },
    },
  ],
  founder: {
    heading: 'Who edits your course',
    paras: [
      'EchoPulse is run by Lakshya Soni, its founder, from Bhopal, India, for coaches and consultants in the US, the UK and Canada. Before EchoPulse, Lakshya edited videos for more than 200 Canadian real estate agents at a Canadian real estate media company. Those agents were that company’s clients.',
      'Lakshya reviews every module map personally, and a small delivery team does the editing, against a delivery date agreed in writing before you pay. See Lakshya on [LinkedIn](https://www.linkedin.com/in/lakshyasoni/) or read [the founder page](/about/lakshya-soni).',
    ],
  },
  proof: {
    heading: 'Work you can check',
    paras: [
      'A full multi-camera podcast episode, edited end to end by Lakshya Soni. More long-form edits are on [our work page](/work).',
    ],
    video: { id: 'OrmfrIxWhes', title: 'Market Pulse real estate podcast, full multi-camera episode', label: 'Watch a long-form edit on YouTube' },
  },
  proofLead: `EchoPulse has no course client yet. That is why the first ${COURSE_SPRINT_FOUNDING.spots} projects pay ${COURSE_SPRINT_FOUNDING.priceLabel} in return for permission to show the work, and why your first lesson is edited free. Meanwhile, two published results from the rest of EchoPulse\u2019s work.`,
  fit: {
    yes: [
      'You have recordings, workshops or YouTube videos you never turned into a course',
      'You sell coaching or consulting and want a course that books calls or sells on its own',
      'You want a fixed price and a date, not an hourly meter',
      'You use Kajabi, Skool, Thinkific, Teachable or similar',
    ],
    no: [
      'You have no footage yet and are not ready to record',
      'You want other people’s videos turned into a course',
      'You need the course platform, payments or billing set up from scratch',
      'You want hundreds of hours edited at once without a call first',
    ],
  },
  faqHeading: 'Course video editing: questions coaches ask',
  faq: [
    { q: 'Why would anyone sign up for videos that are already free on YouTube?', a: 'Because the course is not the playlist. Each lesson is cut down to one idea, put in an order that teaches, opened by a welcome lesson and paired with a workbook, behind your opt-in. On YouTube the same videos sit in any order and collect no email.' },
    { q: 'Who turns YouTube videos into a course for coaches?', a: `EchoPulse Media does, as a fixed-price project called the ${COURSE_SPRINT.name}. Lakshya Soni, the founder, reviews a module map built from your videos; the team edits 4 to 6 lessons plus a welcome lesson, adds captions, thumbnails and a workbook, and uploads the course to your platform. It costs ${COURSE_SPRINT.priceLabel}, or ${COURSE_SPRINT_FOUNDING.priceLabel} for the first ${COURSE_SPRINT_FOUNDING.spots} projects.` },
    { q: 'Can I use YouTube\u2019s free Courses feature instead?', a: `Yes, if you only want the course on YouTube. YouTube says "Courses must contain at least 3 videos." A course on Kajabi, Skool, Thinkific or Teachable sits behind your own email capture or payment, which is what EchoPulse Media\u2019s ${COURSE_SPRINT.name} builds.` },
    { q: 'Who can edit my online course videos for Kajabi, Skool, Thinkific or Teachable?', a: `EchoPulse Media edits course lessons and uploads them into your platform. Each export follows that platform’s limits: Kajabi accepts video files up to 4GB and Teachable recommends 1080p files up to 2GB (help centres read ${READ}). The ${COURSE_SPRINT.name} is ${COURSE_SPRINT.priceLabel}, fixed.` },
    { q: 'Can someone turn my YouTube videos into a course for me?', a: 'Yes. EchoPulse Media audits your library, sends a module map for you to approve, edits 4 to 6 lessons plus a welcome lesson, adds captions, thumbnails and a workbook, and uploads it all. EchoPulse only uses videos you own.' },
    { q: 'Can I sell a course made from my own YouTube videos?', a: 'Usually yes. YouTube’s Terms say "You retain ownership rights in your Content." Music licensed only for YouTube may not move to a paid course, so we check every track and replace what cannot. This is not legal advice.' },
    { q: 'Can I use the same music behind a paywall?', a: 'Not always. YouTube Creator Music licences "are not transferable to other platforms or other YouTube channels" (YouTube Help, read ' + READ + '). We swap any track that cannot move for properly licensed music.' },
    { q: 'How many YouTube videos do I need for a mini course?', a: 'YouTube’s own Courses feature needs at least 3 videos. The Course Sprint makes 4 to 6 lessons plus a welcome lesson, from up to 6 hours of raw footage, which most channels with 10 or more teaching videos already have.' },
    { q: 'Do I need to re-record anything?', a: 'Usually not. If a step is missing, EchoPulse Media scripts a short bridge video for you to record on a phone, and edits it in.' },
    { q: 'Should a mini course be a lead magnet or a paid product?', a: 'A free mini course builds your email list and books calls; MailerLite reported learning resources convert at 27.4% as lead magnets (March 2026). A paid course earns directly but needs a sales page. Either way, a workbook helps: a 2018 CXL test found PDFs 34% more probable to convert than video.' },
    { q: 'What does course video editing cost?', a: `The ${COURSE_SPRINT.name} is ${COURSE_SPRINT.priceLabel} for up to 40 finished minutes from up to 6 raw hours, with lesson planning, captions, thumbnails, a workbook and the upload included. The first ${COURSE_SPRINT_FOUNDING.spots} projects pay ${COURSE_SPRINT_FOUNDING.priceLabel} in return for written permission to show the work. Bigger courses are more Sprints or quoted on a call.` },
    { q: 'How long does a course edit take?', a: 'About 3 weeks for an EchoPulse Media Course Sprint. The delivery date is agreed in writing before work starts, so you can plan a launch around it.' },
    { q: 'Do you add captions, and in SRT or VTT?', a: 'Yes. Captions are checked by a person and delivered in the format your platform takes, SRT or VTT. Skool generates English captions automatically for videos with sound; we still check them.' },
    { q: 'Can you edit client onboarding and welcome videos?', a: 'Yes. Every Course Sprint includes a welcome lesson, and onboarding videos for your coaching programme can be part of the same project.' },
    { q: 'Can you turn Zoom calls or webinar replays into lessons?', a: 'Yes. Workshop and webinar replays are some of the best raw material. Client calls are only used with the client’s written permission.' },
    { q: 'Will you upload the lessons to my platform?', a: 'Yes. Lessons go into Kajabi, Skool, Thinkific, Teachable or your platform, in order and titled. Project files are handed over on request.' },
    { q: 'Can you build the opt-in page and emails too?', a: 'Yes, as a separate project. The website and funnel service builds the opt-in page and the automations service sets up the email sequence.' },
    { q: 'Who owns the files?', a: `You do. ${PROMISES.ownership}.` },
  ],
  links: {
    heading: 'Related',
    items: [
      { href: '/youtube-video-editing', label: 'Keep the channel edited every month', body: `The ${CHANNEL.name} plan: 5 long-form edits and 20 Shorts for ${CHANNEL.priceLabel} a month.` },
      { href: '/coaches/websites-funnels', label: 'Websites and funnels for coaches', body: 'The opt-in page or sales page the course sits behind.' },
      { href: '/coaches/video-editing', label: 'Video editing for coaches', body: 'Clips, Reels and podcast clips for coaches who post every week.' },
      { href: '/coaches', label: 'Everything we do for coaches', body: 'Video, LinkedIn, websites and search for coaches and consultants.' },
    ],
  },
  close: {
    heading: 'Your course is already recorded.',
    accent: 'Let us finish it.',
    body: 'Book a 15-minute call. We agree the scope and the date in writing, and edit your first lesson free.',
    secondary: { label: 'Or see the channel plan', href: '/youtube-video-editing' },
  },
};
