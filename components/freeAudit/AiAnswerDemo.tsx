'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { AiLogo, AI_TOOLS, type AiTool } from './AiLogos';

/**
 * Interactive example of what the free audit captures: pick a buyer question,
 * switch between the four AI tools, type your business name. Every tool names
 * other businesses (placeholders) from different sources, and yours is not
 * named, which is the point of the audit. Server-rendered on ChatGPT and the
 * first question, so crawlers and no-JS readers get the full example.
 */

type Answer = { intro: string; picks: Array<{ name: string; src: string }>; sources?: string[] };
type Question = { id: string; chip: string; q: string; answers: Record<AiTool, Answer> };

const QUESTIONS: Question[] = [
  {
    id: 'local',
    chip: 'Local service',
    q: 'Who is the best kitchen remodeler in Austin?',
    answers: {
      chatgpt: {
        intro: 'Here are three well reviewed options:',
        picks: [
          { name: 'Competitor A', src: 'from Google reviews' },
          { name: 'Competitor B', src: 'from a local directory' },
          { name: 'Competitor C', src: 'from their own FAQ page' },
        ],
      },
      perplexity: {
        intro: 'Based on recent reviews and local listings:',
        picks: [
          { name: 'Competitor B', src: 'cited 3 times' },
          { name: 'Competitor D', src: 'cited 2 times' },
          { name: 'Competitor A', src: 'cited once' },
        ],
        sources: ['yelp.com', 'houzz.com', 'reddit.com'],
      },
      gemini: {
        intro: 'Popular choices people mention most:',
        picks: [
          { name: 'Competitor A', src: 'from Google Maps' },
          { name: 'Competitor C', src: 'from a news article' },
          { name: 'Competitor E', src: 'from YouTube' },
        ],
      },
      overviews: {
        intro: 'Top rated kitchen remodelers in Austin include:',
        picks: [
          { name: 'Competitor A', src: 'Google Business Profile' },
          { name: 'Competitor B', src: 'Google Business Profile' },
          { name: 'Competitor D', src: 'a "best of" blog post' },
        ],
        sources: ['google.com/maps', 'angi.com', 'bbb.org'],
      },
    },
  },
  {
    id: 'founder',
    chip: 'B2B founder',
    q: 'Which agency should a SaaS founder hire for LinkedIn content?',
    answers: {
      chatgpt: {
        intro: 'A few agencies founders often recommend:',
        picks: [
          { name: 'Competitor A', src: 'from a comparison article' },
          { name: 'Competitor B', src: 'from their case study page' },
          { name: 'Competitor C', src: 'from a Reddit thread' },
        ],
      },
      perplexity: {
        intro: 'Agencies with the most third party mentions:',
        picks: [
          { name: 'Competitor C', src: 'cited 4 times' },
          { name: 'Competitor A', src: 'cited 2 times' },
          { name: 'Competitor F', src: 'cited once' },
        ],
        sources: ['reddit.com', 'clutch.co', 'linkedin.com'],
      },
      gemini: {
        intro: 'Options that come up often:',
        picks: [
          { name: 'Competitor B', src: 'from LinkedIn posts' },
          { name: 'Competitor A', src: 'from a podcast page' },
          { name: 'Competitor G', src: 'from a directory' },
        ],
      },
      overviews: {
        intro: 'Agencies that specialise in founder content:',
        picks: [
          { name: 'Competitor A', src: 'a "best agencies" list' },
          { name: 'Competitor C', src: 'their own blog' },
          { name: 'Competitor B', src: 'clutch.co' },
        ],
        sources: ['clutch.co', 'g2.com', 'medium.com'],
      },
    },
  },
  {
    id: 'agent',
    chip: 'Real estate',
    q: 'Who is the best real estate agent in Denver for first time buyers?',
    answers: {
      chatgpt: {
        intro: 'Agents with strong reviews for first time buyers:',
        picks: [
          { name: 'Agent A', src: 'from Zillow reviews' },
          { name: 'Agent B', src: 'from their brokerage page' },
          { name: 'Agent C', src: 'from a local news piece' },
        ],
      },
      perplexity: {
        intro: 'Most mentioned agents in recent sources:',
        picks: [
          { name: 'Agent B', src: 'cited 3 times' },
          { name: 'Agent A', src: 'cited 2 times' },
          { name: 'Agent D', src: 'cited once' },
        ],
        sources: ['zillow.com', 'realtor.com', 'reddit.com'],
      },
      gemini: {
        intro: 'Agents people recommend for first homes:',
        picks: [
          { name: 'Agent C', src: 'from YouTube tours' },
          { name: 'Agent A', src: 'from Google Maps' },
          { name: 'Agent E', src: 'from Instagram' },
        ],
      },
      overviews: {
        intro: 'Highly rated Denver buyer agents include:',
        picks: [
          { name: 'Agent A', src: 'Google Business Profile' },
          { name: 'Agent B', src: 'Zillow' },
          { name: 'Agent D', src: 'a local guide' },
        ],
        sources: ['zillow.com', 'google.com/maps', 'homelight.com'],
      },
    },
  },
];

