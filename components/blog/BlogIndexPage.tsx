import Image from 'next/image';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import BlogIndexClient, { type IndexPost } from '@/components/BlogIndexClient';
import BlogPagination from '@/components/blog/BlogPagination';
import { getIndexPosts, pageCount, pageHref, pageRange } from '@/components/blog/blogIndex';
import { formatPostDate } from '@/lib/formatDate';
import { FREE_AUDIT_LABEL, FREE_AUDIT_URL, FREE_EDITS_URL } from '@/lib/links';

const SITE_URL = 'https://echopulse.media';

/** Page 1 meta description. The JSON-LD CollectionPage repeats it. */
export const BLOG_INDEX_DESCRIPTION =
  'Price guides, comparisons and how-tos on video editing, LinkedIn, websites, SEO and AI search for business owners, by Lakshya Soni of EchoPulse Media.';
export const BLOG_INDEX_TITLE = 'Blog: Content Agency Pricing and Guides';

/**
 * The quotable summary under the H1 on page 1 (SEO spec, blog-index-seo.md,
 * section 3): who publishes, what, for whom, and who writes it, in full
 * sentences with no pronouns that lean on earlier text. Every post in Sanity
 * is by Lakshya Soni (checked 8 Dec 2026); if that ever changes, say "Most
 * posts are by Lakshya Soni" here and drop `author` from the Blog node below.
 */
const INTRO_FIRST =
  'The EchoPulse Media blog publishes price guides, side-by-side comparisons and how-to guides on short-form video, LinkedIn ghostwriting, websites, SEO and AI search.';
const INTRO_REST =
  'It is written for business owners, coaches, founders and real estate agents. Posts are by Lakshya Soni, founder of EchoPulse Media, with 6 years in marketing and 5 in SEO.';

/**
 * One JSON-LD graph for the index: CollectionPage, Blog, ItemList (only the
 * posts in this URL's HTML, in page order) and BreadcrumbList. The layout
 * already defines the Organization, Person and WebSite nodes, so they are
 * referenced by @id here and never repeated.
 */
