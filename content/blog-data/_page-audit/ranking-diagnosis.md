# Ranking diagnosis: why echopulse.media sits on page 2

Written 7 December 2026 by Tom Adeyemi (SEO). Branch: feat/work-grid. Short version first, then the evidence.

## The verdict in five lines

1. **Google already ranks the blog, not the money pages.** In the Search Console exports, the blog earns almost all impressions at positions 5 to 12. The service pages get almost none: /services/linkedin-ghostwriting 15 impressions at 11.9, /services/websites-funnels 12 at 14.3, /services/video-editing 50 at 13.2, /services/blog-production 26 at 13.4 (3 months to 18 Nov 2026). Service pages are not losing at position 5. They are barely in the race.
2. **The domain has almost no authority, and outside Google it barely exists.** In 20 web searches run today (this tool is not Google; see the method note), echopulse.media did not appear once, not even for "echopulse", "echopulse media" or `site:echopulse.media`. A domain founded in 2025, with no reviews, no directory listings and no mentions, can rank long questions but not short commercial keywords.
3. **Short buyer keywords go to listicles and marketplaces.** "personal branding agency for founders", "linkedin ghostwriting for founders", "real estate video editing service" and "course video editing" are filled with "best X" lists (Amra and Elma, SocialRevver) and Fiverr, Upwork and Contra gigs. A single-agency service page is the wrong page type for most of these. Our blog lists are the right type, and that is why they rank.
4. **The site splits its own signals.** Three pages target "personal branding for founders", two pages had the identical title "Video Editing for Founders", and two pages targeted "LinkedIn ghostwriting for founders". Blog posts linked two of these pages with the same anchor text.
5. **Four new money pages are not live.** /free-audit, /youtube-video-editing, /coaches/course-video-editing and /services/personal-branding return 404 on the live site today. Those pages cannot rank until the branch is deployed.

## Method and honest limits

- **Google positions** come only from Lakshya's Search Console exports in `content/blog-data/` (`gsc-pages-2026-11-18.csv`, and the filtered question, prompt, buyer and price exports of 25 Nov 2026). These are the only real Google position data in the repo. No full query export exists, so there is no Google data for short brand or service keywords such as "echopulse" or "video editing for coaches". **Next step for Lakshya:** export Search Console > Performance > Queries, last 3 months, with no filter, and drop it in `content/blog-data/`.
- **The Muse "20-day plan"** is not in the repo. The only mention is the header of `seo-fixes-2026-12-06.md`. No other Search Console notes exist beyond `search-insights.md` and `owner-priority.md`. Both were read for this report.
- **Live SERP checks** use the WebSearch tool, because Semrush has no API units left. It is a US web index, **not Google**. Treat "not in the top 20" below as "this index does not have us". It is a strong signal for Bing-style indexes, which feed ChatGPT search and Copilot. It is not a Google position.
- I also tried to scrape Bing directly from this machine. Bing served junk results to the bot (dictionary pages for "personal"), so that check was thrown out.

## Query by query

"WS" means the WebSearch top results today. "GSC" means the Google position from Lakshya's exports, where a matching query exists.

