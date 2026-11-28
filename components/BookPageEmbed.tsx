'use client';

import { useEffect, useRef, useState } from 'react';
import { preconnect } from 'react-dom';
import { bookingUrl, staticBookingUrl } from '@/lib/links';
import { track } from '@/lib/analytics';

/**
 * The Cal.com calendar, inline, for /book. Same URL builder and the same
 * loading and "open in a new tab" fallback as components/BookCallModal.tsx.
 *
 * The URL is built in an effect, not during render, because bookingUrl() reads
 * the visitor's first-touch attribution from the browser. The booking in
 * Cal.com records the button as "book_page".
 */
export default function BookPageEmbed() {
  // /book is the one page where nearly every visitor wants the calendar, so
  // the reason app/layout.tsx stops at dns-prefetch (a TLS handshake competing
  // with the hero for the ~99% who never book) does not apply here. Opening
  // the connections while the HTML is still parsing takes the DNS + TCP + TLS
  // round trips (several hundred ms from the US or UK) off the calendar's
  // critical path. Rendered on the server, so the hints land in <head>.
  preconnect('https://cal.com', { crossOrigin: 'anonymous' });
  preconnect('https://app.cal.com', { crossOrigin: 'anonymous' });
  const [url, setUrl] = useState('');
  // The same booking page without /embed, for the new-tab links.
  const [tabUrl, setTabUrl] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  // Height reported by Cal.com's embed page. Until it arrives the frame keeps
  // the CSS height; after, it is exactly as tall as the calendar, so the
  // month, the duration pills, the time zone and every weekday column sit in
  // the page and nothing scrolls or clips inside the frame on a phone.
  const [frameHeight, setFrameHeight] = useState<number | null>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
    // Built straight after hydration: the URL depends on browser-only state
    // (first-touch attribution), so it cannot be rendered on the server.
    // Deferred one tick, as the rest of the site does for browser-only state.
    const t = window.setTimeout(() => {
      const full = bookingUrl({ location: 'book_page', embed: true });
      setTabUrl(full);
      setUrl(toInlineEmbed(full));
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  // Cal.com focuses a control inside its calendar when it loads, and the
  // browser scrolls the parent page to bring that control into view, which
  // pushes the headline up under the nav. Until the visitor scrolls, touches
  // or presses a key themselves, keep the page where it was.
  useEffect(() => {
    const y0 = window.scrollY;
    let userMoved = false;
    const mark = () => { userMoved = true; };
    const hold = () => { if (!userMoved && Math.abs(window.scrollY - y0) > 2) window.scrollTo({ top: y0, behavior: 'instant' }); };
    const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    events.forEach((n) => window.addEventListener(n, mark, { passive: true }));
    window.addEventListener('scroll', hold, { passive: true });
    const stop = window.setTimeout(() => { userMoved = true; }, 15000);
    return () => {
      events.forEach((n) => window.removeEventListener(n, mark));
      window.removeEventListener('scroll', hold);
      window.clearTimeout(stop);
    };
  }, []);

  // Cal.com's embed protocol: the page posts CAL::__iframeReady, then
  // CAL::__dimensionChanged with its content height whenever it changes
  // (picking a day adds the time list). Only messages from the frame itself,
  // from a cal.com origin, are read.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const frame = frameRef.current;
      if (!frame || e.source !== frame.contentWindow) return;
      if (!/^https:\/\/([a-z0-9-]+\.)?cal\.com$/.test(e.origin)) return;
      const d = e.data as { originator?: string; type?: string; data?: { iframeHeight?: number } } | null;
      if (!d || d.originator !== 'CAL') return;
      if (d.type === '__iframeReady') {
        frame.contentWindow?.postMessage({ originator: 'CAL', method: 'parentKnowsIframeReady' }, e.origin);
      }
      if (d.type === '__dimensionChanged') {
        const h = Number(d.data?.iframeHeight);
        if (Number.isFinite(h) && h > 200) setFrameHeight(Math.ceil(h));
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Cal.com can be slow or blocked (ad blockers, strict networks). After a few
  // seconds, offer the same calendar in a new tab instead of an endless spinner.
  useEffect(() => {
    if (loaded) return;
    const t = window.setTimeout(() => setSlow(true), 4000);
    return () => window.clearTimeout(t);
  }, [loaded]);

  return (
    <div className="bk-embed" id="book-calendar">
      {!loaded && (
        <div role="status" className="bk-loading">
          {/* A quiet outline of the calendar instead of a lone spinner, and a
              working link from the first paint: the link is in the server
              HTML, so it works before any JavaScript has run. */}
          <div className="bk-skel" aria-hidden="true">
            <span className="bk-skel-bar" />
            <span className="bk-skel-grid">{Array.from({ length: 35 }, (_, i) => <i key={i} />)}</span>
          </div>
          <span>{slow ? 'The calendar is taking longer than usual.' : 'Loading the calendar, in your time zone'}</span>
          <a
            href={tabUrl || staticBookingUrl('book_page_instant')}
            data-no-modal
            data-track-location={slow ? 'book_page_slow_fallback' : 'book_page_instant_fallback'}
            target="_blank"
            rel="noopener noreferrer"
            className="bk-link"
          >
            {slow ? 'Open the calendar in a new tab' : 'Or open it in a new tab'}
          </a>
        </div>
      )}
      {url && (
        <iframe
          ref={frameRef}
          title="Book a call with EchoPulse Media"
          src={url}
          onLoad={() => {
            if (!loaded) track('book_call_calendar_loaded', { seconds: Math.round((Date.now() - startedAt.current) / 1000), surface: 'book_page' });
            setLoaded(true);
          }}
          allow="autoplay; fullscreen; clipboard-write"
          loading="eager"
          className="bk-frame"
          scrolling={frameHeight ? 'no' : undefined}
          style={{ opacity: loaded ? 1 : 0, ...(frameHeight ? { height: `${frameHeight}px` } : null) }}
        />
      )}
      {/* Shown once the frame has loaded: a blocked iframe still fires onLoad
          with an empty page, so the loading state's link alone can miss it.
          While loading, that state already carries the same link. */}
      {url && loaded && (
        <p className="bk-fallback">
          Calendar not showing?{' '}
          <a href={tabUrl} data-no-modal data-track-location="book_page_footer_fallback" target="_blank" rel="noopener noreferrer" className="bk-link">
            Open it in a new tab
          </a>
        </p>
      )}
      <style>{`
        .bk-embed { position: relative; }
        .bk-frame { display: block; width: 100%; height: 680px; border: 0; background: #F2EEE7; color-scheme: light; border-radius: 20px; transition: opacity 0.3s ease; }
        .bk-loading { position: absolute; top: 0; left: 0; right: 0; height: 680px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 24px; text-align: center; font-size: 14px; color: #4A4740; }
        .bk-skel { width: min(420px, 100%); margin-bottom: 8px; }
        .bk-skel-bar { display: block; height: 14px; width: 45%; margin: 0 auto 18px; border-radius: 7px; background: rgba(12,12,11,0.08); }
        .bk-skel-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; }
        .bk-skel-grid i { aspect-ratio: 1; border-radius: 8px; background: rgba(12,12,11,0.06); animation: bk-pulse 1.4s ease-in-out infinite; }
        .bk-skel-grid i:nth-child(7n+2), .bk-skel-grid i:nth-child(7n+4) { animation-delay: .2s; }
        @keyframes bk-pulse { 50% { opacity: .45; } }
        @media (prefers-reduced-motion: reduce) { .bk-skel-grid i { animation: none; } }
        .bk-link { font-size: 14px; font-weight: 700; color: #0C0C0B; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 4px; min-height: 44px; display: inline-flex; align-items: center; }
        .bk-fallback { margin: 12px 0 0; text-align: center; font-size: 13px; color: #6E6B63; }
        .bk-fallback .bk-link { font-size: 13px; min-height: 0; }
        @media (max-width: 640px) { .bk-frame, .bk-loading { height: 880px; } }
      `}</style>
    </div>
  );
}

/**
 * Cal.com's inline-embed page for the same booking URL: /<user>/<event>/embed.
 * It renders the booker without the full-page chrome and reports its height
 * to the parent, which the plain page does not.
 */
function toInlineEmbed(href: string): string {
  try {
    const u = new URL(href);
    if (!u.pathname.endsWith('/embed')) u.pathname = `${u.pathname.replace(/\/$/, '')}/embed`;
    u.searchParams.set('embedType', 'inline');
    return u.toString();
  } catch {
    return href;
  }
}
