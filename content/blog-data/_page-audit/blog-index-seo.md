# /blog index: SEO and AEO spec for the redesign

Written 8 December 2026 by Priya Raman (SEO and AEO) for Kai (UI/UX), who builds it.
Branch: feat/work-grid. Scope: https://echopulse.media/blog and /blog/page/N.
Spec only. No code, Sanity or commits were touched to write it.

## How to use this file

- Work top to bottom. **P0** items ship with the redesign. **P1** ship with it if time allows. **P2** are a second pass.
- Every item has a checkbox and a "done when" test you can run on the built page.
- All copy below follows the house rules: no em dashes or en dashes, no eyebrow labels, "Lakshya" not "he", verified facts only. If you change copy, keep those rules.
- Next.js 16 here is not the one in training data. Read `node_modules/next/dist/docs/` (01-app) before touching metadata, `Image` or route files.

## What exists today (checked in code, 8 Dec 2026)

| Thing | Where | State |
|---|---|---|
| Title | `app/blog/page.tsx` | "Blog: Content Agency Pricing and Guides \| EchoPulse Media" (57 chars). Set by the brand SERP pass on 7 Dec. |
| Meta description | same | "The EchoPulse Media blog: sourced guides and price comparisons ... written by the team." Does not name Lakshya. |
| Canonical | same, and `app/blog/page/[page]/page.tsx` | /blog self-canonical. Each /blog/page/N self-canonical. /blog/page/1 and /blog/page 308 to /blog. Correct, keep. |
| H1 and intro | `components/blog/BlogIndexPage.tsx` | H1 "Content pricing, comparisons and guides". 23-word intro, no entity, no author. Page N uses the same H1. |
| Server-rendered post links | `BlogIndexClient.tsx` + `blogIndex.ts` | Page 1: 1 featured + 24 cards. Page N: 24 cards. Cards and featured are `<Link>`, so real `<a href>` in the HTML. Pagination is server `<a>` with rel prev/next. Good. |
| Topic chips | `BlogIndexClient.tsx` | `<button>` filters, client only. Built from the Sanity `category` string, which mixes formats ("Guide") with topics ("Video", "Founder Brand") and has many 1-post values. Chips under 3 posts sit behind "More topics". |
| Search | same | Client only, writes `?q=` with replaceState. Canonical stays /blog. Fine. |
| Structured data on /blog | none | Layout already emits Organization (`/#organization`), Person (`/about/lakshya-soni#person`), Shaurya and WebSite (`/#website`) on every page. Posts emit BlogPosting + BreadcrumbList + FAQPage. **The index emits nothing of its own.** |
| Author on index | none | No byline, no link to /about/lakshya-soni. |
| Dates | cards | `<time dateTime>` with publishedAt. No "updated" date. Post pages already show "Updated" from `lastChecked`. |
| Cover alt text | `CoverImage` | alt = post title, inside a link whose text is also the title. Screen readers hear the title twice; Google gets no extra meaning. |
| LCP | featured cover on page 1 | `preload` set. Pages 2+ have no preload. |
| Data passed to client | `BlogIndexPage.tsx` | All ~115 posts are serialized into every index page (for filter and search), on all 5 pages. |
| Sitemap | `app/sitemap.ts` | /blog lastModified = newest post. /blog/page/N listed. Good. |
| Search Console | `gsc-pages-2026-11-18.csv` | /blog: 507 impressions, 1 click, average position 6.12 (3 months). It ranks; it does not get clicked. |
| Sanity fields usable for hubs | `blog-for-echopulse/schemaTypes/blog.ts` | `service` (7 controlled slugs), `icp` (buyer key), `moneyPage`, `lastChecked`, `coverText`. `getAllPosts()` does not fetch these yet. |

## Priority order (the short list)

