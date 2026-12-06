import Image from 'next/image';
import Link from 'next/link';
import { AuditIcon } from './AuditIcons';

/**
 * Illustrations for /free-audit, drawn in HTML and CSS in the house style
 * (cream, ink, one orange; no gradients, glows or stock art).
 *
 * Nothing here is a real screenshot or a real business. The AI answer panel
 * says "Example" on it and uses placeholder names, so it cannot be read as a
 * claim about any company or any AI tool's actual answer.
 */

export const LINKEDIN = 'https://www.linkedin.com/in/lakshyasoni/';

/** What a buyer sees when they ask an AI tool for what you do. Example only. */
export function AiAnswerMock() {
  return (
    <figure className="fv-ai" aria-label="Example of an AI answer that names three other businesses and not yours">
      <div className="fv-ai-top">
        <span className="fv-ai-dot" aria-hidden="true" />
        <span className="fv-ai-dot" aria-hidden="true" />
        <span className="fv-ai-dot" aria-hidden="true" />
        <span className="fv-ai-label">Example</span>
      </div>
      <div className="fv-ai-body">
        <p className="fv-ai-q">
          <span className="fv-ai-who">Buyer</span>
          Who is the best kitchen remodeler in Austin?
        </p>
        <div className="fv-ai-a">
          <span className="fv-ai-who fv-ai-bot"><AuditIcon name="ai" size={14} /> AI answer</span>
          <p>Here are three well reviewed options:</p>
          <ol>
            <li><span className="fv-ai-name">Competitor A</span><span className="fv-ai-src">cited from Google reviews</span></li>
            <li><span className="fv-ai-name">Competitor B</span><span className="fv-ai-src">cited from a local directory</span></li>
            <li><span className="fv-ai-name">Competitor C</span><span className="fv-ai-src">cited from their own FAQ page</span></li>
          </ol>
        </div>
        <div className="fv-ai-miss">
          <span className="fv-ai-x" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </span>
          <span><strong>Your business:</strong> not named</span>
        </div>
      </div>
      <figcaption className="fv-cap">The kind of answer the audit captures, with the sources the AI tool leaned on. Names here are placeholders.</figcaption>
    </figure>
  );
}

const REPORT = [
  { t: 'What AI tools say about you', d: 'Dated screenshots from ChatGPT, Perplexity, Gemini and Google AI Overviews, and who they name instead.' },
  { t: 'Website findings', d: 'First screen, phone speed, Google titles and descriptions, structured data, the path to book.' },
  { t: 'Social findings', d: 'Headline, bio, recent posts and whether your name and offer match everywhere.' },
  { t: 'Automation ideas', d: 'One to three jobs that could run on their own, with the tools you already pay for.' },
  { t: 'Fix list, ranked by impact', d: 'What to do first, second and third, written so you or your team can do it.' },
];

