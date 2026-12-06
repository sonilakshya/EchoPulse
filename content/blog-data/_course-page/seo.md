# SEO and AEO plan: YouTube editing and course editing pages (6 December 2026)

Research and recommendations only. No code was edited and nothing was published. Companion files in this folder: `offer.md` (offer ladder and pricing decisions D1 to D12) and `personas.md`. Prior market research: `content/blog-queue/_research-2026-12-06-course-editing-market.md` (cited below as "market file").

House rules applied: every competitor fact has a URL, the date read and the vendor's words in quotes; where a vendor writes a range with a dash it is written here with "to" and marked "(range)"; no invented numbers; no em or en dashes.

---

## 0. Verdict

**Two pages, not one.**

| | Page 1 | Page 2 |
|---|---|---|
| URL | **https://echopulse.media/youtube-video-editing** | **https://echopulse.media/coaches/course-video-editing** |
| Job | Monthly YouTube channel editor: long-form plus Shorts | Course video editing, and a YouTube library or workshops turned into a short course |
| Primary keyword | youtube video editing service | course video editing service |
| Winnable first | youtube editing service for coaches; youtube video editor for coaches and consultants; monthly youtube editing | online course video editor; course editing for kajabi / skool / thinkific; turn my youtube videos into a course for me |
| Title (chars) | YouTube Video Editing Service for Coaches and Consultants (57) | Course Video Editing for Coaches, Plus YouTube to Course (56) |
| Template | Top-level search landing page (`lib/landingPages.ts` pattern, like /done-for-you-social-media-management) | Niche page (`lib/nicheIndex.ts` + `lib/nicheServiceData.ts`, like /coaches/video-editing) |

Why two:
1. **Google already splits the intent.** The vendor that ranks for both clusters, Tasty Edits, runs two separate URLs: `tastyedits.com/youtube-video-editing-service/` (title "YouTube Video Editing Services | Tasty Edits") and `tastyedits.com/online-course-video-editing-services/` (title "Online Course Video Editing Services | Tasty Edits"), both read 6 Dec 2026. ShortVids, Mark Studios and COURSE also run course-only URLs (market file, section 3.1).
2. **Different unit, different price story.** YouTube editing is a monthly retainer (per video or per month). Course editing is a one-off project (a library, a set of lessons). One page would carry two price ladders, two sets of steps and two FAQ sets, and would be a weaker match for both head terms.
3. **YouTube to course belongs with course editing**, not with YouTube editing. The outcome the buyer wants is a course; the input happens to be YouTube. Its searches ("turn youtube videos into a course") return course platforms and course tools, not YouTube editors (section 1.3).
4. **One offer, two doors.** The offer ladder in `offer.md` stays one ladder. Each page shows the part of it that fits, and each links to the other ("Want your videos made into a course?" / "Want the channel edited every month?").

Why these URLs:
- `/youtube-video-editing` is top-level because the head terms are not coach-only and the brief names founders and business owners too. It carries the exact phrase in the slug. A `/coaches/youtube-video-editing` URL would narrow it and would add a `NicheServiceSlug` that is not a real service. Fallback if Lakshya wants it inside the coaches hub: `/coaches/youtube-video-editing`, but then founders and business owners need their own pages later.
- `/coaches/course-video-editing` keeps the market file's recommendation: the coaches ICP is already named "Coaches & Course Creators", the breadcrumb (Home > Coaches & Course Creators > Course video editing) is a topical signal, and the niche template already renders a price ladder with a Custom row, which course work needs until D1 is decided.

Realistic ranking expectation (say this to Lakshya plainly): the bare head term "youtube video editing service" is held by an established studio page, marketplaces (Upwork, Fiverr, Toptal) and software (Kapwing, VEED, Canva) (section 1.1). EchoPulse's own `/services/video-editing` sits at average position 13.18 on 50 impressions in 3 months (`gsc-pages-2026-11-18.csv`). Position 1 for the bare head term is not a near-term goal. Position 1 to 3 for the coach and consultant variants is realistic, because those results are only Fiverr and Contra gig pages today (section 1.1).

---

## 1. Keyword research

### 1.0 Data limits

- **Semrush:** `keyword_research` called 6 Dec 2026. Every report returned `"available": false` with the hint "The user's Semrush account has no API units left for this report." Volumes, keyword difficulty and CPC are **unknown**. Listed costs: `phrase_these` 10 units per line, `phrase_kdi` 50 per line, `phrase_questions` and `phrase_related` 40 per line. To fill the gap: the 30 keywords below x US, UK, CA on `phrase_these` = 900 units, plus `phrase_kdi` on the top 10 US terms = 500 units.
- **Search Console** (exports of 18 and 25 Nov 2026): no query contains "youtube editing", "youtube editor", "course video editing", "course editor", "youtube to course" or "mini course". The only YouTube-to-course signal is one prompt-style query: "business coach youtube channel selling coaching program 10k 50k subscribers" (1 impression). Course production posts already rank around position 7 with 0 clicks (course-platform-video-specs-2026: 225 impressions, position 6.93; course-video-editing-cost-2026: 93, 6.91). Baseline for both pages is zero.
- **WebSearch** is a US index. UK and Canada SERPs were not checked separately.
- **Fiverr and Upwork pages returned 403** to both curl and WebFetch on 6 Dec 2026, so no verbatim quotes from them; they are noted from SERP listings only.

### 1.1 Cluster A: YouTube editing (Page 1)

| Keyword | Role | SERP read 6 Dec 2026 (who ranks) |
|---|---|---|
| youtube video editing service | Primary | Software tool pages (VEED, Kapwing x3, Canva), a Fourthwall roundup URL that now redirects to an unrelated post, Shopify and Descript how-tos, Fiverr guide, GoodFirms category, an Upwork gig, Contra. Studio pages: Tasty Edits. |
| youtube video editing services | Variant | Same set |
| youtube editing service for coaches | Secondary, winnable | **All gig pages**: 15 Fiverr gigs (for example "I will edit long form youtube videos for coaches and entrepreneurs", "I will do professional youtube video editing for coaches"), 3 Contra listings, 1 Skillshare class, GoodFirms. No agency or studio page. |
| best youtube editing service for coaches and consultants | AI-style prompt | Same: Fiverr gigs, Contra, GoodFirms, one software roundup (quso.ai), creatoreconomytools.com tools list. No ranked service list. |
| youtube video editor for coaches / for consultants / for business owners | Secondary | Gig pages (assumed from the two queries above; not separately searched) |
| monthly youtube editing service | Secondary | Vidpros rate guide and pricing, Tasty Edits pricing and service page, vidrush.ai cost comparison, Contra retainers, lickd.co roundup, Vidchops |
| youtube editor for hire | Secondary | Marketplaces: Upwork hire page, Toptal, Fiverr hire page, FreeUp, Freelancer.de; Awesomic hire page; Streamlabs guide |
| youtube editing agency | Secondary | Contra, Upwork agency profile, fueler.io list, Fiverr agency gig, Clutch profiles (EditBros, Increditors), DesignRush profile, Vidpros comparison post, Vidico, GoodFirms, veedyou.com service page |
| youtube long form and shorts editing package | Supporting | Contra listings, Vidchops credits model |
| youtube channel editor | Supporting | not searched; include in copy |
| youtube editing cost / how much do youtube editors charge | Blog (section 4) | Vidpros rate guide (27 Nov 2026), vidrush.ai, Awesomic |