1. P0. Server-render an entity-first intro and a byline linking /about/lakshya-soni.
2. P0. Keep every post link a real `<a href>` in server HTML on /blog and /blog/page/N. Do not regress this in the redesign.
3. P0. Add one JSON-LD graph to the index: CollectionPage + Blog + ItemList + BreadcrumbList, referencing the layout's Organization, Person and WebSite by @id only.
4. P0. Add a server-rendered "Browse by topic" section built from the `service` field, with real links to posts and one link to each service page.
5. P0. Rebuild the chips from the same controlled topic list. Stop showing 1-post Sanity categories as chips.
6. P0. Keep pagination and self-canonicals exactly as they are; give page N its own H1 suffix.
7. P1. Fix cover alt text: `coverText` when set, else empty alt.
8. P1. Meta description names Lakshya and the buyers.
9. P1. CWV: protect the LCP image on every page, stop layout shift from `?q=`, slim the client payload.
10. P2. Real topic hub URLs (/blog/topic/[service]) only for topics with 6 or more posts.

---

## 1. Title (P1, light touch)

- [ ] **Keep the page 1 title as it is:** `Blog: Content Agency Pricing and Guides | EchoPulse Media` (57 chars). It changed on 7 Dec. Changing it again inside four weeks makes the data unreadable. Re-test in January with Search Console data.
- [ ] Page N title: keep the pattern but match page 1's words so the series reads as one set:
  `Blog: Content Agency Pricing and Guides, Page 2 | EchoPulse Media` (65 chars, will truncate on mobile; acceptable for page N, which is not a landing page).
- [ ] OG and Twitter titles mirror the `<title>`. Already true; keep.

Done when: `curl -s https://<preview>/blog | grep -o '<title>[^<]*'` shows the title above, and /blog/page/2 shows the Page 2 variant.

## 2. Meta description (P1)

Current one says "written by the team". The posts' bylines and schema say Lakshya Soni. Make the hub agree with the posts.

- [ ] Page 1 description (150 chars):
  `Price guides, comparisons and how-tos on video editing, LinkedIn, websites, SEO and AI search for business owners, by Lakshya Soni of EchoPulse Media.`
- [ ] Page N description:
  `Page 2 of 5 of the EchoPulse Media blog: price guides, comparisons and how-tos on video, LinkedIn, websites, SEO and AI search, by Lakshya Soni.`
  Drop "honest comparisons" and "the systems behind founder-led content" from the current page N text. "Honest" is a claim, and the second phrase matches nothing on the page.
- [ ] OG description mirrors the meta description.

## 3. H1, intro and byline (P0)

The hub's job for answer engines is to say, in one quotable block, what this blog is, what it covers, for whom, and who writes it. Today nothing on the page says EchoPulse Media or Lakshya in body text.

- [ ] **H1 on /blog** (keep the head term, add "agency" to match the title):
  `Content agency pricing, comparisons and guides`
- [ ] **H1 on /blog/page/N:** `Content agency pricing, comparisons and guides, page 2`
  (Unique H1 per paginated URL. Avoids five pages with identical H1 and title topic.)
- [ ] **Intro paragraph, page 1 only** (52 words, server-rendered plain text, directly under the H1, not in a tooltip, tab or client component):

  > The EchoPulse Media blog publishes price guides, side-by-side comparisons and how-to guides on short-form video, LinkedIn ghostwriting, websites, SEO and AI search. It is written for business owners, coaches, founders and real estate agents. Posts are by Lakshya Soni, founder of EchoPulse Media, with 6 years in marketing and 5 in SEO.

  Check before shipping: the claim "Posts are by Lakshya Soni" matches the byline and `author` schema every post already carries (`resolveAuthor` defaults to Lakshya Soni). If any post has a different author in Sanity, change it to "Most posts are by Lakshya Soni".
