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
.vo-hero { background: ${CREAM}; padding: 116px 0 96px; }
.vo-hero-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 64px; align-items: center; }
.vo-h1 { font-size: clamp(40px, 3.9vw, 58px); line-height: 0.98; letter-spacing: -0.045em; margin: 0; text-wrap: balance; }
.vo-hero-course .vo-h1 { font-size: clamp(36px, 3.2vw, 48px); max-width: 15ch; }
/* The YouTube H1 names its audience: a wider copy column keeps it to 3 lines. */
.vo-hero-youtube { grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 56px; }
.vo-hero-youtube .vo-h1 { font-size: clamp(38px, 3.15vw, 46px); line-height: 1.02; }
.vo-hero-course .vo-h1 .vo-o { display: block; }
.vo-micro { margin: 14px 0 0; font-size: 14.5px; line-height: 1.55; color: ${MUTED}; max-width: 50ch; }
.vo-lede { margin: 24px 0 0; font-size: 18.5px; line-height: 1.6; color: ${TEXT}; max-width: 52ch; }
.vo-price { margin: 22px 0 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; font-size: 15.5px; line-height: 1.45; color: ${TEXT}; max-width: 52ch; }
.vo-price strong { font-size: 22px; font-weight: 900; letter-spacing: -0.025em; color: ${INK}; }
.vo-asks { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: 30px; }
.vo-text-link { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-size: 16px; font-weight: 700; color: ${INK}; text-decoration: none; touch-action: manipulation; transition: color .18s; }
.vo-text-link-t { text-decoration: underline; text-decoration-color: ${O}; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.vo-course-player .vo-real-tag { left: auto; right: 10px; }
.vo-text-link:focus-visible { outline: 3px solid ${O}; outline-offset: 3px; border-radius: 4px; }
.vo-hero .fn-btn { transition: transform .2s, box-shadow .2s, background .2s; }
.vo-chips { list-style: none; margin: 18px 0 0; padding: 0; display: grid; gap: 9px; max-width: 560px; }
.vo-chips li { display: flex; gap: 8px; font-size: 15px; font-weight: 600; line-height: 1.4; color: ${TEXT}; }
.vo-chips .vo-tick { margin-top: 3px; }
.vo-by-img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
.vo-hero-visual { min-width: 0; }
.vo-hero-course { grid-template-columns: minmax(0, 5fr) minmax(0, 6.4fr); gap: 56px; }

/* Founder card (matches /free-audit) */
.vo-hf { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 16px; margin-top: 28px; padding: 14px 16px 14px 14px; border-radius: 22px; background: #fff; border: 1px solid ${LINE}; box-shadow: 0 10px 30px rgba(12,12,11,0.06); max-width: 540px; }
.vo-hf-face { position: relative; display: block; width: 80px; height: 80px; flex-shrink: 0; overflow: hidden; border-radius: 20px; background: #C7B9A6; }
.vo-hf-face img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 44% 50%; transform: scale(3.1); transform-origin: 44% 47%; }
.vo-hf-copy { min-width: 0; }
.vo-hf-name { margin: 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; line-height: 1.3; }
.vo-hf-name a { font-size: 17px; font-weight: 800; letter-spacing: -0.01em; color: ${INK}; text-decoration: underline; text-decoration-color: ${O}; text-decoration-thickness: 2px; text-underline-offset: 3px; }
.vo-hf-name span { font-size: 14px; font-weight: 600; color: ${MUTED}; }
.vo-hf-cred { display: flex; align-items: flex-start; gap: 8px; margin: 8px 0 0; font-size: 14.5px; line-height: 1.45; color: ${TEXT}; }
.vo-hf-tick { flex-shrink: 0; width: 18px; height: 18px; margin-top: 1px; border-radius: 50%; background: ${O}; color: #fff; display: inline-flex; align-items: center; justify-content: center; }
.vo-hf-li { margin-top: 10px; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border-radius: 999px; background: ${INK}; color: ${CREAM}; font-size: 14px; font-weight: 700; text-decoration: none; white-space: nowrap; transition: background .15s; touch-action: manipulation; }
.vo-hf-name a:focus-visible, .vo-hf-li:focus-visible { outline: 3px solid ${O}; outline-offset: 3px; }
@media (hover: hover) and (pointer: fine) { .vo-hf-li:hover { background: #2A2926; } }

/* YouTube board */
.vo-board { margin: 0; position: relative; padding: 22px; border-radius: 28px; background: rgba(255,255,255,0.7); border: 1.5px solid ${LINE}; box-shadow: 0 30px 60px -30px rgba(12,12,11,0.28); }
.vo-board-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; }
.vo-board-title { font-size: 15px; font-weight: 800; letter-spacing: -0.01em; color: ${INK}; }
.vo-board-stage { position: relative; padding-right: 196px; }
.vo-yt { background: ${INK}; border-radius: 18px; overflow: hidden; box-shadow: 0 22px 44px -20px rgba(12,12,11,0.55); }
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
/* The play control sits bottom left with the clip length, over a thin ink
   strip, so it never covers the words on a published thumbnail. */
.vo-stage-scrim { position: absolute; left: 0; right: 0; bottom: 0; height: 22%; background: rgba(12,12,11,0.28); pointer-events: none; }
.vo-stage-play { position: absolute; left: 20px; bottom: 20px; width: 56px; height: 56px; border-radius: 50%; background: ${O}; color: #fff; display: flex; align-items: center; justify-content: center; transition: transform .2s cubic-bezier(.16,1,.3,1); }
.vo-stage-play svg { margin-left: 3px; }
.vo-stage-len { position: absolute; left: 86px; bottom: 34px; padding: 4px 9px; border-radius: 999px; background: rgba(12,12,11,0.82); color: #fff; font-size: 13px; font-weight: 800; line-height: 1.2; font-variant-numeric: tabular-nums; pointer-events: none; }
.vo-stage-btn:focus-visible { outline: 3px solid ${O}; outline-offset: -3px; }
@media (hover: hover) and (pointer: fine) { .vo-stage-btn:hover .vo-stage-play { transform: scale(1.06); } }
/* In the hero board the control bar carries play and time instead. */
.vo-yt-screen .vo-stage-play, .vo-yt-screen .vo-stage-scrim, .vo-yt-screen .vo-stage-len { display: none; }
.vo-yt-play { flex-shrink: 0; width: 30px; height: 30px; border-radius: 50%; background: ${O}; color: #fff; display: inline-flex; align-items: center; justify-content: center; }
.vo-yt-play svg { margin-left: 2px; }
.vo-real-tag { position: absolute; left: 10px; top: 10px; z-index: 2; padding: 5px 10px; border-radius: 999px; background: rgba(12,12,11,0.78); color: #fff; font-size: 12px; font-weight: 800; line-height: 1.2; pointer-events: none; }
.vo-real-tag::before { content: ''; display: inline-block; width: 7px; height: 7px; margin-right: 6px; border-radius: 50%; background: ${O}; vertical-align: 1px; }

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

.vo-fan { position: absolute; right: 0; top: 0; bottom: 0; width: 184px; }
.vo-fan .vo-short { position: absolute; width: 118px; border-radius: 14px; box-shadow: 0 22px 40px -14px rgba(12,12,11,0.55), 0 0 0 2px #fff; }
.vo-fan .vo-short-cap { display: none; }
.vo-fan .vo-short-play { width: 26px; height: 26px; right: 6px; top: 6px; background: ${O}; }
.vo-fan-0 { left: 2px; top: 26px; transform: rotate(-6deg); z-index: 1; }
.vo-fan-1 { left: 33px; top: 2px; z-index: 3; }
.vo-fan-2 { left: 64px; top: 40px; transform: rotate(6deg); z-index: 2; }

.vo-thumbs-wrap { margin-top: 18px; }
.vo-thumbs-h { display: flex; align-items: center; gap: 7px; margin: 0 0 10px; font-size: 13.5px; font-weight: 800; color: ${INK}; }
.vo-thumbs-h svg { color: ${O}; }
.vo-thumbs { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.vo-thumb { min-width: 0; }
.vo-thumb img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 10px; background: #fff; box-shadow: 0 10px 22px -12px rgba(12,12,11,0.55), 0 0 0 1px ${LINE}; transition: transform .22s ease, box-shadow .22s ease; }

.vo-tally { list-style: none; margin: 18px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
.vo-tally li { padding: 12px 0 0; border-top: 2px solid ${INK}; display: grid; grid-template-columns: auto 1fr; align-items: baseline; column-gap: 8px; }
.vo-tally strong { font-size: 34px; font-weight: 900; letter-spacing: -0.04em; line-height: 1; color: ${INK}; }
.vo-tally-l { font-size: 13px; font-weight: 700; color: ${MUTED}; }
.vo-cells { grid-column: 1 / -1; display: grid; gap: 3px; margin-top: 10px; }
.vo-cells i { height: 6px; border-radius: 2px; background: ${O}; transform-origin: left center; }
.vo-cells-5 { grid-template-columns: repeat(5, 1fr); }
.vo-cells-20 { grid-template-columns: repeat(10, 1fr); }

/* Course flow: raw takes and a timeline, the edit, the finished course */
.vo-flow { margin: 0; display: grid; grid-template-columns: minmax(0, 1fr); }
.vo-raw { position: relative; padding: 18px 18px 16px; border-radius: 24px; background: #E6DFD3; border: 1.5px dashed rgba(12,12,11,0.22); }
.vo-raw-top { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.vo-flow-label { margin: 0; font-size: 14px; font-weight: 800; color: ${INK}; }
.vo-raw-meta { font-size: 13px; font-weight: 700; color: ${MUTED}; }
.vo-takes { position: relative; aspect-ratio: 16 / 4.1; }
.vo-take { position: absolute; width: 37%; aspect-ratio: 16 / 9; border-radius: 10px; overflow: hidden; background: #2A2926; box-shadow: 0 14px 28px -14px rgba(12,12,11,0.6), 0 0 0 1px rgba(12,12,11,0.2); }
.vo-take img { width: 100%; height: 100%; object-fit: cover; display: block; }
.vo-take { transition: transform .22s ease, box-shadow .22s ease; }
.vo-take-0 { left: 1%; top: 12%; transform: rotate(-4deg); z-index: 1; }
.vo-take-1 { left: 31.5%; top: 0; transform: rotate(1.5deg); z-index: 3; }
.vo-take-2 { right: 1%; top: 16%; transform: rotate(5deg); z-index: 2; }
.vo-take-rec { position: absolute; left: 8px; top: 8px; display: inline-flex; align-items: center; gap: 5px; padding: 3px 7px; border-radius: 6px; background: rgba(0,0,0,0.6); color: #fff; font: 700 10px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.02em; }
.vo-take-rec i { width: 7px; height: 7px; border-radius: 50%; background: #FF3B30; }
.vo-take-name { position: absolute; left: 8px; bottom: 8px; max-width: calc(100% - 16px); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 3px 7px; border-radius: 6px; background: rgba(242,238,231,0.92); color: ${INK}; font: 700 10.5px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; }
.vo-tl { position: relative; margin-top: 14px; padding: 8px; border-radius: 12px; background: #1E1D1B; display: grid; gap: 4px; }
.vo-tl-track { border-radius: 5px; overflow: hidden; }
.vo-tl-v img { display: block; width: 100%; height: auto; }
.vo-tl-a { height: 22px; background: #2E3A2F; display: flex; align-items: center; padding: 0 4px; }
.vo-wave { display: block; width: 100%; height: 16px; color: #7FCB8A; }
.vo-tl { container-type: inline-size; }
.vo-tl-play { position: absolute; inset: 2px 8px; pointer-events: none; }
.vo-tl-head { position: absolute; top: 0; bottom: 0; left: 38%; width: 2px; background: ${O}; border-radius: 2px; transform: translateX(0); transition: transform .6s cubic-bezier(.4,0,.2,1); }
.vo-tl-head::before { content: ''; position: absolute; top: -2px; left: -5px; width: 12px; height: 8px; border-radius: 2px; background: ${O}; }

.vo-pipe { position: relative; display: flex; align-items: center; justify-content: center; gap: 12px; padding: 14px 0; }
.vo-pipe::before { content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 0; border-left: 2px dashed rgba(232,84,26,0.5); z-index: 0; transform-origin: center top; transition: transform .4s cubic-bezier(.16,1,.3,1); }
.vo-pipe:has(.vo-pipe-steps[data-armed]:not(.is-lit))::before { transform: scaleY(0); }
.vo-pipe-ico { position: relative; z-index: 1; width: 44px; height: 44px; border-radius: 50%; background: ${O}; color: #fff; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
.vo-pipe-steps { position: relative; z-index: 1; list-style: none; margin: 0; padding: 6px; display: flex; flex-wrap: wrap; gap: 6px; border-radius: 999px; background: #fff; border: 1px solid ${LINE}; box-shadow: 0 8px 20px -12px rgba(12,12,11,0.35); }
.vo-pipe-steps li { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 999px; background: rgba(12,12,11,0.06); color: ${MUTED}; font-size: 12.5px; font-weight: 800; transition: background .22s ease, color .22s ease; transition-delay: calc(400ms + var(--i, 0) * 180ms); }
.vo-pipe-steps li svg { opacity: 0.35; transition: opacity .22s ease; transition-delay: inherit; }
.vo-pipe-steps.is-lit li { background: rgba(232,84,26,0.12); color: ${O_TEXT}; }
.vo-pipe-steps.is-lit li svg { opacity: 1; }

.vo-course { border-radius: 24px; background: ${INK}; color: ${CREAM}; padding: 16px; }
.vo-course-bar { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.vo-course-bar .vo-dots i { background: rgba(242,238,231,0.22); }
.vo-course-name { font-size: 14px; font-weight: 800; }
.vo-course-ex { padding: 4px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 700; color: rgba(242,238,231,0.7); border: 1px solid rgba(242,238,231,0.2); }
.vo-course-live { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 999px; background: rgba(232,84,26,0.18); color: #FFB08F; font-size: 12px; font-weight: 800; }
.vo-course-body { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 14px; align-items: start; }
.vo-course-player { position: relative; border-radius: 12px; overflow: hidden; aspect-ratio: 16 / 9; background: #000; }
.vo-course-player img { width: 100%; height: 100%; object-fit: cover; display: block; }
/* Two stacked layers: the new lesson is decoded in the hidden one, then faded in. */
.vo-course-stage .vo-cw-layer { position: absolute; inset: 0; opacity: 0; transition: opacity .18s cubic-bezier(.4,0,.2,1); }
.vo-course-stage .vo-cw-layer[data-top] { opacity: 1; z-index: 1; }
.vo-course-stage > span { z-index: 2; }
.vo-course-player iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
.vo-course-stage { position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; margin: 0; border: 0; background: #000; cursor: pointer; touch-action: manipulation; }
.vo-course-stage:focus-visible { outline: 3px solid ${O}; outline-offset: -3px; }
@keyframes vo-now { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
.vo-course-play { position: absolute; right: 12px; bottom: 14px; width: 34px; height: 34px; border-radius: 50%; background: ${O}; border: 2px solid #fff; color: #fff; display: flex; align-items: center; justify-content: center; transition: transform .2s ease; }
.vo-course-play svg { margin-left: 3px; }
.vo-course-prog { position: absolute; left: 0; right: 0; bottom: 0; height: 4px; border-radius: 0; background: rgba(255,255,255,0.3); }
.vo-course-prog i { position: absolute; left: 0; top: 0; bottom: 0; width: 24%; border-radius: 4px; background: ${O}; }
.vo-course-now { margin: 10px 0 0; font-size: 14px; font-weight: 800; line-height: 1.3; animation: vo-now .16s cubic-bezier(.4,0,.2,1) 40ms both; }
.vo-course-now b { display: block; font-size: 11.5px; font-weight: 800; color: #FFB08F; margin-bottom: 2px; }
.vo-plats { display: flex; flex-wrap: wrap; gap: 6px; }
/* 36px to the eye, 44px to the finger (the ::before widens the hit area). */
.vo-plats button { position: relative; padding: 0 12px; min-height: 36px; border-radius: 999px; font: 700 12px/1.2 Inter, sans-serif; color: rgba(242,238,231,0.6); background: transparent; border: 1px solid rgba(242,238,231,0.16); cursor: pointer; touch-action: manipulation; transition: background .18s, color .18s, border-color .18s; }
.vo-plats button::before { content: ''; position: absolute; inset: -4px 0; }
.vo-plats button.is-on { background: ${CREAM}; color: ${INK}; border-color: ${CREAM}; }
.vo-plats button:focus-visible { outline: 2px solid ${O}; outline-offset: 2px; }
.vo-mods { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.vo-mod-all { display: none; }
.vo-mods > li.vo-mod-all > button { display: block; padding: 0 16px; text-align: center; width: 100%; min-height: 44px; border-radius: 12px; border: 1px solid rgba(242,238,231,0.22); background: transparent; color: ${CREAM}; font: 700 14px/1.2 Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.vo-mod-all button:focus-visible { outline: 2px solid ${O}; outline-offset: 2px; }
.vo-mods > li > button, .vo-mod-book { width: 100%; display: grid; grid-template-columns: 88px minmax(0, 1fr) 20px; align-items: center; gap: 9px; padding: 4px 7px 4px 4px; border-radius: 12px; background: rgba(242,238,231,0.05); border: 1.5px solid transparent; color: inherit; font: inherit; text-align: left; }
.vo-mods > li > button { cursor: pointer; touch-action: manipulation; transition: border-color .2s ease, background .2s ease; }
.vo-mods > li > button.is-on { border-color: ${O}; background: rgba(232,84,26,0.12); }
.vo-mods > li > button:focus-visible { outline: 2px solid ${O}; outline-offset: 2px; }
.vo-mod-img { display: block; width: 88px; height: 50px; border-radius: 7px; overflow: hidden; background: #fff; }
.vo-mod-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.vo-mod-t { min-width: 0; display: flex; flex-direction: column; gap: 1px; font-size: 12.5px; font-weight: 700; line-height: 1.25; }
.vo-mod-t b { font-size: 11.5px; font-weight: 800; color: #FFB08F; }
/* Compact 44px rows with one-line titles, so the player column sets the
   height on desktop and the window stays short on phones. */
@media all {
  .vo-mods > li > button, .vo-mod-book { grid-template-columns: 64px minmax(0, 1fr) 20px; padding: 3px 7px 3px 3px; }
  .vo-mod-img, .vo-mod-pdf { width: 64px; height: 36px; border-radius: 6px; }
  .vo-mod-pdf b { display: none; }
  .vo-mod-t { display: block; white-space: nowrap; }
  .vo-mod-t b { display: block; }
  .vo-mod-t, .vo-mod-t b { overflow: hidden; text-overflow: ellipsis; }
}
.vo-mod-ok { width: 20px; height: 20px; border-radius: 50%; background: ${O}; color: #fff; display: inline-flex; align-items: center; justify-content: center; }
.vo-mod-pdf { width: 88px; height: 50px; border-radius: 7px; background: ${CREAM}; color: ${INK}; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
.vo-mod-pdf b { font-size: 12px; font-weight: 900; color: ${O_TEXT}; }
@media (hover: hover) and (pointer: fine) {
  .vo-takes:hover .vo-take { box-shadow: 0 20px 36px -14px rgba(12,12,11,0.65), 0 0 0 1px rgba(12,12,11,0.2); }
  .vo-take:hover { transform: rotate(0deg) translateY(-6px) scale(1.04); z-index: 5; }
  .vo-raw:hover .vo-tl-head { transform: translateX(46cqw); }
  .vo-thumb:hover img { transform: translateY(-4px) scale(1.03); box-shadow: 0 18px 30px -14px rgba(12,12,11,0.6), 0 0 0 1px ${LINE}; }
  .vo-plats button:not(.is-on):hover { color: ${CREAM}; border-color: rgba(242,238,231,0.5); background: rgba(242,238,231,0.08); }
  .vo-mods > li > button:not(.is-on):hover { background: rgba(242,238,231,0.09); }
  .vo-course-stage:hover .vo-course-play { transform: scale(1.1); }
  .vo-text-link:hover { color: ${O_TEXT}; }
  .vo-text-link:hover .vo-arrow { transform: translateX(3px); }
  .vo-hero .fn-btn:hover { transform: translateY(-2px); }
  .vo-plan { transition: border-color .2s, transform .2s cubic-bezier(.16,1,.3,1); }
  .vo-plan:hover { transform: translateY(-3px); }
  .vo .fn-btn:not(.vo-plan-btn), .vo .vo-btn-ghost:not(.vo-plan-btn) { transition: transform .2s cubic-bezier(.16,1,.3,1), background .15s, color .15s; }
  .vo .fn-btn:not(.vo-plan-btn):hover, .vo .vo-btn-ghost:not(.vo-plan-btn):hover { transform: translateY(-2px); }
}
.vo-course-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 12px; margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(242,238,231,0.12); font-size: 13px; font-weight: 700; color: rgba(242,238,231,0.7); }
.vo-course-foot .vo-pill { margin-left: auto; }

/* ---------------- Answer ---------------- */
.vo-answer-sec { padding: 88px 0; }
.vo-answer-grid { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 56px; align-items: center; }
.vo-answer { padding: 36px 40px; border-radius: 20px; background: #fff; border: 1px solid ${LINE}; border-left: 4px solid ${O}; }
.vo .vo-answer-q { margin: 0 0 14px; font-size: 24px; font-weight: 900; letter-spacing: -0.025em; line-height: 1.25; color: ${INK}; }
.vo-answer p { margin: 0; font-size: 18px; line-height: 1.65; color: ${TEXT}; }
.vo-facts { list-style: none; margin: 0; padding: 0; border-top: 2px solid ${INK}; }
.vo-facts li { display: grid; grid-template-columns: 112px minmax(0, 1fr); align-items: baseline; gap: 16px; padding: 14px 0; border-bottom: 1px solid ${LINE}; }
.vo-facts strong { white-space: nowrap; font-size: 22px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.2; color: ${INK}; }
.vo-facts span { font-size: 15px; line-height: 1.45; color: ${MUTED}; }

/* ---------------- Real work ---------------- */
.vo-work .fn-lead { color: rgba(242,238,231,0.72); }
.vo-tube { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.vo-tube .vo-stage { border-radius: 20px; }
/* Asymmetric media: Shorts (or the course edit) 8 / 12, the podcast 4 / 12. */
.vo-work-split { display: grid; grid-template-columns: minmax(0, 8fr) minmax(0, 4fr); gap: 48px; align-items: start; margin-top: 64px; padding-top: 32px; border-top: 1px solid rgba(242,238,231,0.14); }
.vo-work-split-course { margin-top: 0; padding-top: 0; border-top: 0; }
.vo-work-split .vo-shorts-head { margin: 0 0 20px; padding: 0; border: 0; }
.vo-work-split .vo-shorts { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.vo-pod { min-width: 0; }
.vo .vo-pod-h { margin: 0 0 16px; font-size: 20px; font-weight: 800; letter-spacing: -0.015em; line-height: 1.3; color: ${CREAM}; }
.vo-pod-copy p { margin: 16px 0 0; font-size: 15px; line-height: 1.6; color: rgba(242,238,231,0.7); }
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

.vo-lesson { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 0; border-radius: 22px; overflow: hidden; background: #1A1917; border: 1px solid rgba(242,238,231,0.12); }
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
.vo-turn { display: flex; gap: 14px; margin-top: 32px; padding: 28px 30px; border-radius: 20px; background: ${INK}; color: ${CREAM}; }
.vo-turn p { margin: 0; font-size: 18px; line-height: 1.6; font-weight: 600; }

/* ---------------- What you get ---------------- */
.vo-gets { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 80px; align-items: start; }
.vo-gets-side { position: sticky; top: 112px; }
.vo-gets-side .fn-lead { margin-top: 18px; }
.vo-gets-price { margin-top: 32px; display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; padding-top: 20px; border-top: 2px solid ${INK}; }
.vo-gets-price strong { font-size: 64px; font-weight: 900; letter-spacing: -0.05em; line-height: 1; color: ${INK}; }
.vo-gets-price span { font-size: 16px; font-weight: 600; color: ${MUTED}; }
.vo-gets-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 40px; }
.vo-gets-list li { display: grid; grid-template-columns: 40px minmax(0, 1fr); gap: 16px; padding: 24px 0; border-top: 1px solid ${LINE}; }
.vo-gets-list li:nth-child(-n+2) { border-top: 2px solid ${INK}; }
.vo-gets-ico { width: 40px; height: 40px; border-radius: 10px; background: ${INK}; color: ${CREAM}; display: inline-flex; align-items: center; justify-content: center; }
.vo-gets-list li:first-child .vo-gets-ico { background: ${O}; color: #fff; }
.vo-gets-n { font-size: 16px; font-weight: 900; font-variant-numeric: tabular-nums; }
.vo-gets-list .fn-h3 { margin: 6px 0 8px; }
/* The course list is a sequence: one numbered column. */
.vo-gets-num { grid-template-columns: minmax(0, 1fr); }
.vo-gets-num li:nth-child(2) { border-top-width: 1px; border-top-color: ${LINE}; }
.vo-gets-list p { margin: 0; font-size: 15.5px; line-height: 1.6; color: ${MUTED}; }
.vo-not { margin-top: 56px; display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 80px; padding: 32px 0 0; border-top: 1px dashed rgba(12,12,11,0.25); }
.vo-not .fn-h3 { margin: 0; }
.vo-not ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.vo-not li { display: flex; gap: 12px; font-size: 16px; line-height: 1.6; color: ${TEXT}; }

/* ---------------- Steps / timeline ---------------- */
.vo-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; position: relative; }
.vo-steps-sec .fn-lead { color: rgba(242,238,231,0.72); }
/* Track and fill end at the last node (left of the 4th column + node centre). */
.vo-steps::before, .vo-steps::after { content: ''; position: absolute; left: 32px; right: calc(25% - 24px); top: 31px; height: 2px; border-radius: 2px; background: rgba(242,238,231,0.18); }
.vo-steps::after { background: ${O}; transform-origin: left center; }
.vo-steps-time::before, .vo-steps-time::after { top: 63px; }
.vo-steps li { position: relative; min-width: 0; }
.vo-node { position: relative; z-index: 1; width: 64px; height: 64px; border-radius: 50%; background: #1C1B19; border: 1px solid rgba(242,238,231,0.18); color: ${CREAM}; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 24px; }
.vo-node::before { content: ''; position: absolute; inset: -1px; border-radius: 50%; background: ${O}; }
.vo-node svg { position: relative; }
.vo-node-n { position: absolute; z-index: 1; right: -4px; top: -4px; width: 24px; height: 24px; border-radius: 50%; background: ${CREAM}; color: ${INK}; font-size: 12px; font-weight: 900; display: flex; align-items: center; justify-content: center; }
.vo-when { display: inline-flex; align-items: center; height: 32px; margin-bottom: 0; font-size: 14px; font-weight: 800; color: ${O}; }
.vo-steps-time .vo-when { display: flex; }
.vo-steps .fn-h3 { color: ${CREAM}; }
.vo-steps p { margin: 0; font-size: 16px; line-height: 1.6; color: rgba(242,238,231,0.66); }
.vo-steps-end { display: flex; gap: 10px; align-items: center; margin: 48px 0 0; font-size: 16px; font-weight: 700; color: ${CREAM}; max-width: max-content; }
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .vo-steps { view-timeline-name: --vo-steps; }
    .vo-steps::after { animation: vo-fill-x linear both; animation-timeline: --vo-steps; animation-range: cover 20% cover 55%; }
    .vo-node::before { animation: vo-on linear both; animation-timeline: --vo-steps; animation-range: cover calc(19% + var(--i) * 11.6%) cover calc(22% + var(--i) * 11.6%); }
    .vo-steps-time .vo-when { animation: vo-when linear both; animation-timeline: --vo-steps; animation-range: cover calc(19% + var(--i) * 11.6%) cover calc(22% + var(--i) * 11.6%); }
  }
  @supports not (animation-timeline: view()) {
    .vo-steps[data-armed]::after { transform: scaleX(0); transition: transform .7s cubic-bezier(.16,1,.3,1); }
    .vo-steps[data-armed][data-lit]::after { transform: scaleX(1); }
    .vo-steps[data-armed] .vo-node::before, .vo-steps-time[data-armed] .vo-when { opacity: 0; transition: opacity .3s ease; transition-delay: calc(var(--i) * 120ms + 120ms); }
    .vo-steps-time[data-armed] .vo-when { opacity: .5; }
    .vo-steps[data-armed][data-lit] .vo-node::before, .vo-steps-time[data-armed][data-lit] .vo-when { opacity: 1; }
  }
}
@keyframes vo-fill-x { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes vo-fill-y { from { transform: scaleY(0); } to { transform: scaleY(1); } }
@keyframes vo-on { from { opacity: 0; } to { opacity: 1; } }
@keyframes vo-when { from { opacity: .5; } to { opacity: 1; } }
.vo-steps-end .vo-tick { margin-top: 0; }

/* ---------------- Plans ---------------- */
.vo-door { display: flex; gap: 20px; align-items: center; padding: 24px 28px; margin-bottom: 20px; border-radius: 20px; background: #fff; border: 1.5px solid ${O}; }
.vo-door .fn-h3 { margin: 0 0 4px; }
.vo-door p { margin: 0; font-size: 16px; line-height: 1.6; color: ${TEXT}; }
.vo-plans { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) minmax(0, 1fr); gap: 16px; align-items: stretch; }
.vo-plan { position: relative; display: flex; flex-direction: column; padding: 32px; border-radius: 22px; background: rgba(255,255,255,0.62); border: 1px solid ${LINE}; transition: border-color .2s; }
.vo-plan-featured { background: ${INK}; color: ${CREAM}; border-color: ${INK}; box-shadow: 0 24px 48px -28px rgba(12,12,11,0.35); padding-top: 40px; }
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
  .vo-plan:not(.vo-plan-featured):hover { border-color: ${O}; }
  .vo-plan:not(.vo-plan-featured):hover .vo-btn-ghost { background: ${INK}; color: ${CREAM}; }
}

/* ---------------- Proof strip ---------------- */
.vo-results { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 0.85fr); gap: 16px; }
.vo-result { position: relative; display: flex; flex-direction: column; gap: 16px; padding: 32px; border-radius: 20px; background: rgba(255,255,255,0.04); border: 1px solid rgba(242,238,231,0.14); color: ${CREAM}; text-decoration: none; transition: border-color .2s; }
.vo-result p { margin: 0; font-size: 15px; line-height: 1.6; color: rgba(242,238,231,0.66); }
.vo-result .vo-more { margin-top: auto; justify-content: flex-start; }
.vo-big { font-size: clamp(36px, 3.2vw, 48px); font-weight: 900; letter-spacing: -0.045em; line-height: 1; color: ${CREAM}; }
/* Count-ups keep their final width, so nothing beside them moves. */
.vo-big-n { display: inline-block; min-width: 4.1ch; text-align: left; }
.vo-big-n-4 { min-width: 3.6ch; }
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
.vo-cmp-col.is-ours { background: ${INK}; color: ${CREAM}; border-color: ${INK}; }
.vo-cmp-m { display: none; }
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
.vo-detail > .vo-detail-h { position: sticky; top: 112px; align-self: start; }
.vo-dated { margin: 24px 0 0; font-size: 14px; font-weight: 700; color: ${INK}; }
.vo-dated + .vo-table-wrap { margin-top: 10px; }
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

/* ---------------- Podcast episode (inside the Work band) ---------------- */
.vo-video { position: relative; display: block; border-radius: 18px; overflow: hidden; background: ${INK}; aspect-ratio: 16 / 9; }
.vo-video img { width: 100%; height: 100%; object-fit: cover; display: block; opacity: 0.92; transition: opacity .2s; }
.vo-video:hover img { opacity: 1; }
.vo-video:focus-visible { outline: 3px solid ${O}; outline-offset: 3px; }
.vo-play { position: absolute; left: 14px; bottom: 14px; width: 48px; height: 48px; border-radius: 50%; background: ${O}; color: #fff; display: flex; align-items: center; justify-content: center; }
.vo-play svg { margin-left: 2px; }
.vo-video-label { position: absolute; left: 70px; bottom: 22px; padding: 6px 12px; border-radius: 999px; background: rgba(12,12,11,0.82); color: #fff; font-size: 13px; font-weight: 700; white-space: nowrap; }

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
  .vo-board-stage { padding-right: 160px; }
  .vo-fan { transform: scale(0.92); transform-origin: top right; }
  .vo-shorts { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .vo-results { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .vo-work-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .vo-work-split-course { grid-template-columns: minmax(0, 1fr); }
  .vo-work-split-course .vo-pod { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px 32px; align-items: start; }
  .vo-work-split-course .vo-pod-h { grid-column: 1 / -1; }
  .vo-result-wall { grid-column: 1 / -1; }
  .vo-links { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .vo-cmp { grid-template-columns: 130px repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 1024px) {
  .vo-sec { padding: 96px 0; }
  .vo-hero { padding: 112px 0 72px; }
  .vo-hero-grid, .vo-hero-course { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .vo-hero-copy { display: contents; }
  /* Phones and tablets: the price before the visual. */
  .vo-price { order: 1; margin-top: 16px; }
  .vo-asks { order: 2; }
  .vo-micro { order: 3; }
  .vo-hero-visual { max-width: 720px; margin-top: 32px; order: 4; }
  .vo-chips { order: 5; margin-top: 28px; }
  .vo-hf { order: 6; }
  .vo-detail > .vo-detail-h { position: static; }
  .vo-answer-grid, .vo-problem, .vo-gets, .vo-not, .vo-founder, .vo-faq-grid, .vo-detail { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .vo-problem-h, .vo-gets-side, .vo-faq-side { position: static; }
  .vo-who { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .vo-who li:nth-child(3) { padding-left: 0; border-left: 0; }
  .vo-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 48px; }
  .vo-steps::before, .vo-steps::after { display: none; }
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
  .vo-sec { padding: 64px 0; }
  .vo-sec-tight { padding: 56px 0; }
  .vo-micro { font-size: 14px; text-align: center; margin-top: 6px; }
  .vo-head { margin-bottom: 36px; }
  /* globals.css gives every section 56px with !important on phones; the hero needs room for the fixed nav */
  .vo .vo-hero { padding-top: 124px !important; }
  .vo .fn-container { padding-left: 20px; padding-right: 20px; }
  .vo-h1, .vo-hero-course .vo-h1 { font-size: clamp(32px, 8.8vw, 38px); line-height: 1.02; }
  .vo-hero-course .vo-h1 { font-size: clamp(30px, 8.2vw, 36px); }
  .vo-lede { font-size: 17px; line-height: 1.5; margin-top: 14px; }
  .vo-asks { flex-direction: column; align-items: stretch; gap: 4px; margin-top: 20px; }
  .vo-asks .fn-btn { width: 100%; white-space: normal; }
  .vo-text-link { align-self: center; }
  .vo-hero-visual { margin-top: 20px; }
  .vo-price { font-size: 15px; }
  .vo-price strong { font-size: 20px; }
  .vo-chips { gap: 8px; margin-top: 14px; }
  
  .vo-hf { margin-top: 28px; gap: 14px; padding: 14px; align-items: start; }
  .vo-hf-face { width: 72px; height: 72px; border-radius: 16px; }
  .vo-hf-name a { font-size: 16px; }
  .vo-hf-name { flex-direction: column; align-items: flex-start; gap: 2px; }
  .vo-hf-name span { font-size: 13.5px; }
  .vo-hf-cred { font-size: 14px; }

  /* Board on phones: player, the Shorts in a row, a swipeable thumbnail row, the tally */
  .vo-board { padding: 14px; border-radius: 22px; }
  .vo-board-head { margin-bottom: 12px; }
  .vo-board-title { font-size: 14px; }
  .vo-board-stage { padding-right: 0; }
  .vo-fan { position: relative; right: auto; top: auto; width: auto; height: auto; transform: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 12px; }
  .vo-fan .vo-short { position: relative; left: auto; top: auto; width: 100%; transform: none; box-shadow: none; border-radius: 12px; }
  /* The same thumbnails show in Work, so the hero drops the scroller. */
  .vo-thumbs-wrap { display: none; }
  .vo-yt-info { padding: 12px; }
  .vo-yt-info span span { display: none; }
  .vo-yt-info strong { font-size: 14px; }
  /* One ruled line: 5 long-form, 20 Shorts, 5 thumbnails. */
  .vo-tally { gap: 12px; margin-top: 12px; }
  .vo-tally li { padding: 8px 0 0; grid-template-columns: auto minmax(0, 1fr); column-gap: 6px; }
  .vo-tally strong { font-size: 22px; }
  .vo-tally-l { font-size: 12px; }
  .vo-cells { display: none; }

  /* Course flow on phones: the finished course only (Problem and the timeline
     already explain raw to finished), first lessons plus the workbook. */
  .vo-raw, .vo-pipe { display: none; }
  .vo-mods:not([data-all]) > .vo-mod-extra { display: none; }
  .vo-mod-all { display: block; }
  .vo-raw { padding: 14px 12px 12px; border-radius: 20px; }
  .vo-raw-top { margin-bottom: 8px; }
  .vo-flow-label { font-size: 13.5px; }
  .vo-raw-meta { font-size: 12px; }
  .vo-takes { aspect-ratio: 16 / 5.2; }
  .vo-take { width: 45%; border-radius: 8px; }
  .vo-take-1 { left: 26%; }
  .vo-take-rec { left: 5px; top: 5px; font-size: 8.5px; padding: 2px 5px; }
  .vo-take-name { left: 5px; bottom: 5px; font-size: 9px; padding: 2px 5px; }
  .vo-tl { margin-top: 10px; padding: 6px; }
  .vo-tl-a { height: 18px; }
  .vo-pipe { padding: 12px 0; gap: 8px; }
  .vo-pipe-ico { width: 38px; height: 38px; }
  .vo-pipe-steps { padding: 4px; gap: 4px; }
  .vo-pipe-steps { flex-wrap: nowrap; }
  .vo-pipe-steps li { padding: 5px 8px; font-size: 11.5px; gap: 4px; }
  .vo-course { padding: 12px; border-radius: 20px; }
  .vo-course-body { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .vo-course-bar { gap: 8px; }
  .vo-course-ex { padding: 3px 8px; font-size: 11px; }
  .vo-course-live { padding: 4px 8px; font-size: 11.5px; }
  .vo-mods > li > button, .vo-mod-book { min-height: 44px; }
  .vo-mod-t { font-size: 13px; }
  .vo-pipe-steps svg { display: none; }
  .vo-course-now { margin-top: 8px; }
  .vo-course-foot { gap: 10px 8px; }
  .vo-course-mins { flex: 1 1 auto; }
  .vo-plats { order: 3; flex: 1 1 100%; flex-wrap: nowrap; gap: 4px; }
  .vo-plats button { flex: 1 1 auto; min-height: 44px; padding: 0 6px; font-size: 12.5px; }
  .vo-plats button::before { display: none; }

  .vo-answer-sec { padding: 56px 0; }
  .vo-answer { padding: 24px 22px; }
  .vo .vo-answer-q { font-size: 20px; }
  .vo-answer p { font-size: 16.5px; }
  .vo-facts li { grid-template-columns: 92px minmax(0, 1fr); gap: 12px; }
  .vo-facts strong { font-size: 20px; }
  .vo-facts span { font-size: 14px; }

  .vo-tube-meta { flex-direction: column; align-items: flex-start; }
  .vo-tube-chips { width: 100%; }
  .vo-tube-chips button { flex: 1 1 auto; }
  .vo-stage-play { width: 48px; height: 48px; left: 12px; bottom: 12px; }
  .vo-stage-len { left: 68px; bottom: 23px; font-size: 12px; }
  .vo-shorts-head { margin-top: 48px; padding-top: 24px; }
  .vo-shorts, .vo-work-split .vo-shorts { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .vo-shorts .vo-short:nth-child(n+5) { display: none; }
  .vo-work-split, .vo-work-split-course .vo-pod { grid-template-columns: minmax(0, 1fr); gap: 40px; margin-top: 48px; padding-top: 24px; }
  .vo-work-split-course { margin-top: 0; padding-top: 0; }
  .vo-work-split-course .vo-pod { margin-top: 0; padding-top: 0; gap: 0; }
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
  .vo-gets-list { grid-template-columns: minmax(0, 1fr); }
  .vo-gets-list li { padding: 20px 0; }
  .vo-gets-list li:nth-child(2) { border-top-width: 1px; border-top-color: ${LINE}; }
  .vo-not { margin-top: 40px; }

  .vo-steps { grid-template-columns: minmax(0, 1fr); row-gap: 0; }
  .vo-steps li { display: grid; grid-template-columns: 56px minmax(0, 1fr); column-gap: 18px; padding-bottom: 32px; }
  /* Vertical line through the nodes, filled with scaleY as it scrolls. */
  .vo-steps::before, .vo-steps::after { display: block; left: 27px; right: auto; top: 28px; bottom: 64px; width: 2px; height: auto; }
  .vo-steps-time::before, .vo-steps-time::after { top: 60px; }
  .vo-steps::after { transform-origin: center top; }
  /* The line ends at the last node: an ink mask under the last node. */
  .vo-steps li:last-child::before { content: ''; position: absolute; z-index: 1; left: 18px; width: 20px; top: 56px; bottom: 0; background: ${INK}; }
  .vo-steps-time li:last-child::before { top: 84px; }
  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) { .vo-steps::after { animation-name: vo-fill-y; } }
    @supports not (animation-timeline: view()) {
      .vo-steps[data-armed]::after { transform: scaleY(0); }
      .vo-steps[data-armed][data-lit]::after { transform: scaleY(1); }
    }
  }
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
  .vo-cmp { display: none; }
  .vo-cmp-m { display: grid; gap: 12px; }
  .vo-cmp-m .vo-cmp-col { display: block; padding: 0 20px; }
  .vo-cmp-m .vo-cmp-cell { display: block; }
  .vo-cmp-fold summary { list-style: none; cursor: pointer; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; min-height: 56px; padding: 18px 28px 18px 0; position: relative; }
  .vo-cmp-fold summary::-webkit-details-marker { display: none; }
  .vo-cmp-fold summary::after { content: '+'; position: absolute; right: 0; top: 16px; font-size: 22px; font-weight: 700; color: ${O_TEXT}; }
  .vo-cmp-fold[open] summary::after { content: '\\2212'; }
  .vo-cmp-fold summary h3 { margin: 0; font-size: 17px; font-weight: 800; }
  .vo-cmp-fold summary p { margin: 0; font-size: 14px; font-weight: 700; color: ${O_TEXT}; }
  .vo-cmp-fold summary:focus-visible { outline: 3px solid ${O}; outline-offset: 3px; border-radius: 8px; }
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

  .vo-video-label { left: 66px; bottom: 21px; font-size: 12.5px; }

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
/* ---------------- Motion ---------------- */
@media (prefers-reduced-motion: no-preference) {
  /* Hero entrance on load. Never the H1 (LCP on the course page) and never
     the poster image: the board and the course flow only lift (no fade), so
     the poster paints at once. */
  .vo-lede, .vo-price, .vo-asks, .vo-micro, .vo-chips, .vo-hf { animation: vo-rise .48s cubic-bezier(.16,1,.3,1) both; }
  .vo-lede { animation-delay: 80ms; }
  .vo-price { animation-delay: 140ms; }
  .vo-asks { animation-delay: 200ms; }
  .vo-micro { animation-delay: 240ms; }
  .vo-chips { animation-delay: 260ms; }
  .vo-hf { animation-delay: 320ms; }
  .vo-board, .vo-flow { animation: vo-lift .48s cubic-bezier(.16,1,.3,1) 160ms both; }
  /* Tally cells draw in from the left, 25ms apart (the 20-cell row capped at 400ms). */
  .vo-cells i { animation: vo-cell .22s cubic-bezier(.16,1,.3,1) both; animation-delay: calc(300ms + var(--d, 0ms)); }

  /* Scroll reveals with stagger (components/motion/Lit): the HTML is the
     final state; children hide only once armed below the fold. */
  .vo-stagger > * { transition: opacity .5s cubic-bezier(.16,1,.3,1), transform .5s cubic-bezier(.16,1,.3,1), border-color .2s; }
  .vo-stagger[data-armed]:not([data-lit]) > * { opacity: 0; transform: translateY(16px); }
  .vo-stagger > :nth-child(2) { transition-delay: 60ms; }
  .vo-stagger > :nth-child(3) { transition-delay: 120ms; }
  .vo-stagger > :nth-child(n+4) { transition-delay: 180ms; }
  .vo-stagger[data-lit] > * { transition-delay: 0s, 0s, 0s; }
  .vo-stagger[data-lit] > :nth-child(2) { transition-delay: 60ms, 60ms, 0s; }
  .vo-stagger[data-lit] > :nth-child(3) { transition-delay: 120ms, 120ms, 0s; }
  .vo-stagger[data-lit] > :nth-child(n+4) { transition-delay: 180ms, 180ms, 0s; }

  /* The one parallax: the hero Shorts fan, desktop only, tiles 0 and 2 in
     opposite directions. 'translate' composes with each tile's rotation. */
  @media (min-width: 1181px) {
    @supports (animation-timeline: view()) {
      .vo-fan { view-timeline-name: --vo-fan; }
      .vo-fan-0 { animation: vo-par-up linear both; animation-timeline: --vo-fan; animation-range: cover 0% cover 60%; }
      .vo-fan-2 { animation: vo-par-down linear both; animation-timeline: --vo-fan; animation-range: cover 0% cover 60%; }
    }
  }
}
@keyframes vo-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes vo-lift { from { transform: translateY(12px); } to { transform: none; } }
@keyframes vo-cell { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes vo-par-up { from { translate: 0 10px; } to { translate: 0 -10px; } }
@keyframes vo-par-down { from { translate: 0 -10px; } to { translate: 0 10px; } }

@media (prefers-reduced-motion: reduce) {
  .vo-course-now { animation: none; }
  .vo-course-stage .vo-cw-layer, .vo-pipe::before { transition: none; }
  .vo-pipe-steps li { background: rgba(232,84,26,0.12); color: ${O_TEXT}; }
  .vo-pipe-steps li svg { opacity: 1; }
  .vo-short video, .vo-arrow, .vo-stage-play { transition: none; }
  .vo-take, .vo-tl-head, .vo-thumb img, .vo-pipe-steps li, .vo-pipe-steps li svg, .vo-mods > li > button, .vo-mod-img img, .vo-plats button, .vo-course-play, .vo-text-link, .vo-hero .fn-btn, .vo-plan, .vo .fn-btn, .vo .vo-btn-ghost { transition: none !important; }
  .vo .fn-btn:hover, .vo .vo-btn-ghost:hover, .vo-raw:hover .vo-tl-head, .vo-stage-btn:hover .vo-stage-play { transform: none !important; }
  .vo-pipe-steps li { transition-delay: 0s !important; }
  .vo-take:hover, .vo-thumb:hover img, .vo-mods > li > button.is-on, .vo-mods > li > button.is-on .vo-mod-img img, .vo-hero .fn-btn:hover, .vo-plan:hover { transform: none !important; }
}
`;
