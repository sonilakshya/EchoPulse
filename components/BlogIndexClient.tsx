'use client';

import { formatPostDate } from '@/lib/formatDate';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { track } from '@/lib/analytics';
import { revealOnce } from '@/lib/revealOnce';
import { MIN_TOPIC_POSTS, TOPICS, topicByKey, type Topic, type TopicKey } from '@/components/blog/topics';
import Link from 'next/link';
import Image from 'next/image';
import TopicIcon from '@/components/blog/TopicIcon';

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
 * One post card in the grid: the cover, then the title (the link, stretched
 * over the whole card), its one-line answer and a meta row. The cover is the
 * designed 1200x630 image from Sanity, so the grid reads image first.
 */
function PostCard({ post, q, preload }: { post: IndexPost; q: string; preload?: boolean }) {
  return (
    <li className="bx-card" data-bi-reveal>
      <div className="bx-card-media">
        <span className="bx-card-arrow" aria-hidden="true"><ArrowIcon /></span>
        {post.imageSrc ? (
          <CoverImage
            className="bx-cover"
            src={post.imageSrc}
            alt={post.coverText ?? ''}
            sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1024px) 46vw, 420px"
            preload={preload}
          />
        ) : (
          <span className="bx-cover bx-cover-blank" aria-hidden="true" />
        )}
      </div>
      <div className="bx-card-body">
        <h3 className="bx-card-title">
          <Link href={`/blog/${post.slug}`} className="bi-stretch" data-cursor-hover>
            {q ? highlight(post.title, q) : post.title}
          </Link>
        </h3>
        {post.excerpt && <p className="bx-card-excerpt">{post.excerpt}</p>}
        <div className="bx-card-foot">
          <Meta post={post} />
        </div>
      </div>
    </li>
  );
}

/**
 * One topic in "Browse by topic": three of its covers fanned on a panel, the
 * topic as an H3, one line on what it covers, its five starter guides as plain
 * links, a button that filters the grid to the whole topic, and one link to
 * the service page. The covers repeat the first three links, so they are
 * decorative here (empty alt, hidden from screen readers).
 */
