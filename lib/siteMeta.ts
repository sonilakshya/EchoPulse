// One source of truth for the "last updated" date shown on ICP and service
// pages and emitted as dateModified in their JSON-LD. Bump both together.
export const PAGES_UPDATED_LABEL = '4 December 2026';
export const PAGES_UPDATED_ISO = '2026-12-04';

// The niche-plus-service pages (/real-estate/video-editing and the other 11 in
// lib/nicheServiceData.ts) were written and fact-checked on this date.
export const NICHE_PAGES_UPDATED_LABEL = '6 December 2026';
export const NICHE_PAGES_UPDATED_ISO = '2026-12-06';

// The video offer pages (/youtube-video-editing, /coaches/course-video-editing,
// copy in lib/videoOfferPages.ts) were written and fact-checked on this date.
export const VIDEO_OFFER_PAGES_UPDATED_ISO = '2026-12-06';

// Brand entity strings, one source for the root metadata, the homepage, the
// Organization and WebSite JSON-LD. The brand is always "EchoPulse Media" in
// titles and schema so Google can tell this site apart from the other
// EchoPulses (the "EchoPulse: Volume Booster" Android app, the Echo Pulse
// YouTube channel, the Theraclion device and the rest listed in the
// Organization disambiguatingDescription in app/layout.tsx).
export const BRAND_NAME = 'EchoPulse Media';
export const BRAND_ALTERNATE_NAMES = ['EchoPulse', 'Echo Pulse', 'Echo Pulse Media'];
export const BRAND_EMAIL = 'support@echopulse.media';

// Homepage title and meta description (brand SERP pass, 7 December 2026).
// Entity-first: who EchoPulse Media is, who runs it, who it is for and what it
// does. No price and no offer here; prices live on /pricing. Google may still
// rewrite either string, most often from the H1 and the opening paragraph.
/** 56 characters. */
export const HOME_TITLE = 'EchoPulse Media | Content, Video, SEO and Website Studio';
/** 149 characters. */
export const HOME_DESCRIPTION =
  'EchoPulse Media is a content and website studio run by Lakshya Soni for founders, coaches and real estate agents: video, SEO, AI search and websites.';