| # | Query | Our position (WS today) | Google (GSC, 3 months) | Top 3 competitors (WS) | Why they win |
|---|---|---|---|---|---|
| 1 | echopulse | Not in top 20 | No data in exports | arXiv "EchoPulse" ECG model; Theraclion Echopulse medical device; science.gov | The name is shared with a medical device and a research model. Those have years of links. We have no brand entity yet (no Wikidata, Crunchbase or directory profiles). |
| 2 | echopulse media | Not in top 20 | No data | echoscomm.com; echo-media.com; Crunchbase EchoPoint Media | Similar names with Crunchbase and Clutch profiles. Ours has none. |
| 3 | lakshya soni echopulse | Not in top 20 | No data | Unrelated LinkedIn and IndiaMART pages | No third-party page links the name to the company. A namesake exists (see the 6 Dec research). |
| 4 | site:echopulse.media | **Zero pages indexed** in this index | n/a | n/a | The index has not crawled us, or has dropped us. Submit to Bing Webmaster Tools (step 2 below). |
| 5 | done for you content for founders | Not in top 20 | /founders ranks about 4.1 for its queries (226 impressions) | Contra gig pages; HubSpot founder-led content guide; Product Hunt | Marketplaces with huge domain strength, plus a HubSpot guide. Mixed intent: guides and gigs. |
| 6 | personal branding agency for founders | Not in top 20 | "best personal branding agency" 28.1; "top personal branding agencies for founders" 15.8; "best personal branding agency for founders" 22 | amraandelma.com lists (6 pages); socialrevver.com lists; Clutch | **Listicle intent.** Google wants a list of agencies. Amra and Elma publish one list per sub-angle. Our list post is the right page type but has far less authority. |
| 7 | best personal branding agencies 2026 prices | Not in top 20 | Long variants rank 1 to 4; head term 28.1 | amworldgroup.com; socialrevver.com; gitnux.org | The same: lists with prices. AMW publishes a price range. Domain strength decides it. |
| 8 | how to choose a personal branding agency | Not in top 20 | **7.3** (98 impressions) | Medium (Bhavik Sarkhedi); Clutch; Dribbble | A guide intent, which matches our post. We are already on page 1 in Google. Clicks need a better snippet and authority. |
| 9 | linkedin ghostwriting for founders | Not in top 20 | No data on the head term; long variants 2.0 to 5.0 | Fiverr gigs (10+); Upwork; Inc. | **Marketplace intent.** Gig pages win on domain strength and exact-match titles. A service page will struggle here. Our list post (best-linkedin-ghostwriting-agencies-for-founders) is the better asset. |
| 10 | video editing for coaches | Not in top 20 | No data | opus.pro list; Submagic (many language versions); Fiverr | **Tool intent.** Most searchers want an AI editor, not a service. Low value for us. |
| 11 | youtube video editing service | Not in top 20 | No data (page not live) | veed.io; Fourthwall list; Shopify how-to | Tools, lists and how-tos. Our page is a 404 live. |
| 12 | course video editing service for coaches | Not in top 20 | No data (page not live) | Fiverr gigs (10+); Upwork; Contra | Marketplace intent. Our page is a 404 live. |
| 13 | free ai visibility audit | Not in top 20 | No data (page not live) | Semrush blog; Orbit Media; Prismic and Neil Patel free tools | **Tool intent.** People want an instant automated checker. A manual audit by a founder is a different product, so this head term is a poor target. Long tail ("ai visibility audit for coaches", "done by a person") is winnable. |
| 14 | real estate video editing service | Not in top 20 | /real-estate 8.7 (73 impressions) | Fiverr gigs (18 of 20 results); Upwork; Movavi list | Pure marketplace SERP. Very hard for any agency page. |
| 15 | how much does it cost to hire a real estate video editor | Not in top 20 | **8.1** (33 impressions) | autoreelapp.com; imagen-ai.com list; Tasty Edits | Price guides from vendors with tools to sell. Matches our post type. Close to winnable. |
| 16 | seo and ai search agency | Not in top 20 | No data | LocaliQ; SEO.com; Orbit Media | Big agencies with years of links and case studies. Out of reach for now. |
| 17 | short form video editing cost per video | Not in top 20 | The post ranks about 6.5 (329 impressions) | Fiverr guide; ManyPixels; Vidico | Price guides on strong domains. We are already page 1 in Google. |
| 18 | done for you content agency | Not in top 20 | done-for-you-content-agency-explained **38.0** (203 impressions) | G2; Express Writers; Cloud Campaign | Established content shops with review profiles. |
| 19 | online course completion rates real data | Not in top 20 | The post ranks about 9.9 (808 impressions) | EDUCAUSE; Coursera blog; Chronicle | Academic and edu sources. Learner intent, not buyers. |
| 20 | video editing turnaround time agency | Not in top 20 | The post ranks about 8.4 (697 impressions) | e2msolutions; Shootsta; beCreatives help | Vendor FAQ pages. We rank on page 1 in Google already. |

Sources for the WS column: the WebSearch runs of 7 Dec 2026 (one search per row). Sources for the GSC column: `gsc-pages-2026-11-18.csv` and `gsc-*-queries-2026-11-25.csv`.

**What the table says:** in Google, the site is on page 1 for long questions and price guides, and on page 2 or 3 for short commercial terms. Outside Google, it is invisible. The page 2 problem is a short-keyword problem plus an authority problem. It is not a penalty.

## Root causes, ranked

### 1. No authority, and no brand entity (biggest cause; off-site work)

- The domain was founded in 2025. Not one third-party page in the WebSearch index mentions echopulse.media, including for the exact brand name.
- Competitors on every commercial SERP have Clutch, G2, Crunchbase, DesignRush or marketplace profiles. EchoPulse has none of these.
- `search-insights.md` point 10 already says it: long questions rank 4 to 10, short keywords rank 30 to 65, and "that gap closes with stronger pages AND off-site signals (reviews, listings, mentions), not with more posts."
- The brand name collides with a medical device (Theraclion Echopulse) and a research model. Google needs third-party pages that say "EchoPulse Media, the content studio in Bhopal" before it treats us as an entity.

