/**
 * Hero motion graphic for a service page: how the work moves, from what you
 * send to what you get, drawn in HTML and CSS.
 *
 * Why not the old product mocks: those were client-only (ssr: false),
 * framer-motion driven, hidden on phones and aria-hidden, so neither crawlers
 * nor screen readers ever saw a word of them. This one is a server-renderable
 * <figure> with a caption and an ordered list of real steps in the first HTML
 * response. Only the moving parts (rail, nodes, status ticker) are
 * aria-hidden. The motion is pure CSS keyframes (transform and opacity, plus
 * colour on a few chips), so it costs no JavaScript and cannot cause a
 * hydration mismatch. With prefers-reduced-motion it shows the finished state
 * and holds it.
 *
 * Timing: one run is CYCLE seconds. The rail fills from the first step to the
 * last, each step lights as the rail reaches it, then the outputs light, then
 * everything resets together. Rows are equal height (grid-auto-rows: 1fr), so
 * each rail segment spans exactly one row plus the gap, and a step lights
 * as its incoming segment finishes filling.
 */
import type { CSSProperties } from 'react';
import type { Diagram } from './diagrams';

const CYCLE = 10; // seconds
const RAIL_START = 6; // % of the cycle
const RAIL_END = 62;
const OUT_START = 70;
const OUT_STEP = 3;
const RESET = 93;

const pct = (n: number) => `${Math.round(n * 10) / 10}%`;

