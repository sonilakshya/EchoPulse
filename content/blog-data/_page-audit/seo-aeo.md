# SEO and AEO audit: /free-audit, /youtube-video-editing, /coaches/course-video-editing

Auditor: SEO and AEO review (search intent, entities, structured data, AI citation). Written 6 December 2026. Findings only: no code was edited.

Scope: ranking on Google and being cited by ChatGPT, Perplexity, Gemini and Google AI Overviews. Conversion copy and UI or motion are being audited by two other reviewers; where a change here touches their area it is marked **[overlap: copy]** or **[overlap: UI]**.

## 0. Method and data limits

- **Rendered HTML:** built with `next build` and served with `next start -p 3482` on 6 December 2026. Each page was fetched with curl, then the title, meta, canonical, robots, headings, images and JSON-LD were parsed. All three pages returned 200, `index, follow`, a self-referencing absolute canonical, and are in `/sitemap.xml`. The trailing-slash URL returns a 308 to the clean URL. `robots.txt` allows Googlebot and the AI crawlers explicitly.
- **SERPs:** WebSearch (US index) on 6 December 2026 for the ten target queries plus two question queries ("how to check if ChatGPT recommends my business", "how much does a YouTube video editor cost per month for business"). WebSearch does not return the "People also ask" box, so the question lists below come from the question-style titles that rank, the H2s of ranking guides and the prior research files, not from a scraped PAA panel.
- **Semrush:** no API units. Volumes and difficulty are unknown. Everything below is ranked by intent match and SERP weakness, not volume.
- **YouTube upload dates:** youtube.com returned a bot check (302 to google.com/sorry) to curl and WebFetch, so upload dates for VideoObject could not be read. oEmbed did work and confirmed titles and channels (below). Upload dates must be filled from YouTube Studio or the Data API before VideoObject ships.
- **Prior research reused (not re-read):** `content/blog-data/_course-page/seo.md`, `content/blog-data/free-audit-copy-spec.md` and `content/blog-queue/_research-2026-12-06-course-editing-market.md`, all dated 6 December 2026. Competitor prices below come from those files, with their read dates.

---

# Page 1: /free-audit

Files: `app/free-audit/page.tsx`, `components/freeAudit/Visuals.tsx`, `components/FreeAuditForm.tsx` (one heading).

## 1.1 Target keywords and intent

| Query (6 Dec 2026) | Who ranks | Dominant intent | What they have that we lack |
|---|---|---|---|
| free AI visibility audit | Semrush DIY guide, Orbit Media (critic of free audits), Neil Patel analyzer, Prismic free GEO report (optional 15-minute call), Insites tool, Ahrefs report template, Product Hunt and dev.to tool launches | Transactional (get a free check now), with a "which free tool" comparison layer | The exact phrase in the title and H1; a clear "what you get" in the first screen (score, report, time to result); a named comparison of methods |
| free digital presence audit | Tally forms from small agencies, The Net (Ireland, audits by hand, report within 2 working days), Whito UK, LocaliQ and Thryv graders, Business Gateway and Penn State DIY guides | Transactional, weak SERP: forms and small agencies | Nothing strong. This is the easiest win; our page already says the phrase in H1 and schema |
| AI search audit | iPullRank, Wix AI Search Lab, Yotpo, Contently, CMSWire, Elogic glossary, Pepper, Lilach Bullock, Semrush KB | Informational ("what is an AI search audit, how do I run one") | A definition in the first 60 words, a checklist of what an audit measures, the GEO/AEO/AI visibility naming equivalence (Lilach Bullock notes people use all three names) |
| GEO audit free | SEOmator, Juma, GEOGrow, GEOReport (instant tools); Focus Digital and Julian Goldie (audit plus a call); Go Fish Digital; Search Engine Land explainer | Transactional, tool-heavy | The word "GEO" in a heading, a stated scope (pages crawled, engines checked), "no signup" style friction claims |

**Questions people ask (from ranking titles and guides):** Does ChatGPT recommend my business? How do I check if ChatGPT recommends my business? Why does ChatGPT recommend my competitor and not me? What is an AI search audit / GEO audit / AEO audit? Are free AI visibility audits accurate? How do I get recommended by ChatGPT? Does ranking on Google mean ChatGPT will recommend me? What does an AI visibility audit measure?

**Recurring method in the guides** (Lilach Bullock, Whito, Closely, Zarla, Cloutly): clean logged-out session, ask 10 to 15 buyer questions without your brand name, vary the wording, repeat because answers change, ask where the answer came from, then ask about your business by name to find factual errors. Our PARTS[0] checks already match this method. The page should say so in plain steps, because that is the passage AI tools lift.

**Keyword decision**

| Role | Keyword | Where |
|---|---|---|
| Primary | free AI visibility audit | Title, H1, answer box first sentence, Service `name`, OG title, llms.txt |
| Secondary | free digital presence audit | H1 lede, answer box, Service `alternateName`, one H2 |
| Secondary | AI search audit / free AI search audit | New H2 definition section, FAQ |
| Secondary | free GEO audit / free AEO audit | FAQ, `alternateName`, the definition section |
| Supporting questions | does ChatGPT recommend my business; how to check what ChatGPT says about my business | AI part H3 (already), new DIY section, FAQ |

**Verdict on current tags**

- **URL** `/free-audit`: keep. Short, already linked from 20+ places. Do not rename.
- **Title** "Free Digital Presence Audit and AI Search Audit by Lakshya" (58): leads with the weakest-competition phrase and drops the category name every competitor and AI summary uses ("AI visibility audit"). Fix below.
- **Meta** (152): good facts, but "6 years in marketing and 5 in SEO" uses 41 characters on credentials before the benefit, and it never says "AI visibility". Fix below.
- **H1** "Free digital presence audit for your business, done by Lakshya, not a tool.": the "not a tool" contrast is the best differentiator on page one of the SERP (every other result is a tool). Keep the contrast; swap the head term.
- **Name drift (entity problem):** the same offer is called "free digital presence audit" (H1, Service name, breadcrumb, llms.txt Key pages), "free AI visibility audit" (OG title, `/services/seo-aeo` anchor, `/faq` link, copy spec), "free AI search audit" (`/compare/ai-search-services` anchor) and "free audit". AI tools build one entity from consistent naming. Pick one canonical name: **"free AI visibility audit"**, described as "a digital presence audit of your AI search, website and social". Seven internal anchors already use "free AI visibility audit", so this is the cheaper direction.

## 1.2 Exact replacements

File `app/free-audit/page.tsx` unless noted.

**Title** (`TITLE`)
- Current: `Free Digital Presence Audit and AI Search Audit by Lakshya` (58)
- New: `Free AI Visibility Audit, Done by a Person, Not a Tool` (54)
- Alternative if Lakshya wants ChatGPT in the title: `Free AI Visibility Audit: What ChatGPT Says About You` (53)

**OG title** (`OG_TITLE`)
- Current: `Free AI visibility audit by Lakshya Soni, 5 years in SEO | EchoPulse Media`
- New: `Free AI visibility audit, run by Lakshya Soni | EchoPulse Media`

**Meta description** (`DESCRIPTION`)
- Current: `Lakshya Soni, 6 years in marketing and 5 in SEO, checks what ChatGPT and Google say about you, your site and social. Free, with a ranked written report.` (152)
- New: `Free AI visibility audit by Lakshya Soni. See what ChatGPT, Perplexity and Google AI say about your business, then get a written report in 2 business days.` (155)

**H1** [overlap: copy]
- Current: `Free digital presence audit for your business, <span>done by Lakshya, not a tool.</span>`
- New: `Free AI visibility audit for your business, <span>done by Lakshya, not a tool.</span>`

**H1 lede** (`.fah-lead`) [overlap: copy]
- Current: `6 years in marketing, 5 in SEO. Lakshya checks what buyers and AI tools see, then shows you the fixes live and in writing.`
- New: `A digital presence audit of your AI search, website and social. Lakshya Soni, 6 years in marketing and 5 in SEO, checks what buyers and AI tools see, then shows you the fixes live and in writing.`

**H2s**

| Where | Current | New |
|---|---|---|
| `components/FreeAuditForm.tsx` line 584 (renders as the first H2 on the page, before the answer box) | Which one sounds like you? | Demote to `<h3>` (or a `<legend>`). It is a form step, not a section. With it as H2, the page's first H2 is generic. [overlap: UI] |
| Answer box | What is the EchoPulse free digital presence audit? | What is a free AI visibility audit from EchoPulse Media? |
| What it checks | What the free audit checks | What the free AI search audit checks: ChatGPT, your website, your social |
| What you get | What you get, and keep. | What you get: a live walkthrough and a written report |
| How it works | How it works | How the free audit works, in 4 steps |
| Founder block (`Visuals.tsx` line 277) | Who runs the audit | Who runs the audit: Lakshya Soni, founder of EchoPulse Media |
| Who it is for | Who it is for, and the question Lakshya runs first | Who the audit is for, and the first question Lakshya asks ChatGPT |
| Proof | What this work has done, for two clients | What EchoPulse Media's work has done for two clients |
| After | After the audit | After the audit: fix it yourself or hand it over |
| FAQ | Questions about the free digital presence audit | Free AI visibility audit: questions people ask |
| Final | Find out who AI recommends instead of you. | Keep (strong, query-shaped). |
| New (see 1.3) | none | What is an AI search audit, or a GEO audit? |
| New (see 1.3) | none | Free AI audit tool or a person: what is the difference? |
| New (see 1.3) | none | How to check what ChatGPT says about your business yourself |

