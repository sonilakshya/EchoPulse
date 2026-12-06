/**
 * Line icons for the /free-audit picker and page. 24px grid, 1.75 stroke,
 * round caps, currentColor, so they take the card's colour. Drawn here
 * rather than pulled from an icon library to keep the bundle small and the
 * style consistent with the site's hand-drawn check and arrow marks.
 */

export type AuditIconName =
  | 'founder'
  | 'coach'
  | 'home'
  | 'store'
  | 'more'
  | 'ai'
  | 'site'
  | 'social'
  | 'auto'
  | 'names'
  | 'funnel'
  | 'flat'
  | 'admin'
  | 'eye'
  | 'mail'
  | 'followup'
  | 'calendar'
  | 'star'
  | 'receipt'
  | 'phone'
  | 'booked'
  | 'doc';

const PATHS: Record<AuditIconName, React.ReactNode> = {
  // An upward arrow leaving a base line: a launch.
  // A briefcase: the old upward arrow read as "upload a file".
  founder: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
      <path d="M11 13v2h2v-2" />
    </>
  ),
  // Two speech bubbles, one larger.
  coach: (
    <>
      <path d="M4 4h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
      <path d="M18 9h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1v3l-3-3h-3" />
    </>
  ),
  // House outline with a key.
  home: (
    <>
      <path d="M3 11L11 4l8 7" />
      <path d="M5 9.5V20h7" />
      <circle cx="17" cy="15" r="2.3" />
      <path d="M17 17.3V21M17 19.5h1.8" />
    </>
  ),
  // Shopfront with an awning.
  store: (
    <>
      <path d="M3 9l2-5h14l2 5" />
      <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M5 12v8h14v-8" />
      <path d="M10 20v-4h4v4" />
    </>
  ),
  // Circle with three dots.
  more: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h.01M12 12h.01M16 12h.01" strokeWidth="2.6" />
    </>
  ),
  // Chat bubble with a small magnifying glass.
  ai: (
    <>
      <path d="M20 11V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2v3.5L10.5 16H12" />
      <circle cx="17" cy="16" r="3" />
      <path d="M19.2 18.2L21.5 20.5" />
    </>
  ),
  // Browser window with a cursor.
  site: (
    <>
      <path d="M21 12V6.5A2.5 2.5 0 0 0 18.5 4h-13A2.5 2.5 0 0 0 3 6.5v11A2.5 2.5 0 0 0 5.5 20H12" />
      <path d="M3 9h18" />
      <path d="M6.5 6.5h.01M9 6.5h.01" />
      <path d="M15 13l6 2.2-2.6 1.1-1.1 2.7z" />
    </>
  ),
  // Profile card: a head and two lines.
  social: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <circle cx="8.5" cy="11" r="2.2" />
      <path d="M5.5 16c.6-1.4 1.7-2.1 3-2.1s2.4.7 3 2.1" />
      <path d="M14 10h4M14 13.5h4" />
    </>
  ),
  // Clock with a circular arrow.
  auto: (
    <>
      <path d="M20 12a8 8 0 1 1-2.4-5.7" />
      <path d="M20 4v4h-4" />
      <path d="M12 8v4l2.5 1.5" />
    </>
  ),
  // Two stacked name tags, the top one highlighted.
  names: (
    <>
      <rect x="6" y="10" width="15" height="9" rx="2" />
      <rect x="3" y="5" width="15" height="9" rx="2" fill="currentColor" fillOpacity="0.22" />
      <path d="M6.5 9.5h5M6.5 11.5h3" />
    </>
  ),
  // Funnel with a gap at the bottom.
  funnel: (
    <>
      <path d="M3 5h18l-7 8v4" />
      <path d="M10 17v-4L6.5 9" />
      <path d="M10 20.5h.01M14 20.5h.01" strokeWidth="2.4" />
    </>
  ),
  // Speech bubble with a flat line inside.
  flat: (
    <>
      <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
      <path d="M7 10.5h3l1-1.5 1 1.5h5" />
    </>
  ),
  // Stack of papers with a clock.
  admin: (
    <>
      <path d="M12 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l4 4v3" />
      <path d="M8 8h5M8 11.5h3" />
      <circle cx="17" cy="17" r="4" />
      <path d="M17 15v2l1.3.9" />
    </>
  ),
  // Eye inside a circle.
  eye: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M6 12s2.3-3.5 6-3.5 6 3.5 6 3.5-2.3 3.5-6 3.5S6 12 6 12z" />
      <circle cx="12" cy="12" r="1.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  // An arrow looping back.
  followup: (
    <>
      <path d="M9 14L4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8 14h3v3H8z" />
    </>
  ),
  star: <path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.8l-5.1 2.6 1-5.6-4.1-4 5.7-.8z" />,
  receipt: (
    <>
      <path d="M6 3h12v18l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3L6 21z" />
      <path d="M9 8h6M9 11.5h6M9 15h3" />
    </>
  ),
  // Phone with a play triangle.
  phone: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10.5 9.5v5l4-2.5z" />
      <path d="M11 18.5h2" />
    </>
  ),
  // Calendar with a tick.
  booked: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8.8 14.6l2.2 2.2 4.2-4.3" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4" />
      <path d="M9 12h6M9 15.5h6M9 8.5h2" />
    </>
  ),
};

export function AuditIcon({ name, size = 22 }: { name: AuditIconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
