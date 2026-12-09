/**
 * Hero motion graphic for a service page: what we do, step by step, and what
 * the founder has at the end.
 *
 * Server-rendered <figure>: the caption, every step with its one-line
 * description and the result sentence are in the first HTML response. Only
 * decoration (rail, nodes, highlight, check, status ticker) is aria-hidden.
 *
 * The motion is pure CSS keyframes, one run every CYCLE seconds:
 *   1. A highlight and a glowing head travel down the rail. Each step lights
 *      when the head reaches it and stays lit; the step being worked on sits
 *      on a soft accent panel and its progress bar fills.
 *   2. The rail runs on into the "What you get" panel, which lights up: the
 *      check draws itself, the result sentence comes up to full strength and
 *      the deliverables pop in one by one.
 *   3. Everything holds, then resets together.
 * Base styles are the finished state, so with prefers-reduced-motion the card
 * shows every step done and the result lit, and holds there.
 */
import type { CSSProperties } from 'react';
import type { Diagram } from './diagrams';

const CYCLE = 12; // seconds
const RAIL_START = 4; // % of the cycle
const RAIL_END = 54; // last step lights here
const OUT_START = 64; // result panel lights here
const OUT_STEP = 2.5;
const RESET = 94;

const pct = (n: number) => `${Math.round(n * 10) / 10}%`;
const DIM = 'rgba(242,238,231,0.12)';

