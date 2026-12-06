# /free-audit: copy and SEO spec

Page: https://echopulse.media/free-audit (built in `app/free-audit/page.tsx` and `components/FreeAuditForm.tsx`).
Written 6 December 2026. Copy and SEO only; no code was edited. The page owner and named expert is Lakshya Soni.

Sources read in the repo: `app/free-audit/page.tsx`, `components/FreeAuditForm.tsx`, `lib/pricing.ts`, `lib/icpData.ts`, `app/about/lakshya-soni/page.tsx`, `app/layout.tsx` (Organization and Person nodes), `content/blog-data/_cta-debate/` (copywriter.md, cro.md, personas.md), `.claude/skills/post-echopulse/reference/web.md`, `public/llms.txt`, `content/blog-published/2026-11-25-how-to-get-cited-by-chatgpt.md`, `lib/caseStudyData.ts` and `lib/serviceData.ts` (proof wording).

The offer, as approved: a free audit in four parts (AI search, website, social, optional automation ideas) for founders, business owners, business coaches and real estate agents in the US, UK and Canada. Lakshya runs the searches and reviews before the call, walks the buyer through the findings live on a 15-minute video call, then sends a downloadable written report within 2 business days of the call.

---

## 1. Keyword research

### 1.1 Volumes

Semrush MCP `keyword_research` was tried on 6 December 2026. Every report (phrase_this, phrase_these, phrase_related, phrase_questions, phrase_kdi, phrase_organic) came back "The user's Semrush account has no API units left for this report." **Search volumes and difficulty are unknown.** The choices below are made from live SERPs (WebSearch, US, 6 December 2026), the offers on the pages that rank, and EchoPulse's own Search Console exports in `content/blog-data/`. Once Semrush units are topped up, run `phrase_these` on the 16 terms in 1.4 with database `us`, then `uk` and `ca`, and re-rank secondaries if one term has clearly more volume.

### 1.2 Who ranks, what they offer, and the gaps

All read on 6 December 2026. Quotes are copied from the pages (dashes in originals replaced or left out to keep this file dash free).

**"free AI visibility audit" / "free AI search audit" / "free AEO audit" / "free GEO audit"**

| Who | URL | What they offer | Form or call | Deliverable |
|---|---|---|---|---|
| HubSpot AI Search Grader | https://www.hubspot.com/aeo-grader | "a free, one-time check that reveals what ChatGPT, Perplexity, and Gemini say about you". Scores sentiment, presence quality, brand recognition, share of voice and market competition out of 100. | Form: company name, location, product or services, industry ("All fields are required"). No call. | Instant: "Your free, one-time snapshot is ready in under two minutes." Upsell: HubSpot AEO monitoring at $50 a month. |
| Proven ROI | https://provenroi.com/ai-visibility-audit | Headline "Does AI Recommend Your Business?" Checks ChatGPT, Gemini, Perplexity, Claude, Copilot and Grok. | Form: website, company name, work email that must match the domain, industry (optional). No call mentioned. | "Visibility score, platform breakdown, entity authority, and a prioritized action plan you can download." |
| Prismic | https://prismic.io/lp/free-geo-report | "This free audit reveals how ChatGPT, Gemini, and Claude recommend brands in your category." Buyer prompts run 40 times each. | Form asks company size, CMS and AI use. Optional "free 30-minute call with an AI search strategist". | "a private report link"; "The entire process takes just hours". Built for software and CMS buyers. |
| Insites | https://insites.com/resources/free-ai-visibility-audit/ | "Generate a free AI visibility report for any business". A tool for agencies. | One field: a website. | "Results in under 60 seconds", a score and "a prioritised list of exactly what to fix." |
| Neil Patel | https://neilpatel.com/seo-analyzer/ | "SEO + AI Visibility Audit": SEO health plus "an early look at your brand's visibility across AI-powered search experiences like ChatGPT and Gemini." | URL, then a form; "Let's Talk" asks monthly budget. | Automated report; signs you up for marketing emails. |
| BrightLocal | https://www.brightlocal.com/free-local-seo-tools/local-ai-visibility-checker/ | "Find out how your business is showing in AI search" for one location, in Google AI Mode or ChatGPT. | Email, location details, up to 5 prompts. | "a personalized PDF report in your inbox". |
| Semrush blog | https://www.semrush.com/blog/free-ai-visibility-audit-semrush/ (dated 9 March 2026) | "How to Run a Free AI Visibility Audit with Semrush": a DIY guide. | None; CTA "Try Semrush free for seven days." | You screenshot each AI answer yourself. |
| Orbit Media (critic) | https://www.orbitmedia.com/blog/ai-visibility-audits/ (21 October 2026) | Reviews free AI audits: "AI visibility scores are arbitrary to the point of meaninglessness." "These AI audits typically focus on the final outcome (AI answers), but skip the beginning (buyer insights)." | n/a | n/a |

Also ranking for "free GEO audit" (SERP read only, not opened): Seomator, Rankability (checklist), DiagnoSEO, FixAEO, SEOWorks UK, Anicca UK, Julian Goldie. Almost all are instant score tools.

**"does ChatGPT recommend my business" / "how to get recommended by ChatGPT"**

