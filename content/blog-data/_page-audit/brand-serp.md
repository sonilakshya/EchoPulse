# Brand SERP audit: "echopulse"

Author: Elena Kovac (technical and entity SEO). Date: 7 December 2026.
Scope: the brand query only ("echopulse", "echopulse media", "echo pulse"). Non-brand rankings are covered in `seo-aeo.md` by the other expert.

What Lakshya saw: echopulse.media is #1 for "echopulse" with the title "EchoPulse Media | Done-For-You Content and Website Studio", a snippet that reads like an ad ("from $399 a month. Start with 2 free edits."), no sitelinks, and "EchoPulse: Volume Booster" (a Google Play app) directly below.

Evidence below was taken on 7 December 2026 by fetching https://echopulse.media (the live deploy, which is older than branch `feat/work-grid`) and comparing it with a local production build of the branch.

---

## (a) Why there are no sitelinks yet

Sitelinks cannot be requested or forced. Google shows them when two things are true at once: it is confident the query is navigational for one site, and it can read that site's structure well enough to pick the main sections. EchoPulse is weak on the first and was mixed on the second.

### 1. The query is not yet "owned" (the biggest reason)

- **Brand search volume is small and split.** A code comment in `app/layout.tsx` puts "echopulse" at roughly 700 searches a month, and notes that a YouTube vocabulary channel called "Echo Pulse" was outranking the site for its own name. Lakshya's screenshot adds the "EchoPulse: Volume Booster" Android app. The site's own disambiguation list (`public/llms.txt`) names seven more EchoPulses (a Theraclion medical device, an echocardiogram model, echopulse.in and others). When most people typing "echopulse" want something else, Google does not treat the query as navigational for echopulse.media, so it shows one plain result and fills the rest of the page with the other EchoPulses. This is exactly what the screenshot shows.
- **The site is young.** The repository starts on 22 April 2026, and the Organization schema says it was founded in 2025. That is about 7 to 8 months of crawl history. Sitelinks for small brands usually appear only after the site has a steady history of people searching the brand and clicking through to it.
- **"echopulse media" is the query to watch.** Sitelinks usually appear first on the full brand name, where the intent is unambiguous, and only later on the short, shared word.

### 2. Site structure signals on the live deploy (fixed on the branch, not yet deployed)

| Signal | Live site (7 Dec 2026) | Branch `feat/work-grid` |
|---|---|---|
| Nav "Services" link | `/#services`, an anchor on the homepage. Google cannot use an anchor as a sitelink. | `/services`, a real page |
| `/free-audit` | Returns **404**, yet it is one of the sections Lakshya wants as a sitelink | Live page with its own title, canonical and BreadcrumbList |
| `/work` title | "Work: Video Edits by EchoPulse Media \| EchoPulse Media" (brand printed twice, because the layout template was appended) | "Our Work \| EchoPulse Media" |
| `/services` title | "Services: Video, Social, Websites, SEO and Software \| EchoPulse Media" (68 characters, cut off in results) | "Services \| EchoPulse Media" |
| `/pricing` title | "EchoPulse Media Pricing: $299 Pilot, $399 or $1,997 a Month" | "Pricing \| EchoPulse Media" |
| Footer contact | A personal Gmail address | support@echopulse.media |
| Homepage meta description | The pitch Lakshya saw (price plus offer) | Entity-first description (this pass, see b) |

### 3. What is already in good shape (both live and branch)

- **Nav and footer links are crawlable.** Both render as real `<a href>` elements in the server HTML (checked in the built HTML, not only in the React source). The nav is a single `<nav>` element. The footer links every service page, every audience page and the key sections.
- **Titles are unique.** All 171 URLs in the live sitemap have their own title. No duplicates.
- **Canonicals are correct.** Every one of the 171 sitemap URLs has a canonical that matches its own URL. Nothing points back to the homepage by mistake.
- **robots.txt** allows everything except `/api/` and points to the sitemap. `/_next/` is not blocked, so Google can render pages.
- **Breadcrumbs.** BreadcrumbList JSON-LD is on /services, /pricing, /case-studies, /about/lakshya-soni, /free-audit (branch), /faq, service pages, audience pages and blog posts. It is missing on /work and the /blog index (see "Left for later").
- **WebSite schema** has `name: "EchoPulse Media"` and `alternateName`, which is what Google's site name system reads. The logo is a 512 x 512 PNG that returns 200.
- **Sitemap** lists 171 URLs and includes every key page.

