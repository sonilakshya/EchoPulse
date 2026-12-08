import type { TopicKey } from '@/components/blog/topics';

/**
 * Small line icons for the topic filter on /blog: one 24px grid, 1.75 stroke,
 * round caps, drawn in currentColor so the tab sets the colour. Decorative:
 * the tab's text names the topic.
 */
const PATHS: Record<TopicKey | 'all', React.ReactNode> = {
  all: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.75" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.75" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.75" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.75" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="6" width="13" height="12" rx="2.5" />
      <path d="m16 10.25 4.2-2.45a.5.5 0 0 1 .8.43v7.54a.5.5 0 0 1-.8.43L16 13.75" />
    </>
  ),
  linkedin: (
    <>
      <circle cx="12" cy="8.5" r="3.75" />
      <path d="M4.75 20c1.1-3.55 3.9-5.5 7.25-5.5s6.15 1.95 7.25 5.5" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.25 15.25 4.75 4.75" />
      <path d="M10.5 7.75v5.5M7.75 10.5h5.5" />
    </>
  ),
  websites: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M3 9h18" />
      <path d="M6.5 6.75h.01M9 6.75h.01" />
    </>
  ),
  ads: (
    <>
      <path d="M4 10.25v3.5a1 1 0 0 0 1 1h2.25L13 19V5L7.25 9.25H5a1 1 0 0 0-1 1Z" />
      <path d="M16.5 9.25a3.75 3.75 0 0 1 0 5.5M19 6.75a7.25 7.25 0 0 1 0 10.5" />
    </>
  ),
  automation: <path d="M13 3 5.5 13.25H11L10 21l7.5-10.25H12L13 3Z" />,
  software: <path d="m8.25 8-4 4 4 4M15.75 8l4 4-4 4M13.5 5.5l-3 13" />,
};

export default function TopicIcon({ topic, className }: { topic: TopicKey | 'all'; className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[topic]}
    </svg>
  );
}
