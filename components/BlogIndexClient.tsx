'use client';

import { formatPostDate } from '@/lib/formatDate';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { track } from '@/lib/analytics';
import { revealOnce } from '@/lib/revealOnce';
import { MIN_TOPIC_POSTS, TOPICS, topicByKey, type Topic, type TopicKey } from '@/components/blog/topics';
import Link from 'next/link';
import Image from 'next/image';

/**
 * Post shape the index client needs. The server precomputes `resolvedCategory`
 * (real Sanity category, else keyword-derived), `topic` (one of the six
 * reading topics, from the post's service) and `imageSrc`, so this client
 * component stays free of server-only imports (Sanity client, image builder).
 */
export type IndexPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  author?: string;
  readTime?: number;
  publishedAt?: string;
  resolvedCategory: string;
  topic: TopicKey | null;
  /** Words printed on the cover: its alt text. Null means a decorative cover. */
  coverText: string | null;
  /** lastChecked, when it is more than a day after publishing. */
  updatedAt: string | null;
  imageSrc: string | null;
};

const ALL = 'all';
type Active = typeof ALL | TopicKey;

/**
 * `imageSrc` is either a URL this app built from a Sanity asset or the raw
 * `mainImageUrl` string an author typed into Sanity, which on older posts
 * points at hosts next.config.ts never whitelisted. next/image throws on an
 * un-whitelisted host, and this is the index page, so one bad row would take
 * the whole listing down. Anything not known-good keeps the plain <img>.
 */
function isOptimizableHost(url?: string | null): boolean {
  if (!url) return false;
  return url.startsWith('/') || url.startsWith('https://cdn.sanity.io/');
}

/**
 * Sanity CDN filenames state their intrinsic size (`<hash>-1200x630.png`).
 * Reading it back is what lets next/image reserve the image box, so nothing
 * re-flows as the cover streams in.
 */
function sanityDims(url?: string | null): { w: number; h: number } | null {
  if (!url) return null;
  const m = url.match(/-(\d{2,5})x(\d{2,5})(?:[-.]|$)/);
  if (!m) return null;
  const w = Number(m[1]);
  const h = Number(m[2]);
  return w > 0 && h > 0 ? { w, h } : null;
}

// The server requests every index cover at exactly 1200x630 (components/blog/
// blogIndex.ts), so that is the ratio when the URL came from the image builder.
// When it came from a raw mainImageUrl we read the ratio out of the filename.
function cardDims(src: string): { w: number; h: number } | null {
  if (src.includes('cdn.sanity.io') && src.includes('w=1200') && src.includes('h=630')) return { w: 1200, h: 630 };
  return sanityDims(src);
}

/** One cover, through next/image (and lib/imageLoader) where the host allows it. */
function CoverImage({
  src,
  alt,
  className,
  sizes,
  preload,
}: {
  src: string;
  alt: string;
  className: string;
  sizes: string;
  /** The LCP image: fetched up front instead of lazily. */
  preload?: boolean;
}) {
  const dims = cardDims(src);
  if (!isOptimizableHost(src) || !dims) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        className={className}
        src={src}
        alt={alt}
        width={1200}
        height={630}
        loading={preload ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }
  return (
    <Image
      className={className}
      src={src}
      alt={alt}
      width={dims.w}
      height={dims.h}
      sizes={sizes}
      preload={preload}
      loading={preload ? undefined : 'lazy'}
    />
  );
}

function topicLabel(post: IndexPost): string {
  return topicByKey(post.topic)?.short ?? post.resolvedCategory;
}

/**
 * The visible date: "Updated <date>" when the facts were re-checked later
 * (same rule as the post page), else the publish date. Always a <time>.
 */
function PostDate({ post, className }: { post: IndexPost; className?: string }) {
  const iso = post.updatedAt ?? post.publishedAt;
  const when = formatPostDate(iso, 'short');
  if (!when) return null;
  return (
    <time className={className} dateTime={iso}>
      {post.updatedAt ? `Updated ${when}` : when}
    </time>
  );
}

/** "Video editing · Dec 5, 2026 · 9 min read", under the title, never above it. */
function Meta({ post, date = true }: { post: IndexPost; date?: boolean }) {
  const hasDate = date && !!formatPostDate(post.updatedAt ?? post.publishedAt, 'short');
  return (
    <p className="bi-meta">
      <span>{topicLabel(post)}</span>
      {hasDate && (
        <>
          <span aria-hidden="true" className="bi-dot">·</span>
          <PostDate post={post} />
        </>
      )}
      {post.readTime ? (
        <>
          <span aria-hidden="true" className="bi-dot">·</span>
          <span>{post.readTime} min read</span>
        </>
      ) : null}
    </p>
  );
}

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" />
  </svg>
);

/* ── Search ────────────────────────────────────────────────────────────
   Runs in the browser over every post's title, summary and topic. The words
   are normalised (case, accents, simple plurals) and every word typed must
   match somewhere, as a whole word or the start of one, so "linkedin cost"
   finds "LinkedIn Ghostwriting Pricing" through the synonym list below.
   Results are ranked: title hits outweigh topic hits, which outweigh summary
   hits, then newest first.

   SEO: the query lives in ?q= (and the topic in ?topic=) on the index only,
   written with replaceState, so no new URL is ever navigated to or linked.
   The canonical has no query string, so Google folds any such URL it meets
   back into the page and never indexes thin search-result pages. */
