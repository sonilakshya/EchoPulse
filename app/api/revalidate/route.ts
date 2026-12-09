import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import crypto from 'crypto';
import { pingIndexNow } from '@/lib/indexnow';
import { SANITY_TAG } from '@/lib/sanity';

/**
 * On-demand refresh for the blog. Called by a Sanity webhook every time a
 * blog post is published, updated or deleted, whether it came from the daily
 * blog engine or from someone editing in Studio.
 *
 * What it does:
 *   1. Expires every page that reads Sanity, so the next visit, including
 *      Google's next fetch of the sitemap, gets fresh content. Those pages
 *      are cached for an hour (revalidate = 3600) and rely on this call for
 *      freshness, so the list must cover all of them:
 *        - revalidateTag(SANITY_TAG): every Sanity fetch is tagged (see
 *          lib/sanity.ts), so this alone reaches every page that read one,
 *          including pages added later.
 *          This is stale-while-revalidate: the first visit after a publish
 *          still gets the previous copy and triggers the re-render. That is
 *          how /services/[slug] and the ICP pages (guide cards) refresh.
 *        - revalidatePath, which expires immediately, for every route where
 *          the new post must be there on the very next fetch: /, /blog,
 *          /blog/page/N, every /blog/[slug] (the Related strip on each post
 *          can change), /services, /sitemap.xml and /blog/rss.xml.
 *      Pages re-render lazily on their next visit, not all at once.
 *   2. Pings IndexNow so Bing recrawls the post within minutes.
 *
 * SETUP (one-time, both values must match):
 *   1. Cloudflare Worker secret (production runs on Workers since 2026-12-09):
 *        npx wrangler secret put REVALIDATE_SECRET   (a long random string,
 *        e.g. `openssl rand -hex 32`), or Workers > echopulse-site >
 *        Settings > Variables and Secrets. Secrets apply without a rebuild.
 *      On-demand revalidation works there because open-next.config.ts sets an
 *      R2 incremental cache plus the D1 tag cache.
 *   2. sanity.io/manage > project qkz53g2a > API > Webhooks > Create:
 *        URL:        https://echopulse.media/api/revalidate
 *        Dataset:    production
 *        Trigger on: Create, Update, Delete
 *        Filter:     _type == "blog"
 *        Projection: {"slug": slug.current}
 *        HTTP method: POST
 *        HTTP headers: Authorization = Bearer <the same secret>
 *        Leave "Trigger webhook when drafts are modified" off.
 *
 * Without REVALIDATE_SECRET set, the route refuses every request.
 */

function authorised(req: Request): boolean {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return false;
  const header = req.headers.get('authorization') ?? '';
  const given = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!given) return false;
  // Compare fixed-length digests so neither the content nor the length of
  // the secret leaks through timing.
  const a = crypto.createHash('sha256').update(given).digest();
  const b = crypto.createHash('sha256').update(secret).digest();
  return crypto.timingSafeEqual(a, b);
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function POST(req: Request) {
  if (!authorised(req)) {
    return NextResponse.json({ ok: false, error: 'unauthorised' }, { status: 401 });
  }

  let slug: string | undefined;
  try {
    const body = (await req.json()) as { slug?: unknown };
    if (typeof body.slug === 'string' && SLUG_RE.test(body.slug)) slug = body.slug;
  } catch {
    // An empty or malformed body still refreshes the index and sitemap.
  }

  // Every page that read Sanity: marked stale, re-rendered on its next visit
  // (that visit still gets the previous copy). Must stay 'max', not
  // { expire: 0 }: /services/[slug] and /[icp] use dynamicParams = false, and
  // a hard-expired entry on those routes is treated as an unknown path and
  // served as a 404 (seen under `next start`, Next 16.2.4). Stale-while-
  // revalidate keeps the old entry in place while the new one renders.
  revalidateTag(SANITY_TAG, 'max');

  // Immediate expiry for the pages where the new post must show on the very
  // next fetch (Google's sitemap fetch, the IndexNow-triggered Bing crawl).
  // None of these routes use dynamicParams = false, so a blocking re-render
  // is safe. Do not add /services/[slug] or /[icp] here, for the reason above.
  const paths = ['/blog', '/', '/sitemap.xml', '/blog/rss.xml', '/services'];
  if (slug) paths.push(`/blog/${slug}`);
  for (const p of paths) revalidatePath(p);
  // Every post (each Related strip can change) and every index page.
  const patterns = ['/blog/[slug]', '/blog/page/[page]'];
  for (const p of patterns) revalidatePath(p, 'page');

  const urls = ['https://echopulse.media/blog', 'https://echopulse.media/sitemap.xml'];
  if (slug) urls.unshift(`https://echopulse.media/blog/${slug}`);
  const indexnow = await pingIndexNow(urls);

  return NextResponse.json({
    ok: true,
    revalidated: [...paths, ...patterns],
    tag: SANITY_TAG,
    indexnow,
  });
}
