'use client';

/**
 * The playable parts of the video offer pages.
 *
 * ShortTile   a 9:16 client edit. Poster only until someone rests the pointer
 *             on it for 200ms (mouse) or taps it; then the muted 12-second
 *             preview loops. preload="none", so nothing downloads before
 *             that, and a cursor sweeping across the row downloads nothing.
 *             One tile plays at a time, a tile pauses when it leaves the
 *             screen, and with reduced motion hover never plays: click does.
 * LongPlayer  a click-to-play facade over real long-form edits. YouTube
 *             samples load YouTube's own player (privacy-enhanced domain) only
 *             after the press; Cloudinary edits load a <video> with controls.
 *             'tube' shows the edits as chips under a YouTube-style frame,
 *             'lesson' as a lesson list beside the player.
 */
import { useEffect, useRef, useState } from 'react';
import type { LongClip, ShortClip } from '@/lib/videoOfferMedia';

const PLAY = <path d="M8 5.5v13l10.5-6.5z" />;

/* One playing Short per page, and every tile pauses when it scrolls away.
   Module-level so all rows (the hero fan and the Work row) share them. */
let activeStop: (() => void) | null = null;
const offscreen = new Map<Element, () => void>();
let io: IntersectionObserver | null = null;
function watch(el: Element, stop: () => void) {
  if (typeof IntersectionObserver === 'undefined') return () => {};
  io ??= new IntersectionObserver((entries) => {
    for (const e of entries) if (!e.isIntersecting) offscreen.get(e.target)?.();
  });
  offscreen.set(el, stop);
  io.observe(el);
  return () => {
    offscreen.delete(el);
    io?.unobserve(el);
  };
}
const HOVER_DELAY = 200;

