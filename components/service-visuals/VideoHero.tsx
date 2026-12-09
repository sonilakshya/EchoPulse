'use client';

/**
 * Hero visual for the video services: real edits playing, not a diagram.
 *
 * Three phone frames fanned out. The centre one plays large; the two beside
 * it play smaller and dimmed. Every SLIDE ms the reel moves one clip along,
 * and pressing a side phone brings it to the centre. Every clip element stays
 * mounted and only its slot class changes, so the move is a CSS transform
 * transition, never a reload.
 *
 * Cost control: a clip's src is attached only when it reaches a visible slot
 * (or is next up), videos play only while the figure is on screen, and the
 * previews are the same 480px, low-bitrate, 12-second loops /work uses.
 * Reduced motion: no rotation and no autoplay; posters show and the sound
 * button still plays the centre clip on press.
 */
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';

export type HeroClip = { id: string; brand: string; label: string; poster: string; preview: string };

const SLIDE = 6000;

export default function VideoHero({
  clips,
  title,
  steps,
  outputs,
  accent,
}: {
  clips: HeroClip[];
  title: string;
  steps: { label: string; detail: string }[];
  outputs: string[];
  accent: string;
}) {
  const n = clips.length;
  const [idx, setIdx] = useState(0);
  const [sound, setSound] = useState(false);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const fig = useRef<HTMLElement>(null);
  const inView = useRef(false);
  const reduced = useRef(false);

  const slot = useCallback(
    (i: number) => {
      const d = (i - idx + n) % n;
      if (d === 0) return 'c';
      if (d === 1) return 'r';
      if (d === n - 1) return 'l';
      if (d === 2) return 'next';
      return 'off';
    },
    [idx, n],
  );

  // Attach sources, play what is visible, pause the rest, route the sound.
  const sync = useCallback(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      const s = slot(i);
      const visible = s === 'c' || s === 'l' || s === 'r';
      if ((visible || s === 'next') && !v.getAttribute('src')) {
        v.preload = 'auto';
        v.src = clips[i].preview;
      }
      v.muted = !(sound && s === 'c');
      const shouldPlay = visible && inView.current && (!reduced.current || (sound && s === 'c'));
      if (shouldPlay) {
        if (s === 'c' && v.paused) v.currentTime = 0;
        v.play().catch(() => { /* autoplay refused: the poster stays */ });
      } else if (!v.paused) v.pause();
    });
  }, [clips, slot, sound]);

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = fig.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      inView.current = true;
      setOnScreen(true);
      sync();
      return;
    }
    const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; setOnScreen(e.isIntersecting); sync(); }, { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, [sync]);

  useEffect(() => { sync(); }, [sync]);

  // Advance the reel. Holds while hovered, while sound is on (let them listen)
  // and under reduced motion.
  useEffect(() => {
    if (reduced.current || paused || sound || !onScreen || n < 2) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % n), SLIDE);
    return () => clearTimeout(t);
  }, [idx, paused, sound, onScreen, n]);

  const cur = clips[idx];

  return (
    <figure
      ref={fig}
      className="vh"
      aria-labelledby="vh-cap"
      style={{ ['--vh-acc' as string]: accent } as CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); setIdx((i) => (i + 1) % n); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); setIdx((i) => (i - 1 + n) % n); }
      }}
    >
      <div className="vh-frame">
        <div className="vh-card">
          <figcaption className="vh-bar">
            <span id="vh-cap" className="vh-title">{title}</span>
            <span className="vh-status" aria-live="polite">
              <span className="vh-dot" aria-hidden="true" />
              <span className="vh-now" key={cur.id}>{cur.brand}</span>
            </span>
          </figcaption>

          <div className="vh-stage">
            {clips.map((c, i) => {
              const s = slot(i);
              const center = s === 'c';
              return (
                <div key={c.id} className={`vh-phone vh-${s}`} aria-hidden={s === 'off' || s === 'next' ? true : undefined}>
                  <video
                    ref={(el) => { vids.current[i] = el; }}
                    poster={c.poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={`${c.brand}: ${c.label}, edited by EchoPulse`}
                  />
                  {center ? (
                    <>
                      <span className="vh-prog" aria-hidden="true">
                        <span key={`${c.id}-${idx}-${paused || sound}`} className={`vh-prog-fill${paused || sound ? ' hold' : ''}`} />
                      </span>
                      <span className="vh-tag">
                        <b>{c.brand}</b>
                        <span>{c.label}</span>
                      </span>
                      <button
                        type="button"
                        className="vh-sound"
                        aria-pressed={sound}
                        aria-label={sound ? 'Mute this edit' : 'Play this edit with sound'}
                        onClick={() => setSound((v) => !v)}
                      >
                        {sound ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg>
                        ) : (
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                        )}
                      </button>
                    </>
                  ) : s === 'l' || s === 'r' ? (
                    <button type="button" className="vh-pick" aria-label={`Show ${c.brand}: ${c.label}`} onClick={() => setIdx(i)} />
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="vh-foot">
            <ol className="vh-steps">
              {steps.slice(0, 3).map((s, i) => (
                <li key={s.label} className={i === idx % Math.min(3, steps.length) ? 'on' : undefined}>
                  <button type="button" className="vh-step" onClick={() => setIdx(i % n)} data-cursor-hover>
                    <span className="vh-num" aria-hidden="true">{i + 1}</span>
                    <span className="vh-step-text">
                      <b>{s.label}</b>
                      <span>{s.detail}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <ul className="vh-chips" aria-label="Where it goes">
              {outputs.slice(0, 5).map((o) => <li key={o}>{o}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <style>{CSS}</style>
    </figure>
  );
}

const CSS = `
@property --vh-a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
.vh { position: relative; margin: 0; width: 100%; max-width: 480px; font-family: Inter, sans-serif; color: #F2EEE7; isolation: isolate; }
.vh::before { content: ''; position: absolute; inset: -10% -10% -6%; z-index: -1; pointer-events: none; background: radial-gradient(ellipse 55% 50% at 50% 40%, color-mix(in srgb, var(--vh-acc) 22%, transparent), transparent 70%); }
.vh-frame { border-radius: 21px; padding: 1px; background: rgba(242,238,231,0.1); }
.vh-card { border-radius: 20px; overflow: hidden; background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.015)), #121211; box-shadow: 0 24px 64px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06); }
.vh-bar { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 14px 20px; border-bottom: 1px solid rgba(242,238,231,0.08); }
.vh-title { font-size: 13px; font-weight: 700; color: rgba(242,238,231,0.86); line-height: 1.35; }
.vh-status { flex-shrink: 0; display: inline-flex; align-items: center; gap: 8px; height: 26px; padding: 0 11px 0 9px; border-radius: 999px; border: 1px solid rgba(242,238,231,0.12); font-size: 11.5px; font-weight: 700; color: rgba(242,238,231,0.85); max-width: 46%; }
.vh-now { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; animation: vh-in .45s ease both; }
.vh-dot { width: 7px; height: 7px; border-radius: 50%; background: #ff3b30; box-shadow: 0 0 0 3px rgba(255,59,48,.25); flex-shrink: 0; }
.vh-stage { position: relative; height: 372px; background-image: radial-gradient(rgba(242,238,231,0.05) 1px, transparent 1px); background-size: 16px 16px; overflow: hidden; }
.vh-phone { position: absolute; left: 50%; top: 50%; width: 186px; aspect-ratio: 9 / 16; margin: 0; border-radius: 22px; overflow: hidden; background: #000; border: 1px solid rgba(242,238,231,0.14); box-shadow: 0 18px 40px rgba(0,0,0,.55); transition: transform .7s cubic-bezier(.16,1,.3,1), opacity .7s ease, filter .7s ease; will-change: transform; }
.vh-phone video { display: block; width: 100%; height: 100%; object-fit: cover; }
.vh-c { transform: translate(-50%, -50%) scale(1); z-index: 3; opacity: 1; }
.vh-l { transform: translate(-128%, -48%) scale(.74) rotate(-7deg); z-index: 2; opacity: .55; filter: saturate(.7); }
.vh-r { transform: translate(28%, -48%) scale(.74) rotate(7deg); z-index: 2; opacity: .55; filter: saturate(.7); }
.vh-next, .vh-off { transform: translate(-50%, -46%) scale(.6); z-index: 1; opacity: 0; pointer-events: none; }
.vh-pick { position: absolute; inset: 0; border: 0; background: transparent; cursor: pointer; }
.vh-pick:focus-visible, .vh-step:focus-visible, .vh-sound:focus-visible { outline: 2px solid var(--vh-acc); outline-offset: 2px; }
.vh-step { all: unset; box-sizing: border-box; display: grid; gap: 6px; width: 100%; height: 100%; cursor: pointer; }
@media (hover: hover) and (pointer: fine) {
  .vh-pick, .vh-step, .vh-sound { cursor: none; }
  :root:not(.lenis-scrolling) .vh-l:hover { opacity: .95; filter: none; transform: translate(-122%, -50%) scale(.78) rotate(-4deg); }
  :root:not(.lenis-scrolling) .vh-r:hover { opacity: .95; filter: none; transform: translate(22%, -50%) scale(.78) rotate(4deg); }
  :root:not(.lenis-scrolling) .vh-c:hover { transform: translate(-50%, -51.5%) scale(1.03); box-shadow: 0 26px 60px rgba(0,0,0,.6), 0 0 0 2px color-mix(in srgb, var(--vh-acc) 60%, transparent); }
  :root:not(.lenis-scrolling) .vh-steps li:not(.on):hover { border-color: color-mix(in srgb, var(--vh-acc) 40%, transparent); transform: translateY(-2px); }
  :root:not(.lenis-scrolling) .vh-chips li:hover { border-color: var(--vh-acc); color: #F2EEE7; transform: translateY(-1px); }
  :root:not(.lenis-scrolling) .vh-sound:hover { transform: scale(1.08); }
}
.vh-chips li, .vh-sound { transition: border-color .25s ease, color .25s ease, transform .3s cubic-bezier(.16,1,.3,1), background-color .25s ease; }
.vh-tag { position: absolute; left: 0; right: 0; bottom: 0; display: grid; gap: 1px; padding: 28px 12px 12px; background: linear-gradient(180deg, transparent, rgba(0,0,0,.75)); font-size: 11px; color: rgba(242,238,231,.8); }
.vh-tag b { font-size: 12.5px; color: #fff; }
.vh-prog { position: absolute; left: 10px; right: 10px; top: 10px; height: 3px; border-radius: 3px; background: rgba(255,255,255,.25); overflow: hidden; z-index: 2; }
.vh-prog-fill { display: block; height: 100%; background: #fff; transform-origin: left; animation: vh-prog ${SLIDE}ms linear both; }
.vh-prog-fill.hold { animation: none; transform: scaleX(1); }
.vh-sound { position: absolute; right: 10px; top: 22px; z-index: 2; width: 34px; height: 34px; border-radius: 50%; border: 0; display: grid; place-items: center; color: #fff; background: rgba(0,0,0,.5); cursor: pointer; }
.vh-sound svg { width: 18px; height: 18px; }
.vh-sound[aria-pressed="true"] { background: var(--vh-acc); }
.vh-foot { padding: 14px 20px 18px; border-top: 1px solid rgba(242,238,231,0.08); display: grid; gap: 12px; }
.vh-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.vh-steps li { display: grid; padding: 10px; border-radius: 12px; border: 1px solid rgba(242,238,231,0.08); transition: border-color .4s ease, background-color .4s ease, transform .3s cubic-bezier(.16,1,.3,1); }
.vh-steps li.on { border-color: color-mix(in srgb, var(--vh-acc) 45%, transparent); background: color-mix(in srgb, var(--vh-acc) 9%, transparent); }
.vh-num { width: 20px; height: 20px; border-radius: 50%; display: grid; place-items: center; font-size: 11px; font-weight: 800; background: rgba(242,238,231,0.08); }
.vh-steps li.on .vh-num { background: var(--vh-acc); color: #0C0C0B; }
.vh-step-text { display: grid; gap: 2px; }
.vh-step-text b { font-size: 12.5px; line-height: 1.3; }
.vh-step-text span { font-size: 11px; line-height: 1.4; color: rgba(242,238,231,0.6); }
.vh-chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.vh-chips li { min-height: 24px; display: inline-flex; align-items: center; padding: 0 9px; border-radius: 8px; border: 1px solid rgba(242,238,231,0.14); font-size: 11.5px; font-weight: 600; color: rgba(242,238,231,0.85); }
@keyframes vh-prog { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes vh-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: no-preference) {
  .vh-frame { background: conic-gradient(from var(--vh-a), rgba(242,238,231,0.08) 0deg, rgba(242,238,231,0.08) 250deg, var(--vh-acc) 320deg, #F2EEE7 340deg, rgba(242,238,231,0.08) 360deg); animation: vh-spin 6s linear infinite; }
  @keyframes vh-spin { to { --vh-a: 360deg; } }
}
@media (prefers-reduced-motion: reduce) { .vh-phone, .vh-steps li, .vh-chips li { transition: none; } .vh-prog { display: none; } }
@media (max-width: 768px) {
  .vh { max-width: none; }
  .vh-bar { padding: 12px 16px; }
  .vh-stage { height: 340px; }
  .vh-phone { width: 168px; }
  .vh-foot { padding: 12px 16px 16px; }
  .vh-steps { grid-template-columns: 1fr; }
  .vh-steps li { padding: 8px 10px; }
  .vh-step { grid-template-columns: 20px 1fr; align-items: start; gap: 10px; }
}
`;
