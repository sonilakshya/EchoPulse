'use client';

import { useEffect, useState } from 'react';
import { AUDIENCES, type AudienceKey } from '@/lib/resources';

/**
 * Audience chips for /resources. Every card is server-rendered; this only
 * sets data-filter on the hub wrapper and CSS hides the cards that do not
 * match (rules in components/resources/styles.ts). Without JavaScript the
 * full list stays visible.
 */
export default function ResourceFilter({ targetId }: { targetId: string }) {
  const [active, setActive] = useState<AudienceKey | 'all'>('all');

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (active === 'all') delete el.dataset.filter;
    else el.dataset.filter = active;
  }, [active, targetId]);

  const label = active === 'all' ? 'everyone' : AUDIENCES.find((a) => a.key === active)?.label.toLowerCase();

  return (
    <div className="rs-filter">
      <p className="rs-filter-label" id="rs-filter-label">Show resources for</p>
      <div className="rs-chips" role="group" aria-labelledby="rs-filter-label">
        <button
          type="button"
          className="rs-chip"
          aria-pressed={active === 'all'}
          onClick={() => setActive('all')}
          data-cursor-hover
        >
          Everyone
        </button>
        {AUDIENCES.map((a) => (
          <button
            key={a.key}
            type="button"
            className="rs-chip"
            aria-pressed={active === a.key}
            onClick={() => setActive(a.key)}
            data-cursor-hover
          >
            {a.label}
          </button>
        ))}
      </div>
      <p className="rs-sr" aria-live="polite">Showing resources for {label}.</p>
    </div>
  );
}