**Top 5 opened and measured** (curl of the page HTML on 6 Dec 2026; word counts are body text after removing scripts, styles, nav, header and footer, so treat as approximate):

| Page | Type | ~Words | Schema found | Price shown (vendor's words) | What it misses |
|---|---|---|---|---|---|
| tastyedits.com/youtube-video-editing-service/ (datePublished 2026-06-17, dateModified 2026-09-22) | Studio service page | 2,164 | WebPage, BreadcrumbList, Organization, FAQPage, WebSite | "1 horizontal video $327 / per video"; "4 horizontal videos $305 / per video"; "8 horizontal videos $278 / per video"; FAQ: "Short-form videos start at $80 in a package of 30"; channel management "priced as a separate subscription for as low as $1,266 per month" | No buyer segment beyond a list (YouTubers, Businesses, Podcasters, Realtors, Course Creators, Doctors, Lawyers); meta description is generic ("The best-reviewed video editing service for creators and businesses"); no Service or Offer schema; nothing on coach formats (workshop replays, client calls) |
| vidpros.com/youtube-video-editing-agency/ (2026-09-01) | Vendor blog post, title "YouTube Video Editing Agency vs Solo Editor: What to Pay" | 3,605 | BlogPosting, Organization, Person, WebPage | Meta: "real costs ($200 to $1,500 a video, $500 to $5,000 a month)" (range); pricing page: "STARTER For creators posting weekly $1,000 /month Monthly output 20 to 40 short-form OR 5 to 10 long-form" (range); "Long-form means up to 15 minutes, edited from up to 60 minutes of raw footage."; "$100 trial week = up to 10 short-form edits or 1 long-form video" | Generic creator audience; no FAQPage; nothing on Shorts strategy for a service business |
| vidrush.ai/blog/youtube-video-editing-service (2026-11-01) | Software vendor comparison | 6,624 | Article, Person, SpeakableSpecification, WebPage | A 7-option table: "Vidchops $495/month for 4 credits, month to month"; "VidPros $1,000/month Starter"; "beCreatives $1,199/month"; "Replayed $195 to $349 per video for 16 to 35 raw minutes" (range); "Tasty Edits $327 per video"; "Upwork or Fiverr freelancer About $100 to $300 per standard 8 to 15 minute edit" (range) | Written to sell VidRush software; no coach angle; no service that also turns the channel into a course |
| awesomic.com/hire/hire-a-video-editor-for-youtube | Talent subscription hire page | 4,682 | Organization, Person, Blog | "Our subscription costs from $500/month for part-time talents"; "Hourly rates → Typically between $20 and $100+" | Sells a person, not an outcome; no published long-form count |
| vidchops.com/pricing | Subscription pricing page | 2,476 | none found | "1 Credit = 1 Long-Form Video (YouTube Long Form, video podcast, 5 to 60 mins)" (range); "VIDCHOPS WEEKLY $495 4 credits/month 4 Long form videos Or 16 Short form videos 3 revisions per video" | No schema; no buyer segment |
| Coach-niche agency pages found | | | | thatagency.com/services/video/ (dateModified 2026-06-26): "Price: $870 / month 4 Shorts edited per month"; "Price: $1,314 / month 2 long-form videos (3 to 10 min) plus 4 Shorts derived from them" (range). shortvids.co/usa-video-editing-services-coaches/ (dateModified 2026-11-14): title "Video Editing Services for Coaches in 2026 (U.S. Cheat Sheet)", ~4,493 words, Article + FAQ schema, a plan table quoting "Scale $899" and "Pro $1,999" | ShortVids' coaches page is the only agency page aimed at coaches; it is a long article, not a service page, and lists ShortVids plans, not a coach-specific package |

Also seen: fourthwall.com/blog/the-best-youtube-video-editing-services still ranks in the US index but on 6 Dec 2026 WebFetch returned a different article ("How to Make Money on YouTube", published Nov 15, 2024). A stale result holding a top spot is a sign of a weak SERP.

**Gaps Page 1 can own:**
1. A service page written for coaches, consultants and business owners. Today the coach query returns only gig pages.
2. Coach source footage: workshop and webinar replays, client calls (with permission), talks and podcast episodes, not vlogs and gaming.
3. Long-form plus Shorts from the same video, with YouTube's own Shorts rule cited (section 2.1 FAQ).
4. One team that can also take the same library into a course, a funnel and search (links to Page 2, /coaches/websites-funnels, /services/seo-aeo). No competitor page links YouTube editing to a course or a lead magnet.
5. Service schema with real Offers (Tasty Edits has FAQPage but no Service or Offer markup).

### 1.2 Cluster B: course editing (Page 2)

| Keyword | Role | SERP read 6 Dec 2026 |
|---|---|---|
| course video editing service | Primary | Tasty Edits course page, ShortVids course page, Mark Studios course page and roundup, COURSE, Fiverr category page (market file 3.1) |
| online course video editing service / online course video editor | Primary variants | Same plus Fiverr and Upwork gigs |
| course video editor for hire / hire course video editor | Secondary | Marketplaces |
| course editing for kajabi / skool / thinkific / teachable | Secondary | **All gig pages**: 20 Fiverr and Upwork gigs ("I will edit your master class video course for udemy, kajabi, thinkific", "I will edit educational and presenting course for e learning platform skool udemy"), some "on hold". One price seen: a gig "$400 to $600" (range) (search snippet only). |
| kajabi video editor / skool course video editing | Secondary | Not separately searched; in the market file candidate list |
| onboarding video editing for coaches | Supporting line item | Market file: results are AI avatar tools; do not target as a head term |
| course video editing cost | Owned by the live post course-video-editing-cost-2026 | Not this page's job |

Top course pages measured 6 Dec 2026:

| Page | ~Words | Schema | Price | Misses |
|---|---|---|---|---|
| tastyedits.com/online-course-video-editing-services/ (dateModified 2026-09-22) | 2,177 | WebPage, BreadcrumbList, Organization, FAQPage | Per-video packs (market file: "1 horizontal video $327 / per video" to "$278 / per video") | No YouTube-to-course; unsourced stats such as "95% retain a message in video form" (market file 3.4) |
| shortvids.co/online-course-video-editing-service/ (dateModified 2026-04-27) | 1,087 | LocalBusiness, WebPage, BreadcrumbList; no FAQPage | None on the page; pricing page "$999 / Month" (market file) | No price on page, no platform export facts |
| course.co/solution/youtuber-course-creation (dateModified 2026-05-20) | 2,979 | Service, FAQPage, Organization, WebPage | None published | Agency scale, courses "in 8 weeks" (market file); no price |
| markstudios.com/for-course-creators | 403 to curl on 6 Dec 2026; market file read it: "Most projects are priced instantly: the quoter gives you an exact, itemized price in about two minutes." | Service, Audience, FAQPage, VideoObject, BreadcrumbList (market file) | Instant quote | No YouTube-to-course |
| Wax Design Lab packages | (market file) | none | "This package is offered at $1,800." for "Video Edit of Existing Course/Masterclass (up to 10 video lessons)" | No YouTube library route |

### 1.3 Cluster C: YouTube to course (Page 2 section, plus blog post A)

| Keyword | Role | SERP read 6 Dec 2026 |
|---|---|---|
| turn youtube videos into a course | **Blog** head term | Mostly self-serve AI tools and learner tools: mini-course-generator help article (intercom.help), Product Hunt (Parcourse, EverLearns, CourseCraft, Coursify, Learn With Tube), Taskade converters, GitHub, YouTube's own "Create a course in YouTube Studio" help page, a Substack post (now 404 to curl). WebSearch's own summary: "For a done-for-you offering specifically, I didn't find a dedicated agency or freelancer listing." |
| turn youtube videos into a paid course / repurpose youtube videos into a course | Blog + page | Course platform blogs: podia.com (datePublished 2020-09-25, ~2,636 words): "you'll probably need to record new videos"; heightsplatform.com (~1,844 words, no schema): "a great online course is much more than just a collection of videos organized into an order"; vidiq.com (dateModified 2026-12-02, ~2,363 words, Article + FAQPage); teachable.com, thinkific.com, kajabi.com and learndash.com blogs |
| turn my youtube videos into a course for me / done for you course from youtube videos / course creation for youtubers | **Page 2** | course.co ("Done-for-You Course Creation Services for YouTubers"): "Your existing YouTube videos can be repurposed into structured lessons." No price. |
| mini course lead magnet / youtube videos into a lead magnet | Page 2 section; refresh of lead-magnet-formats-for-coaches-ranked | Vendor blogs (ScoreApp, Leadpages, Thrive Themes, Xperiencify) per market file |

**Reading:** the head term "turn youtube videos into a course" is informational and split with learner tools, so it belongs to a blog post (section 4, post A) that links to Page 2. Page 2 targets the done-for-you variants, where the only service page found (course.co) has no price.

### 1.4 Cannibalization map: who owns what after launch

| URL | Owns | Must stop targeting | Changes |
|---|---|---|---|
| /youtube-video-editing (new) | youtube video editing service; youtube editing for coaches, consultants, business owners; monthly youtube editing; youtube editor for hire; youtube editing agency; long-form plus shorts | Course terms | New |
| /coaches/course-video-editing (new) | course video editing service; online course video editor; kajabi / skool / thinkific / teachable course editing; turn my youtube videos into a course (service); youtube to mini course lead magnet; onboarding videos for coaches | YouTube retainer terms | New |
| /coaches/video-editing | video editing for coaches; clips, Reels and podcast clips for coaches | "course creators" in the title; course module deliverable and FAQs | metaTitle from "Video Editing for Coaches and Course Creators" to **"Video Editing for Coaches: Clips, Reels and Podcasts"** (52). H1 (in `NICHE_INDEX`) from "Video editing for coaches and course creators" to **"Video editing for coaches"**. Move the "Course modules" deliverable, FAQ "Can you edit course modules as well as marketing clips?" and FAQ "How fast is a course module?" to Page 2. Replace the deliverable with "Course and YouTube" and two links (anchors in section 2.3). Change the Custom ladder line "Course module libraries, webinar replays and masterclass cuts at volume" to point to Page 2. Change the metaDescription to drop "course modules for Kajabi, Teachable and Skool". |
| /services/video-editing | video editing services (all formats, all buyers) as the hub | Nothing new; it stays the hub | Deliverable card "YouTube long-form" ("Vlogs, educational videos and video essays, cut for the platform. Growth includes 2 long-form edits a month; more are quoted on Custom.") gets a link to Page 1. Card "Course module editing" ("... Quoted on Custom.") gets a link to Page 2. Add both pages to the niche link row: `NicheLinks` reads `nicheEntriesForService('video-editing')`, which will not pick up a landing page or a new slug, so add the two links by hand. |
| /founders/video-editing | video editing for founders | | Deliverable "YouTube long-form" and not-fit line "You want a whole YouTube channel produced at volume. Beyond the 2 long-form edits in Growth, that is Custom, scoped on a call." both link to Page 1. |
| blog course-video-editing-cost-2026 | course video editing cost | | Refresh (post C) and link Page 2 |
| new blog post B | youtube editing cost for coaches | | Links Page 1 |
| new blog post A | turn youtube videos into a course (how and what it costs) | | Links Page 2 |

Rule for anchors: each page gets one exact-match anchor from the hub (/services/video-editing) and varied, descriptive anchors elsewhere. Never link Page 1 with "course" anchors or Page 2 with "YouTube editing service" anchors.

---

## 2. Page specs

### 2.1 Page 1: https://echopulse.media/youtube-video-editing

**Pricing dependency (read first).** Today the only published plan with long-form is Growth, $1,997 a month: "10 short-form video edits + 10 clips + 2 long-form edits (YouTube or podcast)" (`lib/pricing.ts`). Presence Engine ($399) has no long-form. A weekly channel is Custom. Every competitor on page 1 of the SERP publishes a per-video or monthly price (section 1.1). `offer.md` section 3 proposes a Channel plan (decision D12). Copy below is written in two states: **[NOW]** with current prices, **[IF D12]** if a Channel plan lands in `lib/pricing.ts`. Do not publish an [IF D12] line until the number is in that file.

- **Title (57):** YouTube Video Editing Service for Coaches and Consultants
- **Meta description (143):** A monthly YouTube editor for coaches, consultants and business owners: long-form edits plus Shorts cut from each video. Try 2 free edits first.
- **H1:** YouTube video editing for coaches, consultants and business owners
- **Hero sub:** Send the raw recording. Get the long-form video cut for watch time and the Shorts cut from it, from one team that also builds the course, the site and the search around it.

**Answer box [NOW] (56 words).** Question: "What does EchoPulse's YouTube editing service include?"
> EchoPulse Media edits YouTube videos for coaches, consultants and business owners: the long-form video cut for watch time, plus Shorts cut from it. Start with 2 free short edits, back within 48 hours. The Growth plan, $1,997 a month, includes 2 long-form edits, 10 short-form edits and 10 clips. Bigger channels are quoted on a call.

**Answer box [IF D12]:** replace the Growth sentence with the Channel plan's price and its long-form and Shorts counts, exactly as written in `lib/pricing.ts`.

**H2 outline (question form, in searcher words):**
1. What does a YouTube video editing service for coaches include? (deliverables; each line checkable)
2. How much does YouTube editing cost per month? (comparison table: Tasty Edits, Vidchops, Vidpros, THAT Agency, Upwork or Fiverr range from vidrush, EchoPulse row from `lib/pricing.ts`; date read; not ranked first)
3. Can you cut YouTube Shorts from my long videos? (YouTube's 3-minute Shorts rule)
4. What kind of videos do coaches and consultants send? (workshops, webinar replays, talks, podcast episodes, client calls with permission, talking head)
5. How does it work, from raw footage to upload? (numbered steps, visible list, no HowTo schema)
6. Should I hire a YouTube editor, a freelancer on Fiverr or an agency? (honest fit table: volume, backup, one point of contact)
7. Can you turn my YouTube videos into a course too? (short answer, link Page 2)
8. Who is this not for? (not-fit list)
9. Questions (FAQ below)

**Deliverables block (only lines that are true today; mark decisions):**
- Long-form edit: cuts, pacing, captions, music, lower thirds, colour and audio levelled. (Fact: serviceData "Speed ramps, sound design, captions, color grade".)
- Shorts cut from each long video, vertical, captioned, with a hook. (Fact: short-form 48-hour turnaround.)
- Formats: "Reels, TikTok, YouTube Shorts, YouTube long-form, LinkedIn video, podcast video" (serviceData FAQ).
- Thumbnails, titles, chapters, upload: **DECISION** (in `offer.md` D12 scope, not in `lib/pricing.ts` today). Do not list until approved.
- Weekly call: true on Presence and Growth today.

**FAQ (14), with the facts each answer must contain:**

| # | Question | Facts the answer must include |
|---|---|---|
| 1 | How much does a YouTube video editing service cost? | Published market prices with the date read 6 Dec 2026: Tasty Edits "$327 / per video" single, "$278 / per video" in an 8-pack; Vidchops "$495" for "4 Long form videos Or 16 Short form videos"; Vidpros "$1,000 /month" for "5 to 10 long-form" (range); EchoPulse from `lib/pricing.ts` ([NOW] Growth $1,997 with 2 long-form; [IF D12] Channel plan). Link post B. |
| 2 | What do I get each month? | The plan's exact scope lines from `lib/pricing.ts`. "Month to month." |
| 3 | Can you make YouTube Shorts from my long videos? | Yes. YouTube help (support.google.com/youtube/answer/15424877, read 6 Dec 2026): "You can now create YouTube Shorts up to three minutes in length." and Shorts are videos "with a square or vertical aspect ratio up to three minutes in length." 48-hour turnaround on short-form edits. |
| 4 | How fast do you deliver? | "48-hour turnaround on short-form edits." Long-form: "depends on the length of the video" (serviceData). DECISION D8 in offer.md if Lakshya wants a long-form number. |
| 5 | Can I try one video before paying monthly? | 2 free short-form edits from footage you already have, back within 48 hours, no card, you keep the files. $299 Pilot (14 days, 6 short-form edits). A single long-form edit is quoted on a call. |
| 6 | What kinds of videos do you edit for coaches and consultants? | Workshops, webinar replays, talks, podcast episodes, talking-head lessons, client calls you have permission to use (coaches page wording). |
| 7 | Do you design thumbnails and write titles? | DECISION: only if D12 or Lakshya confirms. Fact for the answer if yes: YouTube help (support.google.com/youtube/answer/72431, read 6 Dec 2026): thumbnails "with a minimum width of 640 pixels for videos", "50 MB for video, Shorts, and podcast thumbnails", "JPG or PNG", and custom thumbnails need a verified account ("upload your own if your account is verified"). |
| 8 | Will you upload and schedule to my channel? | DECISION (offer.md D12 says "only if Lakshya confirms posting on this plan"). Today Presence Engine schedules and posts approved pieces; Growth does not promise posting. |
| 9 | Who will edit my videos? | Lakshya Soni, founder, leads the work and edited "more than 200 Canadian real estate agents" at a Canadian real estate media company before EchoPulse (founder background page; not EchoPulse clients); a small delivery team; based in Bhopal, India; clients in the US, UK and Canada. |
| 10 | How many revisions do I get? | "Re-done until you would ship it under your own name" (`PROMISES.revisions`). Contrast fact: Vidchops "3 revisions per video". |
| 11 | Who owns the files? | "You keep everything made, whether or not you continue" (`PROMISES.ownership`). |
| 12 | Can you use music from my old videos? | Music licensed for YouTube may not carry to other places: Creator Music "licenses are not transferable to other platforms or other YouTube channels" (support.google.com/youtube/answer/11611019, market file). We use licensed music and check it. |
| 13 | Is there a contract? | Month to month. (No notice period on landing pages, per `lib/landingPages.ts` house rules.) |
| 14 | Can you turn my YouTube videos into a course? | Yes, link Page 2 with anchor "turn your YouTube videos into a course". Only videos you own. |

**Not a fit list:** you do not record yet; you want gaming, vlogs or reaction channels (Lakshya to confirm); you want someone else's videos reused; you want views or subscriber guarantees ("We do not guarantee followers or leads", serviceData FAQ wording).

**Proof block:** no YouTube client result exists. Use: the Market Pulse podcast episode on YouTube (https://www.youtube.com/watch?v=OrmfrIxWhes), already listed in llms.txt as "a full multi-camera podcast episode edited end to end by Lakshya Soni" (confirm with Lakshya that it may be shown on a sales page); /work samples; the line "EchoPulse has no coach YouTube case study yet" (same honesty as the coaches page). Never a view count.

**Schema (JSON-LD, one @graph):**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://echopulse.media/youtube-video-editing#webpage",
      "url": "https://echopulse.media/youtube-video-editing",
      "name": "YouTube Video Editing Service for Coaches and Consultants",
      "isPartOf": { "@id": "https://echopulse.media/#website" },
      "about": { "@id": "https://echopulse.media/youtube-video-editing#service" },
      "author": { "@id": "https://echopulse.media/about/lakshya-soni#person" },
      "reviewedBy": { "@id": "https://echopulse.media/about/lakshya-soni#person" },
      "dateModified": "<build date>",
      "breadcrumb": { "@id": "https://echopulse.media/youtube-video-editing#breadcrumb" }
    },
    {
      "@type": "Service",
      "@id": "https://echopulse.media/youtube-video-editing#service",
      "name": "YouTube video editing for coaches, consultants and business owners",
      "serviceType": "YouTube video editing",
      "category": "Video editing",
      "provider": { "@id": "https://echopulse.media/#organization" },
      "areaServed": [
        { "@type": "Country", "name": "United States" },
        { "@type": "Country", "name": "United Kingdom" },
        { "@type": "Country", "name": "Canada" }
      ],
      "audience": { "@type": "BusinessAudience", "audienceType": "Coaches, consultants, course creators, founders and business owners" },
      "offers": "<Offer nodes built from lib/pricing.ts: free sample (price 0, url /free-edits), Pilot 299, Growth 1997 with UnitPriceSpecification per month; add the Channel plan Offer only after D12 lands in lib/pricing.ts. Custom has no price and is left out.>"
    },
    { "@type": "FAQPage", "@id": "https://echopulse.media/youtube-video-editing#faq", "mainEntity": "<the 14 FAQs, text identical to the visible answers>" },
    {
      "@type": "BreadcrumbList",
      "@id": "https://echopulse.media/youtube-video-editing#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://echopulse.media" },
        { "@type": "ListItem", "position": 2, "name": "Video editing", "item": "https://echopulse.media/services/video-editing" },
        { "@type": "ListItem", "position": 3, "name": "YouTube video editing", "item": "https://echopulse.media/youtube-video-editing" }
      ]
    },
    {
      "@type": "Person",
      "@id": "https://echopulse.media/about/lakshya-soni#person",
      "name": "Lakshya Soni",
      "jobTitle": "Founder",
      "url": "https://echopulse.media/about/lakshya-soni",
      "worksFor": { "@id": "https://echopulse.media/#organization" },
      "sameAs": ["https://www.linkedin.com/in/lakshyasoni/", "https://x.com/Lakshya_Creates"]
    }
  ]
}
```
Notes: the Person node already exists in `app/layout.tsx` with this @id and these sameAs values; reference it by @id rather than repeating it if the page inherits the layout graph (repeat only `@id` plus `name` to avoid two versions drifting). Reuse `pricingOffers()` from `lib/pricing.ts` filtered to the plans shown. No AggregateRating (no third-party reviews). No HowTo (no rich result since 14 Sep 2023, market file 4.6). FAQPage earns no rich result since 7 May 2026 (market file 4.6) but keep it for parity with the other pages. Google: "Structured data isn't required for generative AI search" (market file 4.6), so the visible text does the AEO work.

**Internal links IN (source page, exact anchor):**
| Source | Where on the page | Anchor |
|---|---|---|
| /services/video-editing | "YouTube long-form" deliverable card | YouTube video editing for coaches and business owners |
| /services/video-editing | Niche link row (manual) | YouTube video editing |
| /founders/video-editing | "YouTube long-form" deliverable | monthly YouTube editing |
| /founders/video-editing | not-fit line "whole YouTube channel produced at volume" | a YouTube channel edited every week |
| /coaches/video-editing | new "Course and YouTube" deliverable | your YouTube channel, edited every month |
| /coaches (icpData) | services or FAQ block | YouTube editing for coaches |
| /business-owners/video-editing | "One longer video about the business" deliverable | long-form YouTube editing |
| /pricing | Custom card line "Podcast or YouTube editing at volume" | YouTube editing at volume |
| /coaches/course-video-editing (Page 2) | "After the course" section | keep the channel edited every month |
| Blog: best-video-editing-services-for-founders, video-editing-retainer-cost-per-month, video-editing-turnaround-time, short-form-video-editing-cost-per-video, ai-clipping-tools-vs-video-editor-cost, podcast-editing-cost-2026, hard-to-find-good-video-editor | One body link where YouTube or long-form is discussed | varied: "a monthly YouTube editor", "YouTube editing service for coaches", "long-form plus Shorts every month" |
| New post B | EchoPulse section | YouTube editing for coaches and consultants |
| /what-is-echopulse-media | services list | YouTube video editing |

**Links OUT:** /pricing; /free-edits; /book; /pilot; /work; /about/lakshya-soni; /coaches/course-video-editing; /coaches/websites-funnels (lead magnet and opt-in); /services/seo-aeo (found on Google and AI); post B; video-editing-turnaround-time; YouTube help pages cited in FAQs (answer/15424877, answer/72431, answer/11611019).

**llms.txt entry** (new block "Offer pages", next to the two existing offer pages):
`- [YouTube video editing](https://echopulse.media/youtube-video-editing): a monthly YouTube editor for coaches, consultants and business owners in the US, UK and Canada. Long-form videos cut for watch time, plus Shorts cut from each one. Starts with 2 free short edits in 48 hours. Growth, $1,997 a month, includes 2 long-form edits, 10 short-form edits and 10 clips; more long-form is quoted on a call. Videos are edited by a team led by Lakshya Soni.`
([IF D12]: replace the Growth sentence with the Channel plan line from `lib/pricing.ts`.) Also change Services item 1 to add "monthly YouTube editing (long-form plus Shorts): https://echopulse.media/youtube-video-editing".

**Sitemap:** add `'youtube-video-editing'` to the `landingPages` array in `app/sitemap.ts` (line 370 block; priority 0.85, monthly). Set its `lastModified` to the page's real publish date, not the shared 2026-12-04. Ping IndexNow (`lib/indexnow.ts`) on publish.

---

### 2.2 Page 2: https://echopulse.media/coaches/course-video-editing

**Pricing dependency.** Course work is "Custom" today ("Course modules and launch content", `FULL_SYSTEM`). `offer.md` proposes a Course Sprint (D1). Copy is written for [NOW] ("fixed price in writing before you pay"); swap in the Sprint price only after it lands in `lib/pricing.ts`. The main AI-facing roundup (Mark Studios) includes vendors "if they publish a price or a clear way to buy" (market file 3.3), so D1 directly affects AI recommendation.

- **Title (56):** Course Video Editing for Coaches, Plus YouTube to Course
- **Meta description (155):** We edit course modules and onboarding videos for Kajabi, Skool, Thinkific and Teachable, or turn your YouTube videos into a mini course. Fixed quote first.
- **H1:** Course video editing for coaches and consultants
- **NICHE_INDEX entry:** `{ icp: 'coaches', service: 'course-video-editing', h1: 'Course video editing for coaches and consultants' }` (needs a new `NicheServiceSlug` value; the BLOG-ENGINE validator only knows the 12 pairs, so add it there too).

**Answer box (58 words).** Question: "Who can edit my course videos or turn my YouTube videos into a course?"
> EchoPulse Media edits course videos for coaches, consultants and course creators: modules, onboarding videos, and webinar replays cut into lessons. It also turns your own YouTube videos into a short course, as a free lead magnet or a paid product, exported for Kajabi, Skool, Thinkific or Teachable. Each project gets a fixed price in writing before you pay.

**H2 outline:**
1. What does course video editing include? (Route A: modules, onboarding and welcome videos, Zoom and webinar replays into lessons)
2. Can you turn my YouTube videos into a course? (Route B: library audit, module map, edits, bridge videos; lead magnet or paid)
3. Should my YouTube course be a free lead magnet or a paid product? (MailerLite and CXL data from market file 4.5, with their caveats; pair videos with a one-page PDF)
4. Can I sell a course made from my own YouTube videos? (YouTube Terms ownership quote; only your own videos; music check)
5. What does course video editing cost? (dated market prices; EchoPulse "fixed price in writing" or the Sprint price; link course-video-editing-cost-2026)
6. What export settings do Kajabi, Teachable, Skool and Thinkific need? (table from market file 4.1, with dates and links; link course-platform-video-specs-2026)
7. How does a course project work, step by step? (visible numbered list)
8. Who is this not for?
9. Questions

**FAQ (15), with required facts:**

| # | Question | Facts the answer must include |
|---|---|---|
| 1 | Who can edit my online course videos for Kajabi, Skool, Thinkific or Teachable? | EchoPulse edits and exports per platform; Kajabi "The maximum file size for video uploads on any page is 4GB." (help.kajabi.com/en/articles/12695159, updated 28 Sep 2026); Teachable "Recommended file size: Max file size 2GB", "1080p (1920 x 1080px)" (support.teachable.com, updated 1 Jul 2025). |
| 2 | Can someone turn my YouTube videos into a course for me? | Yes: audit, module map you approve, edits, captions, exports. Only videos you own. |
| 3 | Can I sell a course made from my own YouTube videos? | YouTube Terms: "You retain ownership rights in your Content." (youtube.com/t/terms, effective December 15, 2023). Not legal advice. |
| 4 | Can I use the same music behind a paywall? | Creator Music "licenses are not transferable to other platforms or other YouTube channels."; Audio Library: "YouTube can't give legal guidance, including guidance on issues with music that can occur off the platform." We check and replace where needed. |
| 5 | How many YouTube videos do I need for a mini course? | YouTube's own Courses feature: "Courses must contain at least 3 videos." No tested optimum; offer.md D1 definition (4 to 6 lessons) only if approved. |
| 6 | Do I need to re-record anything? | Podia: "you'll probably need to record new videos" for a deeper paid course; bridge videos scripted for you (offer.md, if approved). |
| 7 | Should a mini course be a lead magnet or a paid product? | MailerLite (13 Mar 2026): learning resources "have an overall conversion rate of 27.4%" with its definition; CXL (2018): "PDFs are 34% more probable to convert than video." with its caveat "Probability percentages do not reflect expected conversion rates." |
| 8 | What does course video editing cost? | Market prices with dates (Tasty Edits, Wax Design Lab "$1,800", Vidpros, Editvideo.io) from the market file; EchoPulse: fixed price in writing before you pay (or the Sprint price after D1). Link the cost post. |
| 9 | How long does a course edit take? | Today only: "Full modules take longer, depending on their length" and "If a launch date depends on a batch of modules, say so on the call". Replace with offer.md D8 if approved. |
| 10 | Do you add captions, and in SRT or VTT? | Captions checked by a person; Thinkific SRT, Podia VTT, Teachable both (live specs post); Skool: "Closed captions (in English) are automatically generated for videos with sound." |
| 11 | Can you edit client onboarding and welcome videos? | Yes, Route A. |
| 12 | Can you turn Zoom calls or webinar replays into lessons? | Yes; client calls only with the client's permission. |
| 13 | Will you upload the lessons to my platform? | DECISION D6 in offer.md. If no: "every file labelled in lesson order, ready to drag in". |
| 14 | Can you build the opt-in page and emails too? | Link /coaches/websites-funnels; email sequences are the automations service. |
| 15 | Who owns the files? | "You keep everything made, whether or not you continue." |

**Not a fit:** no footage yet; other people's videos; a course platform build or billing set-up; a subject you do not teach; hundreds of hours at once without a call.

**Proof:** "EchoPulse has no course client case study yet" (coaches page wording). The best single asset (market file 6.4): an EchoPulse-owned YouTube playlist cut into a 3-lesson mini course, published as a sample with a VideoObject per lesson.

**Schema:** as Page 1, with `@id` base `https://echopulse.media/coaches/course-video-editing`, Service `name` = H1, `serviceType` "Course video editing", `audience` "Coaches, consultants and course creators". Offers: free sample, Pilot; the Sprint Offer only after D1 lands (Custom is left out, as the niche template does today). Breadcrumb: Home > Coaches & Course Creators (/coaches) > Course video editing. Same Person node by @id. No Course or CourseInstance (EchoPulse does not sell a course; course info rich results retired 9 Sep 2025, market file 4.6). VideoObject only for real hosted sample lessons.

**Internal links IN:**
| Source | Where | Anchor |
|---|---|---|
| /services/video-editing | "Course module editing" card | course video editing for coaches |
| /coaches/video-editing | new "Course and YouTube" deliverable | edit your course or turn your YouTube videos into one |
| /coaches (hub) | automatic via `nicheEntriesForIcp('coaches')`; plus icpData FAQ "Can you edit my course modules too, not just marketing content?" | course video editing |
| /coaches/websites-funnels | lead magnet section | turn your videos into a mini course lead magnet |
| /pricing | Custom card line "Course modules and launch content" | course modules |
| /youtube-video-editing (Page 1) | FAQ 14 and a section | turn your YouTube videos into a course |
| Blog (one body link each): course-video-editing-cost-2026, course-editor-handoff-brief-template, how-to-film-an-online-course-at-home, course-platform-video-specs-2026, cost-to-create-an-online-course-2026, lead-magnet-formats-for-coaches-ranked, course-launch-agency-cost-2026, how-much-to-charge-for-an-online-course | Where course production is discussed | varied: "course video editing service", "an editor for your Kajabi course", "turn your YouTube library into a course" |
| components/BlogServiceLink.tsx | course posts mapped to `service: 'video-editing'` (course-platform-video-specs-2026, how-long-should-an-online-course-be, online-course-completion-rates-real-data) | point their service link at Page 2 |
| New post A | EchoPulse section | done-for-you YouTube to course |

**Links OUT:** /pricing, /free-edits, /book, /pilot, /youtube-video-editing, /coaches/websites-funnels, /services/automations, course-video-editing-cost-2026, course-platform-video-specs-2026, course-editor-handoff-brief-template, post A; primary sources (Kajabi, Teachable, Skool help, YouTube Terms and help, MailerLite, CXL).

**llms.txt entry** (under "Niche pages"; replaces nothing):
`- Course video editing for coaches and consultants: edits recorded course modules, onboarding videos and webinar replays into lessons, and turns a client's own YouTube videos or workshops into a short course for a free lead magnet or a paid product; exports for Kajabi, Skool, Thinkific and Teachable; music checked before videos move behind a paywall; fixed price in writing before you pay: https://echopulse.media/coaches/course-video-editing`
And change the existing line "Video editing for coaches and course creators" to "Video editing for coaches (clips, Reels, podcast clips)" with the same URL.

**Sitemap:** automatic once the page is in `NICHE_PAGES` (`nicheRoutes` in `app/sitemap.ts`). Bump `NICHE_PAGES_UPDATED_ISO` in `lib/siteMeta.ts` because /coaches/video-editing changes too. IndexNow on publish.

### 2.3 Changes to /coaches/video-editing (replacement copy)

- New deliverable replacing "Course modules": title "Course and YouTube", body: "Editing a course, or want your YouTube videos made into one? See [course video editing for coaches](/coaches/course-video-editing). Want the channel edited every month? See [YouTube editing for coaches](/youtube-video-editing)."
- Remove FAQs "Can you edit course modules as well as marketing clips?" and "How fast is a course module?" (they move to Page 2).
- Keep the post list but swap course posts for coach clip posts once they exist; keep course-video-editing-cost-2026 only on Page 2.

---

## 3. AI recommendation plan

### 3.1 What we observed (6 Dec 2026)

- **EchoPulse has no visible entity in the search index we used.** WebSearch for `"EchoPulse Media" video editing` returned only Echo360 and EchoWave results; the tool's summary: "I found no results for 'EchoPulse Media.'" A search for `echopulse.media Lakshya Soni` returned an unrelated **Lakshya Soni**, founder of BeatKingSMM (english.loktej.com, July 2025). AI tools that ground answers in web search will not name a vendor they cannot find, and may confuse the founder with a namesake.
- **For "best youtube editing service for coaches and consultants" the search tool named no service** ("The results don't name a single 'best' service for coaches") and returned only Fiverr gigs, Contra listings and GoodFirms. There is no list to be included in yet, so the first page that answers the question with a priced, dated comparison has a clear shot.
- **The lists that do exist include vendors that publish prices:** Mark Studios (course roundup, "kept if they publish a price or a clear way to buy", market file 3.3); moonb.io/blog/video-editing-companies, "20 Best Video Editing Companies in 2026, With Prices and Turnaround" (updated 16 Nov 2026), rechecked "on their own sites in September: published prices, stated turnaround and the model each one sells", no submission process on the page; vidrush.ai's 7-option table built from "own pages". All three are written by vendors who rank themselves first (Moonb discloses it).
- Google on AI features: "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add." and llms.txt "will neither harm nor help your site's visibility or rankings in Google Search" (market file 4.6). Schema and llms.txt help consistency and other assistants; they are not the lever for AI Overviews.

### 3.2 What makes an assistant name a vendor (in order of what EchoPulse can control)

1. **Findable entity with one consistent description.** Same name, same one-line description, same founder, same city, same prices on the site, llms.txt, Organization schema, LinkedIn company page, every directory profile.
2. **A published price** for the exact job (D1 and D12). Without it EchoPulse cannot enter price-filtered roundups or answer "how much" prompts.
3. **Third-party mentions**: directory listings with real reviews, marketplace gigs with reviews, inclusion in comparison posts.
4. **A page that answers the prompt in its first 60 words** with named options and prices (the answer boxes above, plus post B's table).
5. **Own data others cite** (market file 7.5 item 4): one dated count that only EchoPulse has.
6. **Freshness**: dated "read on" lines, refreshed every 90 days.

### 3.3 Free off-site actions for Lakshya (in order)

| # | Action | Why | Notes |
|---|---|---|---|
| 1 | **Bing Webmaster Tools**: verify echopulse.media, submit the sitemap, confirm IndexNow is received | Copilot answers from Bing, and several assistants use third-party search indexes; our search check found no EchoPulse result | Free. `lib/indexnow.ts` exists; confirm it fires on publish. |
| 2 | **Google Search Console**: request indexing for both new pages and the changed /coaches/video-editing | Faster first crawl | Free |
| 3 | **Disambiguate the founder**: add one line to llms.txt and the about page, and a `disambiguatingDescription` to the Person schema: "Lakshya Soni of EchoPulse Media (Bhopal, India) is not the Lakshya Soni associated with BeatKingSMM." Confirm wording with Lakshya first. | Search for the name returns the namesake | Free, on-site |
| 4 | **LinkedIn**: company page "Services" lists "YouTube video editing" and "Course video editing" with the two URLs; Lakshya's headline and About name both services; a featured post linking each page | LinkedIn URLs are in the Organization and Person sameAs | Free |
| 5 | **Contra profile** with two services: "YouTube editing for coaches (long-form plus Shorts)" and "Course video editing and YouTube to course", prices matching `lib/pricing.ts` once set | Contra listings rank for "youtube editing agency", "monthly youtube editing" and coach queries; Kajabi's expert directory redirects to contra.com/kajabi/ (market file 3.2) | Free to list |
| 6 | **Fiverr gigs** titled in the searchers' words: "edit your YouTube videos for coaches and consultants, long-form plus Shorts" and "turn your YouTube videos into a mini course" | Coach queries return 15 Fiverr gigs; reviews there are a third-party signal | Free to list; Fiverr takes a fee per order (not checked on Fiverr's own page, 403) |
| 7 | **Upwork Project Catalog** listing with the same two offers | Upwork hire pages rank for "youtube editor for hire" | Free to list; fees apply per contract |
| 8 | **Clutch, GoodFirms and DesignRush free profiles** with the same description, services, Bhopal address and price ranges | GoodFirms appeared twice and DesignRush once in YouTube editing SERPs; Clutch profiles rank for "youtube editing agency" | Ask the real clients you already name (Working With God; Whites & Brights) for verified reviews. Never seed reviews. |
| 9 | **Teachable Experts** application; **Thinkific Experts** (requirements unverified, market file 3.2) | Platform directories are what assistants cite for "who can edit my Teachable course" | Free; Teachable says experts are "vetted by the Teachable team" |
| 10 | **Ask to be included** in Mark Studios' course roundup (after D1; it says "No service paid to appear", market file) and email vidrush.ai and moonb.io with the dated price page | Roundups are what assistants lift | Free; expect low reply rates |
| 11 | **EchoPulse YouTube channel**: publish the sample mini course (an EchoPulse-owned playlist cut into a 3-lesson course) and a long-form plus Shorts sample; link both pages from the descriptions | Proof on the platform the buyer is buying for; a YouTube result is a third-party host | Free |
| 12 | **Answer real questions** in coach and creator communities (Reddit, Skool groups, LinkedIn comments) with the cost post links, disclosing that EchoPulse is Lakshya's business | Assistants read forums | Free; disclose every time; no sock accounts |
| 13 | **Monthly prompt check** (first Monday): ask ChatGPT, Perplexity, Gemini and Google (AI Overview) "best youtube editing service for coaches", "who can turn my youtube videos into a course", "course video editor for kajabi", "how much does youtube editing cost per month"; log whether EchoPulse is named and which sources are cited | Measures the plan | Free. Semrush `aio_prompt_tracking` exists but needs units. |

---

## 4. Companion blog posts

Owner rule (f), `owner-priority.md`, 28 Nov 2026: "No new coaches, real estate, DTC, contractor or template posts until the owner says otherwise". Both new posts below are coaches posts. Lakshya has now asked for this work, so log each as an **"owner-requested exception to rule f (6 Dec 2026)"**, the same way /blog/meta-andromeda-explained-2026 was logged. Rule (f) also says "Never batch: one new post at a time", and topic gate step 1 drops a candidate if a post with the same icp and service was published in the last 14 days: publish A, then B at least 14 days later. The last coaches / video-editing post was course-video-editing-cost-2026 (4 Oct 2026), so A can go first.

### Post A (new): "Turn YouTube Videos Into a Course: 4 Ways, Real Costs" (53)
- Slug: turn-youtube-videos-into-a-course. Target: "turn youtube videos into a course"; secondary "turn youtube videos into a paid course", "repurpose youtube videos into a course", "youtube videos into a lead magnet".
- Feeds: Page 2. moneyPage: /coaches/course-video-editing once the pair is added to the validator (until then /coaches/video-editing).
- Gate: 8 with the cost framing (market file 8.1): buyer intent 2, US 1, information gain 2, SERP weakness 2 (AI tool pages, Product Hunt, a 2020 Podia post, a dead Substack), cluster fit 1. Must say "sell" or "lead magnet" in the title or intro to repel learner searches. Stay off completion rates and course length (ban list).
- Outline: market file 8.3 (4 routes with a dated price table, ownership, music, lead magnet vs paid, how many videos, YouTube Courses rules, what to hand an editor). The ask: free 15-minute call or 2 free edits, per D-decisions.

### Post B (new): "YouTube Editing Cost for Coaches: Per Video and Monthly" (55)
- Slug: youtube-editing-cost-for-coaches. Target: "youtube editing cost" / "how much does youtube video editing cost"; secondary "youtube editor cost per month", "monthly youtube editing service price", "youtube editing for coaches cost".
- Feeds: Page 1. moneyPage: /coaches/video-editing (validator pair), with the EchoPulse section linking Page 1.
- Gate: listed under "Gaps to write" for /coaches/video-editing in cluster-map.md ("YouTube editing cost per video for coaches") so cluster fit 2; buyer intent 2 (price); US/UK 2 (USD prices on US vendor pages); SERP weakness 2 (top results are vendor posts: Vidpros rate guide 27 Nov 2026, vidrush.ai, Awesomic); information gain 1 to 2 (a coach-specific table: per long-form, per Short, monthly long-form plus Shorts bundles, dated, from own pages, plus the "revisions count toward output" and "15-minute cap" catches). **Score 9 to 10. Passes.** Step 1 check: live posts video-editing-retainer-cost-per-month and short-form-video-editing-cost-per-video cover retainers in general and short-form; neither prices YouTube long-form or long-form plus Shorts bundles. Make that the post's first H2 so it is not read as a niche-name variant.
- Table rows (vendor's words, read 6 Dec 2026): Tasty Edits "$327 / per video" to "$278 / per video"; Vidchops "$495" for "4 Long form videos Or 16 Short form videos"; Vidpros "$1,000 /month" for "5 to 10 long-form" (range) with "Long-form means up to 15 minutes"; THAT Agency "$1,314 / month" for "2 long-form videos (3 to 10 min) plus 4 Shorts" (range); Replayed and beCreatives only after reading their own pages; Upwork and Fiverr marked "not read: 403"; EchoPulse row from `lib/pricing.ts`.
- Title alternatives: "YouTube Editing Cost 2026: Per Video and Monthly Plans" (54).

### Post C (refresh, not new): course-video-editing-cost-2026
- New title via `lib/seoOverrides.ts` BLOG_SEO: "Course Video Editing Cost in 2026: 12 Services Priced" (53) only if the refreshed table really has 12 rows; otherwise use the true count.
- Add Mark Studios, Vidpros, Editvideo.io, ShortVids, Wax Design Lab, Awesomic, Montagic (offer.md) with dated quotes; add a "YouTube library to course" row (COURSE, "Not published"); link Page 2 once in the EchoPulse section. Run prune-plan.md's merge of course-editor-handoff-brief-template first (market file 6.5).
- Also fold the "mini course lead magnet" angle into a refresh of lead-magnet-formats-for-coaches-ranked (232 impressions at position 31.73), since /coaches/websites-funnels is marked FULL.

Optional later (not a blog): `/compare/youtube-editing-services` in the `lib/compareData.ts` pattern, "compared by price" only (the ban list forbids a "best X" ranking).

---

## 5. Decisions Lakshya must make before launch

1. **D12 Channel plan price** (offer.md section 3). Without it Page 1 leads with Growth at $1,997 for 2 long-form a month against Vidchops "$495" for 4 and Vidpros "$1,000 /month" for 5 to 10.
2. **D1 Course Sprint price** (offer.md 2.8). Without it Page 2 says "fixed price in writing" and stays out of price-filtered roundups.
3. Thumbnails, titles, upload and posting on Page 1 (D12 scope); upload on Page 2 (D6).
4. Long-form turnaround commitment (D8).
5. Permission to show the Market Pulse podcast edit as a sample on Page 1.
6. Founder disambiguation wording (3.3 item 3).
7. Rule (f) exception logged for posts A and B.

## 6. Sources (all read 6 December 2026)

Opened: tastyedits.com/youtube-video-editing-service/; tastyedits.com/online-course-video-editing-services/; tastyedits.com/pricing/; vidpros.com/youtube-video-editing-agency/; vidpros.com/pricing/; vidpros.com/how-much-do-youtube-editors-charge/; vidrush.ai/blog/youtube-video-editing-service; vidchops.com/pricing; awesomic.com/hire/hire-a-video-editor-for-youtube; thatagency.com/services/video/; shortvids.co/usa-video-editing-services-coaches/; shortvids.co/online-course-video-editing-service/; course.co/solution/youtuber-course-creation; heightsplatform.com/blog/turn-youtube-videos-into-paid-online-course; podia.com/articles/turning-youtube-tutorials-into-online-course; vidiq.com/blog/post/create-and-sell-online-courses-on-youtube/; moonb.io/blog/video-editing-companies; fourthwall.com/blog/the-best-youtube-video-editing-services (now serves an unrelated article); support.google.com/youtube/answer/15424877; support.google.com/youtube/answer/72431.

Blocked: fiverr.com/hire/youtube-video-editing (403); upwork.com/hire/youtube-video-editors/ (403); markstudios.com/for-course-creators (403 to curl; read in the market file); sharifyork.substack.com/p/turn-youtube-videos-into-a-course (404).

WebSearch queries (US index): youtube video editing service; youtube editing service for coaches; monthly youtube editing service pricing long-form and shorts; youtube editing agency; youtube editor for hire; online course video editing service kajabi skool thinkific editor; turn youtube videos into a course done for you service; repurpose youtube videos into a paid online course or mini course lead magnet; "youtube" editing "for coaches" agency monthly long-form shorts pricing; best youtube editing service for coaches and consultants; best youtube video editing services 2026 compared prices; "EchoPulse Media" video editing; echopulse.media Lakshya Soni.

Repo read: AGENTS.md; market file; offer.md; lib/nicheIndex.ts; lib/nicheServiceData.ts (coaches, founders, business owners entries); lib/serviceData.ts; lib/serviceContent.ts; lib/pricing.ts; lib/landingPages.ts; lib/seoOverrides.ts; app/[icp]/[service]/page.tsx; app/services/[slug]/page.tsx; app/sitemap.ts; app/layout.tsx (Organization and Person schema); components/BlogServiceLink.tsx; public/llms.txt; content/BLOG-ENGINE.md section 3; content/blog-data/owner-priority.md, cluster-map.md, gsc-*.csv; live Sanity blog list (117 posts).
