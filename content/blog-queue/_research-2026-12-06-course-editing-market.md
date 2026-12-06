# Research: a course editing page and companion blog (6 December 2026)

Brief from Lakshya: a page (and a deep blog) for coaches, consultants and experts who want a course made well. Two jobs: (a) edit course videos they recorded (modules, client onboarding, welcome videos); (b) turn an existing YouTube library into a short course, used as a free lead magnet or a paid product. EchoPulse edits, structures and packages it.

Research only. No code was edited, nothing was published, nobody was contacted. Every outside figure below has a URL, the date it was read (6 December 2026 unless stated) and the vendor's own words.

---

## 0. Verdict in one paragraph

Yes, build a dedicated page, as a new niche page at **/coaches/course-video-editing**, and narrow the existing /coaches/video-editing page back to marketing video (clips, podcast, webinar promos) so the two do not compete. The YouTube-library-to-course offer is the differentiator: of the 10 vendors checked, only COURSE (course.co) sells it as a named service, and COURSE publishes no price. The page cannot be fully competitive until Lakshya decides one thing: whether course work gets a published price. Today it sits only under "Custom" in lib/pricing.ts, and the main AI-facing roundup in this market (Mark Studios) includes vendors only "if they publish a price or a clear way to buy". The companion blog passes the topic gate at 8 if it is framed around cost and choice ("4 ways and what each costs"), and fails at 7 if framed as a plain how-to. Two owner rules block it until Lakshya says so explicitly (section 6).

---

## 1. What is already on echopulse.media

### Site pages

- **/coaches/video-editing** (lib/nicheServiceData.ts entry 4; H1 "Video editing for coaches and course creators" in lib/nicheIndex.ts). It already covers course modules: deliverable "Course modules: Lecture cuts, lower thirds, chapter markers and branded intros for Kajabi, Teachable, Thinkific and Skool"; an FAQ "Can you edit course modules as well as marketing clips?"; a not-fit line "You have hundreds of hours of course content to edit at once. That is Custom". It does **not** mention YouTube-to-course, onboarding videos or lead magnet mini courses. metaTitle "Video Editing for Coaches and Course Creators". Schema: Service (with Offers from pricing.ts), FAQPage, BreadcrumbList, WebPage (app/[icp]/[service]/page.tsx). Areas: US, UK, Canada.
- **lib/serviceData.ts video-editing**: "Course module editing ... Quoted on Custom."
- **lib/pricing.ts**: course work appears only in FULL_SYSTEM (Custom, no number): "Course modules and launch content". Ladder: Free sample (2 short-form edits, 48 hours), Pilot $299 (14 days), Presence Engine $399 a month, Growth $1,997 a month, Custom quoted on a call. No per-lesson or per-course price exists.
- **lib/icpData.ts coaches**: name "Coaches & Course Creators"; FAQ "Can you edit my course modules too, not just marketing content?" answers yes.
- **public/llms.txt** line 41 lists "course modules" under video editing; line 112 lists the coaches video page.
- **Nav** (components/Nav.tsx) has only Services, Work, Case studies, Pricing, Blog, FAQ. No niche pages are in the nav, so a nav slot for this page would be out of pattern.
- **Routing**: app/[icp]/[service]/page.tsx uses `dynamicParams = false` and `NICHE_PAGES`; a new pair needs a new `NicheServiceSlug` value plus an entry in NICHE_INDEX and NICHE_PAGES. Sitemap picks it up from NICHE_PAGES automatically (app/sitemap.ts line 243).

### Live blog posts on courses (Sanity, pulled 6 December 2026; 117 posts live)

Video editing cluster for coaches: course-video-editing-cost-2026; course-editor-handoff-brief-template; how-to-film-an-online-course-at-home; course-platform-video-specs-2026; cost-to-create-an-online-course-2026; how-long-should-an-online-course-be; online-course-completion-rates-real-data. Related: lead-magnet-formats-for-coaches-ranked, course-platform-pricing-compared-2026, course-launch-agency-cost-2026, how-much-to-charge-for-an-online-course.

**Nothing live on turning YouTube videos into a course, mini course lead magnets made from existing video, or onboarding/welcome videos.**

Two live posts already hold much of what a page would cite:
- course-video-editing-cost-2026 (published 4 Oct 2026) has a dated price table (Tasty Edits $278 to $327, Pixel8, Create & Elate, Moon B) and a 24-lesson worked example. It does not include Mark Studios, Vidpros, Editvideo.io, ShortVids or Wax Design Lab.
- course-platform-video-specs-2026 (published 21 Aug 2026) documents Kajabi, Teachable, Thinkific, Podia, Skool, Circle and LearnWorlds limits.

### Search Console (exports dated 18 and 25 November 2026, 3 months)

No query in any export contains "course video editing", "course editor", "YouTube to course", "repurpose", "onboarding video" or "mini course". The course-related demand we see is:

