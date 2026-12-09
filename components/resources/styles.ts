import { AUDIENCES } from '@/lib/resources';

/**
 * Styles for /resources, prefixed rs-, sitting inside main.fn (FUNNEL_CSS
 * supplies the container, type scale, button and FAQ accordion).
 *
 * Performance: no backdrop-filter and no large blurs. Hover only changes
 * transform, opacity and border-color, only on a real pointer and not while
 * Lenis is mid smooth-scroll; movement only without reduced motion.
 */

/** Filter rules, one set per audience: hide cards that do not match, and
 *  show a section's empty note when nothing in it matches. */
const FILTER_CSS = AUDIENCES.map(
  ({ key }) => `
.rs-hub[data-filter="${key}"] .rs-item:not([data-aud~="${key}"]) { display: none; }
.rs-hub[data-filter="${key}"] .rs-list:not(:has(.rs-item[data-aud~="${key}"])) .rs-empty { display: block; }`,
).join('');

export const RESOURCES_CSS = `
.rs .sp-acc { color: #E8541A; }
.rs-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* Hero */
.rs-hero { padding: 148px 0 72px !important; }
.rs-hero-grid { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr); gap: 40px 72px; align-items: end; }
.rs-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; margin: 0 0 20px; padding: 0; list-style: none; font-size: 14px; color: #6E6B63; }
.rs-crumbs a { color: #55524B; text-decoration: none; display: inline-flex; align-items: center; min-height: 44px; }
.rs-crumbs a:focus-visible { outline: 3px solid #E8541A; outline-offset: 2px; border-radius: 4px; }
.rs-h1 { max-width: 20ch; margin: 0; }
.rs-lede { margin: 24px 0 0; font-size: 19px; line-height: 1.6; color: #3E3D3A; max-width: 56ch; text-wrap: pretty; }

.rs-index { padding: 24px; border-radius: 18px; background: #FBF9F5; border: 1px solid rgba(12,12,11,0.1); }
.rs-index-row { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 16px; align-items: center; padding: 14px 0; border-top: 1px solid rgba(12,12,11,0.1); color: #0C0C0B; text-decoration: none; min-height: 44px; }
.rs-index-row:first-child { border-top: 0; padding-top: 0; }
.rs-index-row:last-child { padding-bottom: 0; }
.rs-index-n { font-size: 34px; font-weight: 900; letter-spacing: -0.04em; line-height: 1; min-width: 1.4ch; font-variant-numeric: tabular-nums; }
.rs-index-row.is-live .rs-index-n { color: #E8541A; }
.rs-index-t { display: block; font-size: 16px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.3; }
.rs-index-s { display: block; font-size: 14px; line-height: 1.45; color: #6E6B63; }
a.rs-index-row:focus-visible { outline: 3px solid #E8541A; outline-offset: 4px; border-radius: 8px; }

/* Answer band */
.rs-answer { padding: 0 0 8px !important; }
.rs-answer-grid { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 16px 56px; padding-top: 44px; border-top: 1px solid rgba(12,12,11,0.14); }
.rs-answer-h { margin: 0; font-size: clamp(22px, 2.1vw, 28px); font-weight: 900; letter-spacing: -0.025em; line-height: 1.18; text-wrap: balance; }
.rs-answer-p { margin: 0; font-size: 18px; line-height: 1.65; color: #3E3D3A; max-width: 66ch; text-wrap: pretty; }
.rs-answer-p a, .rs-prose a { color: #0C0C0B; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 3px; }

/* Filter */
.rs-filter { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; margin: 0 0 40px; }
.rs-filter-label { margin: 0; font-size: 15px; font-weight: 700; color: #3E3D3A; }
.rs-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.rs-chip { min-height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid rgba(12,12,11,0.16); background: #FBF9F5; color: #0C0C0B; font: 600 15px/1 Inter, sans-serif; cursor: pointer; touch-action: manipulation; transition: border-color .2s, background-color .2s, color .2s; }
.rs-chip[aria-pressed="true"] { background: #0C0C0B; border-color: #0C0C0B; color: #F2EEE7; }
.rs-chip:focus-visible { outline: 3px solid #E8541A; outline-offset: 2px; }

/* Section heads */
.rs-sec { padding: 96px 0 !important; scroll-margin-top: 96px; }
.rs-sec-tight { padding-top: 56px !important; }
.rs-head { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 12px 40px; margin: 0 0 32px; }
.rs-head .fn-h2 { max-width: 20ch; }
.rs-head-p { margin: 0; font-size: 17px; line-height: 1.6; color: #55524B; max-width: 46ch; }

.rs-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 20px; }
.rs-list > li { display: flex; min-width: 0; }
.rs-list > li.rs-empty { display: none; }
.rs-empty p { margin: 0; padding: 22px 24px; border-radius: 18px; border: 1px dashed rgba(12,12,11,0.22); font-size: 16px; line-height: 1.55; color: #55524B; }
.rs-live { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.rs-planned { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.rs-empty { grid-column: 1 / -1; }

/* Live cards */
/* padding needs !important: globals.css pads every article on phones. */
.rs .rs-card { padding: 0 !important; }
.rs-card { position: relative; flex: 1; display: flex; flex-direction: column; border-radius: 18px; background: #FFFFFF; border: 1px solid rgba(12,12,11,0.1); overflow: hidden; transition: transform .28s cubic-bezier(.16,1,.3,1), border-color .2s; }
.rs-card-body { display: flex; flex-direction: column; flex: 1; padding: 26px 28px 24px; }
.rs-tags { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 14px; }
.rs-type { display: inline-flex; align-items: center; min-height: 26px; padding: 0 11px; border-radius: 999px; background: #0C0C0B; color: #F2EEE7; font-size: 13px; font-weight: 700; letter-spacing: 0.01em; }
.rs-free { display: inline-flex; align-items: center; min-height: 26px; padding: 0 11px; border-radius: 999px; background: rgba(232,84,26,0.1); color: #C9440F; font-size: 13px; font-weight: 700; }
.rs-for { margin: 0 0 8px; font-size: 14px; line-height: 1.45; color: #6E6B63; }
.rs-title { margin: 0; font-size: clamp(22px, 2vw, 26px); font-weight: 900; letter-spacing: -0.025em; line-height: 1.18; text-wrap: balance; }
.rs-link { color: inherit; text-decoration: none; }
.rs-link::after { content: ''; position: absolute; inset: 0; z-index: 1; border-radius: 18px; }
.rs-link:focus-visible { outline: none; }
.rs-link:focus-visible::after { outline: 3px solid #E8541A; outline-offset: 3px; }
.rs-summary { margin: 12px 0 0; font-size: 16px; line-height: 1.6; color: #3E3D3A; text-wrap: pretty; }
.rs-gets { list-style: none; margin: 18px 0 22px; padding: 0; display: grid; gap: 9px; }
.rs-gets li { position: relative; padding-left: 26px; font-size: 15px; line-height: 1.5; color: #3E3D3A; }
.rs-gets li::before { content: ''; position: absolute; left: 3px; top: 7px; width: 10px; height: 5px; border-left: 2px solid #E8541A; border-bottom: 2px solid #E8541A; transform: rotate(-45deg); }
.rs-foot { margin-top: auto; padding-top: 18px; border-top: 1px solid rgba(12,12,11,0.1); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 20px; }
.rs-meta { margin: 0; display: flex; flex-wrap: wrap; gap: 6px 22px; }
.rs-meta div { display: flex; flex-direction: column; gap: 2px; }
.rs-meta dt { font-size: 12px; font-weight: 700; color: #6E6B63; }
.rs-meta dd { margin: 0; font-size: 14px; font-weight: 600; color: #0C0C0B; }
.rs-go { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px; border-radius: 999px; background: #E8541A; color: #fff; font-size: 15px; font-weight: 700; white-space: nowrap; }
.rs-go svg { transition: transform .28s cubic-bezier(.16,1,.3,1); }

/* Card graphics */
.rs-g { position: relative; height: 208px; display: grid; place-items: center; background: #EDE7DC; border-bottom: 1px solid rgba(12,12,11,0.08); overflow: hidden; }
.rs-g::before { content: ''; position: absolute; inset: 0; background-image: radial-gradient(rgba(12,12,11,0.09) 1px, transparent 1px); background-size: 16px 16px; }
.rs-g > * { position: relative; }
.rs-win { width: min(300px, 82%); border-radius: 12px; background: #0C0C0B; color: #F2EEE7; padding: 0 0 12px; box-shadow: 0 18px 36px -22px rgba(12,12,11,0.6); }
.rs-win-bar { display: flex; align-items: center; gap: 5px; padding: 10px 12px; border-bottom: 1px solid rgba(242,238,231,0.1); margin-bottom: 8px; }
.rs-win-bar i { width: 7px; height: 7px; border-radius: 50%; background: rgba(242,238,231,0.25); }
.rs-win-bar span { margin-left: 8px; font-size: 11px; font-weight: 600; color: rgba(242,238,231,0.6); }
.rs-seg { display: grid; grid-template-columns: 50px minmax(0, 1fr); gap: 10px; align-items: start; padding: 6px 12px; }
.rs-seg-tag { font-size: 10px; font-weight: 800; letter-spacing: 0.04em; color: rgba(242,238,231,0.6); padding-top: 1px; }
.rs-seg-hook .rs-seg-tag { color: #E8541A; }
.rs-seg-lines { display: grid; gap: 5px; }
.rs-seg-lines b { display: block; height: 6px; border-radius: 3px; background: rgba(242,238,231,0.22); }
.rs-seg-hook .rs-seg-lines b { background: #E8541A; }
.rs-seg-cta .rs-seg-lines b { background: rgba(242,238,231,0.5); }
.rs-g-shot svg { width: min(320px, 92%); height: auto; display: block; }

/* Planned cards: quieter, dashed, clearly not live */
.rs-plan { flex: 1; display: flex; flex-direction: column; padding: 22px 22px 20px; border-radius: 18px; border: 1.5px dashed rgba(12,12,11,0.2); background: rgba(251,249,245,0.55); }
.rs-plan-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 0 0 18px; }
.rs-glyph { color: #6E6B63; flex-shrink: 0; }
.rs-badge { display: inline-flex; align-items: center; gap: 6px; min-height: 24px; padding: 0 10px; border-radius: 999px; border: 1px solid rgba(12,12,11,0.16); font-size: 12px; font-weight: 700; color: #55524B; background: #F2EEE7; }
.rs-badge::before { content: ''; width: 6px; height: 6px; border-radius: 50%; border: 1.5px solid #C9440F; }
.rs-plan-type { margin: 0 0 6px; font-size: 13px; font-weight: 700; color: #6E6B63; }
.rs-plan-title { margin: 0; font-size: 18px; font-weight: 800; letter-spacing: -0.015em; line-height: 1.28; color: #0C0C0B; text-wrap: balance; }
.rs-plan-sum { margin: 10px 0 16px; font-size: 14.5px; line-height: 1.55; color: #55524B; }
.rs-plan-foot { margin-top: auto; padding-top: 14px; border-top: 1px dashed rgba(12,12,11,0.16); display: grid; gap: 4px; }
.rs-plan-aud { margin: 0; font-size: 13px; line-height: 1.45; color: #6E6B63; }
.rs-plan-rel { margin: 0; font-size: 13px; line-height: 1.45; color: #6E6B63; }
.rs-plan-rel a { color: #0C0C0B; font-weight: 600; text-decoration: underline; text-decoration-color: rgba(232,84,26,0.6); text-underline-offset: 3px; display: inline; padding: 12px 0; margin: -12px 0; }
.rs-plan-rel a:focus-visible { outline: 3px solid #E8541A; outline-offset: 2px; border-radius: 3px; }

.rs-want { margin: 28px 0 0; padding: 22px 24px; border-radius: 18px; background: #FBF9F5; border: 1px solid rgba(12,12,11,0.1); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px; }
.rs-want p { margin: 0; font-size: 16px; line-height: 1.55; color: #3E3D3A; max-width: 64ch; }
.rs-want strong { color: #0C0C0B; }
.rs-want a { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: 15px; font-weight: 700; color: #0C0C0B; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 4px; }
.rs-want a:focus-visible { outline: 3px solid #E8541A; outline-offset: 2px; border-radius: 4px; }

/* FAQ */
.rs-faq-grid { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 24px 56px; }
.rs-faq-grid .fn-faq details > div p a { color: #0C0C0B; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 3px; }

/* Final ask */
.rs-final { padding: 104px 0 !important; text-align: center; }
.rs-final .fn-h2 { max-width: 18ch; margin: 0 auto; }
.rs-final-p { margin: 18px auto 32px; font-size: 18px; line-height: 1.6; color: rgba(242,238,231,0.74); max-width: 54ch; }
.rs-final-alt { margin: 20px 0 0; font-size: 15px; line-height: 1.6; color: rgba(242,238,231,0.6); }
.rs-final-alt a { color: #F2EEE7; text-decoration: underline; text-underline-offset: 4px; display: inline; padding: 12px 0; margin: -12px 0; }
.rs-final-alt a:focus-visible { outline: 3px solid #E8541A; outline-offset: 2px; }

/* Hover: real pointers only, never mid smooth-scroll */
@media (hover: hover) and (pointer: fine) {
  :root:not(.lenis-scrolling) .rs-card:hover { border-color: rgba(232,84,26,0.55); }
  :root:not(.lenis-scrolling) .rs-chip:hover { border-color: #0C0C0B; }
  :root:not(.lenis-scrolling) a.rs-index-row:hover .rs-index-t { text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 3px; }
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  :root:not(.lenis-scrolling) .rs-card:hover { transform: translateY(-4px); }
  :root:not(.lenis-scrolling) .rs-card:hover .rs-go svg { transform: translateX(3px); }
}
@media (prefers-reduced-motion: reduce) {
  .rs-card, .rs-go svg, .rs-chip { transition: none; }
}
${FILTER_CSS}

@media (max-width: 1100px) {
  .rs-planned { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 1024px) {
  .rs-hero { padding: 136px 0 56px !important; }
  .rs-hero-grid { grid-template-columns: minmax(0, 1fr); align-items: start; }
  .rs-index { max-width: 560px; }
  .rs-answer-grid, .rs-faq-grid { grid-template-columns: minmax(0, 1fr); }
  .rs-live { grid-template-columns: minmax(0, 1fr); }
  .rs-live .rs-card { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); }
  .rs-live .rs-g { height: 100%; min-height: 240px; border-bottom: 0; border-right: 1px solid rgba(12,12,11,0.08); }
}
@media (max-width: 768px) {
  .rs-hero { padding: 116px 0 40px !important; }
  .rs-lede { margin-top: 18px; font-size: 17px; line-height: 1.55; }
  .rs-answer { padding: 0 !important; }
  .rs-answer-grid { padding-top: 32px; }
  .rs-answer-p { font-size: 17px; line-height: 1.6; }
  .rs-sec { padding: 64px 0 !important; }
  .rs-sec-tight { padding-top: 40px !important; }
  .rs-filter { margin-bottom: 28px; }
  .rs-chip { padding: 0 14px; font-size: 14px; }
  .rs-live .rs-card { display: flex; }
  .rs-live .rs-g { height: 184px; min-height: 0; border-right: 0; border-bottom: 1px solid rgba(12,12,11,0.08); }
  .rs-card-body { padding: 22px 20px 20px; }
  .rs-foot { flex-direction: column; align-items: stretch; }
  .rs-go { justify-content: center; min-height: 48px; }
  .rs-planned { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .rs-plan { padding: 20px 18px 18px; }
  .rs-want { padding: 20px; }
  .rs-final { padding: 72px 0 !important; }
  .rs-final .fn-btn { width: 100%; white-space: normal; text-align: center; line-height: 1.25; }
}
`;