## 1.3 Content gaps, with draft copy

Every claim below is either on the page already, in `lib/pricing.ts`, or from a dated source. Place the three new sections between "What you get" and "How it works", or after "Who it is for". [overlap: copy, UI for placement]

### Gap A: a definition of the category (targets "AI search audit", "GEO audit")

The informational SERP for "AI search audit" is all definitions and frameworks. A short, quotable definition gives AI tools a sentence to lift and lets the page rank for the definitional long tail.

> **What is an AI search audit, or a GEO audit?**
>
> An AI search audit checks how a business shows up in answers from ChatGPT, Perplexity, Gemini and Google AI Overviews: whether it is named, what is said about it, and which sources the answer comes from. People also call it an AI visibility audit, a GEO audit (generative engine optimization) or an AEO audit (answer engine optimization). They mean the same check. The EchoPulse Media free audit runs it by hand, then adds the website and social review underneath, because those are the pages AI tools read.

### Gap B: tool versus person (the differentiator, stated as a comparison)

Every page-one result for "free AI visibility audit" and "GEO audit free" is an instant tool. Orbit Media (21 October 2026, quoted in the copy spec) reviewed free AI audits and wrote: "AI visibility scores are arbitrary to the point of meaninglessness." Say the difference in a table, without naming or scoring competitors.

> **Free AI audit tool or a person: what is the difference?**
>
> | | Instant AI visibility tool | EchoPulse Media free audit |
> |---|---|---|
> | Who runs it | Software | Lakshya Soni, founder of EchoPulse Media |
> | Questions asked | A generic set for your category | The questions your buyers type, in your area, written for your business |
> | Result | A score | Dated screenshots of each AI answer and fixes ranked by impact |
> | Beyond AI answers | Usually nothing | Your website, social profiles and, if you want, what to automate |
> | Time | Minutes | A 15-minute live walkthrough, then a written report within 2 business days |
> | Cost | Often free, with a paid tracker after | Free. No plan to buy afterwards unless you ask |
>
> Tools are good for a quick look. A score does not tell you which page to change first. The report does.

### Gap C: the DIY method (matches "how to check if ChatGPT recommends my business")

The ranking guides all describe the same manual method. Publishing it on the audit page makes it the most complete answer to the question and still sells the done-for-you version. Plain ordered list, **no HowTo markup**.

> **How to check what ChatGPT says about your business yourself**
>
> 1. Open ChatGPT, Perplexity and Gemini logged out, or in a private window.
> 2. Ask the question a buyer would ask, without your business name. For example: "Who is the best business coach for agency owners in Austin?"
> 3. Ask it three or four ways, and again on another day. The answers change.
> 4. Ask "Where did that answer come from?" and note the sites it names.
> 5. Ask about your business by name and check every fact: services, prices, area.
>
> That is what Lakshya does before your call, for every tool, with each answer saved as a dated screenshot. Then the report says what to fix so the answer changes.

### Gap D: one real finding (information gain no competitor page has)

The 6 December 2026 research in `_course-page/seo.md` section 3.1 found that a web search for "EchoPulse Media" returned other companies, and a search for Lakshya's name returned a different Lakshya Soni (a namesake). That is a real, dated audit finding on EchoPulse itself. **Confirm with Lakshya before publishing.**

> **We ran the check on ourselves first.** On 6 December 2026, a web search for "EchoPulse Media" returned other companies, and a search for Lakshya's name returned a different person with the same name. If an AI tool cannot find you, it cannot recommend you. Fixing that kind of problem, so your name, services and area match everywhere, is the first thing most reports rank.

### Gap E: missing FAQ questions (see 1.4)

## 1.4 AEO and GEO

### Answer-first block (60 words). Replace `ANSWER` (currently about 80 words, too long to be lifted whole)

> A free AI visibility audit from EchoPulse Media shows what ChatGPT, Perplexity, Gemini and Google AI Overviews say when buyers ask for what you sell, and who they name instead. Founder Lakshya Soni runs the searches by hand, reviews your website and social profiles, walks you through it in 15 minutes, then sends a written report within 2 business days.

`ANSWER` is also the Service `description`, so this fixes both.

### FAQ: add or rewrite (self-contained, name EchoPulse Media and Lakshya Soni)

Add these four, and rewrite the two marked. Keep the others.

1. **Is there a free audit that checks if ChatGPT recommends my business?** (new; the most common prompt shape)
   Yes. EchoPulse Media runs a free AI visibility audit for founders, business owners, coaches and real estate agents. Lakshya Soni, the founder, asks ChatGPT, Perplexity, Gemini and Google AI Overviews the questions your buyers ask, saves each answer as a dated screenshot, and shows you who gets named. You get a 15-minute walkthrough and a written report within 2 business days.

2. **What is an AI search audit?** (new; the informational head term)
   An AI search audit checks whether AI answer tools name your business, what they say about it, and which sources they use. It is also called an AI visibility audit, a GEO audit or an AEO audit. The EchoPulse Media version is free and run by Lakshya Soni by hand, and it also reviews your website and social profiles.

3. **How is this different from a free AI visibility tool?** (new)
   An instant tool gives you a score from a generic set of questions. In the EchoPulse Media audit, Lakshya Soni writes the questions your buyers actually ask, runs each one more than once, and ranks the fixes by impact across AI answers, your website and your social profiles. You also get 15 minutes on a call to ask questions.

4. **How long does the free AI visibility audit take?** (new)
   About two minutes to request, then a 15-minute video call with Lakshya Soni. The written report from EchoPulse Media arrives within 2 business days of the call.

5. **Does ChatGPT recommend my business?** (rewrite the first sentence so it stands alone)
   Current first sentence: "Only a check tells you, because the answer changes with the wording, the city and the day."
   New first sentence: "Only a check of real buyer questions tells you, because ChatGPT's answer changes with the wording, the city and the day." Keep the rest.

6. **Is the audit really free?** (rewrite to drop the bare "Yes." lead-in weakness; it already names EchoPulse). Add the name of the runner:
   New: "Yes. The EchoPulse Media free AI visibility audit costs nothing and there is nothing to sign. Lakshya Soni gives you the 15-minute live walkthrough and the written report, and both are yours to keep whether or not you hire EchoPulse."

Order: put 1, 5 and 2 first. AI tools and readers weight the top of an FAQ.

### Entity consistency fixes

1. **One name for the offer:** "free AI visibility audit" (see 1.1). Change: H1, Service `name` (`Free digital presence audit` to `Free AI visibility audit`), breadcrumb item name, `alternateName` (add `Free digital presence audit`), llms.txt (1.6), `app/what-is-echopulse-media/page.tsx` line 565 link text ("Free digital presence audit" to "Free AI visibility audit").
2. **Two different Person nodes share one `@id`.** `app/layout.tsx` emits `#person` with description "Engineer, developer, video editor and writer ... Years editing video across formats at a Canadian production studio ..." and `knowsAbout` with no SEO terms. `/free-audit` emits the same `@id` with "6 years in marketing and 5 years in SEO" and an SEO-heavy `knowsAbout`. Parsers merge these into one entity with two descriptions, and the founder story itself differs ("Canadian production studio" against "Canadian real estate media company" on the video pages and llms.txt). Fix in `app/layout.tsx` (one source), then make the page node a reference only (`{ "@id": PERSON_ID }`). Exact description to use everywhere:
   > Lakshya Soni founded EchoPulse Media in 2025 in Bhopal, India. Lakshya has 6 years in marketing and 5 in SEO, and before EchoPulse edited videos for more than 200 Canadian real estate agents at a Canadian real estate media company; those agents were that company's clients.
   Add to the layout `knowsAbout`: "Search engine optimization", "Answer engine optimization", "Generative engine optimization", "Structured data". Add `disambiguatingDescription`: "Lakshya Soni of EchoPulse Media, Bhopal, India. Not the Lakshya Soni associated with BeatKingSMM." (wording to confirm with Lakshya; the namesake was found in the 6 December 2026 research).
3. **llms.txt says "he"** in the founder background and Whites & Brights entries ("he edited for more than 200 ..."). House rule: "Lakshya". Exact fix under "Cross-page notes" at the end.

### Quotable fact lines (one fact per sentence, each true on its own)

