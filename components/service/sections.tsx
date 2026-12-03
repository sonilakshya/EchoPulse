/**
 * Server-rendered sections of a service page. They are passed into
 * ServicePageClient as slots, so their text is in the first HTML response,
 * ships no JavaScript of its own and is never re-rendered on hydration.
 *
 * Class prefix: `sp-`. Styles live in ./styles.ts (SERVICE_SECTIONS_CSS),
 * printed once by the route. The `fn-` classes come from the shared funnel
 * layer (components/icp/funnelStyles.ts) that ServicePageClient prints.
 */
import Link from 'next/link';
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
      <nav className="sp-crumbs" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li aria-current="page">{view.name}</li>
        </ol>
      </nav>
      {view.h1 ? (
        <h1 className="fn-h1 svc-h1 sp-h1">{view.h1}</h1>
      ) : (
        <h1 className="fn-h1 svc-h1">
          {/* Visually hidden service keyword so the older tagline H1 names the service. */}
          <span className="sp-sr">{view.name}: </span>
          {words.slice(0, -1).join(' ')} <span style={{ color: accent }}>{words[words.length - 1]}</span>
        </h1>
      )}
      {view.h1 ? <p className="sp-hero-sub">{tagline}</p> : null}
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
          <p className="fn-eyebrow sp-eyebrow">Fit</p>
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

export function ProcessTimeline({ view }: { view: ServiceView }) {
  if (!view.process.length) return null;
  const eyebrow = view.processHasDays
    ? `Process: ${view.process.length} steps`
    : `Process: ${view.process.length} steps, ${view.methodTimeline.toLowerCase()}`;
  return (
    <section data-dark-bg="true" className="fn-section fn-ink sp-process" aria-labelledby="sp-process-h">
      <div className="fn-container fn-split">
        <div className="fn-split-sticky">
          <p className="fn-eyebrow">{eyebrow}</p>
          <h2 id="sp-process-h" className="fn-h2">From first call to <span className="sp-acc">shipped.</span></h2>
          <p className="fn-body sp-process-intro">
            What happens, in order, and when. You see work at every step and nothing ships without your sign-off.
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

export function PriceTable({ view }: { view: ServiceView }) {
  if (!view.priceTable.length) return null;
  return (
    <section className="fn-section fn-cream sp-price" aria-labelledby="sp-price-h">
      <div className="fn-container">
        <div className="fn-head">
          <p className="fn-eyebrow sp-eyebrow">Price</p>
          <h2 id="sp-price-h" className="fn-h2">What it costs, <span className="sp-acc">plan by plan.</span></h2>
        </div>
        <div className="sp-table-wrap">
          <table className="sp-table">
            <caption className="sp-sr">{view.name}: what each plan includes and what it costs</caption>
            <thead>
              <tr>
                <th scope="col">Plan</th>
                <th scope="col">Price</th>
                <th scope="col">What you get</th>
              </tr>
            </thead>
            <tbody>
              {view.priceTable.map((row) => (
                <tr key={row.plan}>
                  <th scope="row">
                    {row.href ? <Link href={row.href}>{row.plan}</Link> : row.plan}
                  </th>
                  <td className="sp-table-price" data-label="Price">{row.price}</td>
                  <td data-label="Includes">{row.includes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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

/* ── Proof: MagicBNB and Whites & Brights only, figures from caseStudyData ── */

export function ProofBlock({ cards }: { cards: ProofCard[] }) {
  if (!cards.length) return null;
  return (
    <section className="fn-section fn-cream sp-proof" aria-labelledby="sp-proof-h">
      <div className="fn-container">
        <div className="fn-head">
          <p className="fn-eyebrow sp-eyebrow">Proof you can check</p>
          <h2 id="sp-proof-h" className="fn-h2">Published work, with the sources.</h2>
          <p className="fn-lead">Each case study names the client, links the live site and says where every number comes from.</p>
        </div>
        <div className={cards.length > 1 ? 'sp-proof-grid sp-proof-grid-2' : 'sp-proof-grid'}>
          {cards.map((c) => (
            <article key={c.key} className="sp-proof-card" aria-labelledby={`sp-proof-${c.key}`}>
              <header className="sp-proof-head">
                <h3 id={`sp-proof-${c.key}`} className="sp-proof-client">{c.client}</h3>
                <a href={c.clientUrl} className="sp-proof-site" target="_blank" rel="noopener noreferrer">
                  {c.clientHost}
                  <span className="sp-sr"> (opens in a new tab)</span>
                </a>
              </header>
              <p className="sp-proof-industry">{c.industry}</p>
              <p className="sp-proof-result">{c.result}</p>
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
          <p className="fn-eyebrow sp-eyebrow">{`FAQ: ${view.faq.length} answers`}</p>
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