/** Keyframes for a diagram with `n` steps and `m` deliverables. Names carry n and m, so two diagrams never collide. */
function keyframes(n: number, m: number): string {
  const id = `${n}-${m}`;
  const span = n > 1 ? (RAIL_END - RAIL_START) / (n - 1) : 0;
  const on = (i: number) => RAIL_START + i * span;
  const rules: string[] = [];
  const bind: string[] = [];
  const anim = (sel: string, name: string) => bind.push(`.sd[data-k="${id}"] ${sel} { animation: ${name} ${CYCLE}s linear infinite both; }`);

  for (let i = 0; i < n; i++) {
    const a = on(i);
    const next = i < n - 1 ? on(i + 1) : OUT_START;
    const pre = pct(Math.max(a - 0.1, 0));
    rules.push(`@keyframes sd-lit-${id}-${i} { 0%, ${pre} { opacity: 0.4; } ${pct(a + 2)}, ${pct(RESET)} { opacity: 1; } 99%, 100% { opacity: 0.4; } }`);
    rules.push(`@keyframes sd-node-${id}-${i} { 0%, ${pre} { transform: scale(0); } ${pct(a + 1.5)} { transform: scale(1.25); } ${pct(a + 3)}, ${pct(RESET)} { transform: scale(1); } 99%, 100% { transform: scale(0); } }`);
    rules.push(`@keyframes sd-ring-${id}-${i} { 0%, ${pre} { transform: scale(0.6); opacity: 0; } ${pct(a + 1)} { transform: scale(1); opacity: 0.8; } ${pct(a + 9)}, 100% { transform: scale(2.4); opacity: 0; } }`);
    rules.push(`@keyframes sd-act-${id}-${i} { 0%, ${pre} { opacity: 0; transform: scaleX(0.96); } ${pct(a + 2)}, ${pct(next - 1)} { opacity: 1; transform: scaleX(1); } ${pct(next + 1.5)}, 100% { opacity: 0; transform: scaleX(1); } }`);
    rules.push(`@keyframes sd-seg-${id}-${i} { 0%, ${pct(a)} { transform: scaleY(0); opacity: 1; } ${pct(next)}, ${pct(RESET)} { transform: scaleY(1); opacity: 1; } 98% { transform: scaleY(1); opacity: 0; } 100% { transform: scaleY(0); opacity: 0; } }`);
    rules.push(`@keyframes sd-head-${id}-${i} { 0%, ${pct(a)} { top: 0%; opacity: 0; } ${pct(a + 0.8)} { opacity: 1; } ${pct(next - 0.8)} { opacity: 1; } ${pct(next)}, 100% { top: 100%; opacity: 0; } }`);
    const from = i === 0 ? 0 : a;
    rules.push(`@keyframes sd-st-${id}-${i} { 0% { opacity: ${i === 0 ? 1 : 0}; } ${pct(Math.max(from, 0.1))} { opacity: ${i === 0 ? 1 : 0}; transform: translateY(${i === 0 ? 0 : 6}px); } ${pct(from + 1.5)}, ${pct(next - 1)} { opacity: 1; transform: translateY(0); } ${pct(next + 0.5)}, 100% { opacity: 0; transform: translateY(-6px); } }`);

    const s = `.sd-s${i}`;
    anim(`${s} .sd-stage-text`, `sd-lit-${id}-${i}`);
    anim(`${s} .sd-node-fill`, `sd-node-${id}-${i}`);
    anim(`${s} .sd-node-ring`, `sd-ring-${id}-${i}`);
    anim(`${s} .sd-act`, `sd-act-${id}-${i}`);
    anim(`${s} .sd-seg-fill`, `sd-seg-${id}-${i}`);
    anim(`${s} .sd-seg-head`, `sd-head-${id}-${i}`);
    anim(`.sd-st-${i}`, `sd-st-${id}-${i}`);
  }

  const o = OUT_START;
  rules.push(`@keyframes sd-st-done-${id} { 0%, ${pct(o - 0.5)} { opacity: 0; transform: translateY(6px); } ${pct(o + 1)}, ${pct(RESET)} { opacity: 1; transform: translateY(0); } 97%, 100% { opacity: 0; transform: translateY(-6px); } }`);
  rules.push(`@keyframes sd-res-${id} { 0%, ${pct(o - 0.1)} { border-color: ${DIM}; box-shadow: 0 0 0 0 transparent; background-color: rgba(255,255,255,0.02); } ${pct(o + 2)}, ${pct(RESET)} { border-color: color-mix(in srgb, var(--sd-acc) 70%, transparent); box-shadow: 0 0 32px color-mix(in srgb, var(--sd-acc) 22%, transparent); background-color: color-mix(in srgb, var(--sd-acc) 9%, transparent); } 99%, 100% { border-color: ${DIM}; box-shadow: 0 0 0 0 transparent; background-color: rgba(255,255,255,0.02); } }`);
  rules.push(`@keyframes sd-res-text-${id} { 0%, ${pct(o)} { opacity: 0.4; } ${pct(o + 3)}, ${pct(RESET)} { opacity: 1; } 99%, 100% { opacity: 0.4; } }`);
  rules.push(`@keyframes sd-check-${id} { 0%, ${pct(o)} { transform: scale(0.4); opacity: 0; } ${pct(o + 1.5)} { transform: scale(1.15); opacity: 1; } ${pct(o + 3)}, ${pct(RESET)} { transform: scale(1); opacity: 1; } 99%, 100% { transform: scale(0.4); opacity: 0; } }`);
  rules.push(`@keyframes sd-tick-${id} { 0%, ${pct(o + 1)} { stroke-dashoffset: 20; } ${pct(o + 4)}, ${pct(RESET)} { stroke-dashoffset: 0; } 99%, 100% { stroke-dashoffset: 20; } }`);
  rules.push(`@keyframes sd-tail-${id} { 0%, ${pct(RAIL_END)} { transform: scaleY(0); } ${pct(o)}, ${pct(RESET)} { transform: scaleY(1); } 99%, 100% { transform: scaleY(0); } }`);
  anim('.sd-st-done', `sd-st-done-${id}`);
  anim('.sd-result', `sd-res-${id}`);
  anim('.sd-result-text', `sd-res-text-${id}`);
  anim('.sd-check', `sd-check-${id}`);
  anim('.sd-check path', `sd-tick-${id}`);
  anim('.sd-tail-fill', `sd-tail-${id}`);

  for (let j = 0; j < m; j++) {
    const a = o + 3 + j * OUT_STEP;
    rules.push(`@keyframes sd-out-${id}-${j} { 0%, ${pct(a)} { opacity: 0.35; transform: translateY(4px); border-color: ${DIM}; } ${pct(a + 1)} { opacity: 1; transform: translateY(-2px); } ${pct(a + 2.5)}, ${pct(RESET)} { opacity: 1; transform: translateY(0); border-color: color-mix(in srgb, var(--sd-acc) 55%, transparent); } 99%, 100% { opacity: 0.35; transform: translateY(4px); border-color: ${DIM}; } }`);
    anim(`.sd-o${j}`, `sd-out-${id}-${j}`);
  }

  return `@media (prefers-reduced-motion: no-preference) {\n${rules.join('\n')}\n${bind.join('\n')}\n}`;
}

