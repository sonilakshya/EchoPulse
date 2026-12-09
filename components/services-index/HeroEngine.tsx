'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { AiLogo } from '@/components/freeAudit/AiLogos';
import { PILOT, PRESENCE } from '@/lib/pricing';

/**
 * /services hero graphic: the EchoPulse mark in the middle, echo pulses going out to the
 * six things EchoPulse runs. One node lights at a time (auto tour while on
 * screen, hover or tap to pick), a dot travels its line, and the caption says
 * what that part is. Under it, the one real result (MagicBNB, Search Console)
 * and the price anchor. Every word is server-rendered; motion is decoration
 * and stops for prefers-reduced-motion.
 */

type NodeKey = 'video' | 'linkedin' | 'blogs' | 'website' | 'google' | 'ai';

const NODES: Array<{ key: NodeKey; label: string; line: string; x: number; y: number }> = [
  { key: 'video', label: 'Videos', line: 'Short-form and YouTube edits, captioned and sized for every feed.', x: 50, y: 9 },
  { key: 'linkedin', label: 'LinkedIn', line: 'Posts written in your voice from your own words, approved by you.', x: 83, y: 30 },
  { key: 'blogs', label: 'Blogs', line: 'Articles that answer the questions your buyers type into Google.', x: 83, y: 72 },
  { key: 'website', label: 'Website', line: 'A fast site that turns visitors into booked calls, built at a fixed price.', x: 50, y: 92 },
  { key: 'google', label: 'Google', line: 'Search and Google Business Profile work so buyers find you first.', x: 17, y: 72 },
  { key: 'ai', label: 'AI answers', line: 'Getting your business named by ChatGPT, Perplexity, Gemini and AI Overviews.', x: 17, y: 30 },
];

function NodeIcon({ k }: { k: NodeKey }) {
  const p = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  switch (k) {
    case 'video':
      return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none" /></svg>;
    case 'linkedin':
      return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 10.5V16M8 7.5v.01M12 16v-3.2a2 2 0 0 1 4 0V16M12 10.5V16" /></svg>;
    case 'blogs':
      return <svg {...p}><path d="M6 3h9l4 4v14H6z" /><path d="M9 11h7M9 14.5h7M9 18h4" /></svg>;
    case 'website':
      return <svg {...p}><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M6.5 6.5h.01M9 6.5h.01" /></svg>;
    case 'google':
      return <AiLogo tool="overviews" size={17} />;
    case 'ai':
      return <AiLogo tool="chatgpt" size={17} />;
  }
}

const RM = '(prefers-reduced-motion: reduce)';
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(RM);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

