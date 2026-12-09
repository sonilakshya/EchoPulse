import Link from '@/components/IntentLink';
import type { Guide } from '@/lib/blogLinks';

/**
 * Guides block for ICP and service pages: one card per post with its real
 * blog cover, title, a short excerpt and a link. Plain links in the initial
 * HTML (no client JS) so crawlers and AI tools follow them. Renders nothing
 * when there are no matching posts, so a page never shows an empty heading.
 * Covers come from Sanity (Guide.cover); a post without one gets a plain
 * tile with its title, never a stock image.
 */
export default function GuidesSection({
  heading,
  guides,
  dark = false,
}: {
  heading: string;
  /** Kept for callers; no longer rendered. */
  intro?: string;
  guides: Guide[];
  dark?: boolean;
}) {
  if (!guides.length) return null;
  return (
    <section
      id="guides"
      aria-labelledby="guides-heading"
      className={`guides-section${dark ? ' gd-dark' : ''}`}
    >
      <div className="gd-wrap">
        <div className="gd-head">
          <h2 id="guides-heading" className="gd-h2">{heading}</h2>
          <Link href="/blog" className="gd-all">All guides <span aria-hidden="true">→</span></Link>
        </div>
        <ul className="gd-grid">
          {guides.slice(0, 3).map((g) => (
            <li key={g.slug}>
              <Link href={`/blog/${g.slug}`} data-cursor-hover className="gd-card">
                <span className="gd-cover">
                  {g.cover ? (
                    // eslint-disable-next-line @next/next/no-img-element -- covers can come from any host an author typed into Sanity
                    <img src={g.cover} alt="" loading="lazy" decoding="async" width={720} height={378} />
                  ) : (
                    <span className="gd-cover-fallback" aria-hidden="true">{g.title}</span>
                  )}
                </span>
                <span className="gd-body">
                  <span className="gd-title">{g.title}</span>
                  {g.excerpt ? (
                    <span className="gd-excerpt">{g.excerpt.length > 120 ? `${g.excerpt.slice(0, 117).replace(/\s+\S*$/, '')}…` : g.excerpt}</span>
                  ) : null}
                  <span className="gd-more">Read the guide <span aria-hidden="true">→</span></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <style>{`
.guides-section { padding: 72px 56px; background: #F2EEE7; color: #0C0C0B; font-family: Inter, sans-serif; }
.guides-section.gd-dark { background: #0C0C0B; color: #F2EEE7; }
.gd-wrap { max-width: 1180px; margin: 0 auto; }
.gd-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px 32px; flex-wrap: wrap; margin: 0 0 32px; }
.gd-h2 { margin: 0; font-size: clamp(28px, 3.4vw, 44px); font-weight: 900; letter-spacing: -0.035em; line-height: 1.08; text-wrap: balance; }
.gd-all { font-size: 15px; font-weight: 700; color: inherit; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 5px; padding: 8px 0; }
.gd-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr)); gap: 20px; }
.gd-grid > li { display: flex; }
.gd-card { flex: 1; display: flex; flex-direction: column; border-radius: 18px; overflow: hidden; background: #FBF9F5; border: 1px solid rgba(12,12,11,0.1); color: inherit; text-decoration: none; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
.gd-dark .gd-card { background: rgba(255,255,255,0.04); border-color: rgba(242,238,231,0.1); }
.gd-card:hover { transform: translateY(-4px); border-color: rgba(232,84,26,0.5); box-shadow: 0 18px 40px -20px rgba(12,12,11,0.25); }
.gd-card:focus-visible { outline: 3px solid #E8541A; outline-offset: 3px; }
.gd-cover { position: relative; display: block; aspect-ratio: 1200 / 630; overflow: hidden; background: #0C0C0B; }
.gd-cover img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s cubic-bezier(.16,1,.3,1); }
.gd-card:hover .gd-cover img { transform: scale(1.04); }
.gd-cover-fallback { position: absolute; inset: 0; display: flex; align-items: flex-end; padding: 18px; font-size: 18px; font-weight: 900; letter-spacing: -0.02em; line-height: 1.2; color: #F2EEE7; background: radial-gradient(ellipse 80% 70% at 80% 10%, rgba(232,84,26,0.35), transparent 70%), #0C0C0B; }
.gd-body { display: flex; flex-direction: column; flex: 1; gap: 8px; padding: 20px 22px 22px; }
.gd-title { font-size: 17px; font-weight: 800; letter-spacing: -0.015em; line-height: 1.3; }
.gd-excerpt { font-size: 14px; line-height: 1.55; color: #55524B; }
.gd-dark .gd-excerpt { color: rgba(242,238,231,0.62); }
.gd-more { margin-top: auto; padding-top: 6px; font-size: 14px; font-weight: 700; color: #C9440F; }
.gd-dark .gd-more { color: #FF8A4C; }
@media (max-width: 640px) {
  .guides-section { padding: 56px 20px !important; }
  .gd-head { margin-bottom: 24px; }
  .gd-grid { gap: 14px; }
}
`}</style>
    </section>
  );
}