export function ShortTile({ clip, className = '', sizes }: { clip: ShortClip; className?: string; sizes?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const [playing, setPlaying] = useState(false);

  const stop = () => {
    window.clearTimeout(timer.current);
    const el = v.current;
    if (el && !el.paused) el.pause();
    setPlaying(false);
    if (activeStop === stop) activeStop = null;
  };
  const play = () => {
    const el = v.current;
    if (!el) return;
    if (activeStop && activeStop !== stop) activeStop();
    activeStop = stop;
    if (!el.getAttribute('src')) el.src = clip.preview;
    el.muted = true;
    el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  // Latest stop() for the shared observer, without re-observing on every render.
  const stopRef = useRef(stop);
  useEffect(() => { stopRef.current = stop; });
  useEffect(() => {
    const el = btn.current;
    if (!el) return;
    const un = watch(el, () => stopRef.current());
    return () => {
      un();
      window.clearTimeout(timer.current);
    };
  }, []);

  const canHover = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <button
      ref={btn}
      type="button"
      className={`vo-short ${playing ? 'is-playing' : ''} ${className}`}
      aria-label={`${playing ? 'Pause' : 'Play'} muted: ${clip.title}`}
      aria-pressed={playing}
      onMouseEnter={() => {
        if (!canHover()) return;
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(play, HOVER_DELAY);
      }}
      onMouseLeave={() => { if (canHover()) stop(); }}
      onClick={() => { if (canHover()) return; if (playing) stop(); else play(); }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={clip.poster} alt="" loading="lazy" decoding="async" width={400} height={711} sizes={sizes} />
      <video ref={v} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
      <span className="vo-short-play" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">{PLAY}</svg>
      </span>
      <span className="vo-short-cap">{clip.title}</span>
    </button>
  );
}

export function ShortsRow({ clips }: { clips: ShortClip[] }) {
  return (
    <div className="vo-shorts">
      {clips.map((c) => <ShortTile key={c.id} clip={c} sizes="(max-width: 768px) 45vw, 190px" />)}
    </div>
  );
}

/**
 * The poster button, or the player once pressed. The play control sits at
 * the bottom left with the clip length, so it never covers the words on a
 * published thumbnail. `priority` is for the one poster that is the page's
 * LCP image (the YouTube hero): eager, fetchPriority high, and a 640w copy
 * for phones.
 */
function Stage({
  clip,
  playing,
  onPlay,
  label,
  priority = false,
  srcSet,
  sizes,
}: {
  clip: LongClip;
  playing: boolean;
  onPlay: () => void;
  label: string;
  priority?: boolean;
  srcSet?: string;
  sizes?: string;
}) {
  if (playing && clip.youtube) {
    return (
      <iframe
        className="vo-stage-media"
        src={`https://www.youtube-nocookie.com/embed/${clip.youtube}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
        title={clip.title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        loading="lazy"
      />
    );
  }
  if (playing && clip.src) {
    return <video className="vo-stage-media" src={clip.src} poster={clip.poster} controls autoPlay playsInline preload="none" />;
  }
  return (
    <button type="button" className="vo-stage-btn" onClick={onPlay} aria-label={`${label}: ${clip.title}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={clip.poster}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt=""
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        width={1280}
        height={720}
      />
      <span className="vo-stage-scrim" aria-hidden="true" />
      <span className="vo-stage-play" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">{PLAY}</svg>
      </span>
      {clip.length ? <span className="vo-stage-len" aria-hidden="true">{clip.length}</span> : null}
    </button>
  );
}

export function LongPlayer({ clips, variant }: { clips: LongClip[]; variant: 'tube' | 'lesson' }) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const clip = clips[idx];
  const pick = (i: number) => { setIdx(i); setPlaying(true); };

  if (variant === 'lesson') {
    return (
      <div className="vo-lesson">
        <div className="vo-lesson-main">
          <div className="vo-lesson-bar" aria-hidden="true">
            <span className="vo-dots"><i /><i /><i /></span>
            <span>Module 1</span>
            <span className="vo-lesson-of">Lesson {idx + 1} of {clips.length}</span>
          </div>
          <div className="vo-stage">
            <Stage clip={clip} playing={playing} onPlay={() => setPlaying(true)} label="Play the edit" />
          </div>
          <div className="vo-lesson-meta">
            <p className="vo-lesson-title">{clip.title}</p>
            <p className="vo-lesson-kind">{clip.kind}{clip.length ? `, ${clip.length}` : ''}</p>
          </div>
        </div>
        <ol className="vo-lesson-list" aria-label="Long-form edits">
          {clips.map((c, i) => (
            <li key={c.id}>
              <button type="button" className={i === idx ? 'is-on' : undefined} aria-current={i === idx ? 'true' : undefined} onClick={() => pick(i)}>
                <span className="vo-lesson-n" aria-hidden="true">{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.poster} alt="" loading="lazy" decoding="async" width={160} height={90} />
                <span className="vo-lesson-txt"><strong>{c.title}</strong><span>{c.kind}</span></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div className="vo-tube">
      <div className="vo-stage vo-stage-tube">
        <Stage clip={clip} playing={playing} onPlay={() => setPlaying(true)} label="Play the long-form edit" />
      </div>
      <div className="vo-tube-meta">
        <div>
          <p className="vo-lesson-title">{clip.title}</p>
          <p className="vo-lesson-kind">{clip.kind}{clip.length ? `, ${clip.length}` : ''}</p>
        </div>
        <div className="vo-tube-chips" role="group" aria-label="Choose a long-form edit">
          {clips.map((c, i) => (
            <button key={c.id} type="button" className={i === idx ? 'is-on' : undefined} aria-pressed={i === idx} onClick={() => pick(i)}>
              {c.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The player frame inside the YouTube hero board: one real long-form edit, click to play. */
export function HeroTube({ clip }: { clip: LongClip }) {
  const [playing, setPlaying] = useState(false);
  // The 1280 poster has a 640 copy beside it (public/media/*-640.webp).
  const small = clip.poster.replace(/-1280\.webp$/, '-640.webp');
  return (
    <div className="vo-yt-screen">
      <Stage
        clip={clip}
        playing={playing}
        onPlay={() => setPlaying(true)}
        label="Play a long-form edit"
        priority
        srcSet={small !== clip.poster ? `${small} 640w, ${clip.poster} 1280w` : undefined}
        sizes="(max-width: 768px) 92vw, 560px"
      />
      {!playing && <span className="vo-real-tag" aria-hidden="true">Real client edit</span>}
      {!playing && (
        <div className="vo-yt-controls" aria-hidden="true">
          <span className="vo-yt-play">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">{PLAY}</svg>
          </span>
          <span className="vo-yt-track"><i style={{ width: '38%' }} /><b style={{ left: '22%' }} /><b style={{ left: '51%' }} /><b style={{ left: '74%' }} /></span>
          <span className="vo-yt-time">3:09 / {clip.length ?? ''}</span>
        </div>
      )}
    </div>
  );
}
