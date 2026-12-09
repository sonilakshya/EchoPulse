/**
 * Styles for the server-rendered service page sections (./sections.tsx) and
 * the /services hub's added blocks. Printed once per page by the route.
 * Tokens come from the shared funnel layer: --fn-ink, --fn-cream, --fn-paper,
 * --fn-text, --fn-muted, --fn-line, --fn-line-dark, and --fn-accent (the
 * service's own colour, set on the page wrapper).
 */
export const SERVICE_SECTIONS_CSS = `
.sp-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; }
.sp-acc { color: var(--fn-accent, #E8541A); }
.sp-eyebrow { color: var(--fn-accent, #E8541A) !important; }

/* Breadcrumb in the hero */
.sp-crumbs { margin: 0 0 24px; }
.sp-crumbs ol { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; font-size: 13px; color: rgba(242,238,231,0.5); }
.sp-crumbs li { display: inline-flex; align-items: center; gap: 8px; }
.sp-crumbs li + li::before { content: '/'; color: rgba(242,238,231,0.3); }
.sp-crumbs a { color: rgba(242,238,231,0.7); text-decoration: none; padding: 6px 0; }
.sp-crumbs a:hover { color: #F2EEE7; text-decoration: underline; text-underline-offset: 3px; }
.sp-crumbs [aria-current] { color: rgba(242,238,231,0.88); }

/* H1 from serviceContent is a plain sentence, not a three-word slogan */
.svc-hero .sp-h1 { max-width: 19ch; font-size: clamp(36px, 3.6vw, 50px); }
@media (max-width: 768px) { .svc-hero .sp-h1 { font-size: 34px; } }
@media (max-width: 374px) { .svc-hero .sp-h1 { font-size: 30px; } }

/* Hero sub-line: one short sentence under the H1 */
.sp-hero-sub { margin: 20px 0 36px; max-width: 30em; font-size: 19px; line-height: 1.5; color: rgba(242,238,231,0.72); }
@media (max-width: 768px) { .sp-hero-sub { font-size: 17px; margin: 16px 0 28px; } }

/* At a glance band: one plain definition, then three fact tiles */
.svc .sp-qa-band { padding: 0 0 80px !important; }
.sp-qa-def { margin: 0 0 32px; max-width: 46em; font-size: 20px; line-height: 1.55; font-weight: 500; color: rgba(242,238,231,0.92); letter-spacing: -0.005em; }
.sp-facts { margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.sp-fact { padding: 22px 24px; border-radius: 16px; border: 1px solid rgba(242,238,231,0.1); background: rgba(255,255,255,0.03); display: grid; align-content: start; gap: 10px; }
.sp-fact dt { font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: var(--fn-accent, #E8541A); }
.sp-fact dd { margin: 0; display: grid; gap: 6px; }
.sp-fact-text { font-size: 16px; line-height: 1.5; font-weight: 600; color: #F2EEE7; }
.sp-fact-big { font-size: 28px; line-height: 1.1; font-weight: 800; letter-spacing: -0.02em; color: #F2EEE7; }
.sp-fact-small { font-size: 14px; line-height: 1.5; color: rgba(242,238,231,0.62); }
@media (max-width: 960px) { .sp-facts { grid-template-columns: minmax(0, 1fr); gap: 12px; } }
@media (max-width: 768px) {
  .svc .sp-qa-band { padding: 0 0 56px !important; }
  .sp-qa-def { font-size: 17px; margin-bottom: 24px; }
  /* Phones: one quiet card with three ruled rows, left aligned, instead of three stacked boxes */
  .sp-facts { gap: 0; border: 1px solid rgba(242,238,231,0.1); border-radius: 16px; background: rgba(255,255,255,0.03); }
  .sp-fact { padding: 18px 20px; text-align: left; justify-items: start; gap: 6px; border: 0; border-radius: 0; background: none; }
  .sp-fact + .sp-fact { border-top: 1px solid rgba(242,238,231,0.08); }
  .sp-fact-big { font-size: 22px; }
  .sp-fact-text { font-size: 15.5px; }
  .sp-fact-big { font-size: 24px; }
}

/* Fit */
.sp-fit-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.sp-fit-col { padding: 32px; border-radius: 16px; border: 1px solid var(--fn-line); background: #fff; }
.sp-fit-no { background: transparent; }
.sp-fit-h { margin: 0 0 20px; font-size: 13px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--fn-ink); }
.sp-fit-no .sp-fit-h { color: var(--fn-muted); }
.sp-fit-col ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.sp-fit-col li { display: grid; grid-template-columns: 24px minmax(0, 1fr); gap: 12px; font-size: 16px; line-height: 1.55; color: var(--fn-text); }
.sp-fit-no li { color: var(--fn-muted); }
.sp-fit-mark { width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; margin-top: 0; }
.sp-fit-yes .sp-fit-mark { background: color-mix(in srgb, var(--fn-accent, #E8541A) 14%, transparent); color: var(--fn-accent, #E8541A); }
.sp-fit-no .sp-fit-mark { background: rgba(12,12,11,0.06); color: var(--fn-muted); }

/* Process timeline */
.sp-process-intro { margin: 20px 0 0; max-width: 34ch; }
.sp-tl { list-style: none; margin: 0; padding: 0; position: relative; }
.sp-tl-item { position: relative; padding: 0 0 40px 48px; }
.sp-tl-item:last-child { padding-bottom: 0; }
.sp-tl-item::before { content: ''; position: absolute; left: 11px; top: 28px; bottom: -4px; width: 2px; background: linear-gradient(180deg, color-mix(in srgb, var(--fn-accent, #E8541A) 55%, transparent), rgba(242,238,231,0.1)); }
.sp-tl-item:last-child::before { display: none; }
.sp-tl-node { position: absolute; left: 0; top: 2px; width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--fn-accent, #E8541A); background: var(--fn-ink); box-shadow: inset 0 0 0 5px var(--fn-ink), inset 0 0 0 12px var(--fn-accent, #E8541A); }
.sp-tl-when { display: inline-flex; align-items: center; min-height: 26px; padding: 0 10px; margin-bottom: 12px; border-radius: 999px; border: 1px solid var(--fn-line-dark); background: rgba(255,255,255,0.04); font-size: 12px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #F2EEE7; font-variant-numeric: tabular-nums; }
.sp-tl-title { margin: 0 0 8px !important; }
.sp-tl-body { margin: 0; font-size: 16px; line-height: 1.65; color: rgba(242,238,231,0.66); max-width: 58ch; }

/* Price table */
.sp-table-wrap { border-radius: 16px; border: 1px solid var(--fn-line); background: #fff; overflow: hidden; }
.sp-table { width: 100%; border-collapse: collapse; font-size: 15px; line-height: 1.55; }
.sp-table th, .sp-table td { padding: 18px 24px; text-align: left; vertical-align: top; border-top: 1px solid var(--fn-line); }
.sp-table thead th { border-top: 0; font-size: 12px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--fn-muted); background: rgba(12,12,11,0.03); }
.sp-table tbody th { font-size: 16px; font-weight: 800; letter-spacing: -0.01em; color: var(--fn-ink); white-space: nowrap; width: 1%; }
.sp-table tbody th a { color: inherit; text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--fn-accent, #E8541A) 60%, transparent); text-underline-offset: 4px; }
.sp-table-price { font-weight: 800; color: var(--fn-ink); white-space: nowrap; width: 1%; font-variant-numeric: tabular-nums; }
.sp-table td { color: var(--fn-text); }
.sp-plans { list-style: none; margin: 0; padding: 14px 0 0; display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); align-items: stretch; }
.sp-plans-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.sp-plans-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.sp-plan { position: relative; display: flex; flex-direction: column; padding: 28px 24px 24px; border-radius: 20px; border: 1px solid var(--fn-line); background: #fff; transition: transform .3s cubic-bezier(.16,1,.3,1), border-color .2s ease, box-shadow .3s ease; }
.sp-plan-feat { background: #0C0C0B; color: #F2EEE7; border-color: #0C0C0B; box-shadow: 0 30px 60px -30px color-mix(in srgb, var(--fn-accent, #E8541A) 70%, transparent); }
.sp-plan-badge { position: absolute; top: -13px; left: 24px; padding: 6px 12px; border-radius: 999px; background: var(--fn-accent, #E8541A); color: #0C0C0B; font-size: 12px; font-weight: 800; }
.sp-plan-name { margin: 0; font-size: 17px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.3; }
.sp-plan-link { color: inherit; text-decoration: none; }
.sp-plan-link::after { content: ''; position: absolute; inset: 0; border-radius: inherit; }
.sp-plan-link:focus-visible { outline: none; }
.sp-plan:has(.sp-plan-link:focus-visible) { outline: 3px solid var(--fn-accent, #E8541A); outline-offset: 3px; }
.sp-plan-price { margin: 14px 0 0; display: flex; flex-direction: column; gap: 2px; min-height: 64px; }
.sp-plan-amt { font-size: 34px; font-weight: 900; letter-spacing: -0.04em; line-height: 1.05; color: var(--fn-ink); font-variant-numeric: tabular-nums; }
.sp-plan-unit { font-size: 14px; font-weight: 600; color: var(--fn-muted); }
.sp-plan-feat .sp-plan-amt { color: #F2EEE7; }
.sp-plan-feat .sp-plan-unit { color: rgba(242,238,231,0.6); }
.sp-plan-inc { flex: 1; margin: 16px 0 0; padding-top: 16px; border-top: 1px solid var(--fn-line); font-size: 15px; line-height: 1.6; color: var(--fn-text); }
.sp-plan-feat .sp-plan-inc { border-top-color: rgba(242,238,231,0.14); color: rgba(242,238,231,0.82); }
.sp-plan-cta { margin-top: 20px; }
.sp-plan-cta .plan-btn { width: 100%; position: static; padding: 0 16px; white-space: nowrap; font-size: 14.5px; }
.sp-plan-cta .plan-btn::after { content: ''; position: absolute; inset: 0; border-radius: 20px; }
.sp-plan:has(.plan-btn:focus-visible) { outline: 3px solid var(--fn-accent, #E8541A); outline-offset: 3px; }
.sp-plan, .sp-plan-feat { cursor: pointer; }
.sp-plan-band { position: relative; }
.sp-plan-band-cta .plan-btn { position: static; }
.sp-plan-band-cta .plan-btn::after { content: ''; position: absolute; inset: 0; border-radius: 20px; }
.sp-plan-go { margin-top: 18px; display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 700; color: var(--fn-ink); }
.sp-plan-go svg { transition: transform .25s ease; }
.sp-plan-feat .sp-plan-go { color: var(--fn-accent, #E8541A); }
@media (hover: hover) and (pointer: fine) {
  .sp-plan:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--fn-accent, #E8541A) 45%, transparent); box-shadow: 0 24px 44px -28px rgba(12,12,11,0.35); }
  .sp-plan-feat:hover { border-color: #0C0C0B; box-shadow: 0 36px 70px -30px color-mix(in srgb, var(--fn-accent, #E8541A) 80%, transparent); }
  .sp-plan:hover .sp-plan-go svg { transform: translateX(3px); }
  .sp-plan:hover .plan-btn:not(.plan-btn-primary) { background: #0C0C0B; border-color: #0C0C0B; color: #F2EEE7; }
  .sp-plan:hover .plan-btn-arrow { transform: translateX(3px); }
  .sp-plan-band:hover { border-color: color-mix(in srgb, var(--fn-accent, #E8541A) 45%, transparent); background: #fff; }
}
.sp-plan-band { margin-top: 16px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 32px; padding: 22px 24px; border-radius: 20px; border: 1px dashed var(--fn-line); background: rgba(255,255,255,0.55); }
.sp-plan-band-price { color: var(--fn-muted); font-weight: 700; }
.sp-plan-band-inc { margin: 6px 0 0; font-size: 15px; line-height: 1.6; color: var(--fn-text); max-width: 70ch; }
@media (max-width: 1024px) {
  .sp-plans-4, .sp-plans-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 24px; }
}
@media (max-width: 640px) {
  .sp-plans-4, .sp-plans-3 { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .sp-plan { padding: 24px 20px 20px; }
  .sp-plan-price { min-height: 0; }
  .sp-plan-amt { font-size: 32px; }
  .sp-plan-band { padding: 20px; }
}
.sp-price-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 32px; margin-top: 20px; }
.sp-price-note { margin: 0; font-size: 15px; line-height: 1.6; color: var(--fn-muted); max-width: 64ch; }

.sp-arrow-link { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: 15px; font-weight: 700; color: var(--fn-ink); text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--fn-accent, #E8541A) 60%, transparent); text-decoration-thickness: 1.5px; text-underline-offset: 5px; }
.sp-arrow-link svg { color: var(--fn-accent, #E8541A); transition: transform .25s cubic-bezier(.16,1,.3,1); }
.sp-arrow-link:hover svg { transform: translateX(3px); }
.sp-arrow-link:focus-visible { outline: 3px solid var(--fn-accent, #E8541A); outline-offset: 3px; border-radius: 4px; }

/* Proof */
.sp-proof-top { max-width: 720px; }
.sp-proof-grid { display: grid; gap: 20px; grid-template-columns: minmax(0, 1fr); }
.sp-proof-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.sp-proof-grid:not(.sp-proof-grid-2) .sp-proof-card { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); }
.sp-proof-grid:not(.sp-proof-grid-2) .sp-proof-shot { aspect-ratio: auto; height: 100%; min-height: 360px; border-bottom: 0; border-right: 1px solid var(--fn-line); }
.sp-proof-grid:not(.sp-proof-grid-2) .sp-proof-shot img { position: absolute; inset: 0; }
.sp-proof-card { display: flex; flex-direction: column; border-radius: 20px; border: 1px solid var(--fn-line); background: #fff; overflow: hidden; box-shadow: 0 1px 0 rgba(12,12,11,0.02), 0 18px 40px -24px rgba(12,12,11,0.18); }
.sp-proof-shot { margin: 0; position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: #0C0C0B; border-bottom: 1px solid var(--fn-line); }
.sp-proof-shot img { width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block; transition: transform .6s cubic-bezier(.16,1,.3,1); }
.sp-proof-card:hover .sp-proof-shot img { transform: scale(1.03); }
.sp-proof-body { display: flex; flex-direction: column; flex: 1; padding: 28px 32px 30px; }
.sp-proof-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.sp-proof-client { margin: 0; font-size: 24px; font-weight: 900; letter-spacing: -0.02em; line-height: 1.2; }
.sp-proof-site { display: inline-flex; align-items: center; gap: 6px; min-height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--fn-line); font-size: 13px; font-weight: 600; color: var(--fn-text); text-decoration: none; }
.sp-proof-site:hover { border-color: var(--fn-accent, #E8541A); color: var(--fn-ink); }
.sp-proof-industry { margin: 6px 0 0; font-size: 14px; color: var(--fn-muted); }
.sp-proof-did { margin: 18px 0 0; font-size: 16px; line-height: 1.55; color: var(--fn-text); }
.sp-proof-did strong { color: var(--fn-ink); }
.sp-proof-context { margin: 10px 0 0; font-size: 13.5px; line-height: 1.55; color: var(--fn-muted); }
.sp-proof-metrics { margin: 22px 0 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.sp-proof-metric { display: flex; flex-direction: column; gap: 4px; padding: 16px 14px; border-radius: 14px; background: #F7F4EE; }
.sp-proof-metric dt { order: 2; font-size: 13px; line-height: 1.4; color: var(--fn-text); }
.sp-proof-metric dd { margin: 0; }
.sp-proof-value { order: 1; font-size: 22px; font-weight: 900; letter-spacing: -0.03em; line-height: 1.1; color: var(--fn-ink); font-variant-numeric: tabular-nums; }
.sp-proof-mnote { order: 3; font-size: 11.5px; line-height: 1.4; color: var(--fn-muted); }
.sp-proof-links { display: flex; flex-wrap: wrap; gap: 10px 24px; margin-top: auto; padding-top: 22px; }
.sp-proof-disclosure { margin: 14px 0 0; font-size: 12px; line-height: 1.5; color: var(--fn-muted); }

/* AI search engines (SEO and AI search page only) */
.sp-ai-bar { margin-top: 8px; padding: 26px 0; border-top: 1px solid var(--fn-line); border-bottom: 1px solid var(--fn-line); background: linear-gradient(180deg, #FBF9F5, #F4F0E8); display: grid; gap: 22px; }
.sp-ai-marquee { overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.sp-ai-track { display: flex; width: max-content; max-width: none; animation: sp-ai-scroll 46s linear infinite; }
.sp-ai-rev { animation-direction: reverse; animation-duration: 52s; }
.sp-ai-bar:hover .sp-ai-track { animation-play-state: paused; }
.sp-ai-strip { flex: none; list-style: none; margin: 0; padding: 0; display: flex; align-items: center; }
.sp-ai-chip { flex: none; display: flex; align-items: center; gap: 12px; padding: 0 36px; white-space: nowrap; font-size: 22px; font-weight: 800; letter-spacing: -0.025em; color: var(--fn-ink); position: relative; }
.sp-ai-chip::after { content: ''; position: absolute; right: 0; top: 50%; width: 5px; height: 5px; margin-top: -2.5px; border-radius: 50%; background: color-mix(in srgb, var(--fn-ink) 18%, transparent); }
.sp-ai-chip img { display: block; width: 32px; height: 32px; }
@keyframes sp-ai-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .sp-ai-track { animation: none; width: auto; justify-content: center; }
  .sp-ai-marquee { -webkit-mask-image: none; mask-image: none; }
  .sp-ai-strip { flex-wrap: wrap; justify-content: center; row-gap: 14px; }
  .sp-ai-strip[aria-hidden] { display: none; }
}
.sp-ai-sub { margin: 44px 0 18px; font-size: 22px; font-weight: 900; letter-spacing: -0.02em; color: var(--fn-ink); }
.sp-ai-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 40px; }
.sp-ai-row { display: flex; align-items: flex-start; gap: 16px; padding: 20px 0; border-top: 1px solid var(--fn-line); }
.sp-ai-tile { flex: none; width: 48px; height: 48px; border-radius: 14px; display: grid; place-items: center; background: #fff; border: 1px solid var(--fn-line); }
.sp-ai-tile img { display: block; width: 26px; height: 26px; }
.sp-ai-name { margin: 2px 0 4px; font-size: 17px; font-weight: 900; letter-spacing: -0.02em; color: var(--fn-ink); }
.sp-ai-we { margin: 0; font-size: 15.5px; line-height: 1.6; color: var(--fn-text); }
@media (max-width: 760px) {
  .sp-ai-list { grid-template-columns: minmax(0, 1fr); }
  .sp-ai-bar { padding: 20px 0; gap: 16px; }
  .sp-ai-chip { font-size: 17px; padding: 0 22px; gap: 10px; }
  .sp-ai-chip img { width: 26px; height: 26px; }
  .sp-ai-sub { margin-top: 32px; font-size: 20px; }
  .sp-ai-row { display: grid; grid-template-columns: 40px minmax(0, 1fr); align-items: center; gap: 10px 14px; padding: 18px 0; }
  .sp-ai-row > div { display: contents; }
  .sp-ai-tile { width: 40px; height: 40px; border-radius: 12px; }
  .sp-ai-tile img { width: 22px; height: 22px; }
  .sp-ai-name { margin: 0; }
  .sp-ai-we { grid-column: 1 / -1; font-size: 15px; }
}

/* FAQ questions are h3 inside summary, styled as before */
.sp-faq-q { margin: 0; font: inherit; letter-spacing: inherit; color: inherit; }

/* Hero diagram on phones and tablets: visible, under the ask */
@media (max-width: 1024px) {
  .sp-fit-grid, .sp-proof-grid-2 { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 768px) {
  .sp-qa-text { font-size: 17px; }
  .sp-lede { margin-bottom: 32px !important; }
  .sp-fit-col { padding: 24px; }
  .sp-proof-grid:not(.sp-proof-grid-2) .sp-proof-card { display: flex; }
  .sp-proof-grid:not(.sp-proof-grid-2) .sp-proof-shot { aspect-ratio: 16 / 9; height: auto; min-height: 0; border-right: 0; border-bottom: 1px solid var(--fn-line); }
  .sp-proof-body { padding: 22px 20px 24px; }
  .sp-proof-metrics { grid-template-columns: minmax(0, 1fr); }
  .sp-proof-metric { flex-direction: column; }
  .sp-tl-item { padding-left: 40px; padding-bottom: 32px; }
  .sp-table-wrap { border: 0; background: none; border-radius: 0; overflow: visible; }
  .sp-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .sp-table, .sp-table tbody, .sp-table tr, .sp-table th, .sp-table td { display: block; width: 100%; box-sizing: border-box; }
  .sp-table tr { margin-bottom: 12px; border: 1px solid var(--fn-line); border-radius: 16px; background: #fff; padding: 8px 0; }
  .sp-table th, .sp-table td { border-top: 0; padding: 8px 20px; }
  .sp-table tbody th { width: auto; white-space: normal; padding-top: 12px; font-size: 17px; }
  .sp-table-price { width: auto; }
  .sp-table td::before { content: attr(data-label); display: block; margin-bottom: 2px; font-size: 11px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--fn-muted); }
  .sp-table td:last-child { padding-bottom: 14px; }
  .sp-proof-value { font-size: 22px; }
}
`;
