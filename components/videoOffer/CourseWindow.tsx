'use client';

/**
 * The interactive parts of the course hero (CourseFlow in HeroVisuals).
 *
 * CourseWindow  an example course built from real videos on one client
 *               channel. Hovering (mouse) or tapping a lesson row previews it:
 *               the big player crossfades to that lesson's thumbnail and the
 *               title line fades in. Two stacked image layers: the new image
 *               loads into the hidden one and is decoded before it fades in,
 *               so a cold cache never flashes. Every lesson image is preloaded
 *               the first time the pointer enters the list. Pressing play
 *               loads the real video in YouTube's privacy-enhanced player,
 *               only after the press. The platform chips sit in the footer.
 *               On phones only the first lessons and the workbook show, the
 *               rest behind "Show every lesson".
 * PipeSteps     the four step chips between the raw recordings and the
 *               course; the dashed line draws in, then they light up one after
 *               another, the first time they scroll into view.
 */
import { useEffect, useRef, useState } from 'react';
import type { Lesson } from '@/lib/videoOfferMedia';
import { Icon } from './Icons';

const TICK = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
);
const PLATFORMS = ['Kajabi', 'Skool', 'Thinkific', 'Teachable'];
/** Lessons shown on phones before "Show every lesson" (welcome plus two). */
const PHONE_SHOWN = 3;

export function CourseWindow({ lessons, price }: { lessons: Lesson[]; price: string }) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [plat, setPlat] = useState(0);
  const [all, setAll] = useState(false);
  // Which lesson each of the two image layers holds, and which layer is on top.
  const [layers, setLayers] = useState<[number, number]>([0, -1]);
  const [top, setTop] = useState<0 | 1>(0);
  const want = useRef(0);
  const imgA = useRef<HTMLImageElement>(null);
  const imgB = useRef<HTMLImageElement>(null);
  const preloaded = useRef(false);
  const cur = lessons[idx];

  // Once the hidden layer holds the wanted lesson, decode it, then raise it.
  useEffect(() => {
    const back = top === 0 ? 1 : 0;
    const lesson = layers[back];
    if (lesson < 0 || lesson !== want.current) return;
    const el = (back === 0 ? imgA : imgB).current;
    if (!el) return;
    let live = true;
    const raise = () => { if (live && want.current === lesson) setTop(back); };
    if (typeof el.decode === 'function') el.decode().then(raise, raise);
    else raise();
    return () => { live = false; };
  }, [layers, top]);

  const pick = (i: number) => {
    if (i === idx) return;
    setIdx(i);
    setPlaying(false);
    want.current = i;
    const back = top === 0 ? 1 : 0;
    if (layers[top] === i) return; // already showing
    setLayers((l) => {
      const n: [number, number] = [l[0], l[1]];
      n[back] = i;
      return n;
    });
  };
  const preload = () => {
    if (preloaded.current) return;
    preloaded.current = true;
    for (const l of lessons) {
      const im = new Image();
      im.decoding = 'async';
      im.src = l.big;
    }
  };
  const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const layer = (n: 0 | 1) => {
    const li = layers[n];
    if (li < 0) return null;
    const l = lessons[li];
    const first = n === 0 && li === 0;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={n === 0 ? imgA : imgB}
        className="vo-cw-layer"
        data-top={top === n ? '' : undefined}
        src={l.big}
        alt={top === n ? l.alt : ''}
        loading={first ? 'eager' : 'lazy'}
        fetchPriority={first ? 'high' : undefined}
        decoding="async"
        width={640}
        height={360}
      />
    );
  };

  return (
    <div className="vo-course">
      <div className="vo-course-bar">
        <span className="vo-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="vo-course-name">Your course</span>
        <span className="vo-course-ex">Example</span>
        <span className="vo-course-live"><Icon name="upload" size={14} />Uploaded</span>
      </div>
      <div className="vo-course-body">
        <div className="vo-course-main">
          <div className="vo-course-player">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${cur.youtube}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
                title={cur.t}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <button type="button" className="vo-course-stage" onClick={() => setPlaying(true)} aria-label={`Play the real client video: ${cur.t}`}>
                {layer(0)}
                {layer(1)}
                <span className="vo-course-play" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z" /></svg></span>
                <span className="vo-course-prog" aria-hidden="true"><i /></span>
                <span className="vo-real-tag">Real client edit</span>
              </button>
            )}
          </div>
          <div aria-live="polite">
            <p key={idx} className="vo-course-now"><b>{cur.label}</b>{cur.t}</p>
          </div>
        </div>
        <ol className="vo-mods" aria-label="Lessons" data-all={all ? '' : undefined} onPointerEnter={preload}>
          {lessons.map((l, i) => (
            <li key={l.youtube} className={i >= PHONE_SHOWN ? 'vo-mod-extra' : undefined}>
              <button
                type="button"
                className={i === idx ? 'is-on' : undefined}
                aria-current={i === idx ? 'true' : undefined}
                onMouseEnter={() => { if (canHover() && !playing) pick(i); }}
                onFocus={() => { preload(); pick(i); }}
                onClick={() => pick(i)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <span className="vo-mod-img"><img src={l.src} alt="" loading="lazy" decoding="async" width={320} height={180} /></span>
                <span className="vo-mod-t"><b>{l.label}</b>{l.t}</span>
                <span className="vo-mod-ok" aria-hidden="true">{TICK}</span>
              </button>
            </li>
          ))}
          <li className="vo-mod-book">
            <span className="vo-mod-pdf" aria-hidden="true"><Icon name="workbook" size={20} /><b>PDF</b></span>
            <span className="vo-mod-t"><b>Workbook</b>Course workbook</span>
            <span className="vo-mod-ok" aria-hidden="true">{TICK}</span>
          </li>
          {lessons.length > PHONE_SHOWN && !all ? (
            <li className="vo-mod-all">
              <button type="button" aria-expanded={false} onClick={() => setAll(true)}>
                Show every lesson
              </button>
            </li>
          ) : null}
        </ol>
      </div>
      <div className="vo-course-foot">
        <span className="vo-course-mins">Up to 40 finished minutes</span>
        <div className="vo-plats" role="group" aria-label="Uploaded into your platform">
          {PLATFORMS.map((p, i) => (
            <button key={p} type="button" className={i === plat ? 'is-on' : undefined} aria-pressed={i === plat} onClick={() => setPlat(i)}>{p}</button>
          ))}
        </div>
        <span className="vo-pill">{price} fixed</span>
      </div>
    </div>
  );
}

export function PipeSteps({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Reduced motion: CSS shows the chips lit and the line drawn from the start.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') return;
    el.setAttribute('data-armed', '');
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setLit(true); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <ol ref={ref} className={`vo-pipe-steps${lit ? ' is-lit' : ''}`}>
      {steps.map((s, i) => <li key={s} style={{ ['--i' as string]: i }}>{TICK}{s}</li>)}
    </ol>
  );
}