- [ ] **Intro on page N:** one short line is enough: `Older posts from the EchoPulse Media blog, newest first.`
- [ ] **Byline row under the intro (page 1):** small round photo of Lakshya (same asset as /about/lakshya-soni, explicit width and height), then:
  `By Lakshya Soni, founder of EchoPulse Media` with "Lakshya Soni" as a link to `/about/lakshya-soni`.
  Then a plain freshness line in the form `115 posts. Newest: <date of newest post>.` Both values computed at render from the post list (count and newest publishedAt). Never hard-code them.
- [ ] No eyebrow label above the H1. No "Blog" kicker, no uppercase orange label.

Done when: view-source of /blog (JS off) shows the H1, the 52-word paragraph, the byline link to /about/lakshya-soni, and the count line.

## 4. Heading structure (P0)

Target outline, page 1:

```
H1  Content agency pricing, comparisons and guides
    (intro p, byline, search form: no heading, it has a <label>)
H2  Latest post
    H3  <featured post title>            (link)
H2  Browse by topic
    H3  Video editing                    (5 to 6 post links + service link)
    H3  LinkedIn ghostwriting and personal branding
    H3  Blogs, SEO and AI search
    H3  Websites and funnels
    H3  Ad creatives
    H3  Automations
H2  All posts, newest first
    H3  <card title> x 24
    (pagination nav)
```

