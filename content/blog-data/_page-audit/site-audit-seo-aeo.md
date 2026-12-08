# Site audit: SEO and AEO, page by page

Author: Dr. Sana Iqbal, head of search. Written 8 December 2026. Read-only: no code, Sanity or external account was touched. Branch `feat/work-grid`, judged on the production build at http://localhost:3500. The live site (older deploy) was used only to compare.

This audit builds on the six audits already in this folder. It does not repeat them. Where an earlier finding still stands on the branch, it is listed in one line with the file name so the owner can find the detail.

- `ranking-diagnosis.md` (Tom): authority, intent mismatch, cannibal fixes, off-site list. Still correct.
- `brand-serp.md` (Elena): titles, meta, Organization and WebSite schema, sitelinks. Mostly shipped on the branch.
- `seo-aeo.md` and `cro-copy.md`: /free-audit, /youtube-video-editing, /coaches/course-video-editing in depth.
- `blog-index-seo.md`: the /blog redesign spec. I only check it is not broken.
- `growth-priorities.md` (Maya): proof strip, quotes, follow-up emails.

---

## 0. Method and limits

- **Crawl.** Every URL in the branch sitemap (176) plus /book, /booked, /onboard, /pricing-matrix, /blog/page/2 to 5 and old URLs from Search Console, fetched with curl and parsed for status, title, meta, canonical, robots, H1 and H2, JSON-LD types and duplicate `@id`s, body links, images and visible copy. 180 pages in all.
- **Search Console.** `gsc-pages-2026-11-18.csv` (3 months to 18 Nov 2026, page level) and the four filtered query exports of 25 Nov 2026 (buyer, price, questions, prompts). There is still **no unfiltered query export and no page plus query export**, so I cannot prove which URL earns which query. Every cannibal call below says so.
- **Core Web Vitals.** Lab only. Playwright with Chromium on a 390 x 844 phone viewport, 4x CPU slowdown, about 1.6 Mbps and 150 ms latency, against localhost. These numbers rank pages against each other. They are not field data, and there is no CrUX data for a site this small.
- **Live comparison.** curl of https://echopulse.media for titles, redirects and bot access. GPTBot, PerplexityBot and bingbot user agents all got 200 from the live site today.
- **Not checked.** Real Google SERPs and AI answers (no Semrush units, and WebSearch is not Google). Backlinks. Mobile usability in Search Console.

### Copy rules used for every proposal below

No em or en dashes. No invented numbers, clients or quotes. Facts used: MagicBNB 5.8 to 4,803 daily Google impressions; Whites and Brights over $3,400 saved by EchoPulse's estimate with the client; Lakshya 6 years in marketing and 5 in SEO; edited for 200+ Canadian real estate agents at a media company (that company's clients); founded 2025. Prices only from `lib/pricing.ts`: Free sample, Pilot $299, Presence Engine $399 a month, Growth $1,997 a month, YouTube Channel $997 a month, Course Sprint $1,997 fixed ($1,497 founding). "Lakshya", never "he". No eyebrow labels. Free tactics only. No Google Business Profile changes.

---

## 1. What is working sitewide (protect all of this)

