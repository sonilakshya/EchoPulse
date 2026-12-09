/**
 * Server-rendered sections of a service page. They are passed into
 * ServicePageClient as slots, so their text is in the first HTML response,
 * ships no JavaScript of its own and is never re-rendered on hydration.
 *
 * Class prefix: `sp-`. Styles live in ./styles.ts (SERVICE_SECTIONS_CSS),
 * printed once by the route. The `fn-` classes come from the shared funnel
 * layer (components/icp/funnelStyles.ts) that ServicePageClient prints.
 */
import Image from '@/components/SiteImage';
import Link from '@/components/IntentLink';
import type { ReactNode } from 'react';
import PlanButton from '@/components/PlanButton';
import type { BookablePlanKey } from '@/lib/links';
import type { ServiceView } from './resolve';
import type { ProofCard } from './proof';

const CHECK = 'M5 12.5l4.5 4.5L19 7.5';
const ARROW = 'M5 12h14M13 6l6 6-6 6';

function Mark({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}

/* ── Hero copy: breadcrumb, H1, Quick Answer, lede ─────────────────────── */

export function HeroCopy({ view, tagline, accent }: { view: ServiceView; tagline: string; accent: string }) {
  const words = tagline.split(' ');
  return (
    <>
      {view.h1 ? (
        <h1 className="fn-h1 svc-h1 sp-h1">{view.h1}</h1>
      ) : (
        <h1 className="fn-h1 svc-h1">
          {/* Visually hidden service keyword so the older tagline H1 names the service. */}
          <span className="sp-sr">{view.name}: </span>
          {words.slice(0, -1).join(' ')} <span style={{ color: accent }}>{words[words.length - 1]}</span>
        </h1>
      )}
      {view.lede ? <p className="svc-lede">{view.lede}</p> : null}
    </>
  );
}

/* ── At a glance, straight under the hero ────────────────────────────────
   For the buyer: three facts (who it suits, what it costs to start, who you
   work with), no definitions of the obvious. Server-rendered
   near the top. The full definition lives in the Service schema and the FAQ. */

function startFacts(view: ServiceView): { big: string; small: string } | null {
  const rows = view.priceTable.filter((r) => !/^not included/i.test(r.includes.trim()));
  const first = rows.find((r) => /\$\d/.test(r.price));
  if (!first) return null;
  const big = first.price.split(', ')[0].trim();
  const oneOff = /one-off/.test(first.price);
  const free = rows.some((r) => /free/i.test(r.plan));
  const isScoping = /blueprint|audit/i.test(first.plan);
  let small = `${first.plan}${oneOff ? ', one-off' : ''}`;
  if (isScoping) {
    small += ', then the build at a fixed price, in writing.';
  } else {
    const monthly = rows.find((r) => r !== first && /a month/.test(r.price) && !/% off/.test(r.includes));
    small += monthly && oneOff ? `, then from ${monthly.price}.` : '.';
    if (free) small += ' Free sample first if you like.';
  }
  return { big, small };
}

export function QuickAnswerBand({ view }: { view: ServiceView }) {
  const start = startFacts(view);
  const who = view.whoFor[0];
  return (
    <section data-dark-bg="true" className="sp-qa-band fn-ink" aria-label={`${view.name} at a glance`}>
      <div className="fn-container">
        <dl className="sp-facts" id="quick-answer">
          {who ? (
            <div className="sp-fact">
              <dt>Built for</dt>
              <dd className="sp-fact-text">{who}</dd>
            </div>
          ) : null}
          {start ? (
            <div className="sp-fact">
              <dt>To start</dt>
              <dd><span className="sp-fact-big">{start.big}</span><span className="sp-fact-small">{start.small}</span></dd>
            </div>
          ) : null}
          <div className="sp-fact">
            <dt>You work with</dt>
            <dd><span className="sp-fact-big">Lakshya, 1:1</span><span className="sp-fact-small">The founder takes your calls and reads the numbers with you.</span></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/* ── Who this is for / who it is not for ───────────────────────────────── */

export function FitSection({ view }: { view: ServiceView }) {
  if (!view.whoFor.length && !view.notFor.length) return null;
  return (
    <section className="fn-section fn-paper sp-fit" aria-labelledby="sp-fit-h">
      <div className="fn-container">
        <div className="fn-head">
          <h2 id="sp-fit-h" className="fn-h2">Is this the right service for you?</h2>
        </div>
        <div className="sp-fit-grid">
          {view.whoFor.length ? (
            <div className="sp-fit-col sp-fit-yes">
              <h3 className="sp-fit-h">Who this is for</h3>
              <ul>
                {view.whoFor.map((item) => (
                  <li key={item}>
                    <span className="sp-fit-mark"><Mark d={CHECK} size={14} /></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {view.notFor.length ? (
            <div className="sp-fit-col sp-fit-no">
              <h3 className="sp-fit-h">Who it is not for</h3>
              <ul>
                {view.notFor.map((item) => (
                  <li key={item}>
                    <span className="sp-fit-mark" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 12h12" /></svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ── Process timeline with day counts ──────────────────────────────────── */

export function ProcessTimeline({ view, heading, intro }: { view: ServiceView; heading?: ReactNode; intro?: string }) {
  if (!view.process.length) return null;
  return (
    <section data-dark-bg="true" className="fn-section fn-ink sp-process" aria-labelledby="sp-process-h">
      <div className="fn-container fn-split">
        <div className="fn-split-sticky">
          <h2 id="sp-process-h" className="fn-h2">{heading ?? <>From first call to <span className="sp-acc">shipped.</span></>}</h2>
          <p className="fn-body sp-process-intro">
            {intro ?? 'What happens, in order, and when. You see work at every step and nothing ships without your sign-off.'}
          </p>
        </div>
        <ol className="sp-tl">
          {view.process.map((step, i) => (
            <li key={`${step.title}-${i}`} className="sp-tl-item">
              <span className="sp-tl-node" aria-hidden="true" />
              <span className="sp-tl-when">{step.days || `Step ${i + 1}`}</span>
              <h3 className="fn-h3 sp-tl-title">{step.title}</h3>
              <p className="sp-tl-body">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Price table ───────────────────────────────────────────────────────── */

/** "$299, one-off, 14 days" -> $299 + "one-off, 14 days"; "$399 a month" -> $399 + "a month". */
function splitPrice(price: string): { amount: string; unit: string } {
  const m = price.match(/^(\$\d[\d,]*\d|\$\d|Free)[,\s]*(.*)$/);
  if (!m) return { amount: price, unit: '' };
  return { amount: m[1], unit: m[2] || (m[1] === 'Free' ? 'back within 48 hours' : '') };
}

/** Which booking flow a price row opens. The free sample stays a plain link. */
const PLAN_KEY: Record<string, BookablePlanKey> = { Pilot: 'pilot', 'Presence Engine': 'presence', Growth: 'growth', Custom: 'full' };

export function PriceTable({ view }: { view: ServiceView }) {
  // A plan that does not include this service is not a choice on this page.
  const rows = view.priceTable.filter((r) => !/^not included/i.test(r.includes.trim()));
  if (!rows.length) return null;
  const custom = rows.filter((r) => /quoted/i.test(r.price));
  const plans = rows.filter((r) => !custom.includes(r));
  return (
    <section className="fn-section fn-cream sp-price" aria-labelledby="sp-price-h">
      <div className="fn-container">
        <div className="fn-head">
          <h2 id="sp-price-h" className="fn-h2">What it costs, <span className="sp-acc">and what you get.</span></h2>
        </div>
        {/* Plans in one even row; Custom sits under them as a full-width band
            instead of wrapping onto a second row on its own. Each card is one
            link: the name's anchor stretches over the whole card. */}
        <ul className={`sp-plans sp-plans-${Math.min(plans.length, 4)}`}>
          {plans.map((row) => {
            const feat = row.plan === 'Growth';
            const { amount, unit } = splitPrice(row.price);
            const key = PLAN_KEY[row.plan];
            return (
              <li key={row.plan} className={feat ? 'sp-plan sp-plan-feat' : 'sp-plan'}>
                {feat ? <span className="sp-plan-badge">Everything handled</span> : null}
                <h3 className="sp-plan-name">
                  {!key && row.href ? <Link href={row.href} className="sp-plan-link">{row.plan}</Link> : row.plan}
                </h3>
                <p className="sp-plan-price">
                  <span className="sp-plan-amt">{amount}</span>
                  {unit ? <span className="sp-plan-unit">{unit}</span> : null}
                </p>
                <p className="sp-plan-inc">{row.includes}</p>
                {/* Paid plans open the intake form with this plan picked, then
                    the booking calendar. Its button stretches over the card. */}
                {key ? (
                  <div className="sp-plan-cta"><PlanButton planKey={key} variant={feat ? 'primary' : 'secondary'} location="service_page" /></div>
                ) : row.href ? (
                  <span className="sp-plan-go" aria-hidden="true">Get 2 free edits <Mark d={ARROW} size={13} /></span>
                ) : null}
              </li>
            );
          })}
        </ul>
        {custom.map((row) => (
          <div key={row.plan} className="sp-plan-band">
            <div>
              <h3 className="sp-plan-name">{row.plan}: <span className="sp-plan-band-price">{row.price.toLowerCase()}</span></h3>
              <p className="sp-plan-band-inc">{row.includes}</p>
            </div>
            <div className="sp-plan-band-cta"><PlanButton planKey="full" variant="secondary" location="service_page" /></div>
          </div>
        ))}
        <div className="sp-price-foot">
          {view.priceNote ? <p className="sp-price-note">{view.priceNote}</p> : null}
          <Link href="/pricing" className="sp-arrow-link">
            See every plan on the pricing page <Mark d={ARROW} size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Proof: published case studies only, figures from caseStudyData ── */

export function ProofBlock({ cards }: { cards: ProofCard[] }) {
  if (!cards.length) return null;
  return (
    <section className="fn-section fn-cream sp-proof" aria-labelledby="sp-proof-h">
      <div className="fn-container">
        <div className="fn-head sp-proof-top">
          <h2 id="sp-proof-h" className="fn-h2">What we built for real clients.</h2>
          <p className="fn-lead">Two businesses we work with, what we did for them and what changed. Every number links to its case study and says where it comes from.</p>
        </div>
        <div className={cards.length > 1 ? 'sp-proof-grid sp-proof-grid-2' : 'sp-proof-grid'}>
          {cards.map((c) => (
            <article key={c.key} className="sp-proof-card" aria-labelledby={`sp-proof-${c.key}`}>
              {c.shot ? (
                <figure className="sp-proof-shot">
                  <Image src={c.shot.src} alt={c.shot.alt} width={c.shot.width} height={c.shot.height} sizes="(max-width: 768px) 100vw, 560px" />
                  {c.shot.caption ? <figcaption className="sp-sr">{c.shot.caption}</figcaption> : null}
                </figure>
              ) : null}
              <div className="sp-proof-body">
                <header className="sp-proof-head">
                  <h3 id={`sp-proof-${c.key}`} className="sp-proof-client">{c.client}</h3>
                  <a href={c.clientUrl} className="sp-proof-site" target="_blank" rel="noopener noreferrer">
                    {c.clientHost} <Mark d={ARROW} size={12} />
                    <span className="sp-sr"> (opens in a new tab)</span>
                  </a>
                </header>
                <p className="sp-proof-industry">{c.industry}</p>
                <p className="sp-proof-did"><strong>What we did.</strong> {c.did}</p>
                {c.context ? <p className="sp-proof-context">{c.context}</p> : null}
                <dl className="sp-proof-metrics">
                  {c.metrics.map((m) => (
                    <div key={`${m.value}-${m.label}`} className="sp-proof-metric">
                      <dt>{m.label}</dt>
                      <dd className="sp-proof-value">{m.value}</dd>
                      {m.note ? <dd className="sp-proof-mnote">{m.note}</dd> : null}
                    </div>
                  ))}
                </dl>
                <div className="sp-proof-links">
                  {c.links.map((l) => (
                    <Link key={l.href} href={l.href} className="sp-arrow-link">
                      {l.label} <Mark d={ARROW} size={15} />
                    </Link>
                  ))}
                </div>
                {c.note ? <p className="sp-proof-disclosure"><strong>Disclosure:</strong> {c.note}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FAQ: every question, answers always in the HTML ───────────────────── */

export function ServiceFAQ({ view }: { view: ServiceView }) {
  if (!view.faq.length) return null;
  return (
    <section className="fn-section fn-cream sp-faq" aria-labelledby="sp-faq-h">
      <div className="fn-container fn-split">
        <div className="fn-split-sticky">
          <h2 id="sp-faq-h" className="fn-h2">Things to know before you book.</h2>
        </div>
        <div className="fn-faq">
          {view.faq.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary className="svc-faq-toggle">
                <h3 className="sp-faq-q">{item.q}</h3>
              </summary>
              <div><p>{item.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
