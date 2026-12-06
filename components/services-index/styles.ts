/**
 * Styles for the /services overview: hero with the start panel, the answer
 * band, and the grouped service cards. Scoped with the sx- prefix and meant to
 * sit inside main.sh (app/services/page.tsx).
 *
 * Performance notes: no backdrop-filter and no large blur filters (both
 * caused cursor lag on this site). Hover effects only where there is a real
 * pointer; movement only when reduced motion is not requested.
 */
export const SERVICES_INDEX_CSS = `
/* Hero */
.sx-hero { padding: 184px 0 96px !important; }
.sx-hero-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: 48px 72px; align-items: center; }
.sx-h1 { margin: 0; max-width: 13ch; }
.sx-inline { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 4px; }
.sx-lede { margin: 24px 0 0; font-size: 19px; line-height: 1.6; color: #3E3D3A; max-width: 52ch; text-wrap: pretty; }
.sx-asks { margin-top: 36px; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
.sx-reassure { margin: 0; font-size: 15px; line-height: 1.5; color: #6E6B63; }

/* Start panel */
.sx-start { padding: 28px 28px 24px; border-radius: 24px; background: #FBF9F5; border: 1px solid rgba(12,12,11,0.1); box-shadow: 0 30px 60px -44px rgba(12,12,11,0.45); }
.sx-start-h { margin: 0 0 6px; font-size: 18px; font-weight: 900; letter-spacing: -0.02em; line-height: 1.3; color: #0C0C0B; }
.sx-steps { list-style: none; margin: 0; padding: 0; }
.sx-steps > li + li { border-top: 1px solid rgba(12,12,11,0.1); }
.sx-step { display: grid; grid-template-columns: 28px minmax(0, 1fr) 16px; gap: 14px; align-items: start; min-height: 44px; padding: 18px 2px; color: #0C0C0B; text-decoration: none; border-radius: 12px; }
.sx-step:focus-visible { outline: 3px solid #E8541A; outline-offset: 2px; }
.sx-step-n { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: #0C0C0B; color: #F2EEE7; font-size: 13px; font-weight: 800; margin-top: -2px; }
.sx-step-body { display: block; min-width: 0; }
.sx-step-row { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 12px; }
.sx-step-title { font-size: 17px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.3; transition: color .2s; }
.sx-step-price { font-size: 15px; font-weight: 800; color: #C9440F; white-space: nowrap; }
.sx-step-line { display: block; margin-top: 4px; font-size: 15px; line-height: 1.5; color: #55524B; }
.sx-step-go { align-self: center; color: #E8541A; transition: transform .2s cubic-bezier(.16,1,.3,1); }
.sx-step-go svg { display: block; }
.sx-start-foot { margin: 8px 0 0; padding-top: 16px; border-top: 1px solid rgba(12,12,11,0.1); font-size: 15px; line-height: 1.5; color: #6E6B63; }

/* Answer band: the quotable "what we do" paragraph and a jump index. */
.sx-answer { padding: 0 0 24px !important; }
.sx-answer-grid { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 20px 56px; padding-top: 48px; border-top: 1px solid rgba(12,12,11,0.14); }
.sx-answer-h { margin: 0; font-size: clamp(24px, 2.2vw, 30px); font-weight: 900; letter-spacing: -0.025em; line-height: 1.15; text-wrap: balance; }
.sx-answer-p { margin: 0; font-size: 18px; line-height: 1.65; color: #3E3D3A; max-width: 66ch; text-wrap: pretty; }
.sx-answer-p a { color: #0C0C0B; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 3px; }
.sx-jump { list-style: none; margin: 24px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
.sx-jump a { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid rgba(12,12,11,0.16); background: #FBF9F5; color: #0C0C0B; font-size: 15px; font-weight: 700; text-decoration: none; transition: border-color .2s, color .2s; }
.sx-jump a span { font-weight: 600; color: #6E6B63; }
.sx-jump a:focus-visible { outline: 3px solid #E8541A; outline-offset: 2px; }

/* Grouped service cards */
.sx-services { padding: 24px 0 96px; }
.sx-group { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 28px 56px; padding: 56px 0 !important; border-top: 1px solid rgba(12,12,11,0.14); scroll-margin-top: 96px; }
.sx-group:first-child { border-top: 0; }
.sx-group-head { position: sticky; top: 112px; align-self: start; }
.sx-group-h { margin: 0; font-size: clamp(30px, 3vw, 42px); }
.sx-group-intro { margin: 14px 0 0; font-size: 17px; line-height: 1.55; color: #55524B; max-width: 34ch; }
.sx-group-count { margin: 16px 0 0; font-size: 15px; font-weight: 700; color: #C9440F; }
.sx-cards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.sx-cards > li { display: flex; min-width: 0; }
.sx-cards > li.sx-wide { grid-column: 1 / -1; }

.sx-card { position: relative; flex: 1; display: flex; flex-direction: column; padding: 26px 26px 22px; border-radius: 20px; background: #FBF9F5; border: 1px solid rgba(12,12,11,0.1); transition: transform .28s cubic-bezier(.16,1,.3,1), border-color .2s, box-shadow .28s; }
.sx-card-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.sx-icon { width: 48px; height: 48px; border-radius: 14px; display: grid; place-items: center; background: rgba(232,84,26,0.1); color: #C9440F; transition: background-color .2s, color .2s; }
.sx-icon svg { display: block; }
.sx-go { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; border: 1px solid rgba(12,12,11,0.14); color: #0C0C0B; transition: transform .28s cubic-bezier(.16,1,.3,1), background-color .2s, border-color .2s, color .2s; }
.sx-go svg { display: block; }
.sx-name { margin: 20px 0 0; font-size: 23px; font-weight: 900; letter-spacing: -0.025em; line-height: 1.2; }
.sx-link { color: inherit; text-decoration: none; }
.sx-link::after { content: ''; position: absolute; inset: 0; z-index: 1; border-radius: 20px; }
.sx-link:focus-visible { outline: none; }
.sx-link:focus-visible::after { outline: 3px solid #E8541A; outline-offset: 3px; }
.sx-outcome { margin: 8px 0 0; font-size: 17px; font-weight: 600; line-height: 1.45; color: #0C0C0B; text-wrap: pretty; }
.sx-gets { list-style: none; margin: 16px 0 22px; padding: 0; display: grid; gap: 8px; }
.sx-gets li { position: relative; padding-left: 26px; font-size: 15px; line-height: 1.5; color: #3E3D3A; }
.sx-gets li::before { content: ''; position: absolute; left: 3px; top: 7px; width: 10px; height: 5px; border-left: 2px solid #E8541A; border-bottom: 2px solid #E8541A; transform: rotate(-45deg); }
.sx-price { margin: auto 0 0; padding-top: 16px; border-top: 1px solid rgba(12,12,11,0.1); display: flex; flex-direction: column; gap: 2px; }
.sx-price-main { font-size: 15px; line-height: 1.4; color: #3E3D3A; }
.sx-price-main strong { color: #0C0C0B; font-weight: 800; }
.sx-price-note { font-size: 15px; line-height: 1.4; color: #6E6B63; }

/* The wide card (personal branding) on big screens: story left, list right. */
@media (min-width: 1025px) {
  .sx-wide .sx-card { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto auto 1fr auto; grid-template-areas: "top gets" "name gets" "outcome gets" "price gets"; column-gap: 36px; }
  .sx-wide .sx-card-top { grid-area: top; }
  .sx-wide .sx-name { grid-area: name; }
  .sx-wide .sx-outcome { grid-area: outcome; }
  .sx-wide .sx-price { grid-area: price; margin-top: 22px; }
  .sx-wide .sx-gets { grid-area: gets; align-self: center; margin: 0; padding-left: 36px; border-left: 1px solid rgba(12,12,11,0.1); gap: 12px; }
}

/* Hover: real pointers only. Colour change always; movement only when motion is welcome. */
@media (hover: hover) and (pointer: fine) {
  .sx-card:hover { border-color: rgba(232,84,26,0.55); box-shadow: 0 22px 44px -28px rgba(12,12,11,0.35); }
  .sx-card:hover .sx-icon { background: #E8541A; color: #fff; }
  .sx-card:hover .sx-go { background: #E8541A; border-color: #E8541A; color: #fff; }
  .sx-step:hover .sx-step-title { color: #C9440F; }
  .sx-jump a:hover { border-color: #E8541A; color: #C9440F; }
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .sx-card:hover { transform: translateY(-4px); }
  .sx-card:hover .sx-go { transform: translateX(3px); }
  .sx-step:hover .sx-step-go { transform: translateX(3px); }
}
/* Keyboard focus mirrors the hover colour on the card's marks. */
.sx-card:has(.sx-link:focus-visible) .sx-go { background: #E8541A; border-color: #E8541A; color: #fff; }
.sx-card:has(.sx-link:focus-visible) .sx-icon { background: #E8541A; color: #fff; }
@media (prefers-reduced-motion: reduce) {
  .sx-card, .sx-go, .sx-step-go, .sx-icon, .sx-step-title, .sx-jump a { transition: none; }
}

@media (max-width: 1024px) {
  .sx-hero { padding: 160px 0 80px !important; }
  .sx-hero-grid { grid-template-columns: minmax(0, 1fr); gap: 40px; }
  .sx-h1 { max-width: 16ch; }
  .sx-start { max-width: 600px; }
  .sx-answer-grid { grid-template-columns: minmax(0, 1fr); }
  .sx-group { grid-template-columns: minmax(0, 1fr); gap: 28px; padding: 48px 0 !important; }
  .sx-group-head { position: static; }
  .sx-group-intro { max-width: 60ch; }
}
@media (max-width: 768px) {
  .sx-hero { padding: 120px 0 56px !important; }
  .sx-answer { padding: 0 0 8px !important; }
  .sx-lede { margin-top: 18px; font-size: 17px; line-height: 1.55; }
  .sx-asks { margin-top: 28px; align-items: stretch; }
  .sx-asks .fn-btn { width: 100%; white-space: normal; text-align: center; line-height: 1.25; }
  .sx-start { padding: 22px 20px 18px; border-radius: 20px; }
  .sx-step { padding: 16px 0; gap: 12px; }
  .sx-answer-grid { padding-top: 40px; }
  .sx-answer-p { font-size: 17px; line-height: 1.6; }
  .sx-services { padding: 0 0 48px; }
  .sx-group:first-child { padding-top: 32px !important; }
  .sx-group { padding: 40px 0 !important; gap: 24px; }
  .sx-group-intro { font-size: 16px; }
  .sx-cards { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .sx-card { padding: 22px 20px 18px; border-radius: 18px; }
  .sx-link::after { border-radius: 18px; }
  .sx-icon { width: 44px; height: 44px; border-radius: 12px; }
  .sx-go { width: 36px; height: 36px; }
  .sx-name { margin-top: 16px; }
  .sh .sx-name { font-size: 21px !important; line-height: 1.2 !important; }
  .sh .sx-start-h { font-size: 18px !important; line-height: 1.3 !important; }
  .sh .sx-answer-h { font-size: 24px !important; }
  .sx-outcome { font-size: 16px; }
}
/* Phones: a 20px gutter for the whole page. */
@media (max-width: 480px) {
  .sh .fn-container { padding-left: 20px; padding-right: 20px; }
  .sh .guides-section > div { padding-left: 20px !important; padding-right: 20px !important; }
}
@media (max-width: 360px) {
  .sh .fn-container { padding-left: 16px; padding-right: 16px; }
  .sx-step-row { flex-direction: column; align-items: flex-start; }
}
`;