function TopicCard({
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
  const covers = posts.filter((p) => p.imageSrc).slice(0, 3);
  return (
    <div className="bx-topic" data-bi-reveal>
      <div className="bx-topic-art" aria-hidden="true">
        {covers.map((p, i) => (
          <div key={p._id} className={`bx-fan bx-fan-${i}`}>
            <CoverImage className="bx-fan-img" src={p.imageSrc as string} alt="" sizes="(max-width: 640px) 60vw, 260px" />
          </div>
        ))}
      </div>
      <div className="bx-topic-body">
        <div className="bx-topic-head">
          <h3 className="bx-topic-title">{topic.label}</h3>
          <span className="bx-topic-count">{total} posts</span>
        </div>
        <p className="bx-topic-desc">{topic.blurb}</p>
        <ol className="bx-topic-list">
          {posts.map((post) => (
            <li key={post._id}>
              <Link href={`/blog/${post.slug}`} className="bx-topic-post" data-cursor-hover>
                <span>{post.title}</span>
                <ArrowIcon />
              </Link>
            </li>
          ))}
        </ol>
        <div className="bx-topic-foot">
          <p className="bx-topic-svc">
            Done for you:{' '}
            <Link href={topic.href} className="bx-link" data-track-location="blog_index_topic">
              {topic.linkText}
            </Link>
          </p>
          <button type="button" className="bx-topic-all" onClick={onSeeAll} data-cursor-hover>
            All {total} posts
            <ArrowIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * The interactive part of the blog index: the hero (the server's H1 and sub
 * line, the search and, on page 1, the latest post), the topic tabs, the post
 * grid and "Browse by topic". The server decides which posts are on this page
 * (start/end, from components/blog/blogIndex.ts) and every one of them is a
 * real link in the server HTML. Picking a topic or searching swaps the grid
 * for every matching post across all pages.
 */
export default function BlogIndexClient({
  posts,
  page,
  totalPages,
  start,
  end,
  hero,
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
  /** Server-rendered H1 and sub line, shown above the search. */
  hero: ReactNode;
  /** Server-rendered page links, shown under the unfiltered grid. */
  pagination: ReactNode;
}) {
  const [active, setActive] = useState<Active>(ALL);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const listTopRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  const q = query.trim();

  // The filter bar is position: sticky; this only adds its shadow once it
  // has actually stuck (the sentinel above it has scrolled under the nav).
  useEffect(() => {
    const el = stickRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 120),
      { rootMargin: '-96px 0px 0px 0px', threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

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

  // Page 1 leads with the newest post in the hero (counted as post 1 of the
  // page); it stays there while the grid below is filtered. Unfiltered, the
  // grid is the rest of this page's slice. Filtered: every match.
  const featured = page === 1 ? posts[0] : null;
  const list = filtered ?? posts.slice(featured ? start + 1 : start, end);
  const showTopics = !filtered && page === 1 && sections.length > 0;
  const topic = active === ALL ? undefined : topicByKey(active);

  useBelowFoldReveal(rootRef, `${active}|${q}|${page}`);

  /** Bring the grid's heading into view (after a topic pick or a search). */
  function scrollToList() {
    const el = listTopRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.6) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(0, window.scrollY + top - 96), behavior: smooth ? 'smooth' : 'auto' });
    }
  }

  // Picking a topic from "Browse by topic" removes that section, so the grid
  // can land above the screen. After that render, bring its heading back.
  const revealList = useRef(false);
  useEffect(() => {
    if (!revealList.current) return;
    revealList.current = false;
    scrollToList();
  }, [active]);

  function select(next: Active) {
    if (next === active) return;
    revealList.current = true;
    setActive(next);
    if (next !== ALL) track('blog_topic', { topic: next });
  }

  /** On phones the tab row scrolls sideways: keep the picked tab fully in view. */
  function revealTab(btn: HTMLElement) {
    const row = btn.parentElement;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const pad = 20;
    const left = btn.offsetLeft - pad;
    const right = btn.offsetLeft + btn.offsetWidth + pad - row.clientWidth;
    const to = left < row.scrollLeft ? left : right > row.scrollLeft ? right : row.scrollLeft;
    if (to !== row.scrollLeft) row.scrollTo({ left: Math.max(0, to), behavior: 'smooth' });
  }

  function clearAll() {
    setQuery('');
    setActive(ALL);
  }

  const tab = (key: Active, label: string, count: number, full?: string) => (
    <button
      key={key}
      type="button"
      aria-pressed={active === key}
      title={full}
      className="bx-tab"
      onClick={(e) => { select(key); revealTab(e.currentTarget); }}
      data-cursor-hover
    >
      <TopicIcon topic={key} className="bx-tab-icon" />
      <span className="bx-tab-label">{label}</span>
      <span className="bx-tab-count">
        {count}
        <span className="bi-sr"> {count === 1 ? 'post' : 'posts'}</span>
      </span>
    </button>
  );

  return (
    <div ref={rootRef}>
      {/* ── Hero: headline, search and, on page 1, the latest post ── */}
      <div className={`bx-hero${featured ? '' : ' bx-hero-n'}`}>
        <div className="bx-hero-copy">
          {hero}
          <form
            id="search"
            className="bx-search"
            role="search"
            onSubmit={(e) => { e.preventDefault(); inputRef.current?.blur(); scrollToList(); }}
          >
            <label htmlFor="bi-q" className="bi-sr">Search the blog</label>
            <svg className="bx-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
              <circle cx="10.75" cy="10.75" r="6.75" />
              <path d="m15.75 15.75 4.75 4.75" />
            </svg>
            <input
              ref={inputRef}
              id="bi-q"
              className="bx-search-input"
              type="search"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              spellCheck={false}
              maxLength={80}
              placeholder={`Search ${posts.length} guides`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Escape') { setQuery(''); } }}
            />
            {query ? (
              <button type="button" className="bx-search-clear" aria-label="Clear search" onClick={() => { setQuery(''); inputRef.current?.focus(); }}>
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" /></svg>
              </button>
            ) : (
              <span className="bx-search-hint" aria-hidden="true">
                Press <kbd className="bx-search-kbd">/</kbd>
              </span>
            )}
          </form>
          {/* Search runs as you type; this line answers it. The old "Popular"
              chips are gone: the topic filter below covers the same ground. */}
          {q ? (
            <p className="bx-result-note" aria-live="polite">
              {resultCount} {resultCount === 1 ? 'post matches' : 'posts match'}.{' '}
              {resultCount > 0 && (
                <button type="button" className="bx-inline-btn" onClick={scrollToList}>
                  See {resultCount === 1 ? 'it' : 'them'}
                </button>
              )}
            </p>
          ) : null}
        </div>

        {featured && (
          <section className="bx-feature" aria-labelledby="bi-latest-h">
            <h2 id="bi-latest-h" className="bi-sr">Latest post</h2>
            <article className="bx-feature-card">
              {featured.imageSrc && (
                <div className="bx-feature-media">
                  {/* The LCP element on /blog, hence `preload`. */}
                  <CoverImage
                    className="bx-cover"
                    src={featured.imageSrc}
                    alt={featured.coverText ?? ''}
                    sizes="(max-width: 960px) calc(100vw - 40px), 700px"
                    preload
                  />
                </div>
              )}
              <div className="bx-feature-body">
                <h3 className="bx-feature-title">
                  <Link href={`/blog/${featured.slug}`} className="bi-stretch" data-cursor-hover>
                    {featured.title}
                  </Link>
                </h3>
                {featured.excerpt && <p className="bx-feature-excerpt">{featured.excerpt}</p>}
                <div className="bx-card-foot">
                  <Meta post={featured} />
                  <span className="bx-read" aria-hidden="true">
                    Read the post
                    <ArrowIcon />
                  </span>
                </div>
              </div>
            </article>
          </section>
        )}
      </div>

      {/* ── The grid ── */}
      <section className="bx-posts" aria-labelledby="bi-list-h">
        <div ref={listTopRef} className="bx-list-head">
          <div className="bx-list-titles">
            <h2 id="bi-list-h" className="bx-h2">
              {q ? (
                <>Results for &ldquo;{q}&rdquo;{topic ? <span className="bi-o"> in {topic.label}</span> : null}</>
              ) : topic ? (
                topic.label
              ) : (
                <>All posts, <span className="bi-o">newest first</span></>
              )}
            </h2>
            {topic && !q && (
              <p className="bx-topic-blurb">
                {topic.blurb} Done for you:{' '}
                <Link href={topic.href} className="bx-link" data-track-location="blog_index_topic_head">{topic.linkText}</Link>.
              </p>
            )}
          </div>
          <span className="bx-count" aria-live="polite">
            {filtered ? filtered.length : posts.length} {(filtered ? filtered.length : posts.length) === 1 ? 'post' : 'posts'}
            {!filtered && totalPages > 1 ? ` · Page ${page} of ${totalPages}` : null}
          </span>
        </div>

        {/* Topics: one bar of icon tabs that sticks under the nav while the
            grid scrolls. Scrolls inside itself (with snap) on narrow screens. */}
        <div ref={stickRef} className="bx-tabs-sentinel" aria-hidden="true" />
        <div className={`bx-tabs-wrap${stuck ? ' is-stuck' : ''}`}>
          <div className="bx-tabs hscroll" role="group" aria-label="Filter posts by topic">
            {tab(ALL, 'All', posts.length)}
            {topics.map((t) => tab(t.key, t.tab, counts.get(t.key) ?? 0, t.label))}
          </div>
        </div>

        <ul className="bx-grid">
          {list.map((post, i) => (
            // Page N has no hero cover, so its first card is the LCP image.
            <PostCard key={post._id} post={post} q={q} preload={!featured && !filtered && i === 0} />
          ))}
        </ul>

        {filtered && filtered.length === 0 && (
          <div className="bx-empty" role="status">
            <p className="bx-empty-title">Nothing matches {q ? <>&ldquo;{q}&rdquo;</> : 'this topic'}{topic ? ` in ${topic.label}` : ''}.</p>
            <p className="bx-empty-text">Try a shorter word, or one of these:</p>
            <div className="bx-empty-chips">
              {SUGGESTED.map((s) => (
                <button key={s} type="button" className="bx-chip" onClick={() => { setActive(ALL); setQuery(s); }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {filtered ? (
          <div className="bx-filter-foot">
            <button type="button" className="bx-clear" onClick={clearAll} data-cursor-hover>
              Show all {posts.length} posts
            </button>
          </div>
        ) : (
          pagination
        )}
      </section>

      {/* ── Browse by topic: every topic, its starter guides, its service page ── */}
      {showTopics && (
        <section className="bx-topics" aria-labelledby="bi-topics-h">
          <div className="bx-topics-head">
            <h2 id="bi-topics-h" className="bx-h2">
              Browse by topic, <span className="bi-o">start anywhere</span>
            </h2>
            <p className="bx-topics-sub">Five guides to start with in each topic.</p>
          </div>
          <div className="bx-topics-grid hscroll">
            {sections.map(({ topic: t, posts: picks }) => (
              <TopicCard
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

      <style>{STYLES}</style>
    </div>
  );
}

const STYLES = `
/* app/globals.css pads every section and main article with !important on
   tablets and phones, caps h1 to h3 on phones, and caps every element in main
   at max-width 100%. This page sets its own spacing and sizes. */
.blog-main section.bx-feature, .blog-main section.bx-posts, .blog-main section.bx-topics,
.blog-main article.bx-feature-card { padding: 0 !important; }
.bi-sr {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap;
}
.bi-o { color: #E8541A; }

/* ── Hero ── copy and search on the left, the latest post on the right. */
.bx-hero {
  display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
  gap: 72px; align-items: center; margin: 0 0 120px;
}
.bx-hero-n { grid-template-columns: minmax(0, 1fr); margin-bottom: 72px; }
.bx-hero-n .bx-hero-copy { max-width: 760px; }
.bx-hero-copy { min-width: 0; }

/* Search: the hero's one control. Live as you type, so no button: a quiet
   white field, the icon warming to ink on focus, an orange focus ring. */
.bx-search {
  position: relative; display: flex; align-items: center; margin: 36px 0 0; max-width: 560px;
  height: 60px; border-radius: 18px; background: #fff;
  border: 1px solid rgba(12,12,11,0.11);
  box-shadow: 0 1px 2px rgba(12,12,11,0.04), 0 14px 32px -24px rgba(12,12,11,0.35);
  transition: border-color .2s ease, box-shadow .2s ease;
}
.bx-search:hover { border-color: rgba(12,12,11,0.22); }
.bx-search:focus-within { border-color: #0C0C0B; box-shadow: 0 0 0 4px rgba(232,84,26,0.2), 0 14px 32px -24px rgba(12,12,11,0.35); }
.bx-search-icon { position: absolute; left: 20px; color: #8A867D; pointer-events: none; transition: color .2s ease; }
.bx-search:focus-within .bx-search-icon { color: #0C0C0B; }
.bx-search-input {
  flex: 1; min-width: 0; height: 100%; padding: 0 12px 0 52px; border: 0; background: transparent; border-radius: 18px;
  color: #0C0C0B; font: 500 16.5px/1 Inter, sans-serif; letter-spacing: -0.005em; outline: none; -webkit-appearance: none; appearance: none;
}
.bx-search-input::placeholder { color: #8A867D; }
/* The field's own ring (on .bx-search) is the focus indicator, so the site's
   global :focus-visible outline would only draw a second box inside it. */
.blog-main .bx-search-input:focus-visible { outline: none !important; box-shadow: none !important; }
.bx-search-input::-webkit-search-cancel-button { display: none; }
.bx-search-hint {
  flex: none; display: inline-flex; align-items: center; gap: 7px; margin-right: 16px;
  font: 500 13px/1 Inter, sans-serif; color: #A8A49B; transition: opacity .15s ease;
}
.bx-search:focus-within .bx-search-hint { opacity: 0; }
.bx-search-kbd {
  display: inline-flex; align-items: center; justify-content: center; min-width: 24px; height: 24px; padding: 0 6px;
  border-radius: 7px; border: 1px solid rgba(12,12,11,0.12); border-bottom-width: 2px; background: #FAF8F4;
  font: 600 12px/1 Inter, sans-serif; color: #55524B;
}
.bx-search-clear {
  flex: none; width: 32px; height: 32px; margin-right: 14px; border-radius: 50%; border: 0; cursor: pointer;
  background: rgba(12,12,11,0.07); color: #0C0C0B; display: inline-flex; align-items: center; justify-content: center;
  transition: background-color .15s ease;
}
.bx-search-clear:hover { background: rgba(12,12,11,0.13); }
.bx-search-clear:focus-visible { outline: 2px solid #E8541A; outline-offset: 2px; }
@media (hover: none) { .bx-search-hint { display: none; } }

.bx-chip {
  height: 38px; padding: 0 16px; border-radius: 999px; cursor: pointer; -webkit-tap-highlight-color: transparent;
  border: 1px solid rgba(12,12,11,0.12); background: rgba(255,255,255,0.62); color: #0C0C0B;
  font: 600 14px/1 Inter, sans-serif; transition: background-color .15s ease, border-color .15s ease, color .15s ease;
}
.bx-chip:hover { background: #fff; border-color: #0C0C0B; }
.bx-chip:focus-visible, .bx-inline-btn:focus-visible { outline: 2px solid #E8541A; outline-offset: 2px; }
.bx-result-note { margin: 14px 0 0 4px; font: 500 15px/1.4 Inter, sans-serif; color: #55524B; }
.bx-inline-btn {
  border: 0; padding: 0; background: none; cursor: pointer; color: #0C0C0B; font: 700 15px/1.4 Inter, sans-serif;
  text-decoration: underline; text-decoration-color: rgba(232,84,26,0.6); text-decoration-thickness: 1.5px; text-underline-offset: 3px;
}

/* Latest post: the big frosted card with the cover. */
.bx-feature { min-width: 0; }
.bx-feature-card {
  position: relative; margin: 0; padding: 10px !important; border-radius: 28px;
  background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.08);
  box-shadow: 0 30px 60px -36px rgba(12,12,11,0.35);
  transition: transform .45s cubic-bezier(.16,1,.3,1), box-shadow .45s ease, border-color .3s ease;
}
.bx-feature-media { position: relative; border-radius: 20px; overflow: hidden; background: #0C0C0B; }
.bx-feature-body { padding: 24px 22px 18px; }
.blog-main .bx-feature-title {
  margin: 0 0 12px; font-family: Inter, sans-serif; font-weight: 900; font-size: clamp(26px, 2.3vw, 34px);
  line-height: 1.06; letter-spacing: -0.035em; color: #0C0C0B; text-wrap: balance;
}
.bx-feature-excerpt { margin: 0 0 20px; font-size: 16.5px; line-height: 1.6; color: #55524B; max-width: 58ch; }
.bx-read { display: inline-flex; align-items: center; gap: 8px; font: 700 15px/1 Inter, sans-serif; color: #0C0C0B; white-space: nowrap; }
.bx-read svg { color: #E8541A; transition: transform .25s ease; }

/* Covers: always 1200x630, so the box is reserved before the image arrives. */
.bx-cover {
  display: block; width: 100% !important; height: auto !important; aspect-ratio: 1200 / 630;
  object-fit: cover !important; transition: transform .7s cubic-bezier(.16,1,.3,1);
}
.bx-cover-blank { background: #0C0C0B; }

/* ── Shared ── */
.bi-meta {
  display: flex; flex-wrap: wrap; align-items: center; gap: 0 8px; margin: 0;
  font: 500 13.5px/1.5 Inter, sans-serif; color: #6E6B63; font-variant-numeric: tabular-nums;
}
.bi-meta > span:first-child { color: #C9440F; font-weight: 700; }
.bi-dot { color: #A8A49B; }
.bx-h2 {
  margin: 0; font-family: Inter, sans-serif; font-weight: 900; font-size: clamp(30px, 3.2vw, 46px);
  line-height: 1.04; letter-spacing: -0.04em; color: #0C0C0B; text-wrap: balance;
}
.bx-link { color: #0C0C0B; font-weight: 600; text-decoration: underline; text-decoration-color: rgba(232,84,26,0.5); text-underline-offset: 3px; text-decoration-thickness: 1.5px; }
.bx-link:hover { text-decoration-color: #E8541A; }
/* Whole-card links: the title's link stretches over its card. */
.bi-stretch { color: inherit; text-decoration: none; }
.bi-stretch::after { content: ''; position: absolute; inset: 0; border-radius: inherit; z-index: 1; }
.bi-stretch:focus-visible { outline: none; }
.bx-feature-card:has(.bi-stretch:focus-visible), .bx-card:has(.bi-stretch:focus-visible) {
  outline: 2px solid #E8541A; outline-offset: 4px;
}
.bi-mark { background: rgba(232,84,26,0.18); color: inherit; border-radius: 3px; padding: 0 1px; }

/* ── Grid head and topic tabs ── */
.bx-posts { scroll-margin-top: 96px; }
.bx-list-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 24px; }
.bx-list-titles { min-width: 0; }
.bx-count { font: 500 14px/1.4 Inter, sans-serif; color: #6E6B63; white-space: nowrap; font-variant-numeric: tabular-nums; padding-bottom: 6px; }
.bx-topic-blurb { margin: 12px 0 0; font-size: 16.5px; line-height: 1.55; color: #55524B; max-width: 62ch; }

/* The filter bar sticks just under the fixed nav pill while the grid scrolls.
   It is a frosted pill of icon tabs; the shadow only appears once stuck. */
.bx-tabs-sentinel { height: 0; }
.bx-tabs-wrap { position: sticky; top: 84px; z-index: 40; margin: 0 0 36px; pointer-events: none; }
.blog-main .bx-tabs {
  position: relative; pointer-events: auto;
  display: inline-flex; gap: 2px; padding: 5px; max-width: 100%; overflow-x: auto; scrollbar-width: none;
  border-radius: 999px; background: rgba(255,255,255,0.72); border: 1px solid rgba(12,12,11,0.08);
  -webkit-backdrop-filter: blur(18px) saturate(1.4); backdrop-filter: blur(18px) saturate(1.4);
  transition: box-shadow .3s ease, background-color .3s ease;
}
.bx-tabs-wrap.is-stuck .bx-tabs { background: rgba(255,255,255,0.95); box-shadow: 0 12px 36px -14px rgba(12,12,11,0.28); }
.bx-tabs::-webkit-scrollbar { display: none; }
.bx-tab {
  position: relative; flex: none; display: inline-flex; align-items: center; gap: 8px; height: 42px; padding: 0 16px 0 13px;
  border: 0; border-radius: 999px; background: transparent; cursor: pointer; white-space: nowrap;
  font: 600 14.5px/1 Inter, sans-serif; letter-spacing: -0.01em; color: #55524B;
  -webkit-tap-highlight-color: transparent; transition: background-color .2s ease, color .2s ease;
}
.bx-tab-icon { flex: none; color: #8A867D; transition: color .2s ease; }
.bx-tab:hover { color: #0C0C0B; background: rgba(12,12,11,0.05); }
.bx-tab:hover .bx-tab-icon { color: #0C0C0B; }
.bx-tab[aria-pressed="true"] { background: #0C0C0B; color: #F2EEE7; }
.bx-tab[aria-pressed="true"] .bx-tab-icon { color: #E8541A; }
/* Counts stay quiet: small, light, tabular; brighter only on the active tab. */
.bx-tab-count { margin-left: -1px; font-size: 12px; font-weight: 500; color: #A8A49B; font-variant-numeric: tabular-nums; }
.bx-tab[aria-pressed="true"] .bx-tab-count { color: rgba(242,238,231,0.55); }
.bx-tab:focus-visible { outline: 2px solid #E8541A; outline-offset: -2px; }

/* ── Post cards ── */
.bx-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px 24px; }
.bx-card {
  position: relative; display: flex; flex-direction: column; padding: 8px; border-radius: 24px;
  background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.08);
  transition: transform .45s cubic-bezier(.16,1,.3,1), box-shadow .45s ease, border-color .3s ease, background-color .3s ease;
}
.bx-card-media { position: relative; border-radius: 17px; overflow: hidden; background: #0C0C0B; }
.bx-card-body { display: flex; flex-direction: column; flex: 1; padding: 18px 14px 12px; }
.blog-main .bx-card-title {
  margin: 0 0 10px; font-family: Inter, sans-serif; font-weight: 800; font-size: 19px;
  line-height: 1.25; letter-spacing: -0.02em; color: #0C0C0B; text-wrap: pretty;
}
.bx-card-excerpt {
  margin: 0 0 18px; font-size: 15px; line-height: 1.55; color: #55524B;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.bx-card-foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
/* Arrow chip: waits in the cover's corner and slides in on hover. */
.bx-card-arrow {
  position: absolute; right: 14px; top: 14px; z-index: 2; display: inline-flex; align-items: center; justify-content: center;
  width: 42px; height: 42px; border-radius: 50%; background: #E8541A; color: #fff;
  opacity: 0; transform: translate(-6px, 6px) scale(.9);
  transition: opacity .3s ease, transform .4s cubic-bezier(.16,1,.3,1);
}

/* Card meta on two even lines: the topic, then date and read time. */
.bx-card .bi-meta > span:first-child { flex-basis: 100%; }
.bx-card .bi-meta > span:first-child + .bi-dot { display: none; }

/* ── Browse by topic ── */
.bx-topics { margin: 128px 0 0; }
.bx-topics-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 36px; flex-wrap: wrap; }
.bx-topics-sub { margin: 0; padding-bottom: 6px; font-size: 16px; line-height: 1.5; color: #55524B; }
.bx-topics-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.bx-topic {
  display: flex; flex-direction: column; padding: 8px; border-radius: 24px;
  background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.08);
  transition: border-color .3s ease, box-shadow .45s ease;
}
.bx-topic-art {
  position: relative; aspect-ratio: 16 / 9.5; border-radius: 17px; overflow: hidden; background: #E6E0D5;
}
.bx-fan {
  position: absolute; left: 50%; top: 50%; width: 62%; border-radius: 10px; overflow: hidden;
  box-shadow: 0 14px 30px -12px rgba(12,12,11,0.45); background: #0C0C0B;
  transition: transform .6s cubic-bezier(.16,1,.3,1);
}
.bx-fan-img { display: block; width: 100% !important; height: auto !important; aspect-ratio: 1200 / 630; object-fit: cover !important; }
.bx-fan-0 { z-index: 3; transform: translate(-50%, -38%); }
.bx-fan-1 { z-index: 2; transform: translate(-82%, -62%) rotate(-7deg) scale(.86); }
.bx-fan-2 { z-index: 1; transform: translate(-18%, -62%) rotate(7deg) scale(.86); }
.bx-topic-body { display: flex; flex-direction: column; flex: 1; padding: 22px 16px 14px; }
.bx-topic-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.blog-main .bx-topic-title { margin: 0; font: 800 21px/1.2 Inter, sans-serif; letter-spacing: -0.025em; color: #0C0C0B; text-wrap: balance; }
.bx-topic-count { flex: none; font: 600 13px/1 Inter, sans-serif; color: #6E6B63; font-variant-numeric: tabular-nums; }
.bx-topic-desc { margin: 8px 0 12px; font-size: 14.5px; line-height: 1.55; color: #55524B; }
.bx-topic-list { list-style: none; margin: 0 0 18px; padding: 0; }
.bx-topic-list li { border-top: 1px solid rgba(12,12,11,0.08); }
.bx-topic-post {
  display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; padding: 10px 0;
  color: #0C0C0B; text-decoration: none; font: 600 15px/1.35 Inter, sans-serif; letter-spacing: -0.01em;
  transition: color .15s ease;
}
.bx-topic-post span { overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.bx-topic-post svg { flex: none; color: #A8A49B; transition: transform .25s ease, color .2s ease; }
.bx-topic-post:focus-visible { outline: 2px solid #E8541A; outline-offset: 2px; border-radius: 4px; }
.bx-topic-foot { margin-top: auto; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
.bx-topic-all {
  display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer;
  border: 1px solid #0C0C0B; background: #0C0C0B; color: #F2EEE7; font: 700 14px/1 Inter, sans-serif;
  -webkit-tap-highlight-color: transparent; transition: background-color .15s ease, border-color .15s ease;
}
.bx-topic-all svg { transition: transform .25s ease; }
.bx-topic-all:hover { background: #E8541A; border-color: #E8541A; color: #fff; }
.bx-topic-all:focus-visible { outline: 2px solid #E8541A; outline-offset: 3px; }
.bx-topic-svc { margin: 0; font-size: 13.5px; line-height: 1.5; color: #6E6B63; }

/* ── Hover, only where there is a real pointer ── */
@media (hover: hover) and (pointer: fine) {
  .bx-card:hover, .bx-feature-card:hover {
    transform: translateY(-6px); background: #fff; border-color: rgba(232,84,26,0.35);
    box-shadow: 0 28px 50px -28px rgba(12,12,11,0.35), 0 10px 24px -18px rgba(232,84,26,0.35);
  }
  .bx-card:hover .bx-cover, .bx-feature-card:hover .bx-cover { transform: scale(1.04); }
  .bx-card:hover .bx-card-arrow { opacity: 1; transform: none; }
  .bx-feature-card:hover .bx-read svg { transform: translateX(4px); }
  .bx-topic:hover { border-color: rgba(232,84,26,0.3); box-shadow: 0 28px 50px -30px rgba(12,12,11,0.3); }
  .bx-topic:hover .bx-fan-0 { transform: translate(-50%, -44%) scale(1.03); }
  .bx-topic:hover .bx-fan-1 { transform: translate(-92%, -60%) rotate(-10deg) scale(.86); }
  .bx-topic:hover .bx-fan-2 { transform: translate(-8%, -60%) rotate(10deg) scale(.86); }
  .bx-topic-post:hover { color: #C9440F; }
  .bx-topic-post:hover svg { color: #E8541A; transform: translateX(3px); }
  .bx-topic-all:hover svg { transform: translateX(3px); }
  .bx-tab, .bx-chip, .bx-topic-all, .bx-search-clear { cursor: none; }
}

/* Below-the-fold reveal (useBelowFoldReveal). */
[data-bi-state="pending"] { opacity: 0; transform: translateY(18px); }
[data-bi-state="in"] { transition: opacity .6s ease, transform .7s cubic-bezier(.16,1,.3,1), box-shadow .45s ease, border-color .3s ease, background-color .3s ease; }

/* ── Filtered and empty states ── */
.bx-empty { padding: 24px 0 8px; }
.bx-empty-title { margin: 0 0 6px; font: 700 19px/1.4 Inter, sans-serif; color: #0C0C0B; }
.bx-empty-text { margin: 0 0 14px; font-size: 15px; color: #55524B; }
.bx-empty-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.bx-filter-foot { display: flex; justify-content: center; margin-top: 56px; padding-top: 28px; border-top: 1px solid rgba(12,12,11,0.1); }
.bx-clear {
  height: 48px; padding: 0 24px; border-radius: 999px; cursor: pointer; font: 700 15px/1 Inter, sans-serif;
  border: 1px solid #0C0C0B; background: transparent; color: #0C0C0B; transition: background-color .15s ease, color .15s ease;
}
.bx-clear:hover { background: #0C0C0B; color: #F2EEE7; }

/* ── Tablet ── */
@media (max-width: 1100px) {
  .bx-hero { gap: 40px; }
  .bx-grid, .bx-topics-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 960px) {
  .bx-hero { grid-template-columns: minmax(0, 1fr); gap: 48px; margin-bottom: 96px; }
}

/* ── Phone ── */
@media (max-width: 640px) {
  .bx-hero { gap: 36px; margin-bottom: 72px; }
  .bx-search { height: 56px; margin-top: 26px; border-radius: 16px; }
  .bx-search-icon { left: 17px; }
  .bx-search-input { padding-left: 47px; font-size: 16px !important; }
  .bx-search-hint { display: none; }
  .bx-feature .bi-meta > span:first-child { flex-basis: 100%; }
  .bx-feature .bi-meta > span:first-child + .bi-dot { display: none; }
  .bx-chip { height: 44px; padding: 0 15px; font-size: 14px; }
  .bx-feature-card { border-radius: 24px; padding: 8px !important; }
  .bx-feature-media { border-radius: 17px; }
  .bx-feature-body { padding: 20px 12px 12px; }
  .blog-main .bx-feature-title { font-size: 25px !important; line-height: 1.1 !important; }
  .bx-feature-excerpt { font-size: 15.5px; margin-bottom: 16px; }
  .bx-read { display: none; }
  .bx-list-head { flex-direction: column; align-items: flex-start; gap: 8px; margin-bottom: 20px; }
  .bx-count { padding-bottom: 0; }
  .bx-h2 { font-size: 30px !important; line-height: 1.06 !important; }
  /* Phone: a full-bleed frosted strip under the nav; separate pills that
     scroll sideways with snap. The strip scrolls, never the page. */
  .blog-main .bx-tabs-wrap {
    top: 76px; max-width: none; margin: 0 -20px 22px; padding: 8px 0;
    pointer-events: auto; transition: background-color .25s ease, box-shadow .25s ease;
  }
  .blog-main .bx-tabs-wrap.is-stuck {
    background: rgba(242,238,231,0.95); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px);
    box-shadow: 0 1px 0 rgba(12,12,11,0.08);
  }
  .blog-main .bx-tabs {
    display: flex; gap: 8px; width: 100%; max-width: none; padding: 0 20px; border: 0; border-radius: 0; background: none;
    -webkit-backdrop-filter: none; backdrop-filter: none; box-shadow: none !important;
    overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x proximity; scroll-padding: 0 20px;
  }
  .blog-main .bx-tabs-wrap.is-stuck .bx-tabs { background: none; }
  .bx-tab {
    scroll-snap-align: start; height: 40px; padding: 0 14px 0 12px; gap: 7px; font-size: 14px;
    background: rgba(255,255,255,0.7); border: 1px solid rgba(12,12,11,0.09);
  }
  .bx-tab[aria-pressed="true"] { border-color: #0C0C0B; }
  .bx-tab-icon { width: 16px; height: 16px; }
  .bx-grid { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .bx-card { border-radius: 22px; }
  .bx-card-media { border-radius: 15px; }
  .bx-card-body { padding: 16px 10px 8px; }
  .blog-main .bx-card-title { font-size: 19px !important; line-height: 1.25 !important; }
  .bx-card-excerpt { font-size: 15px; }
  .bx-card-arrow { display: none; }
  .bx-topics { margin-top: 88px; }
  .bx-topics-head { margin-bottom: 24px; }
  /* Topics become a swipeable row of cards on phones. */
  .bx-topics-grid {
    display: flex; gap: 14px; margin: 0 -20px; padding: 0 20px 8px; overflow-x: auto;
    scroll-snap-type: x mandatory; scroll-padding: 0 20px; scrollbar-width: none;
  }
  .bx-topics-grid::-webkit-scrollbar { display: none; }
  .bx-topic { flex: 0 0 84%; scroll-snap-align: start; }
  .bx-clear { width: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .bx-card, .bx-feature-card, .bx-cover, .bx-fan, .bx-card-arrow, .bx-read svg, .bx-topic-post svg, .bx-topic-all svg { transition: none !important; }
  .bx-card:hover, .bx-feature-card:hover { transform: none !important; }
  .bx-card:hover .bx-cover, .bx-feature-card:hover .bx-cover { transform: none !important; }
  .bx-topic:hover .bx-fan-0 { transform: translate(-50%, -38%) !important; }
  .bx-topic:hover .bx-fan-1 { transform: translate(-82%, -62%) rotate(-7deg) scale(.86) !important; }
  .bx-topic:hover .bx-fan-2 { transform: translate(-18%, -62%) rotate(7deg) scale(.86) !important; }
  [data-bi-state] { opacity: 1 !important; transform: none !important; transition: none !important; }
}
`;