/** The sections of the written report. A layout preview, not a real report. */
export function ReportPreview() {
  return (
    <figure className="fv-doc" aria-label="Preview of the sections in the written audit report">
      <div className="fv-doc-head">
        <span className="fv-doc-mark" aria-hidden="true"><AuditIcon name="doc" size={18} /></span>
        <div>
          <p className="fv-doc-t">Your free audit</p>
          <p className="fv-doc-s">Prepared by Lakshya Soni, EchoPulse Media</p>
        </div>
      </div>
      <ol className="fv-doc-list">
        {REPORT.map((r, i) => (
          <li key={r.t}>
            <span className="fv-doc-n">{i + 1}</span>
            <div>
              <p className="fv-doc-rt">{r.t}</p>
              <p className="fv-doc-rd">{r.d}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="fv-cap">Sent as a downloadable report within 2 business days of the call.</figcaption>
    </figure>
  );
}

/** The person who does the audit. Facts only from /about/lakshya-soni. */
export function FounderBlock() {
  return (
    <div className="fv-founder">
      <div className="fv-founder-photo">
        <Image
          src="/lakshya-soni-founder-echopulse-media.jpg"
          alt="Lakshya Soni, founder of EchoPulse Media"
          width={560}
          height={600}
          sizes="(max-width: 900px) 72vw, 360px"
        />
      </div>
      <div className="fv-founder-copy">
        <h2 id="fa-founder" className="fn-h2">Who runs the audit</h2>
        <p className="fv-founder-name">Lakshya Soni, founder of EchoPulse Media</p>
        <p className="fn-lead">
          Lakshya runs every free audit. Lakshya is an engineer and developer who also edits video and writes, so the person checking your AI answers is the same person who builds the websites, writes the articles and cuts the videos that fix them.
        </p>
        <p className="fv-founder-p">
          Lakshya writes the blog for MagicBNB, a short-term rental analytics product, as part of the marketing EchoPulse runs for it. Before founding EchoPulse in 2025, Lakshya edited listing tours, agent brand videos and ads for more than 200 Canadian real estate agents at a Canadian real estate media company. Those agents were that company&apos;s clients.
        </p>
        <div className="fv-founder-links">
          <a href={LINKEDIN} target="_blank" rel="me noopener noreferrer" className="fv-li">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z" /></svg>
            Lakshya on LinkedIn
          </a>
          <Link href="/about/lakshya-soni" className="fv-more">More about Lakshya <span aria-hidden="true">&rarr;</span></Link>
        </div>
      </div>
    </div>
  );
}

export const VISUALS_CSS = `
  .fv-founder-name { margin: 12px 0 0; font-size: 17px; font-weight: 800; color: #0C0C0B; }
  .fv-founder-p { margin: 16px 0 0; font-size: 16.5px; line-height: 1.65; color: #3E3D3A; max-width: 62ch; }
  .fv-cap { margin: 12px 4px 0; font-size: 13px; line-height: 1.5; color: #6E6B63; }

  .fv-ai { margin: 0; min-width: 0; }
  .fv-ai > .fv-ai-top, .fv-ai > .fv-ai-body { background: #fff; border: 1px solid rgba(12,12,11,0.12); }
  .fv-ai-top { display: flex; align-items: center; gap: 6px; padding: 12px 16px; border-radius: 16px 16px 0 0; border-bottom: 0 !important; }
  .fv-ai-dot { width: 9px; height: 9px; border-radius: 50%; background: rgba(12,12,11,0.14); }
  .fv-ai-label { margin-left: auto; font-size: 12px; font-weight: 700; color: #6E6B63; padding: 3px 10px; border-radius: 99px; background: #F2EEE7; }
  .fv-ai-body { padding: 20px; border-radius: 0 0 16px 16px; display: flex; flex-direction: column; gap: 14px; }
  .fv-ai-who { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: #6E6B63; margin-bottom: 6px; }
  .fv-ai-bot { color: #0C0C0B; }
  .fv-ai-q { margin: 0; align-self: flex-end; max-width: 88%; display: flex; flex-direction: column; padding: 12px 14px; border-radius: 14px 14px 4px 14px; background: #F2EEE7; font-size: 15px; font-weight: 600; line-height: 1.45; color: #0C0C0B; }
  .fv-ai-a { display: flex; flex-direction: column; }
  .fv-ai-a p { margin: 0 0 8px; font-size: 15px; color: #3E3D3A; }
  .fv-ai-a ol { margin: 0; padding: 0; list-style: none; counter-reset: fvai; display: grid; gap: 8px; }
  .fv-ai-a li { counter-increment: fvai; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; padding: 10px 12px; border-radius: 10px; background: #F8F5EF; }
  .fv-ai-a li::before { content: counter(fvai); font-size: 13px; font-weight: 800; color: #6E6B63; }
  .fv-ai-name { font-size: 15px; font-weight: 800; color: #0C0C0B; }
  .fv-ai-src { font-size: 12.5px; color: #6E6B63; }
  .fv-ai-miss { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 10px; border: 1.5px dashed #E8541A; font-size: 15px; color: #0C0C0B; }
  .fv-ai-x { flex-shrink: 0; width: 22px; height: 22px; border-radius: 50%; background: #E8541A; color: #fff; display: inline-flex; align-items: center; justify-content: center; }

  .fv-doc { margin: 0; min-width: 0; }
  .fv-doc > .fv-doc-head, .fv-doc > .fv-doc-list { background: #F8F5EF; color: #0C0C0B; }
  .fv-doc-head { display: flex; align-items: center; gap: 12px; padding: 20px 22px; border-radius: 16px 16px 0 0; border-bottom: 1px solid rgba(12,12,11,0.1); }
  .fv-doc-mark { width: 38px; height: 38px; border-radius: 10px; background: #E8541A; color: #fff; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .fv-doc-t { margin: 0; font-size: 17px; font-weight: 900; letter-spacing: -0.01em; }
  .fv-doc-s { margin: 2px 0 0; font-size: 13px; color: #6E6B63; }
  .fv-doc-list { list-style: none; margin: 0; padding: 8px 22px 20px; border-radius: 0 0 16px 16px; display: grid; }
  .fv-doc-list li { display: flex; gap: 14px; padding: 14px 0; border-bottom: 1px solid rgba(12,12,11,0.08); }
  .fv-doc-list li:last-child { border-bottom: 0; padding-bottom: 0; }
  .fv-doc-n { flex-shrink: 0; width: 26px; height: 26px; border-radius: 50%; background: #0C0C0B; color: #F2EEE7; font-size: 13px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; }
  .fv-doc-list li:last-child .fv-doc-n { background: #E8541A; color: #fff; }
  .fv-doc-rt { margin: 0; font-size: 15.5px; font-weight: 800; line-height: 1.3; }
  .fv-doc-rd { margin: 4px 0 0; font-size: 14px; line-height: 1.5; color: #5A574F; }
  .fn-ink .fv-doc .fv-cap { color: rgba(242,238,231,0.6); }

  .fv-founder { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 64px; align-items: center; }
  .fv-founder-photo { border-radius: 20px; overflow: hidden; background: #E9E3D8; aspect-ratio: 14 / 15; }
  .fv-founder-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .fv-founder-copy .fn-lead { margin-top: 16px; }
  .fv-founder-facts { list-style: none; margin: 24px 0 0; padding: 0; display: grid; gap: 12px; }
  .fv-founder-facts li { position: relative; padding-left: 22px; font-size: 16.5px; line-height: 1.55; color: #3E3D3A; }
  .fv-founder-facts li::before { content: ''; position: absolute; left: 0; top: 10px; width: 8px; height: 8px; border-radius: 50%; background: #E8541A; }
  .fv-founder-facts strong { color: #0C0C0B; }
  .fv-founder-links { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: 28px; }
  .fv-li { display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 20px; border-radius: 999px; background: #0C0C0B; color: #F2EEE7; font-size: 15px; font-weight: 700; text-decoration: none; transition: background .15s; }
  .fv-li:hover { background: #2A2926; }
  .fv-more { display: inline-flex; align-items: center; gap: 6px; min-height: 48px; font-size: 15px; font-weight: 700; color: #0C0C0B; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 4px; }
  .fv-li:focus-visible, .fv-more:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }

  @media (max-width: 900px) {
    .fv-founder { grid-template-columns: minmax(0, 1fr); gap: 32px; }
    .fv-founder-photo { max-width: 320px; }
  }
  @media (max-width: 640px) {
    .fv-ai-body { padding: 16px; }
    .fv-ai-q { max-width: 100%; }
    .fv-doc-head { padding: 16px; }
    .fv-doc-list { padding: 4px 16px 16px; }
  }
`;