const BASE_CSS = `
@property --sd-a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
.sd { position: relative; margin: 0; width: 100%; max-width: 480px; font-family: Inter, sans-serif; color: #F2EEE7; isolation: isolate; }
.sd::before { content: ''; position: absolute; inset: -12% -10% -8% -10%; z-index: -1; pointer-events: none; background: radial-gradient(ellipse 55% 50% at 55% 45%, color-mix(in srgb, var(--sd-acc) 20%, transparent) 0%, transparent 70%); filter: blur(8px); }
.sd-frame { position: relative; border-radius: 21px; padding: 1px; background: rgba(242,238,231,0.1); }
.sd-card { border-radius: 20px; background: linear-gradient(180deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.02) 100%), #121211; box-shadow: 0 24px 64px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06); overflow: hidden; }
.sd-bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 20px; border-bottom: 1px solid rgba(242,238,231,0.08); background: rgba(255,255,255,0.02); }
.sd-title { margin: 0; font-size: 13px; font-weight: 700; line-height: 1.35; color: rgba(242,238,231,0.86); }
.sd-status { flex-shrink: 0; display: inline-flex; align-items: center; gap: 8px; height: 26px; padding: 0 10px 0 9px; border-radius: 999px; border: 1px solid rgba(242,238,231,0.12); font-size: 11.5px; font-weight: 700; color: rgba(242,238,231,0.82); }
.sd-status-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--sd-acc); box-shadow: 0 0 0 3px color-mix(in srgb, var(--sd-acc) 25%, transparent); }
.sd-status-words { display: inline-grid; min-width: 7.5em; height: 16px; overflow: hidden; }
.sd-st { grid-area: 1 / 1; line-height: 16px; white-space: nowrap; opacity: 0; }
.sd-st-done { opacity: 1; color: #F2EEE7; }
.sd-body { padding: 18px 20px 20px; display: grid; gap: 14px; background-image: radial-gradient(rgba(242,238,231,0.05) 1px, transparent 1px); background-size: 16px 16px; background-position: -8px -8px; }
.sd-in { position: relative; padding-bottom: 14px; border-bottom: 1px dashed rgba(242,238,231,0.12); }
.sd-in-chips { list-style: none; margin: 6px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.sd-in-chip { display: inline-flex; align-items: center; min-height: 26px; padding: 0 10px; border-radius: 999px; background: rgba(242,238,231,0.06); border: 1px solid rgba(242,238,231,0.1); font-size: 12px; font-weight: 600; color: rgba(242,238,231,0.82); }
.sd-in-flow { position: absolute; left: 11px; bottom: -8px; display: flex; flex-direction: column; gap: 3px; }
.sd-in-flow i { width: 4px; height: 4px; border-radius: 50%; background: var(--sd-acc); opacity: 0.5; }
.sd-label { margin: 0 0 4px; font-size: 10.5px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(242,238,231,0.5); }
.sd-stages { list-style: none; margin: 0; padding: 0; display: grid; grid-auto-rows: 1fr; gap: 4px; }
.sd-stage { position: relative; display: grid; grid-template-columns: 24px minmax(0, 1fr); gap: 0 14px; align-items: start; padding: 10px 12px 10px 8px; margin: 0 -12px 0 -8px; }
.sd-act { position: absolute; inset: 0; border-radius: 12px; background: color-mix(in srgb, var(--sd-acc) 10%, transparent); border: 1px solid color-mix(in srgb, var(--sd-acc) 28%, transparent); opacity: 0; transform-origin: left center; pointer-events: none; }
.sd-seg { position: absolute; left: 19px; top: 31px; width: 2px; height: calc(100% + 4px); border-radius: 2px; background: rgba(242,238,231,0.1); }
.sd-seg-fill, .sd-tail-fill { position: absolute; inset: 0; border-radius: 2px; background: linear-gradient(180deg, color-mix(in srgb, var(--sd-acc) 45%, transparent), var(--sd-acc)); transform-origin: top; }
.sd-seg-head { position: absolute; left: 50%; top: 100%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #F2EEE7; box-shadow: 0 0 0 3px color-mix(in srgb, var(--sd-acc) 35%, transparent), 0 0 16px var(--sd-acc); opacity: 0; }
.sd-node { position: relative; z-index: 1; width: 24px; height: 24px; margin-top: 1px; border-radius: 50%; border: 2px solid rgba(242,238,231,0.22); background: #151514; display: grid; place-items: center; }
.sd-node-fill { width: 10px; height: 10px; border-radius: 50%; background: var(--sd-acc); }
.sd-node-ring { position: absolute; inset: -2px; border-radius: 50%; border: 2px solid var(--sd-acc); opacity: 0; }
.sd-stage-text { position: relative; display: grid; gap: 3px; }
.sd-stage-label { font-size: 15px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.3; color: #F2EEE7; }
.sd-stage-detail { font-size: 13px; line-height: 1.45; color: rgba(242,238,231,0.64); }
.sd-tail { display: block; width: 2px; height: 14px; margin: -10px 0 -4px 11px; position: relative; border-radius: 2px; background: rgba(242,238,231,0.1); }
.sd-result { border-radius: 14px; border: 1px solid color-mix(in srgb, var(--sd-acc) 70%, transparent); background-color: color-mix(in srgb, var(--sd-acc) 9%, transparent); padding: 14px 16px 16px; }
.sd-result-head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.sd-result-head .sd-in { position: relative; padding-bottom: 14px; border-bottom: 1px dashed rgba(242,238,231,0.12); }
.sd-in-chips { list-style: none; margin: 6px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.sd-in-chip { display: inline-flex; align-items: center; min-height: 26px; padding: 0 10px; border-radius: 999px; background: rgba(242,238,231,0.06); border: 1px solid rgba(242,238,231,0.1); font-size: 12px; font-weight: 600; color: rgba(242,238,231,0.82); }
.sd-in-flow { position: absolute; left: 11px; bottom: -8px; display: flex; flex-direction: column; gap: 3px; }
.sd-in-flow i { width: 4px; height: 4px; border-radius: 50%; background: var(--sd-acc); opacity: 0.5; }
.sd-label { margin: 0; color: var(--sd-acc); }
.sd-check { width: 22px; height: 22px; border-radius: 50%; background: var(--sd-acc); display: grid; place-items: center; flex-shrink: 0; }
.sd-check svg { width: 12px; height: 12px; }
.sd-check path { stroke-dasharray: 20; stroke-dashoffset: 0; }
.sd-result-text { margin: 0 0 12px; font-size: 15px; font-weight: 700; line-height: 1.4; letter-spacing: -0.005em; color: #F2EEE7; }
.sd-chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.sd-chip { display: inline-flex; align-items: center; min-height: 26px; padding: 0 10px; border-radius: 8px; border: 1px solid color-mix(in srgb, var(--sd-acc) 55%, transparent); background: rgba(255,255,255,0.04); font-size: 12px; font-weight: 600; color: #F2EEE7; }
@media (prefers-reduced-motion: no-preference) {
  .sd-frame { background: conic-gradient(from var(--sd-a), rgba(242,238,231,0.08) 0deg, rgba(242,238,231,0.08) 250deg, var(--sd-acc) 320deg, #F2EEE7 340deg, rgba(242,238,231,0.08) 360deg); animation: sd-spin 6s linear infinite, sd-float 7s ease-in-out infinite; }
  .sd-status-dot { animation: sd-dot 1.6s ease-in-out infinite; }
  .sd-in-chip { animation: sd-in-pulse 4s ease-in-out infinite; animation-delay: calc(var(--j) * 0.5s); }
  .sd-in-flow i { animation: sd-drop 1.2s ease-in infinite; }
  .sd-in-flow i:nth-child(2) { animation-delay: .2s; } .sd-in-flow i:nth-child(3) { animation-delay: .4s; }
  @keyframes sd-in-pulse { 0%, 70%, 100% { border-color: rgba(242,238,231,0.1); color: rgba(242,238,231,0.82); } 80% { border-color: color-mix(in srgb, var(--sd-acc) 70%, transparent); color: #F2EEE7; } }
  @keyframes sd-drop { 0% { opacity: 0; transform: translateY(-4px); } 50% { opacity: 1; } 100% { opacity: 0; transform: translateY(6px); } }
  @keyframes sd-spin { to { --sd-a: 360deg; } }
  @keyframes sd-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
  @keyframes sd-dot { 0%, 100% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--sd-acc) 25%, transparent); } 50% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--sd-acc) 0%, transparent); } }
}
@media (max-width: 768px) {
  .sd { max-width: none; }
  .sd-bar { padding: 12px 16px; }
  .sd-body { padding: 16px; }
}
`;