| Who | URL | What it is |
|---|---|---|
| eClincher | https://www.eclincher.com/articles/get-recommended-by-chatgpt (published 30 October 2026) | Article "How Do I Get My Business Recommended by ChatGPT?": earn "best of" list spots and reviews, keep listings accurate, make your own site the clearest source. Offers a "14-day free trial" of its software, not an audit. |
| Impact Plus, Neil Patel, 5WPR, Zarla, Cloutly, Lilach Bullock | (SERP, 6 December 2026) | Guides. None of them checks the reader's business for them by a named person. |
| OpenAI community thread | https://community.openai.com/t/chat-gpt-should-recommend-my-business/41278 | Owners asking the question directly. Shows the intent is real and unanswered. |

These SERPs are informational. The free audit page should not try to outrank the guides; it should be the page those guides' readers land on when they want it done for them, and the page AI tools cite when asked "who will check if ChatGPT recommends my business for free". EchoPulse's own guide (/blog/how-to-get-cited-by-chatgpt) targets the informational query and links here.

**"free digital marketing audit" / "free marketing audit" / "free website audit for small business" / "free social media audit"**

| Who | URL | Offer |
|---|---|---|
| CTI Digital (UK) | https://www.ctidigital.com/audits/ | "Free 30-minute digital marketing audits". Pick one channel: GEO / AI SEO, Email and CRM, Organic Social, Content or PPC. Delivers a "prioritised report with quick wins and long-term opportunities" and a 90-day roadmap. Enterprise buyers. |
| Anicca (UK) | https://anicca.co.uk/free-audit/ | "Get a free digital marketing audit": SEO, paid media, analytics, conversion. Form asks website and goals. "clear, prioritised actions". No turnaround stated. |
| Clicks Geek, Onikon, Getclear | (SERP) | Local business audits; mostly lead forms. |
| LocalIQ, HubSpot Website Grader, Semrush free plan | (SERP) | Automated website graders. |
| Brafton | https://www.brafton.com/social-audit/ | "Free Social Audit": three competitors on LinkedIn, Facebook, Twitter and Instagram, last 3 months of activity, and "Our proposed budget for ongoing social media efforts." Asks for "read-only access to your platform and campaigns." |
| Hootsuite, Sprout Social, HubSpot, SocialPilot | (SERP) | Free social audit templates (DIY). |

**"free SEO audit for real estate agents" / "free marketing audit for coaches"**

| Who | URL | Offer |
|---|---|---|
| onOffice | https://it.onoffice.com/en/seo-content/seo-audit/ | "Free SEO Check for Real Estate Agents": "at least five actionable recommendations to improve your ranking". Form only. |
| Jeff Lenney, Luxury Presence, Agent Image | (SERP) | DIY real estate SEO checklists. |
| Avenue HQ (Canada) | https://avenuehq.com/real-estate-marketing-audit | Listed in the SERP as a free digital marketing audit for agents; the URL returned 404 on 6 December 2026. |
| Coaches SERP | (SERP) | GoHighLevel funnel templates, Tally and Google Forms from solo marketers; Duct Tape Marketing's advisor audit is paid ("5 weeks, 5 meetings, $5,000"). No credible free audit page for coaches. |

### 1.3 Gaps EchoPulse can own

1. **A named human, not a score.** Every AI audit on page one is a tool or a form that returns a number. Orbit Media (21 October 2026) calls those scores arbitrary. Nobody on page one says who runs the audit, by name, with a profile page and LinkedIn. Lakshya running it live is the differentiator. Say it in the H1 area, the answer box and schema.
2. **AI answers plus the things that cause them.** Tools check AI answers or the site; few connect AI answers to the website, the social profiles and the Google profile in one review. EchoPulse checks all four and ranks the fixes in one order.
3. **Buyer-specific.** No page one result speaks to real estate agents, coaches, founders and business owners by name with the exact question each one asks ChatGPT. The ICP block and the picker do.
4. **Time saved.** No AI audit offers automation ideas. It is the hook for business owners and coaches in the persona panel (personas.md: "Save your office a few hours a week").
5. **Dated screenshots kept by the buyer.** Answers change between runs (several guides say so). A report with dated screenshots is concrete and verifiable.
6. **Coaches and agents have no good free page.** Their SERPs are templates, DIY checklists and one 404. Low competition for an ICP-specific section and FAQ.

### 1.4 Keyword map

Primary keyword: **free AI visibility audit**

Why: it is the phrase the AI audit pages use in their own titles (Proven ROI, Insites, Semrush, Neil Patel, Prismic page title "Free AI search visibility audit"), so it is the head of the cluster and what AI tools reuse when they summarise offers. "Free AI search audit" is the closest plain-English twin and goes in the H1 sub and answer box. The page covers more than AI (website, social, automation), which the secondaries carry. If Semrush later shows "free AI search audit" with clearly more volume, swap the two; the copy already carries both.

