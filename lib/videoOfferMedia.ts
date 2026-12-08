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

/**
 * YouTube long-form samples from /work (lib/videos.ts YOUTUBE_SAMPLES).
 * Posters use YouTube's WebP copy of the same thumbnail (vi_webp), about
 * half the bytes of the .jpg.
 */
const YT_PRICING: LongClip = {
  id: 'yyRL4NTlwrw',
  title: 'Event pricing explainer',
  kind: 'YouTube explainer with motion graphics',
  length: '8:17',
  poster: 'https://i.ytimg.com/vi_webp/yyRL4NTlwrw/maxresdefault.webp',
  youtube: 'yyRL4NTlwrw',
};
const YT_POLICY: LongClip = {
  id: '9FL4FP3U2XE',
  title: 'Policy explainer',
  kind: 'YouTube explainer with graphics',
  poster: 'https://i.ytimg.com/vi_webp/9FL4FP3U2XE/maxresdefault.webp',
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
 * The player in the YouTube hero board: the event pricing edit, with the
 * thumbnail the channel actually published for it as the poster.
 */
export const HERO_LONG: LongClip = {
  ...YT_PRICING,
  title: 'Why Normal Airbnb Pricing Breaks During Big Events',
  poster: '/media/yt-real-normal-pricing-1280.webp',
};

/**
 * The client channel's own published thumbnails (downloaded from i.ytimg.com,
 * unchanged apart from resizing), each captioned with the video's real title.
 */
export type ChannelThumb = { id: string; youtube: string; src: string; srcSm: string; title: string; alt: string };
export const HERO_THUMBS: ChannelThumb[] = [
  {
    id: 'wrong-one',
    youtube: '9FL4FP3U2XE',
    src: '/media/yt-real-wrong-one-1280.webp',
    srcSm: '/media/yt-real-wrong-one-640.webp',
    title: 'Airbnb changed two policies on October 20 and most hosts only read the first',
    alt: 'Published thumbnail: Everyone\u2019s watching the wrong one.',
  },
  {
    id: 'amenities',
    youtube: 'Xi4-0qKAOls',
    src: '/media/yt-real-amenities-1280.webp',
    srcSm: '/media/yt-real-amenities-640.webp',
    title: 'Airbnb\u2019s AI Doesn\u2019t Read Your Title Anymore',
    alt: 'Published thumbnail: It reads amenities.',
  },
  {
    id: 'guest-favorite',
    youtube: 'bubqaUkeMVg',
    src: '/media/yt-real-guest-favorite-1280.webp',
    srcSm: '/media/yt-real-guest-favorite-640.webp',
    title: 'Superhost Doesn\u2019t Matter Anymore. Here\u2019s the Airbnb Badge That Does',
    alt: 'Published thumbnail: Guest favorite.',
  },
];

/**
 * The course hero: raw frames (left ungraded on purpose) and an example course
 * built from five real videos on the same client channel. Each lesson
 * thumbnail is a new design in the channel's own style, made from a real frame
 * of that video; pressing play loads the real video. The course itself is an
 * illustration.
 */
export const RAW_TAKES = [
  { src: '/media/raw-take-room-640.webp', name: 'Video 1 raw.mp4', tc: '00:14:32:07' },
  { src: '/media/raw-take-loft-640.webp', name: 'Video 2 raw.mp4', tc: '00:03:51:18' },
  { src: '/media/raw-take-loft-2-640.webp', name: 'Pickup take.mov', tc: '00:00:48:02' },
];
export const RAW_STRIP = '/media/raw-timeline-strip.webp';

export type Lesson = { label: string; t: string; youtube: string; length: string; src: string; big: string; alt: string };
const lesson = (file: string, label: string, t: string, youtube: string, length: string, words: string): Lesson => ({
  label,
  t,
  youtube,
  length,
  src: `/media/${file}-320.webp`,
  big: `/media/${file}-640.webp`,
  alt: `Lesson thumbnail: ${words}`,
});
export const LESSON_THUMBS: Lesson[] = [
  lesson('lesson-start-here', 'Welcome', 'The 5 things to fix first', 'TfNP9duIdiA', '', 'Start here.'),
  lesson('lesson-event-pricing', 'Lesson 1', 'Why normal pricing breaks during events', 'yyRL4NTlwrw', '8:17', 'Events break pricing.'),
  lesson('lesson-house-rules', 'Lesson 2', 'Airbnb\u2019s two October 20 policy changes', '9FL4FP3U2XE', '', 'Two new rules.'),
  lesson('lesson-amenities', 'Lesson 3', 'What Airbnb\u2019s AI reads instead of your title', 'Xi4-0qKAOls', '', 'Amenities beat your title.'),
  lesson('lesson-guest-favorite', 'Lesson 4', 'The badge that matters more than Superhost', 'bubqaUkeMVg', '', 'Get Guest favorite.'),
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