export default function ServiceDiagram({ diagram, accent, id }: { diagram: Diagram; accent: string; id: string }) {
  const n = Math.min(diagram.stages.length, 4);
  const stages = diagram.stages.slice(0, n);
  const outputs = diagram.output.items.slice(0, 5);
  const key = `${n}-${outputs.length}`;
  const capId = `sd-cap-${id}`;

  return (
    <figure className="sd" data-k={key} aria-labelledby={capId} style={{ ['--sd-acc' as string]: accent } as CSSProperties}>
      <div className="sd-frame">
        <div className="sd-card">
          <figcaption className="sd-bar">
            <span id={capId} className="sd-title">{diagram.title}</span>
            <span className="sd-status" aria-hidden="true">
              <span className="sd-status-dot" />
              <span className="sd-status-words">
                {stages.map((s, i) => (
                  <span key={s.status + i} className={`sd-st sd-st-${i}`}>{s.status}</span>
                ))}
                <span className="sd-st sd-st-done">{diagram.done}</span>
              </span>
            </span>
          </figcaption>
          <div className="sd-body">
            <div className="sd-in">
              <p className="sd-label">{diagram.input.label}</p>
              <ul className="sd-in-chips">
                {diagram.input.items.slice(0, 4).map((item, j) => (
                  <li key={item} className="sd-in-chip" style={{ ['--j' as string]: j } as CSSProperties}>{item}</li>
                ))}
              </ul>
              <span className="sd-in-flow" aria-hidden="true"><i /><i /><i /></span>
            </div>
            <div>
              <p className="sd-label">What we do</p>
              <ol className="sd-stages">
                {stages.map((s, i) => (
                  <li key={s.label} className={`sd-stage sd-s${i}`}>
                    <span className="sd-act" aria-hidden="true" />
                    {i < stages.length - 1 ? (
                      <span className="sd-seg" aria-hidden="true">
                        <span className="sd-seg-fill" />
                        <span className="sd-seg-head" />
                      </span>
                    ) : null}
                    <span className="sd-node" aria-hidden="true">
                      <span className="sd-node-fill" />
                      <span className="sd-node-ring" />
                    </span>
                    <span className="sd-stage-text">
                      <span className="sd-stage-label">{s.label}</span>
                      <span className="sd-stage-detail">{s.detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <span className="sd-tail" aria-hidden="true"><span className="sd-tail-fill" /></span>
            <div className="sd-result">
              <div className="sd-result-head">
                <span className="sd-check" aria-hidden="true">
                  <svg viewBox="0 0 12 12" fill="none"><path d="M2.5 6.2l2.3 2.3L9.5 3.6" stroke="#0C0C0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <p className="sd-label">What you get</p>
              </div>
              <p className="sd-result-text">{diagram.result}</p>
              <ul className="sd-chips">
                {outputs.map((item, j) => (
                  <li key={item} className={`sd-chip sd-o${j}`}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <style>{BASE_CSS + keyframes(n, outputs.length)}</style>
    </figure>
  );
}