function indexJsonLd(page: number, totalPages: number, shown: IndexPost[], newest?: string) {
  const pageUrl = `${SITE_URL}${pageHref(page)}`;
  const blogUrl = `${SITE_URL}/blog`;
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: blogUrl },
  ];
  if (page > 1) crumbs.push({ '@type': 'ListItem', position: 3, name: `Page ${page}`, item: pageUrl });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: page > 1 ? `${BLOG_INDEX_TITLE}, Page ${page}` : BLOG_INDEX_TITLE,
        description: page > 1 ? pageDescription(page, totalPages) : BLOG_INDEX_DESCRIPTION,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${blogUrl}#blog` },
        mainEntity: { '@id': `${pageUrl}#itemlist` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        ...(newest ? { dateModified: newest } : {}),
      },
      {
        '@type': 'Blog',
        '@id': `${blogUrl}#blog`,
        name: 'EchoPulse Media blog',
        url: blogUrl,
        description: INTRO_FIRST,
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}/#organization` },
        author: { '@id': `${SITE_URL}/about/lakshya-soni#person` },
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#itemlist`,
        itemListOrder: 'https://schema.org/ItemListOrderDescending',
        numberOfItems: shown.length,
        itemListElement: shown.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${blogUrl}/${p.slug}`,
          name: p.title,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: crumbs,
      },
    ],
  };
}

/** Page N meta description (the JSON-LD CollectionPage repeats it). */
export function pageDescription(page: number, totalPages: number): string {
  return `Page ${page} of ${totalPages} of the EchoPulse Media blog: price guides, comparisons and how-tos on video, LinkedIn, websites, SEO and AI search, by Lakshya Soni.`;
}

/**
 * The whole blog index page, shared by /blog (page 1) and /blog/page/N. The
 * route files only own their metadata and the page-number checks; the caller
 * has already 404'd any page outside 1..pageCount.
 */
export default async function BlogIndexPage({ page }: { page: number }) {
  const posts = await getIndexPosts();
  const totalPages = pageCount(posts.length);
  const { start, end } = pageRange(page, posts.length);
  const shown = posts.slice(start, end);
  const newestIso = posts[0]?.publishedAt;
  const newest = formatPostDate(newestIso, 'short');

  const jsonLd = indexJsonLd(page, totalPages, shown, newestIso);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Nav />
      {/* id="main": target of the layout's skip-to-content link. */}
      <main id="main" className="blog-main">
        <div className="blog-inner">
          {/* Hero: what this is, who writes it, how fresh it is. All server HTML. */}
          <header className="bih">
            <h1 className="bih-h1">
              Content agency pricing, <span className="bih-o">comparisons and guides</span>
              {page > 1 ? <span className="bih-page">, page {page}</span> : null}
            </h1>
            {page === 1 ? (
              <>
                <p className="bih-intro">
                  {INTRO_FIRST} {INTRO_REST}
                </p>
                <div className="bih-byline">
                  <Image
                    className="bih-avatar"
                    src="/lakshya-soni-echopulse-media.jpg"
                    alt="Lakshya Soni"
                    width={44}
                    height={44}
                  />
                  <p className="bih-by">
                    <span>
                      By <Link href="/about/lakshya-soni" className="bih-by-link">Lakshya Soni</Link>, founder of EchoPulse Media
                    </span>
                    <span className="bih-fresh">
                      {posts.length} posts.{newest ? <> Newest: <time dateTime={newestIso}>{newest}</time>.</> : null}
                    </span>
                  </p>
                </div>
              </>
            ) : (
              <p className="bih-intro bih-intro-n">Older posts from the EchoPulse Media blog, newest first.</p>
            )}
          </header>

          {posts.length === 0 ? (
            <EmptyState />
          ) : (
            <BlogIndexClient
              posts={posts}
              page={page}
              totalPages={totalPages}
              start={start}
              end={end}
              pagination={
                <BlogPagination
                  page={page}
                  totalPages={totalPages}
                  start={start}
                  end={end}
                  total={posts.length}
                />
              }
            />
          )}

          {/* One next step, then one proof link. Plain links, no tracking params. */}
          <aside className="bio" aria-labelledby="bio-h">
            <div className="bio-copy">
              <h2 id="bio-h" className="bio-h2">
                Want this done <span className="bih-o">for you?</span>
              </h2>
              <p className="bio-text">
                EchoPulse Media makes the videos, posts, blogs and website, and gets you found on Google and
                in AI answers. See <Link href="/services" data-track-location="blog_index_outro">what we do</Link> and{' '}
                <Link href="/pricing" data-track-location="blog_index_outro">pricing</Link>.
              </p>
              <p className="bio-proof">
                <Link href="/case-studies/magicbnb-seo-aeo" data-track-location="blog_index_proof">
                  See how MagicBNB went from 5.8 to 4,803 average daily Google impressions
                </Link>
                . One client, not a typical result.
              </p>
            </div>
            <div className="bio-act">
              <p className="bio-act-text">
                Lakshya checks what ChatGPT and Google show when buyers look for what you sell, plus your
                website and socials, then walks you through it live.
              </p>
              <Link href={FREE_AUDIT_URL} className="bio-btn" data-track-location="blog_index_outro_audit" data-cursor-hover>
                {FREE_AUDIT_LABEL}
                <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" />
                </svg>
              </Link>
              <p className="bio-alt">
                Or <Link href={FREE_EDITS_URL} data-track-location="blog_index_outro_edits">get 2 free edits</Link> of
                footage you already have.
              </p>
            </div>
          </aside>
        </div>

        <style>{`
          .blog-main { background: #F2EEE7; min-height: 100vh; padding: 148px 0 120px; }
          .blog-inner { max-width: 1212px; margin: 0 auto; padding: 0 56px; }
          .bih-o { color: #E8541A; }

          .bih { margin: 0 0 36px; max-width: 900px; }
          .bih-h1 {
            margin: 0; font-family: Inter, sans-serif; font-weight: 900;
            font-size: clamp(40px, 5.4vw, 72px); line-height: 1.0; letter-spacing: -0.045em;
            color: #0C0C0B; text-wrap: balance;
          }
          .bih-page { color: #0C0C0B; }
          .bih-intro {
            margin: 28px 0 0; max-width: 64ch;
            font-size: 19px; line-height: 1.6; color: #55524B; text-wrap: pretty;
          }
          .bih-intro-n { margin-top: 18px; }
          .bih-byline { display: flex; align-items: center; gap: 14px; margin-top: 28px; }
          .bih-avatar { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; flex: none; background: #E4DED3; }
          .bih-by { margin: 0; display: flex; flex-direction: column; gap: 2px; font: 500 15px/1.4 Inter, sans-serif; color: #0C0C0B; }
          .bih-by-link { color: #0C0C0B; font-weight: 700; text-decoration: underline; text-decoration-color: rgba(232,84,26,0.5); text-decoration-thickness: 1.5px; text-underline-offset: 3px; }
          .bih-by-link:hover { text-decoration-color: #E8541A; }
          .bih-fresh { color: #6E6B63; font-size: 14px; font-variant-numeric: tabular-nums; }

          /* Closing block: the dark card, one orange button. */
          .bio {
            display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 48px; align-items: end;
            margin-top: 112px; padding: 52px 56px; border-radius: 28px;
            background: #0C0C0B; color: #F2EEE7; box-shadow: 0 18px 44px rgba(232,84,26,0.08);
          }
          .bio-h2 {
            margin: 0 0 16px; font-family: Inter, sans-serif; font-weight: 900;
            font-size: clamp(30px, 3.2vw, 44px); line-height: 1.04; letter-spacing: -0.04em; color: #F2EEE7; text-wrap: balance;
          }
          .bio-text { margin: 0; font-size: 17px; line-height: 1.6; color: rgba(242,238,231,0.78); max-width: 52ch; }
          .bio a { color: #F2EEE7; font-weight: 600; text-decoration: underline; text-decoration-color: rgba(232,84,26,0.7); text-decoration-thickness: 1.5px; text-underline-offset: 3px; }
          .bio a:hover { text-decoration-color: #E8541A; }
          .bio-proof { margin: 24px 0 0; padding-top: 20px; border-top: 1px solid rgba(242,238,231,0.14); font-size: 15px; line-height: 1.55; color: rgba(242,238,231,0.62); }
          .bio-act { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
          .bio-act-text { margin: 0; font-size: 16px; line-height: 1.6; color: rgba(242,238,231,0.78); }
          .bio .bio-btn {
            display: inline-flex; align-items: center; justify-content: center; gap: 10px; height: 56px; padding: 0 28px;
            border-radius: 999px; background: #E8541A; color: #fff; text-decoration: none;
            font: 700 16px/1 Inter, sans-serif; transition: background-color .15s ease;
          }
          .bio .bio-btn svg { transition: transform .2s ease; }
          .bio .bio-btn:hover { background: #D14812; }
          .bio .bio-btn:hover svg { transform: translateX(3px); }
          .bio .bio-btn:focus-visible { outline: 2px solid #F2EEE7; outline-offset: 3px; }
          .bio-alt { margin: 0; font-size: 15px; color: rgba(242,238,231,0.62); }

          @media (max-width: 1100px) {
            .blog-inner { padding: 0 32px; }
          }
          @media (max-width: 900px) {
            .blog-main { padding: 128px 0 88px; }
            .bio { grid-template-columns: minmax(0, 1fr); gap: 32px; padding: 44px 36px; }
          }
          @media (max-width: 640px) {
            .blog-main { padding: 112px 0 72px; }
            .blog-inner { padding: 0 20px; }
            .bih { margin-bottom: 28px; }
            /* !important: globals.css caps every phone h1 at 34px. */
            .bih .bih-h1 { font-size: clamp(32px, 9.8vw, 40px) !important; line-height: 1.02; }
            .bih-intro { margin-top: 18px; font-size: 16.5px; line-height: 1.6; }
            .bih-byline { margin-top: 22px; }
            .bih-by { font-size: 14.5px; }
            .bih-fresh { font-size: 13.5px; }
            .bio { margin-top: 80px; padding: 36px 24px 28px; border-radius: 22px; }
            .bio-h2 { font-size: 32px; }
            .bio-text { font-size: 16px; }
            .bio .bio-btn { width: 100%; }
          }
          @media (prefers-reduced-motion: reduce) {
            .bio .bio-btn svg { transition: none; }
            .bio .bio-btn:hover svg { transform: none; }
          }
        `}</style>
      </main>
      <Footer />
    </>
  );
}

// ── Empty state ──────────────────────────────────────────────────────
function EmptyState() {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.62)',
        border: '1px solid rgba(12,12,11,0.08)',
        borderRadius: '20px',
        padding: '56px 40px',
        textAlign: 'center',
      }}
    >
      <h2
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '22px',
          fontWeight: 800,
          color: '#0C0C0B',
          margin: '0 0 8px',
        }}
      >
        First posts coming soon.
      </h2>
      <p style={{ fontSize: '15px', color: '#6E6B63', margin: '0 auto', maxWidth: '420px', lineHeight: 1.6 }}>
        Lakshya is writing them now. Check back this week, or follow Lakshya on LinkedIn for early drops.
      </p>
    </div>
  );
}
