'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import LazyLoopVideo from '@/components/LazyLoopVideo';
import { trackWorkVideoOpen } from '@/lib/analytics';

export type SampleClip = {
  id: string;
  brand: string;
  label: string;
  /** Still frame, served locally where lib/media-map.json has it. */
  poster: string;
  /** Short muted loop for the card. */
  preview: string;
  /** The full file, with sound, for the player. */
  full: string;
};

/**
 * Playable work samples for the video editing page.
 *
 * The page used to reuse the niche pages' marquee (components/icp/ICPWork),
 * where every card was a <div onClick>: no keyboard access, no button role,
 * no way to tell a screen reader that a card plays anything, and a rail that
 * moved under the cursor. Each card here is a real <button>. The muted
 * preview loads only near the viewport (LazyLoopVideo); pressing a card opens
 * a native <dialog> with the full file, playing with sound and the browser's
 * own controls, so the visitor can scrub, unmute, change volume or go full
 * screen. The press is the user gesture, so autoplay with sound is allowed;
 * if a browser still refuses, the controls are there and the poster shows.
 */
export default function WorkSamples({ clips, accent }: { clips: SampleClip[]; accent: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const railRef = useRef<HTMLUListElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState<SampleClip | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const close = useCallback(() => {
    const d = dialogRef.current;
    if (d?.open) d.close();
  }, []);

  // Open the dialog once the clip is in state, then start playback with sound.
  useEffect(() => {
    const d = dialogRef.current;
    if (!open || !d) return;
    if (!d.open) d.showModal();
    const v = videoRef.current;
    if (v) {
      v.muted = false;
      v.play().catch(() => { /* refused: the native controls stay available */ });
    }
  }, [open]);

  // Native close (Esc, the button, a backdrop click) clears state and pauses.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      videoRef.current?.pause();
      setOpen(null);
      openerRef.current?.focus();
    };
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, []);

  const updateEdges = useCallback(() => {
    const r = railRef.current;
    if (!r) return;
    setEdges({ start: r.scrollLeft < 8, end: r.scrollLeft + r.clientWidth > r.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  // Slow drift. The list is rendered twice, so when the rail has moved one
  // full set it jumps back by exactly that width and the loop never ends.
  // Holds while hovered, focused, touched, while a clip is open, off screen,
  // and for a few seconds after the arrows are used. Off under reduced motion.
  const hold = useRef(0);
  const hovering = useRef(false);
  const playing = useRef(false);
  useEffect(() => { playing.current = !!open; }, [open]);
  useEffect(() => {
    const r = railRef.current;
    if (!r || clips.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, last = 0, pos = r.scrollLeft, visible = false, mine = false;
    const setWidth = () => {
      const items = r.children;
      const a = items[0] as HTMLElement | undefined;
      const b = items[clips.length] as HTMLElement | undefined;
      return a && b ? b.offsetLeft - a.offsetLeft : 0;
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '100px' });
    io.observe(r);
    const onScroll = () => { if (!mine) { pos = r.scrollLeft; hold.current = performance.now() + 2500; } mine = false; };
    r.addEventListener('scroll', onScroll, { passive: true });
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(64, now - last) : 16; last = now;
      if (!visible || hovering.current || playing.current || now < hold.current || r.matches(':focus-within')) return;
      const w = setWidth();
      if (!w) return;
      pos += 0.028 * dt; // about 28px a second
      if (pos >= w) pos -= w;
      mine = true;
      r.scrollLeft = pos;
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); r.removeEventListener('scroll', onScroll); };
  }, [clips.length]);

  const page = (dir: 1 | -1) => {
    const r = railRef.current;
    if (!r) return;
    hold.current = performance.now() + 4000;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    r.scrollBy({ left: dir * Math.max(r.clientWidth * 0.8, 240), behavior: reduce ? 'auto' : 'smooth' });
  };

  if (!clips.length) return null;

  return (
    <div className="ws" style={{ ['--ws-acc' as string]: accent }}>
      <div className="ws-controls fn-container">
        <p className="ws-hint">Press any clip to watch it with sound.</p>
        <div className="ws-arrows">
          <button type="button" className="ws-arrow" onClick={() => page(-1)} aria-label="Previous clips">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" className="ws-arrow" onClick={() => page(1)} aria-label="More clips">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
      <ul
        ref={railRef}
        className="ws-rail"
        onScroll={updateEdges}
        aria-label="Video editing work samples"
        onMouseEnter={() => { hovering.current = true; }}
        onMouseLeave={() => { hovering.current = false; }}
        onTouchStart={() => { hold.current = performance.now() + 5000; }}
      >
        {[...clips, ...clips].map((c, i) => (
          <li key={`${c.id}-${i}`} className="ws-item" aria-hidden={i >= clips.length ? true : undefined}>
            <button
              type="button"
              tabIndex={i >= clips.length ? -1 : undefined}
              className="ws-card"
              data-cursor-hover
              aria-haspopup="dialog"
              aria-label={`Play ${c.brand}, ${c.label}, with sound`}
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                trackWorkVideoOpen(c.label, c.brand);
                setOpen(c);
              }}
            >
              <LazyLoopVideo src={c.preview} poster={c.poster} width={360} height={640} className="ws-preview" />
              <span className="ws-shade" aria-hidden="true" />
              <span className="ws-brand">{c.brand}</span>
              <span className="ws-play" aria-hidden="true">
                <span className="ws-play-dot">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
                </span>
                <span className="ws-play-text">{c.label}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="ws-dialog"
        aria-label={open ? `${open.brand}, ${open.label}` : 'Work sample'}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        {open ? (
          <div className="ws-player">
            <video
              ref={videoRef}
              key={open.id}
              src={open.full}
              poster={open.poster}
              controls
              autoPlay
              playsInline
              preload="auto"
              className="ws-video"
            />
            <div className="ws-player-bar">
              <span>
                <strong>{open.brand}</strong> {open.label}
              </span>
              <button type="button" className="ws-close" onClick={close} autoFocus>
                Close
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
          </div>
        ) : null}
      </dialog>

      <style>{`
        .ws { position: relative; }
        .ws-controls { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 16px; }
        .ws-hint { margin: 0; font-size: 14px; color: rgba(242,238,231,0.6); }
        .ws-arrows { display: flex; gap: 8px; }
        .ws-arrow { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; border: 1px solid rgba(242,238,231,0.2); background: rgba(255,255,255,0.04); color: #F2EEE7; cursor: pointer; transition: background .2s, border-color .2s, opacity .2s; }
        .ws-arrow:hover:not(:disabled) { background: rgba(255,255,255,0.1); border-color: rgba(242,238,231,0.4); }
        .ws-arrow:disabled { opacity: 0.3; cursor: default; }
        .ws-arrow:focus-visible, .ws-card:focus-visible, .ws-close:focus-visible { outline: 3px solid var(--ws-acc); outline-offset: 3px; }
        .ws-rail { list-style: none; margin: 0; display: flex; gap: 14px; overflow-x: auto; overscroll-behavior-x: contain; scroll-padding-inline: max(56px, calc((100vw - 1088px) / 2)); padding: 4px max(56px, calc((100vw - 1088px) / 2)) 12px; scrollbar-width: none; }
        .ws-rail::-webkit-scrollbar { display: none; }
        .ws-item { flex: 0 0 auto; scroll-snap-align: start; }
        .ws-card { position: relative; display: block; width: 203px; height: 360px; padding: 0; border: 0; border-radius: 16px; overflow: hidden; background: #1a1a19; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.28); color: #fff; text-align: left; font-family: Inter, sans-serif; }
        .ws-preview { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; background: #0C0C0B; }
        .ws-shade { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 48%); pointer-events: none; }
        .ws-brand { position: absolute; top: 10px; left: 10px; padding: 4px 10px; border-radius: 6px; background: rgba(255,255,255,0.92); color: #0C0C0B; font-size: 12px; font-weight: 700; }
        .ws-play { position: absolute; left: 12px; right: 12px; bottom: 12px; display: flex; align-items: center; gap: 10px; }
        .ws-play-dot { flex-shrink: 0; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: var(--ws-acc); color: #fff; box-shadow: 0 6px 18px rgba(0,0,0,0.35); }
        .ws-play-dot svg { margin-left: 2px; }
        .ws-play-text { font-size: 14px; font-weight: 700; line-height: 1.25; text-shadow: 0 1px 8px rgba(0,0,0,0.5); }
        @media (hover: hover) and (pointer: fine) {
          .ws-card { cursor: none; }
        }
        @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          .ws-card { transition: transform .3s cubic-bezier(.16,1,.3,1); }
          .ws-card:hover { transform: translateY(-4px); }
          .ws-play-dot { transition: transform .3s cubic-bezier(.16,1,.3,1); }
          .ws-card:hover .ws-play-dot { transform: scale(1.08); }
        }
        .ws-dialog { padding: 0; border: 0; background: transparent; max-width: none; max-height: none; width: 100%; height: 100%; margin: 0; inset: 0; display: none; place-items: center; }
        .ws-dialog[open] { display: grid; }
        .ws-dialog::backdrop { background: rgba(8,8,7,0.92); backdrop-filter: blur(6px); }
        .ws-player { display: flex; flex-direction: column; gap: 12px; width: min(420px, 92vw); }
        .ws-video { display: block; width: 100%; max-height: calc(100dvh - 120px); aspect-ratio: 9 / 16; object-fit: contain; background: #000; border-radius: 14px; box-shadow: 0 24px 80px rgba(0,0,0,0.6); }
        .ws-player-bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; color: rgba(242,238,231,0.8); font: 500 14px Inter, sans-serif; }
        .ws-player-bar strong { color: #F2EEE7; margin-right: 6px; }
        .ws-close { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid rgba(242,238,231,0.25); background: rgba(255,255,255,0.06); color: #F2EEE7; font: 700 14px Inter, sans-serif; cursor: pointer; }
        .ws-close:hover { background: rgba(255,255,255,0.14); }
        @media (max-width: 1024px) {
          .ws-rail { padding-left: 40px; padding-right: 40px; scroll-padding-inline: 40px; }
        }
        @media (max-width: 768px) {
          .ws-rail { padding-left: 24px; padding-right: 24px; scroll-padding-inline: 24px; }
          .ws-arrows { display: none; }
          .ws-card { width: 180px; height: 320px; }
        }
      `}</style>
    </div>
  );
}