### 4. What was still missing on the branch (fixed in this pass)

- **Homepage meta description** was still a pitch ("Short videos, LinkedIn posts and blogs that bring in clients") and the OG and Twitter descriptions still said "Start with 2 free edits or a $299 Pilot". Now neutral and entity-first (see b).
- **WebSite `alternateName` was missing "Echo Pulse"** (the two-word spelling the YouTube channel uses), while the Organization had it. Both now read from one list in `lib/siteMeta.ts`, so they cannot drift.
- **Organization had no `email`.** Added support@echopulse.media to the Organization and its ContactPoint.
- **The founder page had no site-wide link.** /about/lakshya-soni was linked only from in-body bylines. It is now in the footer on every page, as "About Lakshya Soni".
- **Inconsistent brand in key-page titles.** /blog ended "| EchoPulse"; /free-audit had no brand at all. Both now end "| EchoPulse Media".
- **Every page inherited the homepage Twitter description.** The layout set `twitter.description`, so /terms, /privacy, /resources and other pages that only set Open Graph carried the homepage text in `twitter:description`. Removed from the layout; each page now falls back to its own Open Graph text (verified in the build).

### Fixes that maximise the chance of sitelinks

On the site (done in this pass, or already on the branch):
1. Deploy `feat/work-grid`. Most of the structural fixes above are on the branch and not live. This is the single biggest step.
2. Keep the nav fixed at real pages: Services, Work, Case studies, Pricing, Blog. Keep the same labels in the footer.
3. Keep key-page titles short, unique and in the form "Section \| EchoPulse Media". Google often takes the sitelink label from the title or from the most common anchor text.
4. Keep one consistent brand name, "EchoPulse Media", in titles, schema, footer and OG `siteName`.

Off the site (Lakshya, see e): build brand demand and profiles that say "EchoPulse Media" so the query becomes navigational.

### Realistic timeline

- **1 to 3 weeks after deploy:** Google recrawls the homepage and key pages. The new meta description can start to show (if Google chooses to use it).
- **4 to 12 weeks:** sitelinks may appear first for "echopulse media" once the new nav and footer have been crawled across the site.
- **3 to 6 months or more:** sitelinks for the short query "echopulse" depend mainly on brand search volume and click-through growing faster than the other EchoPulses. There is no date anyone can promise for this, and Google may never show them for a shared word.

---

## (b) Homepage title and meta description

Why the snippet was a pitch: Google showed exactly the meta description from the live deploy, which ended "from $399 a month. Start with 2 free edits." It was not a Google rewrite; it was our own string.

**Title (shipped), 56 characters:**
`EchoPulse Media | Content, Video, SEO and Website Studio`

Brand first, then what the studio makes. "Content, Video" also helps searchers tell it apart from a volume booster app.

Alternative titles:
- `EchoPulse Media | Done-For-You Content and Website Studio` (57, the current one; fine for the brand query, less descriptive)
- `EchoPulse Media: Content and Website Studio by Lakshya Soni` (59, adds the founder; close to the truncation limit)

**Meta description options (no price, no offer):**

1. **Shipped**, 149 characters:
   `EchoPulse Media is a content and website studio run by Lakshya Soni for founders, coaches and real estate agents: video, SEO, AI search and websites.`
2. 158 characters (the example direction; may be cut at the end on some screens):
   `EchoPulse Media is a content and website studio for founders, coaches and real estate agents, run by Lakshya Soni. Video editing, SEO, AI search and websites.`
3. 153 characters (adds the founding year):
   `EchoPulse Media is a content and website studio founded in 2025 by Lakshya Soni. It makes videos, posts and websites and handles SEO for business owners.`

The same title and option 1 are used for the homepage og:title, og:description, twitter:title and twitter:description. The strings live in `lib/siteMeta.ts` (`HOME_TITLE`, `HOME_DESCRIPTION`).

**Google may rewrite either one.** Google rewrites a large share of titles and descriptions, and does it more often for short brand queries. When it rewrites, it usually pulls from the H1 and the first paragraph. The homepage H1 today is "You run the business. We run the content." and does not contain "EchoPulse Media", so a rewrite would not be entity-first. See "Left for later".

---

## (c) Disambiguation from "EchoPulse: Volume Booster" and the other EchoPulses

