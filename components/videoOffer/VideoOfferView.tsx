import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { LANDING_CSS } from '@/components/landing/LandingSections';
import ICPBookButton from '@/components/icp/ICPBookButton';
import { CHECK_PATH, FUNNEL_CSS } from '@/components/icp/funnelStyles';
import { BOOK_CALL_LABEL, staticBookingUrl } from '@/lib/links';
import { offerPlanSchema } from '@/lib/pricing';
import { ogImages } from '@/lib/ogImages';
import type { OfferCard, VideoOfferPage } from '@/lib/videoOfferPages';
import { COURSE_LONG, SHORTS, YOUTUBE_LONG } from '@/lib/videoOfferMedia';
import { CourseFlow, MonthBoard } from './HeroVisuals';
import { LongPlayer, ShortsRow } from './Players';
import { Icon } from './Icons';
import { VO_CSS } from './styles';

/**
 * The two video offer pages (/youtube-video-editing and
 * /coaches/course-video-editing), as full landing pages: a two-column hero
 * with a designed visual (MonthBoard or CourseFlow), the answer box, real
 * client edits that play, who it is for, the problem, the deliverables, how
 * it works, the plans, proof, the comparison, the long-form detail sections,
 * the founder, the podcast proof, fit, FAQ, related links and the close.
 *
 * Copy: lib/videoOfferPages.ts. Clips: lib/videoOfferMedia.ts. Styles:
 * ./styles.ts on top of the shared funnel layer (fn-*).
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
const LINKEDIN = 'https://www.linkedin.com/in/lakshyasoni/';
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

/** A heading with its orange second clause. */
function H({ text, accent }: { text: string; accent?: string }) {
  return <>{text}{accent ? <> <span className="vo-o">{accent}</span></> : null}</>;
}

function Check({ size = 16 }: { size?: number }) {
  return (
    <svg className="vo-tick" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={CHECK_PATH} />
    </svg>
  );
}