const SYNONYMS: Record<string, string[]> = {
  cost: ['price', 'pricing', 'rate', 'charge', 'budget', 'fee'],
  price: ['cost', 'pricing', 'rate', 'charge', 'fee'],
  pricing: ['cost', 'price', 'rate', 'fee'],
  rate: ['cost', 'price', 'pricing'],
  linkedin: ['ghostwriting', 'ghostwriter'],
  ghostwriter: ['ghostwriting'],
  ghostwriting: ['ghostwriter'],
  video: ['edit', 'editing', 'editor', 'reel', 'clip'],
  editor: ['editing', 'edit'],
  ai: ['chatgpt', 'aeo'],
  chatgpt: ['ai', 'aeo'],
  aeo: ['ai', 'chatgpt'],
  website: ['site', 'web'],
  site: ['website'],
  agency: ['agencies'],
  ugc: ['creator'],
};
const normWord = (w: string) => {
  const x = w.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  return x.length > 4 ? x.replace(/(ies)$/, 'y').replace(/(es|s)$/, '') : x;
};
const tokenize = (t: string) => t.split(/[^a-zA-Z0-9À-ɏ$]+/).filter(Boolean).map(normWord);

type SearchDoc = { post: IndexPost; title: string[]; cat: string[]; body: string[] };

function wordHits(words: string[], term: string): boolean {
  return words.some((w) => w === term || (term.length >= 3 && w.startsWith(term)));
}

function searchPosts(docs: SearchDoc[], query: string): IndexPost[] {
  const terms = [...new Set(tokenize(query))].filter((t) => t.length > 1 || /\d/.test(t));
  if (!terms.length) return docs.map((d) => d.post);
  const scored: { post: IndexPost; score: number }[] = [];
  for (const d of docs) {
    let score = 0;
    let all = true;
    for (const t of terms) {
      const variants = [t, ...(SYNONYMS[t] ?? []).map(normWord)];
      const inTitle = variants.some((v) => wordHits(d.title, v));
      const inCat = variants.some((v) => wordHits(d.cat, v));
      const inBody = variants.some((v) => wordHits(d.body, v));
      if (!inTitle && !inCat && !inBody) { all = false; break; }
      // The exact word scores above a synonym.
      const exactTitle = wordHits(d.title, t);
      score += inTitle ? (exactTitle ? 6 : 4) : 0;
      score += inCat ? 2 : 0;
      score += inBody ? 1 : 0;
    }
    if (all) scored.push({ post: d.post, score });
  }
  // Stable sort keeps newest-first order among equal scores.
  return scored.sort((a, b) => b.score - a.score).map((x) => x.post);
}

/** Wrap the typed words in <mark> inside a title, for scanning results. */
function highlight(text: string, query: string): ReactNode {
  const terms = [...new Set(query.toLowerCase().split(/\s+/).filter((t) => t.length > 1))]
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!terms.length) return text;
  const re = new RegExp(`\\b(${terms.join('|')})`, 'gi');
  const parts = text.split(re);
  return parts.map((part, i) => (i % 2 === 1 ? <mark key={i} className="bi-mark">{part}</mark> : part));
}

const SUGGESTED = ['LinkedIn', 'Personal branding', 'Video editing cost', 'ChatGPT', 'Website'];

/* ── Motion ────────────────────────────────────────────────────────────
   Rows and cards that start below the fold fade up once as they arrive
   (lib/revealOnce, the trigger every reveal on the site uses). Anything
   already on screen at load is left alone, so the server HTML is what the
   reader sees first and nothing above the fold blinks. Reduced motion and
   no-JS readers get the plain page. */
function useBelowFoldReveal(root: React.RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const vh = window.innerHeight;
    const offs: (() => void)[] = [];
    let batch = 0;
    let batchFrame = 0;
    el.querySelectorAll<HTMLElement>('[data-bi-reveal]').forEach((node) => {
      if (node.dataset.biState === 'in') return;
      if (node.getBoundingClientRect().top < vh) return;
      node.dataset.biState = 'pending';
      offs.push(
        revealOnce(
          node,
          () => {
            // Items revealed in the same frame step in one after another.
            node.style.transitionDelay = `${Math.min(batch, 5) * 50}ms`;
            batch += 1;
            if (!batchFrame) batchFrame = requestAnimationFrame(() => { batch = 0; batchFrame = 0; });
            node.dataset.biState = 'in';
          },
          { inset: 40 },
        ),
      );
    });
    return () => {
      offs.forEach((off) => off());
      if (batchFrame) cancelAnimationFrame(batchFrame);
      // Never leave anything hidden behind when the list changes.
      el.querySelectorAll<HTMLElement>('[data-bi-state="pending"]').forEach((n) => { n.dataset.biState = 'in'; });
    };
  }, [root, key]);
}

