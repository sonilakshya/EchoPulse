import Link from '@/components/IntentLink';
import PlanButton from '@/components/PlanButton';
import type { BookablePlanKey } from '@/lib/links';
import { PILOT, PRESENCE, GROWTH, FULL_SYSTEM, type Plan } from '@/lib/pricing';

/**
 * Compact pricing for the ICP pages (/real-estate, /founders, ...).
 *
 * Each card shows the plan name, one who-it's-for line, the price and four or
 * five highlights picked for this audience, then one plan button. The full
 * scope lives on /pricing, linked under the grid. Same design language as
 * /pricing and the service-page PriceTable: the PlanButton's ::after stretches
 * over the position:relative card, so the whole card opens the plan intake.
 *
 * Prices and units come from lib/pricing.ts. Highlights come from
 * lib/icpData.ts (`planCards`) and must restate scope lines from lib/pricing.ts.
 */

export type IcpPlanKey = 'pilot' | 'presence' | 'growth';
export interface IcpPlanCard {
  /** One short line: who this plan suits, in this audience's words. */
  who: string;
  /** 4 to 5 highlights, each true to the plan's scope in lib/pricing.ts. */
  points: string[];
}
export type IcpPlanCards = Record<IcpPlanKey, IcpPlanCard>;

const FEATURED_BADGE = 'Everything handled';

const CARD_PLANS: { plan: Plan; key: IcpPlanKey; unit: string }[] = [
  { plan: PILOT, key: 'pilot', unit: 'one-off, 14 days' },
  { plan: PRESENCE, key: 'presence', unit: 'a month' },
  { plan: GROWTH, key: 'growth', unit: 'a month' },
];

