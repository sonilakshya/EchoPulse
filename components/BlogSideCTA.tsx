import Link from 'next/link';
import { FREE_EDITS_URL, freeAuditUrl } from '@/lib/links';
import { AUDIT_QUESTION, AUDIT_SUB, PILOT_URL, blogAskFor, type IcpKey, type ServiceSlug } from '@/lib/blogLinks';
import { PILOT } from '@/lib/pricing';

/**
 * Sticky right-rail offer on blog posts (desktop only).
 *
 * Two slim cards, each one link you can click anywhere on (stretched link).
 * No eyebrow labels: the title carries the card.
 *   - Most posts: the free audit first, headed by a question for the post's
 *     audience ("Which agent does ChatGPT recommend in your city?"), then one
 *     quiet card that fits the post: MagicBNB's numbers on SEO, blog and
 *     website posts, the Whites and Brights saving on automation and software
 *     posts, the $299 Pilot on LinkedIn and personal branding posts.
 *   - Video and ad posts: the free sample first (a concrete thing back in 48
 *     hours), then the audit.
 *
 * Plain links, server-rendered. Links to /free-audit carry ?from=&post= so a
 * request shows which article earned it.
 */
export default function BlogSideCTA({ icp, service, slug }: { icp: IcpKey; service: ServiceSlug; slug: string }) {
  const ask = blogAskFor(service, icp);
  const question = AUDIT_QUESTION[icp] ?? AUDIT_QUESTION.founders;
  const audit = freeAuditUrl('blog_side_rail', slug);

  const second =
    service === 'linkedin-ghostwriting' || service === 'personal-branding'
      ? { href: PILOT_URL, title: `The ${PILOT.priceLabel} Pilot`, sub: PILOT.tagline, link: `See the ${PILOT.priceLabel} Pilot`, loc: 'blog_side_pilot' }
      : service === 'automations' || service === 'apps-software'
        ? {
            href: '/case-studies/whites-and-brights-operating-system',
            title: 'Over $3,400 saved',
            sub: 'One operating system for every outlet of a laundry chain. By our estimate with the client.',
            link: 'See the case study',
            loc: 'blog_side_proof',
          }
        : {
            href: '/case-studies/magicbnb-seo-aeo',
            title: (
              <>
                5.8 <span className="bsc-to">to</span> 4,803
              </>
            ),
            sub: 'Average daily Google impressions for MagicBNB, April 2026 to early November 2026, after a site rebuild and more than 200 articles. One client, not a typical result.',
            link: 'See the case study',
            loc: 'blog_side_proof',
          };

  return (
    <div className="blog-side-cta">
      {ask.kind === 'sample' ? (
        <>
          <div className="bsc-card bsc-lead">
            <p className="bsc-title">2 edited videos back in 48 hours, free.</p>
            <p className="bsc-sub">Send any footage. You keep the edits either way.</p>
            <a href={FREE_EDITS_URL} className="bsc-btn" data-track-location="blog_side_rail">
              {ask.buttonLabel}
            </a>
          </div>
          <div className="bsc-card">
            <p className="bsc-title">{question}</p>
            <p className="bsc-sub">{AUDIT_SUB}</p>
            <Link href={audit} className="bsc-link" data-track-location="blog_side_rail">
              Get my free audit <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </>
      ) : (
        <>
          <div className="bsc-card bsc-lead">
            <p className="bsc-title">{question}</p>
            <p className="bsc-sub">{AUDIT_SUB}</p>
            <Link href={audit} className="bsc-btn" data-track-location="blog_side_rail">
              {ask.buttonLabel}
            </Link>
          </div>
          <div className="bsc-card">
            <p className="bsc-title">{second.title}</p>
            <p className="bsc-sub">{second.sub}</p>
            <Link href={second.href} className="bsc-link" data-track-location={second.loc}>
              {second.link} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </>
      )}

      <style>{`
        .bsc-card { position: relative; border-radius: 16px; padding: 16px 16px 14px; margin-bottom: 12px; background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.10); color: #0C0C0B; transition: border-color .2s, transform .25s cubic-bezier(.16,1,.3,1), box-shadow .25s; }
        .bsc-lead { background: #0C0C0B; border-color: #0C0C0B; color: #F2EEE7; box-shadow: 0 12px 32px rgba(232,84,26,0.16); }
        .bsc-title { margin: 0 0 6px; font-size: 16px; font-weight: 900; line-height: 1.22; letter-spacing: -0.02em; text-wrap: balance; }
        .bsc-to { font-size: 0.7em; color: #6E6B63; font-weight: 800; }
        .bsc-sub { margin: 0 0 12px; font-size: 12.5px; line-height: 1.5; color: #5A574F; }
        .bsc-lead .bsc-sub { color: rgba(242,238,231,0.68); }
        .bsc-btn, .bsc-link { position: static; display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 800; text-decoration: none; }
        .bsc-btn { min-height: 40px; padding: 0 16px; border-radius: 999px; background: #E8541A; color: #fff; }
        .bsc-link { color: #0C0C0B; border-bottom: 1.5px solid #E8541A; padding-bottom: 1px; }
        /* Whole card is the link. The anchor stays position:static so the
           card is the containing block; see the transform:none rule at the
           end of app/globals.css. */
        .bsc-btn::after, .bsc-link::after { content: ''; position: absolute; inset: 0; border-radius: 16px; }
        .bsc-card:has(:focus-visible) { outline: 3px solid #E8541A; outline-offset: 2px; }
        .bsc-btn:focus-visible, .bsc-link:focus-visible { outline: none; }
        @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          .bsc-card:hover { transform: translateY(-2px); border-color: #E8541A; box-shadow: 0 12px 28px rgba(12,12,11,0.10); }
          .bsc-lead:hover { box-shadow: 0 16px 36px rgba(232,84,26,0.26); }
          .bsc-card:hover .bsc-btn { background: #D14812; }
        }
      `}</style>
    </div>
  );
}
