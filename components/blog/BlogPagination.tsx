import Link from '@/components/IntentLink';
import { pageHref } from '@/components/blog/blogIndex';

/**
 * Page numbers to show: always the first and last page, the current page and
 * its neighbours, with a gap marker wherever pages are skipped. Short runs
 * (up to 7 pages) list every page.
 */
function pageList(current: number, total: number): (number | 'gap')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const keep = new Set([1, total, current - 1, current, current + 1]);
  if (current <= 3) [2, 3, 4].forEach((n) => keep.add(n));
  if (current >= total - 2) [total - 3, total - 2, total - 1].forEach((n) => keep.add(n));
  const pages = [...keep].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  pages.forEach((n, i) => {
    if (i > 0 && n - pages[i - 1] > 1) out.push('gap');
    out.push(n);
  });
  return out;
}

const Arrow = ({ dir }: { dir: 'prev' | 'next' }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === 'next' ? 'M2.5 7h9M8 3.5 11.5 7 8 10.5' : 'M11.5 7h-9M6 3.5 2.5 7 6 10.5'} />
  </svg>
);

/**
 * Server-rendered pagination for the blog index. Every control is a plain
 * <a href>, so crawlers reach every page without running any script. On the
 * first and last page the missing step is a muted label, never an empty link.
 */
export default function BlogPagination({
  page,
  totalPages,
  start,
  end,
  total,
}: {
  page: number;
  totalPages: number;
  /** 0-based index of the first post on this page. */
  start: number;
  /** 0-based index one past the last post on this page. */
  end: number;
  /** Every post on the blog: the same number the "All" filter shows. */
  total: number;
}) {
  const note = (
    <p className="blogp-note">
      Page {page} of {totalPages} · Posts {start + 1} to {end} of {total}
    </p>
  );
  if (totalPages <= 1) return <div className="blogp-wrap">{note}{styles}</div>;

  return (
    <div className="blogp-wrap">
      <nav aria-label="Blog pages" className="blogp">
        {page > 1 ? (
          <Link href={pageHref(page - 1)} rel="prev" className="blogp-step blogp-prev" data-cursor-hover>
            <Arrow dir="prev" />
            Previous
          </Link>
        ) : (
          <span className="blogp-step blogp-prev" aria-hidden="true" data-disabled="true">
            <Arrow dir="prev" />
            Previous
          </span>
        )}

        <ol className="blogp-pages">
          {pageList(page, totalPages).map((n, i) =>
            n === 'gap' ? (
              <li key={`gap-${i}`} className="blogp-gap" aria-hidden="true">
                …
              </li>
            ) : (
              <li key={n}>
                <Link
                  href={pageHref(n)}
                  className="blogp-num"
                  aria-current={n === page ? 'page' : undefined}
                  aria-label={n === page ? `Page ${n}, current page` : `Page ${n}`}
                  data-cursor-hover
                >
                  {n}
                </Link>
              </li>
            ),
          )}
        </ol>

        {page < totalPages ? (
          <Link href={pageHref(page + 1)} rel="next" className="blogp-step blogp-next" data-cursor-hover>
            Next
            <Arrow dir="next" />
          </Link>
        ) : (
          <span className="blogp-step blogp-next" aria-hidden="true" data-disabled="true">
            Next
            <Arrow dir="next" />
          </span>
        )}
      </nav>
      {note}
      {styles}
    </div>
  );
}

const styles = (
  <style>{`
    .blogp-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      margin-top: 56px;
      padding-top: 28px;
      border-top: 1px solid rgba(12,12,11,0.1);
    }
    .blogp {
      width: 100%;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      grid-template-areas: "prev pages next";
      align-items: center;
      gap: 16px;
      font-family: Inter, sans-serif;
    }
    .blogp-prev { grid-area: prev; justify-self: start; }
    .blogp-next { grid-area: next; justify-self: end; }
    .blogp-pages {
      grid-area: pages;
      display: flex;
      align-items: center;
      gap: 4px;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .blogp-step {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      height: 44px;
      padding: 0 20px;
      border-radius: 999px;
      border: 1px solid #0C0C0B;
      color: #0C0C0B;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      white-space: nowrap;
      transition: background-color 0.15s ease, color 0.15s ease;
    }
    a.blogp-step:hover { background: #0C0C0B; color: #fff; }
    .blogp-step[data-disabled="true"] {
      border-color: rgba(12,12,11,0.12);
      color: rgba(12,12,11,0.3);
    }
    .blogp-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 40px;
      height: 40px;
      padding: 0 6px;
      border-radius: 999px;
      border: 1px solid transparent;
      color: #55524B;
      font-size: 14px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      text-decoration: none;
      transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
    }
    .blogp-num:hover { background: #fff; border-color: rgba(12,12,11,0.16); color: #0C0C0B; }
    .blogp-num[aria-current="page"] { background: #0C0C0B; border-color: #0C0C0B; color: #fff; }
    .blogp-gap { min-width: 24px; text-align: center; color: #6E6B63; font-size: 14px; }
    .blogp-step:focus-visible, .blogp-num:focus-visible { outline: 2px solid #E8541A; outline-offset: 3px; }
    .blogp-note { margin: 0; font-size: 13px; color: #6E6B63; font-variant-numeric: tabular-nums; }

    @media (hover: hover) and (pointer: fine) {
      a.blogp-step, .blogp-num { cursor: none; }
    }
    /* Phones: the numbers get their own row, Previous and Next share the
       one below at half width each, so nothing scrolls or wraps mid-word. */
    @media (max-width: 640px) {
      .blogp-wrap { margin-top: 40px; padding-top: 24px; }
      .blogp {
        grid-template-columns: 1fr 1fr;
        grid-template-areas: "pages pages" "prev next";
        gap: 16px 10px;
      }
      .blogp-pages { justify-self: center; }
      .blogp-step { width: 100%; }
      .blogp-num { min-width: 44px; height: 44px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .blogp-step, .blogp-num { transition: none; }
    }
  `}</style>
);
