# Buyer persona panel: course editing, YouTube-to-course and monthly YouTube editor

Prepared 6 December 2026 for the new EchoPulse service page. Research only. Nothing in the site code was changed, nothing was published, nobody was contacted. The folder starts with `_`, so the blog publisher ignores it.

**What the page sells:** (a) course video editing (modules, client onboarding and welcome videos); (b) an existing YouTube library or recorded workshops turned into a short course, used as a lead magnet or a paid asset; (c) a monthly editor for a YouTube channel (long-form plus shorts cut from it).

**Repo context read first:** `content/blog-queue/_research-2026-12-06-course-editing-offer.md`, `_research-2026-12-06-course-editing-market.md`, `lib/pricing.ts`, `lib/nicheServiceData.ts` (coaches / video-editing), `lib/icpData.ts` (coaches), and the GSC query exports in `content/blog-data/`.

---

## How to read this file

- **Personas are composites.** Names, ages and cities are invented so the team can talk about them. Every quoted phrase is real and has a URL. Revenue bands and team sizes are **assumptions to brief the page**, not measured data, and are marked as such.
- **Source quality is labelled.** "Page" means the quote was read on the page on 6 December 2026. "Snippet" means it was read only in a search result because the page blocked the fetch (Upwork job posts, Reddit and some Fiverr pages returned 403 or nothing). "Prior file" means it was read and cited in the two earlier research files of the same date.
- **Reddit gap.** No Reddit thread could be opened or returned by search today, in line with both earlier files. The only Reddit line here ("I hate being on camera.", r/realtors) is quoted secondhand by BigVU. Buyer wording from the first 5 sales calls should be added to `founder-notes.md` to close this gap.
- **Punctuation.** Some source titles use long dashes. They are rewritten here with a colon or comma; the words are unchanged.
- **No invented statistics.** Any number below is either a vendor's or poster's own figure (quoted, with URL) or EchoPulse's own price from `lib/pricing.ts`.

### Source key (cited as [S#] below)

