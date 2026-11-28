'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Shared "reveal once" trigger for every scroll-in animation on the site.
 *
 * WHY THIS EXISTS
 * The reveals used to be plain IntersectionObservers (framer-motion's
 * `whileInView` is one too). An observer only reports a CHANGE of
 * intersection, so an element that goes from "below the viewport" to "above
 * the viewport" between two frames is never reported at all: a fast fling, a
 * jump to /pricing#plan-growth, the browser restoring a scroll position, or an
 * in-page anchor link all skip straight past it. Those blocks stayed at
 * opacity 0 for good, and anything still above the fold on load or hash
 * navigation was left blank until someone scrolled slowly back through it.
 *
 * THE RULE
 * An element is revealed once its top edge has reached the viewport, minus a
 * small inset so the animation starts just before the eye gets there. That
 * covers elements inside the viewport AND every element above it, so nothing
 * the visitor has scrolled past can stay hidden.
 *
 * It is checked:
 *   - by an IntersectionObserver, for ordinary scrolling and layout shifts;
 *   - on every scroll frame (rAF-throttled, only while something is pending),
 *     which catches the jumps the observer cannot see;
 *   - on registration, `load`, `hashchange`, `pageshow` and `resize`.
 *
 * One observer and one set of listeners serve the whole page; listeners are
 * removed as soon as nothing is left to reveal.
 *
 * No-JS and reduced motion are handled in CSS on `[data-reveal]` (see
 * app/layout.tsx and app/globals.css), so the server HTML is never the only
 * thing standing between a visitor and the content.
 */

type Item = {
  el: Element;
  /** Pixels above the viewport's bottom edge the top must reach. */
  inset: number;
  done: () => void;
};

const items = new Map<Element, Item>();
const observers = new Map<string, IntersectionObserver>();
let listening = false;
let frame = 0;

function insetFor(inset: number | `${number}%`): number {
  if (typeof inset === 'number') return inset;
  return (parseFloat(inset) / 100) * window.innerHeight;
}

function reveal(item: Item) {
  if (!items.has(item.el)) return;
  items.delete(item.el);
  observers.forEach((o) => o.unobserve(item.el));
  item.done();
  if (items.size === 0) stopListening();
}

/** Reveal every pending element whose top has reached the viewport. */
function sweep() {
  frame = 0;
  if (items.size === 0) return;
  const vh = window.innerHeight || document.documentElement.clientHeight;
  // Read every rect first, then reveal, so React updates never interleave
  // with layout reads.
  const due: Item[] = [];
  items.forEach((item) => {
    const r = item.el.getBoundingClientRect();
    if (r.top < vh - Math.min(item.inset, vh * 0.25)) due.push(item);
  });
  due.forEach(reveal);
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(sweep);
}

function startListening() {
  if (listening) return;
  listening = true;
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('hashchange', schedule);
  window.addEventListener('load', schedule);
  window.addEventListener('pageshow', schedule);
}

function stopListening() {
  if (!listening) return;
  listening = false;
  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', schedule);
  window.removeEventListener('hashchange', schedule);
  window.removeEventListener('load', schedule);
  window.removeEventListener('pageshow', schedule);
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
}

function observerFor(threshold: number): IntersectionObserver {
  const key = String(threshold);
  let io = observers.get(key);
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const item = items.get(e.target);
          if (!item) continue;
          // Intersecting, or already above the viewport: both count as seen.
          const above = e.rootBounds ? e.boundingClientRect.top < e.rootBounds.top : e.boundingClientRect.top < 0;
          if (e.isIntersecting || above) reveal(item);
        }
        // The observer fired, so layout moved: check the rest too.
        schedule();
      },
      { threshold },
    );
    observers.set(key, io);
  }
  return io;
}

/**
 * Register `el`; `done` runs exactly once, when it should be revealed.
 * Returns an unregister function.
 */
export function revealOnce(
  el: Element,
  done: () => void,
  opts: { inset?: number | `${number}%`; threshold?: number } = {},
): () => void {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    done();
    return () => {};
  }
  const item: Item = { el, inset: insetFor(opts.inset ?? 80), done };
  items.set(el, item);
  observerFor(opts.threshold ?? 0).observe(el);
  startListening();
  schedule();
  return () => {
    if (items.get(el) !== item) return;
    items.delete(el);
    observers.forEach((o) => o.unobserve(el));
    if (items.size === 0) stopListening();
  };
}

/**
 * React hook over `revealOnce`. Returns a ref for the element and whether it
 * has been revealed. Never goes back to false.
 */
export function useRevealOnce<T extends Element>(
  opts: { inset?: number | `${number}%`; threshold?: number } = {},
) {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);
  const { inset, threshold } = opts;
  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    return revealOnce(el, () => setShown(true), { inset, threshold });
  }, [shown, inset, threshold]);
  return [ref, shown] as const;
}
