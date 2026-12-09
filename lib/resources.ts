/**
 * The free resources hub at /resources: what is live and what is planned.
 *
 * LIVE entries link to real pages and go into the page's ItemList JSON-LD.
 * PLANNED entries are shown as "Coming soon" only: no dates, no links to
 * pages that do not exist yet, and never in structured data. When a planned
 * resource ships, move it to LIVE with its real href, add it to
 * app/sitemap.ts and public/llms.txt.
 */

export type ResourceType = 'Tool' | 'Checklist' | 'Template' | 'Guide';

export const AUDIENCES = [
  { key: 'founders', label: 'Founders' },
  { key: 'owners', label: 'Business owners' },
  { key: 'coaches', label: 'Coaches' },
  { key: 'agents', label: 'Real estate agents' },
  { key: 'creators', label: 'Creators and editors' },
] as const;

export type AudienceKey = (typeof AUDIENCES)[number]['key'];

export function audienceLabel(key: AudienceKey): string {
  return AUDIENCES.find((a) => a.key === key)?.label ?? key;
}

export type LiveResource = {
  id: string;
  href: string;
  /** schema.org node on the resource's own page, referenced from the ItemList. */
  schemaId: string;
  schemaType: string;
  type: ResourceType;
  title: string;
  /** Short name for lists and the ItemList. */
  name: string;
  audience: AudienceKey[];
  forLine: string;
  summary: string;
  gets: string[];
  meta: { k: string; v: string }[];
  cta: string;
  graphic: 'offcut' | 'shotlist';
};

export type PlannedResource = {
  id: string;
  type: ResourceType;
  title: string;
  audience: AudienceKey[];
  summary: string;
  icon: PlannedIcon;
  related: { href: string; text: string };
};

export type PlannedIcon = 'ai' | 'pin' | 'post' | 'hook' | 'calendar' | 'brief' | 'home' | 'flow';

const SITE_URL = 'https://echopulse.media';

export const LIVE_RESOURCES: LiveResource[] = [
  {
    id: 'offcut',
    href: '/resources/offcut',
    schemaId: `${SITE_URL}/resources/offcut#app`,
    schemaType: 'SoftwareApplication',
    type: 'Tool',
    name: 'Offcut',
    title: 'Offcut: save and study the scripts behind videos',
    audience: ['creators', 'founders', 'coaches'],
    forLine: 'For editors, creators and anyone who writes their own video scripts',
    summary:
      'A free Windows app that saves the transcript of a video and splits the script into hook, body and call to action, so you can see how it was written.',
    gets: [
      'Transcripts of YouTube videos and Instagram Reels, saved on your PC',
      'Each script split into hook, body and call to action',
      'An optional Transcribe button in Chrome, Edge or Brave',
    ],
    meta: [
      { k: 'Format', v: 'Windows 10 or 11 app' },
      { k: 'Cost', v: 'Free, no account' },
    ],
    cta: 'Get Offcut',
    graphic: 'offcut',
  },
  {
    id: 'listing-video-shot-list',
    href: '/resources/listing-video-shot-list',
    schemaId: `${SITE_URL}/resources/listing-video-shot-list#howto`,
    schemaType: 'HowTo',
    type: 'Checklist',
    name: 'Listing video shot list',
    title: 'Listing video shot list: 24 shots to film on your phone',
    audience: ['agents'],
    forLine: 'For real estate agents who film their own listings',
    summary:
      'A room-by-room list of the shots an editor needs to cut a listing video, in the order you film them.',
    gets: [
      '24 shots in filming order, from the street to the last room',
      'Phone height, movement and length in seconds for each shot',
      'The reason each shot is there, so nothing gets skipped',
    ],
    meta: [
      { k: 'Format', v: 'On the page, printable copy by email' },
      { k: 'Cost', v: 'Free' },
    ],
    cta: 'Open the shot list',
    graphic: 'shotlist',
  },
];

export const PLANNED_RESOURCES: PlannedResource[] = [
  {
    id: 'ai-visibility-checklist',
    type: 'Checklist',
    title: 'AI visibility checklist for small businesses',
    audience: ['owners', 'founders', 'coaches'],
    summary:
      'What to check so ChatGPT, Perplexity, Gemini and Google AI Overviews can read your business correctly: your details, schema, reviews and the pages they quote.',
    icon: 'ai',
    related: { href: '/services/seo-aeo', text: 'SEO and AI search' },
  },
  {
    id: 'google-business-profile-checklist',
    type: 'Checklist',
    title: 'Google Business Profile checklist',
    audience: ['owners', 'agents', 'coaches'],
    summary:
      'Every field, photo and post type worth filling in, and how to keep your name, address and phone the same everywhere.',
    icon: 'pin',
    related: { href: '/services/seo-aeo', text: 'SEO and AI search' },
  },
  {
    id: 'linkedin-post-templates',
    type: 'Template',
    title: 'LinkedIn post templates for founders',
    audience: ['founders', 'coaches'],
    summary:
      'Fill-in post structures for a story, a lesson, an opinion and a client win, written to sound like you, not like a template.',
    icon: 'post',
    related: { href: '/services/linkedin-ghostwriting', text: 'LinkedIn ghostwriting' },
  },
  {
    id: 'short-form-hook-library',
    type: 'Guide',
    title: 'Short-form video hook library',
    audience: ['founders', 'coaches', 'agents', 'creators'],
    summary:
      'Opening lines for Reels, Shorts and TikToks, sorted by goal, with a note on when each one fits and how to film it.',
    icon: 'hook',
    related: { href: '/services/video-editing', text: 'Video editing' },
  },
  {
    id: 'founder-content-calendar',
    type: 'Template',
    title: 'Founder content calendar template',
    audience: ['founders', 'owners'],
    summary:
      'A 30-day plan in a spreadsheet: what to post, where it goes, and which long video each short clip comes from.',
    icon: 'calendar',
    related: { href: '/services/personal-branding', text: 'Personal branding' },
  },
  {
    id: 'blog-brief-template',
    type: 'Template',
    title: 'Blog brief template',
    audience: ['owners', 'founders'],
    summary:
      'A one-page brief to fill in before anyone writes: the question the post answers, who searches for it, the sources to cite and the pages to link.',
    icon: 'brief',
    related: { href: '/services/blog-production', text: 'Blog production' },
  },
  {
    id: 'listing-caption-templates',
    type: 'Template',
    title: 'Real estate listing caption templates',
    audience: ['agents'],
    summary:
      'Captions for just listed, open house, under contract and sold posts, with space for the details that make each listing yours.',
    icon: 'home',
    related: { href: '/real-estate', text: 'Marketing for real estate agents' },
  },
  {
    id: 'automation-starter-map',
    type: 'Guide',
    title: 'Marketing automation starter map',
    audience: ['owners', 'coaches', 'agents'],
    summary:
      'The first automations worth setting up: enquiry replies, lead follow ups, booking reminders and review requests, and the tools that can run them.',
    icon: 'flow',
    related: { href: '/services/automations', text: 'Automations' },
  },
];
