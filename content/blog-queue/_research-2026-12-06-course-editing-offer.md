# Research: course video editing and YouTube-to-course offer for coaches

Prepared 6 December 2026 for Lakshya. Research and recommendation only. Nothing in the repo was edited, nothing was published, nobody was contacted.
The file starts with `_`, so the blog publisher ignores it.

Sources read in the repo: `lib/pricing.ts`, `lib/serviceData.ts`, `lib/serviceContent.ts`, `lib/nicheServiceData.ts` (coaches/video-editing and coaches/websites-funnels), `lib/icpData.ts` (coaches), `lib/landingPages.ts`, `components/service/sections.tsx`, `components/PlanButton.tsx`, `app/[icp]/[service]/page.tsx`, `app/free-edits/page.tsx`, `.claude/skills/post-echopulse/reference/web.md`, the echopulse-context skill, `content/BLOG-ENGINE.md`, `content/blog-data/cluster-map.md`, `prune-plan.md`, `founder-notes.md` and the GSC exports.

Competitor prices below were read on the vendor's own page on 6 December 2026 unless marked "search snippet only". Re-check them before quoting in public; anything older than 90 days should be re-read.

---

## 1. Verdict

**Yes, with a narrower framing and a test before a full page.**

- It is inside the ICP. Coaches, consultants and course creators already have their own hub (`/coaches`) and the Custom plan in `lib/pricing.ts` already lists "Course modules and launch content". Course module editing is already promised on `/coaches/video-editing` ("Lecture cuts, lower thirds, chapter markers and branded intros for Kajabi, Teachable, Thinkific and Skool") and in `serviceData` ("Quoted on Custom"). So this is not a new business line, it is a named, priced version of something the site already says it does, with no way to buy it.
- The part that is genuinely new and differentiated is **YouTube library to short course**. Searches found no agency that sells this as a named, done-for-you product. The market is split between AI tools that turn one video into a text course (Mini Course Generator), YouTube's own free Courses feature (limited eligibility), course editors who only edit what you give them (Montagic, course.co) and Kajabi setup freelancers who only upload (Contra listings at $897 and $2,500). Nobody stitches selection, editing, structure, workbook and the opt-in funnel into one fixed-scope job. That gap is the offer.
- Sell the outcome EchoPulse already sells (booked calls, an email list you own, getting found), not "course production". The best buyer is a coach or consultant with a YouTube channel or a pile of recorded workshops who wants a **mini course that works as a lead magnet** in front of a high-ticket offer. That buyer also needs clips, a funnel and search, which is where Presence Engine and Growth come in. A buyer who wants a 40-hour flagship course edited cheaply is a Montagic customer, not ours.
- The demand signal on the site is weak so far: the existing course posts earn impressions and almost no clicks (`course-video-editing-cost-2026`: 93 impressions, 0 clicks; `course-platform-video-specs-2026`: 225 impressions, 0 clicks; GSC 18 Nov 2026), and the cluster map already flags "Course-operations posts draw impressions and no buyers". That argues for testing the offer with outreach and a proof asset before spending on a big page and a long blog.
- Proof is the main gap. Neither MagicBNB nor Whites and Brights is a course client. The page cannot go live in a convincing form until there is one real sample course to show.

