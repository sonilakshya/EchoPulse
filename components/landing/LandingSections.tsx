import Link from '@/components/IntentLink';
import ICPBookButton from '@/components/icp/ICPBookButton';
import PlanButton from '@/components/PlanButton';
import type { BookablePlanKey } from '@/lib/links';
import { BOOK_CALL_LABEL, FREE_EDITS_LABEL, FREE_EDITS_URL } from '@/lib/links';
import { LANDING_PLANS, type LandingPage } from '@/lib/landingPages';
import { CHECK_PATH, FUNNEL_CSS } from '@/components/icp/funnelStyles';

/**
 * Server-rendered sections for the search landing pages. Everything a crawler
 * or an AI answer needs (the plain answer, what the plan includes, the plans,
 * the price table, the FAQ) is in the HTML on first load. Layout classes come
 * from the shared funnel layer, so the left edge matches the service pages.
 *
 * Order, top to bottom: hero and fact strip, plain answer, what you get for
 * the monthly price, how it works, plans and the free sample (then the work
 * wall), why us, market prices, proof, fit, FAQ, further reading, close.
 * Each section answers one new question; none repeats another.
 *
 * Tracking: every ask carries a `location` of "<track>_<where>", and
 * book_call_click / booking_confirmed already report the page path, so a
 * booking from these pages shows in GA4 as booked_from = this path.
 */

const ACCENT = '#E8541A';

function Check() {
  return (
    <svg className="lp-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={CHECK_PATH} />
    </svg>
  );
}