| Page | Impressions | Position | Note |
| --- | --- | --- | --- |
| course-platform-video-specs-2026 | 225 | 6.93 | 0 clicks |
| course-video-editing-cost-2026 | 93 | 6.91 | 0 clicks |
| how-to-film-an-online-course-at-home | 73 | 8.37 | 1 click |
| course-editor-handoff-brief-template | 25 | 9.0 | 1 click |
| lead-magnet-formats-for-coaches-ranked | 232 | 31.73 | 0 clicks |
| /coaches | 36 | 5.0 | 0 clicks |
| online-course-completion-rates-real-data | 808 | 9.92 | learner intent, banned type |

Queries that are buyers: "how much do online course platforms cost?" (23, 6.52), "kajabi prices" (9, 2.44), "what does it really cost to sell a 1000 dollar online course after platform..." and "business coach youtube channel selling coaching program 10k 50k subscribers..." (1 each, prompt style). That last one is the only YouTube-to-course-adjacent signal. search-insights.md item 6 already warns: "Online course queries are mostly learners, not buyers."

**Reading:** the site already ranks on page 1 for course production questions (around position 7) with zero clicks, which matches search-insights item 1 (AI answers, nobody clicks). There is no measured demand yet for the YouTube-to-course job on our property.

### Semrush

Semrush MCP was called on 6 December 2026. Every keyword report returned `"available": false` with the hint "The user's Semrush account has no API units left for this report." Listed unit cost: phrase_this and phrase_these 10 units per line, phrase_kdi 50 per line, phrase_related and phrase_questions 40 per line, phrase_organic 10 per line. **Search volumes, KD and CPC are unknown.** Rough cost to fill the gap later: 20 keywords x 3 databases (US, UK, CA) on phrase_these = 600 units, plus phrase_kdi on the top 10 US terms = 500 units.

---

## 2. Demand and buyer wording

No volumes (see above). What the open web shows about wording, opened 6 December 2026:

