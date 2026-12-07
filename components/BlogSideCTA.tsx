import Link from 'next/link';
import { FREE_AUDIT_LABEL, FREE_EDITS_URL, freeAuditUrl } from '@/lib/links';
import { BLOG_SAMPLE_LABEL, type ServiceSlug } from '@/lib/blogLinks';

/**
 * The topic card: the blog's side call to action.
 *
 * Replaced the "Book a free 15-minute call" rail on 7 Dec 2026 (owner asked
 * for a better ask than a call). A reader who lands from Google on a how-to or
 * a price question is not ready to book a call, so the card offers the
 * smallest useful next step for the post's topic, says exactly what they get,
 * and keeps the call as one quiet line for the few who are ready:
 *   - video and ad posts: 2 free edits of footage they already have
 *   - SEO, AI search and blog posts: the free digital presence audit, led by
 *     the Google and ChatGPT question, with MagicBNB's numbers under it
 *   - website posts: the audit, led by where the site loses visitors
 *   - LinkedIn and personal branding posts: the audit, led by what buyers see
 *     when they look the reader up
 *   - automation and software posts: the audit's automation part, with the
 *     Whites and Brights saving under it
 *
 * One card, one button. Two placements, same content:
 *   - "rail": the sticky right rail, 1280px and wider (page CSS shows it)
 *   - "inline": in the article flow about two thirds of the way down, under
 *     1280px only, so phones and tablets get it without a fixed bar over the
 *     text
 *
 * Plain server-rendered links, no client JS. No motion beyond a hover lift
 * that is off for reduced motion and touch. /free-audit links carry
 * ?from=&post= so a request shows which post and which placement earned it.
 */

type Topic = 'video' | 'search' | 'website' | 'presence' | 'automation';

function topicFor(service: ServiceSlug): Topic {
  switch (service) {
    case 'video-editing':
    case 'ad-creatives':
      return 'video';
    case 'websites-funnels':
      return 'website';
    case 'linkedin-ghostwriting':
    case 'personal-branding':
      return 'presence';
    case 'automations':
    case 'apps-software':
      return 'automation';
    default:
      return 'search';
  }
}

/** The audit's last line, the same on every audit card (owner's promise: report within 2 business days). */
const AUDIT_HOW = 'A 15-minute walkthrough with Lakshya, then a written report within 2 business days';

type Proof = { lead: string; body: string; href: string; link: string };

const MAGICBNB: Proof = {
  lead: '5.8 to 4,803',
  body: 'average daily Google impressions for MagicBNB, April to November 2026. One client, not a typical result.',
  href: '/case-studies/magicbnb-seo-aeo',
  link: 'See the case study',
};

const WHITES: Proof = {
  lead: 'Over $3,400 saved',
  body: 'for Whites and Brights, a laundry chain, by EchoPulse’s estimate with the client.',
  href: '/case-studies/whites-and-brights-operating-system',
  link: 'See the case study',
};

const COPY: Record<
  Topic,
  { head: string; accent: string; points: string[]; offer: 'edits' | 'audit'; proof?: Proof; who?: string }
> = {
  video: {
    head: 'Try us on your own footage.',
    accent: '2 edits, free.',
    points: [
      'Send clips you already have',
      'Get 2 edited short videos back within 48 hours',
      'Captions, hooks and music done. You keep the files.',
    ],
    offer: 'edits',
  },
  search: {
    head: 'Is Google finding you?',
    accent: 'Is ChatGPT naming you?',
    points: [
      'What ChatGPT, Perplexity and Google AI Overviews say when your buyers ask',
      'Your website and Google Business Profile, checked by hand',
      AUDIT_HOW,
    ],
    offer: 'audit',
    proof: MAGICBNB,
  },
  website: {
    head: 'Where does your website lose people?',
    accent: 'Get it checked free.',
    points: [
      'The step between landing and booking where visitors drop',
      'Page titles that get cut off in phone search results',
      AUDIT_HOW,
    ],
    offer: 'audit',
    proof: MAGICBNB,
  },
  presence: {
    head: 'What do buyers see when they look you up?',
    accent: 'Get a free audit.',
    points: [
      'Your social profiles and website, reviewed by hand',
      'What ChatGPT says when buyers ask about you',
      AUDIT_HOW,
    ],
    offer: 'audit',
    who: 'Run by Lakshya Soni: 6 years in marketing, 5 in SEO.',
  },
  automation: {
    head: 'What could you stop doing by hand?',
    accent: 'Find out free.',
    points: [
      'The one to three repeat tasks worth automating first',
      'Your website and social profiles checked too',
      AUDIT_HOW,
    ],
    offer: 'audit',
    proof: WHITES,
  },
};

