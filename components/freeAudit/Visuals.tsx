import Image from '@/components/SiteImage';
import Link from '@/components/IntentLink';
import { AuditIcon, type AuditIconName } from './AuditIcons';

/**
 * Illustrations for /free-audit, drawn in HTML and CSS in the house style
 * (cream, ink, one orange; no gradients, glows or stock art).
 *
 * Nothing here is a real screenshot, a real report or a real business. Each
 * mock says "Example" on it and uses placeholder names, so it cannot be read
 * as a claim about any company, any client or any AI tool's actual answer.
 *
 * Founder facts come only from /about/lakshya-soni.
 */

export const LINKEDIN = 'https://www.linkedin.com/in/lakshyasoni/';
const PHOTO = '/lakshya-soni-founder-echopulse-media.jpg';

function LinkedInMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z" />
    </svg>
  );
}

/**
 * Lakshya's face from the full-length photo. The source is a wide shot, so
 * the crop zooms in on the face with a transform rather than shipping a
 * second, cropped file.
 */
export function FaceCrop({ size, className = '', alt = '' }: { size: number; className?: string; alt?: string }) {
  return (
    <span className={`fv-face ${className}`} style={{ width: size, height: size }}>
      <Image src={PHOTO} alt={alt} width={1487} height={1594} sizes={`${Math.round(size * 2.4)}px`} />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Hero: the four parts and the founder card                           */
/* ------------------------------------------------------------------ */

export const HERO_PARTS: Array<{ icon: AuditIconName; t: string; d: string }> = [
  { icon: 'ai', t: 'AI search', d: 'Who ChatGPT and Google name for you' },
  { icon: 'site', t: 'Website', d: 'Titles, speed and the first screen' },
  { icon: 'social', t: 'Social', d: 'Bio, link in bio and recent posts' },
  { icon: 'auto', t: 'Automation', d: 'Repeat tasks that could run alone' },
];

export function HeroParts() {
  return (
    <ul className="fv-parts" aria-label="The four parts of the audit">
      {HERO_PARTS.map((p, i) => (
        <li key={p.t} className={i === 0 ? 'is-first' : undefined}>
          <span className="fv-parts-ico"><AuditIcon name={p.icon} size={22} /></span>
          <span className="fv-parts-txt">
            <strong>{p.t}</strong>
            <span>{p.d}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** What EchoPulse did for MagicBNB, in one line (the figure from /about/lakshya-soni and the case study). */
export const MAGICBNB_CREDENTIAL = 'Rebuilt MagicBNB\u2019s site and blog, where daily Google impressions grew from 5.8 to 4,803.';

/** The founder card under the hero headline. Experience as Lakshya stated it; the credential line can be set per page. */
export function HeroFounder({ credential = MAGICBNB_CREDENTIAL }: { credential?: string }) {
  return (
    <div className="fv-hf">
      <FaceCrop size={56} className="fv-hf-face" alt="Lakshya Soni" />
      <div className="fv-hf-copy">
        <p className="fv-hf-name">
          <Link href="/about/lakshya-soni">Lakshya Soni</Link>, founder of EchoPulse Media
          <span className="fv-hf-yrs">6 years in marketing, 5 in SEO</span>
        </p>
        <p className="fv-hf-cred">
          <span className="fv-hf-tick" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </span>
          <span>{credential}</span>
        </p>
      </div>
      <a href={LINKEDIN} target="_blank" rel="me noopener noreferrer" className="fv-hf-li" aria-label="Lakshya on LinkedIn" title="Lakshya on LinkedIn">
        <LinkedInMark size={18} />
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* What an AI answer looks like                                        */
/* ------------------------------------------------------------------ */

const AI_TABS = ['ChatGPT', 'Perplexity', 'Gemini', 'AI Overviews'];

/** What a buyer sees when they ask an AI tool for what you do. Example only. */
export function AiAnswerMock() {
  return (
    <figure className="fv-ai" aria-label="Example of an AI answer that names three other businesses and not yours">
      <div className="fv-ai-win">
        <div className="fv-ai-top">
          <div className="fv-ai-tabs" aria-hidden="true">
            {AI_TABS.map((t, i) => (
              <span key={t} className={i === 0 ? 'is-on' : undefined}>{t}</span>
            ))}
          </div>
          <span className="fv-tag">Example</span>
        </div>
        <div className="fv-ai-body">
          <p className="fv-ai-q">
            <span className="fv-ai-who">Buyer asks</span>
            Who is the best kitchen remodeler in Austin?
          </p>
          <div className="fv-ai-a">
            <span className="fv-ai-who fv-ai-bot"><AuditIcon name="ai" size={14} /> AI answer</span>
            <p>Here are three well reviewed options:</p>
            <ol>
              <li><span className="fv-ai-name">Competitor A</span><span className="fv-ai-src">from Google reviews</span></li>
              <li><span className="fv-ai-name">Competitor B</span><span className="fv-ai-src">from a local directory</span></li>
              <li><span className="fv-ai-name">Competitor C</span><span className="fv-ai-src">from their own FAQ page</span></li>
            </ol>
          </div>
          <div className="fv-ai-miss">
            <span className="fv-ai-x" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </span>
            <span><strong>Your business:</strong> not named</span>
          </div>
        </div>
        <div className="fv-ai-foot" aria-hidden="true">
          <AuditIcon name="calendar" size={14} />
          Saved as a dated screenshot for your report
        </div>
      </div>
      <figcaption className="fv-cap">The kind of answer the audit captures, with the sources the AI tool leaned on. Names here are placeholders.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* The written report, as a mock document page                          */
/* ------------------------------------------------------------------ */

const SHOTS = [
  { tool: 'ChatGPT', named: 'Competitor A' },
  { tool: 'Perplexity', named: 'Competitor B' },
  { tool: 'Gemini', named: 'Competitor A' },
];

/** The findings, already ranked. Three, so the page reads at a glance. */
const FINDINGS: Array<{ t: string; area: string; w: 'High' | 'Medium' }> = [
  { t: 'Add a page for each service and area', area: 'Website', w: 'High' },
  { t: 'Rewrite the first screen', area: 'Website', w: 'High' },
  { t: 'Name what you sell in your bio', area: 'Social', w: 'Medium' },
];

/** The written report, drawn as a page. An example layout, never a real client's report. */
export function ReportPreview() {
  return (
    <figure className="fv-doc" aria-label="Example layout of the written audit report: dated screenshots of what AI tools say, then every fix ranked by how much it matters">
      <div className="fv-doc-stack">
        <div className="fv-doc-back" aria-hidden="true" />
        <div className="fv-page">
          <div className="fv-page-top">
            <span className="fv-page-brand">
              <span className="fv-page-mark" aria-hidden="true"><i /><i /><i /></span>
              <span>Echo<b>Pulse</b></span>
            </span>
            <span className="fv-tag fv-tag-o">Example layout</span>
          </div>
          <div className="fv-page-head">
            <p className="fv-page-kind">Digital presence audit</p>
            <p className="fv-page-title">Your business</p>
            <p className="fv-page-meta">Prepared by Lakshya Soni, after your 15-minute call</p>
          </div>

          <div className="fv-page-sec">
            <p className="fv-sec-h"><span className="fv-sec-n">1</span>What AI tools say about you<span className="fv-sec-note">Dated screenshots</span></p>
            <ul className="fv-shots">
              {SHOTS.map((s) => (
                <li key={s.tool} className="fv-shot">
                  <b className="fv-shot-tool">{s.tool}</b>
                  <span className="fv-shot-named">Names {s.named}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="fv-page-sec fv-rank">
            <p className="fv-sec-h"><span className="fv-sec-n is-o">2</span>Fixes, ranked first to last</p>
            <ol>
              {FINDINGS.map((f, i) => (
                <li key={f.t}>
                  <span className="fv-rank-n">{i + 1}</span>
                  <span className="fv-rank-t">
                    {f.t}
                    <span>{f.area}</span>
                  </span>
                  <em className={`fv-w fv-w-${f.w.toLowerCase()}`}>{f.w}</em>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <figcaption className="fv-cap">Example layout, not a real client&apos;s report. Findings and names here are placeholders.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* The 15-minute live call                                              */
/* ------------------------------------------------------------------ */

const AGENDA = ['The AI answers', 'Website and social', 'What to fix first'];

/** The live walkthrough, drawn as a video call. Example only. */
export function CallMock() {
  return (
    <figure className="fv-call" aria-label="Example of the 15-minute live call: Lakshya shares the AI answers on screen, then the website and social, then what to fix first">
      <div className="fv-call-win">
        <div className="fv-call-top">
          <span className="fv-call-live"><i aria-hidden="true" />Live with Lakshya</span>
          <span className="fv-call-time">15 min</span>
        </div>
        <div className="fv-call-stage">
          <div className="fv-call-screen" aria-hidden="true">
            <span className="fv-call-screen-h">Who AI tools name for your search<span>Shared screen</span></span>
            <span className="fv-call-row"><b>1</b>Competitor A<em>ChatGPT, Gemini</em></span>
            <span className="fv-call-row"><b>2</b>Competitor B<em>Perplexity</em></span>
            <span className="fv-call-row"><b>3</b>Competitor C<em>AI Overviews</em></span>
            <span className="fv-call-row is-you"><b>?</b>Your business<em>not named yet</em></span>
          </div>
          <div className="fv-call-note" aria-hidden="true">
            <span>First fix</span>
            <b>Add a page for each service and area</b>
          </div>
          <div className="fv-call-pip">
            <FaceCrop size={56} className="fv-call-face" />
            <span className="fv-call-pip-t">
              <b>Lakshya</b>
              <span>Walking you through it</span>
            </span>
            <span className="fv-call-mic" aria-hidden="true"><i /><i /><i /></span>
          </div>
        </div>
        <ol className="fv-call-agenda">
          {AGENDA.map((a, i) => (
            <li key={a} className={i === 0 ? 'is-on' : undefined}><span>{i + 1}</span>{a}</li>
          ))}
        </ol>
      </div>
      <figcaption className="fv-cap">Example of what you see on screen during the call.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Who runs the audit                                                  */
/* ------------------------------------------------------------------ */

/** The person who does the audit. Facts only from /about/lakshya-soni. */
export function FounderBlock() {
  return (
    <div className="fv-founder">
      <div className="fv-founder-photo">
        <Image
          src={PHOTO}
          alt="Lakshya Soni, founder of EchoPulse Media"
          width={560}
          height={600}
          sizes="(max-width: 900px) 72vw, 420px"
        />
      </div>
      <div className="fv-founder-copy">
        <h2 id="fa-founder" className="fn-h2">Who runs the audit</h2>
        <p className="fv-founder-name">Lakshya Soni, founder of EchoPulse Media</p>
        <p className="fn-lead">
          Lakshya runs every free audit, start to finish, with 6 years in marketing and 5 in SEO behind it. Lakshya is also an engineer who builds websites, writes articles and edits video, so every fix in your report is one a builder would actually ship.
        </p>
        <dl className="fv-facts">
          <div>
            <dt>6 years</dt>
            <dd>In marketing, starting at a Canadian real estate media company, editing for its 200+ agent clients</dd>
          </div>
          <div>
            <dt>5 years</dt>
            <dd>In SEO, now including the MagicBNB blog Lakshya writes</dd>
          </div>
          <div>
            <dt>5.8 to 4,803</dt>
            <dd>MagicBNB&apos;s daily Google impressions, April to November 2026</dd>
          </div>
        </dl>
        <p className="fv-founder-p">
          Before founding EchoPulse in 2025, Lakshya edited listing tours, agent brand videos and ads for more than 200 Canadian real estate agents at a Canadian real estate media company. Those agents were that company&apos;s clients. Today Lakshya writes the blog for MagicBNB, a short-term rental analytics product, as part of the marketing EchoPulse runs for it.
        </p>
        <div className="fv-founder-links">
          <a href={LINKEDIN} target="_blank" rel="me noopener noreferrer" className="fv-li">
            <LinkedInMark />
            Lakshya on LinkedIn
          </a>
          <Link href="/about/lakshya-soni" className="fv-more">More about Lakshya <span aria-hidden="true">&rarr;</span></Link>
        </div>
      </div>
    </div>
  );
}

export const VISUALS_CSS = `
  .fv-cap { margin: 14px 4px 0; font-size: 13px; line-height: 1.5; color: #6E6B63; }
  .fn-ink .fv-cap { color: rgba(242,238,231,0.6); }
  .fv-tag { flex-shrink: 0; font-size: 12px; font-weight: 700; line-height: 1; color: #5A574F; padding: 6px 10px; border-radius: 99px; background: #F2EEE7; border: 1px solid rgba(12,12,11,0.08); }
  .fv-tag-o { background: rgba(232,84,26,0.1); border-color: rgba(232,84,26,0.28); color: #C9440F; }

  /* Face crop from the full-length photo */
  .fv-face { position: relative; display: block; flex-shrink: 0; overflow: hidden; border-radius: 18px; background: #C7B9A6; }
  .fv-face img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 46% 30%; transform: scale(2.2); transform-origin: 46% 30%; }

  /* Hero: four parts and the founder card share one card style: 16px radius,
     16px padding, the same frosted fill and border, 40px icons. */
  .fv-parts { list-style: none; margin: 40px 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 1fr; gap: 12px; }
  .fv-parts li { display: flex; align-items: flex-start; gap: 14px; min-width: 0; padding: 18px 16px; border-radius: 16px; background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.1); }
  .fv-parts-ico { flex-shrink: 0; width: 40px; height: 40px; border-radius: 12px; background: #0C0C0B; color: #F2EEE7; display: inline-flex; align-items: center; justify-content: center; }
  .fv-parts li.is-first .fv-parts-ico { background: #E8541A; color: #fff; }
  .fv-parts-txt { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding-top: 1px; }
  .fv-parts-txt strong { font-size: 16px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.25; color: #0C0C0B; white-space: nowrap; }
  .fv-parts-txt span { font-size: 14px; line-height: 1.4; color: #5A574F; text-wrap: balance; }

  .fv-hf { display: grid; grid-template-columns: 56px minmax(0, 1fr) 44px; align-items: center; gap: 14px; padding: 18px 16px; border-radius: 16px; background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.1); }
  .fv-hf-face { width: 56px !important; height: 56px !important; border-radius: 12px; }
  .fv-hf-copy { min-width: 0; }
  .fv-hf-name { margin: 0; font-size: 15px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.3; color: #0C0C0B; }
  .fv-hf-yrs { display: block; margin-top: 2px; font-size: 13.5px; font-weight: 700; letter-spacing: 0; color: #C9440F; }
  .fv-hf-name a { color: inherit; text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 2px; text-underline-offset: 3px; }
  .fv-hf-cred { display: flex; align-items: flex-start; gap: 8px; margin: 4px 0 0; font-size: 14px; line-height: 1.4; color: #3E3D3A; text-wrap: pretty; }
  .fv-hf-tick { flex-shrink: 0; width: 16px; height: 16px; margin-top: 2px; border-radius: 50%; background: #E8541A; color: #fff; display: inline-flex; align-items: center; justify-content: center; }
  .fv-hf-li { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 12px; background: #0C0C0B; color: #F2EEE7; text-decoration: none; transition: background .15s; }
  .fv-hf-li:hover { background: #2A2926; }
  .fv-hf-name a:focus-visible, .fv-hf-li:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }

  /* AI answer mock */
  .fv-ai { margin: 0; min-width: 0; }
  .fv-ai-win { background: #fff; border: 1px solid rgba(12,12,11,0.12); border-radius: 20px; overflow: hidden; box-shadow: 0 24px 60px rgba(12,12,11,0.08); }
  .fv-ai-top { display: flex; align-items: center; gap: 12px; padding: 10px 12px 10px 10px; border-bottom: 1px solid rgba(12,12,11,0.08); background: #F8F5EF; }
  .fv-ai-tabs { display: flex; gap: 4px; min-width: 0; overflow: hidden; }
  .fv-ai-tabs span { flex-shrink: 0; font-size: 12.5px; font-weight: 700; color: #6E6B63; padding: 7px 10px; border-radius: 10px; }
  .fv-ai-tabs span.is-on { background: #fff; color: #0C0C0B; box-shadow: 0 1px 0 rgba(12,12,11,0.08), 0 0 0 1px rgba(12,12,11,0.08); }
  .fv-ai-top .fv-tag { margin-left: auto; }
  .fv-ai-body { padding: 22px; display: flex; flex-direction: column; gap: 14px; }
  .fv-ai-who { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: #6E6B63; margin-bottom: 6px; }
  .fv-ai-bot { color: #0C0C0B; }
  .fv-ai-q { margin: 0; align-self: flex-end; max-width: 86%; display: flex; flex-direction: column; padding: 12px 14px; border-radius: 16px 16px 4px 16px; background: #0C0C0B; font-size: 15px; font-weight: 600; line-height: 1.45; color: #F2EEE7; }
  .fv-ai-q .fv-ai-who { color: rgba(242,238,231,0.6); }
  .fv-ai-a { display: flex; flex-direction: column; }
  .fv-ai-a p { margin: 0 0 8px; font-size: 15px; color: #3E3D3A; }
  .fv-ai-a ol { margin: 0; padding: 0; list-style: none; counter-reset: fvai; display: grid; gap: 6px; }
  .fv-ai-a li { counter-increment: fvai; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; padding: 10px 12px; border-radius: 10px; background: #F8F5EF; }
  .fv-ai-a li::before { content: counter(fvai); font-size: 13px; font-weight: 800; color: #6E6B63; }
  .fv-ai-name { font-size: 15px; font-weight: 800; color: #0C0C0B; }
  .fv-ai-src { margin-left: auto; font-size: 12.5px; color: #6E6B63; }
  .fv-ai-miss { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 10px; border: 1.5px dashed #E8541A; background: rgba(232,84,26,0.05); font-size: 15px; color: #0C0C0B; }
  .fv-ai-x { flex-shrink: 0; width: 22px; height: 22px; border-radius: 50%; background: #E8541A; color: #fff; display: inline-flex; align-items: center; justify-content: center; }
  .fv-ai-foot { display: flex; align-items: center; gap: 8px; padding: 12px 22px; border-top: 1px solid rgba(12,12,11,0.08); font-size: 12.5px; font-weight: 600; color: #6E6B63; }
  .fv-ai-foot svg { color: #C9440F; }
  @media (prefers-reduced-motion: no-preference) {
    [data-armed] .fv-ai-a li, [data-armed] .fv-ai-miss { transition: opacity .28s cubic-bezier(.2,.8,.2,1), transform .28s cubic-bezier(.2,.8,.2,1); }
    [data-armed]:not([data-lit]) .fv-ai-a li, [data-armed]:not([data-lit]) .fv-ai-miss { opacity: 0; transform: translateY(8px); }
    [data-armed] .fv-ai-a li:nth-child(2) { transition-delay: 120ms; }
    [data-armed] .fv-ai-a li:nth-child(3) { transition-delay: 240ms; }
    [data-armed] .fv-ai-miss { transition-delay: 440ms; }
  }

  /* Report page mock: two sections, large type, room inside the page */
  .fv-doc { margin: 0; min-width: 0; display: flex; flex-direction: column; }
  .fv-doc-stack { position: relative; flex: 1 0 auto; display: flex; flex-direction: column; padding: 0 14px 14px 0; }
  .fv-doc-back { position: absolute; inset: 14px 0 0 14px; border-radius: 20px; background: #E9E3D8; border: 1px solid rgba(12,12,11,0.08); }
  .fv-page { position: relative; flex: 1 0 auto; display: flex; flex-direction: column; gap: 26px; padding: 32px; border-radius: 20px; background: #fff; border: 1px solid rgba(12,12,11,0.1); box-shadow: 0 30px 70px rgba(12,12,11,0.12); color: #0C0C0B; }
  .fv-page-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 20px; border-bottom: 1px solid rgba(12,12,11,0.08); }
  .fv-page-brand { display: inline-flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 800; letter-spacing: -0.01em; }
  .fv-page-brand b { color: #E8541A; font-weight: 800; }
  .fv-page-mark { display: inline-flex; align-items: flex-end; gap: 2px; width: 24px; height: 24px; padding: 5px; border-radius: 7px; background: #0C0C0B; }
  .fv-page-mark i { display: block; width: 3px; border-radius: 1px; background: #E8541A; }
  .fv-page-mark i:nth-child(1) { height: 7px; } .fv-page-mark i:nth-child(2) { height: 14px; } .fv-page-mark i:nth-child(3) { height: 10px; }
  .fv-page-kind { margin: 0; font-size: 14px; font-weight: 700; color: #6E6B63; }
  .fv-page-title { margin: 6px 0 0; font-size: 32px; font-weight: 900; letter-spacing: -0.035em; line-height: 1.05; }
  .fv-page-meta { margin: 10px 0 0; font-size: 14px; line-height: 1.45; color: #6E6B63; }
  .fv-page-sec { min-width: 0; }
  .fv-sec-h { display: flex; align-items: center; gap: 10px; margin: 0 0 14px; font-size: 16px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.3; }
  .fv-sec-n { flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: #0C0C0B; color: #F2EEE7; font-size: 12.5px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; }
  .fv-sec-n.is-o { background: #E8541A; color: #fff; }
  .fv-sec-note { margin-left: auto; font-size: 12.5px; font-weight: 700; color: #C9440F; letter-spacing: 0; }
  .fv-shots { list-style: none; margin: 0; padding: 0; border-top: 1px solid rgba(12,12,11,0.08); }
  .fv-shot { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 0; border-bottom: 1px solid rgba(12,12,11,0.08); min-width: 0; }
  .fv-shot-tool { min-width: 0; font-size: 15px; font-weight: 800; }
  .fv-shot-named { flex-shrink: 0; font-size: 13px; font-weight: 700; line-height: 1.2; color: #0C0C0B; padding: 7px 11px; border-radius: 99px; background: #F2EEE7; }
  .fv-w { flex-shrink: 0; font-style: normal; font-size: 12px; font-weight: 800; line-height: 1; padding: 6px 10px; border-radius: 99px; }
  .fv-w-high { background: #E8541A; color: #fff; }
  .fv-w-medium { background: rgba(12,12,11,0.07); color: #0C0C0B; }
  .fv-rank { margin-top: auto; padding: 22px; border-radius: 16px; background: #F8F5EF; border: 1px solid rgba(12,12,11,0.08); color: #0C0C0B; }
  .fv-rank .fv-sec-n { background: #E8541A; }
  .fv-rank ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; }
  .fv-rank li { display: flex; align-items: center; gap: 14px; padding: 12px 0; border-top: 1px solid rgba(12,12,11,0.08); }
  .fv-rank li:last-child { padding-bottom: 0; }
  .fv-rank-t { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; font-size: 15px; font-weight: 700; line-height: 1.35; }
  .fv-rank-t span { font-size: 12.5px; font-weight: 600; color: #6E6B63; }
  .fv-rank-n { flex-shrink: 0; width: 28px; height: 28px; border-radius: 8px; border: 1px solid rgba(12,12,11,0.18); background: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; color: #0C0C0B; }
  .fv-rank li:first-child .fv-rank-n { background: #E8541A; border-color: #E8541A; color: #fff; }

  /* Call mock */
  .fv-call { margin: 0; min-width: 0; display: flex; flex-direction: column; }
  .fv-call-win { display: flex; flex-direction: column; border-radius: 20px; background: #fff; color: #0C0C0B; padding: 14px; border: 1px solid rgba(12,12,11,0.12); box-shadow: 0 24px 60px rgba(12,12,11,0.08); }
  .fv-call-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 4px 6px 14px; }
  .fv-call-live { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; }
  .fv-call-live i { width: 8px; height: 8px; border-radius: 50%; background: #E8541A; box-shadow: 0 0 0 4px rgba(232,84,26,0.18); }
  .fv-call-time { font-size: 12.5px; font-weight: 800; padding: 6px 11px; border-radius: 99px; background: #F2EEE7; font-variant-numeric: tabular-nums; }
  .fv-call-stage { position: relative; flex: 0 0 auto; display: flex; flex-direction: column; gap: 20px; border-radius: 14px; background: #F2EEE7; padding: 24px; color: #0C0C0B; }
  .fv-call-screen { display: flex; flex-direction: column; gap: 10px; }
  .fv-call-note { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px; border-radius: 12px; background: #fff; border-left: 3px solid #E8541A; }
  .fv-call-note span { font-size: 12.5px; font-weight: 700; color: #C9440F; }
  .fv-call-note b { font-size: 15px; font-weight: 800; letter-spacing: -0.01em; }
  .fv-call-screen-h { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 15px; font-weight: 800; letter-spacing: -0.01em; margin-bottom: 6px; }
  .fv-call-screen-h span { flex-shrink: 0; font-size: 12px; font-weight: 700; letter-spacing: 0; color: #6E6B63; padding: 5px 10px; border-radius: 99px; background: #fff; border: 1px solid rgba(12,12,11,0.08); }
  .fv-call-row { display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 12px; background: #fff; font-size: 14.5px; font-weight: 700; border: 1px solid rgba(12,12,11,0.06); }
  .fv-call-row b { flex-shrink: 0; width: 24px; height: 24px; border-radius: 7px; background: #0C0C0B; color: #F2EEE7; font-size: 12.5px; display: inline-flex; align-items: center; justify-content: center; }
  .fv-call-row em { margin-left: auto; font-style: normal; font-weight: 600; font-size: 12.5px; color: #6E6B63; white-space: nowrap; }
  .fv-call-row.is-you { border: 1.5px dashed #E8541A; background: rgba(232,84,26,0.06); }
  .fv-call-row.is-you b { background: #E8541A; color: #fff; }
  .fv-call-row.is-you em { color: #C9440F; }
  .fv-call-pip { margin-top: 0; display: flex; align-items: center; gap: 12px; padding: 8px 16px 8px 8px; border-radius: 16px; background: #0C0C0B; color: #F2EEE7; box-shadow: 0 8px 20px rgba(12,12,11,0.2); }
  .fv-call-face { border-radius: 10px; }
  .fv-call-pip-t { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .fv-call-pip-t b { font-size: 14.5px; font-weight: 800; }
  .fv-call-pip-t span { font-size: 12.5px; font-weight: 600; color: rgba(242,238,231,0.62); }
  .fv-call-mic { display: inline-flex; align-items: center; gap: 3px; height: 18px; }
  .fv-call-mic i { display: block; width: 3px; border-radius: 2px; background: #E8541A; }
  .fv-call-mic i:nth-child(1) { height: 8px; } .fv-call-mic i:nth-child(2) { height: 16px; } .fv-call-mic i:nth-child(3) { height: 11px; }
  .fv-call-agenda { list-style: none; margin: 14px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  .fv-call-agenda li { display: flex; align-items: center; gap: 8px; padding: 12px; border-radius: 12px; background: #F8F5EF; font-size: 13px; font-weight: 700; line-height: 1.25; color: #3E3D3A; min-width: 0; }
  .fv-call-agenda li span { flex-shrink: 0; width: 22px; height: 22px; border-radius: 50%; border: 1px solid rgba(12,12,11,0.2); display: inline-flex; align-items: center; justify-content: center; font-size: 12px; }
  .fv-call-agenda li.is-on { background: rgba(232,84,26,0.1); color: #0C0C0B; }
  .fv-call-agenda li.is-on span { background: #E8541A; border-color: #E8541A; color: #fff; }

  /* Founder section */
  .fv-founder { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 72px; align-items: center; }
  .fv-founder-photo { border-radius: 24px; overflow: hidden; background: #E9E3D8; aspect-ratio: 4 / 5; }
  .fv-founder-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 38%; display: block; }
  .fv-founder-name { margin: 12px 0 0; font-size: 17px; font-weight: 800; color: #0C0C0B; }
  .fv-founder-copy .fn-lead { margin-top: 16px; }
  .fv-founder-p { margin: 0; font-size: 16px; line-height: 1.65; color: #5A574F; max-width: 62ch; }
  .fv-facts { margin: 28px 0 24px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 1px solid rgba(12,12,11,0.12); border-bottom: 1px solid rgba(12,12,11,0.12); }
  .fv-facts > div { padding: 20px 20px 20px 0; min-width: 0; }
  .fv-facts > div + div { padding-left: 20px; border-left: 1px solid rgba(12,12,11,0.12); }
  .fv-facts dt { font-size: clamp(22px, 2vw, 28px); white-space: nowrap; font-weight: 900; letter-spacing: -0.035em; line-height: 1.05; color: #0C0C0B; }
  .fv-facts > div:first-child dt { color: #C9440F; }
  .fv-facts dd { margin: 6px 0 0; font-size: 14px; line-height: 1.45; color: #5A574F; }
  .fv-founder-links { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: 28px; }
  .fv-li { display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 20px; border-radius: 999px; background: #0C0C0B; color: #F2EEE7; font-size: 15px; font-weight: 700; text-decoration: none; transition: background .15s; }
  .fv-li:hover { background: #2A2926; }
  .fv-more { display: inline-flex; align-items: center; gap: 6px; min-height: 48px; font-size: 15px; font-weight: 700; color: #0C0C0B; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 4px; }
  .fv-li:focus-visible, .fv-more:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }

  @media (max-width: 900px) {
    .fv-founder { grid-template-columns: minmax(0, 1fr); gap: 32px; }
    .fv-founder-photo { max-width: 360px; }
  }
  @media (max-width: 640px) {
    /* Phones: a compact 2 x 2 of 44px rows; the descriptions are repeated
       word for word in "What the free audit checks". */
    .fv-parts { margin-top: 0; gap: 8px; grid-auto-rows: auto; }
    .fv-parts li { align-items: center; gap: 10px; min-height: 44px; padding: 10px 12px; border-radius: 14px; }
    .fv-parts-ico { width: 28px; height: 28px; border-radius: 8px; }
    .fv-parts-ico svg { width: 16px; height: 16px; }
    .fv-parts-txt strong { font-size: 15px; }
    .fv-parts-txt span { display: none; }
    .fv-call-agenda, .fv-page-meta, .fv-shot:nth-child(3) { display: none; }
    /* Founder card: face, name and LinkedIn on one row, the credential full width below. */
    .fv-hf { grid-template-columns: 56px minmax(0, 1fr) 44px; gap: 0 12px; padding: 16px; }
    .fv-hf-copy { display: contents; }
    .fv-hf-face { grid-column: 1; grid-row: 1; }
    .fv-hf-name { grid-column: 2; grid-row: 1; }
    .fv-hf-yrs { font-size: 12.5px; white-space: nowrap; }
    .fv-hf-li { grid-column: 3; grid-row: 1; }
    .fv-hf-cred { grid-column: 1 / -1; grid-row: 2; margin-top: 14px; padding-top: 14px; border-top: 1px solid rgba(12,12,11,0.08); font-size: 14.5px; }
    .fv-ai-body { padding: 16px; }
    .fv-ai-q { max-width: 100%; }
    .fv-ai-tabs span:nth-child(n+3) { display: none; }
    .fv-ai-src { margin-left: 0; width: 100%; }
    .fv-ai-foot { padding: 12px 16px; }
    .fv-doc-stack { padding: 0 8px 8px 0; }
    .fv-doc-back { inset: 8px 0 0 8px; border-radius: 18px; }
    .fv-page { padding: 24px 20px; gap: 24px; border-radius: 18px; }
    .fv-page-top { padding-bottom: 16px; }
    .fv-page-title { font-size: 28px; }
    .fv-shot-named { font-size: 12.5px; padding: 6px 10px; }
    .fv-rank { margin: 0 -6px; padding: 20px 18px; }
    .fv-sec-h { flex-wrap: wrap; row-gap: 4px; }
    .fv-sec-note { flex-basis: 100%; margin-left: 34px; }
    .fv-rank li { align-items: flex-start; gap: 12px; }
    .fv-rank-t { font-size: 14.5px; padding-top: 3px; }
    .fv-rank li .fv-w { margin-top: 4px; }
    .fv-call-win { padding: 12px; }
    .fv-call-stage { padding: 18px 16px 16px; gap: 20px; }
    .fv-call-screen-h { flex-direction: column; align-items: flex-start; gap: 8px; }
    .fv-call-row { padding: 11px 12px; font-size: 14px; }
    .fv-call-row em { font-size: 12px; }
    .fv-call-agenda { gap: 6px; }
    .fv-call-agenda li { flex-direction: column; align-items: flex-start; gap: 8px; padding: 10px; font-size: 12.5px; }
    .fv-facts { grid-template-columns: minmax(0, 1fr); }
    .fv-facts > div { padding: 16px 0; }
    .fv-facts > div + div { padding-left: 0; border-left: 0; border-top: 1px solid rgba(12,12,11,0.12); }
  }
`;
