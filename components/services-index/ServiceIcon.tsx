/**
 * One small line mark per service, drawn on a 24px grid with a 1.75 stroke so
 * they read as one set. Inline SVG, no icon library. Decorative: the card's
 * heading names the service.
 */

const PATHS: Record<string, React.ReactNode> = {
  // A person, with a small spark: you, seen.
  'personal-branding': (
    <>
      <circle cx="10" cy="8" r="3.5" />
      <path d="M3.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" />
      <path d="M18.5 3.5v4M16.5 5.5h4" />
    </>
  ),
  // A vertical frame with a play mark: short-form video.
  'video-editing': (
    <>
      <rect x="6" y="2.75" width="12" height="18.5" rx="2.5" />
      <path d="M10.5 9.25v5.5l4.5-2.75-4.5-2.75Z" />
    </>
  ),
  // A speech bubble with lines: posts in your voice.
  'linkedin-ghostwriting': (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5v-8Z" />
      <path d="M8 8h8M8 11.5h5" />
    </>
  ),
  // A page with text lines and a folded corner: long-form articles.
  'blog-production': (
    <>
      <path d="M6 2.75h8.5L19 7.25V19.5a1.75 1.75 0 0 1-1.75 1.75H6.75A1.75 1.75 0 0 1 5 19.5v-15A1.75 1.75 0 0 1 6.75 2.75Z" />
      <path d="M14 2.75v4.5h5M8.5 12h7M8.5 15.5h7M8.5 8.5h3" />
    </>
  ),
  // A megaphone: ads.
  'ad-creatives': (
    <>
      <path d="M3.75 10v4a1.5 1.5 0 0 0 1.5 1.5H7.5l8.5 4.25V4.25L7.5 8.5H5.25A1.5 1.5 0 0 0 3.75 10Z" />
      <path d="M7.5 15.5l1.25 4.75M19.5 9.5a3.5 3.5 0 0 1 0 5" />
    </>
  ),
  // A browser window with a button: a site that leads somewhere.
  'websites-funnels': (
    <>
      <rect x="2.75" y="4" width="18.5" height="16" rx="2.5" />
      <path d="M2.75 8.5h18.5M6 6.25h.01M8.5 6.25h.01" />
      <rect x="7" y="13" width="10" height="3.5" rx="1.75" />
    </>
  ),
  // A magnifier with a spark inside: search, including AI answers.
  'seo-aeo': (
    <>
      <circle cx="10.5" cy="10.5" r="6.75" />
      <path d="M15.5 15.5l5 5" />
      <path d="M10.5 7.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" />
    </>
  ),
  // Three linked nodes: a flow that runs on its own.
  automations: (
    <>
      <circle cx="5.5" cy="6" r="2.5" />
      <circle cx="18.5" cy="6" r="2.5" />
      <circle cx="12" cy="18" r="2.5" />
      <path d="M8 6h8M6.75 8.25l4 7.5M17.25 8.25l-4 7.5" />
    </>
  ),
  // Code brackets: software.
  'apps-software': (
    <>
      <path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />
    </>
  ),
};

export default function ServiceIcon({ slug }: { slug: string }) {
  const body = PATHS[slug] ?? <circle cx="12" cy="12" r="7" />;
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {body}
    </svg>
  );
}