| # | Keyword | Role | Where it goes |
|---|---|---|---|
| P | free AI visibility audit | Primary | Title tag, H1, answer box first sentence, URL already /free-audit (keep), Service `name`, OG title |
| S1 | free AI search audit | Secondary | Sub under H1, answer box, H2 "What the free AI search audit checks" |
| S2 | does ChatGPT recommend my business | Secondary (question) | H2 question in the "AI search" part, FAQ 1 ("Does ChatGPT recommend my business?"), meta description wording "what ChatGPT says" |
| S3 | how to get recommended by ChatGPT | Secondary (question) | FAQ ("How do I get recommended by ChatGPT?"), link to /blog/how-to-get-cited-by-chatgpt |
| S4 | free GEO audit / free AEO audit | Secondary | One FAQ ("Is this a GEO or AEO audit?"), Service `alternateName`, llms.txt line |
| S5 | free website audit for small business | Secondary | H3 "Your website" card copy, FAQ ("Do you check my website too?") |
| S6 | free social media audit | Secondary | H3 "Your social" card copy |
| S7 | free digital marketing audit / free marketing audit | Secondary | H2 "What you get" lead line, meta keywords not used; once in answer box tail; title of the "after" section not needed |
| S8 | free SEO audit for real estate agents | Secondary (ICP) | Real estate card in "Who it is for" (H3 "Real estate agents"), FAQ for agents |
| S9 | free marketing audit for coaches | Secondary (ICP) | Coaches card, FAQ for coaches |
| S10 | free SEO audit for small business | Secondary (ICP) | Business owners card |

Rule: each keyword appears where a buyer would say it naturally. No stuffing; one exact use per secondary is enough.

---

## 2. AI recommendation plan

### 2.1 The 20 questions people ask ChatGPT, Perplexity and Gemini that this page should answer

Marked **FAQ** = answered in the on-page FAQ (and FAQPage schema). Others are answered in the body copy named next to them.

1. Is there a free audit that checks if ChatGPT recommends my business? **FAQ** (answer box carries it too)
2. How can I see what ChatGPT says about my business? **FAQ**
3. Who will check my AI search visibility for free? Answer box, "Who runs it"
4. Does ChatGPT recommend my business when people ask for what I do in my city? **FAQ**
5. How do I get recommended by ChatGPT? **FAQ**
6. What is a GEO audit / AEO audit, and is there a free one? **FAQ**
7. Why does ChatGPT recommend my competitor and not me? "AI search" part ("who gets named instead, and why")
8. Does ranking on Google mean ChatGPT will recommend me? **FAQ**
9. Free website audit for a small business that a person actually does? "Your website" part
10. Free social media audit for my business? "Your social" part
11. Free marketing audit for real estate agents? Who it is for (agents) and **FAQ** ("I am a real estate agent on a brokerage website...")
12. Free marketing audit for business coaches? Who it is for (coaches)
13. How can a small business save time with automation? "What to automate" part
14. What do I get from the EchoPulse free audit? **FAQ**
15. How long does the free audit take and when do I get the report? **FAQ**
16. Is the EchoPulse free audit really free? **FAQ**
17. What do you need from me? Do you need my passwords? **FAQ**
18. Who is Lakshya Soni? "Who runs it" block plus link to /about/lakshya-soni
19. What happens after the audit, and what does EchoPulse cost? "After the audit" and **FAQ**
20. Can I fix things myself after the audit? **FAQ**

### 2.2 Entity signals and schema

Keep one `@graph` on the page. All `@id`s below already exist in `app/layout.tsx`, so reference them rather than redefining.