const noop = () => () => {};
const todayLabel = () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const ORDER: AiTool[] = AI_TOOLS.map((t) => t.key);

export default function AiAnswerDemo() {
  const [tool, setTool] = useState<AiTool>('chatgpt');
  const [qid, setQid] = useState(QUESTIONS[0].id);
  const [name, setName] = useState('');
  const [auto, setAuto] = useState(true);
  const today = useSyncExternalStore(noop, todayLabel, () => '');
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const uid = useId();

  const question = QUESTIONS.find((q) => q.id === qid) ?? QUESTIONS[0];
  const answer = question.answers[tool];
  const you = name.trim() || 'Your business';

  // Gentle auto-tour of the four tools while the card is on screen, until
  // the reader touches anything. Off for reduced motion.
  useEffect(() => {
    if (!auto) return;
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = rootRef.current;
    if (!el) return;
    let visible = false;
    let timer: ReturnType<typeof setInterval> | null = null;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !timer) {
        timer = setInterval(() => setTool((t) => ORDER[(ORDER.indexOf(t) + 1) % ORDER.length]), 4200);
      } else if (!visible && timer) {
        clearInterval(timer);
        timer = null;
      }
    }, { threshold: 0.45 });
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [auto]);

  const pick = (t: AiTool) => {
    setAuto(false);
    setTool(t);
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    let next = -1;
    if (e.key === 'ArrowRight') next = (i + 1) % ORDER.length;
    if (e.key === 'ArrowLeft') next = (i - 1 + ORDER.length) % ORDER.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = ORDER.length - 1;
    if (next < 0) return;
    e.preventDefault();
    pick(ORDER[next]);
    tabRefs.current[next]?.focus();
  };

  const panelId = `${uid}-panel`;

  return (
    <figure className="aid" ref={rootRef} aria-label="Interactive example of AI answers that name other businesses and not yours">
      <div className="aid-win" onPointerEnter={() => setAuto(false)}>
        <div className="aid-top">
          <div className="aid-tabs" role="tablist" aria-label="AI tool">
            {AI_TOOLS.map((t, i) => (
              <button
                key={t.key}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                role="tab"
                id={`${uid}-tab-${t.key}`}
                aria-selected={tool === t.key}
                aria-controls={panelId}
                tabIndex={tool === t.key ? 0 : -1}
                className={tool === t.key ? 'aid-tab is-on' : 'aid-tab'}
                onClick={() => pick(t.key)}
                onKeyDown={(e) => onTabKey(e, i)}
                data-cursor-hover
              >
                <AiLogo tool={t.key} size={15} />
                <span>{t.label}</span>
              </button>
            ))}
          </div>
          <span className="aid-tag">Example</span>
        </div>

        <div className="aid-qs" role="group" aria-label="Pick a buyer question">
          {QUESTIONS.map((q) => (
            <button
              key={q.id}
              type="button"
              className={q.id === qid ? 'aid-chip is-on' : 'aid-chip'}
              aria-pressed={q.id === qid}
              onClick={() => { setAuto(false); setQid(q.id); }}
              data-cursor-hover
            >
              {q.chip}
            </button>
          ))}
        </div>

        <div className="aid-body" role="tabpanel" id={panelId} aria-labelledby={`${uid}-tab-${tool}`} aria-live="polite">
          <p className="aid-q">
            <span className="aid-who">Buyer asks</span>
            {question.q}
          </p>

          {/* key remounts the answer so it streams in again on every switch */}
          <div className="aid-a" key={`${qid}-${tool}`}>
            <span className="aid-who aid-bot">
              <AiLogo tool={tool} size={14} />
              {AI_TOOLS.find((t) => t.key === tool)?.long} answer
            </span>
            <p className="aid-intro">{answer.intro}</p>
            <ol>
              {answer.picks.map((p) => (
                <li key={p.name}>
                  <span className="aid-name">{p.name}</span>
                  <span className="aid-src">{p.src}</span>
                </li>
              ))}
            </ol>
            {answer.sources ? (
              <p className="aid-sources">
                <span>Sources</span>
                {answer.sources.map((s) => <em key={s}>{s}</em>)}
              </p>
            ) : null}
            <div className="aid-miss">
              <span className="aid-x" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </span>
              <span><strong>{you}:</strong> not named</span>
            </div>
          </div>
        </div>

        <div className="aid-score" aria-label={`${you} named in 0 of 4 AI tools`}>
          <span className="aid-score-t"><strong>{you}</strong> named in <b>0 of 4</b> AI tools</span>
          <span className="aid-score-row" aria-hidden="true">
            {AI_TOOLS.map((t) => (
              <button key={t.key} type="button" tabIndex={-1} className={tool === t.key ? 'aid-dot is-on' : 'aid-dot'} onClick={() => pick(t.key)} title={t.long} data-cursor-hover>
                <AiLogo tool={t.key} size={13} />
                <i>
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </i>
              </button>
            ))}
          </span>
        </div>

        <label className="aid-foot">
          <span className="aid-foot-l">Try it with your name</span>
          <input
            type="text"
            value={name}
            maxLength={40}
            placeholder="Your business name"
            onChange={(e) => { setAuto(false); setName(e.target.value); }}
            autoComplete="organization"
          />
          <span className="aid-foot-r">Saved as a dated screenshot{today ? `, ${today}` : ''}</span>
        </label>
      </div>
      <figcaption className="aid-cap">
        The kind of answers the audit captures in each tool, with the sources each one leaned on. Names here are placeholders. Your real audit uses the questions your buyers ask.
      </figcaption>

      <style>{`
        .aid { margin: 0; min-width: 0; }
        .aid-win { background: #fff; border: 1px solid rgba(12,12,11,0.12); border-radius: 20px; overflow: hidden; box-shadow: 0 24px 60px rgba(12,12,11,0.08); }
        .aid-top { display: flex; align-items: center; gap: 12px; padding: 8px 12px 8px 8px; border-bottom: 1px solid rgba(12,12,11,0.08); background: #F8F5EF; }
        .aid-tabs { display: flex; gap: 2px; min-width: 0; overflow-x: auto; scrollbar-width: none; }
        .aid-tabs::-webkit-scrollbar { display: none; }
        .aid-tab { flex-shrink: 0; display: inline-flex; align-items: center; gap: 7px; min-height: 36px; padding: 0 11px; border: 0; border-radius: 10px; background: transparent; font: inherit; font-size: 13px; font-weight: 700; color: #6E6B63; cursor: pointer; transition: background-color .2s ease, color .2s ease, box-shadow .2s ease; }
        .aid-tab svg { opacity: .55; transition: opacity .2s ease; }
        .aid-tab.is-on { background: #fff; color: #0C0C0B; box-shadow: 0 1px 0 rgba(12,12,11,0.08), 0 0 0 1px rgba(12,12,11,0.08); }
        .aid-tab.is-on svg { opacity: 1; }
        .aid-tab:focus-visible, .aid-chip:focus-visible { outline: 2px solid #E8541A; outline-offset: 2px; }
        .aid-tag { margin-left: auto; flex-shrink: 0; font-size: 12px; font-weight: 700; color: #6E6B63; padding: 5px 10px; border-radius: 999px; border: 1px solid rgba(12,12,11,0.1); background: #fff; }

        .aid-qs { display: flex; flex-wrap: wrap; gap: 6px; padding: 14px 22px 0; }
        .aid-chip { min-height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid rgba(12,12,11,0.12); background: #fff; font: inherit; font-size: 12.5px; font-weight: 700; color: #3E3D3A; cursor: pointer; transition: border-color .2s ease, background-color .2s ease, color .2s ease; }
        .aid-chip.is-on { background: #0C0C0B; border-color: #0C0C0B; color: #F2EEE7; }

        .aid-body { padding: 16px 22px 18px; display: flex; flex-direction: column; gap: 14px; min-height: 372px; }
        .aid-who { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; font-weight: 700; color: #6E6B63; margin-bottom: 6px; }
        .aid-bot { color: #0C0C0B; }
        .aid-q { margin: 0; align-self: flex-end; max-width: 88%; display: flex; flex-direction: column; padding: 12px 14px; border-radius: 16px 16px 4px 16px; background: #0C0C0B; font-size: 15px; font-weight: 600; line-height: 1.45; color: #F2EEE7; }
        .aid-q .aid-who { color: rgba(242,238,231,0.6); }
        .aid-a { display: flex; flex-direction: column; }
        .aid-intro { margin: 0 0 8px; font-size: 15px; color: #3E3D3A; }
        .aid-a ol { margin: 0; padding: 0; list-style: none; counter-reset: aid; display: grid; gap: 6px; }
        .aid-a li { counter-increment: aid; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; padding: 10px 12px; border-radius: 10px; background: #F8F5EF; }
        .aid-a li::before { content: counter(aid); font-size: 13px; font-weight: 800; color: #6E6B63; }
        .aid-name { font-size: 15px; font-weight: 800; color: #0C0C0B; }
        .aid-src { margin-left: auto; font-size: 12.5px; color: #6E6B63; }
        .aid-sources { margin: 8px 0 0; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 12px; color: #6E6B63; }
        .aid-sources span { font-weight: 700; margin-right: 2px; }
        .aid-sources em { font-style: normal; padding: 3px 8px; border-radius: 999px; border: 1px solid rgba(12,12,11,0.1); }
        .aid-miss { margin-top: 12px; display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 10px; border: 1.5px dashed #E8541A; background: rgba(232,84,26,0.05); font-size: 15px; color: #0C0C0B; overflow-wrap: anywhere; }
        .aid-x { flex-shrink: 0; width: 22px; height: 22px; border-radius: 50%; background: #E8541A; color: #fff; display: inline-flex; align-items: center; justify-content: center; }

        .aid-score { display: flex; align-items: center; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; padding: 12px 22px; border-top: 1px solid rgba(12,12,11,0.08); background: #FCFAF6; font-size: 13.5px; color: #3E3D3A; }
        .aid-score-t { overflow-wrap: anywhere; }
        .aid-score-t b { color: #C9440F; }
        .aid-score-row { display: inline-flex; gap: 6px; }
        .aid-dot { position: relative; width: 30px; height: 30px; display: inline-grid; place-items: center; border-radius: 50%; border: 1px solid rgba(12,12,11,0.12); background: #fff; cursor: pointer; padding: 0; transition: border-color .2s ease, transform .25s cubic-bezier(.16,1,.3,1); }
        .aid-dot.is-on { border-color: #0C0C0B; }
        .aid-dot i { position: absolute; right: -3px; bottom: -3px; width: 14px; height: 14px; border-radius: 50%; background: #E8541A; color: #fff; display: grid; place-items: center; border: 2px solid #FCFAF6; }

        .aid-foot { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; padding: 12px 22px 14px; border-top: 1px solid rgba(12,12,11,0.08); font-size: 12.5px; font-weight: 600; color: #6E6B63; }
        .aid-foot-l { color: #0C0C0B; font-weight: 700; }
        .aid-foot input { flex: 1 1 160px; min-width: 0; min-height: 36px; padding: 0 12px; border-radius: 10px; border: 1px solid rgba(12,12,11,0.16); background: #fff; font: inherit; font-size: 14px; font-weight: 600; color: #0C0C0B; }
        .aid-foot input:focus { outline: 2px solid #E8541A; outline-offset: 1px; border-color: transparent; }
        .aid-foot-r { flex-basis: 100%; }
        .aid-cap { margin-top: 12px; font-size: 13px; line-height: 1.55; color: #6E6B63; }

        @media (hover: hover) and (pointer: fine) {
          .aid-tab:not(.is-on):hover { color: #0C0C0B; background: rgba(12,12,11,0.04); }
          .aid-tab:hover svg { opacity: 1; }
          .aid-chip:not(.is-on):hover { border-color: #E8541A; }
          .aid-dot:hover { border-color: #E8541A; transform: translateY(-1px); }
          .aid-tab, .aid-chip, .aid-dot { cursor: none; }
        }
        @media (prefers-reduced-motion: no-preference) {
          .aid-a .aid-bot, .aid-intro, .aid-a li, .aid-sources, .aid-miss { animation: aid-in .38s cubic-bezier(.2,.8,.2,1) both; }
          .aid-intro { animation-delay: 60ms; }
          .aid-a li:nth-child(1) { animation-delay: 160ms; }
          .aid-a li:nth-child(2) { animation-delay: 260ms; }
          .aid-a li:nth-child(3) { animation-delay: 360ms; }
          .aid-sources { animation-delay: 440ms; }
          .aid-miss { animation-delay: 560ms; }
        }
        @keyframes aid-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (max-width: 560px) {
          .aid-body { padding: 14px 16px 16px; min-height: 0; }
          .aid-qs { padding: 12px 16px 0; }
          .aid-score, .aid-foot { padding-left: 16px; padding-right: 16px; }
          .aid-tag { display: none; }
          .aid-tab { padding: 0 9px; font-size: 12.5px; }
          .aid-src { margin-left: 0; flex-basis: 100%; }
        }
      `}</style>
    </figure>
  );
}