/** Keyframes for a diagram with `n` stages and `m` outputs. Names carry n and m, so two diagrams never collide. */
function keyframes(n: number, m: number, k: number): string {
  const id = `${n}-${m}-${k}`;
  const span = n > 1 ? (RAIL_END - RAIL_START) / (n - 1) : 0;
  const on = (i: number) => RAIL_START + i * span;
  const rules: string[] = [];

  for (let i = 0; i < n; i++) {
    const a = on(i);
    const next = i < n - 1 ? on(i + 1) : OUT_START;
    rules.push(`@keyframes sd-lit-${id}-${i} { 0%, ${pct(Math.max(a - 0.1, 0))} { opacity: 0.38; } ${pct(a + 2)}, ${pct(RESET)} { opacity: 1; } 99%, 100% { opacity: 0.38; } }`);
    rules.push(`@keyframes sd-node-${id}-${i} { 0%, ${pct(Math.max(a - 0.1, 0))} { transform: scale(0); } ${pct(a + 2)}, ${pct(RESET)} { transform: scale(1); } 99%, 100% { transform: scale(0); } }`);
    rules.push(`@keyframes sd-ring-${id}-${i} { 0%, ${pct(Math.max(a - 0.1, 0))} { transform: scale(0.6); opacity: 0; } ${pct(a + 1)} { transform: scale(1); opacity: 0.7; } ${pct(a + 9)}, 100% { transform: scale(2.4); opacity: 0; } }`);
    if (i < n - 1) {
      rules.push(`@keyframes sd-seg-${id}-${i} { 0%, ${pct(a)} { transform: scaleY(0); opacity: 1; } ${pct(next)}, ${pct(RESET)} { transform: scaleY(1); opacity: 1; } 98% { transform: scaleY(1); opacity: 0; } 100% { transform: scaleY(0); opacity: 0; } }`);
      rules.push(`@keyframes sd-head-${id}-${i} { 0%, ${pct(a)} { top: 0%; opacity: 0; } ${pct(a + 0.8)} { opacity: 1; } ${pct(next - 0.8)} { opacity: 1; } ${pct(next)}, 100% { top: 100%; opacity: 0; } }`);
    }
    rules.push(`@keyframes sd-prog-${id}-${i} { 0%, ${pct(a)} { transform: scaleX(0); } ${pct(next - 1)}, ${pct(RESET)} { transform: scaleX(1); } 99%, 100% { transform: scaleX(0); } }`);
    const from = i === 0 ? 0 : a;
    rules.push(`@keyframes sd-st-${id}-${i} { 0% { opacity: ${i === 0 ? 1 : 0}; } ${pct(Math.max(from, 0.1))} { opacity: ${i === 0 ? 1 : 0}; transform: translateY(${i === 0 ? 0 : 6}px); } ${pct(from + 1.5)}, ${pct(next - 1)} { opacity: 1; transform: translateY(0); } ${pct(next + 0.5)}, 100% { opacity: 0; transform: translateY(-6px); } }`);
  }
  rules.push(`@keyframes sd-st-done-${id} { 0%, ${pct(OUT_START - 0.5)} { opacity: 0; transform: translateY(6px); } ${pct(OUT_START + 1)}, ${pct(RESET)} { opacity: 1; transform: translateY(0); } 97%, 100% { opacity: 0; transform: translateY(-6px); } }`);
  for (let j = 0; j < m; j++) {
    const a = OUT_START + j * OUT_STEP;
    rules.push(`@keyframes sd-out-${id}-${j} { 0%, ${pct(a)} { color: rgba(242,238,231,0.5); border-color: rgba(242,238,231,0.12); background-color: rgba(255,255,255,0.03); } ${pct(a + 1)} { transform: scale(1.08); } ${pct(a + 2.5)}, ${pct(RESET)} { transform: scale(1); color: #F2EEE7; border-color: var(--sd-acc); background-color: color-mix(in srgb, var(--sd-acc) 16%, transparent); box-shadow: 0 0 18px color-mix(in srgb, var(--sd-acc) 30%, transparent); } 99%, 100% { color: rgba(242,238,231,0.5); border-color: rgba(242,238,231,0.12); background-color: rgba(255,255,255,0.03); } }`);
  }

  // Inputs light one by one before the rail starts, then settle.
  for (let j = 0; j < k; j++) {
    const a = 0.5 + j * 1.6;
    rules.push(`@keyframes sd-in-${id}-${j} { 0%, ${pct(a)} { border-color: rgba(242,238,231,0.12); color: rgba(242,238,231,0.78); transform: translateY(0); } ${pct(a + 1)} { border-color: var(--sd-acc); color: #F2EEE7; transform: translateY(-2px); } ${pct(RAIL_START + 4)} { border-color: color-mix(in srgb, var(--sd-acc) 45%, transparent); color: #F2EEE7; transform: translateY(0); } ${pct(RESET)} { border-color: color-mix(in srgb, var(--sd-acc) 45%, transparent); color: #F2EEE7; } 99%, 100% { border-color: rgba(242,238,231,0.12); color: rgba(242,238,231,0.78); } }`);
  }

  const bind: string[] = [];
  const anim = (name: string) => `animation: ${name} ${CYCLE}s linear infinite both;`;
  for (let i = 0; i < n; i++) {
    bind.push(`.sd[data-k="${id}"] .sd-s${i} .sd-stage-text { ${anim(`sd-lit-${id}-${i}`)} }`);
    bind.push(`.sd[data-k="${id}"] .sd-s${i} .sd-node-fill { ${anim(`sd-node-${id}-${i}`)} }`);
    bind.push(`.sd[data-k="${id}"] .sd-s${i} .sd-node-ring { ${anim(`sd-ring-${id}-${i}`)} }`);
    if (i < n - 1) {
      bind.push(`.sd[data-k="${id}"] .sd-s${i} .sd-seg-fill { ${anim(`sd-seg-${id}-${i}`)} }`);
      bind.push(`.sd[data-k="${id}"] .sd-s${i} .sd-seg-head { ${anim(`sd-head-${id}-${i}`)} }`);
    }
    bind.push(`.sd[data-k="${id}"] .sd-s${i} .sd-prog-fill { ${anim(`sd-prog-${id}-${i}`)} }`);
    bind.push(`.sd[data-k="${id}"] .sd-st-${i} { ${anim(`sd-st-${id}-${i}`)} }`);
  }
  bind.push(`.sd[data-k="${id}"] .sd-st-done { ${anim(`sd-st-done-${id}`)} }`);
  for (let j = 0; j < m; j++) bind.push(`.sd[data-k="${id}"] .sd-o${j} { ${anim(`sd-out-${id}-${j}`)} }`);
  for (let j = 0; j < k; j++) bind.push(`.sd[data-k="${id}"] .sd-i${j} { ${anim(`sd-in-${id}-${j}`)} }`);

  return `@media (prefers-reduced-motion: no-preference) {\n${rules.join('\n')}\n${bind.join('\n')}\n}`;
}