- **WebPage** `https://echopulse.media/free-audit#page`: `name` = title tag text, `description` = meta description, `about` = `{ "@id": "…/free-audit#service" }`, `author` and `reviewedBy` = `{ "@id": "https://echopulse.media/about/lakshya-soni#person" }`, `dateModified` = the publish date of this copy, `isPartOf` the `#website` node, `breadcrumb` (Home > Free AI visibility audit).
- **Person** (reference, not a new node): `https://echopulse.media/about/lakshya-soni#person`. The node in layout.tsx already has `sameAs` LinkedIn (https://www.linkedin.com/in/lakshyasoni/) and X. On this page, `Service.provider` should list both the Organization and this Person, so AI tools tie the audit to a named human. Do not add new `knowsAbout` claims beyond what the layout node holds unless Lakshya approves; "AI search visibility" and "Search engine optimization" would be accurate additions given the MagicBNB work, flag for Lakshya.
- **Organization**: reference `https://echopulse.media/#organization` (already has founder, sameAs LinkedIn company page).
- **Service** `…/free-audit#service`:
  - `name`: "Free AI visibility audit"
  - `alternateName`: ["Free AI search audit", "Free GEO audit", "Free AEO audit", "Free website and social media audit"]
  - `serviceType`: "AI search visibility, website and social media audit"
  - `description`: the answer box text
  - `provider`: [Organization @id, Person @id]
  - `areaServed`: `[{ "@type": "Country", "name": "United States" }, { "@type": "Country", "name": "United Kingdom" }, { "@type": "Country", "name": "Canada" }]`
  - `audience`: `{ "@type": "BusinessAudience", "audienceType": "Founders, business owners, business coaches and real estate agents" }`
  - `offers`: `{ "@type": "Offer", "price": "0", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://echopulse.media/free-audit", "description": "A 15-minute live walkthrough with Lakshya Soni, then a downloadable written report within 2 business days of the call." }`
  - `hasOfferCatalog` is not needed; the paid plans live on /pricing.
- **FAQPage**: keep, built from the same array that renders (already the pattern). Note for the developer: Google stopped showing FAQ rich results on 7 May 2026 (Search Central documentation changelog, entries dated 8 May 2026 and 15 June 2026: "This feature will no longer appear in Google Search results starting May 7, 2026", read at https://developers.google.com/search/docs/appearance/structured-data/faqpage on 6 December 2026). So FAQPage brings no Google rich result now. It is still valid schema.org markup, costs nothing, and the visible question and answer text is what AI tools quote. Keep it, and do not expect a SERP feature from it.
- **HowTo**: do **not** add. Google removed the HowTo documentation on 14 September 2023: "Removed the How-to structured data documentation, as this rich result is no longer shown in search results, on both desktop and mobile devices" (same changelog, read 6 December 2026). The "How it works" steps stay as a plain ordered list.
- **BreadcrumbList**: add (Home, Free AI visibility audit).
- **Not to add**: `aggregateRating` or `Review` (no reviews exist), any score, any invented count.

Visible entity signals on the page (they matter more than schema):
- Lakshya's full name, role and photo (`/lakshya-soni-founder-echopulse-media.jpg`) in the "Who runs it" block, linked to /about/lakshya-soni and https://www.linkedin.com/in/lakshyasoni/.
- "EchoPulse Media" written in full in the answer box and the H1 area.
- A visible "Last updated" date near the FAQ.
- The four tool names written out: ChatGPT, Perplexity, Gemini, Google AI Overviews.

### 2.3 llms.txt

Replace the two Free audit lines in `public/llms.txt` (line 18 under Key pages and line 55 under Pricing) with:

Key pages:
```
- [Free AI visibility audit](https://echopulse.media/free-audit): free. Lakshya Soni, the founder, checks what ChatGPT, Perplexity, Gemini and Google AI Overviews say when buyers ask for what a business does, plus its website, social profiles and the work it could automate. Walked through live, then a written report.
```

Pricing:
```
- [Free AI visibility audit](https://echopulse.media/free-audit): free, for founders, business owners, business coaches and real estate agents in the US, UK and Canada. Lakshya Soni runs the searches buyers run in ChatGPT, Perplexity, Gemini and Google AI Overviews, notes who gets named instead, and reviews the website, social profiles and (optionally) the jobs that could run on their own. A 15-minute live walkthrough, then a downloadable written report within 2 business days of the call, with dated screenshots and fixes ranked by impact. Also called a free AI search audit, GEO audit or AEO audit.
```

Also fix while in the file: line 116 lists `https://echopulse.media/compare/ai-search` but the route is `app/compare/ai-search-services`. Point it at `/compare/ai-search-services` (check the redirect first).

### 2.4 Internal links to add

Only `components/Footer.tsx` and the blog CTA components link to /free-audit today. Add these (exact anchor text given; relative paths on-site):

| From | Where on that page | Anchor text |
|---|---|---|
| `/blog/how-to-get-cited-by-chatgpt` | End of section "How do you test whether AI recommends you in 15 minutes?" | "get a free AI visibility audit from Lakshya" |
| `/blog/how-to-get-cited-by-chatgpt` | Section "Where does EchoPulse Media fit?", first sentence | "free AI search audit" |
| Homepage `/` | Under the hero buttons or in the services intro | "See what ChatGPT says about your business: free audit" |
| `/services` | Intro paragraph | "free AI visibility audit" |
| `/services/seo-aeo` | First screen, next to the primary button, and in its FAQ "How do I know if AI recommends me?" | "free AI visibility audit" |
| `/services/websites-funnels` | Near the top | "free website audit" |
| `/services/automations` | Near the top | "free audit, including what you could automate" |
| `/compare/ai-search-services` | After the comparison table | "free AI search audit with Lakshya Soni" |
| `/real-estate` | Hero sub or first section | "Which agent does ChatGPT recommend in your city? Free audit" |
| `/coaches` | Hero sub or first section | "Does ChatGPT recommend you as a coach? Free audit" |
| `/founders` | Hero sub or first section | "What ChatGPT says about your company: free audit" |
| `/business-owners` | Hero sub or first section | "Who ChatGPT sends customers to in your town: free audit" |
| `/about/lakshya-soni` | Final CTA section "Talk to the person who runs it" | "free AI visibility audit" |
| `/what-is-echopulse-media` | "How to start" list | "Free AI visibility audit" |
| `/pricing` | Above the plan grid or beside the Free edits bar | "Not sure which plan? Start with a free audit" |
| `/faq` | Add a question "Do you offer a free audit?" | "free AI visibility audit" |
| `/case-studies/magicbnb-seo-aeo` | End of the page | "Get the same checks on your business, free" |
| `/book` | Under the calendar intro | "Want your AI search and website checked first? Use the free audit" |

Varied anchors on purpose: the exact primary keyword on 5 to 6 links, natural variants on the rest.

From /free-audit outward: home (/), /services/seo-aeo, /services/websites-funnels, /services/automations, the four ICP pages, /about/lakshya-soni, /case-studies/magicbnb-seo-aeo, /case-studies/whites-and-brights-operating-system, /pricing, /pilot, /blog/how-to-get-cited-by-chatgpt, /book (Custom).

---

## 3. Full page copy

Voice: plain, specific, one idea per sentence. The reader is a tired owner on a phone. Lakshya is "Lakshya", never "he".

### Title tag (50 characters, set as `title.absolute` so the layout template does not append the brand)

**Free AI Visibility Audit: ChatGPT, Website, Social**

Alternative if the template must stay (36 + " | EchoPulse Media" = 54): "Free AI Visibility and Website Audit"

### Meta description (141 characters)

**See what ChatGPT, Perplexity and Google AI say when buyers ask for what you do, plus your website and social. Free, run live by Lakshya Soni.**

### OG title

Free AI visibility audit, run by Lakshya Soni | EchoPulse Media

### H1

**Free AI visibility audit:** <span orange>who does ChatGPT name instead of you?</span>

(Primary keyword first, the question the persona panel clicked second.)

### Sub (under H1)

Lakshya Soni, founder of EchoPulse Media, asks ChatGPT, Perplexity, Gemini and Google the questions your buyers ask. Then checks your website and social, and, if you want, the work you could automate. You see it live, then get a written report to keep.

Ticks under the sub (keep three):
- AI search checked by a person, not a score
- Website and social reviewed on a phone
- Written report within 2 business days

Primary button (scrolls to the picker on phones): **Check what AI says about me**

### Answer box (H2 "What is the EchoPulse free AI visibility audit?"; 56 words)

The EchoPulse Media free AI visibility audit shows founders, business owners, coaches and real estate agents what ChatGPT, Perplexity, Gemini and Google AI Overviews say when buyers ask for what they do, and who gets named instead. Lakshya Soni also reviews the website and social profiles, walks through the findings live, then sends a written report.

### H2: What the free AI search audit checks

Lead: Four parts. Lakshya does the checking before the call, so the 15 minutes go on what was found and what to fix first.

**01. AI search: does ChatGPT recommend your business?**
We ask the AI tools the questions your buyers ask, the way they ask them, more than once, because the answers change.
- Who ChatGPT, Perplexity, Gemini and Google AI Overviews name when someone asks for what you do, where you do it
- What they say when someone asks about you by name, and what they get wrong (old prices, wrong area, a service you stopped)
- Which websites, directories and review sites they pull those answers from
- What the businesses they name have that you do not: reviews, a clear service page, mentions on lists
- The first things to publish or fix so you have a fair chance of being named next time

**02. Your website, read like a buyer and like Google**
Checked on a phone first, because that is where your buyers are.
- Whether the first screen says who you help, where, and what to do next
- How fast it loads and whether anything jumps or breaks on a phone
- The page titles and descriptions Google shows in search results
- Whether AI tools can read it: crawler access, structured data, a plain page for each service
- The path from landing to booking, calling or buying, and where people drop

**03. Your social, the profiles buyers check before they reply**
LinkedIn, Instagram, Facebook, YouTube or TikTok, whichever you use most.
- Whether your name, headline and bio say who you help and what you sell
- Whether your business details match across social, your site and your Google Business Profile
- What your recent posts say, and which ones got saves, comments and replies
- The link on each profile, and whether it goes somewhere a buyer can act

**04. What to automate (optional)**
Tell us what eats your week. Lakshya looks for the hours.
- Enquiries, follow ups, booking reminders and review requests
- One to three jobs that could run on their own
- Which tools you already pay for that could do them
- What it would take to set up, in plain words

### H2: What you get, and keep

**A 15-minute live walkthrough with Lakshya**
A video call with the founder. You see the AI answers on screen, with the names of who got recommended, then the website and social findings, then the first fixes. Ask anything.

**A written report within 2 business days**
Sent after the call as a download. Dated screenshots of every AI answer, every finding ranked by how much it matters, and the fixes in order, written so you or anyone on your team can make them. Yours to keep, whether or not you work with us.

### H2: Who runs the audit

[Photo: `/lakshya-soni-founder-echopulse-media.jpg`, alt "Lakshya Soni, founder of EchoPulse Media"]

**Lakshya Soni, founder of EchoPulse Media**

Lakshya runs every free audit. Lakshya is an engineer and developer who also edits video and writes, so the person checking your AI answers is the same person who builds the websites, writes the articles and cuts the videos that fix them.

Lakshya writes the blog for MagicBNB, a short-term rental analytics product, as part of the marketing EchoPulse runs for it. Before founding EchoPulse in 2025, Lakshya edited listing tours, agent brand videos and ads for more than 200 Canadian real estate agents at a Canadian real estate media company. Those agents were that company's clients.

Links: [More about Lakshya](/about/lakshya-soni) · [Lakshya on LinkedIn](https://www.linkedin.com/in/lakshyasoni/)

(Facts from `app/about/lakshya-soni/page.tsx`. Do not add anything else without Lakshya's sign-off.)

### H2: How it works

1. **Pick what you want checked.** Six quick taps: who you are, what to check, your biggest headache, where your buyers are, your links, and where to send the report. About two minutes.
2. **Choose a time with Lakshya.** The calendar opens right after. Lakshya runs your searches and reads your site and profiles before the call.
3. **See it live.** 15 minutes on a video call: the AI answers first, then the website and social, then what to fix first.
4. **Get the written report.** A downloadable report within 2 business days of the call. Make the fixes yourself, or ask us to.

### H2: Who it is for, and the question we start with

**Founders**
"When a buyer asks ChatGPT for a tool or service like ours, do we come up, or does a competitor?"
Link: How we work with founders → /founders

**Business coaches and consultants**
"Does ChatGPT recommend me when someone asks for a coach like me?" A free marketing audit for coaches, with ideas for the admin that eats your week.
Link: How we work with coaches → /coaches

**Real estate agents**
"Which agent does ChatGPT recommend in my city, and why is it not me?" Includes your Google Business Profile and reviews, even if your site is a brokerage template.
Link: How we work with agents → /real-estate

**Business owners**
"Who does ChatGPT send customers to in my town?" A free website and marketing audit for small businesses, plus the jobs your office could stop doing by hand.
Link: How we work with business owners → /business-owners

Under the grid, one line: Based in the US, UK or Canada? Lakshya runs the searches from your market.

### H2: What fixing it has done, for two clients

**5.8 to 4,803**
MagicBNB's average daily Google impressions, from April 2026 to 1 to 16 November 2026 (Google Search Console), after EchoPulse rebuilt the site and built the article library. One client, not a typical result.
Link: Read the MagicBNB case study → /case-studies/magicbnb-seo-aeo

**Over $3,400 saved**
For Whites and Brights, a laundry and dry-cleaning chain, after EchoPulse built one operating system for every outlet. By EchoPulse's estimate with the client.
Link: Read the Whites and Brights case study → /case-studies/whites-and-brights-operating-system

### H2: After the audit

Make the fixes yourself with the report, or ask EchoPulse to make them. If you want help, these are the options. Lakshya will tell you on the call which one fits, or that none does yet.

Cards (same order and treatment as the site's plan grid; Growth is the dark featured card with the "Everything handled" pill and the only orange button, and stacks first on phones):

**Growth, $1,997 a month** (featured)
For founders, business owners, coaches and agents ready to have their content, website and search handled.
Everything done for you: SEO and AI search, all your content, your website. We find the problems and fix them.
- A month-one audit of your site, Google profile, socials and what ChatGPT, Claude, Gemini and Perplexity say about you, with fixes ranked and tracked
- 12 SEO blogs a month, written to rank on Google and get quoted by AI
- Website rebuilt in month one, tuned every month after
- 20 social posts and your video edits every month
- A call every week to plan, check the numbers and decide what to improve
Button: Book a free 15-minute call

**Presence Engine, $399 a month**
For founders, business owners, coaches and agents who want to show up every week without filming more.
Your content done for you every week. Videos, posts, 2 SEO blogs a month and posting, with your site and Google profile kept current.
Button: Book a free 15-minute call

**Pilot, $299 one-off**
For anyone who wants to see real work before paying monthly.
Real work on your brand in 14 days, before any monthly plan.
Button: Start the $299 Pilot

**Custom** (slim dashed band)
More volume than Growth, a launch, or a build. Scoped in writing before any money moves. → /book

Under the cards: Monthly plans are month to month. [See everything in each plan](/pricing)

(All prices, taglines and the Growth scope lines come from `lib/pricing.ts`; render them from the constants, not hard-coded. Do not show the Presence Engine reply-time line or any notice period on this page.)

### H2: Questions about the free AI visibility audit (12)

1. **Does ChatGPT recommend my business?**
Only checking tells you. The answer depends on the question, the city and the day, so Lakshya asks ChatGPT, Perplexity, Gemini and Google AI Overviews the questions your buyers ask, more than once, and saves each answer as a dated screenshot. You see who gets named, including you or not.

2. **Is the audit really free?**
Yes. There is nothing to pay and nothing to sign. You get the live walkthrough and the written report, and both are yours to keep whether or not you work with us.

3. **What exactly do I get?**
A 15-minute video call with Lakshya Soni, the founder, where you see the findings on screen. Then a downloadable written report within 2 business days of the call, with dated screenshots of the AI answers, every finding ranked by impact, and the fixes in order.

4. **How do I get recommended by ChatGPT?**
AI tools name businesses they can find and trust: a clear page for each service and area, accurate listings, reviews, and mentions on sites they already cite. Your report lists which of those you are missing, in order. The full method is in our guide, [how to get cited by ChatGPT and Google AI](/blog/how-to-get-cited-by-chatgpt).

5. **Is this a GEO or AEO audit?**
Yes, in part. GEO (generative engine optimization) and AEO (answer engine optimization) both mean getting named in AI answers. The audit covers that, and also your website, your social profiles and, if you want, what you could automate.

6. **If I rank on Google, will ChatGPT recommend me?**
Not always. Google rankings help, but AI tools also lean on reviews, directories and lists that mention you. The audit shows both: where you appear on Google and who the AI tools name.

7. **What do you need from me?**
Your website, what you sell, where your buyers are, and your main social profile. If you want automation ideas, tell us what takes most of your week. We never ask for logins or passwords.

8. **I do not have a website, or mine is a brokerage template. Can I still get one?**
Yes. Give us your Google Business Profile or main social link instead. The audit covers those, what AI tools say about you, and what a first page of your own should do.

9. **Which AI tools do you check?**
ChatGPT, Perplexity, Gemini and Google AI Overviews. Each answer is saved as a dated screenshot, because the answers change between people and days.

10. **Can I make the fixes myself?**
Yes. The report is written for you or anyone on your team. Many fixes are a change to a page title, a profile line, a listing or a review request.

11. **Who runs the audit?**
Lakshya Soni, the founder of EchoPulse Media. Lakshya runs the searches, reviews your site and profiles before the call, takes the call and writes the report. [More about Lakshya](/about/lakshya-soni).

12. **What happens after the audit?**
Nothing, unless you ask. If you want EchoPulse to make the fixes, there is a $299 Pilot (14 days, one-off), Presence Engine at $399 a month, and Growth at $1,997 a month for everything handled. All prices are on the [pricing page](/pricing).

Under the FAQ: Last updated 6 December 2026.

(FAQ prices in 12 must be interpolated from `lib/pricing.ts`, as today.)

### Final CTA (ink section)

**H2:** Find out who AI recommends <span orange>instead of you.</span>
**Lead:** Six quick taps, 15 minutes with Lakshya, and a written report you keep.
**Button:** Check what AI says about me
**Byline:** Run by [Lakshya Soni](/about/lakshya-soni), founder of [EchoPulse Media](/).

(The byline's home link satisfies the "link the home page" rule.)

---

## 4. The step-by-step picker (replaces the big form)

Placement: same card and position as today (`#audit-form`, right column on desktop, straight after the H1 and sub on phones). One step on screen at a time. Cards are big tap targets (min 64px tall, full width on phones, 2 columns on desktop), simple line icons (1.75px stroke, 24px, ink on cream inside the dark card: icon in a cream 40px rounded square), no emoji.

### Behaviour

- Step 1 and 3 are single choice (radio semantics); a tap selects and moves on after 250ms, with a Back link. Step 2 is multi-select (checkbox semantics) with a Next button.
- Progress line at the top of every step: "Step 2 of 6" plus a thin bar. Back link top left: "Back".
- Answers persist if the visitor goes back. "Change answers" on the calendar step returns to step 6 with everything filled.
- The lead is saved to /api/lead on leaving step 6 (as today), then the Cal.com calendar opens inline, prefilled with name, email and a notes summary (keep the 500 character cap).
- Personalise later steps from step 1 (placeholders and the step 4 question), shown below.
- Track `free_audit_step_view` and `free_audit_step_complete` with the step number, so drop-off per step is visible.
- Every card is a real `input` inside a `label`; focus ring visible; 44px minimum tap targets; works with keyboard (arrow keys within a group).

### Card header (above step 1 only)

**Title:** Check what AI says about you
**Sub:** Six quick taps. Then pick a time with Lakshya.

### Step 1 of 6: who you are

**Question:** Which one sounds like you?

| Card label | Helper line | Icon concept |
|---|---|---|
| Founder | You run a company and sell a product or service | Upward arrow from a small base line (a launch) |
| Business coach or consultant | You sell your expertise, one to one or in groups | Two speech bubbles, one larger |
| Real estate agent | You help people buy and sell homes | House outline with a key |
| Business owner | You run a local or service business | Shopfront with an awning |
| Something else | Tell us on the next steps | Circle with three dots |

Error (if Next pressed with nothing chosen, only reachable by keyboard): Pick the closest one.

### Step 2 of 6: what to check

**Question:** What should Lakshya check?
**Helper under question:** Pick as many as you like. AI search is where most people start.

Default: AI search, Your website and Your social pre-selected; What to automate off.

| Card label | Helper line | Icon concept |
|---|---|---|
| AI search | What ChatGPT, Perplexity, Gemini and Google say, and who they name instead | Chat bubble with a small magnifying glass |
| Your website | How it reads, loads and books on a phone | Browser window with a cursor |
| Your social | Your profiles, recent posts and the link to the next step | Profile card (head and two lines) |
| What to automate | Admin and follow ups that could run on their own | Clock with a circular arrow |

Button: **Next**
Error: Pick at least one.

### Step 3 of 6: the biggest headache

**Question:** What bothers you most right now?
**Helper:** This tells Lakshya where to look first.

| Card label | Helper line | Icon concept |
|---|---|---|
| AI tools name someone else | Buyers ask ChatGPT and a competitor comes up | Two stacked name tags, top one highlighted |
| People find me but do not book | Visits or views, but few calls, enquiries or sales | Funnel with a gap at the bottom |
| My social goes nowhere | Posting, but no replies or buyers from it | Speech bubble with a flat line inside |
| Admin eats my week | The same emails, texts and reminders, by hand | Stack of papers with a clock |
| Not sure, I want a second opinion | A fresh look at everything | Eye inside a circle |

(If "Admin eats my week" is picked and automation was off in step 2, switch automation on and show the line "We added What to automate for you." under the step 4 question.)

### Step 4 of 6: what you sell and where your buyers are

**Question (by step 1 answer):**
- Founder: What do you sell, and where are your buyers?
- Coach or consultant: Who do you coach, and where are they?
- Real estate agent: Which area do you sell in?
- Business owner: What do you do, and which town or area?
- Something else: What do you sell, and where are your buyers?

**Field 1, label:** What you sell
Placeholders by step 1 answer:
- Founder: Payroll software for clinics
- Coach: Leadership coaching for new managers
- Agent: Homes for first-time buyers (prefill "Residential real estate" and allow edit)
- Business owner: Kitchen remodels, HVAC repair
- Other: In a few words
Error: Say what you sell, in a few words.

**Field 2, label:** Where your buyers are
Placeholders: Agent "Mississauga, or north Austin"; Business owner "Columbus, Ohio"; Founder and Coach "US and UK, or London"
Chips under the field (tap fills the field, still editable): One city or area · A few cities · My whole country · US, UK and Canada
Error: Say where your buyers are, even roughly.

Helper under the fields: Lakshya uses these exact words when asking the AI tools, so write them the way a buyer would.

Button: **Next**

### Step 5 of 6: your links

**Question:** Where should Lakshya look?

**Field 1, label:** Your website
Placeholder: yourbusiness.com
Helper: No site, or a brokerage page? Paste your Google Business Profile or main social link.
Error: Add your website, or your Google or main social link.

**Field 2, label:** Main social profile (optional)
Placeholder: instagram.com/you or linkedin.com/in/you

**Field 3, label:** Another profile (optional)
Placeholder: Your Google Business Profile, YouTube or TikTok

If What to automate was picked in step 2, add:
**Group label:** What takes most of your week? (optional)
Chips, multi-select, each with a line icon:
- Replying to enquiries (envelope)
- Following up with leads (arrow looping back)
- Booking and reminders (calendar)
- Asking for reviews (star outline)
- Invoices and payments (receipt)
- Posting content (phone with a play triangle)
Then a short text field: Anything else? Placeholder "Copying details from email into my spreadsheet"

Button: **Next**
Under the button: We never ask for logins or passwords.

### Step 6 of 6: where to send the report

**Question:** Where should the report go?

**Field 1, label:** Your name
Error: Add your name.

**Field 2, label:** Email for the report
Error: Add an email we can send the report to.

Summary line above the button (built from the answers, one sentence): "Lakshya will check AI search, your website and your social for [what you sell] in [area]."

Button: **Pick a time with Lakshya** (arrow icon)
Sending state: One moment
Fine print under the button: Free. The live walkthrough and the written report are yours to keep, whether or not you work with us.

### Calendar step (after step 6; no step number)

**Progress line:** Last step: pick a time
**Status line (lead saved):** Got it, [first name]. Pick a time below and Lakshya will run your searches before the call.
**Status line (lead not saved):** We could not save your answers on our side just now. They are in the booking notes below, so pick a time and nothing is lost.
**Secondary button:** Change answers
**Loading:** Loading the calendar
**Slow fallback link (after 4 seconds):** Taking a while? Open the calendar in a new tab

### Confirmation screen (after Cal.com reports a booking; replaces the calendar in the same card)

Icon: calendar with a tick (line).

**Title:** You are booked, [first name].
**Body:**
Your call with Lakshya is on [day, date] at [time, visitor's time zone]. The invite is in [email].

Before the call, Lakshya will:
- Ask ChatGPT, Perplexity, Gemini and Google AI Overviews what your buyers ask, for [what you sell] in [area]
- Read your website and profiles on a phone
- [If chosen] Look at the jobs that take most of your week

After the call, your written report arrives within 2 business days.

**While you wait (two links, secondary style):**
- Read how AI tools choose who to name → /blog/how-to-get-cited-by-chatgpt
- See what the work did for MagicBNB → /case-studies/magicbnb-seo-aeo

**Text link:** Need to change the time? Use the link in your invite.

(Booked state should fire `free_audit_booked` for tracking. If the Cal embed cannot report the booking, keep the visitor on the calendar and rely on the Cal.com confirmation page instead.)

### Notes sent to Cal.com (format, max 500 characters)

```
Free audit
Who: Real estate agent
Check: AI search, website, social
Headache: AI tools name someone else
Sells: Homes for first-time buyers
Buyers in: Mississauga
Website: example.com
Social: instagram.com/example
Week: enquiries, reviews; copying leads into a sheet
```

---

## 5. Checks run on this spec

- No em or en dashes in this file (checked with grep).
- None of the banned slop words from the brief (checked with grep).
- No eyebrow labels, none of the banned reassurance lines, no notice period, no reply-time promise. The only time promise is the approved report within 2 business days.
- Proof is only MagicBNB (5.8 to 4,803 a day) and Whites and Brights (over $3,400 saved, by EchoPulse's estimate with the client).
- Prices only from `lib/pricing.ts` (Pilot $299, Presence Engine $399 a month, Growth $1,997 a month featured, Custom).
- Lakshya facts only from `app/about/lakshya-soni/page.tsx`. No banned names or claims appear.
- Title tag 50 characters; meta description 141 characters; answer box 56 words.

## 6. Decisions for Lakshya

1. Primary keyword: "free AI visibility audit" (chosen) or "free AI search audit". Recheck when Semrush units are back.
2. Whether to add "AI search visibility" and "Search engine optimization" to the Person `knowsAbout` in `app/layout.tsx`.
3. A sample report (EchoPulse's own audit, labelled as such) would answer the persona panel's main doubt ("what am I actually getting?"). Add a "See a sample report" link under "What you get" only once a real one exists.
4. Fix the `/compare/ai-search` URL in `public/llms.txt`.