**Organization (in `app/layout.tsx`, every page):**
- `name`: "EchoPulse Media"
- `alternateName`: "EchoPulse", "Echo Pulse", "Echo Pulse Media"
- `url`: https://echopulse.media
- `email`: support@echopulse.media (added)
- `logo`: https://echopulse.media/echopulse-media-logo.png, 512 x 512 PNG
- `sameAs`: https://www.linkedin.com/company/echopulse-media/ (the only company profile found in the code or on the site). Lakshya's own LinkedIn (https://www.linkedin.com/in/lakshyasoni/) and X (https://x.com/Lakshya_Creates) sit on the Person node, which is correct because they are personal profiles. No Instagram, YouTube, Google Business Profile, Clutch or Crunchbase URL exists in the code, so none was added. Add each one only once it is live and says "EchoPulse Media".
- `disambiguatingDescription`: now opens by saying it is not the "EchoPulse: Volume Booster" Android app on Google Play and not the Echo Pulse YouTube vocabulary channel, before the existing list (Theraclion device, ECHOPulse echocardiogram model, IIT (ISM) Dhanbad device, echopulse.in, EchoPulse AS, EchoPulse Cloud, Rezono's EchoPulse BI).
- `founder` links to the single Person node for Lakshya Soni (/about/lakshya-soni#person).

**WebSite:** `name` "EchoPulse Media", same `alternateName` list as the Organization (now shared from `lib/siteMeta.ts`), `publisher` links to the Organization.

**Consistent brand name:** every key-page title now ends "| EchoPulse Media", OG `siteName` is "EchoPulse Media" everywhere, the footer says "© 2026 EchoPulse Media", and the footer wordmark link is labelled "EchoPulse Media, home". Still using the short "| EchoPulse" suffix (left alone because they belong to the non-brand work): service detail pages (`app/services/[slug]/page.tsx` fallback), audience plus service pages (`app/[icp]/[service]/page.tsx`) and blog pagination pages.

What schema cannot do: it does not remove the Volume Booster app from the results. Google shows the app because many "echopulse" searchers want it. The way past it is brand demand plus consistent profiles (see e).

---

## (d) Key pages Google is likely to pick as sitelinks

All shipped in this pass and checked in the production build.

| Page | Title | Meta description |
|---|---|---|
| /services | `Services \| EchoPulse Media` (26) | `What EchoPulse Media does: video editing, LinkedIn and social posts, blogs, ad creative, websites, automations, custom software, SEO and AI search.` (147) |
| /pricing | `Pricing \| EchoPulse Media` (25) | `EchoPulse Media plans in USD: 2 free edits, the $299 14-day Pilot, Presence Engine at $399 a month and Growth at $1,997 a month, and what each includes.` (152; prices are template values from `lib/pricing.ts`) |
| /work | `Our Work \| EchoPulse Media` (26) | `Video edits by EchoPulse Media in one place: listing reels, founder videos, podcast clips, YouTube long-form and brand films, each playable on the page.` (152) |
| /free-audit | `Free Digital Presence and AI Search Audit \| EchoPulse Media` (59) | `A free audit by Lakshya Soni, founder of EchoPulse Media: what ChatGPT and Google say about your business, plus your site and social, in a written report.` (154) |
| /blog | `Blog: Content Agency Pricing and Guides \| EchoPulse Media` (57) | `The EchoPulse Media blog: sourced guides and price comparisons on video editing, content, personal branding, SEO and AI search, written by the team.` (148) |
| /about/lakshya-soni | `Lakshya Soni, Founder of EchoPulse Media` (40, unchanged) | `Lakshya Soni founded EchoPulse Media in 2025 and runs it from Bhopal, India. Background, the work Lakshya does on every account, and how to get in touch.` (153) |
| /case-studies | `Case Studies \| EchoPulse Media` (30) | `EchoPulse Media case studies with named clients and live URLs: MagicBNB search and AI search growth, and the Whites & Brights operating system and app.` (151) |

Notes:
- /pricing is the one page where prices belong in the description, because people searching "echopulse pricing" want them. The "No contract." sales line was dropped. The OG and Twitter descriptions on /pricing now use the same template instead of hard-coded prices.
- /work used to end with "Move your mouse to explore, click to watch", which means nothing in a search result or on a phone.
- /blog keeps "Content Agency Pricing" for the non-brand query and leads with "Blog" so it reads as the section if it becomes a sitelink.

---

## (e) Off-site steps for Lakshya

1. **Deploy the branch first.** Nothing below helps much while the live site still has the `/#services` nav link, a 404 at /free-audit and the old pitch description.
2. **Google Search Console (Domain property for echopulse.media):**
   - Sitemaps: submit `https://echopulse.media/sitemap.xml` again after the deploy.
   - URL Inspection: run "Request indexing" for `/`, then `/services`, `/pricing`, `/work`, `/free-audit`, `/blog`, `/case-studies` and `/about/lakshya-soni`.
   - Performance: filter queries containing "echopulse" and compare "echopulse" with "echopulse media" each month. Clicks and click-through on these two queries are the lead indicator for sitelinks.
   - Check "Enhancements" and the Rich Results Test (https://search.google.com/test/rich-results) on the homepage for the Organization and Breadcrumb items after the deploy.
3. **Bing Webmaster Tools:** import the site from Search Console and submit the same sitemap. Bing also feeds Copilot and other AI answers.
4. **Use the full name "EchoPulse Media" everywhere you control,** with a link to https://echopulse.media:
   - LinkedIn company page: name "EchoPulse Media", website https://echopulse.media, the same one-line description as the homepage meta.
   - Lakshya's LinkedIn and X: "Founder, EchoPulse Media" with the site link.
   - Email signature, invoices, proposals, Fiverr or Upwork profiles if any, YouTube channel if one is started.
   When an Instagram, YouTube, Google Business Profile or Clutch profile is live under "EchoPulse Media", send the URL so it can be added to `sameAs`.
5. **Ask people to search the full name.** In posts, DMs, calls and email footers, say "search EchoPulse Media" rather than "search EchoPulse". Each search for the full name that ends on echopulse.media teaches Google the brand is navigational.
6. **Get mentioned by name with a link:** client sites (MagicBNB, Whites & Brights credit lines if they agree), podcast or guest posts, directories that allow a company name and URL. Consistent "EchoPulse Media" mentions are what Google uses to build an entity for the brand.
7. **Fix old listings** that place EchoPulse Media in Gurugram or quote 500+ videos, 10M+ views or 98% (both are noted as out of date in `public/llms.txt`).
8. **Do not chase the Volume Booster app.** Reporting it or bidding on "echopulse" ads will not move it. Brand demand will.

---

## What changed in code (this pass)

- `lib/siteMeta.ts`: new `BRAND_NAME`, `BRAND_ALTERNATE_NAMES`, `BRAND_EMAIL`, `HOME_TITLE`, `HOME_DESCRIPTION`.
- `app/layout.tsx`: default title and description from `lib/siteMeta.ts`; OG title and description neutral (no price); Twitter title and description removed from the layout so pages stop inheriting the homepage's; Organization gets `email` (also on ContactPoint) and the Volume Booster and Echo Pulse YouTube lines in `disambiguatingDescription`; WebSite `alternateName` now includes "Echo Pulse".
- `app/page.tsx`: explicit homepage `metadata` (title, description, canonical).
- `app/services/page.tsx`, `app/pricing/page.tsx`, `app/work/page.tsx`, `app/free-audit/page.tsx`, `app/blog/page.tsx`, `app/about/lakshya-soni/page.tsx`, `app/case-studies/page.tsx`: metadata strings only, as in (d).
- `components/Footer.tsx`: "About Lakshya Soni" link to /about/lakshya-soni; the wordmark link is labelled "EchoPulse Media, home".

## Left for later (outside this pass's files, or a judgment call)

- **Homepage H1** has no brand name. Adding "EchoPulse Media" near the top of the homepage copy (an intro line under the H1 is enough) gives Google an entity-first sentence to use if it rewrites the snippet. This is a content change for the page owner.
- **`public/llms.txt`** still links Services to `https://echopulse.media/#services`; it should be `https://echopulse.media/services`.
- **Nav "FAQ"** points to `/#faq`; `/faq` is a real page and a better sitelink candidate. Left as is because the homepage section highlight relies on the anchor.
- **BreadcrumbList** is missing on /work and the /blog index.
- **/book** meta description says "Tell him ... he would fix"; house style is "Lakshya", not "he".
- **Sitemap and /case-studies** list `founder-200-real-estate-agents` and `working-with-god-rebuild` as case studies. The house proof rule allows only MagicBNB and Whites & Brights; worth confirming with Lakshya.
- **Audience pages** pass their own on-page anchor links to the nav, so the nav there has no links to Services, Pricing or Blog. The footer still covers them.
