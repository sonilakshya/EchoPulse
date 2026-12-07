import Link from 'next/link';
import { FREE_AUDIT_LABEL, FREE_EDITS_URL, freeAuditUrl } from '@/lib/links';
import type { ServiceSlug } from '@/lib/blogLinks';

/**
 * The blog's side call to action: the free full digital presence audit, done
 * by Lakshya, on every post (owner's call, 7 Dec 2026: "the full audit by a
 * professional for free"). It replaced the "Book a free 15-minute call" rail.
 *
 * The offer never changes. Only the order of what it covers does: the part of
 * the audit closest to the post's topic is listed first, and the proof line
 * under it matches the topic (Whites and Brights for automation, MagicBNB
 * for everything else). Video posts also get the 2 free edits as a text link.
 *
 * Two placements, same content:
 *   - "rail": the sticky right rail, 1280px and wider (page CSS shows it)
 *   - "inline": in the article flow about two thirds of the way down, under
 *     1280px only, so phones and tablets get it without a fixed bar
 *
 * Plain server-rendered links, no client JS. /free-audit links carry
 * ?from=&post= so a request shows which post and which placement earned it.
 */

type Area = 'search' | 'website' | 'social' | 'automation';

const AREAS: Record<Area, string> = {
  search: 'Google and AI search: what ChatGPT, Perplexity and Google say about you',
  website: 'Your website: where it loses buyers before they get in touch',
  social: 'Your social and LinkedIn: what buyers see when they look you up',
  automation: 'Automation: the repeat tasks worth taking off your plate',
};

function firstAreaFor(service: ServiceSlug): Area {
  switch (service) {
    case 'websites-funnels':
      return 'website';
    case 'linkedin-ghostwriting':
    case 'personal-branding':
    case 'video-editing':
    case 'ad-creatives':
      return 'social';
    case 'automations':
    case 'apps-software':
      return 'automation';
    default:
      return 'search';
  }
}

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

export default function BlogSideCTA({
  service,
  slug,
  placement = 'rail',
}: {
  service: ServiceSlug;
  slug: string;
  placement?: 'rail' | 'inline';
}) {
  const first = firstAreaFor(service);
  const areas = [first, ...(Object.keys(AREAS) as Area[]).filter((a) => a !== first)];
  const proof = first === 'automation' ? WHITES : MAGICBNB;
  const video = service === 'video-editing' || service === 'ad-creatives';
  const loc = placement === 'rail' ? 'blog_side_rail' : 'blog_mid_card';

  return (
    <aside className={`btc btc-${placement}`} data-topic={first} aria-label="Free digital presence audit">
      <p className="btc-head">
        A full audit of your digital presence. <span className="btc-accent">Done by a pro, free.</span>
      </p>
      <ul className="btc-points">
        {areas.map((a) => (
          <li key={a}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12.5l4.2 4.2L19 7" stroke="#E8541A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{AREAS[a]}</span>
          </li>
        ))}
      </ul>
      <p className="btc-who">
        <b>Lakshya Soni</b> checks it by hand: 6 years in marketing, 5 in SEO. A live walkthrough, then a written report within 2 business days.
      </p>
      <Link href={freeAuditUrl(loc, slug)} className="btc-btn" data-track-location={loc}>
        {FREE_AUDIT_LABEL}
      </Link>
      <p className="btc-talk">
        {video ? (
          <>
            Just need video edited?{' '}
            <Link href={FREE_EDITS_URL} data-track-location={`${loc}_edits`}>
              Get 2 free edits
            </Link>
          </>
        ) : (
          <>
            Rather talk it through?{' '}
            <Link href="/book" data-track-location={`${loc}_call`} data-track="blog_book_click">
              Book a free 15-minute call
            </Link>
          </>
        )}
      </p>
      <p className="btc-proof">
        <b>{proof.lead}</b> {proof.body}{' '}
        <Link href={proof.href} data-track-location={`${loc}_proof`}>
          {proof.link}
        </Link>
      </p>

      <style>{`
        .btc { box-sizing: border-box; position: relative; border-radius: 20px; padding: 22px 20px 18px; background: rgba(255,255,255,0.66); border: 1px solid rgba(12,12,11,0.10); color: #0C0C0B; box-shadow: 0 14px 36px rgba(12,12,11,0.07); }
        .btc-head { margin: 0 0 14px; font-size: 21px; font-weight: 900; line-height: 1.14; letter-spacing: -0.03em; text-wrap: balance; }
        .btc-accent { display: block; color: #E8541A; }
        .btc-points { list-style: none; margin: 0 0 16px; padding: 0; display: grid; gap: 9px; }
        .btc-points li { display: grid; grid-template-columns: 16px 1fr; gap: 9px; align-items: start; font-size: 13.5px; line-height: 1.45; color: #2C2A26; }
        .btc-points svg { margin-top: 2px; }
        .btc-who { margin: 0 0 16px; font-size: 12.5px; line-height: 1.5; color: #5A574F; }
        .btc-who b { color: #0C0C0B; font-weight: 800; }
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