### 2. Intent mismatch on the short buyer keywords (partly fixable)

- "personal branding agency for founders", "best personal branding agencies" and "linkedin ghostwriting for founders" are list SERPs. The page type that ranks is a comparison list. Our list posts (best-personal-branding-agencies, best-linkedin-ghostwriting-agencies-for-founders) are the right assets. The service pages will not outrank lists for these.
- "real estate video editing service", "course video editing" and "linkedin ghostwriting for founders" are marketplace SERPs (Fiverr, Upwork, Contra). An agency page rarely breaks in. Win the price and comparison guides next to them instead.
- "free ai visibility audit" and "video editing for coaches" are tool SERPs. People want software. Do not chase the head term with /free-audit. Aim it at "AI visibility audit for [buyer]" and "audit done by a person" long tail.
- **What service pages can win:** "[service] for [buyer]" with a price or a qualifier, and brand plus service ("echopulse video editing"). That is where they should aim.

### 3. Cannibalisation (fixed in code today; needs a deploy)

| Query | Pages competing (before) | Fix |
|---|---|---|
| personal branding for founders | /services/personal-branding ("Personal Branding Services for Founders"), /founders/personal-branding ("Personal Branding for Founders"), /affordable-personal-branding-for-founders ("Affordable Personal Branding for Founders") | /founders/personal-branding now has its canonical set to /services/personal-branding and is out of the sitemap. The affordable page keeps the price intent ("$399 a month"). |
| video editing for founders | /services/video-editing ("Video Editing for Founders, 2 Free Edits") and /founders/video-editing ("Video Editing for Founders"), the same words | The service page now targets "Video Editing Services". The niche page keeps "for Founders". |
| linkedin ghostwriting for founders | /services/linkedin-ghostwriting ("LinkedIn Ghostwriting Services for Founders") and /founders/linkedin-ghostwriting ("LinkedIn Ghostwriting for Founders") | The service page now targets "LinkedIn Ghostwriting Services in Your Own Voice". The niche page keeps "for Founders". |
| personal branding service for founders (anchor) | Blog posts linked both /founders/personal-branding and /services/personal-branding with this same anchor | The blog inline link (lib/blogLinks.ts) now sends personal branding posts to /services/personal-branding. |

Still open, watch only: /real-estate (title "Real Estate Video Editing & Listing Reels", 8.7 in Google) and /real-estate/video-editing ("Video Editing for Real Estate Agents") overlap. The hub is the one with impressions, so I left both alone. If Search Console shows both URLs for the same query, canonicalise the niche page to the hub.

### 4. Weak internal links to some money pages (fixed in code today; needs a deploy)

Counted from a crawl of all 177 sitemap URLs on the branch build, body links only (nav and footer excluded):

| Page | Pages linking in the body (before) | Of which blog posts | After this change |
|---|---|---|---|
| /youtube-video-editing | 5 | **0** | +5 blog posts ("YouTube video editing") |
| /services/seo-aeo | 15 | **2** | +4 blog posts ("SEO and AI search service") |
| /services/personal-branding | 11 | 4 | +4 posts, plus every personal branding post's inline link moves here from /founders/personal-branding |
| /coaches/course-video-editing | 12 | 7 | +4 course posts ("course video editing service") |
| /services/linkedin-ghostwriting | 26 | 11 | +5 posts |
| /services/blog-production | 25 | 13 | +5 posts |
| /services/video-editing | 51 | 29 | +6 posts |
| /free-audit | 128 | 115 | No change (sitewide CTA, already strong) |

Anchors are mostly descriptive already ("video editing service", "LinkedIn ghostwriting for founders"). A few weak ones remain: several posts cite our own pages with the anchor "Source", and some cards say "How this service works". Those are fine but add nothing for ranking.

### 5. Thin and templated pages (watch)

- The 13 /{buyer}/{service} niche pages run 1,080 to 1,340 words, built from one template. Thin is not the issue. The risk is that they read as doorway pages next to the 2,000+ word service pages. The canonical fix above removes the worst overlap. Do not add more niche pages until the existing ones earn impressions.
- /work has 62 words of text (a video grid). /about/lakshya-soni has 591 words. /pilot has 540, /free-edits 305, /book 278. These are conversion pages and do not need to rank, except /about/lakshya-soni, which is the E-E-A-T page (see cause 7). Those pages belong to Elena right now, so they are listed for her and not edited here.
- The blog median is about 2,500 words across 119 posts. Depth is fine. The July 2026 cleanup of near-duplicate posts (`lib/redirects.ts`) was the right call. Keep to one new post at a time.

