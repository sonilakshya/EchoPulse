'use client';

import { formatPostDate } from '@/lib/formatDate';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { track } from '@/lib/analytics';
import Link from 'next/link';
import Image from '@/components/SmartImage';

/**
 * Post shape the index client needs. The server precomputes `resolvedCategory`
 * (real Sanity category, else keyword-derived) and `imageSrc` so this client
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
  imageSrc: string | null;
};

const ALL = 'All';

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
 * Reading it back is what lets next/image reserve the card's image box, so
 * the grid stops re-flowing under the reader's thumb as covers stream in.
 */
function sanityDims(url?: string | null): { w: number; h: number } | null {
  if (!url) return null;
  const m = url.match(/-(\d{2,5})x(\d{2,5})(?:[-.]|$)/);
  if (!m) return null;
  const w = Number(m[1]);
  const h = Number(m[2]);
  return w > 0 && h > 0 ? { w, h } : null;
}

// The server requests every index cover at exactly 1200x630 (see app/blog/page.tsx),
// so that is the ratio when the URL came from the image builder. When it came
// from a raw mainImageUrl we read the ratio out of the filename instead.
function cardDims(src: string): { w: number; h: number } | null {
  if (src.includes('cdn.sanity.io') && src.includes('w=1200') && src.includes('h=630')) return { w: 1200, h: 630 };
  return sanityDims(src);
}

/**
 * One cover, rendered through next/image where the host allows it.
 *
 * Every card on this page was a raw <img> pointed at a single fixed 900px
 * Sanity render with no width/height, so a phone downloaded a desktop-sized
 * file for a ~330px card and the grid re-flowed as each one decoded. `sizes`
 * is what makes the browser pick a width that matches the slot it is filling.
 */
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
    // Un-whitelisted host or unreadable size: explicit width/height still
    // reserves the box, which is the layout-shift half of the problem.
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

// A category needs at least this many posts to sit in the main filter row.
// Anything smaller goes behind "More topics" so a one-post category does not
// get the same weight as one with sixty.
const MIN_PRIMARY_COUNT = 3;

function formatDate(iso?: string): string | null {
  return formatPostDate(iso, 'short');
}

function Meta({ post }: { post: IndexPost }) {
  const date = formatDate(post.publishedAt);
  return (
    <div className="blogx-meta">
      {date && <time dateTime={post.publishedAt}>{date}</time>}
      {date && post.readTime ? <span aria-hidden="true">·</span> : null}
      {post.readTime ? <span>{post.readTime} min read</span> : null}
    </div>
  );
}

/**
 * The interactive part of the blog index: topic filter, the "Latest" card and
 * the post grid. The server decides which posts are on this page (start/end,
 * from components/blog/blogIndex.ts) and renders them as real links; nothing
 * is mounted hidden or as an empty placeholder. Choosing a topic swaps the
 * grid for every post in that topic across all pages, so the counts on the
 * chips are the real totals and the "All" count matches the page footer.
 */
/* ── Search ────────────────────────────────────────────────────────────
   Runs in the browser over every post's title, summary and topic. The words
   are normalised (case, accents, simple plurals) and every word typed must
   match somewhere, as a whole word or the start of one, so "linkedin cost"
   finds "LinkedIn Ghostwriting Pricing" through the synonym list below.
   Results are ranked: title hits outweigh topic hits, which outweigh summary
   hits, then newest first.

   SEO: the query lives in ?q= on /blog only, written with replaceState, so
   no new URL is ever navigated to or linked. /blog's canonical has no query
   string, so Google folds any ?q= URL it meets back into /blog and never
   indexes thin search-result pages. */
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
  const x = w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return x.length > 4 ? x.replace(/(ies)$/, 'y').replace(/(es|s)$/, '') : x;
};
const tokenize = (t: string) => t.split(/[^a-zA-Z0-9\u00C0-\u024F$]+/).filter(Boolean).map(normWord);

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
  return parts.map((part, i) => (i % 2 === 1 ? <mark key={i} className="blogx-mark">{part}</mark> : part));
}

