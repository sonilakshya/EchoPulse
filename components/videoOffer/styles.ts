/**
 * Styles for the video offer pages, layered on the funnel system (fn-*).
 * House tokens only: cream #F2EEE7, paper #F8F5EF, ink #0C0C0B, one orange
 * #E8541A (#C9440F for small orange text on cream). No gradients, no blur,
 * no emoji. Phone first: 16 to 24px gutters, 44px tap targets, one column
 * under 768px, no horizontal page scroll.
 */
const O = '#E8541A';
const O_TEXT = '#C9440F';
const INK = '#0C0C0B';
const CREAM = '#F2EEE7';
const PAPER = '#F8F5EF';
const TEXT = '#3E3D3A';
const MUTED = '#6E6B63';
const LINE = 'rgba(12,12,11,0.12)';

export const VO_CSS = `
.vo { overflow-x: clip; }
.vo-o { color: ${O}; }
.fn-ink .vo-o { color: ${O}; }
.vo-wide { max-width: 1360px; }
.vo-sec { padding: 120px 0; position: relative; scroll-margin-top: 88px; }
.vo-sec-tight { padding: 72px 0; }
.vo-head { max-width: 780px; margin-bottom: 56px; }
.vo-head .fn-lead { margin-top: 18px; }
.vo-tick { color: ${O}; flex-shrink: 0; margin-top: 4px; }
.vo-cross { color: #A8A49B; flex-shrink: 0; margin-top: 5px; }
.vo-arrow { display: inline-block; transition: transform .2s; }
.vo-small { margin: 20px 0 0; font-size: 14px; line-height: 1.55; color: ${MUTED}; }
.vo-pill { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px; background: ${O}; color: #fff; font-size: 13px; font-weight: 700; line-height: 1.2; white-space: nowrap; }
.vo-dots { display: inline-flex; gap: 5px; }
.vo-dots i { width: 8px; height: 8px; border-radius: 50%; background: rgba(12,12,11,0.16); }
.vo-ico { display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 14px; background: rgba(232,84,26,0.1); color: ${O_TEXT}; flex-shrink: 0; }
.vo-ico-o { background: ${O}; color: #fff; }
.vo-more { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-size: 15px; font-weight: 700; color: ${INK}; text-decoration: underline; text-decoration-color: ${O}; text-underline-offset: 4px; }
.fn-ink .vo-more { color: ${CREAM}; }
.vo-more:focus-visible, .vo-li:focus-visible, .vo-links-a:focus-visible, .vo-result:focus-visible { outline: 3px solid ${O}; outline-offset: 3px; }

/* Buttons */
.vo-btn-ghost { display: inline-flex; align-items: center; justify-content: center; min-height: 56px; padding: 0 28px; border-radius: 999px; border: 1.5px solid ${INK}; background: transparent; color: ${INK}; font: 700 16px/1 Inter, sans-serif; text-decoration: none; white-space: nowrap; touch-action: manipulation; transition: background .15s, color .15s; }
.vo-btn-ghost:focus-visible { outline: 3px solid ${O}; outline-offset: 3px; }
.vo-btn-light { border-color: rgba(242,238,231,0.5); color: ${CREAM}; }
@media (hover: hover) and (pointer: fine) {
  .vo-btn-ghost:hover { background: ${INK}; color: ${CREAM}; }
  .vo-btn-light:hover { background: ${CREAM}; color: ${INK}; border-color: ${CREAM}; }
  .vo-more:hover .vo-arrow, .vo-result:hover .vo-arrow, .vo-links-a:hover .vo-arrow { transform: translateX(3px); }
}

/* ---------------- Hero ---------------- */
.vo-hero { background: ${CREAM}; padding: 120px 0 88px; }
.vo-hero-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 64px; align-items: center; }
.vo-crumbs ol { list-style: none; display: flex; flex-wrap: wrap; gap: 0 8px; margin: 0 0 20px; padding: 0; font-size: 14px; color: ${MUTED}; }
.vo-crumbs li { display: inline-flex; align-items: center; gap: 8px; }
.vo-crumbs li + li::before { content: '/'; color: rgba(12,12,11,0.3); }
.vo-crumbs a { color: ${TEXT}; text-decoration: underline; text-decoration-color: rgba(12,12,11,0.25); text-underline-offset: 3px; display: inline-flex; align-items: center; min-height: 44px; }
.vo-crumbs a:hover { text-decoration-color: ${O}; }
.vo-h1 { font-size: clamp(38px, 3.7vw, 54px); line-height: 1.02; letter-spacing: -0.04em; margin: 0; }
.vo-lede { margin: 22px 0 0; font-size: 18px; line-height: 1.6; color: ${TEXT}; max-width: 54ch; }
.vo-asks { display: flex; flex-wrap: wrap; gap: 12px 16px; margin-top: 28px; }
.vo-chips { list-style: none; margin: 24px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px 24px; max-width: 560px; }
.vo-chips li { display: flex; gap: 8px; font-size: 15px; font-weight: 600; line-height: 1.4; color: ${TEXT}; }
.vo-chips .vo-tick { margin-top: 3px; }
.vo-by { display: flex; align-items: center; gap: 14px; margin-top: 28px; padding-top: 20px; border-top: 1px solid ${LINE}; max-width: 520px; }
.vo-by-img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
.vo-by p { margin: 0; font-size: 14px; line-height: 1.5; color: ${MUTED}; }
.vo-by a { color: ${INK}; font-weight: 700; text-decoration: underline; text-decoration-color: ${O}; text-underline-offset: 3px; display: inline-block; padding: 12px 0; margin: -12px 0; }
.vo-hero-visual { min-width: 0; }
.vo-hero-course { grid-template-columns: minmax(0, 5fr) minmax(0, 6.6fr); gap: 56px; }

/* YouTube month board */
.vo-board { margin: 0; position: relative; padding: 22px; border-radius: 28px; background: rgba(255,255,255,0.62); border: 1.5px solid ${LINE}; box-shadow: 0 30px 60px -30px rgba(12,12,11,0.25); }
.vo-board-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; }
.vo-board-title { font-size: 15px; font-weight: 800; letter-spacing: -0.01em; color: ${INK}; }
.vo-board-stage { position: relative; padding-right: 196px; }
.vo-yt { background: ${INK}; border-radius: 18px; overflow: hidden; box-shadow: 0 18px 40px -18px rgba(232,84,26,0.45); }
.vo-yt-bar { display: flex; align-items: center; gap: 12px; padding: 10px 14px; }
.vo-yt-bar .vo-dots i { background: rgba(242,238,231,0.22); }
.vo-yt-url { margin-left: auto; font-size: 12px; font-weight: 700; color: rgba(242,238,231,0.62); padding: 4px 10px; border-radius: 999px; background: rgba(242,238,231,0.08); }
.vo-yt-screen { position: relative; aspect-ratio: 16 / 9; background: #000; }
.vo-yt-controls { position: absolute; left: 0; right: 0; bottom: 0; padding: 10px 14px; display: flex; align-items: center; gap: 12px; background: rgba(0,0,0,0.45); pointer-events: none; }
.vo-yt-track { position: relative; flex: 1; height: 4px; border-radius: 4px; background: rgba(255,255,255,0.3); }
.vo-yt-track i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 4px; background: ${O}; }
.vo-yt-track b { position: absolute; top: -1px; width: 2px; height: 6px; background: rgba(0,0,0,0.6); }
.vo-yt-time { font-size: 12px; font-weight: 700; color: #fff; font-variant-numeric: tabular-nums; }
.vo-yt-info { display: flex; gap: 12px; align-items: center; padding: 14px; color: ${CREAM}; }
.vo-yt-info strong { display: block; font-size: 15px; font-weight: 800; line-height: 1.3; }
.vo-yt-info span span { display: block; font-size: 13px; line-height: 1.4; color: rgba(242,238,231,0.6); margin-top: 2px; }
.vo-yt-avatar { width: 36px; height: 36px; border-radius: 50%; background: ${O}; color: #fff; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }

/* Stage: click-to-play facade shared by every long player */
.vo-stage { position: relative; aspect-ratio: 16 / 9; background: #000; border-radius: 16px; overflow: hidden; }
.vo-stage-btn, .vo-stage-media { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; padding: 0; margin: 0; display: block; background: #000; }
.vo-stage-btn { cursor: pointer; }
.vo-stage-btn img { width: 100%; height: 100%; object-fit: cover; display: block; transition: opacity .2s; }
.vo-stage-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 76px; height: 76px; border-radius: 50%; background: ${O}; color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 12px 32px rgba(0,0,0,0.35); transition: transform .2s; }
.vo-stage-play svg { margin-left: 4px; }
.vo-stage-btn:focus-visible { outline: 3px solid ${O}; outline-offset: -3px; }
@media (hover: hover) and (pointer: fine) { .vo-stage-btn:hover .vo-stage-play { transform: translate(-50%, -50%) scale(1.06); } }
.vo-yt-screen .vo-stage-play { width: 60px; height: 60px; }

/* Shorts */
.vo-short { position: relative; display: block; width: 100%; aspect-ratio: 9 / 16; padding: 0; border: 0; border-radius: 16px; overflow: hidden; background: #1A1917; cursor: pointer; touch-action: manipulation; color: #fff; font: inherit; text-align: left; }
.vo-short img, .vo-short video { pointer-events: none; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.vo-short video { opacity: 0; transition: opacity .2s; }
.vo-short.is-playing video { opacity: 1; }
.vo-short-play { position: absolute; right: 10px; top: 10px; width: 34px; height: 34px; border-radius: 50%; background: rgba(12,12,11,0.72); display: flex; align-items: center; justify-content: center; transition: opacity .2s; }
.vo-short-play svg { margin-left: 2px; }
.vo-short.is-playing .vo-short-play { opacity: 0; }
.vo-short-cap { position: absolute; left: 8px; right: 8px; bottom: 8px; padding: 6px 10px; border-radius: 10px; background: rgba(12,12,11,0.78); font-size: 12px; font-weight: 700; line-height: 1.3; }
.vo-short:focus-visible { outline: 3px solid ${O}; outline-offset: 3px; }

.vo-fan { position: absolute; right: -14px; top: 26px; width: 214px; height: 360px; }
.vo-fan .vo-short { position: absolute; width: 132px; box-shadow: 0 20px 40px -12px rgba(12,12,11,0.45); border: 3px solid #fff; }
.vo-fan .vo-short-cap { display: none; }
.vo-fan-0 { left: 4px; top: 40px; transform: rotate(-7deg); z-index: 1; }
.vo-fan-1 { left: 44px; top: 6px; transform: rotate(0deg); z-index: 3; }
.vo-fan-2 { left: 86px; top: 58px; transform: rotate(7deg); z-index: 2; }
.vo-fan-tag { position: absolute; left: 30px; top: -22px; z-index: 4; padding: 6px 12px; border-radius: 999px; background: ${INK}; color: ${CREAM}; font-size: 12px; font-weight: 700; white-space: nowrap; }

.vo-thumbs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 16px; }
.vo-thumb { position: relative; aspect-ratio: 16 / 9; border-radius: 12px; overflow: hidden; background: ${INK}; display: grid; grid-template-columns: 58% 42%; }
.vo-thumb-txt { align-self: center; padding: 0 10px; font-size: clamp(13px, 1.15vw, 17px); font-weight: 900; letter-spacing: -0.03em; line-height: 1; color: #fff; }
.vo-thumb-txt em { font-style: normal; color: ${O}; display: block; }
.vo-thumb img { width: 100%; height: 100%; object-fit: cover; object-position: center 25%; display: block; }
.vo-thumb-n { position: absolute; left: 8px; top: 6px; font-size: 9px; font-weight: 700; color: rgba(242,238,231,0.55); }

.vo-tally { list-style: none; margin: 16px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.vo-tally li { padding: 14px 14px 12px; border-radius: 14px; background: #fff; border: 1px solid ${LINE}; display: grid; grid-template-columns: auto 1fr; align-items: baseline; column-gap: 8px; }
.vo-tally strong { font-size: 34px; font-weight: 900; letter-spacing: -0.04em; line-height: 1; color: ${INK}; }
.vo-tally-l { font-size: 13px; font-weight: 700; color: ${MUTED}; }
.vo-cells { grid-column: 1 / -1; display: grid; gap: 3px; margin-top: 10px; }
.vo-cells i { height: 6px; border-radius: 2px; background: ${O}; }
.vo-cells-5 { grid-template-columns: repeat(5, 1fr); }
.vo-cells-20 { grid-template-columns: repeat(10, 1fr); }

/* Course flow */
.vo-flow { margin: 0; display: grid; grid-template-columns: minmax(0, 0.92fr) 112px minmax(0, 1.3fr); align-items: center; }
.vo-flow-label { margin: 0 0 12px; font-size: 13px; font-weight: 800; color: ${MUTED}; }
.vo-raw ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.vo-raw li { display: grid; grid-template-columns: 34px minmax(0, 1fr); column-gap: 10px; align-items: center; padding: 12px; border-radius: 14px; background: rgba(255,255,255,0.62); border: 1.5px dashed rgba(12,12,11,0.2); }
.vo-raw li:nth-child(2) { transform: translateX(10px) rotate(1.5deg); }
.vo-raw li:nth-child(3) { transform: translateX(-6px) rotate(-1.2deg); }
.vo-raw-ico { grid-row: span 2; width: 34px; height: 34px; border-radius: 10px; background: #E9E3D8; color: ${TEXT}; display: inline-flex; align-items: center; justify-content: center; }
.vo-raw-name { font-size: 14px; font-weight: 700; color: ${INK}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.vo-raw-meta { font-size: 12px; font-weight: 600; color: ${MUTED}; font-variant-numeric: tabular-nums; }
.vo-raw-foot { margin: 14px 0 0; font-size: 13px; font-weight: 700; color: ${MUTED}; }
.vo-pipe { position: relative; height: 40px; }
.vo-pipe svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.vo-pipe path { fill: none; stroke: ${O}; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.vo-pipe path:first-child { stroke-dasharray: 2 7; }
.vo-pipe span { position: absolute; left: 50%; top: -40px; transform: translateX(-50%); width: 100px; text-align: center; font-size: 11px; font-weight: 800; line-height: 1.25; color: ${O_TEXT}; }
.vo-course { border-radius: 22px; background: ${INK}; color: ${CREAM}; padding: 16px; box-shadow: 0 30px 60px -24px rgba(232,84,26,0.5); }
.vo-course-bar { display: flex; align-items: center; gap: 10px; }
.vo-course-bar .vo-dots i { background: rgba(242,238,231,0.22); }
.vo-course-name { font-size: 14px; font-weight: 800; }
.vo-course-live { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 999px; background: rgba(232,84,26,0.16); color: #FFB08F; font-size: 12px; font-weight: 800; }
.vo-plats { display: flex; flex-wrap: wrap; gap: 6px; margin: 14px 0 12px; }
.vo-plats span { padding: 5px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; color: rgba(242,238,231,0.6); border: 1px solid rgba(242,238,231,0.16); }
.vo-plats span.is-on { background: ${CREAM}; color: ${INK}; border-color: ${CREAM}; }
.vo-mods { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.vo-mods li { display: grid; grid-template-columns: 52px minmax(0, 1fr) auto 22px; align-items: center; gap: 10px; padding: 6px 8px 6px 6px; border-radius: 12px; background: rgba(242,238,231,0.05); }
.vo-mods li img { width: 52px; height: 30px; border-radius: 6px; object-fit: cover; object-position: center 25%; display: block; }
.vo-mods li.is-welcome { background: rgba(232,84,26,0.16); }
.vo-mod-t { font-size: 13.5px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.vo-mod-d { font-size: 12px; font-weight: 600; color: rgba(242,238,231,0.55); font-variant-numeric: tabular-nums; }
.vo-mod-ok { width: 22px; height: 22px; border-radius: 50%; background: ${O}; color: #fff; display: inline-flex; align-items: center; justify-content: center; }
.vo-mod-pdf { width: 52px; height: 30px; border-radius: 6px; background: ${CREAM}; color: ${INK}; display: inline-flex; align-items: center; justify-content: center; }
.vo-course-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(242,238,231,0.12); font-size: 13px; font-weight: 700; color: rgba(242,238,231,0.7); }

/* ---------------- Answer ---------------- */
.vo-answer-sec { padding: 88px 0; }
.vo-answer-grid { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 56px; align-items: center; }
.vo-answer { padding: 36px 40px; border-radius: 20px; background: #fff; border: 1px solid ${LINE}; border-left: 4px solid ${O}; }
.vo .vo-answer-q { margin: 0 0 14px; font-size: 24px; font-weight: 900; letter-spacing: -0.025em; line-height: 1.25; color: ${INK}; }
.vo-answer p { margin: 0; font-size: 18px; line-height: 1.65; color: ${TEXT}; }
.vo-facts { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 24px; }
.vo-facts li { border-top: 2px solid ${INK}; padding-top: 14px; }
.vo-facts strong { display: block; white-space: nowrap; font-size: clamp(30px, 2.9vw, 44px); font-weight: 900; letter-spacing: -0.045em; line-height: 1; color: ${INK}; }
.vo-facts li:first-child strong { color: ${O}; }
.vo-facts span { display: block; margin-top: 8px; font-size: 15px; line-height: 1.45; color: ${MUTED}; }

/* ---------------- Real work ---------------- */
.vo-work .fn-lead { color: rgba(242,238,231,0.72); }
.vo-tube { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.vo-tube .vo-stage { border-radius: 20px; box-shadow: 0 30px 80px -30px rgba(232,84,26,0.45); }
.vo-tube-meta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 24px; }
.vo-lesson-title { margin: 0; font-size: 19px; font-weight: 800; letter-spacing: -0.015em; color: ${CREAM}; }
.vo-lesson-kind { margin: 4px 0 0; font-size: 14px; color: rgba(242,238,231,0.6); }
.vo-tube-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.vo-tube-chips button { min-height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid rgba(242,238,231,0.22); background: transparent; color: ${CREAM}; font: 700 14px/1 Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.vo-tube-chips button.is-on { background: ${CREAM}; color: ${INK}; border-color: ${CREAM}; }
.vo-tube-chips button:focus-visible, .vo-lesson-list button:focus-visible { outline: 3px solid ${O}; outline-offset: 3px; }
.vo-shorts-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 24px; margin: 64px 0 20px; padding-top: 32px; border-top: 1px solid rgba(242,238,231,0.14); }
.vo-shorts-head .fn-h3 { margin: 0; color: ${CREAM}; }
.vo-shorts-head p { margin: 0; font-size: 15px; color: rgba(242,238,231,0.6); }
.vo-shorts { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 14px; }
.vo-work-note { margin: 28px 0 0; font-size: 14px; line-height: 1.55; color: rgba(242,238,231,0.55); }
.vo-work-note .lp-inline, .fn-ink .lp-inline { color: ${CREAM}; }

.vo-lesson { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 0; border-radius: 22px; overflow: hidden; background: #1A1917; border: 1px solid rgba(242,238,231,0.12); box-shadow: 0 30px 80px -30px rgba(232,84,26,0.4); }
.vo-lesson-main { min-width: 0; }
.vo-lesson-bar { display: flex; align-items: center; gap: 14px; padding: 12px 18px; font-size: 13px; font-weight: 700; color: rgba(242,238,231,0.7); }
.vo-lesson-bar .vo-dots i { background: rgba(242,238,231,0.22); }
.vo-lesson-of { margin-left: auto; color: rgba(242,238,231,0.5); }
.vo-lesson .vo-stage { border-radius: 0; }
.vo-lesson-meta { padding: 18px 22px 22px; }
.vo-lesson-list { list-style: none; margin: 0; padding: 12px; display: grid; gap: 6px; align-content: start; border-left: 1px solid rgba(242,238,231,0.1); }
.vo-lesson-list button { width: 100%; min-height: 64px; display: grid; grid-template-columns: 22px 88px minmax(0, 1fr); gap: 10px; align-items: center; padding: 8px; border-radius: 12px; border: 0; background: transparent; color: ${CREAM}; text-align: left; font: inherit; cursor: pointer; touch-action: manipulation; }
.vo-lesson-list button.is-on { background: rgba(232,84,26,0.16); }
.vo-lesson-n { font-size: 13px; font-weight: 800; color: rgba(242,238,231,0.5); text-align: center; }
.vo-lesson-list button.is-on .vo-lesson-n { color: ${O}; }
.vo-lesson-list img { width: 88px; height: 50px; border-radius: 8px; object-fit: cover; display: block; }
.vo-lesson-txt strong { display: block; font-size: 14px; font-weight: 800; line-height: 1.3; }
.vo-lesson-txt span { display: block; font-size: 12px; line-height: 1.35; color: rgba(242,238,231,0.55); margin-top: 2px; }
@media (hover: hover) and (pointer: fine) {
  .vo-lesson-list button:not(.is-on):hover { background: rgba(242,238,231,0.06); }
  .vo-tube-chips button:not(.is-on):hover { border-color: ${CREAM}; }
}

/* ---------------- Who it is for ---------------- */
.vo-who { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 2px solid ${INK}; }
.vo-who li { padding: 32px 28px 8px 0; }
.vo-who li + li { padding-left: 28px; border-left: 1px solid ${LINE}; }
.vo-who .vo-ico { margin-bottom: 20px; }
.vo-who p { margin: 0; font-size: 16px; line-height: 1.6; color: ${MUTED}; }

/* ---------------- Problem ---------------- */
.vo-problem { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 80px; align-items: start; }
.vo-problem-h { font-size: clamp(34px, 3.8vw, 54px); position: sticky; top: 112px; }
.vo-pains { list-style: none; margin: 0; padding: 0; border-top: 1px solid ${LINE}; }
.vo-pains li { display: flex; gap: 14px; padding: 22px 0; border-bottom: 1px solid ${LINE}; font-size: 18px; line-height: 1.55; color: ${TEXT}; }
.vo-turn { display: flex; gap: 14px; margin-top: 32px; padding: 28px 30px; border-radius: 20px; background: ${INK}; color: ${CREAM}; box-shadow: 0 20px 40px -20px rgba(232,84,26,0.5); }
.vo-turn p { margin: 0; font-size: 18px; line-height: 1.6; font-weight: 600; }

/* ---------------- What you get ---------------- */
.vo-gets { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 80px; align-items: start; }
.vo-gets-side { position: sticky; top: 112px; }
.vo-gets-side .fn-lead { margin-top: 18px; }
.vo-gets-price { margin-top: 32px; display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; padding-top: 20px; border-top: 2px solid ${INK}; }
.vo-gets-price strong { font-size: 64px; font-weight: 900; letter-spacing: -0.05em; line-height: 1; color: ${INK}; }
.vo-gets-price span { font-size: 16px; font-weight: 600; color: ${MUTED}; }
.vo-gets-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.vo-gets-list li { display: flex; flex-direction: column; gap: 18px; padding: 28px; border-radius: 20px; background: rgba(255,255,255,0.62); border: 1px solid ${LINE}; }
.vo-gets-list .fn-h3 { margin-bottom: 8px; }
.vo-gets-list p { margin: 0; font-size: 15.5px; line-height: 1.6; color: ${MUTED}; }
.vo-not { margin-top: 56px; display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 80px; padding: 32px 0 0; border-top: 1px dashed rgba(12,12,11,0.25); }
.vo-not .fn-h3 { margin: 0; }
.vo-not ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.vo-not li { display: flex; gap: 12px; font-size: 16px; line-height: 1.6; color: ${TEXT}; }

/* ---------------- Steps / timeline ---------------- */
.vo-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; position: relative; }
.vo-steps::before { content: ''; position: absolute; left: 32px; right: 12%; top: 32px; height: 0; border-top: 2px dashed ${O}; }
.vo-steps-time::before { top: 64px; }
.vo-steps li { position: relative; }
.vo-node { position: relative; z-index: 1; width: 64px; height: 64px; border-radius: 50%; background: ${INK}; color: ${CREAM}; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 24px; box-shadow: 0 0 0 8px ${PAPER}; }
.vo-steps li:first-child .vo-node { background: ${O}; color: #fff; }
.vo-node-n { position: absolute; right: -4px; top: -4px; width: 24px; height: 24px; border-radius: 50%; background: ${CREAM}; color: ${INK}; border: 1.5px solid ${INK}; font-size: 12px; font-weight: 900; display: flex; align-items: center; justify-content: center; }
.vo-when { display: inline-flex; align-items: center; height: 32px; margin-bottom: 0; font-size: 14px; font-weight: 800; color: ${O_TEXT}; }
.vo-steps-time .vo-when { display: flex; }
.vo-steps p { margin: 0; font-size: 16px; line-height: 1.6; color: ${MUTED}; }
.vo-steps-end { display: flex; gap: 10px; align-items: center; margin: 48px 0 0; padding: 18px 22px; border-radius: 16px; background: #fff; border: 1px solid ${LINE}; font-size: 16px; font-weight: 700; color: ${INK}; max-width: max-content; }
.vo-steps-end .vo-tick { margin-top: 0; }

/* ---------------- Plans ---------------- */
.vo-door { display: flex; gap: 20px; align-items: center; padding: 24px 28px; margin-bottom: 20px; border-radius: 20px; background: #fff; border: 1.5px solid ${O}; }
.vo-door .fn-h3 { margin: 0 0 4px; }
.vo-door p { margin: 0; font-size: 16px; line-height: 1.6; color: ${TEXT}; }
.vo-plans { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) minmax(0, 1fr); gap: 16px; align-items: stretch; }
.vo-plan { position: relative; display: flex; flex-direction: column; padding: 32px; border-radius: 22px; background: rgba(255,255,255,0.62); border: 1px solid ${LINE}; transition: border-color .2s, box-shadow .2s; }
.vo-plan-featured { background: ${INK}; color: ${CREAM}; border-color: ${INK}; box-shadow: 0 30px 60px -24px rgba(232,84,26,0.55); padding-top: 40px; }
.vo-plan-pill { position: absolute; top: -14px; left: 32px; }
.vo-plan-name { margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -0.015em; }
.vo-plan-price { margin: 14px 0 0; display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 8px; }
.vo-plan-price strong { font-size: 44px; font-weight: 900; letter-spacing: -0.045em; line-height: 1; }
.vo-plan-featured .vo-plan-price strong { font-size: 56px; }
.vo-plan-price span { font-size: 15px; font-weight: 600; color: ${MUTED}; }
.vo-plan-featured .vo-plan-price span { color: rgba(242,238,231,0.6); }
.vo-plan-for { margin: 14px 0 0; font-size: 15.5px; line-height: 1.55; color: ${TEXT}; }
.vo-plan-featured .vo-plan-for { color: rgba(242,238,231,0.8); }
.vo-plan-note { margin: 14px 0 0; padding: 10px 12px; border-radius: 10px; font-size: 14px; line-height: 1.5; color: #9A3A10; background: rgba(232,84,26,0.1); }
.vo-plan-featured .vo-plan-note { color: #FFB08F; background: rgba(232,84,26,0.14); }
.vo-plan-list { list-style: none; margin: 22px 0 0; padding: 20px 0 0; border-top: 1px solid ${LINE}; display: grid; gap: 10px; }
.vo-plan-featured .vo-plan-list { border-top-color: rgba(242,238,231,0.14); }
.vo-plan-list li { display: flex; gap: 10px; font-size: 15px; line-height: 1.5; color: ${TEXT}; }
.vo-plan-featured .vo-plan-list li { color: rgba(242,238,231,0.86); }
.vo-plan-list .vo-tick { margin-top: 3px; }
.vo-plan-cta { margin-top: auto; padding-top: 28px; }
.vo-plan .vo-plan-cta .vo-plan-btn { width: 100%; position: static; min-height: 56px; white-space: normal; text-align: center; line-height: 1.25; }
.vo-plan-featured .fn-btn { box-shadow: none; }
/* A transform on the button would make it the containing block for its ::after
   and shrink the click area to the button, so the button never moves. */
.vo-plan .vo-plan-cta .vo-plan-btn, .vo-plan .vo-plan-cta .vo-plan-btn:hover { transform: none; }
.vo-plan .vo-plan-cta .vo-plan-btn::after { content: ''; position: absolute; inset: 0; border-radius: 22px; }
.vo-plan:has(.vo-plan-btn:focus-visible) { outline: 3px solid ${O}; outline-offset: 3px; }
@media (hover: hover) and (pointer: fine) {
  .vo-plan:not(.vo-plan-featured):hover { border-color: ${O}; box-shadow: 0 16px 40px rgba(12,12,11,0.08); }
  .vo-plan:not(.vo-plan-featured):hover .vo-btn-ghost { background: ${INK}; color: ${CREAM}; }
}

/* ---------------- Proof strip ---------------- */
.vo-results { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 0.85fr); gap: 16px; }
.vo-result { position: relative; display: flex; flex-direction: column; gap: 16px; padding: 32px; border-radius: 20px; background: rgba(255,255,255,0.04); border: 1px solid rgba(242,238,231,0.14); color: ${CREAM}; text-decoration: none; transition: border-color .2s; }
.vo-result p { margin: 0; font-size: 15px; line-height: 1.6; color: rgba(242,238,231,0.66); }
.vo-result .vo-more { margin-top: auto; }
.vo-big { font-size: clamp(38px, 3.6vw, 52px); font-weight: 900; letter-spacing: -0.045em; line-height: 1; color: ${CREAM}; }
.vo-big em { font-style: normal; color: ${O}; }
.vo-wall { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
.vo-wall img { width: 100%; aspect-ratio: 9 / 14; object-fit: cover; border-radius: 8px; display: block; }
@media (hover: hover) and (pointer: fine) { .vo-result:hover { border-color: ${O}; } }

/* ---------------- Compare ---------------- */
.vo-cmp { display: grid; grid-template-columns: 170px repeat(3, minmax(0, 1fr)); grid-template-rows: auto repeat(var(--vo-rows), auto) auto; column-gap: 12px; }
.vo-cmp-labels, .vo-cmp-col { grid-row: 1 / -1; display: grid; grid-template-rows: subgrid; }
.vo-cmp-labels > span { display: flex; align-items: center; padding: 16px 0; font-size: 14px; font-weight: 800; color: ${INK}; border-top: 1px solid ${LINE}; }
.vo-cmp-labels > span:first-child, .vo-cmp-labels > span:last-child { border-top: 0; }
.vo-cmp-col { border-radius: 20px; background: #fff; border: 1px solid ${LINE}; padding: 0 22px; }
.vo-cmp-col.is-ours { background: ${INK}; color: ${CREAM}; border-color: ${INK}; box-shadow: 0 30px 60px -24px rgba(232,84,26,0.5); }
.vo-cmp-top { padding: 24px 0 18px; align-self: end; }
.vo-cmp-top .vo-pill { margin-bottom: 12px; }
.vo-cmp-top h3 { margin: 0; font-size: 19px; font-weight: 800; letter-spacing: -0.015em; line-height: 1.25; }
.vo-cmp-top p { margin: 6px 0 0; font-size: 15px; font-weight: 700; color: ${O_TEXT}; }
.is-ours .vo-cmp-top p { color: ${O}; }
.vo-cmp-cell { display: flex; align-items: center; padding: 16px 0; border-top: 1px solid ${LINE}; }
.is-ours .vo-cmp-cell { border-top-color: rgba(242,238,231,0.14); }
.vo-cmp-l { display: none; }
.vo-cmp-v { display: flex; gap: 8px; font-size: 15px; line-height: 1.5; color: ${TEXT}; }
.is-ours .vo-cmp-v { color: rgba(242,238,231,0.88); }
.vo-cmp-v .vo-tick { margin-top: 4px; }
.vo-cmp-best { margin: 0; padding: 16px 0 24px; border-top: 1px solid ${LINE}; font-size: 14px; font-weight: 700; line-height: 1.5; color: ${MUTED}; }
.is-ours .vo-cmp-best { color: ${CREAM}; border-top-color: rgba(242,238,231,0.14); }

/* ---------------- Detail sections ---------------- */
.vo-details { padding-top: 96px; padding-bottom: 96px; }
.vo-detail { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 24px 80px; padding: 48px 0; border-top: 1px solid ${LINE}; scroll-margin-top: 96px; }
.vo-detail:first-child { border-top: 2px solid ${INK}; }
.vo-detail-h { margin: 0; font-size: clamp(24px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.03em; line-height: 1.15; color: ${INK}; text-wrap: balance; }
.vo-detail-body { min-width: 0; }
.vo-prose { max-width: 68ch; }
.vo-prose p { margin: 0 0 16px; font-size: 17px; line-height: 1.7; color: ${TEXT}; }
.vo-prose p:last-child { margin-bottom: 0; }
.vo-list { list-style: none; padding: 0; margin: 20px 0 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 32px; }
.vo-list li { display: flex; gap: 10px; align-items: flex-start; font-size: 16px; line-height: 1.55; color: ${TEXT}; }
.vo-table-wrap { margin-top: 28px; }
@media (min-width: 769px) { .vo-table { min-width: 0 !important; } .vo-table tbody th { width: 24%; } }

/* ---------------- Founder ---------------- */
.vo-founder { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 72px; align-items: center; }
.vo-founder-photo { border-radius: 24px; overflow: hidden; background: #E9E3D8; aspect-ratio: 14 / 15; }
.vo-founder-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.vo-founder-name { margin: 12px 0 20px; font-size: 17px; font-weight: 800; color: ${INK}; }
.vo-founder-links { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: 28px; }
.vo-li { display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 20px; border-radius: 999px; background: ${INK}; color: ${CREAM}; font-size: 15px; font-weight: 700; text-decoration: none; transition: background .15s; }
.vo-li:hover { background: #2A2926; }

/* ---------------- Podcast proof (unchanged weight) ---------------- */
.vo-proof-h { margin-bottom: 32px; }
.vo-proof { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 40px; align-items: center; }
.vo-video { position: relative; display: block; border-radius: 18px; overflow: hidden; background: ${INK}; aspect-ratio: 16 / 9; }
.vo-video img { width: 100%; height: 100%; object-fit: cover; display: block; opacity: 0.92; transition: opacity .2s; }
.vo-video:hover img { opacity: 1; }
.vo-video:focus-visible { outline: 3px solid ${O}; outline-offset: 3px; }
.vo-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 64px; height: 64px; border-radius: 50%; background: ${O}; color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
.vo-video-label { position: absolute; left: 16px; bottom: 16px; padding: 8px 14px; border-radius: 999px; background: rgba(12,12,11,0.82); color: #fff; font-size: 14px; font-weight: 700; }

/* ---------------- Fit ---------------- */
.vo-fit { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.vo-fit > div { padding: 32px; border-radius: 20px; }
.vo-fit-yes { background: #fff; border: 1.5px solid ${O}; }
.vo-fit-no { background: transparent; border: 1.5px dashed rgba(12,12,11,0.22); }
.vo-fit .fn-h3 { margin-bottom: 16px; }
.vo-fit ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
.vo-fit li { display: flex; gap: 10px; font-size: 16px; line-height: 1.55; color: ${TEXT}; }

/* ---------------- FAQ ---------------- */
.vo-faq-grid { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 80px; align-items: start; }
.vo-faq-side { position: sticky; top: 112px; }
.vo-faq-side .fn-lead { margin: 16px 0 28px; }
.vo-faq { max-width: none; }

/* ---------------- Related ---------------- */
.vo-links { list-style: none; margin: 28px 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.vo-links-a { display: flex; flex-direction: column; gap: 8px; height: 100%; padding: 24px; border-radius: 18px; background: #fff; border: 1px solid ${LINE}; color: ${INK}; text-decoration: none; transition: border-color .2s; }
.vo-links-a strong { font-size: 16px; font-weight: 800; line-height: 1.35; }
.vo-links-a span:not(.vo-arrow) { font-size: 14.5px; line-height: 1.55; color: ${MUTED}; }
.vo-links-a .vo-arrow { color: ${O}; }
@media (hover: hover) and (pointer: fine) { .vo-links-a:hover { border-color: ${O}; } }

/* ---------------- Close ---------------- */
.vo-close { padding: 136px 0; }
.vo-close-h { font-size: clamp(36px, 4.4vw, 64px) !important; max-width: 20ch !important; }
.vo-close .fn-lead { color: rgba(242,238,231,0.72); }
.vo-close-by { display: inline-flex; align-items: center; gap: 12px; margin-top: 40px; }
.vo-close-by p { margin: 0; font-size: 14px; color: rgba(242,238,231,0.6); }

/* ---------------- Responsive ---------------- */
@media (max-width: 1180px) {
  .vo-hero-grid, .vo-hero-course { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 40px; }
  .vo-board-stage { padding-right: 172px; }
  .vo-fan { transform: scale(0.88); transform-origin: top right; }
  .vo-shorts { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .vo-results { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .vo-result-wall { grid-column: 1 / -1; }
  .vo-links { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .vo-cmp { grid-template-columns: 130px repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 1024px) {
  .vo-sec { padding: 96px 0; }
  .vo-hero { padding: 112px 0 72px; }
  .vo-hero-grid, .vo-hero-course { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .vo-hero-visual { max-width: 720px; }
  .vo-answer-grid, .vo-problem, .vo-gets, .vo-not, .vo-founder, .vo-faq-grid, .vo-detail { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .vo-problem-h, .vo-gets-side, .vo-faq-side { position: static; }
  .vo-who { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .vo-who li:nth-child(3) { padding-left: 0; border-left: 0; }
  .vo-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 48px; }
  .vo-steps::before { display: none; }
  .vo-plans { grid-template-columns: minmax(0, 1fr); max-width: 560px; }
  .vo-plan-featured { order: -1; }
  .vo-lesson { grid-template-columns: minmax(0, 1fr); }
  .vo-lesson-list { border-left: 0; border-top: 1px solid rgba(242,238,231,0.1); grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .vo-founder-photo { max-width: 340px; }
  /* Compare: one card per option, ours first */
  .vo-cmp { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: none; row-gap: 16px; max-width: 640px; }
  .vo-cmp-labels { display: none; }
  .vo-cmp-col { grid-row: auto; display: block; padding: 0 24px; }
  .vo-cmp-cell { display: block; padding: 14px 0; }
  .vo-cmp-l { display: block; margin-bottom: 4px; font-size: 13px; font-weight: 800; color: ${MUTED}; }
  .is-ours .vo-cmp-l { color: rgba(242,238,231,0.55); }
  .vo-cmp-top { padding-top: 24px; }
}
@media (max-width: 768px) {
  .vo-sec { padding: 72px 0; }
  .vo-sec-tight { padding: 56px 0; }
  .vo-head { margin-bottom: 36px; }
  .vo-hero { padding: 112px 0 56px; }
  .vo .fn-container { padding-left: 20px; padding-right: 20px; }
  .vo-crumbs ol { font-size: 13px; margin-bottom: 8px; }
  .vo-h1 { font-size: clamp(32px, 9vw, 40px); }
  .vo-lede { font-size: 17px; margin-top: 18px; }
  .vo-asks { flex-direction: column; align-items: stretch; margin-top: 28px; }
  .vo-asks .fn-btn, .vo-asks .vo-btn-ghost { width: 100%; white-space: normal; }
  .vo-chips { grid-template-columns: minmax(0, 1fr); gap: 8px; margin-top: 24px; }
  .vo-by { margin-top: 24px; padding-top: 20px; }

  /* Board on phones: player, then the Shorts in a row, then the tally */
  .vo-board { padding: 14px; border-radius: 22px; }
  .vo-board-head { margin-bottom: 12px; }
  .vo-board-title { font-size: 14px; }
  .vo-board-stage { padding-right: 0; }
  .vo-fan { position: relative; right: auto; top: auto; width: auto; height: auto; transform: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 12px; }
  .vo-fan .vo-short { position: relative; left: auto; top: auto; width: 100%; transform: none; border-width: 0; box-shadow: none; border-radius: 12px; }
  .vo-fan-tag { display: none; }
  .vo-thumbs { display: none; }
  .vo-yt-info { padding: 12px; }
  .vo-yt-info span span { display: none; }
  .vo-yt-info strong { font-size: 14px; }
  .vo-tally { gap: 8px; margin-top: 12px; }
  .vo-tally li { padding: 10px 10px 10px; grid-template-columns: minmax(0, 1fr); }
  .vo-tally strong { font-size: 26px; }
  .vo-tally-l { font-size: 12px; margin-top: 2px; }
  .vo-cells { margin-top: 8px; gap: 2px; }
  .vo-cells i { height: 5px; }

  /* Course flow on phones: footage on top, an arrow down, the course */
  .vo-flow { grid-template-columns: minmax(0, 1fr); }
  .vo-raw ul { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .vo-raw li { padding: 10px; grid-template-columns: 28px minmax(0, 1fr); column-gap: 8px; }
  .vo-raw li:nth-child(n) { transform: none; }
  .vo-raw-ico { width: 28px; height: 28px; }
  .vo-raw-name { font-size: 13px; }
  .vo-raw-foot { display: none; }
  .vo-flow-label { margin-bottom: 10px; }
  .vo-pipe { height: 64px; display: flex; align-items: center; justify-content: center; }
  .vo-pipe svg { position: relative; inset: auto; width: 40px; height: 56px; transform: rotate(90deg); }
  .vo-pipe span { position: absolute; left: calc(50% + 34px); top: 50%; transform: translateY(-50%); width: auto; text-align: left; white-space: nowrap; }
  .vo-course { padding: 12px; border-radius: 18px; }
  .vo-mods li { grid-template-columns: 44px minmax(0, 1fr) auto 20px; gap: 8px; }
  .vo-mods li img, .vo-mod-pdf { width: 44px; height: 26px; }
  .vo-mods li.vo-mod-x { display: none; }
  .vo-mod-t { font-size: 13px; }

  .vo-answer-sec { padding: 56px 0; }
  .vo-answer { padding: 24px 22px; }
  .vo .vo-answer-q { font-size: 20px; }
  .vo-answer p { font-size: 16.5px; }
  .vo-facts { gap: 24px 16px; }
  .vo-facts span { font-size: 14px; }

  .vo-tube-meta { flex-direction: column; align-items: flex-start; }
  .vo-tube-chips { width: 100%; }
  .vo-tube-chips button { flex: 1 1 auto; }
  .vo-stage-play { width: 60px; height: 60px; }
  .vo-shorts-head { margin-top: 48px; padding-top: 24px; }
  .vo-shorts { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .vo-lesson-list { grid-template-columns: minmax(0, 1fr); }
  .vo-lesson-bar { padding: 10px 14px; }
  .vo-lesson-meta { padding: 14px 16px 16px; }

  .vo-who { grid-template-columns: minmax(0, 1fr); }
  .vo-who li, .vo-who li + li { padding: 24px 0; border-left: 0; border-bottom: 1px solid ${LINE}; }
  .vo-who .vo-ico { margin-bottom: 14px; }
  .vo-problem-h { font-size: 32px; }
  .vo-pains li { font-size: 16.5px; padding: 18px 0; }
  .vo-turn { padding: 22px; }
  .vo-turn p { font-size: 16.5px; }

  .vo-gets-price strong { font-size: 48px; }
  .vo-gets-list { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .vo-gets-list li { flex-direction: row; gap: 16px; padding: 22px; }
  .vo-not { margin-top: 40px; }

  .vo-steps { grid-template-columns: minmax(0, 1fr); row-gap: 0; }
  .vo-steps li { display: grid; grid-template-columns: 56px minmax(0, 1fr); column-gap: 18px; padding-bottom: 32px; }
  .vo-steps li::before { content: ''; position: absolute; left: 27px; top: 56px; bottom: 0; width: 0; border-left: 2px dashed ${O}; }
  .vo-steps li:last-child::before { display: none; }
  .vo-steps-time li::before { top: 88px; }
  .vo-node { grid-row: 1 / span 3; width: 56px; height: 56px; margin-bottom: 0; }
  .vo-steps-time .vo-node { grid-row: 2 / span 3; }
  .vo-when { grid-column: 2; height: auto; margin-bottom: 4px; }
  .vo-steps-time li { grid-template-rows: auto auto auto 1fr; }
  .vo-steps-time .vo-when { grid-row: 1; }
  .vo-steps .fn-h3, .vo-steps p { grid-column: 2; }
  .vo-steps .fn-h3 { margin-top: 4px; }
  .vo-steps-end { margin-top: 8px; max-width: none; align-items: flex-start; font-size: 15px; }
  .vo-steps-end .vo-tick { margin-top: 3px; }

  .vo-door { flex-direction: column; align-items: flex-start; padding: 22px; gap: 14px; }
  .vo-plan { padding: 26px 22px; }
  .vo-plan-featured { padding-top: 36px; }
  .vo-plan-pill { left: 22px; white-space: normal; max-width: calc(100% - 44px); }
  .vo-plan-featured .vo-plan-price strong { font-size: 48px; }

  .vo-results { grid-template-columns: minmax(0, 1fr); }
  .vo-result { padding: 24px; }

  .vo-cmp-col { padding: 0 20px; }

  .vo-details { padding: 56px 0; }
  .vo-detail { padding: 36px 0; gap: 18px; }
  .vo-prose p { font-size: 16px; }
  .vo-list { grid-template-columns: minmax(0, 1fr); }
  .vo-table td { display: block !important; font-size: 15px; color: ${TEXT}; }
  .vo-table td::before { display: block; margin-bottom: 2px; }

  .vo-founder { gap: 28px; }
  .vo-founder-photo { max-width: 240px; }

  .vo-proof { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .vo-video-label { left: 12px; bottom: 12px; font-size: 13px; }

  .vo-fit { grid-template-columns: minmax(0, 1fr); }
  .vo-fit > div { padding: 24px 22px; }

  .vo-links { grid-template-columns: minmax(0, 1fr); }
  .vo-close { padding: 88px 0; }
  .vo-close .fn-actions .vo-btn-ghost { width: 100%; }
}
@media (max-width: 374px) {
  .vo .fn-container { padding-left: 16px; padding-right: 16px; }
  .vo-tally strong { font-size: 22px; }
}
@media (prefers-reduced-motion: reduce) {
  .vo-short video, .vo-arrow, .vo-stage-play { transition: none; }
}
`;
