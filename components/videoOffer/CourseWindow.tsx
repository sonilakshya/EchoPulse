'use client';

/**
 * The interactive parts of the course hero (CourseFlow in HeroVisuals).
 *
 * CourseWindow  an example course built from real videos on one client
 *               channel. Hovering (mouse) or tapping a lesson row previews it:
 *               the big player swaps to that lesson's thumbnail and title.
 *               Pressing play loads the real video in YouTube's
 *               privacy-enhanced player, only after the press. The platform
 *               chips switch on click.
 * PipeSteps     the four step chips between the raw recordings and the
 *               course; they light up one after another the first time they
 *               scroll into view.
 */
import { useEffect, useRef, useState } from 'react';
import type { Lesson } from '@/lib/videoOfferMedia';
import { Icon } from './Icons';

const TICK = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
);
const PLATFORMS = ['Kajabi', 'Skool', 'Thinkific', 'Teachable'];

export function CourseWindow({ lessons, price }: { lessons: Lesson[]; price: string }) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [plat, setPlat] = useState(0);
  const cur = lessons[idx];

  const pick = (i: number) => {
    if (i === idx) return;
    setIdx(i);
    setPlaying(false);
  };
  const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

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
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={cur.big} src={cur.big} alt={cur.alt} loading="lazy" decoding="async" width={640} height={360} />
                <span className="vo-course-play" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z" /></svg></span>
                <span className="vo-course-prog" aria-hidden="true"><i /></span>
                <span className="vo-real-tag">Real client edit</span>
              </button>
            )}
          </div>
          <p className="vo-course-now" aria-live="polite"><b>{cur.label}</b>{cur.t}</p>
          <div className="vo-plats" role="group" aria-label="Uploaded into your platform">
            {PLATFORMS.map((p, i) => (
              <button key={p} type="button" className={i === plat ? 'is-on' : undefined} aria-pressed={i === plat} onClick={() => setPlat(i)}>{p}</button>
            ))}
          </div>
        </div>
        <ol className="vo-mods" aria-label="Lessons">
          {lessons.map((l, i) => (
            <li key={l.youtube}>
              <button
                type="button"
                className={i === idx ? 'is-on' : undefined}
                aria-current={i === idx ? 'true' : undefined}
                onMouseEnter={() => { if (canHover() && !playing) pick(i); }}
                onFocus={() => pick(i)}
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
        </ol>
      </div>
      <div className="vo-course-foot">
        <span>Up to 40 finished minutes</span>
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
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setLit(true); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <ol ref={ref} className={`vo-pipe-steps${lit ? ' is-lit' : ''}`}>
      {steps.map((s, i) => <li key={s} style={{ transitionDelay: `${i * 180}ms` }}>{TICK}{s}</li>)}
    </ol>
  );
}
