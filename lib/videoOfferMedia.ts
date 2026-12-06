import { localMedia } from './localMedia';
import { wallClips } from './videos';

/**
 * Real client edits for the two video offer pages, picked from the same list
 * the /work wall uses (lib/videos.ts). Nothing here changes /work: it only
 * reads wallClips() and the YouTube ids already listed there.
 *
 * Posters and the muted 12-second Short previews resolve to the local copies
 * in public/media (lib/localMedia), so the pages spend no Cloudinary credits
 * until someone opens a full video. Every <video> on the pages is
 * preload="none" with a poster.
 */

export type ShortClip = { id: string; title: string; poster: string; preview: string };

/** A long-form edit: a YouTube sample (played in YouTube's own player) or a Cloudinary file. */
export type LongClip = {
  id: string;
  title: string;
  kind: string;
  length?: string;
  poster: string;
  youtube?: string;
  src?: string;
};

const byPath = (needle: string) => {
  const c = wallClips().find((w) => w.id.includes(needle));
  if (!c) throw new Error(`videoOfferMedia: no /work clip matches ${needle}`);
  return c;
};

function short(needle: string, title: string): ShortClip {
  const c = byPath(needle);
  return { id: c.id, title, poster: localMedia(c.poster), preview: localMedia(c.preview) };
}

function cloudLong(needle: string, title: string, kind: string): LongClip {
  const c = byPath(needle);
  return { id: c.id, title, kind, poster: localMedia(c.poster), src: c.full };
}

/** YouTube long-form samples from /work (lib/videos.ts YOUTUBE_SAMPLES). */
const YT_PRICING: LongClip = {
  id: 'yyRL4NTlwrw',
  title: 'Event pricing explainer',
  kind: 'YouTube explainer with motion graphics',
  length: '8:17',
  poster: 'https://i.ytimg.com/vi/yyRL4NTlwrw/maxresdefault.jpg',
  youtube: 'yyRL4NTlwrw',
};
const YT_POLICY: LongClip = {
  id: '9FL4FP3U2XE',
  title: 'Policy explainer',
  kind: 'YouTube explainer with graphics',
  poster: 'https://i.ytimg.com/vi/9FL4FP3U2XE/maxresdefault.jpg',
  youtube: '9FL4FP3U2XE',
};

/** Vertical client edits used as the Shorts. Picked for talking-head and podcast work. */
export const SHORTS: ShortClip[] = [
  short('FOREST_FIRE_hlwwy7', 'Coach reel, captioned talking head'),
  short('17_feb_xngenr', 'Podcast clip, vertical'),
  short('main_video_x4dgug', 'Founder talking head'),
  short('MagicBnB_Profit_Reel_1_caarnr', 'Founder reel with motion graphics'),
  short('Clip_2_sy4gp8', 'Podcast highlight'),
  short('Jan_v1_byEchoPulse_gkl6m6', 'Founder info reel'),
];

/**
 * The player in the YouTube hero board: the event pricing edit, with a real
 * frame from it as the poster instead of the channel's old text thumbnail.
 */
export const HERO_LONG: LongClip = { ...YT_PRICING, poster: '/media/poster-yt-event-pricing-1280.webp' };

/**
 * Thumbnails for the hero board, built in code from real frames of each
 * video (scripts kept outside the repo; see the commit message). The words
 * come from each video's own title or on-screen header, never invented:
 *   event pricing  "Why Normal Airbnb Pricing Breaks During Big Events"
 *   policy         "Airbnb changed two policies on October 20 and most hosts only read the first"
 *   forest fire    the coach reel headed "Economy forest fire" (FOREST_FIRE_hlwwy7)
 */
export type DesignedThumb = { id: string; src: string; srcSm: string; title: string; alt: string };
export const HERO_THUMBS: DesignedThumb[] = [
  {
    id: 'event-pricing',
    src: '/media/thumb-yt-event-pricing-1280.webp',
    srcSm: '/media/thumb-yt-event-pricing-640.webp',
    title: 'Why Normal Airbnb Pricing Breaks During Big Events',
    alt: 'Thumbnail: Normal pricing breaks',
  },
  {
    id: 'airbnb-rules',
    src: '/media/thumb-yt-airbnb-rules-1280.webp',
    srcSm: '/media/thumb-yt-airbnb-rules-640.webp',
    title: 'Airbnb changed two policies on October 20',
    alt: 'Thumbnail: Airbnb changed 2 rules',
  },
  {
    id: 'forest-fire',
    src: '/media/thumb-yt-economy-forest-fire-1280.webp',
    srcSm: '/media/thumb-yt-economy-forest-fire-640.webp',
    title: 'Economy forest fire, coach talking head',
    alt: 'Thumbnail: Economy forest fire',
  },
];

/**
 * The course hero: raw frames (left ungraded on purpose) and the lesson
 * thumbnails of an example course cut from the two YouTube edits above. The
 * lesson topics follow those videos; the course itself is an illustration.
 */
export const RAW_TAKES = [
  { src: '/media/raw-take-room-640.webp', name: 'Video 1 raw.mp4', tc: '00:14:32:07' },
  { src: '/media/raw-take-loft-640.webp', name: 'Video 2 raw.mp4', tc: '00:03:51:18' },
  { src: '/media/raw-take-loft-2-640.webp', name: 'Pickup take.mov', tc: '00:00:48:02' },
];
export const RAW_STRIP = '/media/raw-timeline-strip.webp';

export const LESSON_THUMBS = [
  { t: 'Welcome: start here', src: '/media/lesson-start-here-320.webp', big: '/media/lesson-start-here-640.webp' },
  { t: 'Why normal pricing breaks', src: '/media/lesson-event-pricing-320.webp' },
  { t: 'Pricing for LA 2028', src: '/media/lesson-la-2028-320.webp' },
  { t: 'Airbnb\u2019s first policy change', src: '/media/lesson-policy-one-320.webp' },
  { t: 'The second policy change', src: '/media/lesson-policy-two-320.webp' },
];

/** The real-work player under the hero opens on a different edit from the hero. */
export const YOUTUBE_LONG: LongClip[] = [
  YT_POLICY,
  YT_PRICING,
  cloudLong('fn_1_xy7wfm', 'Founder film', 'Long-form story edit'),
];

export const COURSE_LONG: LongClip[] = [
  YT_POLICY,
  YT_PRICING,
  cloudLong('vsl1_1_aagaus', 'Sales video', 'Long-form sales video'),
  cloudLong('fn_1_xy7wfm', 'Founder film', 'Long-form story edit'),
];