const BASE_CSS = `
@property --sd-a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
.sd-frame { position: relative; border-radius: 21px; padding: 1px; background: rgba(242,238,231,0.1); }
.sd-frame > .sd-card { border: 0; border-radius: 20px; }
@media (prefers-reduced-motion: no-preference) {
  .sd-frame { background: conic-gradient(from var(--sd-a), rgba(242,238,231,0.08) 0deg, rgba(242,238,231,0.08) 250deg, var(--sd-acc) 320deg, #F2EEE7 340deg, rgba(242,238,231,0.08) 360deg); animation: sd-spin 6s linear infinite, sd-float 7s ease-in-out infinite; }
  .sd-status-dot { animation: sd-dot 1.6s ease-in-out infinite; }
  @keyframes sd-spin { to { --sd-a: 360deg; } }
  @keyframes sd-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
  @keyframes sd-dot { 0%, 100% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--sd-acc) 25%, transparent); } 50% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--sd-acc) 0%, transparent); } }
}
.sd { position: relative; margin: 0; width: 100%; max-width: 480px; font-family: Inter, sans-serif; color: #F2EEE7; isolation: isolate; }
.sd::before { content: ''; position: absolute; inset: -12% -10% -8% -10%; z-index: -1; pointer-events: none; background: radial-gradient(ellipse 55% 50% at 55% 45%, color-mix(in srgb, var(--sd-acc) 22%, transparent) 0%, transparent 70%); filter: blur(8px); }
.sd-card { border-radius: 20px; border: 1px solid rgba(242,238,231,0.12); background: linear-gradient(180deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.02) 100%), #121211; box-shadow: 0 24px 64px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06); overflow: hidden; }
.sd-bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 20px; border-bottom: 1px solid rgba(242,238,231,0.08); background: rgba(255,255,255,0.02); }
.sd-title { margin: 0; font-size: 13px; font-weight: 700; letter-spacing: -0.005em; line-height: 1.35; color: rgba(242,238,231,0.86); }
.sd-status { position: relative; flex-shrink: 0; display: inline-flex; align-items: center; gap: 8px; height: 26px; padding: 0 10px 0 9px; border-radius: 999px; border: 1px solid rgba(242,238,231,0.12); font-size: 11.5px; font-weight: 700; color: rgba(242,238,231,0.82); }
.sd-status-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--sd-acc); box-shadow: 0 0 0 3px color-mix(in srgb, var(--sd-acc) 25%, transparent); }
.sd-status-words { position: relative; display: inline-grid; min-width: 7.5em; height: 16px; overflow: hidden; }
.sd-st { grid-area: 1 / 1; line-height: 16px; white-space: nowrap; opacity: 0; }
.sd-st-done { opacity: 1; color: #F2EEE7; }
.sd-body { padding: 18px 20px 20px; display: grid; gap: 16px; background-image: radial-gradient(rgba(242,238,231,0.05) 1px, transparent 1px); background-size: 16px 16px; background-position: -8px -8px; }
.sd-io-label { margin: 0 0 8px; font-size: 10.5px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(242,238,231,0.5); }
.sd-chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.sd-chip { position: relative; display: inline-flex; align-items: center; min-height: 28px; padding: 0 11px; border-radius: 8px; border: 1px solid rgba(242,238,231,0.12); background: rgba(255,255,255,0.03); font-size: 12.5px; font-weight: 600; color: rgba(242,238,231,0.78); }
.sd-out .sd-chip { color: #F2EEE7; border-color: var(--sd-acc); background-color: color-mix(in srgb, var(--sd-acc) 16%, transparent); }
.sd-flow { position: relative; }
/* One rail segment per step, from this node's centre to the next one's. */
.sd-seg { position: absolute; left: 11px; top: 21px; width: 2px; height: calc(100% + 6px); border-radius: 2px; background: rgba(242,238,231,0.1); }
.sd-seg-fill { position: absolute; inset: 0; border-radius: 2px; background: linear-gradient(180deg, color-mix(in srgb, var(--sd-acc) 45%, transparent), var(--sd-acc)); transform-origin: top; }
.sd-seg-head { position: absolute; left: 50%; top: 100%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #F2EEE7; box-shadow: 0 0 0 3px color-mix(in srgb, var(--sd-acc) 35%, transparent), 0 0 16px var(--sd-acc); opacity: 0; }
.sd-stages { list-style: none; margin: 0; padding: 0; display: grid; grid-auto-rows: 1fr; gap: 6px; }
.sd-stage { position: relative; display: grid; grid-template-columns: 24px minmax(0, 1fr); gap: 0 14px; align-items: start; padding: 8px 0; }
.sd-node { position: relative; z-index: 1; width: 24px; height: 24px; margin-top: 1px; border-radius: 50%; border: 2px solid rgba(242,238,231,0.22); background: #151514; display: grid; place-items: center; }
.sd-node-fill { width: 10px; height: 10px; border-radius: 50%; background: var(--sd-acc); }
.sd-node-ring { position: absolute; inset: -2px; border-radius: 50%; border: 2px solid var(--sd-acc); opacity: 0; }
.sd-stage-text { display: grid; gap: 3px; }
.sd-stage-label { font-size: 15px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.3; color: #F2EEE7; }
.sd-stage-detail { font-size: 13px; line-height: 1.45; color: rgba(242,238,231,0.62); }
.sd-prog { display: block; height: 2px; margin-top: 8px; border-radius: 2px; background: rgba(242,238,231,0.08); overflow: hidden; }
.sd-prog-fill { display: block; height: 100%; background: var(--sd-acc); transform-origin: left; }
@media (max-width: 768px) {
  .sd { max-width: none; }
  .sd-bar { padding: 12px 16px; }
  .sd-body { padding: 16px; }
  .sd-status-words { min-width: 6.5em; }
}
`;

