'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';

/**
 * Tags leads from this page without touching the shared picker.
 *
 * components/FreeAuditForm.tsx reads `?from=` once, in its mount effect, and
 * sends it in the lead notes ("Clicked: ...") and every picker analytics
 * event. This page has no `?from=` on a normal visit, so before any mount
 * effect runs (layout effects all run first in a commit) this adds
 * `from=<value>` to the address, then takes it out again on the next tick so
 * the address bar and shared links stay clean. A `?from=` that is already
 * there (a tagged link from a blog post) is left alone. The page's
 * canonical is set in metadata, so the brief query never matters to search.
 *
 * Render it just before <FreeAuditForm /> in the same tree.
 */
export default function SourceTag({ from }: { from: string }) {
  const added = useRef(false);

  useLayoutEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('from')) return;
      url.searchParams.set('from', from);
      window.history.replaceState(window.history.state, '', url);
      added.current = true;
    } catch { /* the form falls back to "direct" */ }
  }, [from]);

  useEffect(() => {
    if (!added.current) return;
    const t = window.setTimeout(() => {
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.get('from') !== from) return;
        url.searchParams.delete('from');
        window.history.replaceState(window.history.state, '', url);
        added.current = false;
      } catch { /* leave the address as it is */ }
    }, 0);
    return () => window.clearTimeout(t);
  }, [from]);

  return null;
}