function Cross() {
  return (
    <svg className="vo-cross" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

const Arrow = () => <span aria-hidden="true" className="vo-arrow">&rarr;</span>;

/* ------------------------------------------------------------------------ */

function Hero({ page }: { page: VideoOfferPage }) {
  return (
    <section className="vo-hero" aria-labelledby="vo-h1">
      <div className={`fn-container vo-wide vo-hero-grid vo-hero-${page.kind}`}>
        <div className="vo-hero-copy">
          <nav aria-label="Breadcrumb" className="vo-crumbs">
            <ol>
              {page.breadcrumb.map((b, i) => (
                <li key={b.href}>
                  {i < page.breadcrumb.length - 1 ? <Link href={b.href}>{b.name}</Link> : <span aria-current="page">{b.name}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <h1 id="vo-h1" className="fn-h1 vo-h1">
            {page.hero.line1} <span className="vo-o">{page.hero.accent}</span>
          </h1>
          <p className="vo-lede">{page.hero.sub}</p>
          <div className="vo-asks">
            <ICPBookButton label={BOOK_CALL_LABEL} location={`${page.track}_hero_primary`} accent={ACCENT} className="fn-btn" />
            <a href={page.hero.secondary.href} className="vo-btn-ghost" data-track-location={`${page.track}_hero_prices`}>{page.hero.secondary.label}</a>
          </div>
          <ul className="vo-chips" aria-label="The offer in brief">
            {page.hero.chips.map((c) => <li key={c}><Check size={14} />{c}</li>)}
          </ul>
          <div className="vo-by">
            <Image src="/lakshya-soni-founder-echopulse-media.jpg" alt="" width={88} height={88} className="vo-by-img" />
            <p>
              Led by <Link href="/about/lakshya-soni">Lakshya Soni</Link>, founder of EchoPulse Media.{' '}
              <a href={LINKEDIN} target="_blank" rel="me noopener noreferrer">Lakshya on LinkedIn</a>
            </p>
          </div>
        </div>
        <div className="vo-hero-visual">
          {page.kind === 'youtube' ? <MonthBoard /> : <CourseFlow />}
        </div>
      </div>
    </section>
  );
}

function Answer({ page }: { page: VideoOfferPage }) {
  return (
    <section className="vo-sec vo-answer-sec fn-paper" aria-labelledby="vo-answer-h">
      <div className="fn-container vo-answer-grid">
        <div className="vo-answer">
          <h2 id="vo-answer-h" className="vo-answer-q">{page.answer.q}</h2>
          {page.answer.a.map((t) => <p key={t}>{rich(t, page.track)}</p>)}
        </div>
        <ul className="vo-facts" aria-label="The offer in numbers">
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

function Work({ page }: { page: VideoOfferPage }) {
  const yt = page.kind === 'youtube';
  return (
    <section className="vo-sec fn-ink vo-work" id="work" aria-labelledby="vo-work-h">
      <div className="fn-container">
        <div className="vo-head">
          <h2 id="vo-work-h" className="fn-h2"><H text={page.work.heading} accent={page.work.accent} /></h2>
          <p className="fn-lead">{page.work.intro}</p>
        </div>
        {yt ? (
          <>
            <LongPlayer clips={YOUTUBE_LONG} variant="tube" />
            <div className="vo-shorts-head">
              <h3 className="fn-h3">Shorts cut from long videos</h3>
              <p>Vertical, captioned, opened with a hook. Hover or tap to play.</p>
            </div>
            <ShortsRow clips={SHORTS} />
          </>
        ) : (
          <LongPlayer clips={COURSE_LONG} variant="lesson" />
        )}
        <p className="vo-work-note">{rich(page.work.note, page.track)}</p>
      </div>
    </section>
  );
}

function WhoFor({ page }: { page: VideoOfferPage }) {
  return (
    <section className="vo-sec fn-cream" aria-labelledby="vo-who-h">
      <div className="fn-container">
        <div className="vo-head">
          <h2 id="vo-who-h" className="fn-h2"><H text={page.whoFor.heading} accent={page.whoFor.accent} /></h2>
          <p className="fn-lead">{page.whoFor.intro}</p>
        </div>
        <ul className="vo-who">
          {page.whoFor.items.map((w) => (
            <li key={w.title}>
              <span className="vo-ico"><Icon name={w.icon} size={22} /></span>
              <h3 className="fn-h3">{w.title}</h3>
              <p>{w.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Problem({ page }: { page: VideoOfferPage }) {
  return (
    <section className="vo-sec fn-paper" aria-labelledby="vo-problem-h">
      <div className="fn-container vo-problem">
        <h2 id="vo-problem-h" className="fn-h2 vo-problem-h"><H text={page.problem.heading} accent={page.problem.accent} /></h2>
        <div>
          <ul className="vo-pains">
            {page.problem.items.map((p) => <li key={p}><Cross />{p}</li>)}
          </ul>
          <div className="vo-turn">
            <Check size={18} />
            <p>{page.problem.turn}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gets({ page }: { page: VideoOfferPage }) {
  const p = page.plans.mainPlan;
  return (
    <section className="vo-sec fn-cream" aria-labelledby="vo-get-h">
      <div className="fn-container vo-gets">
        <div className="vo-gets-side">
          <h2 id="vo-get-h" className="fn-h2"><H text={page.gets.heading} accent={page.gets.accent} /></h2>
          <p className="fn-lead">{page.gets.intro}</p>
          <div className="vo-gets-price">
            <strong>{p.priceLabel}</strong>
            <span>{p.per.replace(/^\//, 'a ')}</span>
          </div>
        </div>
        <ol className="vo-gets-list">
          {page.gets.items.map((g) => (
            <li key={g.title}>
              <span className="vo-ico"><Icon name={g.icon} size={22} /></span>
              <div>
                <h3 className="fn-h3">{g.title}</h3>
                <p>{rich(g.body, page.track)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="fn-container">
        <div className="vo-not">
          <h3 className="fn-h3">{page.gets.notHeading}</h3>
          <ul>
            {page.gets.notIncluded.map((n) => <li key={n}><Cross /><span>{rich(n, page.track)}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Steps({ page }: { page: VideoOfferPage }) {
  const timeline = page.steps.items.some((s) => s.when);
  return (
    <section className="vo-sec fn-paper" aria-labelledby="vo-steps-h">
      <div className="fn-container">
        <div className="vo-head">
          <h2 id="vo-steps-h" className="fn-h2"><H text={page.steps.heading} accent={page.steps.accent} /></h2>
          {page.steps.intro ? <p className="fn-lead">{page.steps.intro}</p> : null}
        </div>
        <ol className={timeline ? 'vo-steps vo-steps-time' : 'vo-steps'}>
          {page.steps.items.map((s, i) => (
            <li key={s.title}>
              {s.when ? <span className="vo-when">{s.when}</span> : null}
              <span className="vo-node" aria-hidden="true">
                <Icon name={s.icon} size={22} />
                <span className="vo-node-n">{i + 1}</span>
              </span>
              <h3 className="fn-h3">{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        {timeline ? (
          <p className="vo-steps-end"><Check size={16} />Course live in your platform, on the date agreed in writing.</p>
        ) : (
          <p className="vo-steps-end"><Check size={16} />Then the next recording. Every week, the same loop.</p>
        )}
      </div>
    </section>
  );
}

function PlanCard({ card, track }: { card: OfferCard; track: string }) {
  const location = `${track}_plans_${card.key.replace(/-/g, '_')}`;
  const cls = card.featured ? 'fn-btn vo-plan-btn' : 'vo-btn-ghost vo-plan-btn';
  return (
    <article className={card.featured ? 'vo-plan vo-plan-featured' : 'vo-plan'} aria-labelledby={`vo-plan-${card.key}`}>
      {card.badge && <span className="vo-pill vo-plan-pill">{card.badge}</span>}
      <h3 id={`vo-plan-${card.key}`} className="vo-plan-name">{card.name}</h3>
      <p className="vo-plan-price"><strong>{card.price}</strong> <span>{card.per}</span></p>
      <p className="vo-plan-for">{card.forLine}</p>
      {card.note && <p className="vo-plan-note">{card.note}</p>}
      <ul className="vo-plan-list">
        {card.lines.map((l) => <li key={l}><Check />{l}</li>)}
      </ul>
      <div className="vo-plan-cta">
        {card.cta.booking ? (
          <a href={staticBookingUrl(location)} className={cls} data-track-location={location}>{card.cta.label}</a>
        ) : (
          <Link href={card.cta.href} className={cls} data-track-location={location}>{card.cta.label}</Link>
        )}
      </div>
    </article>
  );
}

function Plans({ page }: { page: VideoOfferPage }) {
  return (
    <section className="vo-sec fn-cream" id="plans" aria-labelledby="vo-plans-h">
      <div className="fn-container">
        <div className="vo-head">
          <h2 id="vo-plans-h" className="fn-h2"><H text={page.plans.heading} accent={page.plans.accent} /></h2>
          <p className="fn-lead">{page.plans.intro}</p>
        </div>
        {page.plans.door ? (
          <div className="vo-door">
            <span className="vo-ico vo-ico-o"><Icon name="gift" size={24} /></span>
            <div>
              <h3 className="fn-h3">{page.plans.door.title}</h3>
              <p>{page.plans.door.body}</p>
            </div>
          </div>
        ) : null}
        <div className="vo-plans">
          {page.plans.cards.map((c) => <PlanCard key={c.key} card={c} track={page.track} />)}
        </div>
        {page.plans.mainPlan.terms ? <p className="vo-small">{page.plans.mainPlan.terms}</p> : null}
      </div>
    </section>
  );
}

function ProofStrip({ page }: { page: VideoOfferPage }) {
  const what = page.kind === 'youtube' ? 'YouTube' : 'course';
  return (
    <section className="vo-sec vo-proofstrip fn-ink" aria-labelledby="vo-results-h">
      <div className="fn-container">
        <div className="vo-head">
          <h2 id="vo-results-h" className="fn-h2">No {what} case study yet. <span className="vo-o">Here is what we can show.</span></h2>
          <p className="fn-lead">Two published results from the rest of EchoPulse&apos;s work, and every edit on one wall.</p>
        </div>
        <div className="vo-results">
          <Link href="/case-studies/magicbnb-seo-aeo" className="vo-result" data-track-location={`${page.track}_proof_magicbnb`}>
            <span className="vo-big">5.8 <em>to</em> 4,803</span>
            <p>MagicBNB&apos;s average daily Google impressions, from April 2026 to 1 to 16 November 2026 (Google Search Console), after EchoPulse rebuilt the site, wrote the article library and ran the founder videos. One client, not a typical result.</p>
            <span className="vo-more">Read the MagicBNB case study <Arrow /></span>
          </Link>
          <Link href="/case-studies/whites-and-brights-operating-system" className="vo-result" data-track-location={`${page.track}_proof_wnb`}>
            <span className="vo-big">Over $3,400 <em>saved</em></span>
            <p>For Whites and Brights, a laundry and dry-cleaning chain, after EchoPulse built one operating system for every outlet. By EchoPulse&apos;s estimate with the client.</p>
            <span className="vo-more">Read the Whites and Brights case study <Arrow /></span>
          </Link>
          <Link href="/work" className="vo-result vo-result-wall" data-track-location={`${page.track}_proof_work`}>
            <span className="vo-wall" aria-hidden="true">
              {SHORTS.slice(0, 4).map((c) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={c.id} src={c.poster} alt="" loading="lazy" decoding="async" width={400} height={711} />
              ))}
            </span>
            <p>Listing reels, founder videos, podcast clips and long-form edits, all on one page.</p>
            <span className="vo-more">See every edit <Arrow /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Compare({ page }: { page: VideoOfferPage }) {
  const c = page.compare;
  return (
    <section className="vo-sec fn-paper" id="compare" aria-labelledby="vo-compare-h">
      <div className="fn-container">
        <div className="vo-head">
          <h2 id="vo-compare-h" className="fn-h2"><H text={c.heading} accent={c.accent} /></h2>
          <p className="fn-lead">{c.intro}</p>
        </div>
        <div className="vo-cmp" style={{ ['--vo-rows' as string]: c.rows.length }}>
          <div className="vo-cmp-labels" aria-hidden="true">
            <span className="vo-cmp-top" />
            {c.rows.map((r) => <span key={r}>{r}</span>)}
            <span />
          </div>
          {c.cols.map((col) => (
            <article key={col.name} className={col.ours ? 'vo-cmp-col is-ours' : 'vo-cmp-col'}>
              <header className="vo-cmp-top">
                {col.ours ? <span className="vo-pill">Our offer</span> : null}
                <h3>{col.name}</h3>
                <p>{col.price}</p>
              </header>
              {col.values.map((v, i) => (
                <div key={c.rows[i]} className="vo-cmp-cell">
                  <span className="vo-cmp-l">{c.rows[i]}</span>
                  <span className="vo-cmp-v">{col.ours ? <Check size={14} /> : null}{v}</span>
                </div>
              ))}
              <p className="vo-cmp-best">{col.best}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sections({ page }: { page: VideoOfferPage }) {
  const t = page.track;
  return (
    <section className="vo-sec fn-cream vo-details" aria-label="Details">
      <div className="fn-container">
        {page.sections.map((s) => (
          <section key={s.id} id={s.id} className="vo-detail" aria-labelledby={`vo-${s.id}-h`}>
            <h2 id={`vo-${s.id}-h`} className="vo-detail-h">{s.heading}</h2>
            <div className="vo-detail-body">
              <div className="vo-prose">
                {s.paras.map((p) => <p key={p}>{rich(p, t)}</p>)}
              </div>
              {s.list ? <ul className="vo-list">{s.list.map((l) => <li key={l}><Check />{l}</li>)}</ul> : null}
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
                            {r.slice(1).map((cell, i) => <td key={i} data-label={s.table!.head[i + 1]} className={i === 0 && s.table!.head.length > 2 ? 'lp-price' : undefined}>{cell}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {s.table.note ? <p className="vo-small">{s.table.note}</p> : null}
                </>
              ) : null}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

function Founder({ page }: { page: VideoOfferPage }) {
  return (
    <section className="vo-sec fn-paper" aria-labelledby="vo-founder-h">
      <div className="fn-container vo-founder">
        <div className="vo-founder-photo">
          <Image src="/lakshya-soni-founder-echopulse-media.jpg" alt="Lakshya Soni, founder of EchoPulse Media" width={560} height={600} sizes="(max-width: 900px) 72vw, 380px" />
        </div>
        <div>
          <h2 id="vo-founder-h" className="fn-h2">{page.founder.heading}</h2>
          <p className="vo-founder-name">Lakshya Soni, founder of EchoPulse Media</p>
          <div className="vo-prose">{page.founder.paras.map((p) => <p key={p}>{rich(p, page.track)}</p>)}</div>
          <div className="vo-founder-links">
            <a href={LINKEDIN} target="_blank" rel="me noopener noreferrer" className="vo-li">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z" /></svg>
              Lakshya on LinkedIn
            </a>
            <Link href="/about/lakshya-soni" className="vo-more">More about Lakshya <Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The podcast proof, kept at the same weight and wording as before. */
function PodcastProof({ page }: { page: VideoOfferPage }) {
  return (
    <section className="vo-sec fn-cream" aria-labelledby="vo-proof-h">
      <div className="fn-container">
        <h2 id="vo-proof-h" className="fn-h2 vo-proof-h">{page.proof.heading}</h2>
        <div className="vo-proof">
          {page.proof.video ? (
            <a
              className="vo-video"
              href={`https://www.youtube.com/watch?v=${page.proof.video.id}`}
              target="_blank"
              rel="noopener"
              data-track-location={`${page.track}_proof_video`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${page.proof.video.id}/sddefault.jpg`} alt={page.proof.video.title} width={640} height={480} loading="lazy" />
              <span className="vo-play" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <span className="vo-video-label">{page.proof.video.label}</span>
            </a>
          ) : null}
          <div className="vo-prose">{page.proof.paras.map((p) => <p key={p}>{rich(p, page.track)}</p>)}</div>
        </div>
      </div>
    </section>
  );
}

function Fit({ page }: { page: VideoOfferPage }) {
  return (
    <section className="vo-sec fn-paper" aria-labelledby="vo-fit-h">
      <div className="fn-container">
        <div className="vo-head">
          <h2 id="vo-fit-h" className="fn-h2">Is it a fit?</h2>
        </div>
        <div className="vo-fit">
          <div className="vo-fit-yes">
            <h3 className="fn-h3">Yes, if</h3>
            <ul>{page.fit.yes.map((f) => <li key={f}><Check />{f}</li>)}</ul>
          </div>
          <div className="vo-fit-no">
            <h3 className="fn-h3">No, if</h3>
            <ul>{page.fit.no.map((f) => <li key={f}><Cross />{f}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq({ page }: { page: VideoOfferPage }) {
  return (
    <section className="vo-sec fn-cream" aria-labelledby="vo-faq-h">
      <div className="fn-container vo-faq-grid">
        <div className="vo-faq-side">
          <h2 id="vo-faq-h" className="fn-h2">Questions</h2>
          <p className="fn-lead">Anything else, ask Lakshya on the call.</p>
          <ICPBookButton label={BOOK_CALL_LABEL} location={`${page.track}_faq_book`} accent={ACCENT} className="fn-btn" />
        </div>
        <div className="fn-faq vo-faq">
          {page.faq.map((f) => (
            <details key={f.q}>
              <summary><h3 className="lp-faq-q">{f.q}</h3></summary>
              <div><p>{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Related({ page }: { page: VideoOfferPage }) {
  return (
    <section className="vo-sec vo-sec-tight fn-paper" aria-labelledby="vo-links-h">
      <div className="fn-container">
        <h2 id="vo-links-h" className="vo-detail-h">{page.links.heading}</h2>
        <ul className="vo-links">
          {page.links.items.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="vo-links-a" data-track-location={`${page.track}_links`}>
                <strong>{l.label} <Arrow /></strong>
                <span>{l.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Close({ page }: { page: VideoOfferPage }) {
  return (
    <section className="vo-sec fn-ink vo-close" aria-labelledby="vo-close-h">
      <div className="fn-container fn-final">
        <h2 id="vo-close-h" className="fn-h2 vo-close-h"><H text={page.close.heading} accent={page.close.accent} /></h2>
        <p className="fn-lead">{page.close.body}</p>
        <div className="fn-actions">
          <ICPBookButton label={BOOK_CALL_LABEL} location={`${page.track}_close_book`} accent={ACCENT} className="fn-btn" />
          <Link href={page.close.secondary.href} className="vo-btn-ghost vo-btn-light" data-track-location={`${page.track}_close_secondary`}>{page.close.secondary.label}</Link>
        </div>
        <div className="vo-close-by">
          <Image src="/lakshya-soni-founder-echopulse-media.jpg" alt="" width={88} height={88} className="vo-by-img" />
          <p>You talk to Lakshya Soni, founder of EchoPulse Media.</p>
        </div>
      </div>
    </section>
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
  const yt = page.kind === 'youtube';
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(page, dateModified)).replace(/</g, '\\u003c') }} />
      <Nav />
      <main id="main" className="fn lp vo" style={{ ['--fn-accent' as string]: ACCENT }}>
        <style>{FUNNEL_CSS}</style>
        <style>{LANDING_CSS}</style>
        <style>{VO_CSS}</style>
        <Hero page={page} />
        <Answer page={page} />
        {yt ? (
          <>
            <Work page={page} />
            <WhoFor page={page} />
            <Problem page={page} />
          </>
        ) : (
          <>
            <WhoFor page={page} />
            <Problem page={page} />
            <Work page={page} />
          </>
        )}
        <Gets page={page} />
        <Steps page={page} />
        <Plans page={page} />
        <ProofStrip page={page} />
        <Compare page={page} />
        <Sections page={page} />
        <Founder page={page} />
        <PodcastProof page={page} />
        <Fit page={page} />
        <Faq page={page} />
        <Related page={page} />
        <Close page={page} />
      </main>
      <Footer />
    </>
  );
}