| Asset | Evidence | Why it matters |
|---|---|---|
| Homepage ranks for the brand | `/` 3,386 impressions, position 5.92, CTR 1.74%; `www` 270 at 5.14 and `http` 120 at 15.71 now 308 to `https://echopulse.media/` (checked live) | The variants consolidate into one URL. Do not change the homepage URL, canonical or title wording again inside the next 8 weeks. |
| The blog earns almost every non-brand impression | 115 posts, median 2,740 words, all `BlogPosting` with a Person author `@id`, 99 of 115 with `FAQPage`, all self-canonical, all `index, follow`, no duplicate titles | This is the site's ranking engine. No slug changes, no mass rewrites. |
| Page 1 price guides | real-estate-video-editing-cost 401 at 7.59 (CTR 1.75%); short-form-video-editing-cost-per-video 329 at 6.51; video-editing-retainer-cost-per-month 348 at 7.93; real-estate-social-media-marketing-cost 258 at 5.42; course-platform-pricing-compared-2026 413 at 6.69 | These are the posts most likely to move into the top 3 as authority grows. Edits should only add, never remove. |
| Old URLs redirect correctly | /blogs/* , /blog/what-is-echopulse-media-..., /order, /blog/magicbnb-seo-aeo-case-study-2026, merged posts: all 308 to a live, relevant page | Keeps the equity from the 2025 and early 2026 URLs that still show in Search Console. Keep `lib/redirects.ts` as it is. |
| Robots and AI crawlers | `robots.txt` allows `*` with `Disallow: /api/`, names every major AI crawler, does not block `/_next/`, points to the sitemap and llms.txt | Correct and well documented. Do not add a `/_next/` block. |
| Entity schema | One Organization (`#organization`) with `alternateName`, `disambiguatingDescription`, `foundingDate` 2025, Bhopal address, `founder` pointing at one Person (`/about/lakshya-soni#person`) whose description carries the verified facts; WebSite with the same names | The duplicate Person `@id` flagged on 6 Dec is fixed. India is deliberately not in `areaServed` (comment in `app/layout.tsx`, a 51% low-value click share). Keep it out. |
| Canonicals | 176 of 176 sitemap URLs self-canonical; /founders/personal-branding canonicalises to /services/personal-branding and is out of the sitemap | Correct. |
| Private pages | /pricing-matrix, /booked, /onboard are `noindex, nofollow` and not disallowed, so Google can see the noindex | Correct. |
| Case studies built for citation | MagicBNB case study has `Article` plus `Dataset`, a "Cite this case study" block, "How was this measured?" and "What is still not working?" sections | This is the best AEO page on the site. Copy its pattern, do not trim it. |
| Compare pages | Two dated 12-provider comparisons with `ItemList`, method sections and "Where EchoPulse fits" written honestly | Exactly the page type AI answers lift for "best X" and "X pricing" prompts. |
| CLS | Every page measured at 0.057 or lower | No layout shift work needed. |

---

## 2. Page by page

Format for each page or template: **Working** (protect), **Wrong**, **Fix**, then **Impact / Effort / Risk**.

### 2.1 Home `/`

**Working.** Title `EchoPulse Media | Content, Video, SEO and Website Studio` (56) and entity-first meta (149) shipped from `brand-serp.md`. 3,386 impressions at 5.92. FAQPage, Organization, WebSite. Proof card in hero (MagicBNB 5.8 to 4,803).

**Wrong.**
1. The H1 "You run the business. We run the content." and the first paragraph never say "EchoPulse Media". When Google rewrites the snippet, or an AI tool summarises the page, there is no entity sentence to lift.
2. The hero promises "3h reply window every workday" with no plan named. In the house rules that is a Presence Engine promise only, not Growth.
3. 84 `<video>` elements and 1,732 DOM nodes. Lab TBT 772 ms with 4x CPU slowdown, the worst on the site. That is an INP risk on mid-range phones.
4. Nav "FAQ" goes to `/#faq`, so the real /faq page gets only 9 body links sitewide.
5. The nav "Book a free 15-minute call" is a `<button>`, not a link. The /book page gets only 10 body links from the whole site.

**Fix.**
1. Add one line directly under the H1 (visible text, not a label): "EchoPulse Media is a content, website and search studio founded in 2025 by Lakshya Soni in Bhopal, India." Keep the H1 as it is.
2. Change the hero chip to "Replies within 3 hours on Presence Engine" or drop it.
3. Render the "Work we've shipped" rail with poster images and mount `<video>` only on tap or when the card is in view. Cap first render at 8 cards.
4. Point nav FAQ to `/faq`. Keep the homepage FAQ section and its anchor for in-page use.
5. Make the nav CTA an `<a href="/book">` that opens the modal with JavaScript, so crawlers and no-JS users get a real link.

**Impact / Effort / Risk.** 1: M / S / none. 2: L / S / none. 3: M / M / none. 4: L / S / low. 5: L / S / none.

### 2.2 Services hub `/services`

**Working.** `Services | EchoPulse Media` (26) for sitelinks, `CollectionPage` plus `ItemList` plus FAQPage plus BreadcrumbList, 2,708 words, H2 "What does EchoPulse Media do?" (a quotable definition). 130 body links in, 119 from blog posts.

**Wrong.** Nothing material. "his work on the business" in the Whites and Brights disclosure refers to Shaurya; llms.txt already says "Shaurya's work". Use the same words.

**Fix.** Change to "in recognition of Shaurya's work on the business" wherever the disclosure appears (services hub, service pages, case studies). One shared string.

**Impact / Effort / Risk.** L / S / none.

### 2.3 Service template `/services/[slug]` (9 pages)

**Working.** Each has a keyword-led title and H1 (de-cannibalised on 7 Dec), Service, Offer, FAQPage and BreadcrumbList, 2,000 to 2,600 words, a "What it costs" section with prices from `lib/pricing.ts`, a "Guides on ..." block that links the right blog posts. GSC on the live (older) titles: apps-software 130 at 8.48, video-editing 50 at 13.18, automations 44 at 10.36, blog-production 26 at 13.35, ad-creatives 20 at 12.75, linkedin-ghostwriting 15 at 11.93, websites-funnels 12 at 14.25.

**Wrong.**
1. **The first text after the H1 is UI fragments, not a sentence.** On /services/seo-aeo the visible text after the H1 is "Book a free 15-minute call ... Auditing Publishing Reviewing Reviewed What we do Audit your site ...". An AI engine or a Google passage ranker looking for "what is EchoPulse's SEO service" finds no self-contained answer near the top. The niche pages do this well ("EchoPulse edits a real estate agent's phone footage into ...") and the service pages do not.
2. Title suffix is "| EchoPulse", not "| EchoPulse Media" (brand inconsistency, low).
3. /services/apps-software gets 0 body links from blog posts; /services/personal-branding 8; /services/seo-aeo 6.
4. /services/personal-branding still links the canonicalised /founders/personal-branding in "The same service, set up for your industry".
5. The live titles are still the old "... Services for Founders" set. Only a deploy fixes that.

**Fix.**
1. Add a two-sentence answer paragraph directly under each H1, as plain `<p>`. Exact text:
   - video-editing: "EchoPulse Media edits short-form video (Reels, TikTok, Shorts), long-form YouTube and podcast episodes for founders, coaches and real estate agents. Short-form edits come back within 48 hours, and you can start with 2 free edits before any plan."
   - seo-aeo: "EchoPulse Media makes a business easy for Google and AI tools such as ChatGPT, Perplexity and Gemini to find and quote, with clear pages, structured data and sourced blogs. Presence Engine at $399 a month covers the basics with 2 SEO blogs a month; Growth at $1,997 a month adds 12 blogs a month and a month-one AI search audit."
   - blog-production: "EchoPulse Media writes sourced long-form blogs of 1,500 to 2,500 words, edited by a person, to rank on Google and be quoted in AI answers. The $299 Pilot includes 1 blog, Presence Engine includes 2 a month and Growth includes 12 a month."
   - linkedin-ghostwriting: "EchoPulse Media writes LinkedIn posts and carousels in your own voice, from your recorded words, and you approve every post before it goes out. Work starts with the $299 Pilot."
   - websites-funnels: "EchoPulse Media builds fast websites, landing pages and sales funnels with the copy included. You own the code and the domain, and the price and delivery date are agreed in writing before work starts."
   - automations: "EchoPulse Media sets up DM flows, lead routing, CRM and email automations on Make, ManyChat or Zapier, so leads get a reply and a booking link without you. Work starts with an audit from $299."
   - apps-software: "EchoPulse Media builds web apps, internal tools, CRMs and client portals in Next.js, React and TypeScript at a fixed price agreed in writing, with the code in your GitHub. Work starts with the $299 Build Blueprint."
   - ad-creatives: "EchoPulse Media makes static and video ads for Meta, TikTok, YouTube and Google. Growth at $1,997 a month includes 6 a month, 4 static and 2 video, for businesses that run ads."
   - personal-branding: "EchoPulse Media runs personal branding for founders and business owners: profile and positioning, then LinkedIn posts and short videos in your own voice, made and posted for you. Start with 2 free edits or the $299 Pilot."
2. Change the fallback suffix in `app/services/[slug]/page.tsx` to "| EchoPulse Media" only where the full title stays at 60 characters or fewer. Do it in the same deploy as the title changes already queued, not later, so Google sees one change.
3. Add blog body links (see section 3.3 for the list).
4. Point that link row at /services/personal-branding's sister niche pages only, never at /founders/personal-branding.

**Impact / Effort / Risk.** 1: H / S / none (adds text, removes nothing). 2: L / S / low. 3: M / S / none. 4: L / S / none.

### 2.4 Audience hubs `/[icp]` (real-estate, founders, coaches, business-owners, dtc)

**Working.** /founders 226 impressions at 4.06; /business-owners 80 at 5.36; /real-estate 73 at 8.68; /dtc 42 at 7.4; /coaches 36 at 5.0. Each has Service, Audience, FAQPage, BreadcrumbList and an H2 "What EchoPulse Media does for ..." that names the brand.

**Wrong.**
1. /founders has 226 impressions at position 4 and **0 clicks**. Its meta is 175 characters, so the price and offer are cut off on phones. /business-owners meta is 172.
2. Heavy pages: /real-estate transferred at least 3.2 MB in the lab run (17 videos), lab TBT 260 ms. Fine on desktop, slow on a phone data plan.
3. Hub images use `alt=""` on all three images. Fine if decorative; the listing reel posters are content and could carry short alts.
4. Audience hubs pass their own anchor links to the nav, so the nav on these pages has no Services, Pricing or Blog link (flagged in `brand-serp.md`, still true).

**Fix.**
1. /founders meta (139): "Done-for-you content for founders: LinkedIn posts, short videos and SEO blogs from one team, from $399 a month. Start with 2 free edits." /business-owners meta (146): "Content and websites for service businesses: short videos, posts, SEO blogs and your Google profile kept current, from $399 a month. 2 free edits first." Titles unchanged.
2. Same poster-first video pattern as the homepage.
3. Alt text such as "Listing reel edited by EchoPulse Media" on real work posters.
4. Keep the global nav on audience pages and put the anchor links in a sub-nav.

**Impact / Effort / Risk.** 1: M / S / low (meta only; titles untouched). 2: M / M / none. 3: L / S / none. 4: L / S / none.

### 2.5 Niche template `/[icp]/[service]` (12 indexable plus 1 canonicalised)

**Working.** 1,080 to 1,340 words each, an answer-first first sentence, "When this is not a fit", an FAQ for that buyer, WebPage, Service, FAQPage, BreadcrumbList. The canonical fix on /founders/personal-branding is correct.

**Wrong.**
1. No Search Console data yet on any of them (they are in the export only as hubs). Templated pages next to stronger service pages can read as doorways.
2. /founders/linkedin-ghostwriting, /founders/video-editing and /founders link to /founders/personal-branding, a canonicalised URL.
3. Title suffix "| EchoPulse".

**Fix.**
1. Do not add more niche pages until these earn impressions (agree with `ranking-diagnosis.md`). Give each page one fact the service page does not have, for example the real estate page's founder background line: "Before EchoPulse, Lakshya Soni edited listing tours, agent brand videos and ads for more than 200 Canadian real estate agents at a media company. Those agents were that company's clients."
2. Repoint those links to /services/personal-branding (`lib/nicheServiceData.ts`).
3. As 2.3 item 2, in the same deploy.

**Impact / Effort / Risk.** 1: M / M / none. 2: L / S / none. 3: L / S / low.

### 2.6 `/pricing`

**Working.** Title `Pricing | EchoPulse Media`, meta with every price from the template, `OfferCatalog` plus Offers, FAQPage, BreadcrumbList, H2 "How much does EchoPulse Media cost?" (the exact prompt shape), "What other studios charge" (comparison), "What is not included". 165 body links in.

**Wrong.** Nothing material for SEO. The live title still reads "EchoPulse Media Pricing: $299 Pilot, $399 or $1,997 a Month". The branch title is shorter and better for a sitelink but loses the price for the "echopulse pricing" query. The meta now carries the prices, so this is fine.

**Fix.** Directly under the H1, one answer sentence an AI can quote whole: "EchoPulse Media costs $399 a month for Presence Engine or $1,997 a month for Growth, both month to month, and you can start with 2 free edits or the $299 Pilot." Check it against the current lede and replace only if the lede does not already say this in one sentence.

**Impact / Effort / Risk.** M / S / none.

### 2.7 `/pilot`, `/free-edits`, `/book` (conversion pages)

**Working.** All indexable, self-canonical, clear H1s. /pilot has Service, Offer, FAQPage and BreadcrumbList. /free-edits has `CommunicateAction`.

**Wrong.**
1. /book meta: "Tell him how your business runs and get the first three things he would fix." Steps: "He looks at your site ...". House rule is "Lakshya". The same "He looks at" text is on /faq.
2. /book and /free-edits have no BreadcrumbList; /book has no WebPage node.
3. /free-edits is 320 words, /book 310, /pilot 532. Fine for conversion, but /pilot has no proof at all (flagged by Maya).

**Fix.**
1. /book meta (150): "Book a free 15-minute call with Lakshya Soni, founder of EchoPulse Media. Tell Lakshya how your business runs and get the first three things to fix." Step text: "Lakshya looks at your site and your last few posts before the call."
2. Add BreadcrumbList (Home > Book a call; Home > Get 2 free edits) and a WebPage node to both.
3. Add one proof line to /pilot: "MagicBNB: average daily Google impressions went from 5.8 to 4,803 in seven months. One client, not a typical result." with a link to the case study.

**Impact / Effort / Risk.** 1: L / S / none. 2: L / S / none. 3: M / S / none.

### 2.8 `/free-audit`

**Working.** Built on the branch to the `seo-aeo.md` spec: the "What is an AI search audit, or a GEO audit?", DIY steps and "tool or a person" sections are now live on the branch, with FAQPage, Service, BusinessAudience, BreadcrumbList. 141 body links in. 404 on the live site, so no rankings to protect.

**Wrong.**
1. The offer still has two names: the title and H1 say "Free digital presence audit"; /services/seo-aeo, the homepage hero ("See what ChatGPT says about your business") and the FAQ call it a "free AI visibility audit". The `seo-aeo.md` recommendation to pick one name is not done.
2. 473 internal links across the site carry `?from=...` parameters, most of them to /free-audit. The canonical consolidates them, but each is a separate crawl URL.

**Fix.**
1. One name everywhere: "Free AI visibility audit", with "digital presence audit" kept as the descriptor in the first paragraph and `alternateName`. Title (58): "Free AI Visibility Audit, Done by a Person | EchoPulse Media". H1: "Free AI visibility audit for your business, done by Lakshya, not a tool." This page is not live yet, so the change carries no ranking risk if it ships with the deploy.
2. Move the source tag to a `data-track-location` attribute and keep hrefs clean.

**Impact / Effort / Risk.** 1: M / S / none (page not yet indexed). 2: M / M / none.

### 2.9 `/work`

**Working.** `Our Work | EchoPulse Media`, CollectionPage plus ItemList plus VideoObject with name, description, thumbnailUrl, uploadDate and contentUrl (valid for video rich results). 145 body links in.

**Wrong.**
1. 376 words, no H2 at all, no BreadcrumbList.
2. Lab LCP 5.96 s on a throttled phone, the slowest page measured. The LCP element is a grid image.
3. "Move your mouse to explore" and "Swipe to explore" are both in the HTML, so a text-only reader sees instructions, not content.

**Fix.**
1. Add BreadcrumbList (Home > Work), one intro paragraph ("48 video edits by EchoPulse Media: listing reels, founder videos, podcast clips, YouTube long-form and brand films. Each one plays on this page."), and a visually hidden or small H2 per category (Talking head, Podcast clips, Long form, Real estate) that matches the filters.
2. Preload and `fetchPriority="high"` the first visible poster, serve posters as small WebP or AVIF, lazy-load the rest.
3. Render only the instruction that matches the device.

**Impact / Effort / Risk.** 1: L / S / none. 2: M / M / none. 3: L / S / none.

### 2.10 `/case-studies` and each case study

**Working.** `/case-studies` 23 impressions at 4.74. MagicBNB case study 21 at 11.05, with `Article` plus `Dataset` and the full method. Whites and Brights system and app studies with `Article`, disclosures and data sources. Every case study has "How was this measured?" and "When is this approach the wrong one?". The old blog URL for MagicBNB 308s to the case study.

**Wrong.**
1. **Proof set.** /case-studies shows four cards plus the founder story: MagicBNB, Whites and Brights (two), Working With God and "Lakshya Soni". The house proof rule allows only MagicBNB and Whites and Brights. Working With God has been flagged in three audits and is still live on the branch with a named client and a $599 figure. llms.txt says "five case studies".
2. /case-studies/founder-200-real-estate-agents names "RE/MAX" in its facts table. RE/MAX is on the never-write list. It also uses "he" seven times ("What did he edit for those agents?", meta "What he saw").
3. Whites and Brights pages: "Tell Lakshya how your business runs today; he will tell you what he would build first." and "with his partner Shaurya".
4. The MagicBNB title is 69 characters and will truncate.

**Fix.**
1. Lakshya confirms Working With God in writing as a real, approved client, or it comes off /case-studies, the sitemap, llms.txt and /faq. Until then, do not add it to any new page. Keep the founder story labelled as background, not a client result.
2. Remove the brokerage name. Replace with "Agents at large Canadian brokerages". H2 "What did Lakshya edit for those agents?". Meta (151): "Before EchoPulse, Lakshya Soni edited listing tours, agent brand videos and ads for 200+ Canadian real estate agents. What Lakshya saw, and what changed."
3. "Tell Lakshya how your business runs today, and Lakshya will tell you what to build first." and "with Lakshya's partner Shaurya".
4. MagicBNB title (58): "MagicBNB Case Study: 5.8 to 4,803 Impressions a Day | EchoPulse". Or keep the full brand and drop "Case Study:". Low priority, low risk (21 impressions).

**Impact / Effort / Risk.** 1: H (trust and AI accuracy) / S / none. 2: M / S / none. 3: L / S / none. 4: L / S / low.

### 2.11 `/about`

**Working.** 386 impressions at 3.96, CTR 0.78% (live). Title "About EchoPulse Media, a Content and Website Studio", AboutPage, BreadcrumbList, an entity sentence in the first paragraph ("EchoPulse Media is a growth partner for founders and businesses, founded in 2025 by Lakshya Soni and based in Bhopal, India."). The same title is live, so this page is stable.

**Wrong.** Only 3 body links point to /about. It is the one "who" page that already ranks at position 4, yet the footer and bylines send people to /about/lakshya-soni and /what-is-echopulse-media instead. 604 words.

**Fix.** Do not change the title or URL. Add "Lakshya has 6 years in marketing and 5 in SEO." to the founder block, and link /about/lakshya-soni and /what-is-echopulse-media from the body (both, with those exact page names as anchors).

**Impact / Effort / Risk.** M / S / none.

### 2.12 `/about/lakshya-soni` (the E-E-A-T page)

**Working.** `Lakshya Soni, Founder of EchoPulse Media`, ProfilePage, the canonical Person node, "Not to be confused with" for the namesake, the MagicBNB monthly table. 28 body links in, plus every blog byline.

**Wrong.**
1. **"He" nine times** on the page that defines who Lakshya is: "He is an engineer and developer ...", "What he does himself", "where he edited listing tours", H2s "What his writing did for MagicBNB" and "What he writes about".
2. **The two strongest experience facts are missing from the visible page.** "6 years in marketing and 5 in SEO" appears only in the JSON-LD description and on /free-audit and /blog. Google and AI tools weigh visible text over schema.
3. 588 words. A second Person node on the page restates the `@id` with fewer fields (consistent, but redundant).

**Fix.**
1. Opening paragraph, exact text: "Lakshya Soni is the founder and owner of EchoPulse Media, a growth partner for founders and businesses based in Bhopal, India. Lakshya has 6 years in marketing and 5 in SEO, and is an engineer and developer who also edits video and writes, so the same person builds the website, cuts the videos and writes the articles." H2s: "What Lakshya's writing did for MagicBNB", "What Lakshya writes about". Facts table row: "What Lakshya does: engineering and web development (sites, dashboards and tools), video editing, long-form writing and SEO, and growing social media accounts."
2. Add a facts row "Experience: 6 years in marketing, 5 in SEO".
3. Remove the second, thinner Person node so the page carries one definition.

**Impact / Effort / Risk.** 1 and 2: H / S / none. 3: L / S / none.

### 2.13 `/what-is-echopulse-media`

**Working.** The entity page: "What is EchoPulse Media?" H1, Key facts table, "Not to be confused with" list, "How to verify EchoPulse Media" (public checks), AboutPage, FAQPage, `SpeakableSpecification`, BreadcrumbList. Old /blogs/what-is-echopulse-media URLs (109 plus 30 impressions at 4.7 and 9.8) 308 here.

**Wrong.**
1. "Last verified: 20 November 2026" on the page; llms.txt says "6 December 2026". AI tools that compare sources see two dates for the same facts.
2. "Three case studies you can check" counts Whites and Brights twice (system and app). Honest, but reads as padding. The "An example ..." card after it needs the same Working With God check as 2.10.
3. 0 body links from the 115 blog posts.
4. "How to start: Free digital presence audit" (offer naming, see 2.8).

**Fix.**
1. One `LAST_VERIFIED` constant used by this page, llms.txt and /faq.
2. H2 "Case studies you can check" with no number.
3. Add "Who is EchoPulse Media?" to the blog author box, linking here.
4. As 2.8.

**Impact / Effort / Risk.** 1: L / S / none. 2: L / S / none. 3: M / S / none. 4: L / S / none.

### 2.14 `/faq`

**Working.** Title `EchoPulse Media FAQ`, FAQPage, BreadcrumbList, grouped H2s (Pricing, The free sample and the Pilot, How the work happens, Who we are, Results). Answers name the brand and say what is not claimed.

**Wrong.**
1. "He looks at your site ... he would fix ... him then".
2. Only 9 body links in; the nav sends FAQ clicks to `/#faq`.
3. The same question "How much does a content agency cost per month?" with the same answer sits in FAQPage on both / and /faq. Google will pick one; AI tools see duplicates.

**Fix.** 1: "Lakshya looks at your site ...". 2: nav to /faq (see 2.1). 3: keep the full answer on /faq; on the homepage shorten to two sentences and link "See every pricing question".

**Impact / Effort / Risk.** L / S / none.

### 2.15 `/blog` index (SEO requirements only)

**Working on the branch.** Title `Blog: Content Agency Pricing and Guides | EchoPulse Media`, self-canonical, Blog plus CollectionPage plus ItemList plus BreadcrumbList (the missing breadcrumb from `brand-serp.md` is now there), 54 crawlable post links in plain `<a href>` on page 1, an intro naming Lakshya ("6 years in marketing, 5 in SEO"). /blog 507 impressions at 6.12. Pagination /blog/page/2 to 5 self-canonical with unique titles and H1s; /blog/page/1 308s to /blog; /blog/page/9 returns 404.

**Must survive the redesign** (from `blog-index-seo.md`, checked today): every post reachable by a plain link without JavaScript; pagination self-canonical, not canonicalised to page 1; the title string above unchanged; ItemList and BreadcrumbList; the author line with the two experience facts; topic sections that link the matching service page. The redesign agent should run the acceptance checklist at the end of `blog-index-seo.md` before merge.

**Impact / Effort / Risk of breaking any of these.** H / n/a / med. This is the one place on the site where a visual change can cost rankings.

### 2.16 Blog post template `/blog/[slug]` (115 posts)

**Working.** See section 1. Every post has BlogPosting, BreadcrumbList, a Person author with `@id`, 99 have FAQPage, all self-canonical.

**Wrong.**
1. **An unverified client story.** /blog/real-estate-marketing-budget-2026 has a section "A real example: $900 a month, redirected": "An agent in Ontario came to EchoPulse spending about $1,100 a month ... He had closed nine deals in twelve months ...". This is a client result that is not MagicBNB or Whites and Brights. If it is a composite or hypothetical, it breaks the no-invented-results rule; if real, it is an unapproved client claim. Either way an AI tool can quote it as an EchoPulse result.
2. /blog/mistakes-coaches-make-with-their-website-2026 has H2s "Why I rebuilt his website before I ever spoke to him" and "He pushed back on my claim, and he was right". If this is Working With God, it depends on the same approval as 2.10.
3. 16 posts have no FAQPage: why-founders-get-brand-positioning-wrong-2026, batch-production-blueprint-b2b-video-content-system-2026, how-to-build-thought-leadership-system-high-ticket-clients-2026, the-visual-engineering-of-retention-how-we-edit-for-the-2025-algorithm, how-to-sell-online-course-2026-five-pillar-model, posting-content-vs-digital-presence, the-death-of-the-funnel-..., community-manager-cost-for-coaches, cost-per-lead-coaching-business-2026, discovery-call-conversion-rate-coaches, how-to-build-ai-content-pipeline-measurable-roi-2026, every-sales-funnel-explained-2026-coaching-edition, how-many-followers-to-sell-coaching-program, real-estate-marketing-budget-2026, what-to-automate-first-small-business, what-to-prepare-before-website-redesign.
4. /blog/what-to-automate-first-small-business title is 67 characters.
5. The blog's restated Organization node uses `logo-512.png`; the layout uses `echopulse-media-logo.png`. Same entity, two logos.

**Fix.**
1. Lakshya confirms the Ontario agent story with written permission, or the section is rewritten as a clearly labelled worked example with no client: "Worked example (not a client): an agent spending $1,100 a month ..." and every "came to EchoPulse" and "We changed" removed. Do the same check on any post that says "came to EchoPulse" or "a client of ours".
2. As 2.10.
3. Add a 3 to 5 question FAQ to each, only from answers already in the post. Low priority: FAQ rich results are limited to government and health sites, so this is for AI parsing, not SERP features.
4. "What to Automate First in a Small Business: 2026 Order" (55).
5. Use one logo URL in every Organization node.

**Impact / Effort / Risk.** 1: H (trust) / S / none. 2: M / S / none. 3: L / M / none. 4: L / S / low. 5: L / S / none.

### 2.17 Blog posts with real impressions (post-level fixes)

Positions are 3-month averages to 18 Nov 2026 (live titles).

| Post | GSC | What to keep | Wrong | Exact fix | I / E / R |
|---|---|---|---|---|---|
| best-personal-branding-agencies | 5,133 impr, 12.23, CTR 0.16%; buyer export 555 at 13.05 | Live title "10 Best Personal Branding Agencies 2026 (With Real Prices)", H1 "10 Best ..." | The branch override in `lib/seoOverrides.ts` drops the number: "Best Personal Branding Agencies 2026: Real Prices Compared". Title and H1 no longer match, and the site's biggest page gets a title change at deploy. | Keep the "10". Override title: "10 Best Personal Branding Agencies 2026, Real Prices" (52). Add a 50-word answer block under the H1 that lists the agency names already in the post and the price range already stated ($1,000 one-off to $50,000 a month). | H / S / med if the "10" is dropped, low with this fix |
| online-course-completion-rates-real-data | 808 at 9.92 | Title, the "3 percent is wrong" angle | The top query in two exports is "how do deadlines impact online course completion rates?" (210 at 7.28) and there is no H2 that asks it | Add H2 "How do deadlines affect online course completion rates?" with a 40 to 60 word answer built only from the deadline studies already cited in the post. | H / S / none |
| how-long-should-an-online-course-be | 250 at 11.94 | Title | "how long does online course take" (230 at 10.14) is about time to finish, not video length | Add H2 "How long does it take to finish an online course?" separating finished video length from learner completion time, with numbers already in the post. | M / S / none |
| video-editing-turnaround-time | 697 at 8.35 | Title, published turnaround table | First H2 "Can you get a video edited today?" answers a narrower question | Add a 2-sentence answer under the H1: "Most video editing services publish 1 to 3 business days for short-form edits, and the real range runs from same day to 5 weeks. EchoPulse Media publishes 48 hours for short-form edits." (both figures already in the post and meta) | M / S / none |
| best-content-agency-for-startups-2026 | 547 at 5.04, **0 clicks** | Position | Title says "What to Look For", H1 says "10 Compared by Price", meta says "We checked 9". Three counts and angles for one page; at position 5 with zero clicks the snippet is the problem | Count the providers, then use one number in title, H1 and meta. Title: "Best Content Agencies for Startups 2026: [N] Priced". | H / S / low |
| real-estate-video-editing-cost | 401 at 7.59, CTR 1.75% | Title with the price range | Fine | Leave. Link /real-estate/video-editing with anchor "video editing for real estate agents" if not already in body. | L / S / none |
| how-to-choose-a-personal-branding-agency | 226 at 8.53; "how to choose a personal branding agency" 98 at 7.28 | Title, H2s already match long prompts | Fine | Leave. It is the most winnable buyer query on the site. | n/a |
| ugc-creator-rates-vs-agency-cost | 530 at 42.32; "ugc rates" 136 at 58, "ugc pricing" 103 at 60.6 | Nothing at risk at these positions | Title leads with "Creator Rates", searchers type "UGC rates" and "UGC pricing" | Title: "UGC Rates and Pricing 2026: Creator vs Agency Costs" (51). H2 "What are average UGC rates in 2026?" | M / S / none |
| local-seo-ranking-factors-evidence | 679 at 57.47 | Nothing at risk | Out-ranked on a head term by big SEO publishers | Leave. Not a buyer page. | L / n/a |
| done-for-you-content-agency-explained | 203 at 38.02 | Definition angle | Competes with two cost posts (see 3.4) | See cannibalisation. | M / M / low |
| how-much-does-a-personal-branding-agency-cost | 164 at 6.79 | Title, 20 prices | Fine | Leave. | n/a |

### 2.18 `/compare/ad-creative-agencies` and `/compare/ai-search-services`

**Working.** Dated (3 Dec 2026), 12 providers each, ItemList, FAQPage, BreadcrumbList, "How we compared", "Where EchoPulse fits" with honest limits. No GSC yet (404 live).

**Wrong.**
1. "He will tell you which type ..." (ad creative) and "he would fix" (AI search).
2. /compare/ai-search-services has only 7 body links in. It is the page most likely to be cited for "AEO agency pricing" prompts.
3. Overlap with /blog/ad-creative-agency-pricing and /blog/ad-creative-subscription-published-prices (see 3.4).
4. llms.txt lists both under "Niche pages".

**Fix.** 1: "Lakshya will tell you ..." and "Lakshya would fix". 2: link it from /services/seo-aeo ("AI search services compared"), /free-audit, /blog/how-to-get-cited-by-chatgpt and /blog/local-seo-pricing-for-service-businesses. 3: section 3.4. 4: own llms.txt section "Comparisons".

**Impact / Effort / Risk.** 1: L / S / none. 2: M / S / none. 3: M / M / low. 4: L / S / none.

### 2.19 `/youtube-video-editing` and `/coaches/course-video-editing`

**Working.** Both are built to most of the `seo-aeo.md` and `cro-copy.md` spec on the branch: H1 with the audience, question H2s ("How much does YouTube editing cost per month?", "Should I use YouTube's Courses feature or a course platform?"), FAQPage, Service, BusinessAudience, BreadcrumbList, own OG images. 404 live, so nothing to protect in Google yet.

**Wrong.** Still open from the earlier spec: course page title has no "Service" ("Course Video Editing for Coaches, Plus YouTube to Course"); course page H1 has no audience; /youtube-video-editing has 10 body links in and /coaches/course-video-editing 12. 16 and 15 images with `alt=""` each; some are real work thumbnails.

**Fix.** Apply the remaining items from the "Top 5 changes per page" list at the end of `seo-aeo.md` (not repeated here). Add alts to real lesson and episode thumbnails, for example "Course lesson thumbnail edited by EchoPulse Media".

**Impact / Effort / Risk.** M / S / none.

### 2.20 `/affordable-personal-branding-for-founders` and `/done-for-you-social-media-management`

**Working.** Price-led titles ("... | $399 a Month"), "What is ...?" definition H2, "How much does ... cost?" H2 with dated published prices, FAQPage. Linked from 13 and 9 blog posts. Personal branding queries in the buyer export rank 2.4 to 4 ("top agencies for founder-led personal brand management" 2.41; "what are the best affordable personal branding services?" 3.69); one of these pages or the list post is the likely owner.

**Wrong.** No BreadcrumbList on either. Both share the same section skeleton with each other and with /services/personal-branding.

**Fix.** Add BreadcrumbList. Keep the "affordable" page as the only page with "affordable" in its title and H1 so it keeps that query family; never add "affordable" to /services/personal-branding.

**Impact / Effort / Risk.** L / S / none.

### 2.21 `/resources`, `/resources/offcut`, `/resources/offcut/extension`, `/resources/listing-video-shot-list`

**Working.** Offcut has SoftwareApplication plus FAQPage, "Honest limits", "Check the file yourself". The shot list and the extension guide have HowTo. All indexable with breadcrumbs.

**Wrong.**
1. /resources is 98 words and its H1 is "Free resources" with no H2s: the resource cards are not headings.
2. /resources/offcut has 2 body links in. A free tool is the most linkable asset on the site and it is almost orphaned internally.
3. /resources/listing-video-shot-list (24 shots) and /blog/listing-video-shot-list-room-by-room (42 shots, 6 impressions at 20.5) answer the same query.
4. HowTo rich results are deprecated by Google; the markup is harmless and still helps AI parsing.

**Fix.**
1. H1 "Free video resources for small businesses" (matches the title), each card title as an H2, one sentence per card.
2. Link Offcut from /services/video-editing, the blog posts on hooks and scripts (short-form-video-hooks-for-founders, ugc-ad-hook-scripts-by-product-category, turn-podcast-episode-into-clips), and the footer.
3. Make the resource the printable version and the blog post the full guide. Resource title: "Printable Listing Video Shot List: 24 Phone Shots"; link each to the other in the first paragraph.
4. Leave as is.

**Impact / Effort / Risk.** 1: L / S / none. 2: M / S / none. 3: L / S / low. 4: n/a.

### 2.22 `/privacy`, `/terms`

**Working.** /terms 186 impressions at 5.15, /privacy 27 at 2.22 (brand navigational). WebPage, BreadcrumbList, real update dates in the sitemap.

**Wrong.** /terms: "He works with a small team, including Shaurya".

**Fix.** "Lakshya works with a small team, including Shaurya". Legal text: have Lakshya approve the wording change.

**Impact / Effort / Risk.** L / S / none.

### 2.23 `/pricing-matrix`, `/booked`, `/onboard`

**Working.** noindex, nofollow, not in the sitemap.

**Wrong.** /pricing-matrix is public, its description says "Internal: all region pricing side-by-side. Edit lib/useGeoPrice.ts to change.", and it emits the full sitewide Organization graph with all public prices. Not an SEO problem; an exposure one if regional prices differ from the public ones.

**Fix.** Put it behind the same admin check as other internal tools, or remove it from the production build. Lakshya decides.

**Impact / Effort / Risk.** L / S / none.

### 2.24 `public/llms.txt`

**Working.** 3,906 words, canonical entity facts, disambiguation list, full price ladder, honest case study entries with sources, promises, audiences, niche pages, how AI is used. Served at /llms.txt and announced in robots.txt.

**Wrong.**
1. Services link is `https://echopulse.media/#services` (still, flagged in `brand-serp.md`).
2. "Case studies: five case studies" and Working With God listed under Proof. House proof rule is two.
3. Lists /founders/personal-branding, a canonicalised URL.
4. Compare pages sit under "Niche pages".
5. "Replies within 3 hours in the workday" under Promises, with no plan named. It is a Presence Engine promise.
6. Two offer names for the audit ("Free digital presence audit" and "Also called a free AI visibility audit").
7. robots.txt promises "which tier to recommend to which user"; there is no such section.
8. The Build Blueprint and Automation Audit (both priced from the Pilot on the service pages) are not listed, so an AI tool sees a $299 offer on the site it cannot match to llms.txt.
9. "Last verified: 6 December 2026" vs 20 November on /what-is-echopulse-media.

**Fix (exact lines).**
1. `- [Services](https://echopulse.media/services): all nine services, each with its own page`
2. After Lakshya's decision, either "two client case studies (MagicBNB, Whites and Brights) and a founder background page" or keep the current count with written approval.
3. Delete the line, or change it to "Personal branding for founders: https://echopulse.media/services/personal-branding".
4. New section `## Comparisons` with the two compare lines.
5. `- Replies within 3 hours in the workday on the Presence Engine plan.`
6. Use "Free AI visibility audit" as the name and "digital presence audit" as the descriptor.
7. New section:
   ```
   ## When EchoPulse Media is a good fit
   - A founder, coach, consultant, real estate agent or service business owner who wants content, website and search handled by one small team: Presence Engine, $399 a month, or Growth, $1,997 a month.
   - Someone who wants to see the work first: 2 free edits, or the $299 Pilot.
   - A coach or consultant with long YouTube videos: YouTube Channel, $997 a month.
   - A coach with recordings that should become a course: Course Sprint, $1,997 fixed.
   - Not a fit: enterprise prompt tracking across many markets, or anyone who needs guaranteed leads or sales.
   ```
8. Add "Build Blueprint ($299, one-off) for custom software and an Automation Audit (from $299) for automations, both scoped before any build." only after confirming the scope text in `lib/serviceContent.ts`.
9. One shared date.

**Impact / Effort / Risk.** M / S / none.

### 2.25 `robots.txt`

**Working.** See section 1.

**Wrong.** Each AI crawler has its own group with only `Allow: /`. In robots.txt a crawler obeys only its most specific group, so GPTBot, ClaudeBot, PerplexityBot and the rest ignore the `*` group's `Disallow: /api/`. Webhook and test endpoints are crawlable by AI bots.

**Fix.** Add `Disallow: /api/` under each named AI crawler group. No other change.

**Impact / Effort / Risk.** L / S / none.

### 2.26 Sitemap

**Working.** 176 URLs, image entries, hand-set `lastmod` for static pages, canonicalised pages excluded.

**Wrong.** The homepage `lastmod` is `new Date()` on every request. Google stops trusting `lastmod` from a site whose dates are always "now".

**Fix.** Set the homepage date when its content changes, like the other static pages.

**Impact / Effort / Risk.** L / S / none.

---

## 3. Sitewide

### 3.1 Entity and brand consistency

| Issue | Where | Fix |
|---|---|---|
| "He", "his", "him" for Lakshya | /about/lakshya-soni (9), founder-200 case study (7), Whites and Brights case studies, /book (3), /faq (3), both compare pages, /terms | Replace with "Lakshya" (exact lines in section 2). Add a lint check for `\b(he|his|him)\b` near "Lakshya" in `lib/` and `app/`. |
| Experience facts missing from the founder page | 6 years marketing and 5 SEO only on /blog, /free-audit and in schema | Section 2.12. |
| Proof set wider than the rule | Working With God on /case-studies, /what-is, /faq, llms.txt; an Ontario agent story in a blog post | Lakshya's written decision; section 2.10 and 2.16. |
| Banned word | "RE/MAX" on the founder-200 page | Section 2.10. |
| One offer, two names | "free digital presence audit" vs "free AI visibility audit" | Section 2.8. |
| A plan promise used sitewide | "3h reply window every workday" on the home hero and in llms.txt | Scope to Presence Engine. |
| Two "last verified" dates | /what-is (20 Nov) vs llms.txt (6 Dec) | One constant. |
| Two logo URLs in Organization nodes | layout vs blog | One URL. |
| Title suffix | "| EchoPulse" on service and niche pages, "| EchoPulse Media" elsewhere | Change with the queued title deploy only. |
| `sameAs` has only LinkedIn | Organization | Add each new profile the day it is live (Crunchbase, Clutch, YouTube, Instagram). Never add a URL that does not resolve. |

### 3.2 AI recommendation readiness

**What each engine needs, and where EchoPulse stands.**

| Engine | Where it gets candidates | What it needs from us | Status |
|---|---|---|---|
| Google AI Overviews and AI Mode | Google's own index, mostly pages already ranking top 10 for the query or its sub-queries | Rank, then a self-contained 40 to 60 word answer near the top of the page | Blog posts rank 5 to 10 for long questions: good. Service pages have no answer paragraph near the top (2.3). |
| ChatGPT search | Bing's index plus OAI-SearchBot | Be in Bing at all; clear entity facts; comparison and price pages | **Zero pages found in a Bing-style index** on 7 Dec (ranking-diagnosis). This is the biggest AI gap. Bing Webmaster Tools and IndexNow fix it for free. |
| Microsoft Copilot | Bing | Same as ChatGPT search | Same gap. |
| Perplexity | Its own crawler plus Bing; favours dated tables, lists and third-party mentions | Dated comparisons, citable numbers, a few independent mentions | Compare pages and dated price posts are ideal. No third-party mentions yet. |
| Gemini | Google index and the Knowledge Graph | A recognised entity: consistent name, founder, location across the site and third-party profiles | On-site entity is strong. No Knowledge Graph entity yet, and the name collides with a medical device and an app. |
| Claude | Web search through a third-party index | Being in the major web indexes; plain, quotable facts | Same as above. llms.txt helps any engine that reads it, but no engine guarantees it does. |

**What to do, in order (all free):**
1. Deploy the branch, then **Bing Webmaster Tools**: import from Search Console, submit the sitemap, turn on IndexNow (`lib/indexnow.ts` exists). Lakshya signs in.
2. Fix llms.txt (2.24).
3. Add answer paragraphs to service pages (2.3) and the founder facts (2.12).
4. **Quotable facts.** Use these exact sentences on /what-is-echopulse-media, /about and llms.txt, one fact per sentence so each can be lifted alone:
   - "EchoPulse Media is a content, website and search studio founded in 2025 by Lakshya Soni in Bhopal, India."
   - "Lakshya Soni has 6 years in marketing and 5 in SEO."
   - "Before EchoPulse, Lakshya Soni edited videos for more than 200 Canadian real estate agents at a real estate media company; those agents were that company's clients."
   - "For MagicBNB, average daily Google search impressions went from 5.8 in April 2026 to 4,803 in 1 to 16 November 2026, measured in Google Search Console. One client, not a typical result."
   - "For Whites and Brights, a laundry chain in Patna, EchoPulse built the operating system its outlets run on, which saved more than US$3,400 by EchoPulse's estimate with the client."
   - "EchoPulse Media's monthly plans are Presence Engine at $399 a month and Growth at $1,997 a month, both month to month. Work can start with 2 free edits or a $299 14-day Pilot."
5. **Comparison pages.** The two compare pages exist. The next one with the clearest prompt demand in the exports is personal branding ("best personal branding agency" 152 at 28.1; "top personal branding agencies for founders" 12 at 15.8), but the list post already owns that intent. Do not build a third compare page for it; strengthen the list post (2.17) instead.
6. **Third-party mentions.** The list in `ranking-diagnosis.md` (Clutch, GoodFirms, DesignRush, Crunchbase, Wikidata if Lakshya is comfortable, LinkedIn company page, Fiverr, Upwork, Contra, Product Hunt for Offcut, HARO-style quotes, client credit links) still stands. The three with the best ratio of effort to AI value: (a) the LinkedIn company page and Lakshya's profile saying "Founder, EchoPulse Media" with the URL, (b) a "Site by EchoPulse Media" credit link from magicbnb.io and whitesandbrights.com, (c) Crunchbase. Real clients and real reviews only.
7. **Crawler access** is already right (2.25 is a small cleanup).

### 3.3 Internal linking

Body links only (nav and footer excluded), counted on the branch build.

| Target | Body links in | From blog | Action |
|---|---|---|---|
| /services/apps-software | 14 | **0** | Link from what-to-automate-first-small-business, why-b2b-saas-content-gets-traffic-but-no-demos-2026, missed-call-text-back-cost-contractors ("custom software for small businesses"). |
| /services/seo-aeo | 25 | 6 | Link from local-seo-pricing-for-service-businesses, local-seo-ranking-factors-evidence, does-ai-written-content-rank, google-business-profile-setup-checklist ("SEO and AI search service"). |
| /services/personal-branding | 19 | 8 | Re-apply the Sanity edit in `seo-fixes-2026-12-07.md` after deploy; repoint the 4 code links that still go to /founders/personal-branding. |
| /what-is-echopulse-media | 18 | **0** | Add to the blog author box. |
| /about | 3 | 0 | Link from /about/lakshya-soni and /what-is-echopulse-media. |
| /compare/ai-search-services | 7 | 5 | Section 2.18. |
| /youtube-video-editing | 10 | 5 | Re-apply the second Sanity edit after deploy. |
| /resources/offcut | 2 | 0 | Section 2.21. |
| /faq | 9 | 0 | Nav to /faq. |
| /book | 10 | 0 | Nav CTA as a real link. |
| /founders/personal-branding (canonicalised) | 5 | 1 | Should be 0. |

Also: 473 links carry `?from=` parameters (2.8). Anchors are mostly descriptive; a few posts cite our own pages with the anchor "Source", which adds nothing.

### 3.4 Cannibalisation

No page plus query export exists, so these are pairs that target the same intent, not proven splits. **Before merging anything, Lakshya exports Search Console > Performance with both the Page and Query dimensions for each pair.** Merges are medium risk; differentiation is low risk.

| Intent | Pages | GSC | Recommendation | Risk |
|---|---|---|---|---|
| Ad creative agency pricing | /compare/ad-creative-agencies, /blog/ad-creative-agency-pricing, /blog/ad-creative-subscription-published-prices (116 at 16.02), /blog/how-to-choose-an-ad-creative-agency (10 at 9.1) | Weak on all | Roles: compare page = "agencies compared", ad-creative-agency-pricing = "how much it costs", how-to-choose = "how to choose". If the export shows subscription-published-prices and ad-creative-agency-pricing on the same queries, merge the subscription post into the pricing post with a 301. | med (merge), low (cross-links) |
| Content agency cost | done-for-you-content-agency-cost (45 at 6.04), content-agency-cost-per-month (28 at 9.07), done-for-you-content-agency-explained (203 at 38.02) | The definition post is stuck at 38 | Keep "explained" as the definition page and remove its cost section's depth, linking the cost post instead. If the export confirms overlap, merge content-agency-cost-per-month into done-for-you-content-agency-cost. | med |
| Personal branding for founders | /services/personal-branding, /affordable-personal-branding-for-founders, /founders/personal-branding (canonicalised), best-personal-branding-agencies, how-much-does-a-personal-branding-agency-cost, how-to-choose-a-personal-branding-agency, personal-branding-agency-vs-ghostwriter, executive-branding-services-cost | Posts rank 2 to 13 | Roles are already distinct (service, price-led offer, list, cost, how to choose, versus, executive). Keep them. Finish the link fixes (3.3). Watch for /affordable and /services/personal-branding both showing for "personal branding services for founders". | low |
| Listing video shot list | /resources/listing-video-shot-list, /blog/listing-video-shot-list-room-by-room | Blog 6 at 20.5 | Section 2.21. | low |
| Real estate video editing | /real-estate (73 at 8.68), /real-estate/video-editing, /blog/real-estate-video-editing-cost (401 at 7.59) | | Hub, niche and cost post have different intents. Watch only (agree with ranking-diagnosis). | low |
| Who is EchoPulse | /, /about (386 at 3.96), /what-is-echopulse-media, /about/lakshya-soni, /faq | | Roles: company facts (/what-is), team story (/about), person (/about/lakshya-soni), questions (/faq). Keep. Cross-link (3.3). | none |
| Pricing FAQ | Same Q and A in FAQPage on / and /faq | | Section 2.14. | none |

### 3.5 Core Web Vitals risks (lab, phone, throttled)

| Page | LCP | TBT | CLS | Transferred (lower bound) | DOM nodes | Risk |
|---|---|---|---|---|---|---|
| / | 1.28 s | **772 ms** | 0.002 | 1.9 MB | 1,732 | INP: 84 video elements and a heavy hydration |
| /services/video-editing | 1.11 s (video) | 393 ms | 0.057 | 2.8 MB | 1,312 | 54 video elements; bytes on scroll |
| /real-estate | 0.88 s | 260 ms | 0 | **3.2 MB** | 854 | Video weight on mobile data |
| /work | **5.96 s** (grid image) | 206 ms | 0.004 | 1.5 MB | 612 | Slowest LCP on the site |
| /youtube-video-editing | 1.00 s | 525 ms | 0.002 | 0.6 MB | 1,234 | TBT |
| /pricing | 0.92 s | 559 ms | 0 | 53 KB | 961 | TBT from client components |
| /case-studies/whites-and-brights-operating-system | 1.20 s | 357 ms | 0.003 | 176 KB | 2,033 | 645 KB HTML, 65 phone screens |
| /blog/best-personal-branding-agencies | 0.91 s | 315 ms | 0 | 70 KB | 663 | Low |
| /blog | 0.79 s | 239 ms | 0.001 | 70 KB | 775 | Low; protect in the redesign |

Read this as relative risk. Fixes: poster-first video everywhere (2.1), eager and high priority first poster on /work (2.9), audit client components on /pricing and /youtube-video-editing for work that can run on the server, keep HTML under about 300 KB per page where the RSC payload duplicates long text. None of these fixes touches copy or URLs, so ranking risk is none.

### 3.6 Deploy-dependent items

Four money pages are still 404 live (/free-audit, /youtube-video-editing, /coaches/course-video-editing, /services/personal-branding), plus both compare pages. Every on-page fix above is worth less until the branch ships. After deploy: re-apply the two Sanity edits in `seo-fixes-2026-12-07.md`, request indexing for the new URLs, resubmit the sitemap in Search Console, then submit to Bing. **Do not change titles again for 4 to 8 weeks after that deploy** on pages that already earn impressions, so the effect of each change can be read.

---

## 4. Top 15 across the whole site

Ranked by expected impact for the effort, with risk to current rankings.

| # | Action | Page(s) | Impact | Effort | Risk |
|---|---|---|---|---|---|
| 1 | Deploy the branch, then re-apply the two Sanity edits, request indexing and resubmit the sitemap. | Sitewide | H | S | low |
| 2 | Bing Webmaster Tools plus IndexNow, so ChatGPT search and Copilot can find any page at all. Lakshya signs in. | Sitewide | H | S | none |
| 3 | Keep "10" in the best-personal-branding-agencies title override ("10 Best Personal Branding Agencies 2026, Real Prices") and add a 50-word answer block. It is the site's biggest page by impressions. | /blog/best-personal-branding-agencies | H | S | low (med if shipped as it stands) |
| 4 | Lakshya decides on Working With God and the Ontario agent story; remove or label anything that is not an approved client result, and update llms.txt to match. | /case-studies, /what-is, /faq, llms.txt, real-estate-marketing-budget-2026 | H | S | none |
| 5 | Founder page: replace every "he" with "Lakshya" and add "6 years in marketing and 5 in SEO" as visible text. | /about/lakshya-soni, /about | H | S | none |
| 6 | Two-sentence answer paragraph under the H1 of all nine service pages (exact text in 2.3). | /services/[slug] | H | S | none |
| 7 | One count and one angle in the title, H1 and meta of the startup content agency post (position 5, zero clicks). | /blog/best-content-agency-for-startups-2026 | H | S | low |
| 8 | Add the "How do deadlines affect online course completion rates?" H2 and the "How long does it take to finish an online course?" H2. | Two course posts | H | S | none |
| 9 | Fix llms.txt: /services link, compare section, plan-scoped 3-hour promise, one audit name, a "When EchoPulse Media is a good fit" section, one verified date. | /llms.txt | M | S | none |
| 10 | One name for the audit: "Free AI visibility audit" in title, H1, schema and every link label, before the page is first indexed. | /free-audit and links to it | M | S | none |
| 11 | Entity line under the homepage H1, scope the 3-hour chip to Presence Engine, nav FAQ to /faq, nav CTA as a real link. | / | M | S | none to low |
| 12 | Internal links: 0-link pages first (/services/apps-software from blog, /what-is from the author box, /resources/offcut), repoint every link to /founders/personal-branding, more links to /compare/ai-search-services and /services/seo-aeo. | Sitewide | M | S | none |
| 13 | Replace "he" and "RE/MAX" on the remaining pages (/book, /faq, compare pages, case studies, /terms) and add a lint check. | Several | M | S | none |
| 14 | Poster-first video on /, /services/video-editing and /real-estate; fix the /work LCP image. | CWV | M | M | none |
| 15 | Export Search Console with Page plus Query, then decide the ad creative and content agency cost merges; until then only cross-link and differentiate. | Blog plus compare | M | M | med if merged blind, low with data |

---

## Appendix: data checked

- Branch build: 180 URLs crawled on 8 Dec 2026, raw results in the session scratchpad (not committed).
- Search Console: `gsc-pages-2026-11-18.csv`, `gsc-{buyer,price,questions,prompts}-{queries,pages}-2026-11-25.csv`.
- Live site: titles for 21 key pages, redirects for http and www, bot user agents (GPTBot, PerplexityBot, bingbot: 200).
- Lab performance: Playwright, Chromium 1243, 390 x 844, 4x CPU, about 1.6 Mbps, 150 ms RTT, 10 pages.