- **Marketplaces dominate the seller vocabulary.** Fiverr and Upwork gig titles: "online course video editing", "edit your online course videos", "edit your master class video course for udemy, kajabi, thinkific", "edit professional videos for coaches and course creators", "Online Course Video Editing That Boosts Completion" (Upwork). Fiverr has a category page "Hire the best course video producers" (fiverr.com/hire/course-video-production). Buyer-side wording on Upwork job posts: "Video Editor & Teachable Course Assistant Needed for Existing Online Course", "Build a Repeatable Recording & Editing System for Online Course Videos".
- **"Turn YouTube videos into a course" is split between two searchers.** Results are AI tools for learners who want to study a video (Parcourse, CourseCraft, Taskade "YouTube to course outline", Apify "Course Forge ... study materials ... flashcards, quizzes") and guides for creators who want to sell (Podia, Heights Platform, LearnDash, vidIQ, COURSE). The learner half is a trap of the kind search-insights item 6 describes. Buyer wording to target instead: "turn your YouTube videos into a paid course", "sell a course from your YouTube videos", "course creation for YouTubers" (COURSE's page title), "YouTube videos into a lead magnet".
- **Reddit:** two `site:reddit.com` searches returned no Reddit threads at all. Reddit buyer wording is unverified.
- **Onboarding videos:** results are AI-avatar tools (HeyGen, Lovo) and generic producers; one Upwork listing "ONBOARDING VIDEO with a USA Spokesperson". Thin and off-target for a human editing studio. Treat onboarding videos as a line item on the page, not a target keyword.
- **Mini course lead magnet:** results are vendor blogs (ScoreApp, Leadpages, Thrive Themes, Xperiencify). ScoreApp says "3 is the magic number for your video mini-series lead magnet" (scoreapp.com, read via search, an opinion, not a test).

Candidate keyword list for when Semrush units are restored (all volumes unknown): course video editing service; online course video editing; online course video editor; course video editor for hire; hire course video editor; course video editing cost; course production agency; done for you course creation; course creation for youtubers; turn youtube videos into a paid course; turn youtube videos into a course; youtube videos into lead magnet; mini course lead magnet; kajabi video editor; teachable video editor; skool course video editing; course module editing; onboarding video editing for coaches.

---

## 3. Competitors

Ten vendors whose own pages were opened on 6 December 2026, plus the platforms' own expert directories.

### 3.1 Table

| Vendor | URL opened | Published price (vendor's words) | Course-specific page? | YouTube-to-course offer? | Schema seen |
| --- | --- | --- | --- | --- | --- |
| Tasty Edits | tastyedits.com/online-course-video-editing-services/ and /pricing/ | "1 horizontal video $327 / per video"; "4 horizontal videos $305 / per video"; "8 horizontal videos $278 / per video"; vertical "$94", "$88", "$80 / per video"; "Add-on: Thumbnail ... Only $43." | Yes | No | WebPage, BreadcrumbList, Organization, FAQPage (11 Q) |
| Mark Studios | markstudios.com/for-course-creators and /best/course-video-editing-services | Course page: "Most projects are priced instantly: the quoter gives you an exact, itemized price in about two minutes." Roundup lists itself "From $750/month (monthly plans), or an instant quote per batch" (per WebFetch of the roundup; not checked on its pricing page) | Yes | No (mentions "$97 mini-courses" as a client type only) | Service, Audience, FAQPage, VideoObject, BreadcrumbList |
| ShortVids | shortvids.co/online-course-video-editing-service/ and /pricing/ | Pricing page title "Video Editing Subscription Pricing - Plans from $999/mo"; tiers "$999 / Month", "$2,499 / Month", "$4,999 / Month", "$7,999 / Month", "$10,000 / Month"; "$200 Trial Offer". No price on the course page. | Yes (dateModified 2026-04-27) | No | LocalBusiness, WebPage, BreadcrumbList; no FAQPage |
| Vidpros | vidpros.com/pricing/ | Starter "$1,000/mo" for 20 to 40 short-form or 5 to 10 long-form videos (vendor uses a range dash); "Growth ($2,000/mo)"; "Scale ($4,000/mo)"; "discounted $100 trial week". "Long-form means up to 15 minutes, edited from up to 60 minutes of raw footage." | No | No | None found |
| Editvideo.io | editvideo.io/pricing | "Grow 4 videos / month $345" shown with "$295" (limited time); "Scale 10 videos / month $595" with "$495"; "Pro 22 videos / month $1,195" with "$995" | No | No | ProfessionalService, Offer, UnitPriceSpecification, FAQPage (17 Q) |
| Wax Design Lab | waxdesignlab.com/packages | Full Track "your investment starts at $6,000"; Collab Cut "This package is offered at $4,500 with a payment plan available."; The Playthrough "This package is offered at $1,800." which covers "Video Edit of Existing Course/Masterclass (up to 10 video lessons)" | Yes (whole site) | Re-edit of existing course footage, not YouTube | None found |
| COURSE (course.co) | course.co/solution/youtuber-course-creation and /done-for-you-course-creation-services | No price on either page. Schema says courses "in 8 weeks". Schema claims `"ratingValue": "5", "reviewCount": "2000"` on its own Service. | Yes | **Yes**: "Your existing YouTube videos can be repurposed into structured lessons. Additional video content, PDFs, quizzes, and interactive elements are added to enhance engagement." | Service, OfferCatalog, AggregateOffer (no price), AggregateRating; youtuber page has FAQPage (16 Q) |
| Awesomic | awesomic.com/hire/hire-an-educational-video-editor | FAQ: "Our subscription costs start as low as $500 per month"; "Hourly rates typically range between $25 and $150+" | Yes (hire page) | No | Organization, Person; no FAQPage |
| Fiverr | fiverr.com/hire/course-video-production and gig pages | Per gig. Mark Studios' roundup: "The seller's price plus Fiverr's 5.5% buyer fee ($3.50 extra on orders under $200)" (not checked on Fiverr's own page) | Category page | Some gigs claim "course structuring" | n/a |
| Upwork | upwork.com/services/... | Per freelancer. Roundup: a 5% fee on the Basic plan plus a contract fee of $0.99 to $14.99 (not checked on Upwork's own page) | Category and gig pages | No | n/a |

Not opened successfully: Blue Carrot (e-learning video page returned "Page not found"), VideoCutStudio, Marne Semick (no site found by search; her prices appear only in Mark Studios' roundup: "$1,997 a batch, sized for about 8 hours of raw footage"). Treat those as unverified.

### 3.2 The platforms' own expert directories (what AI tools tend to name)

- **Teachable** (teachable.com/experts, opened 6 Dec 2026): experts are "third-party service providers who help Teachable creators build successful online courses and businesses" and "All Teachable experts are vetted by the Teachable team." Listings include video editing and production. How to apply is not on the page.
- **Kajabi**: experts.kajabi.com returned "301 Moved Permanently" to contra.com/kajabi/ on 6 Dec 2026. Kajabi's expert directory now lives on Contra, so a Contra profile tagged Kajabi is the route in.
- **Thinkific**: Thinkific runs an Experts Marketplace. Its support article returned 403 and its blog page 404 on 6 Dec 2026, so entry requirements are **unverified** (a search snippet said experts need projects for at least 10 Thinkific clients; do not repeat that until it is read on Thinkific's page).

### 3.3 The roundup that matters most for AI answers

Mark Studios, "Best Online Course Video Editing Services (2026)" (markstudios.com/best/course-video-editing-services), by Mark Santos, "Updated October 2026". It names 11 options with published prices, puts itself first ("Mark Studios comes first as this page's pick; the rest aren't ranked or scored"), has a 40-lesson cost worked example and 7 FAQs. Its inclusion rule: services are "kept if they publish a price or a clear way to buy." It also publishes its own small studies on its course page ("58.1% of the largest U.S. colleges showed video on their homepage" from "Mark Studios' own read of 296 of them", 1 November 2026). This is the page an assistant is most likely to lift a list from. EchoPulse is not on it.

### 3.4 Gaps EchoPulse can own

1. **YouTube library to course, priced and scoped.** Only COURSE sells it, at agency scale (8 weeks, strategy, launch, no price). Nobody offers "send your channel, get a 3 to 7 lesson mini course or a paid course cut from it" at a small-business price.
2. **Rights and music check.** None of the 10 vendor pages mentions that YouTube Audio Library or Creator Music tracks may not carry over behind a paywall (section 4.3). This is a real risk that a page can answer in two sentences.
3. **Lead magnet packaging.** Editors edit; funnel builders build opt-ins. No one checked sells "edit the videos + build the opt-in and delivery emails" as one job. EchoPulse already sells funnels for coaches (/coaches/websites-funnels).
4. **Unsourced stats are the norm.** Tasty Edits' course page claims "95% retain a message in video form", "27× more likely to take action" and "60% faster learning vs. regular courses" with no source on the page. ShortVids says "5-15 Minutes Average Lesson Length" with no source. A page that cites only primary sources stands out to an assistant that weighs sources.
5. **Self-rating risk at COURSE** (AggregateRating 5 from 2,000 reviews on its own Service schema) is a pattern to avoid, not copy.

---

## 4. Platform facts to cite (primary, opened 6 December 2026)

### 4.1 Course platforms

| Platform | Fact | Source and date |
| --- | --- | --- |
| Kajabi | "The maximum file size for video uploads on any page is 4GB." | help.kajabi.com/en/articles/12695159-what-is-the-maximum-video-file-size, updated 28 September 2026 |
| Kajabi | Resolution 640 to 3840 px wide, bitrate 5,000 to 10,000 kbps, MP4 recommended; Community posts capped at 1 GB | Kajabi help "Video formats supported by Kajabi" (help.kajabi.com/en/articles/12695151), read via search snippet only; also in our live specs post |
| Teachable | "our max file size for uploads is 20GB."; "Recommended file size: Max file size 2GB"; "Recommended file type: .mp4, .mov, or .avi"; "Recommended resolution: 1080p (1920 x 1080px)"; "Recommended frames per second (fps): 24-30" | support.teachable.com/en/articles/11682497-content-file-types, last updated 1 July 2025 |
| Skool | "You can upload videos straight to your page (in Classroom)"; "You can have 200 pages per course, but you can have unlimited courses in your Classroom"; "Closed captions (in English) are automatically generated for videos with sound."; hosts supported: "YouTube, Vimeo, Loom, and Wistia" | help.skool.com/article/58-video, last updated 30 October 2026. No file size or length limit is published. |
| Thinkific | 2 GB per video, H.264 required (from our live post course-platform-video-specs-2026, August 2026) | Not re-verified: support.thinkific.com returned 403 on 6 Dec 2026 |

### 4.2 YouTube: reusing your own videos

- Ownership: "You retain ownership rights in your Content." The license to YouTube is "worldwide, non-exclusive, royalty-free, sublicensable and transferable". YouTube Terms of Service, youtube.com/t/terms, "Effective as of December 15, 2023". Reading: your own uploads can be reused in a course; the license you gave YouTube does not stop you.
- YouTube's own Courses feature (support.google.com/youtube/answer/15128409): "This feature is currently available to creators with access to advanced features."; "Courses must contain at least 3 videos."; "Courses must not repeat videos or include any videos from another channel."; "Courses may not contain age-restricted content."; failing the rules means "we may convert your Course to a standard playlist and remove its YouTube Courses features." The page does not say whether Courses can be paid. Whether YouTube lets creators sell paid courses in the US, UK or Canada in December 2026 is **unverified**.
- Other people's videos: the page should say plainly that EchoPulse only packages videos the client owns. YouTube's own Courses rule bans "videos from another channel"; for paid courses off YouTube, ownership of the client's own uploads is the basis.

### 4.3 Music: the paywall trap

- YouTube Audio Library (support.google.com/youtube/answer/3376882): "Music and sound effects from the YouTube Audio Library are copyright-safe." and "YouTube can't give legal guidance, including guidance on issues with music that can occur off the platform." Creative Commons tracks: "you must credit the artist in your video's description." No date on the page.
- Creator Music (support.google.com/youtube/answer/11611019): "Creator Music licenses are not transferable to other platforms or other YouTube channels." and "All other Creator Music licenses are valid for one use in a single video uploaded to YouTube only."
- Epidemic Sound (epidemicsound.com/how-it-works/which-plan-is-right-for-you/, no date): Creator plan covers "Publish soundtracked content across social media, podcasts, and web"; its table excludes "business and client work" and "commercial streaming and VOD"; Pro adds "Publish sub-licensed content for clients with a yearly revenue cap of $50 million". The page says nothing about online courses.
- **Reading for the page:** music licensed for YouTube may not be licensed for a paid course on Kajabi or Skool. EchoPulse should re-check or replace music when moving a video behind a paywall. Say "we check, and replace where needed"; do not give legal advice.

### 4.4 Captions and accessibility

- WCAG 2.2, Success Criterion 1.2.2 Captions (Prerecorded), Level A: "Captions are provided for all prerecorded audio content in synchronized media" (w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html). A standard, not a law for a private coach; present it as a quality line, not a legal duty.
- Caption formats per platform: Thinkific SRT only, Podia VTT only, Teachable both (from the live specs post, August 2026). Skool auto-generates English captions (above).

### 4.5 Lead magnets: the only primary data found

- MailerLite (mailerlite.com/blog/best-lead-magnet-statistics, published 13 March 2026): learning resources (online courses, workshops, challenges, training) "have an overall conversion rate of 27.4%". Method: "over 41,000 signup forms and pop-ups" from more than 10,000 paid accounts with at least 100 conversions each; conversion rate is "the percentage of people who submitted a form after the form is opened." The period is not stated.
- CXL (cxl.com/research-study/email-opt-in-offer-video-pdf-web-content/, published 23 January 2018): "PDFs are 34% more probable to convert than video." and "Websites are 24% more probable to convert than video." Stated intent survey of 1,206 people, not live traffic, and "Probability percentages do not reflect expected conversion rates."
- GetResponse's "70.2%" webinar figure is marketers' opinion from a survey of 111 (per search snippet; not opened). Do not use.
- **Reading:** a video mini course is a credible lead magnet format, but the one controlled test favours PDFs over video. An honest page says "pair the videos with a one-page PDF summary", which is also something EchoPulse can make.

### 4.6 Google's own rules for this page (developers.google.com)

- FAQ rich results: changelog 8 May 2026, "This feature will no longer appear in Google Search starting May 7, 2026."; 15 June 2026, "The FAQ rich result feature is no longer shown in Google Search results".
- HowTo: changelog 14 September 2023, "Removed the How-to structured data documentation, as this rich result is no longer shown in search results, on both desktop and mobile devices."
- Course info: changelog 9 September 2025 lists course info among types that "are no longer shown in Google Search results."
- AI features (developers.google.com/search/docs/appearance/ai-features): "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add." On llms.txt: "Doing so will neither harm nor help your site's visibility or rankings in Google Search, as Google Search ignores them."

---

## 5. Cannibalization: which option

**Recommendation: (a) a new page at /coaches/course-video-editing, plus a narrowing of /coaches/video-editing.**

Why not (c), a section on the existing page: the existing page is built for marketing video (clips, podcast, webinar promos) and its ladder, steps and FAQ all speak to short-form. Course work has a different unit (a lesson, a library), a different buyer question ("can you make my YouTube videos into a course?"), different proof and a different price story (Custom today). A section would leave the page answering two jobs, and every competitor that ranks has a dedicated course URL (Tasty Edits, ShortVids, Mark Studios, COURSE).

Why not (b), rebuild /coaches/video-editing as the course page: the coaches marketing-video page has its own buyers (clips from sessions, podcast highlights) and is wired into /coaches, /services/video-editing, BlogServiceLink and llms.txt. Rebuilding it loses that intent.

Why /coaches/... and not a top-level /course-video-editing: it inherits the /coaches hub and breadcrumb (Home > Coaches & Course Creators > Course video editing), fits the existing [icp]/[service] machinery (new NicheServiceSlug, NICHE_INDEX and NICHE_PAGES entries; sitemap and schema come free), and the URL still contains the exact phrase "course-video-editing" that competitors use. A top-level landing page (lib/landingPages.ts pattern) is the fallback if Lakshya wants to serve non-coach experts (trainers, consultants) without the coaches label.

**Changes to avoid overlap (for the build session, not done here):**
- /coaches/video-editing: metaTitle to "Video Editing for Coaches" (drop "and Course Creators"); move the "Course modules" deliverable and the two course FAQs to the new page; replace with one line linking to it ("Editing a course or turning YouTube videos into one? See course video editing for coaches.").
- New page H1: "Course video editing for coaches and consultants". metaTitle (56 chars): "Course Video Editing for Coaches and Experts | EchoPulse".
- lib/serviceData.ts video-editing "Course module editing" card: link to the new page.

**Internal links:**
- /coaches hub: add to the niche link row (automatic through nicheEntriesForIcp once in NICHE_INDEX) and change the icpData FAQ "Can you edit my course modules too" answer to link the new page.
- /services/video-editing: automatic via nicheEntriesForService only if the new slug is mapped to the video-editing service; otherwise add a manual link from the course deliverable card.
- Nav: none (nav holds no niche pages). Footer: none needed.
- Posts that should link to it (refresh, one link each, in the body where course editing is discussed): course-video-editing-cost-2026, course-editor-handoff-brief-template, how-to-film-an-online-course-at-home, course-platform-video-specs-2026, cost-to-create-an-online-course-2026, lead-magnet-formats-for-coaches-ranked. Also update components/BlogServiceLink.tsx so course posts point their service link at the new page.
- llms.txt: one new line under "Niche pages" (section 7.4).

---

## 6. Blockers and decisions for Lakshya

1. **Price.** Course work has no number anywhere in lib/pricing.ts; it is "Custom". Competitors publish: Wax Design Lab "$1,800" for a re-edit of up to 10 existing lessons; Tasty Edits "$278" to "$327" per long video; Editvideo.io "$295" a month for 4 videos; Vidpros "$1,000/mo" for 5 to 10 long-form; ShortVids "$999 / Month". Decision: either (i) keep Custom and say "quoted on a call, fixed price in writing before you pay" (honest, but excluded from price-filtered roundups and weaker in AI price comparisons), or (ii) add a priced package to lib/pricing.ts (for example a fixed-scope "YouTube to mini course" package). This report does not propose a number.
2. **Free sample fit.** FREE_SAMPLE scope is "2 short-form videos edited from footage you already have". A course buyer wants to see a lesson edit. Decide whether the free sample can be one short lesson cut instead, or keep it as is and say so.
3. **Owner rule (f), 28 Nov 2026** (owner-priority.md): "No new coaches, real estate, DTC, contractor or template posts until the owner says otherwise." The companion blog is a new coaches post. It needs Lakshya's explicit go-ahead, the same way the Meta Andromeda post was logged as an "owner-requested exception to rule f".
4. **Proof.** The existing coaches page says "EchoPulse has no coach case study and no client list". The new page must say the same until there is one. One packaged sample (an EchoPulse-owned YouTube playlist cut into a 3-lesson mini course) would be the single most useful asset for both the page and AI recommendations.
5. **Prune plan conflict.** prune-plan.md proposes merging course-editor-handoff-brief-template into course-video-editing-cost-2026. That still makes sense; do it before linking the new page from the brief post.

---

## 7. AEO plan

### 7.1 Questions buyers ask AI tools (24)

P = answer on the page (short, with the EchoPulse answer). B = answer in the blog (depth, comparisons, outside prices). Both = short answer on page, full answer in blog.

1. Who can edit my online course videos for Kajabi (Teachable, Thinkific, Skool)? P
2. What does course video editing cost per lesson? Both (page links the cost post)
3. Can someone turn my YouTube videos into an online course for me? P
4. How do I turn my YouTube videos into a paid course? B
5. Can I sell a course made from my own YouTube videos? Both (ToS ownership line)
6. Can I use music from my YouTube videos in a paid course? Both (4.3)
7. How many YouTube videos do I need for a mini course? B
8. Should my lead magnet be a mini course or a PDF? B (CXL and MailerLite data)
9. What is a good conversion rate for a free mini course opt-in? B (MailerLite 27.4%, with its definition)
10. Do I need to re-record or can I reuse YouTube videos as is? Both (Podia: "you'll probably need to record new videos")
11. What does a course editor need from me? P (link to the handoff brief)
12. How long does it take to edit a course? P (answer from EchoPulse's own commitment; today only "Full modules take longer, depending on their length")
13. Do you add captions, and in what format (SRT or VTT)? P
14. What export settings do Kajabi and Teachable need? Both (link specs post)
15. Can you edit client onboarding or welcome videos? P
16. Can you edit Zoom calls or webinar replays into course lessons? P
17. Freelancer, subscription or agency for course editing: which fits? B (and existing cost post)
18. What is the best course video editing service? B, but only as "compared by price" (ban list forbids a "best X" ranking)
19. Is YouTube Courses free or paid, and can I use it instead of Kajabi? B (eligibility quotes; paid status unverified)
20. Can you build the opt-in page and emails for the mini course too? P (link /coaches/websites-funnels)
21. Will you upload the lessons to my platform? P (decide: yes or no)
22. Who owns the edited files and project files? P (PROMISES.ownership: "You keep everything made, whether or not you continue")
23. What if my old YouTube videos have outdated parts? Both
24. Does EchoPulse work with consultants and experts, not only coaches? P

### 7.2 Page structure (for the build session)

1. Answer capsule (40 to 60 words): what EchoPulse does for course buyers, the two jobs, how to start (free sample or call), price line from pricing.ts.
2. Job A: edit what you recorded (modules, onboarding and welcome videos, webinar and Zoom replays into lessons).
3. Job B: YouTube library to course, two outcomes (free mini course lead magnet, or a paid course), with the rights and music check.
4. What you get (deliverables, each checkable).
5. Platform exports table (4.1, with dates and links).
6. Steps (send library or files, outline and lesson map, edit, captions and exports, optional opt-in page via websites-funnels).
7. Price ladder from lib/pricing.ts (Custom for course libraries unless Lakshya adds a package).
8. Not a fit (no footage yet; other people's videos; hundreds of hours at once without a call; course platform builds).
9. FAQ (questions marked P).
10. Related posts.

### 7.3 Schema

- **Service** (as the niche template already does): name = H1, serviceType "Course video editing for coaches", provider = Organization @id, areaServed US/UK/CA, audience coaches and consultants, offers read from pricing.ts only (free sample and priced plans; Custom has no price, so it is left out, exactly as today).
- **BreadcrumbList** and **WebPage** with dateModified: as the template does.
- **FAQPage**: keep it. It no longer earns a rich result (Google stopped showing FAQ rich results on 7 May 2026), but the site already ships it on every niche page and it costs nothing. Do not expect a visual result.
- **HowTo**: do not add. No rich result since September 2023, and the steps are a service process, not an instructional task. Use a visible numbered list instead.
- **Course / CourseInstance**: do not add. EchoPulse does not offer a course, and Google retired course info rich results (September 2025).
- **VideoObject**: only for real sample lessons hosted with a thumbnail and upload date (Video is still in Google's search gallery). Do not mark up stock or other people's clips.
- **AggregateRating**: none until there are third-party reviews (COURSE's self-applied 5.0 from 2,000 is the counter-example).

### 7.4 llms.txt entry (draft, under "Niche pages")

"- Course video editing for coaches and consultants (edits recorded course modules, onboarding and welcome videos, and turns a client's own YouTube videos into a short course for a lead magnet or a paid product; exports for Kajabi, Teachable, Thinkific and Skool; music checked before videos move behind a paywall; course libraries quoted on a call): https://echopulse.media/coaches/course-video-editing"

Note Google says Search ignores llms.txt; it is for other assistants and agents. Update the existing coaches line to "Video editing for coaches" if the metaTitle changes.

### 7.5 What makes an AI tool recommend a vendor here

Observed from what assistants can read, not a guarantee:

1. **A published price.** The leading roundup includes only vendors that "publish a price or a clear way to buy". Without a number EchoPulse cannot enter its table.
2. **Being in the roundups and directories assistants cite:** Mark Studios' course roundup (ask to be listed once a price exists; it says "No service paid to appear"); Teachable Experts (vetted, includes video editors); Kajabi's directory, now on Contra (experts.kajabi.com 301s to contra.com/kajabi/); Thinkific Experts Marketplace (requirements unverified).
3. **Marketplace presence with reviews:** Fiverr and Upwork listings appear in nearly every SERP checked and in the roundup. Mark Studios leads with "Top Rated on Fiverr", "4.9 average rating", "8,000+ orders". An EchoPulse Fiverr gig for "YouTube videos into a course" with real reviews is a cheap third-party signal.
4. **Own data that others cite.** Mark Studios publishes small dated counts ("296" colleges). EchoPulse could publish one: for example, a count of how many of the top 100 coach YouTube channels link a course or a free mini course from their channel page. That is a link asset (BLOG-ENGINE section 3 allows one on even-week Saturdays).
5. **Consistent entity facts:** the page, llms.txt and Organization schema must say the same thing about course work and price.

---

## 8. The companion blog

### 8.1 Topic gate (BLOG-ENGINE section 3)

Candidates scored against the top results seen on 6 December 2026.

**Candidate A: "Turn your YouTube videos into a course: 4 ways and what each costs"** (target query: "turn youtube videos into a course"; secondary "turn youtube videos into a paid course", "youtube videos into a lead magnet").

- Step 1, not already live: passes. No live post on this; nearest are cost-to-create-an-online-course-2026 and lead-magnet-formats-for-coaches-ranked, which answer different questions. Same icp and service (coaches / video-editing) was last published well over 14 days ago (course-platform-video-specs-2026, 21 Aug; course-video-editing-cost-2026, 4 Oct).
- Step 2, ban list: passes if written for the seller. **Course-operations risk:** do not discuss completion rates or ideal course length (both banned, and both already have posts). Keep every section on the buyer's decision: which route, what it costs, what rights and music issues block it, what to hand an editor. **Learner-intent risk:** half the SERP is AI study tools for students; the title and intro must say "sell" or "lead magnet" so the page attracts creators.
- Step 3, money page: /coaches/video-editing today (from nicheIndex); /coaches/course-video-editing once built (the validator only knows the 12 pairs, so the new pair must be added first).
- Step 4, score:

| Line | Score | Why |
| --- | --- | --- |
| Buyer intent | 2 with the cost framing ("4 ways and what each costs"); 1 as a plain how-to | Names a choice and a price |
| US/UK searcher | 1 | US sites, but no prices in the top results |
| Information gain | 2 | No top result has a price table of DIY vs AI tool vs editor vs agency, the YouTube Courses rules, or the music licence check |
| SERP weakness | 2 | Top results are tool vendor pages (mini-course-generator help, Taskade, Parcourse, Product Hunt), a 2020 Podia post and a Substack |
| Cluster fit | 1 | Not under "Gaps to write" for /coaches/video-editing (gaps listed: YouTube editing cost per video for coaches; webinar replay into clips), cluster not marked full |
| **Total** | **8** (cost framing) / 7 (how-to framing) | |

Passes at 8 with the cost framing, which is the margin section 2 requires. Still subject to G2 and owner rule (f).

**Candidate B: "Course video editing services compared by price"**: fails step 1 as a new post; course-video-editing-cost-2026 answers the same question. Do it as a refresh: add Mark Studios, Vidpros, Editvideo.io, ShortVids, Wax Design Lab and Awesomic from section 3.1 with dated prices, and link the new page. Or, later, a /compare/course-video-editing-services page in the lib/compareData.ts pattern (like /compare/ad-creative-agencies).

**Candidate C: "Mini course lead magnet from your YouTube videos"**: belongs to /coaches/websites-funnels, which cluster-map marks "FULL: refresh only". Fold into a refresh of lead-magnet-formats-for-coaches-ranked (232 impressions at position 31.73), adding the MailerLite and CXL data.

**Write A. Refresh B and C.**

### 8.2 Title options (60 characters or fewer)

- "Turn YouTube Videos Into a Course: 4 Ways, Real Costs" (53)
- "Turn Your YouTube Videos Into a Paid Course: 2026 Costs" (55)
- "YouTube Videos to a Course: DIY, AI Tool, Editor or Agency" (58)

Recommended: the first. Slug: turn-youtube-videos-into-a-course.

### 8.3 Outline

1. BLUF answer (40 to 60 words): four routes (do it yourself on a course platform, an AI conversion tool, hire an editor, hire a course agency), what each costs from published prices with the date read, and the one check before any of them (you own the videos and the music licence travels).
2. Comparison table near the top: route, what you get, published price or "Not published", time, who it fits. Rows: DIY (platform fees only, link the platform pricing post), AI tools (only those with a published price, opened on the day), freelance marketplace, per-video studio (Tasty Edits), subscription (Vidpros, Editvideo.io), course re-edit package (Wax Design Lab "$1,800"), full agency (COURSE, "Not published"), EchoPulse as one labelled row with prices exactly from lib/pricing.ts, not ranked first.
3. "Can I sell a course made from my own YouTube videos?" ToS ownership quote; other channels' videos are out.
4. "Can I use the same music behind a paywall?" Audio Library, Creator Music and Epidemic Sound quotes; what to ask your music library.
5. "Lead magnet or paid course?" MailerLite 27.4% with its definition; CXL's PDF vs video finding and its caveat; why to pair video with a one-page PDF.
6. "How many videos, and do I need to re-record?" Use YouTube's own 3-video minimum for its Courses feature as the floor, Podia's "you'll probably need to record new videos" for paid courses, and say plainly that there is no tested optimum (stay off course length).
7. "What about YouTube's own Courses feature?" Eligibility quotes; paid status unverified, say so.
8. "What to hand an editor" (link the handoff brief and the specs post): playlist links, raw files if kept, the outcome for each lesson, music used.
9. EchoPulse section (section 6 of the engine): one link to /coaches/course-video-editing; the ask is the free 15-minute call or the free sample, per Lakshya's decision in section 6 item 2.
10. Sources list with dates read.

Internal links out: course-video-editing-cost-2026, course-platform-video-specs-2026, course-platform-pricing-compared-2026, lead-magnet-formats-for-coaches-ranked, course-editor-handoff-brief-template, /coaches/websites-funnels.

---

## 9. Sources opened (6 December 2026 unless stated)

Vendors: tastyedits.com/online-course-video-editing-services/; tastyedits.com/pricing/; markstudios.com/for-course-creators; markstudios.com/best/course-video-editing-services; markstudios.com (home, schema); shortvids.co/online-course-video-editing-service/; shortvids.co/pricing/; vidpros.com/pricing/; editvideo.io/pricing; waxdesignlab.com/packages; course.co/solution/youtuber-course-creation; course.co/done-for-you-course-creation-services; awesomic.com/hire/hire-an-educational-video-editor; teachable.com/experts; experts.kajabi.com (301 to contra.com/kajabi/); podia.com/articles/turning-youtube-tutorials-into-online-course (datePublished 2020-09-25).

Platforms and rules: help.kajabi.com/en/articles/12695159; support.teachable.com/en/articles/11682497-content-file-types; help.skool.com/article/58-video; youtube.com/t/terms; support.google.com/youtube/answer/15128409; support.google.com/youtube/answer/3376882; support.google.com/youtube/answer/11611019; epidemicsound.com/how-it-works/which-plan-is-right-for-you/; w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html; developers.google.com/search/updates; developers.google.com/search/docs/appearance/structured-data/search-gallery; developers.google.com/search/docs/appearance/ai-features.

Data: mailerlite.com/blog/best-lead-magnet-statistics; cxl.com/research-study/email-opt-in-offer-video-pdf-web-content/.

Failed or unverified: support.thinkific.com (403), thinkific.com/blog/thinkific-experts-marketplace (404), Blue Carrot e-learning page (not found), Marne Semick and VideoCutStudio (no vendor page found; prices only via Mark Studios), Reddit (no threads returned), Semrush (no API units).

Repo files read: lib/nicheIndex.ts, lib/nicheServiceData.ts, lib/serviceData.ts, lib/serviceContent.ts (grep), lib/icpData.ts (grep), lib/pricing.ts, app/[icp]/[service]/page.tsx, app/sitemap.ts (grep), components/Nav.tsx, public/llms.txt, content/BLOG-ENGINE.md sections 2 and 3, content/blog-data/cluster-map.md, search-insights.md, owner-priority.md, prune-plan.md, gsc-*.csv; live Sanity blog list.