/**
 * One topic in "Browse by topic": the topic as an H3, one line on what it
 * covers, its guides as plain links (title and one-line answer), a button that
 * filters the list below to the whole topic, and one link to the service page.
 * Phones show the first three guides; the rest stay in the HTML.
 */
function TopicSection({
  topic,
  posts,
  total,
  onSeeAll,
}: {
  topic: Topic;
  posts: IndexPost[];
  total: number;
  onSeeAll: () => void;
}) {
  return (
    <div className="bi-topic" data-bi-reveal>
      <h3 className="bi-topic-title">{topic.label}</h3>
      <p className="bi-topic-desc">{topic.blurb}</p>
      <ol className="bi-topic-list">
        {posts.map((post, i) => (
          <li key={post._id} className={`bi-topic-item${i === 0 ? ' bi-topic-first' : ''}`}>
            <Link href={`/blog/${post.slug}`} className="bi-topic-post" data-cursor-hover>
              {post.title}
            </Link>
            {/* The first guide carries its one-line answer, the rest stay scannable. */}
            {i === 0 && post.excerpt ? <p className="bi-topic-excerpt">{post.excerpt}</p> : null}
            {post.readTime ? <span className="bi-topic-read">{post.readTime} min read</span> : null}
          </li>
        ))}
      </ol>
      <div className="bi-topic-foot">
        <button type="button" className="bi-topic-all" onClick={onSeeAll} data-cursor-hover>
          All {total} posts
          <ArrowIcon />
        </button>
        <p className="bi-topic-svc">
          Done for you:{' '}
          <Link href={topic.href} className="bi-topic-link" data-track-location="blog_index_topic">
            {topic.linkText}
          </Link>
        </p>
      </div>
    </div>
  );
}

/**
 * The interactive part of the blog index: search, topic tabs, the latest
 * post, "Browse by topic" and the post list. The server decides which posts are on this
 * page (start/end, from components/blog/blogIndex.ts) and every one of them is
 * a real link in the server HTML. Picking a topic or searching swaps the list
 * for every matching post across all pages.
 */