### 6. Crawl and index (mostly healthy)

- **Live, today:** every key page returns 200, with index,follow and a self-canonical. www and http both 308 to https://echopulse.media. Old /blogs/* URLs still in Search Console 308 to live pages. robots.txt allows everything except /api/ and names the sitemap. The live sitemap lists 171 URLs.
- **The Vercel 403 for bots:** it did not show up today. Googlebot, bingbot, GPTBot, ClaudeBot and PerplexityBot user agents all got 200 from this machine. But a user-agent test from outside Google's IP range proves nothing about Google. Lakshya should run URL Inspection > Test live URL in Search Console on /, /services/video-editing and one blog post, and check Vercel > Firewall for any bot challenge or "Attack Challenge Mode" rule that was switched on.
- **The branch sitemap** lists 177 URLs. With this change, /founders/personal-branding leaves it (176), because a canonicalised page should not be in a sitemap.
- **Index coverage outside Google:** zero pages indexed in the WebSearch index. That matters for ChatGPT search and Copilot, which lean on Bing. See off-site step 2.

### 7. E-E-A-T signals (partly on-site, mostly off-site)

- Good: every post has a named Person author (Lakshya Soni) with an @id that links to /about/lakshya-soni, BlogPosting and FAQ schema, honest dateModified from "Last checked", sourced statistics, and two real case studies (MagicBNB: 5.8 to 4,803 daily impressions; Whites and Brights).
- Weak: the author page is short (591 words), there are no third-party reviews anywhere, there are no off-site profiles that confirm who Lakshya is, and a namesake exists. Google cannot cross-check any of it.
- Check: the branch has two case studies beyond MagicBNB and Whites and Brights (/case-studies/working-with-god-rebuild and /case-studies/founder-200-real-estate-agents). The second is Lakshya's own background. Lakshya should confirm the first is a real, approved client before deploy, because the proof rules list only MagicBNB and Whites and Brights.

### 8. Title and H1 alignment (good, two fixes made)

Every page has one H1 that matches its title topic. The two mismatches that mattered were the cannibal titles above. They are fixed, and their H1s now carry the same head term ("Video editing services for ...", "LinkedIn ghostwriting services, written in your own voice"). Blog titles were rewritten for CTR on 6 Dec in `lib/seoOverrides.ts`. I made no further blog title changes, because those need 4 weeks of data first.

## What was fixed on-site today (commit on feat/work-grid)

1. `lib/nicheServiceData.ts`: new optional `canonicalPath` field. /founders/personal-branding canonicalises to /services/personal-branding.
2. `app/[icp]/[service]/page.tsx`: the canonical uses `canonicalPath` when set.
3. `app/sitemap.ts`: canonicalised niche pages are left out of the sitemap.
4. `lib/blogLinks.ts`: blog inline links for founder personal branding posts go to /services/personal-branding with the anchor "personal branding services for founders".
5. `lib/landingPages.ts`: the affordable personal branding page no longer links the canonicalised page. It links /founders/linkedin-ghostwriting instead.
6. `lib/serviceContent.ts`: de-cannibalised the titles and H1s of /services/video-editing and /services/linkedin-ghostwriting.
7. `components/BlogServiceLink.tsx`: 31 more posts get a contextual link to the service page they are about, and 5 long-form posts also link /youtube-video-editing.
8. Sanity: two link edits were made and then reverted, because their targets 404 live. The exact text to re-apply after deploy is in `content/blog-data/seo-fixes-2026-12-07.md`.

Not touched, because Elena owns them: app/layout.tsx, home page metadata, lib/siteMeta.ts, nav and footer, and the metadata of /services (hub), /pricing, /work, /free-audit, /blog, /about/lakshya-soni and /case-studies. I read "/services" as the hub page only. The per-service titles live in `lib/serviceContent.ts`, and I edited two of them. Elena should know.

## What needs only a deploy

Deploy feat/work-grid to production. That alone fixes:

- **404 live:** /free-audit, /youtube-video-editing, /coaches/course-video-editing, /services/personal-branding. The live build does not link /free-audit yet (checked on a live blog post), so there are no broken CTAs. On the branch, 128 pages link it, so it arrives well linked on deploy day.
- **Old titles live:** /services/linkedin-ghostwriting is "LinkedIn & Social Services for Founders" and /services/seo-aeo is "SEO and AI search Services for Founders" on the live site. The branch has the keyword-led titles.
- Everything in "What was fixed on-site today".
- The 6 Dec blog title and meta overrides in `lib/seoOverrides.ts`. They are code-side, so they are not live until deploy.

