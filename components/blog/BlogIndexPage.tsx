import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import BlogIndexClient from '@/components/BlogIndexClient';
import BlogPagination from '@/components/blog/BlogPagination';
import { getIndexPosts, pageCount, pageRange } from '@/components/blog/blogIndex';

/**
 * The whole blog index page, shared by /blog (page 1) and /blog/page/N. The
 * route files only own their metadata and the page-number checks; the caller
 * has already 404'd any page outside 1..pageCount.
 */
export default async function BlogIndexPage({ page }: { page: number }) {
  const posts = await getIndexPosts();
  const totalPages = pageCount(posts.length);
  const { start, end } = pageRange(page, posts.length);

  return (
    <>
      <Nav />
      {/* id="main" — target of the layout's skip-to-content link. */}
      <main
        id="main"
        className="blog-main"
        style={{
          background: '#F2EEE7',
          minHeight: '100vh',
          paddingTop: '124px',
          paddingBottom: '120px',
        }}
      >
        <div className="blog-inner" style={{ maxWidth: '1212px', margin: '0 auto', padding: '0 56px' }}>
          {/* Header: same 1100px column as the nav, the filter and the grid. */}
          <header className="blog-header" style={{ marginBottom: '28px' }}>
            <h1
              className="blog-h1"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 'clamp(30px, 3.2vw, 42px)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                margin: 0,
                color: '#0C0C0B',
              }}
            >
              Content pricing, comparisons and guides
            </h1>
            <p
              className="blog-intro"
              style={{
                margin: '12px 0 0',
                fontSize: '17px',
                lineHeight: 1.55,
                color: '#55524B',
                maxWidth: '680px',
              }}
            >
              Real prices, side-by-side comparisons and how-to guides on content, video, LinkedIn,
              websites and AI search, written for small businesses.
            </p>
          </header>

          {/* Filters + featured + this page's posts + page links */}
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
        </div>

        <style>{`
          @media (max-width: 1100px) {
            .blog-inner { padding: 0 32px !important; }
          }
          @media (max-width: 900px) {
            .blog-main { padding-top: 116px !important; padding-bottom: 80px !important; }
          }
          @media (max-width: 640px) {
            .blog-main { padding-top: 108px !important; padding-bottom: 64px !important; }
            .blog-inner { padding: 0 20px !important; }
            .blog-header { margin-bottom: 24px !important; }
            .blog-h1 { font-size: 28px !important; letter-spacing: -0.025em !important; line-height: 1.15 !important; }
            .blog-intro { font-size: 16px !important; }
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
        background: 'rgba(255,255,255,0.55)',
        border: '1px solid rgba(12,12,11,0.06)',
        borderRadius: '20px',
        padding: '64px 48px',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: '40px', marginBottom: '14px' }}>📝</div>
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
      <p
        style={{
          fontSize: '15px',
          color: '#6E6B63',
          margin: 0,
          maxWidth: '420px',
          marginLeft: 'auto',
          marginRight: 'auto',
          lineHeight: 1.6,
        }}
      >
        We&apos;re writing them now. Check back this week, or follow Lakshya on LinkedIn for early drops.
      </p>
    </div>
  );
}