export default function ServiceDiagram({ diagram, accent, id }: { diagram: Diagram; accent: string; id: string }) {
  const n = Math.min(diagram.stages.length, 5);
  const stages = diagram.stages.slice(0, n);
  const outputs = diagram.output.items.slice(0, 6);
  const inputs = diagram.input.items.slice(0, 6);
  const key = `${n}-${outputs.length}-${inputs.length}`;
  const capId = `sd-cap-${id}`;

  return (
    <figure
      className="sd"
      data-k={key}
      aria-labelledby={capId}
      style={{ ['--sd-acc' as string]: accent } as CSSProperties}
    >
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
          <div className="sd-io sd-in">
            <p className="sd-io-label">{diagram.input.label}</p>
            <ul className="sd-chips">
              {inputs.map((item, j) => (
                <li key={item} className={`sd-chip sd-i${j}`}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="sd-flow">
            <ol className="sd-stages">
              {stages.map((s, i) => (
                <li key={s.label} className={`sd-stage sd-s${i}`}>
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
                    <span className="sd-prog" aria-hidden="true"><span className="sd-prog-fill" /></span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="sd-io sd-out">
            <p className="sd-io-label">{diagram.output.label}</p>
            <ul className="sd-chips">
              {outputs.map((item, j) => (
                <li key={item} className={`sd-chip sd-o${j}`}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      </div>
      <style>{BASE_CSS + keyframes(n, outputs.length, inputs.length)}</style>
    </figure>
  );
}