export default function HeroEngine() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const motion = useSyncExternalStore(subscribeMotion, () => !window.matchMedia(RM).matches, () => false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!auto || !motion) return;
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval> | null = null;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !timer) timer = setInterval(() => setActive((a) => (a + 1) % NODES.length), 2600);
      else if (!e.isIntersecting && timer) { clearInterval(timer); timer = null; }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); if (timer) clearInterval(timer); };
  }, [auto, motion]);

  const pick = (i: number) => { setAuto(false); setActive(i); };
  const cur = NODES[active];

  return (
    <figure ref={ref} className="hx" aria-labelledby="hx-cap" data-motion={motion ? 'on' : 'off'}>
      <div className="hx-card">
        <figcaption className="hx-bar">
          <span id="hx-cap" className="hx-title">Your whole presence, one team</span>
          <span className="hx-live"><span className="hx-dot" aria-hidden="true" />Lakshya on it</span>
        </figcaption>

        <div className="hx-stage">
          <svg className="hx-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {NODES.map((n, i) => (
              <line key={n.key} x1="50" y1="51" x2={n.x} y2={n.y} className={i === active ? 'hx-l is-on' : 'hx-l'} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <span className="hx-travel" aria-hidden="true" key={active} style={{ ['--tx' as string]: `${cur.x}%`, ['--ty' as string]: `${cur.y}%` } as CSSProperties} />

          <div className="hx-core" aria-hidden="true">
            <span className="hx-ring" /><span className="hx-ring" /><span className="hx-ring" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-128.png" alt="" width={72} height={72} />
            <span className="hx-brand">Echo<b>Pulse</b></span>
          </div>

          <ul className="hx-nodes" aria-label="What EchoPulse runs for you">
            {NODES.map((n, i) => (
              <li key={n.key} style={{ left: `${n.x}%`, top: `${n.y}%`, ['--i' as string]: i } as CSSProperties}>
                <button
                  type="button"
                  className={i === active ? 'hx-node is-on' : 'hx-node'}
                  aria-pressed={i === active}
                  onClick={() => pick(i)}
                  onMouseEnter={() => pick(i)}
                  onFocus={() => pick(i)}
                  data-cursor-hover
                >
                  <span className="hx-ic"><NodeIcon k={n.key} /></span>
                  <span className="hx-lb">{n.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <p className="hx-say" key={`s-${active}`}>
          <strong>{cur.label}.</strong> {cur.line}
        </p>

        <div className="hx-proof">
          <div>
            <p className="hx-k">Real result, MagicBNB</p>
            <p className="hx-num">5.8 <span aria-hidden="true">&rarr;</span><span className="sr"> to </span> 4,803</p>
            <p className="hx-sub">Google impressions a day, April to November 2026. Source: Google Search Console.</p>
          </div>
          <svg className="hx-spark" viewBox="0 0 120 48" aria-hidden="true">
            <path d="M2 46 L20 45.6 L38 45 L56 42 L70 36 L82 28 L94 20 L106 10 L118 4" fill="none" stroke="#E8541A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="118" cy="4" r="3.5" fill="#E8541A" />
          </svg>
        </div>

        <p className="hx-price">
          Start with the {PILOT.name}, <b>{PILOT.priceLabel} one-off</b>. Monthly plans from <b>{PRESENCE.priceLabel}/mo</b>.
        </p>
      </div>

      <style>{CSS}</style>
    </figure>
  );
}

const CSS = `
.hx { margin: 0; width: 100%; max-width: 520px; justify-self: end; }
.hx .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.hx-card { border-radius: 24px; background: #0C0C0B; color: #F2EEE7; overflow: hidden; box-shadow: 0 40px 80px -40px rgba(12,12,11,0.55); }
.hx-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 22px; border-bottom: 1px solid rgba(242,238,231,0.08); }
.hx-title { font-size: 14px; font-weight: 800; letter-spacing: -0.01em; }
.hx-live { display: inline-flex; align-items: center; gap: 8px; height: 26px; padding: 0 10px; border-radius: 999px; border: 1px solid rgba(242,238,231,0.14); font-size: 12px; font-weight: 700; color: rgba(242,238,231,0.85); white-space: nowrap; }
.hx-dot { width: 7px; height: 7px; border-radius: 50%; background: #3DDC84; box-shadow: 0 0 0 3px rgba(61,220,132,0.2); }

.hx-stage { position: relative; height: 330px; margin: 8px 20px 0; background-image: radial-gradient(rgba(242,238,231,0.06) 1px, transparent 1px); background-size: 18px 18px; }
.hx-lines { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.hx-l { stroke: rgba(242,238,231,0.14); stroke-width: 1.5; stroke-dasharray: 3 5; transition: stroke .3s ease; }
.hx-l.is-on { stroke: #E8541A; stroke-dasharray: none; stroke-width: 2; }
.hx-travel { position: absolute; left: 50%; top: 51%; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: #F2EEE7; box-shadow: 0 0 0 4px rgba(232,84,26,0.35), 0 0 18px #E8541A; opacity: 0; pointer-events: none; }

.hx-core { position: absolute; left: 50%; top: 51%; width: 84px; height: 84px; transform: translate(-50%, -50%); display: grid; place-items: center; }
.hx-core img { position: relative; z-index: 1; width: 76px; height: 76px; border-radius: 22px; object-fit: cover; border: 1px solid rgba(232,84,26,0.55); background: #0C0C0B; box-shadow: 0 0 0 6px rgba(232,84,26,0.08), 0 12px 40px -8px rgba(232,84,26,0.55); }
.hx-brand { position: absolute; z-index: 1; top: calc(100% + 6px); left: 50%; transform: translateX(-50%); padding: 3px 9px; border-radius: 999px; background: #0C0C0B; font-size: 12px; font-weight: 800; letter-spacing: -0.01em; color: #F2EEE7; white-space: nowrap; }
.hx-brand b { color: #E8541A; font-weight: 800; }
.hx-ring { position: absolute; inset: 0; border-radius: 26px; border: 2px solid #E8541A; opacity: 0; }

.hx-nodes { list-style: none; margin: 0; padding: 0; }
.hx-nodes li { position: absolute; transform: translate(-50%, -50%); }
.hx-node { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 14px 0 6px; border-radius: 999px; border: 1px solid rgba(242,238,231,0.14); background: #171716; color: #F2EEE7; font: inherit; font-size: 13.5px; font-weight: 700; white-space: nowrap; cursor: pointer; transition: border-color .25s ease, background-color .25s ease, transform .35s cubic-bezier(.16,1,.3,1); }
.hx-ic { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: #F2EEE7; color: #0C0C0B; flex-shrink: 0; }
.hx-node.is-on { border-color: #E8541A; background: #241510; transform: scale(1.06); }
.hx-node.is-on .hx-ic { background: #E8541A; color: #fff; }
.hx-node:focus-visible { outline: 2px solid #E8541A; outline-offset: 3px; }

.hx-say { margin: 4px 22px 0; min-height: 3.1em; font-size: 15px; line-height: 1.5; color: rgba(242,238,231,0.78); }
.hx-say strong { color: #F2EEE7; }

.hx-proof { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: 18px 22px 0; padding: 16px 18px; border-radius: 16px; background: rgba(242,238,231,0.05); border: 1px solid rgba(242,238,231,0.1); }
.hx-k { margin: 0; font-size: 11px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: #F08A5D; }
.hx-num { margin: 4px 0 2px; font-size: 30px; font-weight: 900; letter-spacing: -0.03em; line-height: 1.1; }
.hx-num span { color: #E8541A; font-weight: 700; }
.hx-sub { margin: 0; font-size: 12.5px; line-height: 1.45; color: rgba(242,238,231,0.6); max-width: 30ch; }
.hx-spark { width: 120px; height: 48px; flex-shrink: 0; overflow: visible; }

.hx-price { margin: 0; padding: 16px 22px 20px; font-size: 14px; line-height: 1.5; color: rgba(242,238,231,0.7); }
.hx-price b { color: #F2EEE7; }

@media (hover: hover) and (pointer: fine) {
  .hx-node { cursor: none; }
  :root:not(.lenis-scrolling) .hx-node:not(.is-on):hover { border-color: rgba(232,84,26,0.6); }
}

@media (prefers-reduced-motion: no-preference) {
  .hx[data-motion="on"] .hx-ring { animation: hx-pulse 3.6s cubic-bezier(.2,.6,.3,1) infinite; }
  .hx[data-motion="on"] .hx-ring:nth-child(2) { animation-delay: 1.2s; }
  .hx[data-motion="on"] .hx-ring:nth-child(3) { animation-delay: 2.4s; }
  .hx[data-motion="on"] .hx-l:not(.is-on) { animation: hx-dash 1.6s linear infinite; }
  .hx[data-motion="on"] .hx-travel { animation: hx-go 1.1s cubic-bezier(.4,0,.2,1) both; }
  .hx[data-motion="on"] .hx-dot { animation: hx-blink 1.8s ease-in-out infinite; }
  .hx[data-motion="on"] .hx-nodes li { animation: hx-pop .6s cubic-bezier(.16,1,.3,1) both; animation-delay: calc(var(--i) * 80ms + 150ms); }
  .hx[data-motion="on"] .hx-say { animation: hx-up .4s ease both; }
  .hx[data-motion="on"] .hx-spark path { stroke-dasharray: 160; animation: hx-draw 2.2s cubic-bezier(.4,0,.2,1) .4s both; }
  .hx[data-motion="on"] .hx-spark circle { animation: hx-up .4s ease 2.4s both; }
  @keyframes hx-pulse { 0% { transform: scale(0.95); opacity: 0.7; } 100% { transform: scale(2.6); opacity: 0; } }
  @keyframes hx-dash { to { stroke-dashoffset: -16; } }
  @keyframes hx-go { 0% { left: 50%; top: 51%; opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { left: var(--tx); top: var(--ty); opacity: 0; } }
  @keyframes hx-blink { 0%, 100% { box-shadow: 0 0 0 3px rgba(61,220,132,0.2); } 50% { box-shadow: 0 0 0 6px rgba(61,220,132,0); } }
  @keyframes hx-pop { from { opacity: 0; transform: translate(-50%, -50%) scale(0.7); } to { opacity: 1; transform: translate(-50%, -50%) scale(1); } }
  @keyframes hx-up { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: none; } }
  @keyframes hx-draw { from { stroke-dashoffset: 160; } to { stroke-dashoffset: 0; } }
}

@media (max-width: 1024px) { .hx { justify-self: stretch; max-width: 600px; } }
@media (max-width: 560px) {
  .hx-stage { height: 320px; margin: 4px 8px 0; }
  .hx-node { gap: 0; padding: 0 5px; min-height: 40px; }
  .hx-lb { position: absolute; top: calc(100% + 4px); left: 50%; transform: translateX(-50%); font-size: 11.5px; color: rgba(242,238,231,0.8); }
  .hx-node.is-on .hx-lb { color: #F2EEE7; }
  .hx-core img { width: 62px; height: 62px; border-radius: 18px; }
  .hx-brand { font-size: 11px; }
  .hx-bar, .hx-price { padding-left: 18px; padding-right: 18px; }
  .hx-title { font-size: 13px; }
  .hx-say { margin: 18px 18px 0; }
  .hx-proof { margin: 16px 18px 0; padding: 14px; }
  .hx-num { font-size: 26px; }
  .hx-spark { width: 80px; }
}
`;
