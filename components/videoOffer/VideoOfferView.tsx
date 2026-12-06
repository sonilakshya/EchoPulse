import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import OfferLanding from '@/components/landing/OfferLanding';
import { LANDING_CSS } from '@/components/landing/LandingSections';
import ICPBookButton from '@/components/icp/ICPBookButton';
import { CHECK_PATH, FUNNEL_CSS } from '@/components/icp/funnelStyles';
import { BOOK_CALL_LABEL, staticBookingUrl } from '@/lib/links';
import { offerPlanSchema } from '@/lib/pricing';
import { ogImages } from '@/lib/ogImages';
import type { OfferCard, VideoOfferPage } from '@/lib/videoOfferPages';

/**
 * The two video offer pages (/youtube-video-editing and
 * /coaches/course-video-editing). Server-rendered sections on the landing
 * page frame (Nav, hero, intro, the homepage work wall, details, Footer), with
 * the landing classes (lp-*) plus a few of their own (vo-*).
 *
 * Every ask carries data-track-location="<track>_<where>". AttributionTracker
 * turns that into book_call_click or free_edits_click with the page path, so
 * no new event names are needed.
 *
 * The plan cards are whole-card clickable: the card is position:relative, the
 * button is position:static with an ::after that covers the card. The
 * :active transform reset for .vo-plan-btn lives at the end of app/globals.css.
 */

const SITE_URL = 'https://echopulse.media';
const ACCENT = '#E8541A';
const PERSON_ID = `${SITE_URL}/about/lakshya-soni#person`;
const AREA = [
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'United Kingdom' },
  { '@type': 'Country', name: 'Canada' },
];

export function videoOfferMetadata(page: VideoOfferPage): Metadata {
  const url = `${SITE_URL}${page.path}`;
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url, siteName: 'EchoPulse Media', type: 'website', images: ogImages() },
    twitter: { card: 'summary_large_image', title: page.metaTitle, description: page.metaDescription, images: ogImages() },
  };
}

