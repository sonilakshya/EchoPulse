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

/** The player in the YouTube hero board. */
export const HERO_LONG = YT_PRICING;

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

/** Small frames for the hero visuals. */
export const FRAMES = {
  talkA: localMedia(byPath('Jan_v1_byEchoPulse_gkl6m6').poster),
  talkB: localMedia(byPath('main_video_x4dgug').poster),
  talkC: localMedia(byPath('FOREST_FIRE_hlwwy7').poster),
  podcast: localMedia(byPath('17_feb_xngenr').poster),
};