Page N: H1 with ", page N", then `H2 All posts, newest first` and H3 cards. No featured, no topic section (or a compact one; Kai's call, but no duplicate H2 text).

- [ ] Exactly one H1 per URL.
- [ ] Featured title moves from H2 to H3 under a plain `Latest post` H2 (the "Latest" pill on the card goes away; see below).
- [ ] Card titles stay H3.
- [ ] When a filter or search is active, the list H2 may change text on the client ("Video", "Results for ..."); that is fine. The server HTML must hold `All posts, newest first`.
- [ ] Remove the `Latest · <Category>` kicker on the featured card. It is an eyebrow label. Show date and read time in the meta row instead (already there).
- [ ] Empty state: drop the emoji heading glyph, keep a plain H2.

## 5. Topics: chips, topic sections and hubs (P0 section, P2 hub URLs)

### The problem

- Chips are `<button>`s filtering in the browser. Google and AI crawlers see none of the grouping. They do see the cards, because pagination is real links, so nothing is uncrawlable today. The loss is that no page or section says "these are our video editing posts" in HTML, and no section passes link weight from the hub to a cluster and its money page.
- The chip labels come from the free-text Sanity `category`. "Guide" (59) is a format, not a topic. "Founder Brand" (13) and "Authority" (3) overlap. Many values have 1 post.
- **Are 1-post categories harmful?** Not for SEO as they stand: client-only buttons create no URLs, so there is nothing thin to index. They are harmful for readers (a chip that leads to one post is noise) and they would become harmful the moment anyone turns them into URLs: 1-post tag pages are the classic thin, near-duplicate page. So: never give a free-text category its own URL.

### The fix

- [ ] **Use one controlled topic list, built from the Sanity `service` field**, not `category`. `service` already holds controlled slugs and maps straight to money pages. Display labels and money pages:

  | `service` value | Topic label | Money page link (anchor text) |
  |---|---|---|
  | video-editing | Video editing | /services/video-editing ("video editing services") |
  | linkedin-ghostwriting | LinkedIn ghostwriting and personal branding | /services/linkedin-ghostwriting ("LinkedIn ghostwriting in your own voice") |
  | blog-production | Blogs, SEO and AI search | /services/seo-aeo ("SEO and AI search service") |
  | websites-funnels | Websites and funnels | /services/websites-funnels ("websites and funnels") |
  | ad-creatives | Ad creatives | /services/ad-creatives ("ad creative services") |
  | automations | Automations | /services/automations ("automation services") |
  | apps-software | Custom software | /services/apps-software ("custom software and apps") |

  Posts with no `service`: fall back to `resolveCategory()` mapped into these 7 labels where the match is obvious, else an `Other guides` bucket that is shown only in the "All posts" list, not as a chip or topic section.
- [ ] Add `service`, `icp`, `lastChecked` and `coverText` to the GROQ in `getAllPosts()` (or a new index-only query) and to `IndexPost`. Code change only; do not edit Sanity documents.
- [ ] **"Browse by topic" section, server-rendered on page 1:** for each topic with 3 or more posts, an H3, a one-line description (write it from the posts, no claims), the 5 or 6 most useful posts as plain `<a href>` links (rank: posts with Search Console impressions first, then newest; a static list is fine), and one text link to the money page in the table above. Topics with fewer than 3 posts are not shown as a section.
- [ ] **Chips** use the same topic list and the same 3-post threshold. They can stay client filters (fast, no reload). Render the "All" chip and keep `aria-pressed`. The count on each chip is computed, never typed.
- [ ] A second facet for format (Price guide, Comparison, How-to) is P2. Do not mix formats into the topic row.
- [ ] **Hand-off to Lakshya, not Kai:** the free-text `category` values need tidying in Sanity (merge "Founder Brand" and "Authority", retire 1-post values, set `service` on every post). The cluster map already says a refresh sets `icp`, `service` and `moneyPage`. List the posts missing `service` in the PR description so Lakshya can fix them.

### Real topic hub URLs (P2, after the redesign ships)

- [ ] Build `/blog/topic/[service]` only for topics with **6 or more** posts. Below 6, no URL.
- [ ] Each hub: unique H1 (`Video editing guides and prices`), a 40 to 60 word intro written for that topic, every post in it as links, the money page link, CollectionPage + ItemList + BreadcrumbList (Home, Blog, topic). Self-canonical. In the sitemap.
- [ ] Then the chips become `<a href="/blog/topic/...">` links (progressive enhancement may still filter in place, but the href must work with JS off).
- [ ] Do not ship hubs that are just the filtered card grid with a new title. That is a thin page. If there is no time to write the intros, do not ship the URLs.
- Why P2: the domain is young and has little authority (`ranking-diagnosis.md`). Six new thin URLs would split the little weight /blog has. The on-page topic section gets most of the benefit with zero new URLs.

## 6. Crawlability of every post link without JS (P0, regression guard)

Today this works. The redesign must keep it.

- [ ] Every card, the featured card and every topic-section link is an `<a href="/blog/<slug>">` in the server HTML. Not `onClick`, not `router.push`, not a `<div>` with a handler.
- [ ] Do not move the card list into a component that renders only after mount, inside `Suspense` with a client-only fallback, or behind a "Load more" button. If Kai wants "Load more", it must be an `<a href="/blog/page/2">` that the script may intercept.
- [ ] Do not hide cards with `display:none` until an animation runs. `noscript` already forces `[data-reveal]` visible; keep any reveal effect on that pattern.
- [ ] Pagination `<nav aria-label="Blog pages">` with `<a>` links stays. Always link first, last, previous and next.
- [ ] Anchor text on cards is the post title (it is now, because the title is inside the link). Do not wrap the whole card in a link whose accessible name becomes "Read the post".
- [ ] `?q=` and filter state never generate links that crawlers follow. No `<a href="/blog?topic=...">` while hubs do not exist.

Done when: `curl -s https://<preview>/blog | grep -o 'href="/blog/[a-z0-9-]*"' | sort -u | wc -l` returns 25 or more on page 1 (1 featured + 24 cards, plus topic links), and pages 2 to 5 together list every remaining post. A quick script that walks /blog and /blog/page/2..N with JS off must reach all ~115 slugs.

## 7. Pagination and canonical (P0, keep)

- [ ] Keep: /blog is page 1. /blog/page/N self-canonical. /blog/page/1 and /blog/page 308 to /blog. Out-of-range N returns 404. Odd forms ("02") return 404.
- [ ] Never canonical page N to /blog. Never `noindex` page N. Those pages are the crawl path to older posts.
- [ ] `rel="prev"`/`rel="next"` on the links can stay (harmless; Google no longer uses them as a signal).
- [ ] If the per-page count changes in the redesign, change `POSTS_PER_PAGE` in `components/blog/blogIndex.ts` only. Routes, sitemap and pagination all read it.
- [ ] Filtered or searched views stay on /blog with canonical /blog. No `noindex` needed because the server HTML is the unfiltered list.

## 8. Structured data (P0)

Nothing exists on /blog now. Add one `<script type="application/ld+json">` with a single `@graph`. Reference the entities the layout already defines by `@id`; do not redefine them (no second Organization, Person or WebSite node).

- [ ] Page 1 graph (values computed at render):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://echopulse.media/blog#webpage",
      "url": "https://echopulse.media/blog",
      "name": "Blog: Content Agency Pricing and Guides",
      "description": "<the meta description>",
      "inLanguage": "en",
      "isPartOf": { "@id": "https://echopulse.media/#website" },
      "about": { "@id": "https://echopulse.media/blog#blog" },
      "mainEntity": { "@id": "https://echopulse.media/blog#itemlist" },
      "breadcrumb": { "@id": "https://echopulse.media/blog#breadcrumb" },
      "dateModified": "<newest post publishedAt or lastChecked>"
    },
    {
      "@type": "Blog",
      "@id": "https://echopulse.media/blog#blog",
      "name": "EchoPulse Media blog",
      "url": "https://echopulse.media/blog",
      "description": "<first sentence of the intro>",
      "inLanguage": "en",
      "publisher": { "@id": "https://echopulse.media/#organization" },
      "author": { "@id": "https://echopulse.media/about/lakshya-soni#person" }
    },
    {
      "@type": "ItemList",
      "@id": "https://echopulse.media/blog#itemlist",
      "itemListOrder": "https://schema.org/ItemListOrderDescending",
      "numberOfItems": 25,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "url": "https://echopulse.media/blog/<slug>", "name": "<title>" }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://echopulse.media/blog#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://echopulse.media" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://echopulse.media/blog" }
      ]
    }
  ]
}
```

- [ ] ItemList holds only the posts shown in that URL's server HTML (25 on page 1, 24 on page N), in on-page order. Not all 115. Not full `BlogPosting` objects: the posts carry their own BlogPosting, and copying it here duplicates it.
- [ ] Page N: `@id`s use the page URL (`https://echopulse.media/blog/page/2#webpage`, `#itemlist`, `#breadcrumb`), the ItemList positions restart at 1, BreadcrumbList is Home, Blog, `Page 2` (item = page URL). Keep the Blog node's `@id` as `https://echopulse.media/blog#blog` on every page (it is one blog).
- [ ] `author` on the Blog node only if section 3's check confirms every post is by Lakshya. Otherwise drop `author` and keep `publisher`.
- [ ] Escape `<` as the layout does (`.replace(/</g, '\\u003c')`).
- [ ] Do not add FAQPage, Review, AggregateRating or `SiteNavigationElement` here.
- Honest expectation: none of this produces a rich result for a blog hub. It gives Google and AI crawlers a clean, machine-readable statement of what the page is, who publishes it and which URLs it lists. That is the reason to do it.