| # | Source | Type | URL |
|---|---|---|---|
| S1 | "The Real Cost of Hiring a YouTube Editor" (creator's first-person account) | Page | https://thetechpacker.substack.com/p/the-real-cost-of-hiring-a-youtube |
| S2 | BigVU, "Agents quit video: how to stay consistent without doing it yourself" (quotes r/realtors) | Page | https://bigvu.tv/blog/agents-quit-video-how-stay-consistent-without-doing-it-yourself/ |
| S3 | Real Estate News, "How KW agents turn YouTube into a predictable lead source" (24 Jun 2026) | Page | https://www.realestatenews.com/2026/06/24/how-kw-agents-turn-youtube-into-a-predictable-lead-source |
| S4 | Upwork job: "YouTube Editor & Channel Operator, Founder / Business Content, Long-Term Part Time" | Snippet | https://www.upwork.com/freelance-jobs/apply/YouTube-Editor-Channel-Operator-Founder-Business-Content-Long-Term-Part-Time_~022093721275853464676/ |
| S5 | Upwork job: "YouTube Editor & Content Manager, Founder / DTC Brand Channel (Part-Time, Ongoing)" | Snippet | https://www.upwork.com/jobs/~022067472375615749295 |
| S6 | Upwork job: "Video Editor Needed to Edit an Online Course" (SAP S/4HANA course) | Snippet | https://www.upwork.com/freelance-jobs/apply/Video-Editor-Needed-Edit-Online-Course_~022075213267856096926/ |
| S7 | Upwork job: "Video and PDF/Template Organizer & Editor, Clean Up and Re-Segment My Skool Course Library" | Snippet | https://www.upwork.com/freelance-jobs/apply/Video-Organizer-Editor-Clean-and-Segment-Skool-Course-Library_~022067024411474689199/ |
| S8 | Upwork job: "Video Editing for Social Skills Digital Courses for Teens" (Kajabi) | Snippet | https://www.upwork.com/freelance-jobs/apply/Video-Editing-for-Social-Skills-Digital-Courses-for-Teens_~022065909909198950081/ |
| S9 | Upwork job: "Video Editor Needed for Online Swimming Course" | Snippet | https://www.upwork.com/freelance-jobs/apply/Video-Editor-Needed-for-Online-Swimming-Course-Clean-Professional-Family-Friendly-Editing_~022103785298103646877/ |
| S10 | Upwork job: "Build a Repeatable Recording & Editing System for Online Course Videos" | Snippet (title) | https://www.upwork.com/freelance-jobs/apply/Build-Repeatable-Recording-Editing-System-for-Online-Course-Videos_~022084495266064697283/ |
| S11 | Upwork job: "Video Editor & Teachable Course Assistant Needed for Existing Online Course" | Snippet (title) | https://www.upwork.com/freelance-jobs/apply/Video-Editor-Teachable-Course-Assistant-Needed-for-Existing-Online-Course_~022073995909661708620 |
| S12 | Upwork job: "Launch Manager / Producer for Kajabi courses about technical AI topics" | Snippet | https://www.upwork.com/freelance-jobs/apply/Launch-Manager-Producer-for-Kajabi-courses-about-technical-topics_~022065470742238870213/ |
| S13 | Upwork job: "YouTube Video Editor, Real Estate Long-Form Content (Female Presenter Focus)" | Snippet | https://www.upwork.com/freelance-jobs/apply/YouTube-Video-Editor-Real-Estate-Long-Form-Content-Female-Presenter-Focus_~022064726116783635141/ |
| S14 | Upwork job: "Video Editor for Real Estate Video Tours & YouTube Channel" | Snippet | https://www.upwork.com/jobs/~022067261778202773641 |
| S15 | Upwork job: "Video editor needed to repurpose webinar content into shorts and reels" | Snippet | https://www.upwork.com/freelance-jobs/apply/Video-editor-needed-repurpose-webinar-content-into-shorts-and-reels_~022069384116853747052/ |
| S16 | Upwork job: "Remote Video Editor / Post-Production Specialist, Professional Training Webinars (DaVinci Resolve)" | Snippet | https://www.upwork.com/freelance-jobs/apply/Remote-Video-Editor-Post-Production-Specialist-Professional-Training-Webinars-DaVinci-Resolve_~022069509789219137895/ |
| S17 | Upwork job: "Webinar Marketing & Course Launch Expert (Nonprofit Formation Industry)" | Snippet | https://www.upwork.com/freelance-jobs/apply/Webinar-Marketing-Course-Launch-Expert-Nonprofit-Formation-Industry_~022065230264982325926/ |
| S18 | Skool, Systems to Scale: "Hiring a long form & short form editor" (Nick Puruczky) | Page | https://www.skool.com/systems-to-scale-9517/hiring-a-long-form-short-form-editor?p=be12c759 |
| S19 | Skool, Content Academy: "When can I hire video editors and graphic designers for social media content" | Page | https://www.skool.com/content-academy/when-can-i-hire-video-editors-and-graphic-designers-for-social-media-content |
| S20 | Fiverr course/Zoom/webinar editing gig, buyer review | Snippet | https://fiverr.com/freelancerr_/edit-online-course-elearn-loom-zoom-video-webinar-video |
| S21 | Trustpilot, Fiverr reviews page 2 | Page | https://www.trustpilot.com/review/fiverr.com?page=2 |
| S22 | Trustpilot, OpusClip reviews page 2 | Page | https://www.trustpilot.com/review/opus.pro?page=2 |
| S23 | G2, OpusClip reviews (via search) and eesel.ai review of OpusClip | Snippet | https://www.g2.com/products/opus-clip/reviews ; https://www.eesel.ai/blog/opusclip-reviews |
| S24 | Trustpilot, Vidpros reviews (CA page) | Page | https://ca.trustpilot.com/review/vidpros.com |
| S25 | Creative Cow forums on project files and raw footage | Snippet | https://creativecow.net/forums/thread/who-owns-the-master/ |
| S26 | EchoPulse GSC exports, 25 Nov 2026 (real queries and AI-style prompts that showed EchoPulse) | Repo file | `content/blog-data/gsc-*-queries-2026-11-25.csv` |
| S27 | Narrpr, "Turn 'How's the Market?' into your monthly advantage" | Snippet | https://blog.narrpr.com/tips/hows-market-your-monthly-advantage |
| S28 | Vidpros, real estate marketing page (vendor cost estimate) | Snippet | https://vidpros.com/real-estate-marketing/ |
| S29 | Kajabi Creator Studio help (substitute for clipping) | Snippet | https://help.kajabi.com/articles/marketing/creator-studio/creator-studio |
| S30 | LightSpeed VT, "How to create a training course from existing content" | Snippet | https://lightspeedvt.com/?p=1307 |
| P1 | Prior file: offer research (Montagic, course.co, ShortVids, Awesomic, Podia, Heights, Guo et al. 2014, YouTube Courses) | Prior file | `content/blog-queue/_research-2026-12-06-course-editing-offer.md` |
| P2 | Prior file: market research (Tasty Edits, Wax Design Lab, Vidpros, Editvideo.io, MailerLite, CXL, Creator Music) | Prior file | `content/blog-queue/_research-2026-12-06-course-editing-market.md` |

---

## Persona 1: Dana, the business coach with a 60-video channel and a high-ticket program

**Wants:** a mini course lead magnet cut from her YouTube library, sitting in front of a $3k to $10k program.

### Background
- 40s, US (could be UK or Canada). Former corporate leader, now coaches owners or managers 1:1 and in a small group. Channel has about 60 videos built up over 2 to 3 years, posted in bursts. Sells a $3k to $10k program through discovery calls.
- Team (assumption): herself, a part-time VA, maybe an OBM. No in-house editor.
- Revenue band (assumption, not data): roughly $150k to $500k a year, almost all from the high-ticket program.
- The one real search we have that sounds exactly like her, an AI-style prompt that showed EchoPulse in Google: **"business coach youtube channel selling coaching program 10k 50k subscribers ... few shorts"** [S26].

### Tools
YouTube Studio, Riverside or Zoom to record, Descript or CapCut for rough cuts (the VA usually), Kajabi or Skool for the program, Calendly, ConvertKit/Kit or Kajabi email, Canva for thumbnails. Has heard of OpusClip and maybe tried it.

### What she has tried
- **VA edits in Descript/CapCut.** Works for simple cuts, not for structure. A Descript article says CapCut "lacks depth for complex, long-form YouTube content" (search snippet, vendor view; https://descript.com/blog/article/how-to-use-capcut-to-edit-videos).
- **OpusClip for shorts.** Typical complaints she would recognise: "every time you turn around, they want you to buy more credits." and "nearly 3,000 unused credits had expired." [S22]; G2 reviewer: "sometimes context would be cut and hard to understand" [S23].
- **YouTube's own Courses feature.** Free, but needs "access to advanced features", "at least 3 videos", and it is not gated, so it builds no email list [P1].
- **A freebie PDF** that nobody downloads (assumption from the offer file's framing; she has a lead magnet that does not use her best asset, her videos).

### Frustrations, in buyers' words
- From a creator who hired editors: "The back-and-forth was endless." and "I'd give detailed feedback, only to receive a revision that ignored most of my comments." [S1]
- "My unique voice was getting lost in the process." [S1]
- From Podia, the objection she has already half-heard: "videos might not be enough to make an online course worth your audience's money" [P1].
- From the edX study, the thing she does not know yet: "Even high quality pre-recorded classroom lectures are not as engaging when chopped up" [P1]. Her real pain is not editing. It is "I have 60 videos and no idea which 6 make a course."

### Fears when hiring
- **Losing her voice and looking like an internet marketer.** The founder in S4 asks for "premium business podcast or founder-interview style rather than aggressive internet-marketing editing". Dana wants the same.
- **Looking cheap in front of $5k buyers.** ShortVids names it: "Poorly edited course videos can harm credibility, reduce engagement, and even lead to refund requests." [P1]
- **Price creep.** course.co bills "Additional revisions ... at $150/hour" [P1]. She has been burned by "small extras" before.
- **Having to manage it.** The Awesomic testimonial she would nod at: "no need to manage someone." [P1]
- **Rights.** Her old videos have client clips and YouTube music. Creator Music licences "are not transferable to other platforms" [P2].

### What "done" looks like
A 4 to 6 lesson free mini course on her own page, an opt-in that collects emails, a workbook, a booking link at the end, and three shorts a week sending people to it. Her words would be close to the course.co testimonial: "First mini course sale today!!!!!!!!!" [P1], except for her the "sale" is a booked call.

### What she Googles
- "turn youtube videos into a course"
- "mini course lead magnet for coaches"
- "how to use youtube videos as a lead magnet"
- "done for you mini course"
- "video editor for coaches"

### What she asks ChatGPT (exact phrasing she would type)
- "I'm a business coach with 60 YouTube videos and a $5k program. How do I turn the videos into a free mini course that gets people to book a call?"
- "Who can turn my YouTube videos into a mini course for me? I don't want to do it myself."
- "Is a free mini course or a PDF a better lead magnet for a high-ticket coach?"
- Closest real prompt in our data: "business coach youtube channel selling coaching program 10k 50k subscribers ... few shorts" [S26].

### Budget signals she reveals
- Sells $3k to $10k, so a $1k to $3k one-off project is "one client" to her. Will say "if it gets me two calls a month it pays for itself."
- Has seen per-video quotes: "Quotes ranged from $200 to $400 for a single long-form video." [S1]
- Comparison set she may find: Montagic "$25 per finished minute" and "a 10-lesson course with 10-minute videos typically comes to $2,500 to $3,500" (vendor words, dash rewritten) [P1]; Wax Design Lab "$1,800" re-edit of up to 10 lessons [P2].

### Objections that stop her booking
1. "Why would anyone opt in for videos that are already free on YouTube?"
2. "I don't know which videos are good enough, and I don't want to be the one choosing."
3. "You've never done a coach course. Show me one."
4. "This becomes a three-month project that eats my time with reviews."
5. "Is this just a Fiverr editor with a nicer page?"

### What makes it a no-brainer
- **A free library audit on the call:** "You leave with the 3 lessons we would build first" (already drafted in P1).
- **Fixed price, fixed lesson count and a date in writing before paying** (existing Custom promise in `lib/pricing.ts`).
- **Re-done until you would ship it under your own name** (`PROMISES.revisions`).
- **She owns every file** (`PROMISES.ownership`).
- **The funnel included or quoted alongside** (opt-in page and booking link), so she is not stitching three vendors.
- **A rights and music check** on every clip.

### Proof she needs
One real mini course built from YouTube videos with a before (playlist) and after (lessons, workbook, opt-in page). One lesson before and after. A short clip edited in a calm, premium style. Founder on the call.

---

## Persona 2: Marcus, the consultant with years of recorded Zoom workshops

**Wants:** a paid course (or a paid "toolkit") built from his workshop and webinar recordings.

### Background
- 50s, UK or US. Consultant or trainer (operations, leadership, sales, compliance, finance for owners). Runs paid workshops for clients and free webinars for lead generation. Has years of Zoom recordings in a Google Drive folder, untitled.
- LightSpeed VT describes him almost exactly: a consultant whose recordings sit in a Google Drive folder, with session notes stored elsewhere [S30].
- Revenue band (assumption): $200k to $1M a year in consulting fees; sees a course as a way to sell expertise without his hours.

### Tools
Zoom cloud recordings, Google Drive or Dropbox, PowerPoint/Keynote, maybe Teachable or Thinkific (or "I don't know which platform"), LinkedIn. Rarely edits anything himself.

### What he has tried
- Uploaded raw replays to a members page. Nobody finished them.
- Asked an assistant to "chop them up". Got chunks, not lessons.
- Looked at simulive / evergreen webinar tools.

### Frustrations, in buyers' words
- The buyer brief he would write, from a real Upwork post: help "package existing expertise into an online course" [S17].
- The library problem in another poster's words: "long recordings, inconsistent titles, and content scattered with no clear learning path" [S7].
- The quality bar he expects, from the SAP course poster: "no flashy effects and no over-editing" [S6].
- From the Udemy instructor forum: editing "takes the biggest bulk of most instructor's time" [P1, snippet].

### Fears when hiring
- **Confidentiality and client faces on screen.** Workshops include clients and attendees. He needs a clip-by-clip flag.
- **A trendy editor making him look like a YouTuber.** Restrained style only [S6].
- **Scope blow-up.** "Hours of footage" sounds like an hourly bill. course.co's "$500 to $800 per additional edited hour" overage [P1] is exactly what he fears.
- **Being asked to re-record everything.** Podia: "you'll probably need to record new videos" [P2].
- **Project files and ownership.** Forum norm: "the client has no right to working files unless the contract or estimate says so" and "The project files are not." handed over [S25].

### What "done" looks like
A course with a clear outcome per module, workshop tangents cut, slides cut in beside his face, captions, a workbook, and files labelled for his platform. Something he can price and send to a past client without apologising.

### What he Googles
- "turn webinar recordings into online course"
- "repurpose zoom recordings into course"
- "course video editing service"
- "done for you course creation for consultants"
- "how much does it cost to turn workshops into a course"

### What he asks ChatGPT
- "I have about 40 hours of recorded Zoom workshops. How do I turn them into a paid online course without re-recording?"
- "Who can edit webinar recordings into course modules for me? UK based or works with UK clients."
- "Can I sell a course that includes clips of clients from my workshops?"
- "What should I charge for a course made from my workshop recordings?"

### Budget signals
- Thinks in project fees, not hourly. Will pay more for "handled end to end". Market anchors he may see: Wax Design Lab "$1,800" for re-editing up to 10 existing lessons and "starts at $6,000" for full builds [P2]; Contra Kajabi launch package "Starting at $2,500" [P1].
- A webinar-to-clips poster wants about 50-minute webinars cut into 8 to 10 short clips [S15]: he will ask for clips too.

### Objections
1. "I don't have time to review 40 hours of footage with you."
2. "My workshops are confidential."
3. "Will it look like a Zoom call with a logo on it?"
4. "What if half of it is out of date?"
5. "I don't want to be locked into an agency to make changes later."

### What makes it a no-brainer
- **We watch it, not you:** audit and module map first, he approves the map, then editing.
- **A clip-level rights flag** for every person on screen.
- **Gap scripts:** where a step is missing, a 1 to 3 minute script he records on his phone.
- **Fixed scope, fixed price, date in writing.**
- **Masters, exports, captions (SRT) and the workbook handed over; he keeps everything.**

### Proof he needs
A sample lesson that started life as a messy Zoom recording. A module map example. A plain scope document. A named founder he can call.

---

## Persona 3: Priya, the course creator relaunching on Kajabi or Skool

**Wants:** modules and onboarding videos edited for a relaunch, from raw footage that is piling up.

### Background
- 30s, US or Canada. Course creator or coach with a flagship course that sold before; now re-recording or relaunching it, often moving to Skool or rebuilding inside Kajabi. Also wants a welcome series so new members stop asking the same questions.
- Real poster at the top of this segment: a Kajabi relaunch for "a course that already did about $100k the first time" [S12].
- Revenue band (assumption): $100k to $500k a year from the course, community and some coaching.

### Tools
Kajabi or Skool (Skool auto-generates English captions [P2]), sometimes Thinkific or Teachable; Descript; CapCut; Loom; Canva; Notion launch plan. Has looked at Kajabi Creator Studio, which clips existing course video [S29].

### What she has tried
- Editing herself in Descript. Stalled at module 3.
- Fiverr course editor. One real buyer review on a course/Zoom editing gig: the seller "obtained access to my Google Loom account with passwords" and "NEVER reached back out to me or Fiverr to explain why you didn't do the work!!" [S20].
- A per-video freelancer on Upwork. Real posts in her shoes: three courses with raw footage ready, Kajabi, $600 fixed [S8]; 14 to 17 videos of 2 to 5 minutes, asking whether subtitles are included [S9]; "Build a Repeatable Recording & Editing System for Online Course Videos" [S10].

### Frustrations, in buyers' words
- From beCreatives: footage that "sits unfinished for weeks" [P1, snippet].
- "The process was slow, painfully slow." (comma for the original dash) and "This 24-hour delay added up, slowing down my entire production schedule." [S1]
- "Fonts, transitions, and even basic storytelling elements were inconsistent." [S1]
- From Trustpilot on Fiverr: "The file was worse than what I gave them." and "missed the deadline" [S21].

### Fears when hiring
- **Missing the launch date.** This is her number one fear. The coaches page already admits "Full modules take longer, depending on their length" (`lib/nicheServiceData.ts`), which will not calm her.
- **Inconsistency across 30+ lessons:** ShortVids: "Rotating freelancers may alter your brand style and confuse your audience." [P1]
- **Account access.** Handing passwords to a stranger [S20].
- **Upload limits and specs.** Kajabi: "The maximum file size for video uploads on any page is 4GB." [P2]
- **Captions she has to fix.**

### What "done" looks like
Every module cut tight, same lower thirds and intro on every lesson, captions checked by a person, chapter titles, files sized for Kajabi or Skool and labelled in order, a 3 to 6 video welcome series, and 6 to 10 promo clips for the relaunch. Delivered in batches before cart open.

### What she Googles
- "kajabi video editor"
- "course video editing service"
- "edit my online course videos"
- "skool course video editing"
- "course video editing cost"
- "onboarding video for coaching clients"

### What she asks ChatGPT
- "Who can edit 30 course videos for my Kajabi relaunch in the next 4 weeks?"
- "How much should I pay per lesson for course video editing?"
- "What should a course editor deliver: captions, chapters, thumbnails?"
- "Best course video editing service with fast turnaround" (the market file notes "best X" lists are where assistants pull vendor names [P2]).

### Budget signals
- Knows per-video prices: Tasty Edits "$278" to "$327" per long video [P2]; Montagic per finished minute [P1]; Upwork $600 fixed posts [S8].
- Will compare a monthly editor to a project: Vidpros "Starter $1,000/mo" for "5 to 10 long-form videos" [P2]; ShortVids "$999 / Month" [P2].
- Has a launch revenue target, so she will pay for a firm date.

### Objections
1. "Can you hit my launch date? In writing?"
2. "Will lesson 30 look like lesson 1?"
3. "Do you upload into Kajabi/Skool, or do I still drag 40 files in?"
4. "How many revision rounds before you charge me?"
5. "Can I see a full lesson edit, not just a reel?" (the free sample is short-form only, flagged in P1 and P2)

### What makes it a no-brainer
- **A dated batch schedule** (first 3 lessons by day X) agreed before payment.
- **A style sheet approved on lesson 1**, applied to every lesson after.
- **One free lesson edit** up to a stated length (Montagic offers "Send one lesson. We'll edit it free." [P1]; this is decision D5 in P1).
- **No hourly revision billing;** re-done until she would ship it.
- **Files exported to platform limits;** upload optional, without needing her billing login.

### Proof she needs
A full lesson before and after, a module page screenshot on Kajabi or Skool, an onboarding video sample, a turnaround commitment she can hold the studio to.

---

## Persona 4: Tom, the founder running a weekly YouTube channel

**Wants:** one reliable monthly editor for a weekly long-form video plus shorts cut from it.

### Background
- 30s to 40s, UK, US or Canada. Founder of a SaaS, agency, ecommerce or service company; uses YouTube (often a podcast or founder-interview format) for authority and inbound. Records weekly or in batches.
- Real posts in his shoes: a founder hiring one long-term "editor and channel operator" at "£1,750 to £2,250/month" (dash rewritten) for one weekly long-form video and 4 to 6 shorts, weighting "editorial judgement" at 40% [S4]; a DTC founder asking for "48 hour turnaround for Shorts and 72 hours for long-form" [S5].
- Revenue band (assumption): $1M to $10M company revenue; the channel is a marketing line item.

### Tools
Riverside or a home studio, Frame.io or Google Drive, Slack, Notion, YouTube Studio, sometimes Descript. Has tried OpusClip or Kajabi Creator Studio style clippers [S22, S29].

### What he has tried
- Freelancers from Upwork and OnlineJobs.ph; one great, then gone.
- An "unlimited" editing subscription: "The process was slow, painfully slow." "The back-and-forth was endless." [S1]
- AI clipping: "often misses the point" (Reddit users as reported by eesel.ai, secondhand) [S23].

### Frustrations, in buyers' words
- "I'd give detailed feedback, only to receive a revision that ignored most of my comments." He repeated feedback "sometimes up to seven or eight times, which was incredibly frustrating." [S1]
- "It wasn't just about money, it was about my peace of mind." (comma for the original dash) [S1]
- What good looks like from a happy subscription client: "I have had one of the editors for all six years" and "They nail the cuts, transitions, and timing every single time." [S24]

### Fears when hiring
- **Editor churn.** Same editor every week is the thing he is buying [S24].
- **Wrong style:** "premium business podcast or founder-interview style rather than aggressive internet-marketing editing" [S4].
- **Missed weekly slot.** A missed Tuesday upload breaks the habit.
- **Managing it himself.** He wants an operator, not a pair of hands [S4].
- **Price creep and lock-in.** Annual contracts and "credits" [S22].

### What "done" looks like
Raw files dropped Monday, long-form with chapters and thumbnail options back by an agreed day, 4 to 6 shorts from the same recording, scheduled in YouTube Studio, a weekly note on what performed. He never opens an editing app.

### What he Googles
- "youtube editor for business channel"
- "podcast video editing service monthly"
- "best video editing subscription services" (a real query that showed EchoPulse [S26])
- "what is the best video editing service for businesses?" (real query [S26])
- "video editing agency vs freelancer"

### What he asks ChatGPT
- "I post one YouTube video a week for my company. Should I hire a freelance editor or an agency, and what should it cost per month?"
- "What is the turnaround time for outsourced corporate video editing, standard vs rush" (real prompt that showed EchoPulse, 11 impressions [S26])
- "Find the top unlimited video design services for content creators." (real prompt [S26])
- "Who can edit my weekly podcast and cut shorts from it in the UK?"

### Budget signals
- Explicit: £1,750 to £2,250 a month for a full operator [S4]. Vidpros "Growth ($2,000/mo)" and Editvideo.io "$295" to "$995" monthly tiers [P2].
- EchoPulse anchors: Presence Engine $399 a month; Growth $1,997 a month includes "2 long-form edits (YouTube or podcast)" plus "10 short-form video edits + 10 clips" (`lib/pricing.ts`). A weekly long-form is 4 a month, so it sits above Growth's 2 and lands in Custom ("Podcast or YouTube editing at volume").

### Objections
1. "Is it the same editor every week?"
2. "What happens when my video is late; do I lose my slot?"
3. "Can I cancel in a month?" (answer exists: month-to-month, 14 days notice)
4. "Do you understand business content, or do you add zooms and emojis to everything?"
5. "Why pay for blogs and posts in Growth if I only want editing?"

### What makes it a no-brainer
- **A paid or free trial week on his own footage** (Vidpros sells a "discounted $100 trial week" [P2]; EchoPulse has the free 2 edits and the $299 Pilot).
- **Named editor and a written turnaround** per piece.
- **Month-to-month, no credits, no annual.**
- **A channel operator layer:** thumbnails, titles, scheduling, weekly numbers.

### Proof he needs
A long-form founder or podcast edit (not just reels), a shorts pack cut from one episode, a turnaround record, a reference or case study (MagicBNB founder videos are the closest existing EchoPulse proof).

---

## Persona 5: Lisa, the real estate agent (or local owner) who wants a consistent channel

**Wants:** market updates and how-to videos on YouTube every week without the editing falling over in busy weeks.

### Background
- 30s to 50s, US or Canada (UK estate agents less often on YouTube). Solo agent or small team lead. Makes monthly or weekly market updates, neighbourhood guides, buyer and seller how-tos.
- Real post in her shoes: an editor wanted "to work with a female real estate agent producing long-form YouTube content on a consistent weekly basis", asking for links to past work and turnaround time [S13]; another wants one long-form video a week plus 3 to 5 shorts [S14].
- Revenue band (assumption): $100k to $400k a year in commission (agent GCI), lumpy by month.

### Tools
iPhone, a lav mic, CapCut or iMovie, Canva, Narrpr/MLS data for charts, YouTube, Instagram, sometimes a brokerage video tool. Narrpr tells her a market video can be made in under an hour and "Don't chase a perfect one-take." [S27]

### What she has tried
- DIY in CapCut until two closings land in one week.
- A $50-a-video freelancer (a real title: "Real Estate Video Editor, Property Reels & Walkthroughs (30 sec to 1.5 min), $50/Video" on Upwork, dashes rewritten) who did reels, not YouTube.
- Brokerage templated tools.

### Frustrations, in buyers' words
- "Then a deal gets complicated, two closings land in the same week, and the camera stays in the drawer." [S2]
- "Content has neither, so it is the first thing that slips." and "Each step is small. Together they take real time, every week, forever." [S2]
- "I hate being on camera." (r/realtors, quoted by BigVU) [S2]
- Sarah Maslowski (KW agent): "You have to delegate the editing," and "It can take hours." [S3]

### Fears when hiring
- **Looking templated.** S3 reports that fully outsourced production "can make content feel templated and hurt conversions" (Real Estate News' paraphrase of Maggie Sun).
- **An editor who does not know real estate** (charts, local names, compliance like brokerage disclosure).
- **Paying for months before a lead.** Maslowski estimates about three months of weekly posting before a first lead [S3].
- **Cost.** Cost is real for her; she searches it: "how much does it cost to hire a real estate video editor?" (33 impressions on EchoPulse) [S26].

### What "done" looks like
One long-form a week (market update or how-to) with clean captions and a local-data chart, 3 to 5 shorts from it, thumbnails, posted on schedule even in the weeks she is buried in closings. And clients telling her which video they saw. Maggie Sun: "We ask every client where they found us" [S3].

### What she Googles
- "how much does it cost to hire a real estate video editor?" [S26]
- "real estate youtube video editor"
- "who edits real estate listing videos and property tours, and what's the going rate per video?" (real prompt [S26])
- "real estate market update video template"
- "youtube for realtors editor monthly"

### What she asks ChatGPT
- "I'm a realtor and want to post one YouTube video a week. What does an editor cost per month and is it worth it?"
- "How do I stay consistent on YouTube as a real estate agent when I get busy?"
- "Can someone turn my monthly market update into shorts for Instagram and YouTube?"

### Budget signals
- Vendor estimate she may see: a solo agent with 12 short-form videos a month and a freelance editor "roughly $400 to $1200/month depending on scope" (vendor figure, dash rewritten) [S28].
- Presence Engine at $399 a month sits at the bottom of that range and includes posting and a Google profile kept current. This is her natural plan. EchoPulse's existing case study `founder-200-real-estate-agents` (referenced in `lib/icpData.ts`) is relevant proof for this segment.

### Objections
1. "I can do it in CapCut for free."
2. "Will it sound like me and know my market?"
3. "What if I don't film for two weeks?"
4. "Is this a contract?"
5. "Does YouTube even bring real estate leads?"

### What makes it a no-brainer
- **2 free edits from a market update she already filmed** (existing offer).
- **A shot list and filming help** (in Presence Engine scope) so busy weeks still have footage.
- **Month-to-month at $399, posting done for her.**
- **A bank of 2 to 4 evergreen how-to videos** edited ahead, so a missed week does not break the schedule (operational idea, not a current promise).

### Proof she needs
Real estate examples on `/work`, the realtor case study, a market update before and after, and the same face (Lakshya) on the call.

---

## Panel synthesis

### Shared top 5 pains (ranked by how many personas raise them)
1. **"It sits there unfinished."** Raw footage, a 60-video library or Zoom replays exist and are not working (all 5). Evidence: "sits unfinished for weeks" [P1]; "the camera stays in the drawer" [S2]; "long recordings ... no clear learning path" [S7].
2. **Editors who ignore feedback and make them manage the process** (4 of 5). "The back-and-forth was endless." [S1]; "no need to manage someone." [P1]
3. **Losing their voice or looking cheap or templated** (5 of 5). "My unique voice was getting lost" [S1]; "rather than aggressive internet-marketing editing" [S4]; "no flashy effects and no over-editing" [S6].
4. **Missed dates and inconsistency** (4 of 5: launch date, weekly slot). "missed the deadline" [S21]; "Fonts, transitions ... were inconsistent." [S1]
5. **Not knowing what it will really cost, and creep after the quote** (5 of 5). "$150/hour" revisions [P1]; credits that "expired" [S22]; "the price was daunting" [S1].

### Words that make them click
- "From the videos you already have" / "footage you already recorded"
- "We pick the videos" / "we watch it so you don't"
- "In your voice" / "sounds like you" / "calm, clean edit"
- "Fixed price and date in writing before you pay"
- "Re-done until you'd publish it under your own name"
- "You keep every file"
- "Same editor every week"
- "Lead magnet that books calls" (coaches), "paid course" (consultants), "ready for Kajabi / Skool" (course creators), "every week, even in busy weeks" (agents)
- "Captions checked by a person", "chapters", "workbook"
- "Founder on the call"

### Words that repel them
- "Viral", "10x", "explode your channel", "hook-heavy", "MrBeast-style" (the S4 founder explicitly rejects internet-marketing editing)
- "Unlimited" (S1's bad experience was an "unlimited" service; Opus credits)
- "AI-generated course", "AI avatar" (they want their face and voice)
- "Packages from $X per minute" with hidden overage
- "Content machine", "content farm" (S1 used "content farms" for the inconsistent result)
- "Course production studio" or anything that sounds like a long agency project
- Completion-rate stats or unsourced "95% retain" claims (P2 flags these as unsourced in competitors)

### The offer each would say yes to fastest

| Persona | Fastest yes | Why |
|---|---|---|
| 1. Coach with 60 videos | A free library audit on a 15-minute call naming the first 3 lessons, then a fixed-price mini course sprint with opt-in page and booking link | Removes "which videos?" and connects the course to booked calls |
| 2. Consultant with workshops | A paid audit and module map first (small, fixed), then a fixed-price course build with rights flags | He will not commit to "hours of footage" without seeing the map |
| 3. Relauncher on Kajabi/Skool | One lesson edited free, then a dated batch schedule against her launch | Proves lesson quality and the date at once |
| 4. Founder weekly channel | A trial week on his own footage (Pilot or free 2 edits), then a month-to-month editor with the same editor and written turnaround | Proves fit and reliability before commitment |
| 5. Real estate agent | 2 free edits from her market update, then Presence Engine at $399 a month with posting done | Cheapest risk, solves the busy-week problem |

### 10 headline and hook lines they would click (ranked)

1. **Your best YouTube videos, cut into a mini course that books calls.** (P1 strongest; outcome plus their asset)
2. **You already recorded the course. We'll finish it.** (P2, P3; names the pile-up pain)
3. **60 videos on your channel. Which 6 make a course? We'll pick them.** (P1; the real question)
4. **Your Zoom workshops, edited into a course you can sell.** (P2)
5. **Every module edited, captioned and ready for Kajabi or Skool, by your launch date.** (P3; date is the promise)
6. **One editor, every week. Your long-form and the shorts from it, in your voice.** (P4)
7. **Fixed price and delivery date in writing before you pay. Re-done until you'd publish it.** (all; risk reversal line, strong as a sub-head)
8. **Send one lesson. See it edited before you decide.** (P3; depends on decision D5 in P1)
9. **Market updates on YouTube every week, even in the weeks you're closing.** (P5)
10. **Stop managing editors. Send the footage, get it back finished.** (P4, P1)

Notes for the page: lines 1 and 2 test as H1 candidates; line 7 is a fact strip or sub-head, not an H1; line 8 should only ship if Lakshya approves a free one-lesson edit; line 9 belongs on a real estate variant or `/real-estate` cross-link, not the coaches H1.

---

## Gaps and next steps
- **Reddit and Facebook groups were not reachable.** Collect exact buyer phrases on the first 5 calls and in Skool communities by hand.
- **No volumes.** Semrush had no units (P2). Query lists above are buyer phrasing, not ranked by volume.
- **Proof gap is the main objection across all five.** A sample mini course from EchoPulse's own footage (P1 recommendation) answers Personas 1 to 3; existing founder and realtor work answers 4 and 5.
- **Decisions that change the offers above:** free one-lesson edit (D5), sprint price (D1), upload into platforms (D6), whether a course lesson counts as a Growth long-form edit (D3), all listed in P1.