function Check() {
  return (
    <svg className="icpp-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export default function ICPPricing({ cards }: { cards: IcpPlanCards }) {
  return (
    <div className="fn-section fn-cream icpp">
      <div className="fn-container">
        <div className="fn-head icpp-head">
          <h2 className="fn-h2">
            What it costs, <span className="icpp-acc">and what you get.</span>
          </h2>
          <p className="fn-lead">
            Prices in US dollars, the same everywhere. Both monthly plans are month to month.
          </p>
        </div>

        <ul className="icpp-grid" aria-label="Plans">
          {CARD_PLANS.map(({ plan, key, unit }) => {
            const featured = !!plan.featured;
            const copy = cards[key];
            const id = `icpp-${key}`;
            return (
              <li key={key} className={`icpp-card${featured ? ' icpp-card-feat' : ''}`} aria-labelledby={`${id}-name`}>
                {featured ? <span className="icpp-badge">{FEATURED_BADGE}</span> : null}
                <h3 id={`${id}-name`} className="icpp-name">{plan.name}</h3>
                <p className="icpp-who">{copy.who}</p>
                <p className="icpp-price">
                  <span className="icpp-amt">{plan.priceLabel}</span>
                  <span className="icpp-unit">{unit}</span>
                </p>
                <ul className="icpp-points" aria-label={`${plan.name} highlights`}>
                  {copy.points.slice(0, 5).map((p) => (
                    <li key={p}><Check />{p}</li>
                  ))}
                </ul>
                <div className="icpp-cta">
                  <PlanButton planKey={key as BookablePlanKey} variant={featured ? 'primary' : 'secondary'} location="icp_page" />
                </div>
              </li>
            );
          })}
        </ul>

        <div className="icpp-band">
          <div className="icpp-band-copy">
            <h3 className="icpp-band-name">Need more than Growth? {FULL_SYSTEM.name}, quoted on a call.</h3>
            <p className="icpp-band-text">{FULL_SYSTEM.tagline}</p>
          </div>
          <div className="icpp-band-cta">
            <PlanButton planKey="full" variant="secondary" location="icp_page" />
          </div>
        </div>

        <p className="icpp-foot">
          <Link href="/pricing" className="icpp-link">
            Compare everything in each plan
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </p>
      </div>

      <style>{`
        .icpp-acc { color: var(--fn-accent, #E8541A); }
        .icpp-head { margin-bottom: 48px; }
        .icpp-grid {
          list-style: none; margin: 0; padding: 14px 0 0;
          display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; align-items: stretch;
        }
        /* Rows shared across the three cards (subgrid) so names, prices,
           lists and buttons line up and every card is the same height. */
        .icpp-card {
          position: relative; grid-row: span 5; display: grid; grid-template-rows: subgrid; row-gap: 0;
          padding: 30px 26px 26px; border-radius: 18px; background: #fff; border: 1px solid var(--fn-line);
          cursor: pointer;
          transition: transform .25s cubic-bezier(.16,1,.3,1), border-color .2s ease;
        }
        .icpp-card-feat {
          background: #0C0C0B; color: #F2EEE7; border-color: #0C0C0B;
          box-shadow: 0 24px 48px -28px rgba(12,12,11,.45);
        }
        /* Hover layer, same as the page's other cards: accent border and a
           soft shadow fade in on a ::after, so only opacity animates. */
        .icpp-card::after {
          content: ''; position: absolute; inset: -1px; border-radius: inherit; pointer-events: none;
          border: 1px solid color-mix(in srgb, var(--fn-accent, #E8541A) 45%, transparent);
          box-shadow: 0 20px 40px -24px rgba(12,12,11,.30);
          opacity: 0; transition: opacity .25s ease;
        }
        .icpp-badge {
          position: absolute; z-index: 1; top: -13px; left: 26px; display: inline-flex; align-items: center; min-height: 26px; padding: 0 12px;
          border-radius: 999px; background: var(--fn-accent, #E8541A); color: #0C0C0B; font-size: 13px; font-weight: 800; letter-spacing: -0.005em;
        }
        .icpp-name { margin: 0; font-size: 20px; line-height: 1.3; font-weight: 800; letter-spacing: -0.02em; }
        .icpp-who { margin: 6px 0 0; font-size: 15px; line-height: 1.5; color: var(--fn-muted); text-wrap: pretty; }
        .icpp-card-feat .icpp-who { color: rgba(242,238,231,0.66); }
        .icpp-price { margin: 18px 0 0; display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 8px; }
        .icpp-amt { font-size: 44px; line-height: 1; font-weight: 900; letter-spacing: -0.045em; font-variant-numeric: tabular-nums; color: var(--fn-ink); }
        .icpp-card-feat .icpp-amt { color: #F2EEE7; }
        .icpp-unit { font-size: 15px; font-weight: 600; color: var(--fn-muted); }
        .icpp-card-feat .icpp-unit { color: rgba(242,238,231,0.6); }
        .icpp-points {
          list-style: none; margin: 20px 0 0; padding: 20px 0 0; border-top: 1px solid var(--fn-line);
          display: grid; gap: 10px; align-content: start;
        }
        .icpp-card-feat .icpp-points { border-top-color: rgba(242,238,231,0.14); }
        .icpp-points li { display: grid; grid-template-columns: 16px minmax(0, 1fr); gap: 10px; font-size: 15px; line-height: 1.5; color: var(--fn-text); text-wrap: pretty; }
        .icpp-card-feat .icpp-points li { color: rgba(242,238,231,0.86); }
        .icpp-check { margin-top: 3px; color: var(--fn-accent, #E8541A); }
        .icpp-cta { margin-top: 24px; align-self: stretch; width: 100%; }
        .icpp-cta .plan-btn, .icpp-band-cta .plan-btn { position: static; min-height: 48px; width: 100%; padding: 0 16px; white-space: nowrap; }
        .icpp-cta .plan-btn::after, .icpp-band-cta .plan-btn::after { content: ''; position: absolute; inset: 0; border-radius: 18px; }
        .icpp-card:has(.plan-btn:focus-visible), .icpp-band:has(.plan-btn:focus-visible) { outline: 3px solid var(--fn-accent, #E8541A); outline-offset: 3px; }
        .icpp-card .plan-btn:focus-visible, .icpp-band .plan-btn:focus-visible { outline: none; }

        .icpp-band {
          position: relative; margin-top: 16px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
          gap: 16px 32px; padding: 22px 26px; border-radius: 18px; border: 1px dashed rgba(12,12,11,0.22);
          background: rgba(255,255,255,0.55); cursor: pointer; transition: border-color .2s ease, background-color .2s ease;
        }
        .icpp-band-copy { flex: 1 1 380px; min-width: 0; }
        .icpp-band-name { margin: 0; font-size: 17px; line-height: 1.35; font-weight: 800; letter-spacing: -0.01em; }
        .icpp-band-text { margin: 4px 0 0; font-size: 15px; line-height: 1.55; color: var(--fn-text); max-width: 64ch; }
        .icpp-band-cta { flex: 0 0 auto; min-width: 240px; }

        .icpp-foot { margin: 20px 0 0; }
        .icpp-link {
          display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: 16px; font-weight: 700; color: var(--fn-ink);
          text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--fn-accent, #E8541A) 60%, transparent);
          text-decoration-thickness: 1.5px; text-underline-offset: 5px;
        }
        .icpp-link svg { color: var(--fn-accent, #E8541A); transition: transform .25s cubic-bezier(.16,1,.3,1); }
        .icpp-link:focus-visible { outline: 3px solid var(--fn-accent, #E8541A); outline-offset: 3px; border-radius: 4px; }

        @media (hover: hover) and (pointer: fine) {
          :root:not(.lenis-scrolling) .icpp-card:hover::after { opacity: 1; }
          :root:not(.lenis-scrolling) .icpp-card:hover .plan-btn:not(.plan-btn-primary), :root:not(.lenis-scrolling) .icpp-band:hover .plan-btn:not(.plan-btn-primary) { background: #0C0C0B; border-color: #0C0C0B; color: #F2EEE7; }
          :root:not(.lenis-scrolling) .icpp-band:hover { border-color: color-mix(in srgb, var(--fn-accent, #E8541A) 55%, transparent); background: #fff; }
        }
        @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          :root:not(.lenis-scrolling) .icpp-card:hover { transform: translateY(-3px); }
          :root:not(.lenis-scrolling) .icpp-card:hover .plan-btn-arrow, :root:not(.lenis-scrolling) .icpp-band:hover .plan-btn-arrow { transform: translateX(3px); }
          :root:not(.lenis-scrolling) .icpp-link:hover svg { transform: translateX(3px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .icpp-card, .icpp-card::after, .icpp-band, .icpp-link svg { transition: none; }
        }

        @media (max-width: 1024px) {
          .icpp-card { padding: 28px 22px 22px; }
          .icpp-amt { font-size: 38px; }
        }
        /* Phone and small tablet: one column, Growth first with its badge. */
        @media (max-width: 860px) {
          .icpp-head { margin-bottom: 32px; }
          .icpp-grid { grid-template-columns: minmax(0, 1fr); gap: 28px; max-width: 560px; }
          .icpp-card { grid-row: auto; display: flex; flex-direction: column; }
          .icpp-card-feat { order: -1; }
          .icpp-band { max-width: 560px; }
          .icpp-band-cta { flex: 1 1 100%; min-width: 0; }
        }
        @media (max-width: 768px) {
          .icpp .fn-container { padding-left: 20px; padding-right: 20px; }
        }
        @media (max-width: 480px) {
          .icpp-card { padding: 26px 20px 20px; }
          .icpp-band { padding: 20px; }
          .icpp-amt { font-size: 36px; }
        }
      `}</style>
    </div>
  );
}
