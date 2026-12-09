'use client';
import { useEffect, useRef, useState } from 'react';

// Cursor — dot + trailing ring, dark-bg aware, 60fps via direct transform writes.
export default function Cursor() {
  const d = useRef<HTMLDivElement>(null);
  const r = useRef<HTMLDivElement>(null);

  // Nothing here renders until we have confirmed a fine pointer.
  //
  // The effect below already bailed on touch, but the MARKUP shipped
  // regardless: this component sits inside the root layout, so every phone
  // was parsing the <style> block and building two fixed-position elements
  // for a cursor that can never exist on a touchscreen. Starting at `false`
  // on both the server and the first client render keeps hydration
  // byte-identical (the server cannot know the pointer type), then the
  // effect promotes desktop to the real thing one tick later. Desktop ends
  // up in exactly the same state; the dot simply stops being painted at
  // 0,0 in the corner during the pre-hydration window.
  const [finePointer, setFinePointer] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer:coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    setFinePointer(true);
  }, []);

  useEffect(() => {
    const dot = d.current;
    const ring = r.current;
    if (!dot || !ring) return;
    if (window.matchMedia('(pointer:coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;

    // Signal CSS that the custom cursor is live, so `cursor: none` activates.
    // Removed in cleanup — if this component ever unmounts or the effect bails,
    // the native cursor comes back instead of leaving the user with nothing.
    const html = document.documentElement;
    html.classList.add('ep-cursor-ready');

    let mx = innerWidth / 2, my = innerHeight / 2;
    // Stay hidden until the first real mouse move, so the cursor never sits
    // in the middle of the screen before the visitor touches the mouse.
    dot.style.opacity = '0';
    ring.style.opacity = '0';
    // The ring is drawn at its hover size (44px) and scaled DOWN at rest.
    // Scaling down stays sharp; scaling a 28px ring up blurred it on hover.
    const REST = 28 / 44;
    let dx = mx, dy = my, rx = mx, ry = my;
    let last = 0, sc = REST; let dark = false, hover = false, fc = 0, lx = -9, ly = -9, moved = false, snap = true;

    const set = (cls: string, on: boolean, el: HTMLElement) => el.classList.toggle(cls, on);

    const probe = () => {
      if (!moved || (Math.abs(mx - lx) < 8 && Math.abs(my - ly) < 8)) return;
      lx = mx; ly = my; moved = false;
      const el = document.elementFromPoint(mx, my);
      if (!el) { if (dark) { dark = false; set('on-dark', false, dot); set('on-dark', false, ring); } return; }
      let n: Element | null = el, depth = 0, next = false;
      while (n && n !== document.documentElement && depth < 12) {
        if ((n as HTMLElement).dataset?.darkBg === 'true') { next = true; break; }
        n = (n as HTMLElement).parentElement; depth++;
      }
      if (!next) {
        n = el; depth = 0;
        while (n && n !== document.documentElement && depth < 4) {
          const bg = getComputedStyle(n).backgroundColor;
          const m = bg.match(/[\d.]+/g);
          if (m && m.length >= 3) {
            const a = m.length >= 4 ? +m[3] : 1;
            if (a > 0.5) {
              const lum = (0.299 * +m[0] + 0.587 * +m[1] + 0.114 * +m[2]) / 255;
              if (lum < 0.35) { next = true; break; }
              if (lum > 0.5) break;
            }
          }
          n = (n as HTMLElement).parentElement; depth++;
        }
      }
      if (next !== dark) { dark = next; set('on-dark', dark, dot); set('on-dark', dark, ring); }
    };

    const tick = () => {
      // Re-schedule FIRST so a throw inside probe()/style writes can never kill
      // the loop. A dead loop = frozen cursor that only a reload would fix.
      raf = requestAnimationFrame(tick);
      try {
        // The dot sits exactly on the pointer (no easing), so the cursor never
        // feels behind the hand. Only the ring trails, and its easing is
        // frame-rate independent so 120 Hz screens do not make it lag more.
        const now = performance.now();
        const dt = Math.min(64, now - (last || now)); last = now;
        const k = 1 - Math.pow(1 - 0.35, dt / 16.67);
        dx = mx; dy = my;
        rx += (mx - rx) * k; ry += (my - ry) * k;
        dot.style.transform = `translate3d(${dx - 4}px,${dy - 4}px,0)`;
        // Ring grows on hover via scale in the same transform write, so no
        // width/height transition forces layout while the pointer moves.
        sc += ((hover ? 1 : REST) - sc) * (1 - Math.pow(1 - 0.22, dt / 16.67));
        ring.style.transform = `translate3d(${rx - 22}px,${ry - 22}px,0) scale(${sc.toFixed(3)})`;
        if (++fc % 6 === 0) probe();
      } catch {
        /* one bad frame shouldn't stop the cursor — keep ticking */
      }
    };
    let raf = requestAnimationFrame(tick);

    const INTERACTIVE = 'a,button,[data-cursor-hover]';
    const TEXT_INPUT  = 'input,textarea,select,[contenteditable="true"]';

    // True when the element sits on a dark surface (a data-dark-bg ancestor or
    // a dark, mostly opaque background close above it).
    const onDark = (el: Element): boolean => {
      let n: Element | null = el, depth = 0;
      while (n && n !== document.documentElement && depth < 12) {
        if ((n as HTMLElement).dataset?.darkBg === 'true') return true;
        const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
        if (m && m.length >= 3 && (m.length >= 4 ? +m[3] : 1) > 0.5) {
          return (0.299 * +m[0] + 0.587 * +m[1] + 0.114 * +m[2]) / 255 < 0.35;
        }
        n = n.parentElement; depth++;
      }
      return false;
    };
    // Over a text field the native I-beam takes over, except on dark panels
    // (the free-audit form): Windows draws a black I-beam that vanishes on a
    // near-black field, so there the custom cursor stays visible.
    const textField = (el: Element | null | undefined): boolean => {
      const f = el?.closest?.(TEXT_INPUT);
      return !!f && !onDark(f);
    };

    // Restore visibility unless the pointer is genuinely over a text input.
    // Centralized so every "I'm back" path (mousemove, mouseenter, focus,
    // pageshow) reuses the same correct logic and the cursor can't get
    // permanently stuck invisible.
    const reveal = (clientX?: number, clientY?: number) => {
      const x = clientX ?? mx, y = clientY ?? my;
      const el = (x >= 0 && y >= 0) ? document.elementFromPoint(x, y) : null;
      const overText = textField(el);
      // Over an embedded frame (the Cal.com calendar on /book and in the
      // booking modal): the parent page stops receiving mouse events, so the
      // custom cursor would freeze at the frame's edge. Keep it hidden there;
      // the frame shows its own native cursor.
      const overFrame = !!(el && (el as Element).tagName === 'IFRAME');
      if (!overText && !overFrame) {
        dot.style.opacity = '';
        ring.style.opacity = '';
      }
    };

    const move = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY; moved = true;
      dot.style.transform = `translate3d(${mx - 4}px,${my - 4}px,0)`;
      if (snap) { snap = false; dx = mx; dy = my; rx = mx; ry = my; }
      // Defensive: any real movement that isn't over a text input restores
      // the cursor. Cheap (string compares only when opacity is actually 0).
      if (dot.style.opacity === '0') reveal(mx, my);
    };

    // Pointer re-enters the window → make sure the cursor is shown again. This
    // is the key fix for "cursor gone after alt-tabbing back": visibilitychange
    // hides it, but only a mousemove used to bring it back.
    const enter = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      snap = true;
      reveal(mx, my);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as Element;
      // Entering an iframe → hide, for the reason given in reveal().
      if (target?.tagName === 'IFRAME') {
        dot.style.opacity = '0';
        ring.style.opacity = '0';
        snap = true;
        return;
      }
      // Over a text input → hide the custom cursor entirely so the native
      // I-beam shows. Users see exactly where they'll type.
      if (textField(target)) {
        dot.style.opacity = '0';
        ring.style.opacity = '0';
        return;
      }
      // Over a button/link/[data-cursor-hover] → enlarge the ring
      if (target?.closest?.(INTERACTIVE)) {
        if (!hover) { hover = true; set('hovered', true, ring); }
      }
    };
    const out = (e: MouseEvent) => {
      const target = e.target as Element;
      const inText = textField(target);
      const inHover = !!target?.closest?.(INTERACTIVE);
      const rt = (e as unknown as { relatedTarget?: Element | null }).relatedTarget ?? null;
      const stillInText = textField(rt);
      const stillInHover = !!rt?.closest?.(INTERACTIVE);

      // Leaving a text input — restore the custom cursor
      if (inText && !stillInText) {
        dot.style.opacity = '';
        ring.style.opacity = '';
      }
      // Leaving an interactive element — collapse the ring
      if (inHover && !stillInHover) {
        if (hover) { hover = false; set('hovered', false, ring); }
      }
    };
    const hide = () => { dot.style.opacity = '0'; ring.style.opacity = '0'; snap = true; };
    // On tab re-focus / becoming visible, proactively restore — don't wait for
    // a mousemove that may never come if the pointer is already stationary.
    const vis = () => { if (document.hidden) hide(); else reveal(); };
    const wake = () => { snap = true; reveal(); };

    // RAF watchdog: if the loop ever dies (throw, throttle, bfcache restore),
    // this restarts it so the cursor never freezes permanently. Cheap — one
    // check per second.
    let lastFc = -1;
    const watchdog = setInterval(() => {
      if (fc === lastFc) {
        // tick() hasn't advanced since last check → loop is dead, revive it.
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
      }
      lastFc = fc;
    }, 1000);

    addEventListener('mousemove', move, { passive: true });
    addEventListener('mouseover', over, { passive: true });
    addEventListener('mouseout', out, { passive: true });
    addEventListener('mouseenter', enter, { passive: true });
    addEventListener('blur', hide);
    addEventListener('focus', wake);
    addEventListener('pageshow', wake);
    document.addEventListener('visibilitychange', vis);
    document.documentElement.addEventListener('mouseenter', enter, { passive: true });

    return () => {
      removeEventListener('mousemove', move);
      removeEventListener('mouseover', over);
      removeEventListener('mouseout', out);
      removeEventListener('mouseenter', enter);
      removeEventListener('blur', hide);
      removeEventListener('focus', wake);
      removeEventListener('pageshow', wake);
      document.removeEventListener('visibilitychange', vis);
      document.documentElement.removeEventListener('mouseenter', enter);
      clearInterval(watchdog);
      cancelAnimationFrame(raf);
      // Restore the native cursor — the custom one is no longer running.
      html.classList.remove('ep-cursor-ready');
    };
    // Depends on `finePointer` because the dot/ring refs do not exist until
    // that flips true and the elements are actually rendered.
  }, [finePointer]);

  // Touch device (or reduced motion): render nothing at all. No style block,
  // no elements, no listeners, no rAF loop.
  if (!finePointer) return null;

  return (
    <>
      <style>{`
        .ep-cur-d, .ep-cur-r { position: fixed; top: 0; left: 0; pointer-events: none; z-index: 2147483647; border-radius: 50%; will-change: transform; contain: layout style paint; }
        .ep-cur-d { width: 8px; height: 8px; background: #fff; mix-blend-mode: difference; }
        .ep-cur-d.on-dark { background: #fff; }
        .ep-cur-r { width: 44px; height: 44px; border: 2.4px solid #fff; mix-blend-mode: difference; z-index: 2147483646; }
        .ep-cur-r.on-dark { border-color: #fff; }
        .ep-cur-r.hovered { border-color: #fff; }
        @media (max-width: 768px), (pointer: coarse) { .ep-cur-d, .ep-cur-r { display: none !important; } }
      `}</style>
      <div ref={d} className="ep-cur-d" aria-hidden="true" />
      <div ref={r} className="ep-cur-r" aria-hidden="true" />
    </>
  );
}
