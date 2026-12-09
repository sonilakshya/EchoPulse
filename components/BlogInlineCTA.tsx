import Link from '@/components/IntentLink';
import {
  BLOG_PRICE_LINE,
  askHref,
  blogAskFor,
  isPricingPost,
  type IcpKey,
  type ServiceSlug,
} from '@/lib/blogLinks';

/**
 * The in-article call to action. Plain anchors, no JS, so it works for every
 * reader and every crawler.
 *
 * Variant "intro" sits directly after the answer paragraph (the first
 * paragraph of the body, see app/blog/[slug]) on every screen size, because
 * these posts answer the question up top and a reader who got the answer
 * leaves. Variant "mid" is the compact repeat about two thirds of the way down.
 *
 * The offer follows the post's service (blogAskFor in lib/blogLinks.ts): video
 * and ad posts get the free sample, everything else gets the free audit
 * (AI search, website, social, automation) plus one text link. One button and
 * one text link, never more. /free-audit links carry ?from=&post=.
 */
export default function BlogInlineCTA({
  icp,
  service,
  variant = 'intro',
  slug,
}: {
  icp: IcpKey;
  service: ServiceSlug;
  variant?: 'intro' | 'mid';
  slug: string;
}) {
  const ask = blogAskFor(service, icp);
  const loc = `inline_${variant}`;
  const buttonHref = askHref(ask.buttonHref, loc, slug);
  const compact = variant === 'mid';
  return (
    <aside
      className="blog-inline-cta"
      data-ask={ask.kind}
      aria-label="Work with EchoPulse"
      style={{
        margin: compact ? '28px 0' : '28px 0 36px',
        padding: compact ? '16px 18px' : '22px 22px 20px',
        borderRadius: 18,
        background: '#0C0C0B',
        color: '#F2EEE7',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <p style={{ margin: 0, fontSize: compact ? 14.5 : 16, fontWeight: 700, lineHeight: 1.35 }}>
        {compact ? ask.short : ask.lead}
      </p>
      {!compact && isPricingPost(slug) ? (
        <p className="blog-inline-cta-prices" style={{ margin: '10px 0 0', fontSize: 13.5, color: 'rgba(242,238,231,0.78)', lineHeight: 1.5 }}>
          {BLOG_PRICE_LINE}
        </p>
      ) : null}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 18px', marginTop: 14, alignItems: 'center' }}>
        <Link
          href={buttonHref}
          data-track-location={loc}
          className="blog-inline-cta-btn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 44,
            boxSizing: 'border-box',
            padding: '10px 18px',
            borderRadius: 100,
            background: '#E8541A',
            color: '#fff',
            fontWeight: 700,
            fontSize: 13.5,
            textDecoration: 'none',
          }}
        >
          {ask.buttonLabel}
        </Link>
      </div>
      <style>{`
        .blog-inline-cta { max-width: 100%; box-sizing: border-box; overflow-wrap: break-word; }
        @media (max-width: 480px) {
          .blog-inline-cta { padding: 18px 16px !important; }
          .blog-inline-cta-btn { width: 100%; }
        }
      `}</style>
    </aside>
  );
}
