'use client';

/**
 * The playable parts of the video offer pages.
 *
 * ShortTile   a 9:16 client edit. Poster only until someone hovers (mouse) or
 *             taps it; then the muted 12-second preview loops. preload="none",
 *             so nothing downloads before that.
 * LongPlayer  a click-to-play facade over real long-form edits. YouTube
 *             samples load YouTube's own player (privacy-enhanced domain) only
 *             after the press; Cloudinary edits load a <video> with controls.
 *             'tube' shows the edits as chips under a YouTube-style frame,
 *             'lesson' as a lesson list beside the player.
 */
import { useRef, useState } from 'react';
import type { LongClip, ShortClip } from '@/lib/videoOfferMedia';

const PLAY = <path d="M8 5.5v13l10.5-6.5z" />;

export function ShortTile({ clip, className = '', sizes }: { clip: ShortClip; className?: string; sizes?: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const el = v.current;
    if (!el) return;
    if (!el.getAttribute('src')) el.src = clip.preview;
    el.muted = true;
    el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  const stop = () => {
    const el = v.current;
    if (el && !el.paused) el.pause();
    setPlaying(false);
  };
  const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  return (
    <button
      type="button"
      className={`vo-short ${playing ? 'is-playing' : ''} ${className}`}
      aria-label={`${playing ? 'Pause' : 'Play'} muted: ${clip.title}`}
      aria-pressed={playing}
      onMouseEnter={() => { if (canHover()) play(); }}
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

function Stage({ clip, playing, onPlay, label }: { clip: LongClip; playing: boolean; onPlay: () => void; label: string }) {
  if (playing && clip.youtube) {
    return (
      <iframe
        className="vo-stage-media"
        src={`https://www.youtube-nocookie.com/embed/${clip.youtube}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
        title={clip.title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }
  if (playing && clip.src) {
    return <video className="vo-stage-media" src={clip.src} poster={clip.poster} controls autoPlay playsInline preload="none" />;
  }
  return (
    <button type="button" className="vo-stage-btn" onClick={onPlay} aria-label={`${label}: ${clip.title}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={clip.poster} alt="" loading="lazy" decoding="async" width={1280} height={720} />
      <span className="vo-stage-play" aria-hidden="true">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">{PLAY}</svg>
      </span>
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
  return (
    <div className="vo-yt-screen">
      <Stage clip={clip} playing={playing} onPlay={() => setPlaying(true)} label="Play a long-form edit" />
      {!playing && <span className="vo-real-tag" aria-hidden="true">Real client edit</span>}
      {!playing && (
        <div className="vo-yt-controls" aria-hidden="true">
          <span className="vo-yt-track"><i style={{ width: '38%' }} /><b style={{ left: '22%' }} /><b style={{ left: '51%' }} /><b style={{ left: '74%' }} /></span>
          <span className="vo-yt-time">3:09 / {clip.length ?? ''}</span>
        </div>
      )}
    </div>
  );
}