**Recommended sequence**
1. Weeks 1 to 2: build the proof asset (a 4 to 6 lesson mini course made from EchoPulse's or Lakshya's own recorded material, or from a coach's public YouTube with written permission) and decide the two prices in section 3.
2. Weeks 2 to 6: sell it to 3 founding clients through outreach and the existing `/coaches/video-editing` page (add one section and one FAQ pointing to the offer). Use the free 2 edits as the door.
3. When 3 projects are done (or the test produced booked calls worth the time): publish the dedicated page with the sample course and any written client permission, then the companion blog.

If Lakshya wants the page now regardless, it can ship with the sample course as the proof block and an honest "what we can show" note, the same pattern `/coaches/video-editing` uses today.

---

## 2. Buyer psychology

### 2.1 Where the research could and could not reach
Reddit (blocked to the fetch tool), Fiverr and Upwork gig pages (HTTP 403) and the Udemy instructor forum (content did not render) could not be opened in full today, so there are few verbatim forum quotes below. Every quote here was read on the page cited. Lakshya should collect buyer wording on the first 5 calls and add it to `founder-notes.md`; that is the only legitimate source of first-hand lines for the blog.

### 2.2 Why coaches and experts stall
- **Time, then tech, then marketing.** Mirasee's survey of 1,128 respondents (reported via search; the page returned 403 so treat as unverified) found time was the biggest challenge for people who had not yet made a course, and marketing, technology and time for those who had.
- **The edit is the slow part.** A Udemy instructor, in the forum thread "What is the most difficult part about creating your courses?", says editing "takes the biggest bulk of most instructor's time" (search snippet only; the page did not render).
- **Raw footage piles up.** beCreatives describes footage that "sits unfinished for weeks" (search snippet). ShortVids names the cost for coaches as "letting valuable material sit unused, limiting both audience reach and revenue potential" (shortvids.co/usa-video-editing-services-coaches, read 6 Dec 2026).
- **A playlist is not a course, and buyers know it.** Heights Platform: "students could learn the topic for free by watching YouTube videos and reading blog posts", so "you need to make sure you are crafting a great learning experience". Podia (25 Sep 2020): "Your online course should go more in-depth than your individual YouTube tutorials" and "videos might not be enough to make an online course worth your audience's money". This is the core objection the YouTube track must answer: the value is selection, order, cuts and a workbook, not re-hosting.
- **Chopping up old long videos does not automatically work.** The largest study on this (Guo, Kim and Rubin, 2014, 6.9 million viewing sessions on edX, read in the PDF) found: "Even high quality pre-recorded classroom lectures are not as engaging when chopped up for a MOOC", and recommends "If instructors insist on recording classroom lectures, they should still plan with the MOOC format in mind." Same table: "Shorter videos are much more engaging", with the recommendation to "segment videos into chunks shorter than 6 minutes"; "Videos produced with a more personal feel could be more engaging than high-fidelity studio recordings" and "Videos that intersperse an instructor's talking head with slides are more engaging than slides alone". This is the best evidence for the offer: editing and restructuring is what turns old footage into lessons, and phone-quality talking head is fine.

### 2.3 What they fear when hiring an editor
From competitor pages (each vendor answers the fear it sees most):
- **Cost that grows after the quote.** course.co: overage "at $500–$800 per additional edited hour" and "Additional revisions are billed at $150/hour". Awesomic warns to "document agreed changes to avoid scope creep". Our answer: fixed scope and price in writing (already the Custom promise), unlimited rounds until they would publish it (already a site promise).
- **Inconsistent quality and missed deadlines.** Awesomic: "inconsistent quality or problems meeting deadlines". ShortVids: "Rotating freelancers may alter your brand style and confuse your audience."
- **Looking cheap in front of paying students.** ShortVids: "Poorly edited course videos can harm credibility, reduce engagement, and even lead to refund requests."
- **Having to manage someone.** An Awesomic testimonial (Graham Doig, Seaflight): "reliable, good, and easy to work with, with no need to manage someone."
- **Trusting a stranger with the whole library.** Montagic answers this with "Send one lesson. We'll edit it free." That is the direct competitor to our free 2 edits.

### 2.4 What "done" looks like to them (from competitor testimonials, verbatim)
- Ricky Rohaidy, Freelance To Founder, on course.co: "First mini course sale today!!!!!!!!! Thank you both for all your hard work on this project."
- Braydon C., Founder, Luxus Services, on Montagic: "Reliable, easy to work with, and genuinely cared about the quality of the final product."
- Luke M., Fiero Learning, on Montagic: "they've nailed every one" and "the quality is top notch."
- Anand J., EdCrafter, on Montagic: "they adapt based on feedback well."

Read together: done means the course is live and selling or collecting emails, it looks professional, and the coach did not have to manage the process. None of these are EchoPulse clients and none may appear on the EchoPulse page.

### 2.5 How mini courses are used as lead magnets
- Upcoach describes a mini course as "a condensed version of your coaching program or course" and cites a GetResponse figure of a 24.2% conversion rate for video lead magnets (2020, secondhand; do not quote it on the page).
- OptinMonster says the average opt-in rate is "less than 2%" (vendor, general baseline).
- Xperiencify sells an "Expiring Mini Course" (one module, three trainings, expires in 72 hours) for lead generation (search snippet; the help page returned 404).
- YouTube Courses (support.google.com/youtube/answer/15128409, read today): available to "creators with access to advanced features", needs "at least 3 videos", no videos from another channel, and allows up to 5 PDFs per video. It is free, but it is not gated, so it builds no email list. That is the argument for an opt-in version on Kajabi, Skool or a simple page.

**Use for the page:** the lead magnet is the reason to buy. The course is a means to email addresses and booked calls, which is the EchoPulse promise on `/coaches` already ("a lead magnet that earns the email, a nurture sequence that builds trust, then the offer").

---

## 3. Offer design

### 3.1 Two tracks, one workflow

**Track A: Edit your course (footage you recorded for a course, module or onboarding series)**
- Course audit: watch what exists, list what is usable, what needs a re-record, and what to cut.
- Module map: modules, lessons, lesson order and target length (under 6 minutes per lesson where the material allows, per the Guo study).
- Editing per lesson: cut pauses, retakes and filler; audio cleanup and levels; colour; captions checked by a person; lower thirds; chapter titles; slides or screen inserts cut in beside the talking head; branded intro and outro.
- Client onboarding series: 3 to 6 short videos (welcome, how the program works, where to find things, first win, how to get help), plus the same files cut vertical for a welcome DM or email.
- Exports: one master file per lesson plus platform-ready MP4 (see spec table in 4.4), thumbnail per lesson, caption file (SRT).

**Track B: YouTube to course (footage that already exists in public)**
- Library audit: transcripts of the channel pulled and scored (topic, views, retention if they share YouTube Studio access, how current the advice is, recording quality).
- Curriculum: one promise, 4 to 8 lessons, chosen from the best videos; overlaps removed; order set as a path from problem to first result.
- Re-cut: each video trimmed to the part that teaches, intros and channel-style hooks removed ("smash subscribe"), new lesson intro and outro, chapter titles, captions, slides or b-roll where a point needs it.
- Gap list: where the library is missing a step, a 1 to 3 minute bridge video for the coach to record on a phone, with a script.
- Workbook or PDF: one page per lesson (action, checklist, reflection prompts), designed in the EchoPulse PDF style.
- Packaging: course title, lesson thumbnails, course cover, sales or opt-in page copy.
- Delivery: exports for Kajabi, Thinkific, Teachable, Skool or YouTube unlisted; upload into their account if they give access (decision below).

**Lead magnet funnel (optional add-on, uses existing services)**
- Opt-in page, thank-you page and a booking link (websites and funnels service).
- Welcome and nurture emails (automations service; `nicheServiceData` notes "The email nurture that runs after the opt-in is our automations service, separate from this page").
- Promo clips cut from the course (short-form editing; this is where Presence Engine fits).

### 3.2 What fits inside existing plans and what needs a new scoped price

| Deliverable | Where it lives today | Fits as is? |
|---|---|---|
| 2 short clips cut from a lesson or a YouTube video | Free sample (2 short-form edits) | Yes. It proves the edit, not the course. |
| Free edit of one full lesson | Not offered | No. New offer; Montagic gives exactly this ("Send one lesson. We'll edit it free."). Decision. |
| Course or library audit, module map | Pilot: "Onboarding strategy session (60 min, recorded) + brand brief" and "Content audit + 30-day plan" | Partly. A Pilot can point its strategy session and content audit at the library. The module map as a written deliverable is a scope addition. Decision whether a "course" Pilot variant exists. |
| 6 promo clips for the course launch | Pilot: 6 short-form edits | Yes |
| Module or lesson editing (long-form) | Custom: "Course modules and launch content"; serviceData: "Quoted on Custom" | Only on Custom today. Growth includes "2 long-form edits (YouTube or podcast)" a month; whether a course lesson counts as one is a decision. |
| Onboarding video series | Nowhere named | Custom. Short ones (under 90 s) could count as short-form edits inside Pilot or Presence Engine; decision. |
| YouTube-to-course curriculum, re-cut, gap scripts | Nowhere | New scoped price (Custom or a fixed package). |
| Workbook or PDF per lesson | Nowhere for clients (the echopulse-pdf skill exists) | New scope. |
| Lesson thumbnails, course cover | Nowhere named | New scope (small). |
| Captions, chapter titles, lower thirds | Part of video editing | Yes, inside any edit we sell |
| Platform upload into Kajabi, Thinkific, Teachable or Skool | Not offered (funnels page says "we build the funnel that feeds your platform and leave the platform alone") | Decision. Upload only, no platform build, is the cleanest line. |
| Opt-in page and booking page | Growth: "Website rebuilt in month one", "Funnel optimization with conversion tracking"; Custom: "A stand-alone funnel or membership site build" | Growth or Custom |
| Nurture emails | Automations service | Separate scope |
| Ongoing clips that send traffic to the mini course | Presence Engine (8 to 9 short-form a month, up to 5 extra clips) or Growth | Yes |

### 3.3 The recommended packaging (names are suggestions; prices are Lakshya's decision)

1. **Free door:** 2 free edits, cut from one of their lessons or YouTube videos (existing offer, no change). Optional upgrade if Lakshya wants to match Montagic: one lesson edited free, up to a stated length.
2. **Course Sprint (fixed scope, one-off):** YouTube to course or edit-your-course, for a mini course of 4 to 8 lessons and a stated total of finished minutes, with audit, module map, edits, captions, chapter titles, thumbnails, workbook, exports and one round of upload. Sold as Custom today, written scope and fixed price before payment (the existing Custom promise).
3. **Add-on: lead magnet funnel** (opt-in page, thank-you page, booking link; emails through automations) quoted with the Sprint, or included if they move to Growth.
4. **Then monthly:** Presence Engine ($399 a month) for the clips that feed the mini course, or Growth ($1,997 a month) when they want the funnel, site, search and long-form handled. Growth stays the featured plan on the page.

### 3.4 Decisions for Lakshya (no price is proposed here)

| # | Decision | Benchmarks read today |
|---|---|---|
| D1 | Price of the Course Sprint (and what "mini course" means: lessons, finished minutes, raw hours in) | See table 3.5 |
| D2 | Pricing unit for larger edit-your-course jobs: per finished minute, per lesson, or per raw hour | Montagic per finished minute; course.co per edited hour for overage |
| D3 | Does a course lesson count as one of Growth's "2 long-form edits (YouTube or podcast)"? If yes, `lib/pricing.ts` wording should say so | None |
| D4 | A Pilot variant for course buyers (same $299, strategy session and audit aimed at the library, 6 clips as promo clips), or keep the Pilot as is and only change how it is described on this page | None |
| D5 | Free one-lesson edit, yes or no, and the length cap | Montagic: "Send one lesson. We'll edit it free." |
| D6 | Upload into their platform, yes or no | Heights "Course Setup Service" $497 one-time; Contra Kajabi build "Starting at $897" (up to 12 modules, 40 lessons) |
| D7 | Workbook design included in the Sprint or priced separately | Contra Kajabi launch package includes "Branded PDFs and Worksheets" inside "Starting at $2,500" |
| D8 | Turnaround promise for long-form (the site only promises 48 hours on short-form) | Montagic "3–7 days" typical delivery |
| D9 | URL: a landing page (for example `/youtube-to-course`) or a new niche slug (only 13 `/[icp]/[service]` combos exist and `dynamicParams = false`) | See section 5 |

### 3.5 Competitor price ranges (vendor pages, verbatim, read 6 December 2026)

| Vendor | What | Price, verbatim | URL | Status |
|---|---|---|---|---|
| Montagic | Course editing, per finished minute | "$25per finished minute, starting rate"; "Most projects land between $25 and $40 per minute"; "a 10-lesson course with 10-minute videos typically comes to $2,500–$3,500"; "3–7 days" | montagic.com | Read on page |
| Montagic (Clutch) | Minimum project | "$1,000+"; hourly "$25 - $49 / hr" | clutch.co/profile/montagic | Read on page |
| course.co | Course video editing | Tier prices not shown. Overage "$500–$800 per additional edited hour"; "up to 3 rounds of revisions. Additional revisions are billed at $150/hour"; captions are add-ons | course.co/service/video-editing | Read on page |
| Contra (Kajabi freelancer) | Course or membership build, upload only | "Starting at $897"; "Duration 10 days"; up to 12 modules and 40 lessons | contra.com/s/NoLoBqZN-coursemembership-build | Read on page |
| Contra (Kajabi freelancer) | Kajabi launch package incl. "Video Editing via Descript (add-on)" up to 10 videos and "Branded PDFs and Worksheets" | "Starting at $2,500"; "Duration 4 weeks" | contra.com/s/bYeel2gL-kajabi-digital-ecosystem-architecture-launch-package | Read on page |
| Heights Platform | Course setup on their platform | "$497" one-time, "within 30 days" | heightsplatform.com/course-setup-service | Read on page |
| Awesomic | Educational video editor | Talking head lectures "$60-$200"; plans "$1,799" and "$3,219" a month | awesomic.com/hire/hire-an-educational-video-editor | Read on page |
| ShortVids | Monthly editing for coaches | Startup "$999", Growth "$2,499", Creator "$4,999" a month | shortvids.co/usa-video-editing-services-coaches | Read on page |
| Upwork eLearning editor | Per video | $50 / $100 / $200 | upwork.com (403) | Search snippet only |
| Fiverr course editor | Project | "$400-$600", 4 weeks | fiverr.com/markvideodesign (403) | Search snippet only |
| Payhip seller | Done-for-you Teachable hub | "$1,999" one-time, client supplies all content | payhip.com | Search snippet only |

Our arithmetic, not a vendor claim: a 6-lesson mini course of 45 finished minutes would cost $1,125 to $1,800 in editing alone at Montagic's stated $25 to $40 per finished minute, before any curriculum, workbook, upload or funnel. A buyer stacking Montagic editing plus a Contra upload ($897) is at roughly $2,000 to $2,700 and still has no curriculum, workbook or opt-in page. That is the comparison the page and blog can show, with the EchoPulse number left to D1.

Substitutes to name honestly: YouTube Courses (free, eligibility-gated, no email capture); Mini Course Generator (turns a YouTube link into a text-and-quiz course with screenshots; its 5 March 2026 post says a playlist-to-course feature is "in the works"); Kajabi Creator Studio (repurposes video already inside Kajabi into short-form). None of them edits the video.

---

## 4. Page blueprint

House rules applied: no eyebrow labels, phone first (one column under 640 px, 16 to 20 px gutters, 44 px tap targets), whole-card click per `web.md`, Growth is the dark featured card with the "Everything handled" pill and the only orange button, Custom is a slim dashed band, a free edits bar under the grid, FAQ as native `details` with FAQPage schema from the same array, no reply-time promises, no notice periods, no "No pitch", no "no card", prices only from `lib/pricing.ts` constants.

Template: the `LandingPage` type in `lib/landingPages.ts` (`OfferLanding`) already has hero, `what` (answer box), gets, notIncluded, compare (with `checked` date), steps, proof, forYou/notForYou, faq, links and close. It fits this page without new components, except the two-track block (render as two `gets` groups or a two-card row).

### 4.1 Section order
1. Hero: H1, one-line sub, primary button (free 15-minute call), secondary text link (2 free edits). Fact strip: 3 facts only, all true today (for example "Captions checked by a person", "Files for Kajabi, Thinkific, Teachable, Skool", "You keep every file").
2. Answer box (40 to 60 words).
3. Who it is for / not for.
4. What we do: two tracks as two cards (Edit your course; YouTube to course), each with 5 to 6 ticks.
5. How it works: 4 steps.
6. What you get: deliverables list (lessons, captions, chapters, workbook, thumbnails, exports, onboarding series).
7. Proof: the sample course (once built) with a lesson before and after, plus the honest note.
8. Compare: hiring options table (freelancer per minute, Kajabi setup freelancer, AI tool, YouTube Courses, EchoPulse), `checked` date.
9. Pricing block: Course Sprint line (price per D1) or "scoped on a call" until decided, then the standard plan grid (Pilot, Presence Engine, Growth featured, Custom band) and the free edits bar.
10. FAQ (17 questions below).
11. Links: `/coaches/video-editing`, `/coaches/websites-funnels`, `/services/video-editing`, `/pricing`, companion blog.
12. Close: one ask, free 15-minute call; free 2 edits as the soft option.

### 4.2 H1 options (plain, no slop)
1. Your YouTube videos, edited into a course people finish
2. Turn your YouTube library into a short course that collects emails
3. Course videos edited, structured and ready to upload
4. We edit your course videos and turn your YouTube into a course
5. Your best videos, cut into a mini course you can give away or sell

Recommended: option 2 for the page (the differentiated outcome), with the sub-line carrying the second track. Option 1 is the strongest headline for ads.

### 4.3 Hero copy draft

**H1:** Turn your YouTube library into a short course that collects emails

**Sub:** Or send the course videos you already recorded. EchoPulse picks the best material, puts it in order, edits every lesson with captions and chapter titles, and hands you files ready for Kajabi, Thinkific, Teachable or Skool. You work with Lakshya, the founder.

**Primary button:** Book a free 15-minute call
**Secondary link:** Or send one video and get 2 free edits

### 4.4 Answer box draft (53 words)

> EchoPulse edits course, module and client onboarding videos for coaches, consultants and experts, and turns an existing YouTube library into a short, structured course. We pick the right videos, put them in order, cut them tight, add captions, chapter titles and a workbook, and export files ready for Kajabi, Thinkific, Teachable or Skool.

### 4.5 Who it is for (draft)
- Coaches and consultants with 20 or more YouTube videos and no lead magnet that uses them
- Experts who recorded a course months ago and never finished editing it
- Programs that onboard every new client on a call and want a welcome series instead
- Coaches who want a free mini course in front of a high-ticket offer, or a small paid one
- Anyone who wants to judge the editing on their own footage before paying

Not for:
- You have no recorded material at all. Record a few lessons on a phone first.
- You want a course platform or membership site built from scratch. That is an app build, quoted on a call.
- You want the course written for you on a subject you do not teach. We edit and structure your expertise; we do not invent it.

### 4.6 What we do (two cards)
**Edit your course:** audit of the footage; module map with lesson order; cuts, audio clean-up and colour; captions checked by a person; chapter titles, lower thirds and slides beside your face; onboarding videos for new clients.

**YouTube to course:** we score your library and choose the videos that teach; a curriculum with one promise and 4 to 8 lessons; each video trimmed to the part that teaches, with a new intro and outro; scripts for any short bridge video you need to record; a workbook page per lesson; thumbnails and a course cover.

### 4.7 How it works (4 steps)
1. **A free 15-minute call.** Share your channel or a folder. You leave with the 3 lessons we would build first, whether or not you hire us.
2. **Scope in writing.** Lessons, finished minutes, files, date and a fixed price before you pay.
3. **Map, then edit.** You approve the module map first, then lessons come back in batches. Every lesson is re-done until you would publish it under your own name.
4. **Hand-off.** Master files, platform exports, captions, thumbnails and the workbook. You keep everything. If you want an opt-in page and emails around it, we quote that alongside.

### 4.8 Proof block (what exists, what is missing, how to get it)
What exists: MagicBNB (site, article library, founder videos, ads, tracking; impressions 5.8 a day in April 2026 to 4,803 a day on 1 to 16 November 2026, GSC, one client) and Whites and Brights (operating system and customer app). Neither is a course. They prove EchoPulse ships websites, video and funnels for a real business; they do not prove course work.

What is missing: any course, lesson or onboarding edit for a client, any before and after lesson, any opt-in result.

How to get it, in order of speed:
1. **EchoPulse's own mini course.** Take Lakshya's own recorded material (calls, talks, any EchoPulse videos) and build a 4 to 6 lesson mini course, for example on getting found in AI answers, with workbook and opt-in page. No permissions needed, it doubles as EchoPulse's own lead magnet, and every step of the offer is shown on a real thing. If there is not enough footage, record 4 short lessons on a phone; the Guo study supports informal talking head.
2. **A permissioned sample from a coach's public YouTube.** Ask one coach for written permission to build a sample from their public videos (free, they keep it). Show the curriculum, one lesson before and after, and the workbook. Without written permission, do not use anyone's footage publicly.
3. **Founding projects.** Run the first 3 Sprints with a written agreement that EchoPulse may show the work and name the client. Record only what happened (delivered, on date, files used); do not claim enrolments or opt-in rates unless the client shares the numbers in writing.
4. **The free 2 edits as before and after.** With written permission, two clips cut from a lesson are usable as short proof.

Until one of these exists, use the honest pattern already live on `/coaches/video-editing`: "EchoPulse has no coach case study and no client list, so there are no enrolment numbers here."

### 4.9 Pricing block
- Course Sprint line: fixed price per D1, or "Scoped on a free call, fixed price in writing before you pay" until decided. Never a made-up number.
- Standard grid from `lib/pricing.ts` with course-specific lines in the `ladder` style:
  - Free: 2 short clips cut from one of your lessons or YouTube videos, back within 48 hours.
  - Pilot ($299, 14 days): strategy session and content audit pointed at your library, 6 promo clips for the course, 2 posts, 1 blog, a 30-day plan.
  - Presence Engine ($399 a month): 8 to 9 short videos a month that send people to the mini course, plus up to 5 extra clips cut from your lessons.
  - Growth ($1,997 a month, featured): your funnel and site rebuilt, 12 blogs, 20 posts, 10 short-form edits, 10 clips and 2 long-form edits a month (course lessons count only if D3 says so), a call and an audit every week.
  - Custom: full course libraries and launches, fixed price in writing.
- Free edits bar under the grid.

### 4.10 FAQ (17 questions with draft answers)

1. **Can you really make a course out of my YouTube videos?**
Usually, if you have 15 or more videos on one subject. We read the transcripts, pick the videos that teach a step, cut each one to the part that teaches and put them in order. Where a step is missing, we write a short script for you to record on your phone.

2. **Why would anyone pay for, or sign up for, videos that are free on YouTube?**
Because a playlist is not a path. On YouTube the videos are in the order you made them, with intros and tangents. In the course they are in the order someone needs, cut short, with a workbook and one promise. People pay, or give an email, for the order and the time saved.

3. **What does a finished lesson include?**
Pauses, retakes and filler cut, audio cleaned and levelled, colour corrected, captions checked by a person, chapter titles, lower thirds, and slides or screen inserts beside your face where a point needs them. You get a master file, a platform export, a caption file and a thumbnail.

4. **How long should each lesson be?**
As short as the point allows, and under 6 minutes where the material allows it. A study of 6.9 million viewing sessions on edX found shorter videos are much more engaging and recommended chunks under 6 minutes.

5. **My footage was filmed on a phone. Is that good enough?**
Yes. The same edX study found videos with a more personal feel could be more engaging than studio recordings. Clean audio matters more than the camera. If the sound is bad on a lesson, we tell you before we edit it.

6. **Which platforms do you deliver for?**
Kajabi, Thinkific, Teachable, Skool and YouTube unlisted. We export MP4 files sized under each platform's upload limit, for example Kajabi's 4GB cap and Teachable's recommended 2GB at 1080p.

7. **Will you upload the course into my platform?**
(Answer depends on D6.) If yes: "Yes, if you give us access. We upload lessons, titles, thumbnails and files. We do not rebuild your platform or change your billing." If no: "We hand you every file labelled in lesson order, ready to drag in."

8. **Can you make the workbook too?**
Yes, one page per lesson: the action, a short checklist and space to write. It is designed in our own style and delivered as a PDF you can edit the text of.

9. **Can this be a lead magnet instead of a paid course?**
Yes, and that is what we recommend for most coaches. A free mini course in front of your main offer gets you email addresses and warmer calls. We can build the opt-in page and the booking page around it, and the welcome emails are a separate scope.

10. **What about client onboarding videos?**
We edit a short welcome series from your recordings: welcome, how the program works, where things live, the first win, how to get help. New clients watch it before the first call, so the call starts on real work.

11. **How much does it cost?**
The first 2 edits are free. A course or YouTube-to-course job is quoted on a free 15-minute call with a fixed price, a date and the exact number of lessons in writing before you pay. (Replace with the Sprint price once D1 is decided.) Monthly plans are $399 and $1,997 a month.

12. **How long does it take?**
It depends on how many lessons and how much raw footage. You get the date in writing before you pay. Short promo clips come back within 48 hours.

13. **What if I do not like an edit?**
Tell us what to change and we redo it, until you would publish it under your own name. A new brief or new footage after you approve counts as new work, and we say so before starting.

14. **Do I own the course?**
Yes. You keep every file we make, including the free edits. Your footage stays yours, and we do not reuse it for anyone else.

15. **Can you use videos from my podcast, webinars or live workshops?**
Yes, if the audio is clear and you have the rights to it. If a recording includes clients or students, you need their permission to put them in a course; we will flag every clip where someone else appears.

16. **I have hours of footage and no idea what is in it. Where do I start?**
With the audit. We list what is usable, what overlaps and what is missing, and propose a module map. You decide what gets built.

17. **Is this just a freelancer on Fiverr with a nicer page?**
No. One team plans the curriculum, edits the lessons, designs the workbook and can build the opt-in page and the clips that send people to it. You talk to Lakshya, the founder, on the calls.

18. **Can I start small?**
Yes. Send one lesson or one YouTube video and get 2 short edits back free, or start with the $299 Pilot to see 14 days of real work before any bigger job.

Notes: Q6 cites platform facts read today (Kajabi help centre: "The maximum file size for video uploads on any page is 4GB"; Teachable knowledge base: "our max file size for uploads is 20GB" with a 2GB recommended maximum, 1080p, 24 to 30 fps). Q4 and Q5 cite Guo, Kim and Rubin (2014). Link the paper, do not overstate it.

### 4.11 CTA copy
- Close heading: "Show us your library. Leave with the first three lessons."
- Body: "On a free 15-minute call Lakshya looks at your channel or folder and names the three lessons to build first, whether or not you hire us. Prefer to see the editing first? Send one video and get 2 edits back free."
- Buttons: "Book a free 15-minute call" (primary), "Get 2 free edits" (secondary).

---

## 5. Companion blog

### 5.1 Cannibalisation check (posts already live)
`course-video-editing-cost-2026`, `course-platform-video-specs-2026`, `course-editor-handoff-brief-template` (prune plan: merge into the cost post), `how-to-film-an-online-course-at-home`, `how-long-should-an-online-course-be`, `course-platform-pricing-compared-2026`, `cost-to-create-an-online-course-2026`, `course-launch-agency-cost-2026`, `lead-magnet-formats-for-coaches-ranked`. So a platform spec table and a generic course-editing cost table are already covered. The new post needs a different target query.

### 5.2 Angle
Target query: **"turn YouTube videos into a course"** (and "YouTube to course"). An asset post, `icp: coaches`, `service: video-editing`, `moneyPage: /coaches/video-editing` (or the new page once it exists), `postType: asset`. It answers how to choose, order and cut existing videos into a mini course, which free and paid routes exist, and what each costs in time or money. It sells by showing how much selection and re-cutting work there is, without "I", invented experience or client claims ("we" only for what was read, counted or calculated, per BLOG-ENGINE rule 8). The ask follows the service: video-editing gets the free sample.

### 5.3 Title options (60 characters or fewer)
1. Turn YouTube Videos Into a Course: 2026 Scoring Worksheet (57)
2. YouTube to Course in 2026: 4 Routes, Costs and a Worksheet (57)
3. How to Turn Your YouTube Videos Into a Mini Course (50)
4. YouTube Videos to Lead Magnet Course: The 2026 Method (52)

### 5.4 Outline
1. Answer first (BLUF): a 40 to 60 word answer, then the asset.
2. H2: How do you turn YouTube videos into a course? The 6-step method (pick one promise, score the library, choose 4 to 8, cut each to the teaching part, fill gaps with short bridge videos, add a workbook and package).
3. The asset (see 5.5) and a one-sentence cite block.
4. H2: Free or paid? Lead magnet versus paid mini course (YouTube Courses rules, gating, email capture).
5. H2: The 4 routes compared: YouTube Courses, an AI course tool, DIY on Kajabi/Thinkific/Teachable/Skool, hiring it out. Table with what each does and does not do and dated prices.
6. H2: What the research says about cutting old videos into lessons (Guo et al. Table 1, quoted, with the "chopped up" warning).
7. H2: What to cut from a YouTube video before it becomes a lesson (channel intros, subscribe asks, dated references, sponsor reads, tangents).
8. H2: Rights and permissions (only your own channel's videos; YouTube Courses rule: no videos from another channel; guests and clients on screen).
9. H2: How long it takes by hand (time per finished minute from sourced ranges, labelled as vendor estimates).
10. Link to the cost post and the spec post rather than repeating them.
11. One ask: the free 2 edits.
12. "Last checked: 6 December 2026." and the sources list.

### 5.5 The original asset
**YouTube-to-course scoring worksheet** (table plus a downloadable PDF later): one row per candidate video, columns for topic, step in the path (1 to 8), views, average view duration if known, still accurate (yes/no), audio quality (1 to 3), teaching minutes versus total minutes, overlaps with, keep / cut / re-record. Below it a worked example built on a fictional library clearly labelled as an example (no client), with the arithmetic of how 30 videos become 6 lessons and a gap list.

Second table (routes compared), every cell sourced and dated:
- YouTube Courses: free; "creators with access to advanced features"; at least 3 videos; no videos from another channel; up to 5 PDFs per video; no email capture.
- AI tool (Mini Course Generator): turns a link into a text course with screenshots and quizzes; playlist feature "in the works" (5 March 2026); no video editing.
- DIY on a platform: Kajabi 4GB per video, Teachable 20GB max and 2GB recommended; platform fees from the existing pricing post.
- Hire: Montagic "$25–40 per finished minute"; Contra upload "Starting at $897"; Heights setup "$497"; EchoPulse price only from `lib/pricing.ts` (and the Sprint only after D1 is in that file).

This passes the topic gate's information-gain test: none of the vendor guides read today (Podia 2020, Heights, Mini Course Generator, vidIQ, Thinkific) has a scoring worksheet or a dated four-route comparison.

### 5.6 Blog rules to watch
No "I"; no notice period; no client claims; competitors described neutrally and linked; one ask; every number sourced and opened on the day; Founder note only if Lakshya adds a dated `public: yes` note on this topic to `founder-notes.md` (a strong one would be his rule of thumb for which YouTube videos survive the cut).

---

## 6. Risks

1. **Weak buyer demand on the site.** Course posts have impressions and almost no clicks; the cluster map warns they attract learners, not buyers. Mitigation: target the lead-magnet buyer (coach with a high-ticket offer), test with outreach before building more course content, and measure booked calls from the page, not impressions.
2. **Pulls toward non-ICP buyers.** "YouTube to course" attracts hobby YouTubers and info-product sellers with small budgets. Mitigation: the page speaks to coaches, consultants and experts with an offer behind the course; "not for" list excludes people with no recorded material and people who want a course invented.
3. **Brand dilution.** Low if framed as video editing plus funnels for coaches (already sold); higher if it becomes "course production studio". Keep it under the coaches cluster, link from `/coaches/video-editing`, and keep Growth as the featured plan.
4. **Capacity.** Long-form editing is slow. Vendor estimates put it at 1 to 4 hours of editing per finished minute (Upwork rule of thumb, search snippet) or 4 to 6 hours for a 10-minute educational video (VidPros, search snippet). A 45-minute mini course could be 20 to 40 hours before workbook and packaging. For an owner-operated studio, cap the number of Sprints in flight and put the date in writing, never a generic turnaround.
5. **Proof gap.** No course client. Launching the page without a sample makes it the weakest page on the site. Build the own-material sample first.
6. **Rights.** Using a coach's videos with clients or guests on screen, or third-party footage, creates permission issues. Put a rights check in the audit and the scope.
7. **Scope creep.** Re-records, new lessons and late changes are where competitors charge $150 an hour. Our unlimited-revisions promise needs the existing caveat ("new brief or new footage counts as new work") written into every Sprint scope.
8. **Cannibalisation.** A new page targeting "course video editing" competes with `/coaches/video-editing` (meta title "Video Editing for Coaches and Course Creators"). Use the YouTube-to-course term for the new page and make `/coaches/video-editing` link to it.
9. **Cheap substitutes.** YouTube Courses (free) and AI tools will be what some buyers try first. The page and blog should name them neutrally and say what they do not do (edit video, build the opt-in path).
10. **Free-edit mismatch.** The free sample is short-form. A course buyer wants to see a lesson edited. Either accept that clips prove the editor (and say so) or decide D5.

**Page now or test first:** test first, for 4 to 6 weeks: build the own-material sample, decide D1 to D6, sell 3 founding Sprints through outreach and the free 2 edits, add one section and one FAQ to `/coaches/video-editing`. Ship the dedicated page and the companion blog once there is a sample to show and a price in `lib/pricing.ts`.

---

## Sources (opened 6 December 2026 unless noted)
- Montagic: https://www.montagic.com and https://clutch.co/profile/montagic
- course.co video editing: https://course.co/service/video-editing
- Contra Kajabi build: https://contra.com/s/NoLoBqZN-coursemembership-build
- Contra Kajabi launch package: https://contra.com/s/bYeel2gL-kajabi-digital-ecosystem-architecture-launch-package
- Heights Course Setup Service: https://www.heightsplatform.com/course-setup-service
- Heights, YouTube to paid course: https://heightsplatform.com/blog/turn-youtube-videos-into-paid-online-course
- Podia, YouTube tutorials to course (25 Sep 2020): https://podia.com/articles/turning-youtube-tutorials-into-online-course
- Awesomic educational editor: https://www.awesomic.com/hire/hire-an-educational-video-editor
- ShortVids coaches page: https://shortvids.co/usa-video-editing-services-coaches/
- YouTube Courses help: https://support.google.com/youtube/answer/15128409
- Kajabi max file size: https://help.kajabi.com/articles/products/courses/what-is-the-maximum-video-file-size
- Teachable content file types: https://intercom.help/teachableknowledgebase/en/articles/11682497-content-file-types
- Mini Course Generator (5 Mar 2026): https://minicoursegenerator.com/blog/turn-youtube-videos-into-courses-with-ai/
- Guo, Kim, Rubin (2014), How Video Production Affects Student Engagement: https://www.cs.rochester.edu/hci/pubs/pdfs/edX-MOOC-video-production-and-engagement_LAS-2014.pdf
- House Sparrow Films (claims mostly uncited; used only to locate the Guo study): https://housesparrowfilms.com/blogs/how-online-course-video-editing-improves-completion-rates-in-the-usa/
- Search snippets only (pages blocked): Upwork and Fiverr course-editor gigs, Mirasee survey, Udemy instructor forum, Xperiencify, Payhip, Upcoach, OptinMonster, Thinkific 2GB limit, beCreatives, VidPros.

Could not verify: Skool's native video upload size limit (Skool help says native hosting is included but publishes no cap in what was found); Thinkific's upload limit (support page returned 403); any Reddit thread (fetch blocked).