Done when: Rich Results Test and validator.schema.org show one CollectionPage, one Blog, one ItemList, one BreadcrumbList, zero errors, and no second Organization or Person node with a different @id.

## 9. Author entity (P0)

- [ ] Byline in section 3 links `/about/lakshya-soni` with a plain `<a>`. Anchor text "Lakshya Soni".
- [ ] Use the same photo file as the About page so image search ties face to name.
- [ ] Bio facts allowed on this page: founder of EchoPulse Media, 6 years in marketing, 5 in SEO. Nothing else unless it is on /about/lakshya-soni already and verified.
- [ ] Cards do not need a per-card author line (every post shares one author, so it adds noise). If the design shows one, it must be text, not only a photo.
- [ ] No `rel="author"` (dead signal), no `Person` node in the index JSON-LD (it exists in the layout).

## 10. Dates and freshness (P1)

- [ ] Keep `<time dateTime="<ISO>">` on every card and the featured post.
- [ ] Show `Updated <date>` instead of the published date when `lastChecked` is later than `publishedAt` by the same rule the post page uses (`app/blog/[slug]/page.tsx`, `showUpdated`). Reuse that logic; do not invent a second rule. Never use `_updatedAt`.
- [ ] The "115 posts. Newest: <date>." line in section 3 is the page-level freshness signal. Server-rendered, computed.
- [ ] Do not add "Updated today" or any date that changes on every render. Google treats that as noise and it erodes trust.
- [ ] Sitemap lastModified for /blog already uses the newest post. Keep. Page N should use the newest `lastModified` among its own posts (`app/sitemap.ts` already does this; keep it).