const SUGGESTED = ['LinkedIn', 'Personal branding', 'Video editing cost', 'ChatGPT', 'Website'];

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
  /** Server-rendered page links, shown under the unfiltered grid. */
  pagination: ReactNode;
}) {
  const [active, setActive] = useState<string>(ALL);
  const [moreOpen, setMoreOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const q = query.trim();

  const docs = useMemo<SearchDoc[]>(
    () => posts.map((post) => ({
      post,
      title: tokenize(post.title),
      cat: tokenize(post.resolvedCategory),
      body: tokenize(post.excerpt ?? ''),
    })),
    [posts],
  );

  // A shared /blog?q= link opens with its search applied. Read after mount,
  // so the server HTML (the plain page) and the first client render agree.
  const urlReady = useRef(false);
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get('q');
    // Deferred a tick (the URL is browser-only state); the sync effect below
    // waits for this so it cannot strip ?q= before it has been read.
    const t = window.setTimeout(() => {
      if (initial) setQuery(initial.slice(0, 80));
      urlReady.current = true;
      // Arriving from an article's "Search the blog" link.
      if (window.location.hash === '#search') inputRef.current?.focus({ preventScroll: true });
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  // Keep ?q= in step with the box without adding history entries.
  useEffect(() => {
    if (!urlReady.current) return;
    const url = new URL(window.location.href);
    if (q) url.searchParams.set('q', q); else url.searchParams.delete('q');
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
  }, [q]);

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

  // Category → count, sorted by count desc, split into the main row and the
  // long tail.
  const { primary, tail } = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) {
      counts.set(p.resolvedCategory, (counts.get(p.resolvedCategory) ?? 0) + 1);
    }
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    let main = sorted.filter(([, n]) => n >= MIN_PRIMARY_COUNT);
    let rest = sorted.filter(([, n]) => n < MIN_PRIMARY_COUNT);
    // Not worth a disclosure for one leftover, or when nothing qualifies.
    if (main.length === 0 || rest.length < 2) {
      main = sorted;
      rest = [];
    }
    return { primary: main, tail: rest };
  }, [posts]);

  const filtered = useMemo(() => {
    if (active === ALL && !q) return null;
    const pool = active === ALL ? docs : docs.filter((d) => d.post.resolvedCategory === active);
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
  // "Latest" card (counted as post 1 of the page). Filtered: a plain uniform
  // list of every post in the topic.
  const featured = !filtered && page === 1 ? posts[0] : null;
  const grid = filtered ?? posts.slice(featured ? start + 1 : start, end);
  const count = filtered ? filtered.length : posts.length;

  // The tail stays open while one of its categories is the active filter, so
  // the pressed chip can never be hidden.
  const tailOpen = moreOpen || tail.some(([cat]) => cat === active);

  function select(cat: string) {
    setActive(cat);
  }

  function clearAll() {
    setQuery('');
    setActive(ALL);
  }

  const heading = q
    ? `Results for \u201c${q}\u201d${active !== ALL ? ` in ${active}` : ''}`
    : filtered ? active : 'All posts';

  const chip = (cat: string, count: number, small?: boolean) => (
    <button
      key={cat}
      type="button"
      aria-pressed={active === cat}
      className={`blogx-chip${small ? ' blogx-chip-sm' : ''}`}
      onClick={() => select(cat)}
      data-cursor-hover
    >
      <span>{cat}</span>
      <span className="blogx-chip-count">
        {count}
        <span className="blogx-sr"> {count === 1 ? 'post' : 'posts'}</span>
      </span>
    </button>
  );

  return (
    <>
      {/* Search */}
      <form id="search" className="blogx-search" role="search" onSubmit={(e) => { e.preventDefault(); inputRef.current?.blur(); }}>
        <label htmlFor="blogx-q" className="blogx-sr">Search the blog</label>
        <svg className="blogx-search-icon" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.75" />
          <path d="m13 13 4.25 4.25" />
        </svg>
        <input
          ref={inputRef}
          id="blogx-q"
          className="blogx-search-input"
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          maxLength={80}
          placeholder={`Search ${posts.length} posts: pricing, LinkedIn, video, AI search`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Escape') { setQuery(''); } }}
        />
        {query ? (
          <button type="button" className="blogx-search-clear" aria-label="Clear search" onClick={() => { setQuery(''); inputRef.current?.focus(); }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" /></svg>
          </button>
        ) : (
          <kbd className="blogx-search-kbd" aria-hidden="true">/</kbd>
        )}
      </form>

      {/* Category filter */}
      <div className="blogx-filters" role="group" aria-label="Filter posts by topic">
        {chip(ALL, posts.length)}
        {primary.map(([cat, count]) => chip(cat, count))}
        {tail.length > 0 && (
          <button
            type="button"
            className="blogx-more"
            aria-expanded={tailOpen}
            aria-controls="blogx-tail"
            onClick={() => setMoreOpen(!tailOpen)}
            data-cursor-hover
          >
            {tailOpen ? 'Fewer topics' : 'More topics'}
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={tailOpen ? 'M2.5 7.5 6 4l3.5 3.5' : 'M2.5 4.5 6 8l3.5-3.5'} />
            </svg>
          </button>
        )}
        {tail.length > 0 && (
          <div id="blogx-tail" className="blogx-tail" data-open={tailOpen}>
            {tail.map(([cat, count]) => chip(cat, count, true))}
          </div>
        )}
      </div>

      {/* Latest post */}
      {featured && (
        <Link href={`/blog/${featured.slug}`} className="blogx-featured" data-cursor-hover>
          {/* The LCP element on /blog for most visitors, hence `preload`. */}
          {featured.imageSrc && (
            <CoverImage
              className="blogx-featured-img"
              src={featured.imageSrc}
              alt={featured.title}
              sizes="(max-width: 860px) 100vw, 620px"
              preload
            />
          )}
          <div className="blogx-featured-body">
            <div className="blogx-kicker">
              <span className="blogx-kicker-new">Latest</span>
              <span aria-hidden="true">·</span>
              <span>{featured.resolvedCategory}</span>
            </div>
            <h2 className="blogx-featured-title">{featured.title}</h2>
            {featured.excerpt && <p className="blogx-featured-excerpt">{featured.excerpt}</p>}
            <div className="blogx-featured-foot">
              <Meta post={featured} />
              <span className="blogx-read" aria-hidden="true">
                Read the post
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" />
                </svg>
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Post list */}
      <div className="blogx-section-head">
        <h2 className="blogx-section-title">{heading}</h2>
        <span className="blogx-section-count" aria-live="polite">
          {count} {count === 1 ? 'post' : 'posts'}
          {!filtered && page > 1 ? ` · Page ${page} of ${totalPages}` : null}
        </span>
      </div>

      <div className="blogx-grid">
        {grid.map((post, i) => (
          <Link key={post._id} href={`/blog/${post.slug}`} className="blogx-card" data-cursor-hover>
            {post.imageSrc && (
              <CoverImage
                className="blogx-card-img"
                src={post.imageSrc}
                alt={post.title}
                sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 360px"
                // Without a "Latest" card the first cover is the LCP image.
                preload={!featured && !filtered && i === 0}
              />
            )}
            <div className="blogx-card-body">
              <span className="blogx-cat">{post.resolvedCategory}</span>
              <h3 className="blogx-card-title">{q ? highlight(post.title, q) : post.title}</h3>
              {post.excerpt && <p className="blogx-card-excerpt">{post.excerpt}</p>}
              <Meta post={post} />
            </div>
          </Link>
        ))}
      </div>

      {filtered && filtered.length === 0 && (
        <div className="blogx-empty" role="status">
          <p className="blogx-empty-title">Nothing matches {q ? <>&ldquo;{q}&rdquo;</> : 'this topic'}{active !== ALL ? ` in ${active}` : ''}.</p>
          <p className="blogx-empty-text">Try a shorter word, or one of these:</p>
          <div className="blogx-empty-chips">
            {SUGGESTED.map((s) => (
              <button key={s} type="button" className="blogx-chip blogx-chip-sm" onClick={() => { setActive(ALL); setQuery(s); }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {filtered ? (
        <div className="blogx-filter-foot">
          <button type="button" className="blogx-clear" onClick={clearAll} data-cursor-hover>
            Show all {posts.length} posts
          </button>
        </div>
      ) : (
        pagination
      )}

      <style>{`
        .blogx-sr {
          position: absolute; width: 1px; height: 1px; overflow: hidden;
          clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap;
        }

        /* ── Filter ──────────────────────────────────────────────────────
           Plain chips that wrap inside the content column. Nothing scrolls
           sideways and nothing can be wider than its container. */
        /* ── Search ── one quiet field above the topics. */
        .blogx-search { position: relative; max-width: 560px; margin: 0 0 16px; }
        .blogx-search-icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: #8A867D; pointer-events: none; }
        .blogx-search-input {
          width: 100%; height: 50px; padding: 0 48px 0 46px; border-radius: 100px;
          border: 1px solid rgba(12,12,11,0.14); background: #FBF9F5; color: #0C0C0B;
          font: 500 15px/1 Inter, sans-serif; outline: none; -webkit-appearance: none; appearance: none;
          transition: border-color .15s, box-shadow .15s, background .15s;
        }
        .blogx-search-input::placeholder { color: #8A867D; }
        .blogx-search-input::-webkit-search-cancel-button { display: none; }
        .blogx-search-input:hover { border-color: rgba(12,12,11,0.24); }
        .blogx-search-input:focus { border-color: #0C0C0B; background: #fff; box-shadow: 0 0 0 4px rgba(232,84,26,0.14); }
        .blogx-search-kbd {
          position: absolute; right: 16px; top: 50%; transform: translateY(-50%);
          min-width: 22px; height: 22px; padding: 0 6px; border-radius: 6px; border: 1px solid rgba(12,12,11,0.16);
          font: 600 12px/20px Inter, sans-serif; color: #8A867D; text-align: center; background: #F2EEE7;
        }
        .blogx-search-clear {
          position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
          width: 36px; height: 36px; border-radius: 50%; border: 0; background: transparent; color: #55524B;
          display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
        }
        .blogx-search-clear:hover { background: rgba(12,12,11,0.06); color: #0C0C0B; }
        .blogx-mark { background: rgba(232,84,26,0.16); color: inherit; border-radius: 3px; padding: 0 1px; }
        .blogx-empty { padding: 40px 0 8px; }
        .blogx-empty-title { margin: 0 0 6px; font: 700 18px/1.4 Inter, sans-serif; color: #0C0C0B; }
        .blogx-empty-text { margin: 0 0 14px; font-size: 15px; color: #55524B; }
        .blogx-empty-chips { display: flex; flex-wrap: wrap; gap: 8px; }
        @media (hover: none) { .blogx-search-kbd { display: none; } }
        @media (max-width: 640px) {
          .blogx-search { max-width: none; }
          /* 16px stops iOS zooming the page when the field is focused. */
          .blogx-search-input { height: 48px; font-size: 16px; }
        }

        .blogx-filters {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          margin-bottom: 28px;
        }
        .blogx-chip, .blogx-more, .blogx-clear {
          font-family: Inter, sans-serif;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        .blogx-chip {
          /* Containing block for the visually hidden "posts" label. */
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 40px;
          padding: 0 16px;
          border-radius: 999px;
          border: 1px solid rgba(12,12,11,0.12);
          background: rgba(255,255,255,0.7);
          color: #0C0C0B;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: -0.1px;
          white-space: nowrap;
          transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
        }
        .blogx-chip-count {
          font-size: 13px;
          font-weight: 500;
          color: #6E6B63;
          font-variant-numeric: tabular-nums;
        }
        .blogx-chip:hover { background: #fff; border-color: rgba(12,12,11,0.28); }
        .blogx-chip[aria-pressed="true"] {
          background: #0C0C0B;
          border-color: #0C0C0B;
          color: #fff;
        }
        .blogx-chip[aria-pressed="true"] .blogx-chip-count { color: rgba(255,255,255,0.7); }
        .blogx-chip-sm {
          height: 34px;
          padding: 0 13px;
          font-size: 13px;
          font-weight: 500;
          background: transparent;
        }
        .blogx-chip-sm .blogx-chip-count { font-size: 12px; }
        .blogx-more {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          height: 40px;
          padding: 0 10px;
          border: 0;
          border-radius: 999px;
          background: transparent;
          color: #55524B;
          font-size: 14px;
          font-weight: 500;
          white-space: nowrap;
          transition: color 0.15s ease;
        }
        .blogx-more:hover { color: #0C0C0B; }
        .blogx-tail {
          flex-basis: 100%;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding-top: 2px;
        }
        /* A data attribute, not "hidden": the CSS reset forces [hidden] to
           display:none from a cascade layer, which the narrow-screen rule
           below could not undo. */
        .blogx-tail[data-open="false"] { display: none; }
        .blogx-chip:focus-visible, .blogx-more:focus-visible, .blogx-clear:focus-visible,
        .blogx-featured:focus-visible, .blogx-card:focus-visible {
          outline: 2px solid #E8541A;
          outline-offset: 3px;
        }

        /* ── Latest post ─────────────────────────────────────────────────
           One card, one link. The cover already carries a headline, so the
           text title beside it is set at reading size, not display size.
           Covers are 1200x630 and are never cropped: the box has exactly the
           source ratio. "!important" because next/image emits inline sizing. */
        .blogx-featured {
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
          align-items: center;
          gap: 8px;
          padding: 12px;
          background: #fff;
          border: 1px solid rgba(12,12,11,0.08);
          border-radius: 22px;
          box-shadow: 0 1px 2px rgba(12,12,11,0.04);
          text-decoration: none;
          color: inherit;
          margin-bottom: 56px;
          transition: box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .blogx-featured:hover {
          border-color: rgba(12,12,11,0.16);
          box-shadow: 0 10px 30px rgba(12,12,11,0.08);
        }
        .blogx-featured-img {
          width: 100% !important;
          height: auto !important;
          aspect-ratio: 1200 / 630;
          object-fit: cover !important;
          display: block;
          border-radius: 12px;
          background: #0C0C0B;
        }
        .blogx-featured-body {
          min-width: 0;
          padding: 16px 28px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .blogx-kicker {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #6E6B63;
        }
        .blogx-kicker-new { color: #E8541A; }
        .blogx-featured-title {
          font-family: Inter, sans-serif;
          /* !important here and on the other headings: globals.css forces
             display-size h2/h3 rules with !important below 1024px. */
          font-size: clamp(21px, 1.9vw, 26px) !important;
          font-weight: 800;
          letter-spacing: -0.02em !important;
          line-height: 1.2 !important;
          margin: 0;
          color: #0C0C0B;
          text-wrap: balance;
        }
        .blogx-featured-excerpt {
          font-size: 15.5px;
          line-height: 1.6;
          color: #55524B;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .blogx-featured-foot {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 8px 16px;
          margin-top: 6px;
        }
        .blogx-read {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 700;
          color: #E8541A;
          white-space: nowrap;
        }
        .blogx-read svg { transition: transform 0.2s ease; }
        .blogx-featured:hover .blogx-read svg { transform: translateX(3px); }

        .blogx-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 500;
          color: #6E6B63;
        }

        /* ── Section head ── */
        .blogx-section-head {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 4px 10px;
          padding-bottom: 14px;
          margin-bottom: 24px;
          border-bottom: 1px solid rgba(12,12,11,0.1);
        }
        .blogx-section-title {
          font-family: Inter, sans-serif;
          font-size: 20px !important;
          font-weight: 800;
          letter-spacing: -0.02em !important;
          line-height: 1.2 !important;
          margin: 0;
          color: #0C0C0B;
        }
        .blogx-section-count { font-size: 14px; color: #6E6B63; font-variant-numeric: tabular-nums; white-space: nowrap; }

        /* ── Grid ── */
        .blogx-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px 24px;
        }
        .blogx-card {
          display: flex;
          flex-direction: column;
          background: #fff;
          border: 1px solid rgba(12,12,11,0.08);
          border-radius: 16px;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .blogx-card:hover {
          transform: translateY(-2px);
          border-color: rgba(12,12,11,0.16);
          box-shadow: 0 10px 28px rgba(12,12,11,0.08);
        }
        .blogx-card-img {
          width: 100% !important;
          height: auto !important;
          aspect-ratio: 1200 / 630;
          object-fit: cover !important;
          display: block;
          background: #0C0C0B;
        }
        .blogx-card-body {
          padding: 18px 20px 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
        }
        .blogx-cat {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #C2410C;
        }
        .blogx-card-title {
          font-family: Inter, sans-serif;
          font-size: 18px !important;
          font-weight: 700;
          letter-spacing: -0.015em !important;
          line-height: 1.3 !important;
          margin: 0;
          color: #0C0C0B;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .blogx-card-excerpt {
          font-size: 14.5px;
          line-height: 1.55;
          color: #55524B;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .blogx-card-body .blogx-meta { margin-top: auto; padding-top: 8px; }

        /* ── Filtered view: back to the paged list ── */
        .blogx-filter-foot {
          display: flex;
          justify-content: center;
          margin-top: 56px;
          padding-top: 28px;
          border-top: 1px solid rgba(12,12,11,0.1);
        }
        .blogx-clear {
          height: 44px;
          padding: 0 22px;
          border-radius: 999px;
          border: 1px solid #0C0C0B;
          background: transparent;
          color: #0C0C0B;
          font-size: 14px;
          font-weight: 600;
          transition: background-color 0.15s ease, color 0.15s ease;
        }
        .blogx-clear:hover { background: #0C0C0B; color: #fff; }

        /* The site's custom dot cursor replaces the system one on these
           surfaces. Behind a pointer query, because on a touchscreen
           \`cursor: none\` cannot summon a dot cursor that never mounts (see
           Cursor.tsx, which bails on coarse pointers). */
        @media (hover: hover) and (pointer: fine) {
          .blogx-chip, .blogx-more, .blogx-clear, .blogx-featured, .blogx-card { cursor: none; }
        }

        /* ── Responsive ── */
        @media (max-width: 960px) {
          .blogx-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 20px; }
          .blogx-featured-body { padding: 12px 20px; }
        }
        @media (max-width: 860px) {
          .blogx-featured { grid-template-columns: minmax(0, 1fr); gap: 0; margin-bottom: 44px; }
          .blogx-featured-body { padding: 20px 12px 12px; }
          .blogx-featured-title { font-size: 22px !important; }
          /* Touch widths: every control is at least 44px tall. */
          .blogx-chip, .blogx-chip-sm, .blogx-more { height: 44px; }
          .blogx-chip { font-size: 15px; }
          .blogx-chip-sm { font-size: 14px; padding: 0 15px; }
          .blogx-chip-sm .blogx-chip-count { font-size: 13px; }
          .blogx-chip { padding: 0 14px; }
          .blogx-filters { gap: 6px; }
        }
        @media (pointer: coarse) {
          .blogx-chip, .blogx-chip-sm, .blogx-more { height: 44px; }
        }
        /* Narrow screens: one row that scrolls sideways inside the column,
           with snap points and a fade on the right edge as the hint. Every
           topic is in the row, so the "More" control is not needed here. */
        @media (max-width: 860px) {
          .blogx-filters {
            flex-wrap: nowrap;
            overflow-x: auto;
            overscroll-behavior-x: contain;
            -webkit-overflow-scrolling: touch;
            scroll-snap-type: x proximity;
            scroll-padding-left: 4px;
            scrollbar-width: none;
            gap: 8px;
            /* Room for the focus ring, which overflow would otherwise clip. */
            padding: 5px 44px 5px 4px;
            margin-left: -4px;
            margin-top: -5px;
            -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 48px), transparent);
            mask-image: linear-gradient(to right, #000 calc(100% - 48px), transparent);
          }
          .blogx-filters::-webkit-scrollbar { display: none; }
          .blogx-chip { flex: 0 0 auto; scroll-snap-align: start; }
          .blogx-more { display: none; }
          .blogx-tail, .blogx-tail[data-open="false"] { display: contents; }
        }
        @media (max-width: 640px) {
          .blogx-filters { margin-bottom: 19px; }
          .blogx-grid { grid-template-columns: minmax(0, 1fr); gap: 20px; }
          .blogx-featured { padding: 8px; border-radius: 18px; }
          .blogx-featured-img { border-radius: 11px; }
          .blogx-featured-excerpt, .blogx-card-excerpt { font-size: 16px; }
          .blogx-card-title { font-size: 19px !important; }
          .blogx-meta { font-size: 14px; }
          .blogx-clear { width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .blogx-chip, .blogx-more, .blogx-clear, .blogx-featured, .blogx-card, .blogx-read svg { transition: none; }
          .blogx-card:hover, .blogx-featured:hover .blogx-read svg { transform: none; }
        }
      `}</style>
    </>
  );
}