export default function BlogSideCTA({
  service,
  slug,
  placement = 'rail',
}: {
  service: ServiceSlug;
  slug: string;
  placement?: 'rail' | 'inline';
}) {
  const topic = topicFor(service);
  const c = COPY[topic];
  const loc = placement === 'rail' ? 'blog_side_rail' : 'blog_mid_card';
  const button =
    c.offer === 'edits'
      ? { href: FREE_EDITS_URL, label: BLOG_SAMPLE_LABEL }
      : { href: freeAuditUrl(loc, slug), label: FREE_AUDIT_LABEL };

  return (
    <aside className={`btc btc-${placement}`} data-topic={topic} aria-label={c.offer === 'edits' ? '2 free edits' : 'Free digital presence audit'}>
      <p className="btc-head">
        {c.head} <span className="btc-accent">{c.accent}</span>
      </p>
      <ul className="btc-points">
        {c.points.map((p) => (
          <li key={p}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12.5l4.2 4.2L19 7" stroke="#E8541A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <Link href={button.href} className="btc-btn" data-track-location={loc}>
        {button.label}
      </Link>
      <p className="btc-talk">
        Rather talk it through?{' '}
        <Link href="/book" data-track-location={`${loc}_call`} data-track="blog_book_click">
          Book a free 15-minute call
        </Link>
      </p>
      {c.proof ? (
        <p className="btc-proof">
          <b>{c.proof.lead}</b> {c.proof.body}{' '}
          <Link href={c.proof.href} data-track-location={`${loc}_proof`}>
            {c.proof.link}
          </Link>
        </p>
      ) : c.who ? (
        <p className="btc-proof">{c.who}</p>
      ) : null}

      <style>{`
        .btc { box-sizing: border-box; position: relative; border-radius: 20px; padding: 22px 20px 18px; background: rgba(255,255,255,0.66); border: 1px solid rgba(12,12,11,0.10); color: #0C0C0B; box-shadow: 0 14px 36px rgba(12,12,11,0.07); }
        .btc-head { margin: 0 0 14px; font-size: 21px; font-weight: 900; line-height: 1.14; letter-spacing: -0.03em; text-wrap: balance; }
        .btc-accent { display: block; color: #E8541A; }
        .btc-points { list-style: none; margin: 0 0 16px; padding: 0; display: grid; gap: 9px; }
        .btc-points li { display: grid; grid-template-columns: 16px 1fr; gap: 9px; align-items: start; font-size: 13.5px; line-height: 1.45; color: #2C2A26; }
        .btc-points svg { margin-top: 2px; }
        .btc-btn { display: flex; align-items: center; justify-content: center; min-height: 46px; box-sizing: border-box; padding: 10px 18px; border-radius: 999px; background: #E8541A; color: #fff; font-size: 14.5px; font-weight: 800; text-decoration: none; text-align: center; transition: background-color .2s, box-shadow .25s; }
        .btc-btn:focus-visible { outline: 3px solid #0C0C0B; outline-offset: 3px; }
        .btc-talk { margin: 12px 0 0; font-size: 12.5px; line-height: 1.5; color: #5A574F; text-align: center; }
        .btc-talk a { white-space: nowrap; }
        .btc-talk a, .btc-proof a { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-decoration-thickness: 1.5px; text-underline-offset: 3px; }
        .btc-proof { margin: 16px 0 0; padding-top: 14px; border-top: 1px solid rgba(12,12,11,0.09); font-size: 12.5px; line-height: 1.5; color: #5A574F; }
        .btc-proof b { color: #0C0C0B; font-weight: 900; }
        .btc-inline { margin: 36px 0; max-width: 560px; }
        @media (min-width: 1280px) { .btc-inline { display: none; } }
        @media (max-width: 480px) {
          .btc-inline { padding: 20px 16px 16px; }
          .btc-inline .btc-head { font-size: 22px; }
          .btc-inline .btc-points li { font-size: 14.5px; }
          .btc-talk a, .btc-proof a { display: inline-block; padding: 6px 0; }
        }
        @media (hover: hover) and (pointer: fine) {
          .btc-btn:hover { background: #D14812; box-shadow: 0 10px 24px rgba(232,84,26,0.28); }
        }
        @media (prefers-reduced-motion: reduce) {
          .btc-btn { transition: none; }
        }
      `}</style>
    </aside>
  );
}