## 11. Internal links to money pages (P0 with the topic section)

- [ ] One text link per topic section to its service page (table in section 5). Descriptive anchors as listed. No "click here", no "Learn more", no repeated identical anchor to two different URLs.
- [ ] One short block before the footer, in plain sentences (P1):

  > Want this done for you? EchoPulse Media makes the videos, posts, blogs and website, and gets you found on Google and in AI answers. See [what we do](/services) and [pricing](/pricing), or [get 2 free edits](/free-edits) of footage you already have.

  One next step is the primary button: `Get 2 free edits` (/free-edits). Keep the others as text links.
- [ ] One proof link, plain text, under the topic section or in the block above (P1):
  `See how MagicBNB went from 5.8 to 4,803 average daily Google impressions` linking `/case-studies/magicbnb-seo-aeo`. Do not add "typical" or "guaranteed" wording. If space allows add the note "One client, not a typical result."
- [ ] Do not add Whites and Brights savings figures here; the $3,400 estimate needs its context ("by EchoPulse's estimate with the client") and fits a case study, not a hub.
- [ ] Links use relative paths (`/services/video-editing`), plain `<a>`, no `?from=` tracking params in the href. Use `data-track-location` for analytics, as the rest of the site does.
- [ ] Note for the PR: /services/personal-branding and /youtube-video-editing 404 on the live site until this branch deploys. They are fine to link from the branch.

## 12. Image alt text (P1)

- [ ] Cover images on cards and the featured post: `alt={post.coverText}` when `coverText` is set (it is the text printed on the cover, so it describes the image exactly). Otherwise `alt=""`. The title is already the link text; repeating it as alt makes screen readers read it twice and tells Google nothing new.
- [ ] Byline photo: `alt="Lakshya Soni"`.
- [ ] Decorative icons keep `aria-hidden="true"` (they do now).
- [ ] No keyword-stuffed alt text.

## 13. Core Web Vitals risks (P1)

**LCP**
- [ ] Page 1: the featured cover stays the LCP candidate with `preload` (Next 16 `Image` prop) and a correct `sizes`. If the redesign moves the featured card below the fold on mobile (for example under a tall topic section), then move `preload` to whatever image is first in the mobile viewport, or let the H1 be the LCP. Test on a 360px viewport.
- [ ] Pages 2+: no featured card, so the first card image is the likely LCP. Give the first card (or first row on desktop) `preload` and do not lazy-load it. All other covers stay `loading="lazy"`.
- [ ] Keep `width`/`height` (or `fill` inside a fixed aspect-ratio box) on every cover, including the raw `<img>` fallback. Covers are 1200x630.
- [ ] Byline photo: fixed width and height, `loading="lazy"` is fine if it sits below the H1 (it is small).

