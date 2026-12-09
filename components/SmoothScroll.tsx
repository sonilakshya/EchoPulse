'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type Lenis from 'lenis';

/**
 * SmoothScroll — Lenis smooth scroll (re-enabled safely, see below) plus
 * a guard that clears stray scroll locks.
 *
 * History: it was DISABLED for a while.
 *
 * Why disabled:
 *   Lenis kept getting wedged in a `.lenis-stopped` state — a CSS rule in
 *   globals.css (.lenis.lenis-stopped { overflow: hidden }) locks the page
 *   when that class is on <html>. The stuck-class condition kept reappearing
 *   after modal interactions, dynamic-loaded section mounts, and ScrollTrigger
 *   refreshes. The net effect for the user was a page that wouldn't scroll
 *   at all on desktop.
 *
 *   Native browser scroll is reliable, smooth enough on modern browsers
 *   (CSS `scroll-behavior: smooth` from globals.css line 20 still applies),
 *   and immune to library state bugs. So we trade the silky-smooth inertial
 *   feel for a page that always scrolls. Easy call.
 *
 * Safety effect: on mount, sanitize any leftover Lenis classes that could
 * have been left on <html> from a previous Lenis session (hot reload, etc.).
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const popRef = useRef(false);
  const firstPathRef = useRef(true);
  // Smooth (inertial) wheel scrolling, desktop mouse only.
  //
  // Lenis is back, set up so the old "page will not scroll" bug cannot
  // return: this code never calls lenis.stop(), and the CSS rule that locked
  // the page on `.lenis-stopped` is gone from globals.css. When a modal locks
  // the page (body overflow hidden or .modal-open), Lenis steps aside and the
  // browser handles the wheel natively. Iframes (Cal.com), [data-lenis-prevent]
  // panels, open dialogs and nested scroll areas scroll natively too. Touch
  // screens and reduced-motion users keep plain native scrolling.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const body = document.body;
    const locked = () =>
      body.classList.contains('modal-open') ||
      body.style.overflow === 'hidden' ||
      document.documentElement.style.overflow === 'hidden';
    // Lenis is loaded on demand: phones, tablets and reduced-motion visitors
    // (returned above) never download or parse it.
    let lenis: Lenis | null = null;
    let cancelled = false;
    import('lenis').then(({ default: LenisCtor }) => {
      if (cancelled) return;
      lenis = new LenisCtor({
        autoRaf: true,
        lerp: 0.11,
        anchors: true,
        allowNestedScroll: true,
        prevent: (node: HTMLElement) =>
          node.nodeName === 'IFRAME' ||
          !!node.closest?.('[data-lenis-prevent],[aria-modal="true"],[role="dialog"]'),
        virtualScroll: () => !locked(),
      });
      lenisRef.current = lenis;
    }).catch(() => { /* chunk failed to load: native scrolling stays */ });
    const onPop = () => { popRef.current = true; };
    window.addEventListener('popstate', onPop);
    return () => {
      cancelled = true;
      window.removeEventListener('popstate', onPop);
      lenisRef.current = null;
      lenis?.destroy();
    };
  }, []);

  // New page: Lenis lives in the root layout and survives navigation, so it
  // still holds the old page's scroll target and would glide back to it
  // (often the footer, where the link was clicked). Reset it to the top, or
  // to the #hash target. Back/forward keeps the browser's restored position.
  useEffect(() => {
    // The first render is a fresh page load: the browser already placed it.
    if (firstPathRef.current) { firstPathRef.current = false; return; }
    const fromHistory = popRef.current;
    popRef.current = false;
    // Back/forward: keep the browser's restored position.
    if (fromHistory) {
      const lenis = lenisRef.current;
      if (lenis) requestAnimationFrame(() => { lenis.resize(); lenis.scrollTo(window.scrollY, { immediate: true, force: true }); });
      return;
    }
    // Next 16.4 runs its own route scroll in a later commit than this effect
    // and can land at the bottom of the page (it calls scrollIntoView on the
    // page's last top-level nodes, which sit after the footer). So for a short
    // window after a new page, any scroll the visitor did not make is undone
    // and the page is held at the top (or at its #hash target).
    const place = () => {
      const hash = window.location.hash;
      const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(target ?? 0, { immediate: true, force: true });
      } else if (target) {
        target.scrollIntoView({ block: 'start' });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    };
    let userMoved = false;
    const onUser = () => { userMoved = true; };
    const onScroll = () => { if (!userMoved) place(); };
    const opts = { passive: true } as const;
    window.addEventListener('wheel', onUser, opts);
    window.addEventListener('touchstart', onUser, opts);
    window.addEventListener('keydown', onUser);
    window.addEventListener('pointerdown', onUser, opts);
    window.addEventListener('scroll', onScroll, opts);
    const raf = requestAnimationFrame(place);
    const stop = window.setTimeout(() => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onUser);
      window.removeEventListener('touchstart', onUser);
      window.removeEventListener('keydown', onUser);
      window.removeEventListener('pointerdown', onUser);
    }, 900);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(stop);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onUser);
      window.removeEventListener('touchstart', onUser);
      window.removeEventListener('keydown', onUser);
      window.removeEventListener('pointerdown', onUser);
    };
  }, [pathname]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const html = document.documentElement;
    const clearLocks = () => {
      html.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped', 'lenis-scrolling');
      // Belt-and-suspenders: clear inline overflow:hidden that any modal,
      // popup, or stale Lenis teardown might have left behind on body/html.
      if (document.body.style.overflow === 'hidden') {
        document.body.style.overflow = '';
      }
      if (html.style.overflow === 'hidden') {
        html.style.overflow = '';
      }
    };
    clearLocks();

    // Check for a TRULY OPEN modal — one that's visible, not just mounted
    // with display:none. A persistently-mounted modal (like BookCallModal,
    // which keeps its iframe alive between opens) has aria-modal but its
    // display flips to none when closed — those don't count as "open".
    const hasVisibleModal = () => {
      const candidates = document.querySelectorAll('[aria-modal="true"]');
      for (let i = 0; i < candidates.length; i++) {
        const el = candidates[i] as HTMLElement;
        if (!el.offsetParent && el.tagName !== 'BODY') continue; // display:none / not in flow
        const cs = window.getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        return true;
      }
      return false;
    };

    const maybeUnlock = () => {
      if (
        document.body.style.overflow === 'hidden' &&
        !document.body.classList.contains('modal-open') &&
        !hasVisibleModal()
      ) {
        document.body.style.overflow = '';
      }
      if (
        html.style.overflow === 'hidden' &&
        !document.body.classList.contains('modal-open') &&
        !hasVisibleModal()
      ) {
        html.style.overflow = '';
      }
    };

    // Watch for the lock reappearing. The MutationObserver covers every
    // attribute change on <html> and <body> — that's the only way `overflow:
    // hidden` or `lenis-stopped` can land in the first place. The previous
    // 1.5-second setInterval polling loop was a belt-and-braces hack that
    // ran forever for the entire session, masking the true bug AND showing
    // up as a recurring "scroll glitch" because the periodic forced unlock
    // raced with modal-open handlers. Dropped. The observer is sufficient.
    const obs = new MutationObserver(maybeUnlock);
    obs.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });
    obs.observe(html, { attributes: true, attributeFilter: ['style', 'class'] });

    return () => {
      obs.disconnect();
    };
  }, []);

  return <>{children}</>;
}