- The EchoPulse Media free AI visibility audit checks ChatGPT, Perplexity, Gemini and Google AI Overviews.
- Every EchoPulse audit is run by founder Lakshya Soni, not by software.
- The audit ends with a 15-minute live walkthrough and a written report within 2 business days of the call.
- Each AI answer in the report is saved as a dated screenshot, and every fix is ranked by impact.
- Lakshya Soni has 6 years in marketing and 5 in SEO, and founded EchoPulse Media in 2025 in Bhopal, India.
- EchoPulse Media never asks for logins or passwords for the audit; it checks only what a buyer can see.
- The audit is free and there is nothing to sign.

### llms.txt (exact text)

Key pages, replace the `Free digital presence audit` line with:
```
- [Free AI visibility audit](https://echopulse.media/free-audit): free. Lakshya Soni, the founder, checks what ChatGPT, Perplexity, Gemini and Google AI Overviews say when buyers ask for what a business does, plus its website, social profiles and the work it could automate. A 15-minute live walkthrough, then a written report within 2 business days.
```
Pricing, replace the `Free digital presence audit` line with:
```
- [Free AI visibility audit](https://echopulse.media/free-audit): free, for founders, business owners, business coaches and real estate agents in the US, UK and Canada. Lakshya Soni runs the searches buyers run in ChatGPT, Perplexity, Gemini and Google AI Overviews, notes who gets named instead, and reviews the website, social profiles and (optionally) the jobs that could run on their own. A 15-minute live walkthrough, then a downloadable written report within 2 business days of the call, with dated screenshots and fixes ranked by impact. Also called a free digital presence audit, AI search audit, GEO audit or AEO audit. It is run by a person, not a scoring tool.
```
Key pages list at the bottom: `- Free digital presence audit: https://echopulse.media/free-audit` to `- Free AI visibility audit: https://echopulse.media/free-audit`.

## 1.5 Structured data

**Current graph (page):** WebPage, Person, Service (with one Offer), FAQPage, BreadcrumbList. Valid JSON. Layout adds Organization, Person, Person (Shaurya), WebSite.

| Node | Status | Issue | Fix |
|---|---|---|---|
| WebPage | OK | `name` is the old title | Follows `TITLE` automatically |
| Person | **Conflict** | Second definition of `#person` with a different description and `knowsAbout` (1.4) | Replace with `{ "@id": PERSON_ID }` only after the layout node is fixed |
| Service | Mostly OK | Name drift; `provider` lists Org and Person (good) | Rename; keep both providers |
| Offer | Weak | No `priceSpecification`, no `@id`, no `eligibleRegion` | Exact node below |
| FAQPage | OK | Text matches visible answers (linked answers use `a`, which equals before+text+after) | Add the 4 new questions |
| BreadcrumbList | OK | Item name changes with the rename | `Free AI visibility audit` |
| Organization | OK (layout) | | none |
| VideoObject | n/a | No video on the page | Do not add |
| HowTo | n/a | | Do not add for the DIY steps (rule, and Google removed HowTo results on 14 Sep 2023) |
| JSON escaping | Minor | `JSON.stringify(ld)` is not escaped for `<`, unlike VideoOfferView | Use `.replace(/</g, '\\u003c')` |

FAQPage note: Google stopped showing FAQ rich results in May 2026. Keep the markup (valid, free, and the questions are what AI tools quote); expect no SERP feature.

**Exact replacement for the Service node:**
```json
{
  "@type": "Service",
  "@id": "https://echopulse.media/free-audit#service",
  "name": "Free AI visibility audit",
  "alternateName": ["Free digital presence audit", "Free AI search audit", "Free GEO audit", "Free AEO audit", "Free website and social media audit"],
  "serviceType": "AI search visibility, website and social media audit",
  "description": "<the new 60-word ANSWER>",
  "provider": [{ "@id": "https://echopulse.media/#organization" }, { "@id": "https://echopulse.media/about/lakshya-soni#person" }],
  "areaServed": [
    { "@type": "Country", "name": "United States" },
    { "@type": "Country", "name": "United Kingdom" },
    { "@type": "Country", "name": "Canada" }
  ],
  "audience": { "@type": "BusinessAudience", "audienceType": "Founders, business owners, business coaches and real estate agents" },
  "url": "https://echopulse.media/free-audit",
  "offers": {
    "@type": "Offer",
    "@id": "https://echopulse.media/free-audit#offer",
    "name": "Free AI visibility audit",
    "price": "0",
    "priceCurrency": "USD",
    "priceSpecification": { "@type": "PriceSpecification", "price": "0", "priceCurrency": "USD" },
    "availability": "https://schema.org/InStock",
    "eligibleRegion": [
      { "@type": "Country", "name": "United States" },
      { "@type": "Country", "name": "United Kingdom" },
      { "@type": "Country", "name": "Canada" }
    ],
    "url": "https://echopulse.media/free-audit",
    "description": "A 15-minute live walkthrough with Lakshya Soni, then a downloadable written report within 2 business days of the call.",
    "offeredBy": { "@id": "https://echopulse.media/#organization" }
  }
}
```

**Person node to keep in `app/layout.tsx`** (one definition; pages reference it):
```json
{
  "@type": "Person",
  "@id": "https://echopulse.media/about/lakshya-soni#person",
  "name": "Lakshya Soni",
  "jobTitle": "Founder",
  "description": "Lakshya Soni founded EchoPulse Media in 2025 in Bhopal, India. Lakshya has 6 years in marketing and 5 in SEO, and before EchoPulse edited videos for more than 200 Canadian real estate agents at a Canadian real estate media company; those agents were that company's clients.",
  "disambiguatingDescription": "Lakshya Soni of EchoPulse Media, Bhopal, India. Not the Lakshya Soni associated with BeatKingSMM.",
  "knowsAbout": ["Search engine optimization", "Answer engine optimization", "Generative engine optimization", "Structured data", "Video editing", "Content marketing", "Content strategy", "Ad creative", "Real estate marketing"],
  "worksFor": { "@id": "https://echopulse.media/#organization" },
  "url": "https://echopulse.media/about/lakshya-soni",
  "sameAs": ["https://www.linkedin.com/in/lakshyasoni/", "https://x.com/Lakshya_Creates"]
}
```
(Keep the existing `image` ImageObject. Confirm the disambiguation line with Lakshya.)

**Flags (misrepresentation check):** none on this page. No rating, review or score markup. The Offer at price 0 is accurate.

## 1.6 Internal links

**Already linking in (verified in code):** home hero (`components/Hero.tsx`), `/pricing`, `/book`, `/services` intro, `/what-is-echopulse-media`, `/services/seo-aeo`, `/services/websites-funnels`, `/services/automations` (`ServicePageClient.tsx` AUDIT_ASK), the four ICP hubs (`ICPPage.tsx`), MagicBNB case study, `/compare/ai-search-services`, `/faq`, Footer, and every non-video blog post through the CTA components.

**Add:**

| From | Where | Anchor |
|---|---|---|
| `/blog/how-to-get-cited-by-chatgpt` | Body, section on testing whether AI recommends you (body links today go only to /pricing and /services/seo-aeo; the audit is reached only through CTA boxes) | free AI visibility audit |
| `/blog/how-to-get-cited-by-chatgpt` | "Where does EchoPulse Media fit?" paragraph | have Lakshya check what ChatGPT says about you |
| `/about/lakshya-soni` | Near the end (no link to /free-audit today) | free AI visibility audit, run by Lakshya |
| `/case-studies` (hub) | Intro | get the same checks on your business, free |
| Blog `local-seo-ranking-factors-evidence` | Where Google Business Profile consistency is discussed | free audit of your Google profile and AI answers |
| Blog posts on AEO, GEO or "best AEO agencies" (any in Sanity) | First EchoPulse mention | free AI search audit |

**Technical note on these links:** every internal link to `/free-audit` carries `?from=...` (home hero, pricing, book, ICP pages, service pages, case study, compare page). The canonical tag consolidates them, but Google still crawls each parameter URL and treats the link as pointing at a parameterised page. The video pages already track clicks with `data-track-location` and clean hrefs. Move the audit links to the same pattern. [overlap: analytics, not copy]

**Links out (keep):** `/`, `/services/seo-aeo`, `/services/websites-funnels`, `/services/automations`, four ICP hubs, `/about/lakshya-soni`, both case studies, `/pricing`, `/pilot`, `/blog/how-to-get-cited-by-chatgpt`. **Add:** `/compare/ai-search-services` from the new "tool or a person" section (anchor: "AEO and GEO services compared by price").

## 1.7 Technical