/** [text](href) to links; everything else stays text. */
function rich(text: string, track: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, label, href] = m;
    out.push(
      href.startsWith('/') ? (
        <Link key={m.index} href={href} className="lp-inline" data-track-location={`${track}_inline`}>{label}</Link>
      ) : (
        <a key={m.index} href={href} className="lp-inline" target="_blank" rel="noopener nofollow">{label}</a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Plain text for schema: [text](href) becomes text. */
const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

function Check() {
  return (
    <svg className="lp-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={CHECK_PATH} />
    </svg>
  );
}

function Hero({ page }: { page: VideoOfferPage }) {
  return (
    <section className="lp-hero vo-hero">
      <style>{FUNNEL_CSS}</style>
      <style>{LANDING_CSS}</style>
      <style>{CSS}</style>
      <div className="fn-container">
        <nav aria-label="Breadcrumb" className="vo-crumbs">
          <ol>
            {page.breadcrumb.map((b, i) => (
              <li key={b.href}>
                {i < page.breadcrumb.length - 1 ? <Link href={b.href}>{b.name}</Link> : <span aria-current="page">{b.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="fn-h1 lp-h1 vo-h1">
          {page.hero.line1} <span className="lp-acc">{page.hero.accent}</span>
        </h1>
        <p className="lp-lede">{page.hero.sub}</p>
        <div className="lp-asks lp-hero-asks">
          <ICPBookButton label={BOOK_CALL_LABEL} location={`${page.track}_hero_primary`} accent={ACCENT} className="fn-btn" />
          <a href="#plans" className="vo-textlink" data-track-location={`${page.track}_hero_prices`}>See the price</a>
        </div>
        <ul className="lp-facts" aria-label="The offer in numbers">
          {page.hero.facts.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PlanCard({ card, track }: { card: OfferCard; track: string }) {
  const location = `${track}_plans_${card.key.replace(/-/g, '_')}`;
  const cls = card.featured ? 'fn-btn vo-plan-btn' : 'lp-btn-ghost vo-plan-btn';
  return (
    <article className={card.featured ? 'lp-plan lp-plan-featured vo-plan' : 'lp-plan vo-plan'} aria-labelledby={`vo-plan-${card.key}`}>
      {card.badge && <span className="lp-plan-badge">{card.badge}</span>}
      <h3 id={`vo-plan-${card.key}`} className="lp-plan-name">{card.name}</h3>
      <p className="lp-plan-price"><strong>{card.price}</strong> <span>{card.per}</span></p>
      <p className="lp-plan-for">{card.forLine}</p>
      {card.note && <p className="lp-plan-vs">{card.note}</p>}
      <ul className="lp-plan-list">
        {card.lines.map((l) => <li key={l}><Check />{l}</li>)}
      </ul>
      <div className="lp-plan-cta">
        {card.cta.booking ? (
          <a href={staticBookingUrl(location)} className={cls} data-track-location={location}>{card.cta.label}</a>
        ) : (
          <Link href={card.cta.href} className={cls} data-track-location={location}>{card.cta.label}</Link>
        )}
      </div>
    </article>
  );
}

function Intro({ page }: { page: VideoOfferPage }) {
  return (
    <div className="fn lp vo" style={{ ['--fn-accent' as string]: ACCENT }}>
      <section className="lp-sec lp-sec-tight" aria-labelledby="vo-answer-h">
        <div className="fn-container">
          <div className="lp-answer">
            <h2 id="vo-answer-h" className="lp-answer-q">{page.answer.q}</h2>
            {page.answer.a.map((t) => <p key={t}>{rich(t, page.track)}</p>)}
          </div>
        </div>
      </section>

      <section className="lp-sec" aria-labelledby="vo-get-h">
        <div className="fn-container">
          <h2 id="vo-get-h" className="fn-h2 lp-h2">{page.gets.heading}</h2>
          <p className="lp-intro">{page.gets.intro}</p>
          <ul className="lp-gets">
            {page.gets.items.map((g) => (
              <li key={g.title}>
                <h3 className="lp-h3"><Check />{g.title}</h3>
                <p>{rich(g.body, page.track)}</p>
              </li>
            ))}
          </ul>
          <div className="lp-not">
            <h3 className="lp-h3">Not included</h3>
            <ul>{page.gets.notIncluded.map((n) => <li key={n}>{rich(n, page.track)}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="lp-sec" aria-labelledby="vo-steps-h">
        <div className="fn-container">
          <h2 id="vo-steps-h" className="fn-h2 lp-h2">{page.steps.heading}</h2>
          <ol className="lp-steps">
            {page.steps.items.map((s, i) => (
              <li key={s.title}>
                <span className="lp-step-n" aria-hidden="true">{i + 1}</span>
                <h3 className="lp-h3">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="lp-sec" id="plans" aria-labelledby="vo-plans-h">
        <div className="fn-container">
          <h2 id="vo-plans-h" className="fn-h2 lp-h2">{page.plans.heading}</h2>
          <p className="lp-intro">{page.plans.intro}</p>
          <div className="lp-plans">
            {page.plans.cards.map((c) => <PlanCard key={c.key} card={c} track={page.track} />)}
          </div>
          {page.plans.mainPlan.terms ? <p className="lp-small">{page.plans.mainPlan.terms}</p> : null}
        </div>
      </section>
    </div>
  );
}

function Details({ page }: { page: VideoOfferPage }) {
  const t = page.track;
  return (
    <div className="fn lp vo" style={{ ['--fn-accent' as string]: ACCENT }}>
      {page.sections.map((s) => (
        <section key={s.id} id={s.id} className="lp-sec vo-sec" aria-labelledby={`vo-${s.id}-h`}>
          <div className="fn-container">
            <h2 id={`vo-${s.id}-h`} className="fn-h2 lp-h2 lp-h2-wide">{s.heading}</h2>
            <div className="vo-prose">
              {s.paras.map((p) => <p key={p}>{rich(p, t)}</p>)}
              {s.list ? <ul className="vo-list">{s.list.map((l) => <li key={l}><Check />{l}</li>)}</ul> : null}
            </div>
            {s.table ? (
              <>
                <div className="lp-table-wrap vo-table-wrap" role="region" aria-label={s.table.caption} tabIndex={0}>
                  <table className="lp-table vo-table">
                    <caption className="sr-only">{s.table.caption}</caption>
                    <thead>
                      <tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r) => (
                        <tr key={r[0]} className={r[0].startsWith('EchoPulse') ? 'lp-ours' : undefined}>
                          <th scope="row">{r[0]}</th>
                          {r.slice(1).map((c, i) => <td key={i} data-label={s.table!.head[i + 1]} className={i === 0 && s.table!.head.length > 2 ? 'lp-price' : undefined}>{c}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {s.table.note ? <p className="lp-small">{s.table.note}</p> : null}
              </>
            ) : null}
          </div>
        </section>
      ))}

      <section className="lp-sec" aria-labelledby="vo-founder-h">
        <div className="fn-container">
          <div className="vo-founder">
            <Image src="/lakshya-soni-founder-echopulse-media.jpg" alt="Lakshya Soni, founder of EchoPulse Media" width={240} height={257} className="vo-founder-img" sizes="(max-width: 768px) 120px, 240px" />
            <div>
              <h2 id="vo-founder-h" className="fn-h2 lp-h2">{page.founder.heading}</h2>
              <div className="vo-prose">{page.founder.paras.map((p) => <p key={p}>{rich(p, t)}</p>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-sec" aria-labelledby="vo-proof-h">
        <div className="fn-container">
          <h2 id="vo-proof-h" className="fn-h2 lp-h2">{page.proof.heading}</h2>
          <div className="vo-proof">
            {page.proof.video ? (
              <a
                className="vo-video"
                href={`https://www.youtube.com/watch?v=${page.proof.video.id}`}
                target="_blank"
                rel="noopener"
                data-track-location={`${t}_proof_video`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://i.ytimg.com/vi/${page.proof.video.id}/sddefault.jpg`} alt={page.proof.video.title} width={640} height={480} loading="lazy" />
                <span className="vo-play" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                </span>
                <span className="vo-video-label">{page.proof.video.label}</span>
              </a>
            ) : null}
            <div className="vo-prose">{page.proof.paras.map((p) => <p key={p}>{rich(p, t)}</p>)}</div>
          </div>
        </div>
      </section>

      <section className="lp-sec" aria-labelledby="vo-fit-h">
        <div className="fn-container">
          <h2 id="vo-fit-h" className="fn-h2 lp-h2">Is it a fit?</h2>
          <div className="lp-fit">
            <div>
              <h3 className="lp-h3">Yes, if</h3>
              <ul>{page.fit.yes.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <div>
              <h3 className="lp-h3">No, if</h3>
              <ul>{page.fit.no.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-sec" aria-labelledby="vo-faq-h">
        <div className="fn-container">
          <h2 id="vo-faq-h" className="fn-h2 lp-h2 lp-h2-wide">Questions</h2>
          <div className="fn-faq lp-faq">
            {page.faq.map((f) => (
              <details key={f.q}>
                <summary><h3 className="lp-faq-q">{f.q}</h3></summary>
                <div><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-sec lp-sec-links" aria-labelledby="vo-links-h">
        <div className="fn-container">
          <h2 id="vo-links-h" className="fn-h2 lp-h2">{page.links.heading}</h2>
          <ul className="lp-links">
            {page.links.items.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="lp-links-a" data-track-location={`${t}_links`}>{l.label}</Link>
                <p>{l.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lp-sec lp-sec-close" aria-labelledby="vo-close-h">
        <div className="fn-container">
          <div className="lp-close">
            <h2 id="vo-close-h" className="fn-h2 lp-close-h">{page.close.heading}</h2>
            <p className="lp-close-p">{page.close.body}</p>
            <div className="lp-close-asks">
              <ICPBookButton label={BOOK_CALL_LABEL} location={`${t}_close_book`} accent={ACCENT} className="fn-btn" />
              <Link href={page.close.secondary.href} className="lp-close-link" data-track-location={`${t}_close_secondary`}>{page.close.secondary.label}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/** JSON-LD: WebPage, Service with Offers, FAQPage and BreadcrumbList, built from the same data as the visible page. */
function schema(page: VideoOfferPage, dateModified: string) {
  const url = `${SITE_URL}${page.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${url}#service` },
        author: { '@id': PERSON_ID },
        reviewedBy: { '@id': PERSON_ID },
        dateModified,
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.serviceName,
        serviceType: page.serviceType,
        category: 'Video editing',
        description: plain(page.answer.a.join(' ')),
        url,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: AREA,
        audience: { '@type': 'BusinessAudience', audienceType: page.audience },
        offers: [
          {
            '@type': 'Offer',
            name: page.plans.cards[0].name,
            price: '0',
            priceCurrency: 'USD',
            description: page.plans.cards[0].lines.join('; '),
            url: page.plans.cards[0].cta.href.startsWith('/') ? `${SITE_URL}${page.plans.cards[0].cta.href}` : url,
          },
          offerPlanSchema(page.plans.mainPlan, url),
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: page.breadcrumb.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: b.href === '/' ? SITE_URL : `${SITE_URL}${b.href}`,
        })),
      },
    ],
  };
}

export function VideoOfferView({ page, dateModified }: { page: VideoOfferPage; dateModified: string }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(page, dateModified)).replace(/</g, '\\u003c') }} />
      <OfferLanding hero={<Hero page={page} />} intro={<Intro page={page} />} details={<Details page={page} />} />
    </>
  );
}

const CSS = `
.vo-crumbs ol { list-style: none; display: flex; flex-wrap: wrap; gap: 4px 8px; margin: 0 0 28px; padding: 0; font-size: 14px; color: #6E6B63; }
.vo-crumbs li { display: inline-flex; align-items: center; gap: 8px; }
.vo-crumbs li + li::before { content: '/'; color: rgba(12,12,11,0.3); }
.vo-crumbs a { color: #3E3D3A; text-decoration: underline; text-decoration-color: rgba(12,12,11,0.25); text-underline-offset: 3px; display: inline-flex; align-items: center; min-height: 32px; }
.vo-crumbs a:hover { text-decoration-color: ${ACCENT}; }
.vo-h1 { max-width: 20ch; }
.vo-textlink { display: inline-flex; align-items: center; min-height: 48px; color: #0C0C0B; font-size: 16px; font-weight: 700; text-decoration: underline; text-decoration-color: ${ACCENT}; text-underline-offset: 4px; }
.vo-textlink:focus-visible { outline: 3px solid ${ACCENT}; outline-offset: 3px; }

.vo-plan .lp-plan-cta .vo-plan-btn { width: 100%; position: static; min-height: 56px; }
/* A transform on the button would make it the containing block for its ::after
   and shrink the click area to the button, so the button never moves. */
.vo-plan .lp-plan-cta .vo-plan-btn, .vo-plan .lp-plan-cta .vo-plan-btn:hover { transform: none; }
.vo-plan .lp-plan-cta .vo-plan-btn::after { content: ''; position: absolute; inset: 0; border-radius: 18px; }
.vo-plan:has(.vo-plan-btn:focus-visible) { outline: 3px solid ${ACCENT}; outline-offset: 3px; }
@media (hover: hover) and (pointer: fine) {
  .vo-plan:hover .lp-btn-ghost { background: #0C0C0B; border-color: #0C0C0B; color: #F2EEE7; }
}
.vo-plan.lp-plan-featured .lp-plan-vs { color: #FFB08F; }
.vo-plan:not(.lp-plan-featured) .lp-plan-vs { color: #9A3A10; background: rgba(232,84,26,0.1); }

.vo-prose { max-width: 70ch; }
.vo-prose p { margin: 0 0 16px; font-size: 17px; line-height: 1.7; color: #3E3D3A; }
.vo-prose p:last-child { margin-bottom: 0; }
.vo-sec .lp-h2 { margin-bottom: 24px; }
.vo-list { list-style: none; padding: 0; margin: 8px 0 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 32px; }
.vo-list li { display: flex; gap: 10px; align-items: flex-start; font-size: 16px; line-height: 1.55; color: #3E3D3A; }
.vo-list .lp-check { margin-top: 4px; }
.vo-table-wrap { margin-top: 32px; }
@media (min-width: 769px) { .vo-table { min-width: 640px; } .vo-table tbody th { width: 24%; } }

.vo-founder { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 48px; align-items: start; }
.vo-founder-img { width: 240px; height: auto; border-radius: 20px; display: block; }
.vo-founder .lp-h2 { margin-bottom: 20px; }

.vo-proof { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 40px; align-items: center; }
.vo-video { position: relative; display: block; border-radius: 18px; overflow: hidden; background: #0C0C0B; aspect-ratio: 16 / 9; }
.vo-video img { width: 100%; height: 100%; object-fit: cover; display: block; opacity: 0.92; transition: opacity .2s; }
.vo-video:hover img { opacity: 1; }
.vo-video:focus-visible { outline: 3px solid ${ACCENT}; outline-offset: 3px; }
.vo-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 64px; height: 64px; border-radius: 50%; background: ${ACCENT}; color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
.vo-video-label { position: absolute; left: 16px; bottom: 16px; padding: 8px 14px; border-radius: 999px; background: rgba(12,12,11,0.82); color: #fff; font-size: 14px; font-weight: 700; }

@media (max-width: 1024px) {
  .vo-proof { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 768px) {
  .vo-crumbs ol { justify-content: center; margin-bottom: 20px; font-size: 13px; }
  .vo-h1 { margin: 0 auto; }
  .lp-hero-asks .vo-textlink { justify-content: center; }
  .vo-prose p { font-size: 16px; }
  .vo-list { grid-template-columns: minmax(0, 1fr); }
  .vo-founder { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .vo-founder-img { width: 120px; border-radius: 16px; }
  .vo-table td { display: block !important; font-size: 15px; color: #3E3D3A; }
  .vo-table td::before { display: block; margin-bottom: 2px; }
  .vo-video-label { left: 12px; bottom: 12px; font-size: 13px; }
}
`;
