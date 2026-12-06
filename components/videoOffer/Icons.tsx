import type { OfferIcon } from '@/lib/videoOfferPages';

/**
 * Line icons for the video offer pages: 24px grid, 1.8 stroke, round caps,
 * drawn here so the pages carry no icon font or stock set.
 */
const PATHS: Record<OfferIcon, string[]> = {
  coach: ['M12 3l9 4.5-9 4.5-9-4.5z', 'M6 9.5V15c0 1.5 2.7 3 6 3s6-1.5 6-3V9.5', 'M21 7.5V13'],
  consult: ['M4 19V9', 'M10 19V5', 'M16 19v-7', 'M22 19H2'],
  founder: ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M4 21c0-4 3.6-7 8-7s8 3 8 7'],
  home: ['M3 11l9-7 9 7', 'M5 9.5V20h14V9.5', 'M10 20v-6h4v6'],
  youtube: ['M3 7.5C3 6 4 5 5.5 5h13C20 5 21 6 21 7.5v9c0 1.5-1 2.5-2.5 2.5h-13C4 19 3 18 3 16.5z', 'M10 9.2v5.6l4.8-2.8z'],
  folder: ['M3 6.5C3 5.7 3.7 5 4.5 5H9l2 2.5h8.5c.8 0 1.5.7 1.5 1.5v8.5c0 .8-.7 1.5-1.5 1.5h-15c-.8 0-1.5-.7-1.5-1.5z', 'M12 11v5', 'M9.5 13.5L12 11l2.5 2.5'],
  cut: ['M6 7a3 3 0 1 0 0-.01', 'M6 17a3 3 0 1 0 0-.01', 'M8.5 8.5L20 18', 'M8.5 15.5L20 6'],
  review: ['M4 5h16v11H9l-5 4z', 'M8.5 10.5l2 2 4-4'],
  upload: ['M12 15V4', 'M7.5 8.5L12 4l4.5 4.5', 'M4 15v3.5c0 .8.7 1.5 1.5 1.5h13c.8 0 1.5-.7 1.5-1.5V15'],
  phone: ['M7 3h10v18H7z', 'M11 18h2'],
  call: ['M3 7.5C3 6 4 5 5.5 5h9C16 5 17 6 17 7.5v9c0 1.5-1 2.5-2.5 2.5h-9C4 19 3 18 3 16.5z', 'M17 10l4-2.5v9L17 14'],
  map: ['M4 5h4v4H4z', 'M4 15h4v4H4z', 'M16 10h4v4h-4z', 'M8 7h4v10H8', 'M12 12h4'],
  gift: ['M4 10h16v10H4z', 'M3 7h18v3H3z', 'M12 7v13', 'M12 7c-1.5-3-5-3.5-5-1.5S10 7 12 7zm0 0c1.5-3 5-3.5 5-1.5S14 7 12 7z'],
  captions: ['M3 6.5C3 5.7 3.7 5 4.5 5h15c.8 0 1.5.7 1.5 1.5v11c0 .8-.7 1.5-1.5 1.5h-15c-.8 0-1.5-.7-1.5-1.5z', 'M7 12h4', 'M13 12h4', 'M7 15.5h7', 'M16 15.5h1'],
  workbook: ['M6 3h9l4 4v14H6z', 'M15 3v4h4', 'M9 11h7', 'M9 14.5h7', 'M9 18h4'],
  shorts: ['M8 2.5h8c.8 0 1.5.7 1.5 1.5v16c0 .8-.7 1.5-1.5 1.5H8c-.8 0-1.5-.7-1.5-1.5V4c0-.8.7-1.5 1.5-1.5z', 'M10.5 9.5v5l4-2.5z'],
  thumb: ['M3 5h18v14H3z', 'M3 15l5-4.5 4 3.5 3-2.5 6 4.5', 'M15.5 9a1 1 0 1 0 0-.01'],
  chat: ['M4 5h16v11H9l-5 4z'],
  film: ['M3 5h18v14H3z', 'M7 5v14', 'M17 5v14', 'M3 9.5h4', 'M3 14.5h4', 'M17 9.5h4', 'M17 14.5h4'],
};

export function Icon({ name, size = 24, className }: { name: OfferIcon; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