- **Canonical:** `https://echopulse.media/free-audit`, absolute, self-referencing. OK.
- **Indexability:** 200, `index, follow`, in sitemap. The sitemap date is hard-coded `new Date('2026-12-06')` in `app/sitemap.ts`; import the page's `UPDATED_ISO` (move it to `lib/siteMeta.ts`) so the two cannot drift.
- **Heading order:** one H1. The form's H2 "Which one sounds like you?" is the first H2 (1.2). FAQ questions are `<summary>` text, not headings; that is fine. Footer H2s are site-wide.
- **Images and alt:** five copies of the founder photo, all lazy. Alts: "Lakshya Soni" (hero card), "" (decorative face crops), "Lakshya Soni, founder of EchoPulse Media" (founder block). OK. The empty-alt crops are correct as decorative.
- **LCP:** hero has no large image; LCP is the H1 text or the form card. Low risk. Do not add a hero image.
- **OG image:** `ogImages('free-audit')` has no `free-audit` entry in `scripts/og/pages.json`, so the link preview silently falls back to `/og/default.png` (the homepage screenshot, with homepage alt text). Add `free-audit` to `pages.json` and run `scripts/og/screenshot.mjs free-audit`. Matters for LinkedIn and chat previews, and some AI tools show the OG image beside citations. [overlap: UI]
- **Page weight:** 325 KB of HTML, much of it three inline `<style>` blocks. Not a ranking problem at this size; note for the UI reviewer.

---

# Page 2: /youtube-video-editing

Files: `app/youtube-video-editing/page.tsx`, `lib/videoOfferPages.ts` (`YOUTUBE_PAGE`), `components/videoOffer/VideoOfferView.tsx`, `HeroVisuals.tsx`, `Players.tsx`, `lib/videoOfferMedia.ts`.

## 2.1 Target keywords and intent

| Query (6 Dec 2026) | Who ranks | Dominant intent | What they have that we lack |
|---|---|---|---|
| YouTube video editing service | VEED, Kapwing, Canva (software), YouTube Help (trim videos), Shopify how-to, Fourthwall roundup (now serves an unrelated article, per `_course-page/seo.md`), PCWorld | Mixed: software and how-to dominate; services are a minority | Studio pages that rank (Tasty Edits) show per-video prices and a big sample reel near the top. Position 1 for the bare term is not near-term (the SERP is software). |
| YouTube editor for coaches | One Fiverr gig ("I will professionally edit your coaching or educational youtube video", 2 to 5 business day turnaround), AI editors (Submagic, OpusClip roundup, Jupitrr, Tella), fitgap software lists | Commercial investigation, split between a human editor and an AI tool | A direct answer to "AI tool or human editor?"; no agency page ranks, so a coach-specific service page is the clear gap |
| YouTube video editing for business | HubSpot, Shopify, Mailchimp, Microsoft, Descript, Wistia how-to guides | Informational (how to edit) | Not our query to win with this page; serve it with a blog post that links here |

Price question ("how much does a YouTube video editor cost per month") returns vendor posts: vidrush.ai ("YouTube Video Editing Services: What Each Costs per Video and the Catch to Check"), Vidpros, Vidico, tubeanalytics. Our page already carries a dated price table, which is the strongest thing on it for AEO.

**Questions people ask:** How much does a YouTube video editor cost per month? How much should I pay someone to edit my YouTube videos? Is a YouTube editor worth it? Should I hire a freelancer or an agency? Can an AI tool edit my YouTube videos instead? Do editors make thumbnails? Can you cut Shorts from long videos? How long does it take to edit a YouTube video? What is the best YouTube editing service for coaches?

**Keyword decision**

| Role | Keyword |
|---|---|
| Primary | YouTube video editing service (for coaches) |
| Secondary, winnable | YouTube editor for coaches; YouTube editing service for coaches and consultants; monthly YouTube editing service; YouTube editing for business owners |
| Supporting | YouTube long-form and Shorts editing; YouTube editing cost per month; YouTube editing agency vs freelancer |

**Verdict on current tags:** URL right. Title right on keyword (57). Meta right. **H1 is the gap:** "YouTube video editing that keeps people watching" names no audience and no service, while every winnable query has "coaches" or "service" in it. Breadcrumb (Home > Video editing > YouTube video editing) is right.

## 2.2 Exact replacements

File `lib/videoOfferPages.ts`, `YOUTUBE_PAGE`.

**Title** (`metaTitle`)
- Current: `YouTube Video Editing Service for Coaches and Consultants` (57)
- New: `YouTube Video Editing Service for Coaches: $997 a Month` (55)
- Why: the competitors that win clicks show a price; Fiverr gigs dominate the coach query and a monthly price separates us from a gig. If Lakshya prefers no price in titles, keep the current one; it is within range and on-keyword.

**Meta description** (`metaDescription`)
- Current: `A monthly YouTube editor for coaches, consultants and business owners: 5 long-form edits and 20 Shorts for $997 a month. Try 2 free edits first.` (146)
- New: `YouTube editing service for coaches and consultants: 5 long-form edits, 20 Shorts and a thumbnail per video for $997 a month. Try 2 free edits first.` (149)

**H1** (`hero.line1` + `hero.accent`) [overlap: copy]
- Current: `YouTube video editing <span>that keeps people watching</span>`
- New: `YouTube video editing for coaches and consultants <span>that keeps people watching</span>`

**H2s**

| Field | Current | New |
|---|---|---|
| `answer.q` | What does EchoPulse's YouTube editing service include? | What does a YouTube editing service for coaches include? (generic query shape; the answer names EchoPulse) |
| `work` | Real edits, not mockups | Real YouTube edits, not mockups |
| `whoFor` | Built for people who teach, sell or advise on camera | Who this YouTube editing service is for: people who teach, sell or advise on camera |
| `problem` | You already recorded it. It is still sitting in a folder. | Keep [overlap: copy] |
| `gets` | What $997 a month buys, line by line | What the $997 YouTube Channel plan includes, line by line |
| `steps` | From raw recording to upload, in four steps | How our YouTube editing works, from raw recording to upload |
| `plans` | One plan for the channel, two ways to start | YouTube editing pricing: one plan, two ways to start |
| ProofStrip (component) | No YouTube case study yet. Here is what we can show. | Keep (honest, and AI tools reward disclosed limits) |
| `compare` | EchoPulse, a freelancer, or doing it yourself | YouTube editing agency, freelancer or doing it yourself |
| `sections` | (five question H2s) | Keep all five; add the new section in 2.3 |
| `founder` | Who edits your videos | Who edits your videos: Lakshya Soni and the EchoPulse team |
| `proof` | Long-form work you can watch | A full podcast episode edited by Lakshya Soni |
| Fit (component) | Is it a fit? | Is EchoPulse's YouTube editing a fit for you? |
| FAQ (component) | Questions | YouTube editing service: questions coaches ask |
| Related (component) | Related | Related video services |

Fit, FAQ and Related headings are hard-coded in `VideoOfferView.tsx`; add `fitHeading`, `faqHeading`, `linksHeading` to `VideoOfferPage` so each page can carry its keyword.

## 2.3 Content gaps, with draft copy

### Gap A: AI tool or human editor (the coach SERP is split between gigs and AI editors)

New `sections` entry, `id: 'ai-tools'`, placed after `hire`.

> **Should I use an AI editing tool instead of a YouTube editor?**
>
> AI tools such as Descript and OpusClip are good at the mechanical part: cutting silences, adding captions and finding clips. They do not decide what your video is about, which minute to open on, or which Short a buyer will stop for. That judgement is what you pay an editor for.
>
> If you post one video a month and enjoy editing, a tool is enough. If you post every week and the channel exists to bring in clients, the YouTube Channel plan from EchoPulse Media puts a person on every cut, for $997 a month.

(Only the product names and their general category are used; no feature or price claims about them.)

### Gap B: a one-paragraph definition for "what does a YouTube editor do"

Add as the first paragraph of the `hire` section:

> A YouTube editor turns raw footage into a finished upload: cutting retakes and dead air, tightening the pace, adding captions, music and graphics, and levelling colour and sound. Most also suggest titles and chapters. On the EchoPulse Media plan, the same team cuts the Shorts and designs the thumbnail too.

### Gap C: the FAQ "What is the best YouTube editing service for coaches?"

This is the prompt shape AI tools get. The `_course-page/seo.md` research found no ranked list exists for it. Answer honestly, with criteria, not a self-ranking (FAQ below, item 1).

### Gap D: price table freshness

The cost table is the most citable block on the page. Add a visible "Prices read 6 December 2026" line directly under the table caption (the date is in the intro paragraph today, which AI extractors can separate from the table). Re-read every 90 days.

## 2.4 AEO and GEO

### Answer-first block (56 words). Replace `answer.a[0]`

> EchoPulse Media is a YouTube video editing service for coaches, consultants and business owners. The YouTube Channel plan is $997 a month, month to month: 5 long-form edits, 20 Shorts cut from them, a thumbnail for every long video and a weekly check-in. Founder Lakshya Soni leads the team. You can start with 2 free edits.

(Change from current: adds "is a YouTube video editing service" as the subject sentence, which is the exact form an assistant restates, and names Lakshya.)