/** The hero: the H1, one line on what we do, the booking button and the monthly facts. */
export function LandingHero({ page }: { page: LandingPage }) {
  return (
    <section className="lp-hero">
      <style>{FUNNEL_CSS}</style>
      <style>{CSS}</style>
      <div className="fn-container">
        <h1 className="fn-h1 lp-h1">
          {page.hero.line1}{' '}
          <span className="lp-h1-2">{page.hero.line2Plain}<span className="lp-acc">{page.hero.line2Accent}</span></span>
        </h1>
        <p className="lp-lede">{page.hero.sub}</p>
        <Asks page={page} where="hero" />
        {page.hero.stats.length ? (
          <ul className="lp-facts" aria-label="Included every month">
            {page.hero.stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

function Asks({ page, where }: { page: LandingPage; where: string }) {
  return (
    <div className={where === 'hero' ? 'lp-asks lp-hero-asks' : 'lp-asks'}>
      <ICPBookButton label={BOOK_CALL_LABEL} location={where === 'hero' ? `${page.track}_hero_primary` : `${page.track}_${where}_book`} accent={ACCENT} className="fn-btn" />
    </div>
  );
}

/** The free sample, offered once, under the plans. Never in the hero. */
function FreeEdits({ page }: { page: LandingPage }) {
  return (
    <div className="lp-free">
      <p className="lp-free-p">Want to see the editing first? Send footage you already have and get 2 edited short videos back within 48 hours. You keep the files.</p>
      <a href={FREE_EDITS_URL} className="lp-free-link" data-track-location={`${page.track}_plans_free_edits`}>{FREE_EDITS_LABEL}</a>
    </div>
  );
}

/** Pilot, Presence Engine and Growth side by side, each with its own ask. */
function Plans({ page }: { page: LandingPage }) {
  return (
    <section className="lp-sec" id="plans" aria-labelledby="lp-plans-h">
      <div className="fn-container">
        <h2 id="lp-plans-h" className="fn-h2 lp-h2">Plans and prices</h2>
        <p className="lp-intro">If you want the content to turn into enquiries, Growth is the plan where we run all of it: content, website and search. Monthly plans are month to month, and you keep everything we make.</p>
        <div className="lp-plans">
          {LANDING_PLANS.map((p) => (
            <article key={p.key} className={p.featured ? 'lp-plan lp-plan-featured' : 'lp-plan'} aria-labelledby={`lp-plan-${p.key}`}>
              {p.badge && <span className="lp-plan-badge">{p.badge}</span>}
              <h3 id={`lp-plan-${p.key}`} className="lp-plan-name">{p.name}</h3>
              <p className="lp-plan-price"><strong>{p.price}</strong> <span>{p.per}</span></p>
              <p className="lp-plan-for">{p.forLine}</p>
              {p.vs && <p className="lp-plan-vs">{p.vs}</p>}
              <ul className="lp-plan-list">
                {p.lead && <li className="lp-plan-lead">{p.lead}</li>}
                {p.lines.map((l) => <li key={l}><Check />{l}</li>)}
              </ul>
              <div className="lp-plan-cta">
                <PlanButton planKey={p.key as BookablePlanKey} variant={p.featured ? 'primary' : 'secondary'} location={`${page.track}_plans`} />
              </div>
            </article>
          ))}
        </div>
        <FreeEdits page={page} />
      </div>
    </section>
  );
}

/** Between the hero and the work wall: the answer, the offer, the process and the plans. */
export function LandingIntro({ page }: { page: LandingPage }) {
  return (
    <div className="fn lp" style={{ ['--fn-accent' as string]: ACCENT }}>
      {/* The plain answer, first, for search and AI answers. */}
      {page.what ? (
        <section className="lp-sec lp-sec-tight" aria-labelledby="lp-what-h">
          <div className="fn-container">
            <div className="lp-answer">
              <h2 id="lp-what-h" className="lp-answer-q">{page.what.question}</h2>
              {page.what.text.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
        </section>
      ) : null}

      {/* What the monthly price buys. */}
      <section className="lp-sec" aria-labelledby="lp-get-h">
        <div className="fn-container">
          <h2 id="lp-get-h" className="fn-h2 lp-h2">{page.getHeading}</h2>
          {page.getIntro ? <p className="lp-intro">{page.getIntro}</p> : null}
          <ul className="lp-gets">
            {page.gets.map((g) => (
              <li key={g.title}>
                <h3 className="lp-h3"><Check />{g.title}</h3>
                <p>{g.body}</p>
              </li>
            ))}
          </ul>
          <div className="lp-not">
            <h3 className="lp-h3">Not included</h3>
            <ul>{page.notIncluded.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* How it works. */}
      <section className="lp-sec" aria-labelledby="lp-steps-h">
        <div className="fn-container">
          <h2 id="lp-steps-h" className="fn-h2 lp-h2">How it works</h2>
          <ol className="lp-steps">
            {page.steps.map((s, i) => (
              <li key={s.title}>
                <span className="lp-step-n" aria-hidden="true">{i + 1}</span>
                <h3 className="lp-h3">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Plans page={page} />
    </div>
  );
}

/** After the work wall: why us, market prices, proof, fit, FAQ, reading and the close. */
export function LandingDetails({ page }: { page: LandingPage }) {
  const c = page.compare;
  // One "Typical package" column by default; several (freelancer, agency, DIY) when a page names them.
  const themLabels = page.why?.themLabels?.length ? page.why.themLabels : ['Typical package'];
  const vsCols = themLabels.length > 1
    ? ({ ['--lp-vs-cols' as string]: `1fr 1.35fr repeat(${themLabels.length}, minmax(0, 1fr))` })
    : undefined;
  return (
    <div className="fn lp" style={{ ['--fn-accent' as string]: ACCENT }}>
      {/* Why choose us: reasons, then the side-by-side table. */}
      {page.why ? (
        <section className="lp-sec" aria-labelledby="lp-why-h">
          <div className="fn-container">
            <h2 id="lp-why-h" className="fn-h2 lp-h2">{page.why.heading}</h2>
            <p className="lp-intro">{page.why.intro}</p>
            <ol className="lp-reasons">
              {page.why.reasons.map((r, i) => (
                <li key={r.title}>
                  <span className="lp-reason-n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="lp-h3">{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 id="lp-vs-h" className="lp-vs-h">{page.why.tableHeading}</h3>
            <div className={themLabels.length > 1 ? 'lp-vs lp-vs-multi' : 'lp-vs'} role="table" aria-labelledby="lp-vs-h" style={vsCols}>
              <div className="lp-vs-row lp-vs-head" role="row">
                <span role="columnheader"><span className="sr-only">What</span></span>
                <span role="columnheader" className="lp-vs-us">EchoPulse</span>
                {themLabels.map((l) => <span key={l} role="columnheader">{l}</span>)}
              </div>
              {page.why.table.map((r) => (
                <div key={r.feature} className="lp-vs-row" role="row">
                  <span role="rowheader" className="lp-vs-f">{r.feature}</span>
                  <span role="cell" className="lp-vs-us" data-label="EchoPulse">{r.us}</span>
                  {[r.them, ...(r.more ?? [])].slice(0, themLabels.length).map((v, i) => (
                    <span key={themLabels[i]} role="cell" className="lp-vs-them" data-label={themLabels[i]}>{v}</span>
                  ))}
                </div>
              ))}
            </div>
            <p className="lp-small">{page.why.tableNote}</p>
            <Asks page={page} where="why" />
          </div>
        </section>
      ) : null}

      {/* Market prices, with sources. */}
      <section className="lp-sec" aria-labelledby="lp-compare-h">
        <div className="fn-container">
          <h2 id="lp-compare-h" className="fn-h2 lp-h2">{page.answer.question}</h2>
          {page.what
            ? page.answer.text.map((t) => <p key={t} className="lp-intro lp-intro-p">{t}</p>)
            : <p className="lp-intro">{c.summary}</p>}
          <div className="lp-table-wrap" role="region" aria-labelledby="lp-compare-h" tabIndex={0}>
            <table className="lp-table">
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Published price</th>
                  <th scope="col">Minimum term</th>
                  <th scope="col">Best for</th>
                  <th scope="col">What you get</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
                  <tr key={r.name} className={r.ours ? 'lp-ours' : undefined}>
                    <th scope="row">
                      {r.href ? (r.href.startsWith('/') ? <a href={r.href}>{r.name}</a> : <a href={r.href} target="_blank" rel="noopener nofollow">{r.name}</a>) : r.name}
                      {r.ours && <span className="lp-tag">Us</span>}
                    </th>
                    <td data-label="Price" className="lp-price">{r.price}</td>
                    <td data-label="Term">{r.term}</td>
                    <td data-label="Best for">{r.bestFor}</td>
                    <td data-label="What you get">{r.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="lp-small">Read on each company&apos;s own site on {c.checked}. {c.note}</p>
        </div>
      </section>

      {/* Proof that can be checked. */}
      <section className="lp-sec" aria-labelledby="lp-proof-h">
        <div className="fn-container">
          <h2 id="lp-proof-h" className="fn-h2 lp-h2">{page.proofHeading}</h2>
          <div className="lp-proof-grid">
            {page.proof.map((p) => (
              <article key={p.href} className="lp-proof-card">
                <p className="lp-label">{p.label}</p>
                <h3 className="lp-h3">{p.title}</h3>
                <p className="lp-proof-body">{p.body}</p>
                <Link href={p.href} className="lp-link" data-track-location={`${page.track}_proof`}>{p.link}</Link>
              </article>
            ))}
          </div>
          <p className="lp-small">{page.proofNote}</p>
        </div>
      </section>

      {/* Fit. */}
      <section className="lp-sec" aria-labelledby="lp-fit-h">
        <div className="fn-container">
          <h2 id="lp-fit-h" className="fn-h2 lp-h2">Is it a fit?</h2>
          <div className="lp-fit">
            <div>
              <h3 className="lp-h3">Yes, if</h3>
              <ul>{page.forYou.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <div>
              <h3 className="lp-h3">No, if</h3>
              <ul>{page.notForYou.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ: native details, the same text as the FAQPage schema. */}
      <section className="lp-sec" aria-labelledby="lp-faq-h">
        <div className="fn-container">
          <h2 id="lp-faq-h" className="fn-h2 lp-h2 lp-h2-wide">{page.faqTitle ?? 'Questions'}</h2>
          <div className="fn-faq lp-faq">
            {page.faq.map((f) => (
              <details key={f.q}>
                <summary><h3 className="lp-faq-q">{f.q}</h3></summary>
                <div><p>{f.a}</p></div>
              </details>
            ))}
          </div>
          {page.close ? null : <Asks page={page} where="faq" />}
        </div>
      </section>

      {/* Optional internal links: pricing, the service page and the guides. */}
      {page.links ? (
        <section className="lp-sec lp-sec-links" aria-labelledby="lp-links-h">
          <div className="fn-container">
            <h2 id="lp-links-h" className="fn-h2 lp-h2">{page.links.heading}</h2>
            <ul className="lp-links">
              {page.links.items.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="lp-links-a" data-track-location={`${page.track}_links`}>{l.label}</Link>
                  <p>{l.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* The closing ask. */}
      {page.close ? (
        <section className="lp-sec lp-sec-close" aria-labelledby="lp-close-h">
          <div className="fn-container">
            <div className="lp-close">
              <h2 id="lp-close-h" className="fn-h2 lp-close-h">{page.close.heading}</h2>
              <p className="lp-close-p">{page.close.body}</p>
              <div className="lp-close-asks">
                <ICPBookButton label={BOOK_CALL_LABEL} location={`${page.track}_close_book`} accent={ACCENT} className="fn-btn" />
                <a href={FREE_EDITS_URL} className="lp-close-link" data-track-location={`${page.track}_close_free_edits`}>Or get 2 free edits first</a>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

/* Global CSS gives every <section> side padding with !important on phones,
   so section paddings here carry !important; the side gutter lives on
   .fn-container alone, the same left edge as the service pages. */
const CSS = `
.lp-hero { padding: 200px 0 96px !important; background: #F2EEE7; color: #0C0C0B; font-family: Inter, sans-serif; }
.lp-hero *, .lp-hero *::before, .lp-hero *::after { box-sizing: border-box; }
.lp-h1 { margin: 0; max-width: 15ch; }
.lp-h1-2 { display: block; }
.lp-acc { color: ${ACCENT}; }
.lp-lede { margin: 24px 0 0; font-size: 19px; line-height: 1.6; color: #3E3D3A; max-width: 56ch; }
.lp-asks { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-top: 40px; }

.lp-facts { list-style: none; margin: 56px 0 0; padding: 28px 0 0; border-top: 1px solid rgba(12,12,11,0.12); display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px 32px; max-width: 820px; }
.lp-facts li { display: flex; flex-direction: column; gap: 4px; }
.lp-facts strong { font-size: 28px; font-weight: 900; letter-spacing: -0.03em; line-height: 1.1; color: #0C0C0B; }
.lp-facts span { font-size: 14px; line-height: 1.45; color: #6E6B63; }

.lp-check { flex: 0 0 auto; color: ${ACCENT}; }

.lp-free { margin-top: 16px; display: flex; flex-wrap: nowrap; align-items: center; justify-content: space-between; gap: 16px 32px; padding: 24px 28px; border-radius: 18px; background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.12); }
.lp-free-p { margin: 0; flex: 1 1 auto; font-size: 16px; line-height: 1.55; color: #3E3D3A; max-width: 62ch; }
.lp-free-link { flex: 0 0 auto; }
.lp-free-link { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 24px; border-radius: 999px; border: 1.5px solid #0C0C0B; color: #0C0C0B; font-size: 15px; font-weight: 700; text-decoration: none; white-space: nowrap; }
.lp-free-link:hover { border-color: ${ACCENT}; color: #C9440F; }
.lp-free-link:focus-visible { outline: 3px solid ${ACCENT}; outline-offset: 3px; }

.lp-sec { padding: 112px 0 !important; }
.lp-h2 { margin: 0 0 40px; max-width: 22ch; }
.lp-h2-wide { max-width: 28ch; }
.lp-h3 { font-size: 19px; font-weight: 800; letter-spacing: -0.015em; line-height: 1.3; margin: 0; }
.lp-intro { margin: -24px 0 32px; font-size: 17px; line-height: 1.6; color: #3E3D3A; max-width: 64ch; }
.lp-small { font-size: 14px; color: #6E6B63; margin: 20px 0 0; line-height: 1.6; max-width: 80ch; }
.lp-inline { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: ${ACCENT}; text-underline-offset: 3px; }

.lp-gets { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 48px; border-top: 1px solid rgba(12,12,11,0.12); }
.lp-gets > li { padding: 24px 0 28px; border-bottom: 1px solid rgba(12,12,11,0.12); }
.lp-gets .lp-h3 { display: flex; align-items: center; gap: 10px; }
.lp-gets p { margin: 8px 0 0 26px; font-size: 16px; line-height: 1.6; color: #3E3D3A; }
.lp-steps p { margin: 8px 0 0; font-size: 16px; line-height: 1.6; color: #3E3D3A; }
.lp-not { margin: 32px 0 0; }
.lp-not .lp-h3 { font-size: 16px; }
.lp-not ul { margin: 8px 0 0; padding: 0 0 0 20px; display: grid; gap: 4px; }
.lp-not li { font-size: 15px; line-height: 1.6; color: #6E6B63; }

.lp-steps { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); column-gap: 40px; border-top: 1px solid rgba(12,12,11,0.12); }
.lp-steps > li { padding: 24px 0 28px; border-bottom: 1px solid rgba(12,12,11,0.12); }
.lp-step-n { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; border: 1.5px solid ${ACCENT}; font-size: 14px; font-weight: 800; color: #C9440F; margin-bottom: 16px; }

.lp-plans { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; align-items: stretch; }
.lp-plan { position: relative; display: flex; flex-direction: column; padding: 32px 28px; border-radius: 18px; background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.12); }
.lp-plan-featured { background: #0C0C0B; border: 1px solid #0C0C0B; color: #F2EEE7; box-shadow: 0 28px 56px -28px rgba(232,84,26,0.55), 0 12px 32px rgba(12,12,11,0.18); }
.lp-plan-featured .lp-plan-name, .lp-plan-featured .lp-plan-price strong { color: #fff; }
.lp-plan-featured .lp-plan-price span, .lp-plan-featured .lp-plan-for, .lp-plan-featured .lp-plan-list li { color: rgba(242,238,231,0.82); }
.lp-plan-featured .lp-plan-list { border-top-color: rgba(242,238,231,0.16); }
.lp-plan-badge { position: absolute; top: -13px; left: 28px; padding: 5px 12px; border-radius: 999px; background: ${ACCENT}; color: #fff; font-size: 12.5px; font-weight: 700; line-height: 1.2; }
.lp-plan-vs { margin: 14px 0 0; padding: 10px 12px; border-radius: 10px; background: rgba(232,84,26,0.16); color: #FFB08F; font-size: 14px; font-weight: 600; line-height: 1.4; }
.lp-plan-list li.lp-plan-lead { display: block; font-weight: 700; color: #fff; }
.lp-plan-name { margin: 0; font-size: 18px; font-weight: 800; letter-spacing: -0.01em; }
.lp-plan-price { margin: 12px 0 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; }
.lp-plan-price strong { font-size: 40px; font-weight: 900; letter-spacing: -0.04em; line-height: 1; color: #0C0C0B; }
.lp-plan-price span { font-size: 14px; color: #6E6B63; }
.lp-plan-for { margin: 12px 0 0; font-size: 15px; line-height: 1.55; color: #3E3D3A; }
.lp-plan-list { list-style: none; padding: 20px 0 0; margin: 20px 0 0; border-top: 1px solid rgba(12,12,11,0.1); display: grid; gap: 10px; }
.lp-plan-list li { display: flex; align-items: flex-start; gap: 10px; font-size: 15px; line-height: 1.5; color: #3E3D3A; }
.lp-plan-list .lp-check { margin-top: 3px; }
.lp-plan-cta { margin-top: auto; padding-top: 28px; }
.lp-plan-cta .plan-btn { width: 100%; position: static; padding: 0 16px; white-space: nowrap; }
.lp-plan-cta .plan-btn::after { content: ''; position: absolute; inset: 0; border-radius: 18px; }
.lp-plan { transition: transform .25s ease, border-color .2s ease, box-shadow .25s ease; cursor: pointer; }
.lp-plan:has(.plan-btn:focus-visible) { outline: 3px solid ${ACCENT}; outline-offset: 3px; }
@media (hover: hover) and (pointer: fine) {
  .lp-plan:hover { transform: translateY(-4px); border-color: ${ACCENT}; box-shadow: 0 20px 40px -24px rgba(12,12,11,0.35); }
  .lp-plan:hover .plan-btn:not(.plan-btn-primary) { background: #0C0C0B; border-color: #0C0C0B; color: #F2EEE7; }
}
@media (prefers-reduced-motion: reduce) { .lp-plan { transition: none; } .lp-plan:hover { transform: none; } }
.lp-plan-cta .fn-btn, .lp-plan-cta .lp-btn-ghost { width: 100%; padding: 0 16px; white-space: normal; text-align: center; line-height: 1.25; }
.lp-btn-ghost { display: inline-flex; align-items: center; justify-content: center; min-height: 56px; padding: 0 24px; border-radius: 999px; border: 1.5px solid #0C0C0B; background: transparent; color: #0C0C0B; font: 700 16px/1.2 Inter, sans-serif; text-align: center; text-decoration: none; cursor: pointer; touch-action: manipulation; }
.lp-btn-ghost:hover { border-color: ${ACCENT}; color: #C9440F; }
.lp-btn-ghost:focus-visible { outline: 3px solid ${ACCENT}; outline-offset: 3px; }

.lp-table-wrap { overflow-x: auto; border-radius: 16px; border: 1px solid rgba(12,12,11,0.12); background: #fff; }
.lp-table-wrap:focus-visible { outline: 3px solid ${ACCENT}; outline-offset: 3px; }
.lp-table { width: 100%; border-collapse: collapse; font-size: 14px; min-width: 900px; }
.lp-table th, .lp-table td { text-align: left; padding: 18px; border-bottom: 1px solid rgba(12,12,11,0.08); vertical-align: top; line-height: 1.55; color: #4A4740; }
.lp-table thead th { font-size: 13px; color: #0C0C0B; font-weight: 800; background: rgba(12,12,11,0.04); }
.lp-table tbody tr:last-child th, .lp-table tbody tr:last-child td { border-bottom: none; }
.lp-table tbody th { font-weight: 800; color: #0C0C0B; width: 17%; }
.lp-table tbody th a { color: #0C0C0B; font-size: 16px; text-decoration: underline; text-decoration-color: ${ACCENT}; text-underline-offset: 3px; }
.lp-price { font-weight: 700; color: #0C0C0B !important; }
.lp-ours { background: #FBEDE5; }
.lp-tag { display: inline-block; margin-left: 8px; font-size: 12px; font-weight: 700; color: #fff; background: #0C0C0B; padding: 3px 9px; border-radius: 100px; vertical-align: 2px; }

.lp-proof-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.lp-proof-card { display: flex; flex-direction: column; padding: 28px; border-radius: 16px; background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.12); }
.lp-label { font-size: 14px; font-weight: 600; color: #6E6B63; margin: 0 0 8px; }
.lp-proof-body { flex: 1; margin: 8px 0 16px; font-size: 16px; line-height: 1.6; color: #3E3D3A; }
.lp-link { color: #0C0C0B; font-weight: 700; font-size: 15px; text-decoration: underline; text-decoration-color: ${ACCENT}; text-underline-offset: 4px; min-height: 44px; display: inline-flex; align-items: center; }

.lp-fit { display: grid; grid-template-columns: 1fr 1fr; gap: 32px 56px; }
.lp-fit ul { margin: 12px 0 0; padding: 0 0 0 20px; display: grid; gap: 10px; }
.lp-fit li { font-size: 16px; line-height: 1.6; color: #3E3D3A; }

.lp-faq { max-width: 860px; margin-bottom: 8px; }

.lp-sec-tight { padding: 0 0 24px !important; }
.lp-answer { max-width: 860px; padding: 32px 36px; border-radius: 18px; background: #fff; border: 1px solid rgba(12,12,11,0.1); border-left: 4px solid ${ACCENT}; }
.lp-answer-q { margin: 0 0 12px; font-size: 22px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.3; color: #0C0C0B; }
.lp-answer p { margin: 0 0 10px; font-size: 17px; line-height: 1.65; color: #3E3D3A; }
.lp-answer p:last-child { margin-bottom: 0; }
.lp-intro-p + .lp-intro-p { margin-top: -16px; }
.lp-reasons { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 48px; border-top: 1px solid rgba(12,12,11,0.12); }
.lp-reasons > li { display: grid; grid-template-columns: 32px minmax(0, 1fr); gap: 16px; padding: 24px 0 28px; border-bottom: 1px solid rgba(12,12,11,0.12); }
.lp-reasons p { margin: 8px 0 0; font-size: 16px; line-height: 1.6; color: #3E3D3A; }
.lp-reason-n { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; background: #0C0C0B; color: #F2EEE7; font-size: 14px; font-weight: 800; }
.lp-vs-h { margin: 64px 0 20px; font-size: 24px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.3; }
.lp-vs { border-radius: 16px; overflow: hidden; border: 1px solid rgba(12,12,11,0.12); background: #fff; }
.lp-vs-row { display: grid; grid-template-columns: 1.1fr 1.6fr 1.6fr; border-bottom: 1px solid rgba(12,12,11,0.08); }
.lp-vs-row:last-child { border-bottom: none; }
.lp-vs-row > span { padding: 16px 20px; font-size: 15px; line-height: 1.5; color: #4A4740; }
.lp-vs-head > span { font-size: 13px; font-weight: 800; color: #0C0C0B; background: rgba(12,12,11,0.04); }
.lp-vs-head .lp-vs-us { background: #0C0C0B; color: #fff; }
.lp-vs-f { font-weight: 700; color: #0C0C0B !important; }
.lp-vs-row .lp-vs-us { background: #FBEDE5; color: #0C0C0B; font-weight: 600; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.lp-faq-q { margin: 0; font: inherit; letter-spacing: inherit; }
.lp-vs-multi .lp-vs-row { grid-template-columns: var(--lp-vs-cols); }
.lp-vs-multi .lp-vs-row > span { padding: 16px; font-size: 14px; }
.lp-sec-links { padding-top: 0 !important; }
.lp-links { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 48px; border-top: 1px solid rgba(12,12,11,0.12); }
.lp-links > li { padding: 16px 0 20px; border-bottom: 1px solid rgba(12,12,11,0.12); }
.lp-links-a { display: inline-flex; align-items: center; min-height: 44px; color: #0C0C0B; font-size: 17px; font-weight: 700; text-decoration: underline; text-decoration-color: ${ACCENT}; text-underline-offset: 4px; }
.lp-links-a:focus-visible, .lp-inline:focus-visible, .lp-link:focus-visible, .lp-close-link:focus-visible { outline: 3px solid ${ACCENT}; outline-offset: 3px; }
.lp-links p { margin: 2px 0 0; font-size: 15px; line-height: 1.6; color: #6E6B63; }

.lp-sec-close { padding-top: 0 !important; }
.lp-close { padding: 64px 56px; border-radius: 24px; background: #0C0C0B; color: #F2EEE7; text-align: center; }
.lp-close-h { max-width: 20ch; margin: 0 auto; color: #F2EEE7; }
.lp-close-p { margin: 16px auto 0; max-width: 52ch; font-size: 17px; line-height: 1.6; color: rgba(242,238,231,0.72); }
.lp-close-asks { margin-top: 32px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 12px 28px; }
.lp-close-link { display: inline-flex; align-items: center; min-height: 44px; color: #F2EEE7; font-size: 15px; font-weight: 700; text-decoration: underline; text-decoration-color: ${ACCENT}; text-underline-offset: 4px; }

@media (max-width: 1024px) {
  .lp-hero { padding: 168px 0 80px !important; }
  .lp-sec { padding: 88px 0 !important; }
  .lp-gets, .lp-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .lp-plans { grid-template-columns: minmax(0, 1fr); max-width: 560px; }
  .lp-free { max-width: 560px; flex-direction: column; align-items: stretch; text-align: left; }
  .lp-plan-featured { order: -1; }
}
@media (max-width: 768px) {
  /* 20px phone gutter on every landing section (16px on the smallest phones). */
  .lp .fn-container, .lp-hero .fn-container { padding-left: 20px; padding-right: 20px; }
  /* Hero centred on phones; every section below keeps the left edge. */
  .lp-hero { padding: 120px 0 56px !important; text-align: center; }
  .lp-h1 { margin: 0 auto; }
  .lp-lede { margin: 20px auto 0; font-size: 17px; }
  .lp-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 40px auto 0; padding-top: 24px; gap: 20px 16px; }
  .lp-facts li { align-items: center; }
  .lp-facts strong { font-size: 24px; }
  .lp-sec { padding: 64px 0 !important; }
  .lp-h2 { margin-bottom: 28px; }
  .lp-intro { margin: -12px 0 24px; font-size: 16px; }
  .lp-gets, .lp-proof-grid, .lp-steps, .lp-fit, .lp-reasons, .lp-links { grid-template-columns: minmax(0, 1fr); }
  .lp-gets > li, .lp-steps > li, .lp-reasons > li { padding: 20px 0 22px; }
  .lp-steps > li { display: grid; grid-template-columns: 32px minmax(0, 1fr); column-gap: 16px; }
  .lp-steps > li > .lp-step-n { grid-row: span 2; margin: 0; }
  .lp-steps > li > p { grid-column: 2; }
  .lp-sec-tight { padding: 0 0 8px !important; }
  .lp-answer { padding: 22px 20px; }
  .lp-answer-q { font-size: 19px; }
  .lp-answer p { font-size: 16px; }
  .lp-plan { padding: 24px 20px; }
  .lp-plan-price strong { font-size: 36px; }
  .lp-vs-h { margin: 44px 0 16px; font-size: 20px; }
  /* Side-by-side becomes one card per row on phones, us above them. */
  .lp-vs { border: none; background: none; border-radius: 0; display: grid; gap: 10px; }
  .lp-vs-head { display: none; }
  .lp-vs-row, .lp-vs-multi .lp-vs-row { grid-template-columns: 1fr; border: 1px solid rgba(12,12,11,0.12); border-radius: 14px; overflow: hidden; background: #fff; }
  .lp-vs-multi .lp-vs-row > span { padding: 12px 16px; font-size: 15px; }
  .lp-vs-row > span { padding: 12px 16px; }
  .lp-vs-f { padding-bottom: 4px !important; font-size: 15px; }
  .lp-vs-row .lp-vs-us, .lp-vs-them { display: grid; grid-template-columns: 92px 1fr; gap: 10px; }
  .lp-vs-row .lp-vs-us::before, .lp-vs-them::before { content: attr(data-label); font-size: 12px; font-weight: 700; color: #6E6B63; }
  .lp-vs-row .lp-vs-us::before { color: #C9440F; }
  .lp-proof-card { padding: 24px 20px; }
  .lp-asks { flex-direction: column; align-items: stretch; gap: 12px; margin-top: 32px; }
  .lp-asks .fn-btn { width: 100%; }
  .lp-hero-asks { align-items: center; margin-top: 32px; }
  .lp-hero-asks .fn-btn { max-width: 340px; min-height: 56px; padding: 0 28px; white-space: normal; text-align: center; line-height: 1.25; }
  .lp-free { margin-top: 16px; padding: 24px 20px; flex-direction: column; align-items: stretch; }
  .lp-free-p { font-size: 16px; }
  .lp-close { padding: 40px 20px; border-radius: 20px; }
  .lp-close-p { font-size: 16px; }
  .lp-close-asks { flex-direction: column; align-items: stretch; }
  .lp-close-asks .fn-btn { width: 100%; white-space: normal; text-align: center; line-height: 1.25; }
  .lp-close-link { justify-content: center; }
  /* The table becomes one card per service on phones: no sideways scroll. */
  .lp-table-wrap { overflow: visible; border: none; background: none; border-radius: 0; }
  .lp-table { min-width: 0; }
  .lp-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .lp-table, .lp-table tbody, .lp-table tr, .lp-table th, .lp-table td { display: block; width: 100% !important; }
  .lp-table tr { background: #fff; border: 1px solid rgba(12,12,11,0.12); border-radius: 16px; margin-bottom: 12px; padding: 16px 20px 20px; }
  .lp-table tr.lp-ours { background: #FBEDE5; }
  .lp-table tbody th { padding: 0 0 8px; border: none; }
  .lp-table tbody th a { display: inline-flex; align-items: center; min-height: 44px; }
  .lp-table td { border: none; padding: 10px 0 0; display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 12px; font-size: 15px; }
  .lp-table td::before { content: attr(data-label); font-size: 13px; font-weight: 600; color: #6E6B63; line-height: 1.55; }
  .lp-table td.lp-price { padding-top: 0; font-size: 17px; }
  .lp-table tbody td:nth-child(4), .lp-table tbody td:nth-child(5) { display: block; font-size: 14px; color: #6E6B63; padding-top: 14px; }
  .lp-table tbody td:nth-child(4)::before, .lp-table tbody td:nth-child(5)::before { display: block; color: #0C0C0B; font-weight: 700; }
  .lp-table tbody td:nth-child(4) { margin-top: 14px; border-top: 1px solid rgba(12,12,11,0.08); }
}
@media (max-width: 374px) {
  .lp .fn-container, .lp-hero .fn-container { padding-left: 16px; padding-right: 16px; }
  .lp-facts strong { font-size: 22px; }
}
`;

/** Shared with the video offer pages (components/videoOffer), which reuse these classes. */
export { CSS as LANDING_CSS };