export default function BlogIndexClient({
  posts,
  page,
  totalPages,
  start,
  end,
  pagination,
}: {
  /** Every post on the blog, newest first. */
  posts: IndexPost[];
  page: number;
  totalPages: number;
  /** 0-based index of the first post on this page. */
  start: number;
  /** 0-based index one past the last post on this page. */
  end: number;
  /** Server-rendered page links, shown under the unfiltered list. */
  pagination: ReactNode;
}) {
  const [active, setActive] = useState<Active>(ALL);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const listTopRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const q = query.trim();

  const docs = useMemo<SearchDoc[]>(
    () => posts.map((post) => ({
      post,
      title: tokenize(post.title),
      cat: tokenize(`${topicLabel(post)} ${post.resolvedCategory}`),
      body: tokenize(post.excerpt ?? ''),
    })),
    [posts],
  );

  // A shared ?q= or ?topic= link opens with it applied. Read after mount, so
  // the server HTML (the plain page) and the first client render agree.
  const urlReady = useRef(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get('q');
    const initialTopic = topicByKey(params.get('topic'))?.key;
    // Deferred a tick (the URL is browser-only state); the sync effect below
    // waits for this so it cannot strip the params before they are read.
    const t = window.setTimeout(() => {
      if (initialQ) setQuery(initialQ.slice(0, 80));
      if (initialTopic) setActive(initialTopic);
      urlReady.current = true;
      // Arriving from an article's "Search the blog" link.
      if (window.location.hash === '#search') inputRef.current?.focus({ preventScroll: true });
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  // Keep ?q= and ?topic= in step without adding history entries.
  useEffect(() => {
    if (!urlReady.current) return;
    const url = new URL(window.location.href);
    if (q) url.searchParams.set('q', q); else url.searchParams.delete('q');
    if (active !== ALL) url.searchParams.set('topic', active); else url.searchParams.delete('topic');
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
  }, [q, active]);

  // "/" jumps to the search box from anywhere on the page (not while typing).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = document.activeElement as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const counts = useMemo(() => {
    const m = new Map<TopicKey, number>();
    for (const p of posts) if (p.topic) m.set(p.topic, (m.get(p.topic) ?? 0) + 1);
    return m;
  }, [posts]);
  // Same list and threshold for the tabs and the topic sections.
  const topics = TOPICS.filter((t) => (counts.get(t.key) ?? 0) >= MIN_TOPIC_POSTS);

  // "Browse by topic": each topic's picks, topped up with its newest posts.
  const sections = useMemo(() => {
    const bySlug = new Map(posts.map((p) => [p.slug, p]));
    return topics.map((t) => {
      const chosen: IndexPost[] = [];
      for (const slug of t.picks) {
        const p = bySlug.get(slug);
        if (p && p.topic === t.key) chosen.push(p);
      }
      for (const p of posts) {
        if (chosen.length >= 5) break;
        if (p.topic === t.key && !chosen.includes(p)) chosen.push(p);
      }
      return { topic: t, posts: chosen.slice(0, 5) };
    });
  }, [posts, topics]);

  const filtered = useMemo(() => {
    if (active === ALL && !q) return null;
    const pool = active === ALL ? docs : docs.filter((d) => d.post.topic === active);
    return q ? searchPosts(pool, q) : pool.map((d) => d.post);
  }, [docs, active, q]);

  // One GA4 event per settled search (after a pause in typing), so the owner
  // can see what readers look for and what finds nothing.
  const resultCount = filtered?.length ?? 0;
  useEffect(() => {
    if (!q) return;
    const t = window.setTimeout(() => {
      track('blog_search', { search_term: q.slice(0, 80), results: resultCount, topic: active });
    }, 1200);
    return () => window.clearTimeout(t);
  }, [q, resultCount, active]);

  // Unfiltered: this page's slice, led on page 1 by the newest post as the
  // lead story (counted as post 1 of the page). Filtered: every match.
  const featured = !filtered && page === 1 ? posts[0] : null;
  const list = filtered ?? posts.slice(featured ? start + 1 : start, end);
  const showTopics = !filtered && page === 1 && sections.length > 0;
  const topic = active === ALL ? undefined : topicByKey(active);

  useBelowFoldReveal(rootRef, `${active}|${q}|${page}`);

  // Picking a topic removes the sections above the list, so the list can land
  // above the screen. After that render, bring its heading back into view.
  const revealList = useRef(false);
  useEffect(() => {
    if (!revealList.current) return;
    revealList.current = false;
    const el = listTopRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.6) {
      window.scrollTo({ top: Math.max(0, window.scrollY + top - 110), behavior: 'auto' });
    }
  }, [active]);

  function select(next: Active) {
    if (next === active) return;
    revealList.current = true;
    setActive(next);
    if (next !== ALL) track('blog_topic', { topic: next });
  }

  function clearAll() {
    setQuery('');
    setActive(ALL);
  }

  const tab = (key: Active, label: string, count: number) => (
    <button
      key={key}
      type="button"
      aria-pressed={active === key}
      className="bi-tab"
      onClick={() => select(key)}
      data-cursor-hover
    >
      {label}
      <span className="bi-tab-count">
        {count}
        <span className="bi-sr"> {count === 1 ? 'post' : 'posts'}</span>
      </span>
    </button>
  );

  return (
    <div ref={rootRef}>
      {/* Search */}
      <form id="search" className="bi-search" role="search" onSubmit={(e) => { e.preventDefault(); inputRef.current?.blur(); }}>
        <label htmlFor="bi-q" className="bi-sr">Search the blog</label>
        <svg className="bi-search-icon" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.75" />
          <path d="m13 13 4.25 4.25" />
        </svg>
        <input
          ref={inputRef}
          id="bi-q"
          className="bi-search-input"
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          maxLength={80}
          placeholder={`Search ${posts.length} posts`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Escape') { setQuery(''); } }}
        />
        {query ? (
          <button type="button" className="bi-search-clear" aria-label="Clear search" onClick={() => { setQuery(''); inputRef.current?.focus(); }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" /></svg>
          </button>
        ) : (
          <kbd className="bi-search-kbd" aria-hidden="true">/</kbd>
        )}
      </form>

      {/* Topics: six groups, one row. Scrolls inside itself on narrow screens. */}
      <div className="bi-tabs-wrap">
        <div className="bi-tabs" role="group" aria-label="Filter posts by topic">
          {tab(ALL, 'All posts', posts.length)}
          {topics.map((t) => tab(t.key, t.short, counts.get(t.key) ?? 0))}
        </div>
      </div>

      {/* Latest post */}
      {featured && (
        <section className="bi-latest" aria-labelledby="bi-latest-h">
          <h2 id="bi-latest-h" className="bi-h2 bi-h2-sm">Latest post</h2>
          <article className="bi-lead">
            {featured.imageSrc && (
              <div className="bi-lead-media">
                {/* The LCP element on /blog, hence `preload`. */}
                <CoverImage
                  className="bi-lead-img"
                  src={featured.imageSrc}
                  alt={featured.coverText ?? ''}
                  sizes="(max-width: 900px) 100vw, 640px"
                  preload
                />
              </div>
            )}
            <div className="bi-lead-body">
              <h3 className="bi-lead-title">
                <Link href={`/blog/${featured.slug}`} className="bi-stretch" data-cursor-hover>
                  {featured.title}
                </Link>
              </h3>
              {featured.excerpt && <p className="bi-lead-excerpt">{featured.excerpt}</p>}
              <Meta post={featured} />
              <span className="bi-read" aria-hidden="true">
                Read the post
                <ArrowIcon />
              </span>
            </div>
          </article>
        </section>
      )}

      {/* Browse by topic: every topic, its best guides, its service page */}
      {showTopics && (
        <section className="bi-topics" aria-labelledby="bi-topics-h">
          <div className="bi-topics-head">
            <h2 id="bi-topics-h" className="bi-h2">Browse by topic</h2>
            <p className="bi-topics-sub">Five guides to start with in each topic. Every post is listed below.</p>
          </div>
          <div className="bi-topics-grid">
            {sections.map(({ topic: t, posts: picks }) => (
              <TopicSection
                key={t.key}
                topic={t}
                posts={picks}
                total={counts.get(t.key) ?? 0}
                onSeeAll={() => select(t.key)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Post list */}
      <div ref={listTopRef} className="bi-list-head">
        <div>
          <h2 className="bi-h2">
            {q ? (
              <>Results for &ldquo;{q}&rdquo;{topic ? <span className="bi-o"> in {topic.label}</span> : null}</>
            ) : topic ? (
              topic.label
            ) : (
              <>All posts, <span className="bi-o">newest first</span></>
            )}
          </h2>
          {topic && !q && (
            <p className="bi-topic-blurb">
              {topic.blurb} Done for you:{' '}
              <Link href={topic.href} className="bi-topic-link" data-track-location="blog_index_topic_head">{topic.linkText}</Link>.
            </p>
          )}
        </div>
        <span className="bi-count" aria-live="polite">
          {filtered ? filtered.length : posts.length} {(filtered ? filtered.length : posts.length) === 1 ? 'post' : 'posts'}
          {!filtered && totalPages > 1 ? ` · Page ${page} of ${totalPages}` : null}
        </span>
      </div>

      <ul className="bi-list">
        {list.map((post) => (
          <li key={post._id} className="bi-row" data-bi-reveal>
            <PostDate post={post} className="bi-row-date" />
            <h3 className="bi-row-title">
              <Link href={`/blog/${post.slug}`} className="bi-stretch" data-cursor-hover>
                {q ? highlight(post.title, q) : post.title}
              </Link>
            </h3>
            {post.excerpt && <p className="bi-row-excerpt">{post.excerpt}</p>}
            <Meta post={post} date={false} />
            <span className="bi-row-arrow" aria-hidden="true"><ArrowIcon /></span>
          </li>
        ))}
      </ul>

      {filtered && filtered.length === 0 && (
        <div className="bi-empty" role="status">
          <p className="bi-empty-title">Nothing matches {q ? <>&ldquo;{q}&rdquo;</> : 'this topic'}{topic ? ` in ${topic.label}` : ''}.</p>
          <p className="bi-empty-text">Try a shorter word, or one of these:</p>
          <div className="bi-empty-chips">
            {SUGGESTED.map((s) => (
              <button key={s} type="button" className="bi-suggest" onClick={() => { setActive(ALL); setQuery(s); }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {filtered ? (
        <div className="bi-filter-foot">
          <button type="button" className="bi-clear" onClick={clearAll} data-cursor-hover>
            Show all {posts.length} posts
          </button>
        </div>
      ) : (
        pagination
      )}

      <style>{STYLES}</style>
    </div>
  );
}

const STYLES = `
/* app/globals.css pads every section and main article with !important on
   tablets and phones, and caps every element in main at max-width 100%.
   This page sets its own spacing. */
.blog-main section.bi-latest, .blog-main section.bi-topics, .blog-main article.bi-lead { padding: 0 !important; }
.blog-main .bi-tabs-wrap { max-width: none; }
.bi-sr {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap;
}
.bi-o { color: #E8541A; }

/* ── Search ── */
.bi-search { position: relative; max-width: 520px; margin: 0 0 40px; }
.bi-search-icon { position: absolute; left: 18px; top: 50%; transform: translateY(-50%); color: #6E6B63; pointer-events: none; }
.bi-search-input {
  width: 100%; height: 52px; padding: 0 52px 0 48px; border-radius: 999px;
  border: 1px solid rgba(12,12,11,0.14); background: rgba(255,255,255,0.62); color: #0C0C0B;
  font: 500 16px/1 Inter, sans-serif; outline: none; -webkit-appearance: none; appearance: none;
  transition: border-color .15s, box-shadow .15s, background-color .15s;
}
.bi-search-input::placeholder { color: #6E6B63; }
.bi-search-input::-webkit-search-cancel-button { display: none; }
.bi-search-input:hover { border-color: rgba(12,12,11,0.26); }
.bi-search-input:focus { border-color: #0C0C0B; background: #fff; box-shadow: 0 0 0 4px rgba(232,84,26,0.14); }
.bi-search-kbd {
  position: absolute; right: 16px; top: 50%; transform: translateY(-50%);
  min-width: 24px; height: 24px; padding: 0 6px; border-radius: 7px; border: 1px solid rgba(12,12,11,0.16);
  font: 600 12px/22px Inter, sans-serif; color: #6E6B63; text-align: center; background: #F2EEE7;
}
.bi-search-clear {
  position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
  width: 40px; height: 40px; border-radius: 50%; border: 0; background: transparent; color: #55524B;
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
}
.bi-search-clear:hover { background: rgba(12,12,11,0.06); color: #0C0C0B; }
@media (hover: none) { .bi-search-kbd { display: none; } }

/* ── Topic tabs ── text tabs on one hairline, the active one underlined in ink. */
.bi-tabs-wrap { position: relative; border-bottom: 1px solid rgba(12,12,11,0.12); margin-bottom: 48px; }
.bi-tabs { display: flex; gap: 28px; }
.bi-tab {
  position: relative; display: inline-flex; align-items: baseline; gap: 6px;
  height: 48px; padding: 0; border: 0; background: none; cursor: pointer;
  font: 600 15px/48px Inter, sans-serif; letter-spacing: -0.01em; color: #55524B; white-space: nowrap;
  -webkit-tap-highlight-color: transparent; transition: color .15s ease;
}
.bi-tab::after {
  content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; border-radius: 2px;
  background: #0C0C0B; transform: scaleX(0); transform-origin: left; transition: transform .25s cubic-bezier(.16,1,.3,1);
}
.bi-tab:hover { color: #0C0C0B; }
.bi-tab[aria-pressed="true"] { color: #0C0C0B; }
.bi-tab[aria-pressed="true"]::after { transform: scaleX(1); }
.bi-tab-count { font-size: 12.5px; font-weight: 500; color: #8A867D; font-variant-numeric: tabular-nums; }
.bi-tab:focus-visible { outline: 2px solid #E8541A; outline-offset: 2px; border-radius: 4px; }

/* ── Shared ── */
.bi-meta {
  display: flex; flex-wrap: wrap; align-items: center; gap: 0 8px; margin: 0;
  font: 500 14px/1.5 Inter, sans-serif; color: #6E6B63; font-variant-numeric: tabular-nums;
}
.bi-meta > span:first-child { color: #0C0C0B; font-weight: 600; }
.bi-dot { color: #A8A49B; }
.bi-h2 {
  margin: 0; font-family: Inter, sans-serif; font-weight: 900; font-size: clamp(26px, 2.6vw, 36px);
  line-height: 1.08; letter-spacing: -0.035em; color: #0C0C0B; text-wrap: balance;
}
/* Whole-card links: the title's link stretches over its card. */
.bi-stretch { color: inherit; text-decoration: none; }
.bi-stretch::after { content: ''; position: absolute; inset: 0; border-radius: inherit; }
.bi-stretch:focus-visible { outline: none; }
.bi-lead:has(.bi-stretch:focus-visible), .bi-row:has(.bi-stretch:focus-visible) {
  outline: 2px solid #E8541A; outline-offset: 4px;
}

/* ── Lead story ── open layout, no box: the cover carries the colour. */
.bi-lead {
  position: relative; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 48px; align-items: center; margin: 0; border-radius: 20px;
}
.bi-lead-media { border-radius: 18px; overflow: hidden; background: #0C0C0B; }
.bi-lead-img {
  display: block; width: 100% !important; height: auto !important; aspect-ratio: 1200 / 630;
  object-fit: cover !important; transition: transform .6s cubic-bezier(.16,1,.3,1);
}
.bi-lead-title {
  margin: 0 0 14px; font-family: Inter, sans-serif; font-weight: 900; font-size: clamp(26px, 2.5vw, 34px);
  line-height: 1.1; letter-spacing: -0.03em; color: #0C0C0B; text-wrap: balance;
}
.bi-lead-excerpt { margin: 0 0 18px; font-size: 18px; line-height: 1.6; color: #55524B; max-width: 52ch; }
.bi-read {
  display: inline-flex; align-items: center; gap: 8px; margin-top: 24px;
  font: 700 15px/1 Inter, sans-serif; color: #0C0C0B;
}
.bi-read svg { color: #E8541A; transition: transform .2s ease; }

/* ── Latest post ── */
.bi-latest { margin: 0 0 96px; }
.bi-h2-sm { font-size: clamp(22px, 2vw, 26px); margin-bottom: 24px; }

/* ── Browse by topic ── open columns under an ink rule, no boxes. */
.bi-topics { margin: 0 0 104px; }
.bi-topics-head { display: flex; align-items: baseline; justify-content: space-between; gap: 24px; margin-bottom: 36px; flex-wrap: wrap; }
.bi-topics-sub { margin: 0; font-size: 16px; line-height: 1.5; color: #55524B; }
.bi-topics-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 64px 44px; }
.bi-topic { display: flex; flex-direction: column; border-top: 2px solid #0C0C0B; padding-top: 22px; }
.bi-topic-title { margin: 0; font: 800 21px/1.25 Inter, sans-serif; letter-spacing: -0.02em; color: #0C0C0B; text-wrap: balance; }
.bi-topic-desc { margin: 8px 0 14px; font-size: 15px; line-height: 1.55; color: #55524B; }
.bi-topic-list { list-style: none; margin: 0 0 20px; padding: 0; }
.bi-topic-item { padding: 13px 0; border-bottom: 1px solid rgba(12,12,11,0.10); }
.bi-topic-item:last-child { border-bottom: 0; }
.bi-topic-post {
  display: block; color: #0C0C0B; text-decoration: none;
  font: 600 16px/1.4 Inter, sans-serif; letter-spacing: -0.01em; text-wrap: pretty;
  transition: color .15s ease;
}
.bi-topic-first .bi-topic-post { font-size: 17.5px; font-weight: 800; letter-spacing: -0.02em; }
.bi-topic-excerpt { margin: 6px 0 0; font-size: 14.5px; line-height: 1.55; color: #55524B; }
.bi-topic-read { display: block; margin-top: 4px; font: 500 13px/1.4 Inter, sans-serif; color: #6E6B63; }
.bi-topic-post:focus-visible { outline: 2px solid #E8541A; outline-offset: 3px; border-radius: 3px; }
.bi-topic-foot { margin-top: auto; display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
.bi-topic-all {
  display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 18px; border-radius: 999px;
  border: 1px solid rgba(12,12,11,0.18); background: transparent; color: #0C0C0B; cursor: pointer;
  font: 700 14px/1 Inter, sans-serif; -webkit-tap-highlight-color: transparent;
  transition: background-color .15s ease, color .15s ease, border-color .15s ease;
}
.bi-topic-all svg { transition: transform .2s ease; }
.bi-topic-all:hover { background: #0C0C0B; border-color: #0C0C0B; color: #F2EEE7; }
.bi-topic-all:focus-visible { outline: 2px solid #E8541A; outline-offset: 3px; }
.bi-topic-svc { margin: 0; font-size: 14px; line-height: 1.5; color: #6E6B63; }
/* Line the topics up across a row: titles, blurbs, lists and footers share
   tracks, so a two-line title does not push one column out of step. */
@media (min-width: 641px) {
  .bi-topics-grid { row-gap: 0; }
  .bi-topic { display: grid; grid-row: span 4; grid-template-rows: subgrid; row-gap: 0; }
  .bi-topic-foot { align-self: end; }
}
@media (min-width: 1101px) { .bi-topic:nth-child(n+4) { margin-top: 64px; } }
@media (min-width: 641px) and (max-width: 1100px) { .bi-topic:nth-child(n+3) { margin-top: 56px; } }

/* ── List ── */
.bi-list-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 8px; scroll-margin-top: 110px; }
.bi-count { font: 500 14px/1.4 Inter, sans-serif; color: #6E6B63; white-space: nowrap; font-variant-numeric: tabular-nums; padding-bottom: 4px; }
.bi-topic-blurb { margin: 10px 0 0; font-size: 16px; line-height: 1.55; color: #55524B; max-width: 62ch; }
.bi-topic-link { color: #0C0C0B; font-weight: 600; text-decoration: underline; text-decoration-color: rgba(232,84,26,0.5); text-underline-offset: 3px; text-decoration-thickness: 1.5px; }
.bi-topic-link:hover { text-decoration-color: #E8541A; }
.bi-list { list-style: none; margin: 0; padding: 0; }
.bi-row {
  position: relative; display: grid; grid-template-columns: 148px minmax(0, 1fr) 32px;
  grid-template-areas: "date title arrow" "date excerpt arrow" "date meta arrow";
  column-gap: 32px; padding: 28px 0; border-bottom: 1px solid rgba(12,12,11,0.10);
}
.bi-list .bi-row:last-child { border-bottom: 0; }
.bi-row-date { grid-area: date; padding-top: 5px; font: 500 14px/1.5 Inter, sans-serif; color: #6E6B63; font-variant-numeric: tabular-nums; }
.bi-row-title {
  grid-area: title; margin: 0 0 8px; max-width: 34em;
  font: 800 21px/1.3 Inter, sans-serif; letter-spacing: -0.02em; color: #0C0C0B; text-wrap: pretty;
  transition: color .15s ease;
}
.bi-row-excerpt { grid-area: excerpt; margin: 0 0 10px; max-width: 64ch; font-size: 16px; line-height: 1.6; color: #55524B; }
.bi-row .bi-meta { grid-area: meta; font-size: 13.5px; }
.bi-row-arrow {
  grid-area: arrow; align-self: center; justify-self: end; color: #A8A49B;
  transition: transform .2s ease, color .2s ease;
}
.bi-mark { background: rgba(232,84,26,0.16); color: inherit; border-radius: 3px; padding: 0 1px; }

/* Hover, only where there is a real pointer. */
@media (hover: hover) and (pointer: fine) {
  .bi-lead:hover .bi-lead-img { transform: scale(1.02); }
  .bi-lead:hover .bi-read svg { transform: translateX(3px); }
  .bi-topic-post:hover { color: #C9440F; }
  .bi-topic-all:hover svg { transform: translateX(3px); }
  .bi-row:hover .bi-row-title { color: #C9440F; }
  .bi-row:hover .bi-row-arrow { color: #E8541A; transform: translateX(4px); }
}

/* Below-the-fold reveal (useBelowFoldReveal). */
[data-bi-state="pending"] { opacity: 0; transform: translateY(14px); }
[data-bi-state="in"] { transition: opacity .55s ease, transform .6s cubic-bezier(.16,1,.3,1); }

/* ── Filtered and empty states ── */
.bi-empty { padding: 40px 0 8px; }
.bi-empty-title { margin: 0 0 6px; font: 700 18px/1.4 Inter, sans-serif; color: #0C0C0B; }
.bi-empty-text { margin: 0 0 14px; font-size: 15px; color: #55524B; }
.bi-empty-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.bi-suggest, .bi-clear {
  font-family: Inter, sans-serif; cursor: pointer; -webkit-tap-highlight-color: transparent;
  height: 44px; padding: 0 18px; border-radius: 999px; font-size: 14px; font-weight: 600;
  border: 1px solid rgba(12,12,11,0.16); background: rgba(255,255,255,0.62); color: #0C0C0B;
  transition: background-color .15s ease, border-color .15s ease, color .15s ease;
}
.bi-suggest:hover { background: #fff; border-color: rgba(12,12,11,0.3); }
.bi-filter-foot { display: flex; justify-content: center; margin-top: 48px; }
.bi-clear { height: 52px; padding: 0 28px; font-size: 15px; font-weight: 700; border-color: #0C0C0B; background: transparent; }
.bi-clear:hover { background: #0C0C0B; color: #F2EEE7; }
.bi-suggest:focus-visible, .bi-clear:focus-visible { outline: 2px solid #E8541A; outline-offset: 3px; }

/* ── Tablet ── */
@media (max-width: 1100px) {
  .bi-tabs-wrap { margin-left: -32px; margin-right: -32px; padding: 0 32px; border-bottom: 0; }
  .bi-tabs-wrap::before { content: ''; position: absolute; left: 32px; right: 32px; bottom: 0; height: 1px; background: rgba(12,12,11,0.12); }
  .bi-tabs {
    overflow-x: auto; scrollbar-width: none; overscroll-behavior-x: contain; scroll-snap-type: x proximity;
    -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 40px), transparent);
    mask-image: linear-gradient(to right, #000 calc(100% - 40px), transparent);
    padding-right: 40px; gap: 24px;
  }
  .bi-tabs::-webkit-scrollbar { display: none; }
  .bi-tab { scroll-snap-align: start; }
  .bi-topics-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 56px 36px; }
}
@media (max-width: 900px) {
  .bi-lead { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .bi-row { grid-template-columns: 120px minmax(0, 1fr) 24px; column-gap: 20px; }
}

/* ── Phone ── one column, date moves into the meta line. */
@media (max-width: 640px) {
  .bi-search { max-width: none; margin-bottom: 28px; }
  .bi-search-input { height: 50px; }
  .bi-tabs-wrap { margin-left: -20px; margin-right: -20px; padding: 0 20px; margin-bottom: 36px; }
  .bi-tabs-wrap::before { left: 20px; right: 20px; }
  .bi-tabs { gap: 22px; }
  .bi-lead { gap: 20px; }
  .bi-lead-media { border-radius: 14px; }
  .bi-lead-title { font-size: 25px; margin-bottom: 10px; }
  .bi-lead-excerpt { font-size: 16.5px; margin-bottom: 14px; }
  .bi-read { margin-top: 18px; }
  .bi-latest { margin-bottom: 72px; }
  .bi-h2-sm { margin-bottom: 18px; }
  .bi-topics { margin-bottom: 80px; }
  .bi-topics-head { margin-bottom: 28px; }
  .bi-topics-sub { font-size: 15.5px; }
  .bi-topics-grid { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .bi-topic { padding-top: 18px; }
  .bi-topic-title { font-size: 20px; }
  /* Three guides per topic on a phone; the rest stay in the HTML. */
  .bi-topic-item:nth-child(n+4) { display: none; }
  .bi-topic-item:nth-child(3) { border-bottom: 0; }
  .bi-topic-all { width: 100%; justify-content: center; height: 48px; }
  .bi-topic-desc { margin-bottom: 8px; }
  .bi-topic-item { padding: 11px 0; }
  .bi-topic-item:not(.bi-topic-first) .bi-topic-read { display: none; }
  .bi-topic-excerpt { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .bi-topic-list { margin-bottom: 16px; }
  .bi-list-head { flex-direction: column; align-items: flex-start; gap: 6px; }
  .bi-count { padding-bottom: 0; }
  .bi-row {
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-areas: "title title" "excerpt excerpt" "date meta";
    column-gap: 8px; padding: 22px 0;
  }
  .bi-row-title { font-size: 19px; margin-bottom: 6px; }
  .bi-row-excerpt {
    font-size: 15.5px; margin-bottom: 10px;
    display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
  }
  .bi-row-date { padding-top: 0; font-size: 13px; align-self: center; white-space: nowrap; }
  .bi-row-date::after { content: '·'; color: #A8A49B; margin-left: 8px; }
  /* One line on a phone: date, topic, read time. */
  .bi-row .bi-meta { flex-wrap: nowrap; white-space: nowrap; overflow: hidden; font-size: 13px; }
  .bi-row-arrow { display: none; }
  .bi-clear { width: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .bi-tab::after, .bi-lead-img, .bi-read svg, .bi-topic-all svg, .bi-row-title, .bi-row-arrow { transition: none; }
  .bi-lead:hover .bi-lead-img, .bi-row:hover .bi-row-arrow, .bi-lead:hover .bi-read svg, .bi-topic-all:hover svg { transform: none; }
  [data-bi-state] { opacity: 1 !important; transform: none !important; transition: none !important; }
}
`;