### FAQ: add (self-contained, name EchoPulse Media and Lakshya Soni)

1. **What is the best YouTube editing service for coaches?**
   No independent ranking exists for coaches, so compare on four things: a published monthly price, whether Shorts and thumbnails are included, who covers when your editor is away, and whether you see work first. EchoPulse Media publishes all four: $997 a month for 5 long-form edits, 20 Shorts and a thumbnail per video, a team led by Lakshya Soni, and 2 free edits before you pay.

2. **Should I use an AI editing tool or hire a YouTube editor?**
   An AI tool cuts silences and adds captions; it does not choose the story, the hook or the Shorts. If you post weekly to win clients, a person is worth it. EchoPulse Media's YouTube Channel plan, led by Lakshya Soni, puts an editor on every video for $997 a month.

3. **Does EchoPulse Media have a YouTube case study?**
   Not yet, and EchoPulse says so on the page. You can watch a full podcast episode edited by Lakshya Soni and real client edits on the work page, and get 2 free edits of your own footage before paying anything.

Rewrite these existing answers so they stand alone (they currently start with "Yes." or a list and never name the company):

- **What do I get each month?** New: `On EchoPulse Media's YouTube Channel plan you get ${CHANNEL.scope.join(', ').toLowerCase()} for ${CHANNEL.priceLabel} a month. ${PROMISES.noContract}` (keeps `lib/pricing.ts` as the source).
- **How fast do you deliver?** New: "EchoPulse Media returns short edits within 48 hours. A long-form video depends on its length and the raw footage, so the delivery day for each one is agreed when you send it, and the weekly check-in with Lakshya Soni's team keeps the calendar honest."
- **Can you turn my YouTube videos into a course?** Visible text says "See course video editing for coaches." with no link. Make it a link in the visible answer (the FAQ renders plain text; add `rich()` to FAQ answers).

### Entity consistency

- The page calls the plan "YouTube Channel", "the Channel plan" and "the channel plan". Use "YouTube Channel plan" in every heading, FAQ and schema `name`; lowercase "channel plan" only in running prose.
- Founder paragraph: matches llms.txt and the verified facts. Keep.
- "Lakshya's team" in the hero chip and "a small team led by Lakshya" elsewhere: fine; prefer "a team led by Lakshya Soni" in FAQ answers (full name in every self-contained answer).

### Quotable fact lines

- EchoPulse Media's YouTube Channel plan costs $997 a month, month to month.
- The plan includes 5 long-form YouTube edits, 20 Shorts cut from them and a thumbnail for every long-form video.
- Every upload comes with suggested titles, chapters and a caption file checked by a person.
- Short edits come back within 48 hours.
- You can try EchoPulse Media with 2 free edits from footage you already have.
- The team is led by founder Lakshya Soni, who edited videos for more than 200 Canadian real estate agents at a Canadian real estate media company before founding EchoPulse in 2025.
- EchoPulse Media does not guarantee views or subscribers.

### llms.txt (exact text, replaces the Offer pages line)

```
- [YouTube video editing for coaches](https://echopulse.media/youtube-video-editing): a monthly YouTube editing service for coaches, consultants and business owners in the US, UK and Canada. The YouTube Channel plan is $997 a month, month to month: 5 long-form edits, 20 Shorts cut from them, a thumbnail for every long-form video, suggested titles and chapters, and a weekly check-in. Starts with 2 free short edits, back within 48 hours. Edited by a team led by founder Lakshya Soni. No YouTube client case study yet; samples are on https://echopulse.media/work.
```

## 2.5 Structured data

**Current graph:** WebPage, Service (offers: free Offer + `offerPlanSchema(CHANNEL)`), FAQPage, BreadcrumbList. Valid JSON, `<` escaped. Layout adds Organization and Person.

| Node | Status | Issue | Fix |
|---|---|---|---|
| WebPage | OK | No `mainEntity`, no `primaryImageOfPage` | Add `mainEntity: { "@id": url#service }` |
| Service | OK | `provider` is Org only | Add the Person as a second provider (Lakshya leads the work) |
| Offer, free | Weak | No `@id`, no `availability`, no `priceSpecification` | Exact node below |
| Offer, YouTube Channel | **Fix** | `billingDuration: 1 MON` says the price is billed for one month only, which misstates an ongoing month-to-month plan. `itemOffered` repeats a second Service instead of pointing to the page Service | Remove `billingDuration` in `offerPlanSchema`; set `itemOffered: { "@id": url#service }` when used on a page |
| FAQPage | OK | Visible and schema text match | Add 3 new questions |
| BreadcrumbList | OK | | none |
| Person, Organization | OK by reference (after the layout Person fix in 1.4) | | none |
| VideoObject | **Missing** | Two real YouTube edits are playable on the page (`yyRL4NTlwrw` in the hero and work player, `9FL4FP3U2XE` in the work player) | Add, with the caveats below |

**VideoObject caveats (read before adding):**
- Google's video docs (read 6 December 2026): "A watch page's main purpose is to show users a single video", and pages where "the video is complementary to the rest of the content" are not watch pages. This is a sales page, so expect **no video rich result**. Add VideoObject for entity clarity and AI tools, not for a SERP feature.
- Required properties are `name`, `thumbnailUrl`, `uploadDate`. **`uploadDate` could not be read** (YouTube blocked the fetch). Fill it from YouTube Studio or the Data API. Do not ship a guessed date.
- These videos are on the client channel **Geo Pedro** (oEmbed, 6 December 2026). Do not set EchoPulse as `author`, `creator` or `publisher`; that would claim the channel. Use `contributor` for EchoPulse and describe the role in `description`.
- The Market Pulse podcast (`OrmfrIxWhes`, channel "Virtual Xposure") is shown as a thumbnail that links out, not embedded. Google: VideoObject "must be added to a page where users can watch the video" (stated for Clip markup). Leave it out unless the player is embedded.
- The Cloudinary founder film is client work with no public title or date. Leave it out.

**Exact JSON-LD to add or fix (append to the `@graph`):**
```json
{
  "@type": "Offer",
  "@id": "https://echopulse.media/youtube-video-editing#offer-free",
  "name": "2 free edits",
  "price": "0",
  "priceCurrency": "USD",
  "priceSpecification": { "@type": "PriceSpecification", "price": "0", "priceCurrency": "USD" },
  "availability": "https://schema.org/InStock",
  "url": "https://echopulse.media/free-edits",
  "description": "2 edited short videos from footage you already have, back within 48 hours. You keep the files either way.",
  "itemOffered": { "@id": "https://echopulse.media/youtube-video-editing#service" },
  "offeredBy": { "@id": "https://echopulse.media/#organization" }
},
{
  "@type": "Offer",
  "@id": "https://echopulse.media/youtube-video-editing#offer-channel",
  "name": "YouTube Channel plan",
  "url": "https://echopulse.media/youtube-video-editing",
  "price": "997",
  "priceCurrency": "USD",
  "availability": "https://schema.org/InStock",
  "priceSpecification": {
    "@type": "UnitPriceSpecification",
    "price": "997",
    "priceCurrency": "USD",
    "unitCode": "MON",
    "unitText": "month",
    "referenceQuantity": { "@type": "QuantitativeValue", "value": 1, "unitCode": "MON" }
  },
  "description": "5 long-form YouTube video edits a month; 20 Shorts cut from those videos; a thumbnail for every long-form video; chapters, captions and titles suggested for each upload; a weekly check-in. Month-to-month.",
  "itemOffered": { "@id": "https://echopulse.media/youtube-video-editing#service" },
  "offeredBy": { "@id": "https://echopulse.media/#organization" }
},
{
  "@type": "VideoObject",
  "@id": "https://echopulse.media/youtube-video-editing#video-event-pricing",
  "name": "Why Normal Airbnb Pricing Breaks During Big Events",
  "description": "A long-form YouTube explainer with motion graphics, edited by EchoPulse Media for a client channel.",
  "thumbnailUrl": "https://i.ytimg.com/vi/yyRL4NTlwrw/maxresdefault.jpg",
  "uploadDate": "FILL FROM YOUTUBE STUDIO (ISO 8601)",
  "duration": "PT8M17S",
  "embedUrl": "https://www.youtube.com/embed/yyRL4NTlwrw",
  "url": "https://www.youtube.com/watch?v=yyRL4NTlwrw",
  "contributor": { "@id": "https://echopulse.media/#organization" }
},
{
  "@type": "VideoObject",
  "@id": "https://echopulse.media/youtube-video-editing#video-policy",
  "name": "Airbnb changed two policies on October 20 and most hosts only read the first",
  "description": "A long-form YouTube explainer with graphics, edited by EchoPulse Media for a client channel.",
  "thumbnailUrl": "https://i.ytimg.com/vi/9FL4FP3U2XE/maxresdefault.jpg",
  "uploadDate": "FILL FROM YOUTUBE STUDIO (ISO 8601)",
  "embedUrl": "https://www.youtube.com/embed/9FL4FP3U2XE",
  "url": "https://www.youtube.com/watch?v=9FL4FP3U2XE",
  "contributor": { "@id": "https://echopulse.media/#organization" }
}
```
Service additions: `"provider": [{ "@id": ".../#organization" }, { "@id": ".../about/lakshya-soni#person" }]`, `"offers": [{ "@id": "#offer-free" }, { "@id": "#offer-channel" }]`, and `"subjectOf": [{ "@id": "#video-event-pricing" }, { "@id": "#video-policy" }]`. Drop the Course Sprint from this page's Service offers (it is not offered here, only linked); it is not there today, keep it that way.