After the deploy:

1. Re-apply the two Sanity edits in `seo-fixes-2026-12-07.md`.
2. Request indexing in Search Console for the four new URLs plus /services/video-editing and /services/linkedin-ghostwriting.
3. Resubmit the sitemap.

## What needs authority work (Lakshya's to-do list)

Rules: free only, Lakshya signs in himself, no Google Business Profile changes. Nothing below was done by me. Each step is for Lakshya.

1. **Google Search Console:** export the unfiltered Queries report (3 months) into `content/blog-data/`. Run URL Inspection live tests (the 403 check above). Resubmit the sitemap after deploy.
2. **Bing Webmaster Tools** (free): sign in, import the site from Search Console, and submit the sitemap. This is the fastest fix for "zero pages indexed" outside Google, and it feeds ChatGPT search and Copilot. Turn on IndexNow there (the repo already has `lib/indexnow.ts`).
3. **Clutch** free company profile: services, Bhopal, founded 2025, pricing from lib/pricing.ts. Then ask the MagicBNB and Whites and Brights owners for a verified Clutch review. Real clients only.
4. **G2 or Capterra** are for software. Skip them. **GoodFirms** free profile instead (it lists video editing and SEO agencies).
5. **DesignRush** free agency listing.
6. **Crunchbase** free organisation profile: EchoPulse Media, founder Lakshya Soni, 2025, Bhopal, the website.
7. **Wikidata** item for EchoPulse Media, with official website, founder, inception 2025 and country India. Only if Lakshya is comfortable editing Wikidata himself. Cite the site and Crunchbase.
8. **LinkedIn company page:** make sure the website field is https://echopulse.media and the About text matches the llms.txt one-liner. Lakshya's personal profile should list EchoPulse Media as the current role with the URL.
9. **Fiverr, Upwork and Contra profiles** (free to list): they own the marketplace SERPs for "real estate video editing", "course video editing" and "linkedin ghostwriting". Lakshya can list a gig that links the portfolio and use the same name and description. This also builds brand mentions.
10. **Product Hunt** launch of Offcut (/resources/offcut), the free transcript tool and Chrome extension. A free tool is the most linkable asset on the site. Also list it in the Chrome Web Store with the site URL.
11. **Founder interviews and podcasts:** answer HARO-style requests on free platforms (Qwoted, Featured.com free tier, SourceBottle) as "Lakshya Soni, founder of EchoPulse Media". Each quote is a mention with a link.
12. **MagicBNB and Whites and Brights footer or case study links:** ask both clients for a "Site by EchoPulse Media" credit link or a line on their own site. These are the two most relevant links available.
13. **YouTube channel and Medium or Substack:** republish 2 or 3 of the best posts (with canonical to the original), and keep the channel description linking the site. Consistent name, address of the site and founder name everywhere build the brand entity.

## A realistic timeline

- **Week 0 (deploy day):** deploy, re-apply the Sanity edits, request indexing, submit to Bing. Expect the four new pages in Google's index within 3 to 14 days.
- **Weeks 1 to 4:** the cannibal fixes settle. Watch Search Console > Pages for /services/personal-branding, /services/video-editing and /services/linkedin-ghostwriting. Impressions for their head terms should start to show up, because each query now has one owner page. Positions will wobble first. Do not change titles again inside this window.
- **Weeks 2 to 8:** off-site steps 2 to 8. Brand searches ("echopulse media") should show the site at the top of Google and start to show it in Bing within a month of the Bing submission.
- **Months 2 to 4:** the long-question and price-guide posts already on page 1 (positions 6 to 10) are the most likely to move into the top 3 as authority grows: how-to-choose-a-personal-branding-agency (7.3), real-estate-video-editing-cost (8.1 for the hire question), short-form-video-editing-cost-per-video (6.5), video-editing-turnaround-time (8.4).
- **Months 4 to 9:** short commercial terms ("best personal branding agency", 28.1 now) need reviews and mentions to move from page 2 or 3 to page 1. Top 3 for those terms within 6 months is not realistic on a 2025 domain without links. Top 10 within 6 to 9 months is realistic if steps 3 to 12 happen.
- **Not realistic at all:** top 3 for "real estate video editing service", "linkedin ghostwriting for founders" or "free ai visibility audit" as head terms. Marketplaces and tools own those SERPs. Win the guides and lists that sit beside them.