**CLS**
- [ ] `?q=` is applied after mount, which swaps the grid on load for shared search links. Reserve the grid's height or show the server list unchanged until the user types; at minimum keep the section head and first row in place.
- [ ] The "More topics" disclosure pushes content down only after a click. That is input-driven, so it does not count against CLS. Keep it click-driven, not hover or auto-open.
- [ ] Fonts: no layout change between fallback and Inter. Use `next/font` metrics or `size-adjust` if the redesign adds a display font.
- [ ] No banner, sticky bar or email capture injected above the list after load.

**INP and weight**
- [ ] Every index page ships all ~115 posts (title, excerpt, image URL, dates) in the RSC payload for the search box. On five pages that is repeated weight. P2 option: ship the search index as a static JSON fetched on first focus of the search box, so the page HTML holds only the posts it shows. Do not do this if it delays first paint of the cards.
- [ ] Search runs on each keystroke over 115 docs. Fine today; keep it under a `useDeferredValue` or debounce if the redesign adds heavier highlighting.

Done when: Lighthouse mobile on /blog and /blog/page/3 shows LCP under 2.5 s, CLS under 0.1, and the LCP element is the image you intended.

## 14. What AI answer engines need from this hub (P0 items are already above)

ChatGPT search, Perplexity and Google AI Overviews read the server HTML (most AI crawlers do not run JS) and pick sources that state facts plainly. For a hub page that means:

- [ ] **A self-contained summary block** they can quote: the 52-word intro in section 3. It names the publisher, the topics, the audience and the author in full sentences. No pronouns that depend on earlier text.
- [ ] **Every post title and a one-sentence excerpt in HTML.** The excerpt is what an engine reads to decide whether a post answers a question. Show the excerpt on cards (at least on page 1 and in topic sections). If the design hides excerpts on mobile, hide them with CSS only, never by not rendering them.
- [ ] **Topic groupings in HTML with plain-language H3s** (section 5), so an engine asked "who writes about LinkedIn ghostwriting prices" can see the cluster.
- [ ] **Entity links:** byline to /about/lakshya-soni, and the JSON-LD `publisher` and `author` @ids that tie the hub to the same Organization and Person the posts and llms.txt use.
- [ ] **Dates visible as text**, not only in schema.
- [ ] **Nothing important inside images, carousels, tabs that load on click, or canvas.**
- [ ] Out of Kai's scope, for Lakshya: the `llms.txt` Blog line ("pricing guides, comparisons and how-tos") is fine. The bigger AEO limit is off-site: Bing Webmaster Tools submission, which feeds ChatGPT search and Copilot, is still open per `ranking-diagnosis.md`. No on-page change fixes that.

## 15. Do not do

- Do not change the /blog title again this month.
- Do not create URLs for categories, tags or filters in this pass.
- Do not canonical or noindex /blog/page/N.
- Do not add a second Organization, Person or WebSite schema node.
- Do not put invented numbers in copy (reader counts, "trusted by", post view counts).
- Do not use em dashes or en dashes in any visible copy or alt text.
- Do not add eyebrow labels (the featured card's "Latest" kicker goes).
- Do not render cards only on the client.

## Acceptance checklist for the PR

- [ ] JS off: /blog shows H1, intro, byline link, topic section with links, 25 post links, pagination.
- [ ] JS off: walking /blog/page/2..N reaches every published post slug.
- [ ] One H1 per URL; page N H1 ends ", page N".
- [ ] JSON-LD: CollectionPage, Blog, ItemList (this page's posts only), BreadcrumbList; validates; no duplicate entity nodes.
- [ ] Canonicals: /blog to /blog; /blog/page/N to itself. /blog/page/1 308s.
- [ ] Topic list from `service`, threshold 3 for chips and sections; no 1-post chips.
- [ ] Each topic section links its service page with the listed anchor.
- [ ] Cover alt = `coverText` or empty.
- [ ] LCP image preloaded on page 1 and page N; CLS under 0.1 on mobile.
- [ ] `grep -P '[\x{2013}\x{2014}]'` over changed copy returns nothing.
- [ ] PR description lists posts with no `service` value, for Lakshya to fix in Sanity.