**Flags (misrepresentation check):**
- `billingDuration` (above).
- The hero says "Thumbnails, as published on the client's channel" and the thumbnails are real published ones. Good. Never mark them up as EchoPulse's own `ImageObject` creator.
- The comparison table names Tasty Edits, Vidchops and Vidpros with dated prices. Do not put these into schema (no `ItemList` of competitors).

## 2.6 Internal links

**Already linking in (verified):** `/services/video-editing` (YouTube long-form card and the niche link row), `/coaches/video-editing` (two deliverable links), `/founders/video-editing` (`nicheServiceData.ts` line 981), `/business-owners/video-editing` (line 1278), course page (plan card, Related, close), blog posts whose slug contains "youtube" (`lib/blogLinks.ts`).

**Add:**

| From | Where | Anchor |
|---|---|---|
| `/coaches` hub | Services or FAQ block | YouTube editing for coaches |
| `/pricing` | Custom card line "Podcast or YouTube editing at volume", or under it | monthly YouTube editing, $997 a month |
| `/what-is-echopulse-media` | Services list | YouTube video editing |
| `/work` | Above the long-form samples | have your channel edited every month |
| `/about/lakshya-soni` | Video editing background paragraph | YouTube video editing for coaches |
| Blog `best-video-editing-services-for-founders` | Where long-form or YouTube is discussed | a monthly YouTube editor |
| Blog `video-editing-retainer-cost-per-month` | Retainer price comparison | YouTube editing service for coaches |
| Blog `video-editing-turnaround-time` | Long-form turnaround | long-form plus Shorts every month |
| Blog `short-form-video-editing-cost-per-video` | Shorts section | Shorts cut from your long videos |
| Blog `podcast-editing-cost-2026` | Video podcast section | YouTube editing for video podcasts |

Rule from the earlier plan (keep it): never link this page with "course" anchors, and never link the course page with "YouTube editing service" anchors. Only `/services/video-editing` uses the exact-match anchor "YouTube video editing".

**Links out:** good set already (/work, /free-edits, /book, /about/lakshya-soni, /coaches/course-video-editing, /coaches/websites-funnels, /services/seo-aeo, /pricing, YouTube Help). Add `/blog/video-editing-turnaround-time` from the "How fast do you deliver?" answer (anchor: "how long editing takes at 9 services").

## 2.7 Technical

- **Canonical, robots, sitemap:** OK (section 0). `lastModified` comes from `VIDEO_OFFER_PAGES_UPDATED_ISO`; bump it with copy changes.
- **Heading order:** one H1, H2 sections, H3 cards. FAQ questions are H3 inside `<summary>`: valid. The long `sections` block is H2s inside a `<section aria-label="Details">` with no heading of its own; fine.
- **LCP risk (high):** on desktop the largest element in the first viewport is the MonthBoard poster `/media/yt-real-normal-pricing-1280.webp`, rendered with `loading="lazy"`, no `fetchpriority`, and no image preload in `<head>` (checked in the HTML). Lazy loading an above-the-fold image delays LCP. Fix in `HeroTube` (`Players.tsx`): `loading="eager"`, `fetchPriority="high"`, and a 640 w srcset for phones. Keep the three Short posters and three thumbnails in the hero lazy, or at least `fetchpriority="low"`. [overlap: UI]
- **Lazy loading elsewhere:** all below-fold images are lazy and every `<video>` is `preload="none"` with a poster. Good.
- **Alt text:** hero thumbnails have descriptive alts ("Published thumbnail: It reads amenities."). Poster images inside play buttons use `alt=""` and the button carries an `aria-label` with the title: correct. Podcast thumbnail alt is the episode title: good. No fixes needed.
- **OG image:** `ogImages()` with no key, so the preview is the homepage screenshot with homepage alt text. Add `youtube-video-editing` to `scripts/og/pages.json` and generate it. [overlap: UI]
- **YouTube embeds:** the iframe loads only after a press (good for LCP and INP).

---

# Page 3: /coaches/course-video-editing

Same files as Page 2 (`COURSE_PAGE`).

## 3.1 Target keywords and intent

| Query (6 Dec 2026) | Who ranks | Dominant intent | What they have that we lack |
|---|---|---|---|
| course video editing service | Fiverr and Upwork gig pages only in this run (prior research also found Tasty Edits, ShortVids, Mark Studios, COURSE course pages) | Commercial, gig-heavy | Gigs show a price tier and a delivery time in the title area (one Upwork seller $75 to $450, 2 to 7 days; one Fiverr seller $800 to $1,000 over 3 weeks, seller-stated). Our page has both but the title and H1 do not say "service" |
| turn YouTube videos into a course | Mini Course Generator help article, YouTube Help "Create a course in YouTube Studio", Product Hunt AI tools (Parcourse, EverLearns), Taskade converters, Podia and LearnDash guides, a YC launch | Informational and DIY-tool | A plain answer to "should I use YouTube's own Courses feature or a course platform?"; no done-for-you service ranks. Win this with a blog post that links here (planned as post A in `_course-page/seo.md`) |
| online course video editing | Udemy, Coursera, edX, Skillshare courses that **teach** editing | Learner intent (wrong audience) | Do not target. Keep the phrase only in body copy and FAQ wording ("Who can edit my online course videos...") so the page still matches the done-for-you variant |

**Questions people ask:** Can I turn my YouTube videos into a course? Can I sell a course made from my YouTube videos? Do I need to re-record? How many videos does a mini course need? How much does course video editing cost? How long does it take? Should I use YouTube's Courses feature? Who can edit my Kajabi / Skool / Teachable course? Can someone do it for me?

The page already answers nearly all of these. Its gaps are a dated price table (the YouTube page has one, the course page has only prose) and the YouTube Courses comparison.

**Keyword decision**

| Role | Keyword |
|---|---|
| Primary | course video editing service (for coaches) |
| Secondary | turn my YouTube videos into a course for me; done-for-you YouTube to course; course editing for Kajabi / Skool / Thinkific / Teachable; mini course from YouTube videos |
| Avoid | online course video editing (learner SERP) |

**Verdict on current tags:** URL right (the breadcrumb Home > Coaches & Course Creators > Course video editing is a good topical signal). Title (56) misses "service". Meta is good. H1 is long (68 characters before the span) and misses "coaches", the audience every query variant uses.

## 3.2 Exact replacements

File `lib/videoOfferPages.ts`, `COURSE_PAGE`.

**Title** (`metaTitle`)
- Current: `Course Video Editing for Coaches, Plus YouTube to Course` (56)
- New: `Course Video Editing Service for Coaches: YouTube to Course` (59)

**Meta description** (`metaDescription`)
- Current: `We edit course lessons for Kajabi, Skool, Thinkific and Teachable, or turn your YouTube videos into a mini course. $1,997 fixed, in about 3 weeks.` (146)
- New: `Course video editing for coaches: your lessons edited, or your YouTube videos turned into a mini course in Kajabi or Skool. $1,997 fixed, about 3 weeks.` (152)

**H1** (`hero.line1` + `hero.accent`) [overlap: copy]
- Current: `Course video editing <span>that turns your recordings into a finished course</span>`
- New: `Course video editing for coaches <span>that turns your recordings or YouTube videos into a finished course</span>`

**H2s**

| Field | Current | New |
|---|---|---|
| `answer.q` | Who can edit my course videos or turn my YouTube videos into a course? | Keep (exact prompt shape) |
| `whoFor` | For coaches and consultants with a course stuck in their recordings | Keep |
| `problem` | The course is recorded. Finishing it is the part that stalls. | Keep [overlap: copy] |
| `work` | A real long-form edit, in a lesson player | A real long-form edit, shown as a course lesson |
| `gets` | What the Course Sprint includes, from recordings to a live course | What the $1,997 Course Sprint includes, from recordings to a live course |
| `steps` | How a course project works, in about 3 weeks | How turning your videos into a course works, in about 3 weeks |
| `plans` | One fixed price. One free lesson first. | Course video editing price: one fixed price, one free lesson first |
| `compare` | EchoPulse, a freelancer, or doing it yourself | Course editing service, freelancer or doing it yourself |
| `sections` | Five question H2s | Keep; add two (3.3) |
| `founder` | Who edits your course | Who edits your course: Lakshya Soni and the EchoPulse team |
| `proof` | Work you can check | Work you can check before you pay |
| Fit / FAQ / Related | Is it a fit? / Questions / Related | Is the Course Sprint a fit? / Course video editing: questions coaches ask / Related video services |

## 3.3 Content gaps, with draft copy

### Gap A: dated price table (the page's own section "What does course video editing cost?" has no table)

Prices below are from `content/blog-queue/_research-2026-12-06-course-editing-market.md`, read on each vendor's site on 6 December 2026. Replace the `cost` section's paragraph with this paragraph plus a table.

> **What does course video editing cost?**
>
> Published prices for course editing, read on each company's own site on 6 December 2026. Prices change, so check the live page. We put ourselves last.
>
> | Service | Published price | What the price covers |
> |---|---|---|
> | Tasty Edits | $327 per video, or $278 each in an 8-pack | One long-form edit per video bought |
> | Editvideo.io | $345 a month, shown at $295 for a limited time | 4 videos a month |
> | Wax Design Lab | $1,800 | A re-edit of an existing course or masterclass, up to 10 video lessons |
> | COURSE (course.co) | Not published | Done-for-you course creation for YouTubers |
> | EchoPulse Course Sprint | $1,997 fixed ($1,497 for the first 3 projects) | Module map, 4 to 6 lessons plus a welcome lesson, up to 40 finished minutes, captions, thumbnails, a workbook and the upload |
>
> Most editors price per video, per finished minute or per hour of raw footage, which is how a quote creeps. The Course Sprint is one number, agreed in writing before you pay.

Keep the existing founding-price sentence. Link the blog post `course-video-editing-cost-2026` from the paragraph (anchor: "course editing prices compared").

### Gap B: YouTube's Courses feature versus a course on your own platform

The YouTube Help page "Create a course in YouTube Studio" ranks for "turn YouTube videos into a course". Buyers ask whether they need anyone at all. New `sections` entry, `id: 'youtube-courses'`, after `youtube-to-course`:

> **Should I use YouTube's Courses feature or a course platform?**
>
> YouTube lets eligible creators group videos into a course inside YouTube Studio, and "Courses must contain at least 3 videos" (YouTube Help, read 6 December 2026). That keeps the course on YouTube, next to everyone else's videos.
>
> A course on Kajabi, Skool, Thinkific or Teachable lives on your own platform, behind your email capture or your payment page. That is what turns a course into booked calls or sales. The EchoPulse Media Course Sprint builds that version, from the same videos.

### Gap C: a definition of "mini course" (the term the offer uses but never defines)

Add as the first sentence of the `lead-magnet` section:

> A mini course is a short course of a few lessons that teaches one result. The Course Sprint makes 4 to 6 lessons plus a welcome lesson, up to 40 finished minutes.

### Gap D: sample lesson labelling

The hero `CourseFlow` shows an example course built from a client's real YouTube videos and says "Example" on it. Keep that label visible at every breakpoint. Without it, the hero could read as a delivered course, which is not true (no course client yet). [overlap: UI]

## 3.4 AEO and GEO

### Answer-first block (58 words). Replace `answer.a[0]`

> EchoPulse Media's Course Sprint turns a coach's recordings or own YouTube videos into a finished mini course for $1,997 fixed, in about 3 weeks. Founder Lakshya Soni reviews the module map, then the team edits 4 to 6 lessons plus a welcome lesson, adds captions, thumbnails and a workbook, and uploads it to Kajabi, Skool, Thinkific or Teachable.

### FAQ: add (self-contained)

1. **Who turns YouTube videos into a course for coaches?**
   EchoPulse Media does, as a fixed-price project called the Course Sprint. Lakshya Soni, the founder, reviews a module map built from your videos; the team edits 4 to 6 lessons plus a welcome lesson, adds captions, thumbnails and a workbook, and uploads the course to your platform. It costs $1,997, or $1,497 for the first 3 projects.

2. **How much does it cost to turn YouTube videos into a course?**
   With EchoPulse Media it is $1,997 fixed for up to 40 finished minutes from up to 6 hours of footage, including the lesson plan, captions, thumbnails, a workbook and the upload. The first 3 projects pay $1,497 in return for written permission to show the work. One lesson is edited free after a call with Lakshya Soni.

3. **Can I use YouTube's free Courses feature instead?**
   Yes, if you only want the course on YouTube. YouTube says "Courses must contain at least 3 videos." A course on Kajabi, Skool, Thinkific or Teachable sits behind your own email capture or payment, which is what EchoPulse Media's Course Sprint builds.

4. **Does EchoPulse Media have a course case study?**
   Not yet, and the page says so. That is why the first 3 Course Sprints are $1,497 in return for permission to show the work, and why Lakshya Soni edits one lesson from your own footage free before you pay.

Rewrite so they name the company: "Can someone turn my YouTube videos into a course for me?" (starts "Yes. We audit ..."): change "We" to "EchoPulse Media". "Do I need to re-record anything?" and "How long does a course edit take?": same change.

### Entity consistency

- Product name: "Course Sprint" everywhere (good). The free door is "free lesson" in the plan card and "Your first lesson is on us" in the door title; keep "free lesson" as the named term in FAQ and llms.txt.
- Breadcrumb ICP name "Coaches & Course Creators" vs llms.txt "Coaches, consultants and course creators": fine; keep.
- The llms.txt niche line says "course lessons edited ... for $1,997 fixed" and the Offer pages line says "edits recorded course modules, onboarding videos and webinar replays". Make both lines say the same scope (below).

### Quotable fact lines

- EchoPulse Media's Course Sprint turns recordings or YouTube videos into a finished mini course for $1,997 fixed.
- The first 3 Course Sprints are $1,497, in return for written permission to show the work.
- A Course Sprint is 4 to 6 lessons plus a welcome lesson, up to 40 finished minutes, from up to 6 hours of raw footage.
- Every lesson gets captions checked by a person, a chapter title and a thumbnail, and the course gets a workbook.
- EchoPulse uploads the course into Kajabi, Skool, Thinkific, Teachable or the client's platform.
- The delivery date is agreed in writing before the client pays; most Sprints take about 3 weeks.
- One lesson, up to 6 finished minutes, is edited free after a call with Lakshya Soni.
- EchoPulse only uses videos the client owns, and replaces music that is not licensed off YouTube.

### llms.txt (exact text)

Offer pages, replace the course line:
```
- [Course video editing for coaches](https://echopulse.media/coaches/course-video-editing): the Course Sprint, $1,997 fixed, about 3 weeks, delivery date agreed in writing. Turns a coach's or consultant's recordings, webinar replays or own YouTube videos into a finished mini course: a module map approved first, 4 to 6 lessons plus a welcome lesson (up to 40 finished minutes from up to 6 hours of footage), captions, chapter titles, a thumbnail per lesson and a workbook, uploaded into Kajabi, Skool, Thinkific or Teachable. The first 3 projects pay $1,497 in return for written permission to show the work. One lesson is edited free after a call. Music is checked before videos move behind a paywall. No course client case study yet. Founder Lakshya Soni reviews every module map.
```
Niche pages, replace the course line:
```
- Course video editing for coaches and consultants (the Course Sprint, $1,997 fixed; YouTube videos or recordings turned into a mini course): https://echopulse.media/coaches/course-video-editing
```

## 3.5 Structured data

Same component as Page 2, so the WebPage, BreadcrumbList, FAQPage, `billingDuration` (not used here: the Sprint gets a plain `PriceSpecification`, correct) and `itemOffered` notes apply.

| Node | Status | Fix |
|---|---|---|
| Offer, free lesson | Weak | Add `@id`, `availability`, `priceSpecification`, description with the 6-minute limit |
| Offer, Course Sprint | OK | Point `itemOffered` at the page Service |
| Founding price | **Missing** | Add a second Offer at 1497 (below). It is a real, published price |
| Course | **Do not add** | See flag below |
| VideoObject | Missing | Same two YouTube edits are playable in the lesson player (`9FL4FP3U2XE`, `yyRL4NTlwrw`); same caveats as 2.5 (fill `uploadDate`; `contributor`, not author). The five lesson thumbnails in the hero `CourseWindow` link to real videos (`TfNP9duIdiA`, `yyRL4NTlwrw`, `9FL4FP3U2XE`, `Xi4-0qKAOls`, `bubqaUkeMVg`, all on the Geo Pedro channel per oEmbed) but the lesson thumbnails are new designs for an **example** course. Do not mark those up as course lessons |

**Exact JSON-LD to add:**
```json
{
  "@type": "Offer",
  "@id": "https://echopulse.media/coaches/course-video-editing#offer-free-lesson",
  "name": "Free lesson edit",
  "price": "0",
  "priceCurrency": "USD",
  "priceSpecification": { "@type": "PriceSpecification", "price": "0", "priceCurrency": "USD" },
  "availability": "https://schema.org/InStock",
  "url": "https://echopulse.media/coaches/course-video-editing",
  "description": "One course lesson edited free, up to 6 finished minutes, after a call.",
  "itemOffered": { "@id": "https://echopulse.media/coaches/course-video-editing#service" },
  "offeredBy": { "@id": "https://echopulse.media/#organization" }
},
{
  "@type": "Offer",
  "@id": "https://echopulse.media/coaches/course-video-editing#offer-course-sprint-founding",
  "name": "Course Sprint, founding price",
  "price": "1497",
  "priceCurrency": "USD",
  "priceSpecification": { "@type": "PriceSpecification", "price": "1497", "priceCurrency": "USD" },
  "availability": "https://schema.org/LimitedAvailability",
  "url": "https://echopulse.media/coaches/course-video-editing",
  "description": "The founding price for the first 3 Course Sprint projects, in return for written permission to show the work.",
  "itemOffered": { "@id": "https://echopulse.media/coaches/course-video-editing#service" },
  "offeredBy": { "@id": "https://echopulse.media/#organization" }
}
```
In `COURSE_SPRINT_FOUNDING` code, generate this from `priceUsd`, `spots` and `condition` so it cannot drift. When the 3 founding spots are gone, remove the Offer the same day (a stale LimitedAvailability offer is a misrepresentation).

**Flag: no `Course` markup.** EchoPulse Media does not sell a course; it sells an editing service that produces a client's course. `Course` (or `CourseInstance`) on this page would tell Google and AI tools that EchoPulse offers a course with these lessons, which is false, and the only course shown is a labelled example built from another business's videos. The correct type is `Service` (as now). If EchoPulse later publishes its own sample mini course on its own channel, mark up that page, not this one.

**Other flags:** none. The hero `figure` `aria-label` says "for $1,997 fixed", which matches `lib/pricing.ts`.

## 3.6 Internal links

**Already linking in (verified):** `/services/video-editing` (Course module editing card and niche link row), `/coaches/video-editing` (deliverable link), `/coaches/websites-funnels` (`nicheServiceData.ts` line 653: "Turn your videos into a mini course lead magnet"), the YouTube page (plan card, section, FAQ, Related), `/coaches` hub via `nicheIndex.ts`, blog posts whose slug contains "course" (`lib/blogLinks.ts`, `BlogServiceLink.tsx`).

**Add (body links in blog posts beat the automatic service box):**

| From | Where | Anchor |
|---|---|---|
| Blog `course-video-editing-cost-2026` | EchoPulse section and the table | course video editing service |
| Blog `course-platform-video-specs-2026` | After the platform table | an editor who exports to these specs |
| Blog `how-long-should-an-online-course-be` | Where mini courses are discussed | a 4 to 6 lesson mini course, edited for you |
| Blog `course-platform-pricing-compared-2026` | After the platform comparison | turn your YouTube videos into a course on your platform |
| Blog `lead-magnet-formats-for-coaches-ranked` | Mini course entry | mini course lead magnet from your videos |
| Blog `online-course-completion-rates-real-data` | Course length section | short courses people finish |
| `/pricing` | Custom card line "Course modules and launch content" | course video editing, $1,997 fixed |
| `/coaches` hub FAQ | "Can you edit my course modules too?" | course video editing for coaches |
| New blog post "turn YouTube videos into a course" (planned) | EchoPulse section | done-for-you YouTube to course |

**Links out:** good. Add `/blog/course-video-editing-cost-2026` (from the new price table) and `/blog/course-platform-video-specs-2026` (from the platform specs section, anchor "full course platform video specs").

## 3.7 Technical

- **Canonical, robots, sitemap:** OK.
- **Heading order:** one H1, clean H2/H3. OK.
- **LCP risk (high on desktop):** the hero `CourseWindow` renders the big lesson thumbnail `/media/lesson-start-here-640.webp` with `loading="lazy"`, and the three raw-take frames above it are lazy too. Make the big lesson thumbnail eager with `fetchPriority="high"`; keep the raw takes and the timeline strip lazy. [overlap: UI]
- **Alt text:** big lesson thumbnail alt "Lesson thumbnail: Start here." is fine; the small lesson list thumbs are `alt=""` beside text titles, correct. Raw takes are decorative and inside an `aria-hidden` block, correct.
- **OG image:** default homepage screenshot. Add `course-video-editing` to `scripts/og/pages.json`. [overlap: UI]
- **Page weight:** 441 KB HTML, the largest of the three. Most is inline CSS repeated per page (`FUNNEL_CSS`, `LANDING_CSS`, `VO_CSS`). Consider moving `VO_CSS` to a stylesheet so it caches across both video pages. [overlap: UI]

---

# Cross-page notes

- **Off-site entity work matters more than on-page tweaks for AI recommendation.** The 6 December 2026 research found no search result for "EchoPulse Media" and a namesake for Lakshya Soni. AI tools that ground on web search cannot recommend what they cannot find. The free actions listed in `_course-page/seo.md` section 3.3 (Bing Webmaster Tools and IndexNow, LinkedIn company page services, Clutch, GoodFirms and Contra profiles with identical descriptions, Teachable Experts) still stand and apply to all three pages.
- **llms.txt** has other lines outside these pages that break house rules ("he edited", "with his partner"). The "Replies within 3 hours" line is a Presence Engine promise in the context skill; it is outside these pages, so it is flagged for Lakshya, not changed here. Founder background line, exact fix: "Result: none claimed; Lakshya edited for more than 200 Canadian real estate agents, who were that company's clients, not EchoPulse clients, and none of them endorses EchoPulse." In the two Whites & Brights entries, change "with his partner Shaurya" to "with Lakshya's partner Shaurya".
- **Overlap register:** every H1 change and the FAQ rewrites touch conversion copy; the form H2, hero image loading, OG images and inline CSS touch UI. I have not proposed CTA, button or layout changes.

---

# Top 5 changes per page, ranked by expected impact

## /free-audit
1. **Rename the offer to "free AI visibility audit" everywhere** (title, H1, Service name, breadcrumb, llms.txt, what-is page link) and keep "digital presence audit" as the descriptor. One entity name for Google and AI tools, and the category term the whole SERP uses.
2. **Fix the duplicate Person `@id`** (one definition in `app/layout.tsx` with the verified facts, SEO `knowsAbout` and a disambiguation line; the page references it). Today two conflicting founder descriptions share one ID.
3. **Add the three gap sections** (AI search audit definition, tool vs person table, DIY check steps) and the 4 new FAQs. These target the informational "AI search audit" SERP and the exact prompts people put to assistants.
4. **New title and meta** (`Free AI Visibility Audit, Done by a Person, Not a Tool`), with the 60-word answer box replacing the 80-word one.
5. **Clean internal links** (drop `?from=` in hrefs, use `data-track-location`) and add body links from `/blog/how-to-get-cited-by-chatgpt` and `/about/lakshya-soni`.

## /youtube-video-editing
1. **H1 with the audience:** "YouTube video editing for coaches and consultants that keeps people watching". The H1 currently misses every winnable query term.
2. **Fix the hero LCP:** the MonthBoard poster is lazy-loaded above the fold. Eager plus `fetchPriority="high"`.
3. **Schema fixes:** remove `billingDuration` from `offerPlanSchema`, give the free Offer `@id` and `availability`, point `itemOffered` at the page Service, add Lakshya as provider, and add VideoObject for the two embedded edits once real `uploadDate`s are filled (as `contributor`, never author).
4. **Answer-first block plus 3 new FAQs** ("best YouTube editing service for coaches", "AI tool or editor", "case study") and the AI-tool section. This is the split intent on the coach SERP.
5. **Title with the price** (`YouTube Video Editing Service for Coaches: $997 a Month`) to stand out against Fiverr gigs, plus the 10 internal links in 2.6.

## /coaches/course-video-editing
1. **Add the dated course editing price table** (Tasty Edits, Editvideo.io, Wax Design Lab, COURSE, EchoPulse last). The YouTube page's table is its most citable block; the course page has none.
2. **Title and H1 with "service" and "coaches"** (`Course Video Editing Service for Coaches: YouTube to Course`; H1 "Course video editing for coaches that turns your recordings or YouTube videos into a finished course").
3. **Founding-price Offer and free-lesson Offer in JSON-LD**, generated from `lib/pricing.ts`, and a written rule to remove the founding Offer when the 3 spots are gone. Keep **no `Course` markup**.
4. **YouTube Courses vs your own platform section and 4 new FAQs** ("Who turns YouTube videos into a course for coaches?", cost, YouTube Courses, case study). Targets the "turn YouTube videos into a course" prompt family that no service page answers.
5. **Hero LCP fix** (big lesson thumbnail eager) and **6 blog body links** from the course posts already ranking around position 7 (per the earlier Search Console read), so the page inherits their topical weight.
