# Sitewide copy audit: every page, one voice, fewer words

Auditor: Marcus Wells, conversion copy. Written 8 December 2026. Read-only: no code, content or account was touched.

**How I read the site.** Production build on http://localhost:3500, every route rendered with Playwright at 1440 px desktop and iPhone 14, full visible text and every heading and button label pulled per page. Strings traced back to the code where a fix needs a file (`lib/pricing.ts`, `lib/links.ts`, `lib/icpData.ts`, `lib/nicheServiceData.ts`, `lib/faqData.ts`, `lib/compareData.ts`, `components/Hero.tsx`, `components/Services.tsx`, `components/icp/ICPPage.tsx`, `app/**/page.tsx`). The /blog index was skipped as asked.

**What this builds on, and does not repeat.**
- `cro-copy.md` (Dana) has full, paste-ready rewrites for /free-audit, /youtube-video-editing and /coaches/course-video-editing. None of them has shipped yet: the live H1s are still the old ones. I add only what Dana did not cover on those three pages. Ship Dana's rewrites as written.
- `growth-priorities.md` (Maya) covers the proof strip under the homepage hero and on /pilot, asking the two clients for quotes, the dead-end success screens, the /book free-audit detour and photo, the long phone homepage, and the Working With God check. I agree with all of it and do not restate it. Where I touch the same page, I give the copy only.

**Rules every rewrite below follows.** No em or en dashes. Prices only from `lib/pricing.ts`. Proof only: MagicBNB 5.8 to 4,803 daily Google impressions; Whites and Brights over $3,400 saved by EchoPulse's estimate with the client; Lakshya's 6 years in marketing and 5 in SEO; Lakshya edited for 200+ Canadian real estate agents at a media company (that company's clients); founded 2025. No reply-time promise except the written audit report within 2 business days and the 48-hour short-form turnaround. No eyebrow labels. "Lakshya", never "he". Rewrites marked **CONFIRM** depend on a fact or a process only Lakshya can confirm.

**Good news first.** The site already does three things most agency sites never do, and they are the foundation of everything below: prices are published in full; every proof number carries its source, window and a "one client, not a typical result" line; and most service pages have an honest "who it is not for" block. A grep of every rendered page found zero em or en dashes, zero AI-slop words and no names that must stay private. Keep all of that.

---

## Part 0. Copy that is wrong today (fix before any rewrite)

These lines contradict `lib/pricing.ts` or the house rules. A buyer who spots one stops trusting the rest. All are S effort.

| Where | Current line | Problem | Fix |
|---|---|---|---|
| Home, services list (`components/Services.tsx` line 21) | "Blog Production ... Included from Growth, $1,997 a month" | Presence Engine includes 2 SEO blogs a month. | `Included from Presence Engine, $399 a month (2 a month). 12 a month on Growth.` |
| /founders value card (`lib/icpData.ts` line 425) | "Researched articles written to rank for your category, on the Growth plan." | Same error. | `Researched articles written to rank for your category: 2 a month on Presence Engine, 12 on Growth.` |
| /compare/ai-search-services, "Where EchoPulse fits" (`lib/compareData.ts` line 579) | "Growth, at $1,997 a month, adds sourced long-form blogs that answer what your buyers ask" | Presence already has 2 sourced blogs. | `Growth, at $1,997 a month, takes blogs from 2 to 12 a month and adds a month-one AI search audit and a weekly audit of the numbers.` |
| Blog: why-b2b-saas-content-gets-traffic-but-no-demos-2026 | "At EchoPulse Growth pricing of $1,997/mo covering twenty assets, cost per asset is $99.85." and "Growth is $1,997/mo, the twenty-asset tier" | Breaks the 4 December owner decision (never a per-piece price for Growth) and the count is out of date. | Delete both sentences. Replace with: `Growth is $1,997 a month: 12 SEO blogs a month, plus your content, website and AI search handled.` |
| Blog: how-much-does-a-personal-branding-agency-cost | "three-hour reply window inside every workday" | Reply-time promise, and stated for every plan. | Cut the clause. |
| Home hero stat strip (`components/Hero.tsx` line 28) | "3h / reply window every workday" | Reply-time promise in the first screen. | Replace with `Month to month / cancel when you want` **CONFIRM wording against the 14-day notice**, or simply `You keep / every file we make`. |
| Home pricing intro, /services timeline, home "How it works", founder card, FAQ "Where is the team based" | "The terms on every plan: replies within 3 hours in the workday", "Reply in under 3 hours", "reply within 3 hours in the workday" | Reply-time promise; the context skill says it is a Presence Engine promise only, never Growth. | Remove from every place except, if Lakshya confirms, the Presence Engine card itself. Pricing intro becomes: `On every plan: 48-hour turnaround on short-form edits, work re-done until you would ship it under your own name, and you keep everything made.` |
| /coaches/linkedin-ghostwriting and /founders/linkedin-ghostwriting hero (`lib/nicheServiceData.ts` lines 553, 759) | "with each draft back within 48 hours" | The 48-hour promise covers short-form video edits only. | `...from a recorded onboarding interview, and nothing is posted until you approve it.` |
| /real-estate FAQ (`lib/icpData.ts` line 322) and /real-estate/video-editing | "we will confirm whether 24 hours is possible that week ... Rush carries a 30 percent surcharge and is arranged with us directly, not through the order page." | A price that is not in `lib/pricing.ts`, a third turnaround promise, and an "order page" that does not exist. | `Standard is 48 hours for a short-form reel, counted from when we have the footage. A listing that goes live on a Saturday is part of the plan, not an exception. If one cannot wait, say so on your weekly call and Lakshya will tell you straight what is possible that week.` **CONFIRM** rush policy with Lakshya before any price returns. |
| /faq "Is EchoPulse Media legit?" (`lib/faqData.ts` line 149) | The sentence that denies the old directory figures, by repeating them word for word, and the brokerage names | Repeats the banned figures on our own site, which is how they get re-quoted by AI tools. Also says "three published client case studies" while /case-studies lists four plus a founder story. | `EchoPulse Media is a small studio founded in 2025 by Lakshya Soni in Bhopal, India, with Shaurya on design and a small delivery team. Its published case studies name the client and link the source: MagicBNB (5.8 to 4,803 daily Google impressions, with the Search Console export) and Whites and Brights (over $3,400 saved, by EchoPulse's estimate with the client). There are no customer reviews yet, and the site says so rather than inventing any. If a directory lists other figures, they did not come from EchoPulse. The 2 free edits are the cheapest way to check the work yourself.` |
| /pricing (`app/pricing/page.tsx` line 576) | "Three plans. Growth covers every channel." then "Each plan starts with what changes for your business" | Four priced options sit right above it, and the cards do not start with "what changes". | `Pick by how much you want handled.` Sub: `Pilot to see the work. Presence Engine to show up every week. Growth to have content, website and search run for you.` |
| /about and home section "Eight services" (`app/about/page.tsx` line 307) | "Eight services, one team" above a list of nine | Count is wrong. | `Nine services, one team` on /about; on home, `Every service, one team that does the work.` |
| /what-is-echopulse-media | "Three case studies you can check"; "Taking on new clients as of 20 November 2026"; "Who it serves: Founders and businesses of every kind" | Count disagrees with /case-studies; a stale date reads as abandoned; "every kind" is the opposite of positioning. | `Case studies you can check`; drop the status row or tie it to the build date; `Who it serves: founders, business owners, coaches, consultants and real estate agents`. |
| /about "How the studio got here" (`app/about/page.tsx` line 74) | "Then marketing lead at a Canadian SaaS company" | Not in the verified fact list. | **CONFIRM** or cut. If cut, use: `6 years in marketing, 5 in SEO. Before EchoPulse, Lakshya edited listing tours, agent videos and ads for 200+ Canadian real estate agents at a media company (those were that company's clients).` |
| /business-owners stat block (`lib/icpData.ts` lines 843, 865, 893) | "14.6% close rate on SEO-sourced leads vs 1-2% for cold outreach, HubSpot research", "~3x the leads ... Content Marketing Institute", "~60% lower cost per lead", "Content-sourced leads close at multiples of cold ones" | No year, no link, and these figures are widely misattributed in marketing blogs. A site whose whole trust story is "every number is checkable" cannot carry them. | Delete the three stats and the "close at multiples" clause. See the /business-owners rewrite. |
| /real-estate stat block | "73% of homeowners are more likely to list with an agent who uses video, NAR Profile of Home Buyers and Sellers, 2025" | This figure circulates from much older material. | **CONFIRM** it is in the 2025 NAR report with a page number, or cut it. Keep the "48 hr turnaround" stat, which is ours. |

---

## Part 1. Page by page

Impact means effect on a visitor understanding, trusting and taking the next step. Effort: S under 2 hours, M under a day, L more.

### / (home)

**Keep.**
- H1 "You run the business. We run the content." Simple, concrete, and it names the trade the buyer wants (Made to Stick: simple and concrete).
- The founder letter, especially "From the editing desk I saw what the clients could not: what they paid, and what was sent." It is a real story with a villain, and it is the only place the site sounds like a person (Sugarman: the slippery slide starts with a story).
- The close: "See the work first. Two edits, free. Then decide." Three beats, one ask.
- Honest FAQ answers: "Can a content agency guarantee leads or sales? No..." and "If you publish two videos a month and enjoy managing it, hire a freelancer."

**Wrong.**
- First phone screen offers six ways out: "Book a free 15-minute call", "Get 2 free edits", "Services", "Our Work", "Pricing", "See what ChatGPT says about your business: free audit". Three of those repeat the nav.
- Stat strip "3h reply window every workday" (see Part 0).
- "A growth partner, not another vendor." Every agency says this. It tells the reader nothing they can check.
- "Built for people who have a business to run." lists "DTC & E-Commerce", which is not the ICP, and leaves out consultants, who are.
- "Eight services. One team that does the work." plus "Blog Production ... Included from Growth" (Part 0).
- FAQ: "That is an honest answer, not a pitch." and "we would rather start there than with a pitch." Saying you are not pitching is a pitch.
- The pricing section repeats the full plan cards, then /pricing repeats them again. On a 19-screen phone page this is the biggest block of words.

**Rewrite.**
- H1: keep.
- Sub: `We turn the calls, talks and phone clips you already have into weekly videos, posts and blogs, post them for you, and keep your site found on Google and in AI answers. From $399 a month, month to month.`
- Buttons: primary `Get 2 free edits`; secondary `Book a free 15-minute call`. Under them, one line: `Send footage you already have. 2 edited videos back within 48 hours. You keep the files.`
- Remove the three repeated nav links and the free audit link from the hero. Put the free audit link in the services block next to SEO and AI Search, where the intent matches.
- Stat strip: `5.8 to 4,803 / MagicBNB daily Google impressions` (on phones too, per Maya's item 1) · `48h / short-form edits back` · `$299 / 14-day Pilot, you keep everything` · `2 / free edits to judge us first`.
- Founder section head: `You talk to the person doing the work.` Sub under the name: `Lakshya Soni, founder. 6 years in marketing, 5 in SEO. Edits, writes and builds.`
- Audience head: `Built for people who sell on trust.` Cards: Real estate agents, Founders and operators, Coaches and consultants, Business owners. Move DTC to a text link: `Selling products online? See DTC.`
- Services head: `Every service, one team that does the work.`
- Pricing section: show only the four price tiles (Free, $299, $399/mo, $1,997/mo) with one line each and `See what each plan includes` linking to /pricing. One line per tile:
  - Free: `2 edited videos from your footage, back in 48 hours.`
  - Pilot $299: `14 days of real work: 6 videos, 2 posts, 1 blog, a 30-day plan.`
  - Presence Engine $399/mo: `Videos, posts, 2 blogs a month and posting, every week.`
  - Growth $1,997/mo: `Content, website, SEO and AI search, all handled.`
- FAQ line fixes: cut "That is an honest answer, not a pitch." Replace "so we would rather start there than with a pitch" with `so it is the best place to start.`

**Why.** One primary action per screen (Hick's law); a sub that names inputs, outputs and price answers "what is it, is it for me, what does it cost" in one read (Wiebe: clarity over cleverness); and the founder line turns a slogan into a checkable claim (Hopkins: specifics are believed).

**Impact H. Effort M** (hero and section copy S; collapsing the pricing block M).

---

### /services

**Keep.** "What does EchoPulse Media do?" paragraph (the clearest single description on the site); the three groups (Content, Website and search, Systems); the Whites and Brights disclosure about Shaurya's directorship (rare honesty that earns trust); "Not sure which you need? Tell Lakshya what you sell and who buys it. In 15 minutes you will know which service to start with and what it costs."

**Wrong.**
- H1 "Done-for-you content, marketing and software" is a category list, not a promise.
- The hero sends the visitor three ways: the call, "Get a free audit of your online presence" inside the sub, and the plan blocks.
- Three different $299 front doors appear with no explanation: Pilot, "Automation Audit, $299", "Build Blueprint, $299". A buyer wonders whether these are the same thing.
- 23 phone screens. Plans appear twice (the "Two ways to start" block and the full plan cards).

**Rewrite.**
- H1: `Everything a growing business needs to be seen and chosen, done for you.`
- Sub: `Videos, posts and blogs made from what you already know. A website that turns visitors into calls. Search work so Google and AI tools name you. Automations and software when you outgrow spreadsheets. You work with Lakshya, the founder.`
- Delete the free audit link from the sub.
- Replace "Two ways to start" with `One way to start, whatever you need`: `Content and search: the $299 Pilot. Automations: the $299 Automation Audit. Software: the $299 Build Blueprint. Same price, same idea: 14 days of real work before any bigger commitment.` **CONFIRM** the 14-day window for the Audit and Blueprint against the Terms.
- Cut the full plan cards on this page; link to /pricing.

**Why.** Naming the job, not the department, is what makes a hub page useful (Dunford: lead with the value, not the category), and explaining the three $299 doors removes a confusion that stops clicks.

**Impact M. Effort S.**

---

### /services/[slug] (all nine, shared template)

**Keep.** "Who it is not for" on every page. Lines like "You want engagement pods, bought followers or automated comments. We do not do them." and "New creative cannot fix an offer people do not want." are the best objection copy on the site (Cialdini: arguing against your own interest builds credibility). Keep "The difference, line by line" with its "what to check" column.

**Wrong.**
- Every H1 is a keyword label with no promise and no sub line: "Video editing services for founders, coaches and real estate agents", "SEO blog writing for founders, coaches and business owners", and so on.
- /services/video-editing: the title tag promises "2 Free Edits in 48 Hours" but the hero button is "Book a free 15-minute call". The ad and the landing page disagree (message match).
- /services/personal-branding title: "Personal Branding Services for Founders". The page is also for coaches, consultants and owners.
- /services/video-editing proof block uses "8,009 accounts reached by Reels in 90 days". It is on the site, but it is not on the verified list for this audit. **CONFIRM** it with the export, or drop it here and keep the MagicBNB impressions line.

**Rewrite (keep each H1 for SEO, add the sub line and fix the button).**

| Page | Sub line under the H1 | Primary button |
|---|---|---|
| video-editing | `Send raw footage from your phone, a call or a podcast. Get short videos back within 48 hours with hooks, captions and music done. Judge the first 2 free.` | `Get 2 free edits` |
| linkedin-ghostwriting | `One recorded call a month becomes posts and carousels in your own words. You approve every one, then we post it.` | `Book a free 15-minute call` |
| blog-production | `Long articles that answer what your buyers type into Google and ask ChatGPT. Every statistic links to its source, and a person edits every draft. 2 a month on Presence Engine, 12 on Growth.` | `Book a free 15-minute call` |
| seo-aeo | `When buyers ask Google or ChatGPT who to hire, your name should come up. We fix the pages, structured data and Google profile, and publish the answers your buyers look for.` | `Check what AI says about me` (to /free-audit) |
| personal-branding | `When people look you up, they find one clear story: your videos, your posts and a site that matches. Planned with you every week, posted for you.` | `Book a free 15-minute call` |
| ad-creatives | `New static and video ads every month, made from your own content, so your budget is not spent on ads people have stopped seeing. Included in Growth when you run ads.` | `Book a free 15-minute call` |
| websites-funnels | `A site where every page leads to one next step, written and built together, tested on real phones. You own the code and the domain.` | `Book a free 15-minute call` |
| automations | `Every enquiry gets a reply and a follow-up, even on your busiest day. Starts with a $299 Automation Audit, then a fixed-price build in writing.` | `Book a free 15-minute call` |
| apps-software | `Software shaped around how your business already runs. Written scope, fixed price and delivery date before you pay. The code is yours.` | `Book a free 15-minute call` |

- Title tag for personal-branding: `Personal Branding Services for Founders and Owners | EchoPulse`.

**Why.** The H1 earns the search click; the sub line earns the scroll. The sub states input, output and the first step, which is the whole job of a hero (Schwartz: match the reader's awareness; these readers are solution-aware and want specifics).

**Impact H. Effort S.**

---

### /[icp]: /founders, /coaches, /real-estate, /business-owners (shared template)

**Keep.** The three-step strip in the hero ("You record once / We edit and write / We post it"). The plain capsule paragraph ("What EchoPulse Media does for..."). The pricing block with per-ICP scope lines. On /real-estate, the section "Edited for 200+ Canadian real estate agents before EchoPulse" with the line "Those were that company's clients, not EchoPulse clients." That is the strongest relevant proof any ICP page has.

**Wrong, on all four.**
- Hero proof chip "Founder reviews every piece" sits under a page that says "You work with Lakshya directly". Use the name.
- A third hero link to the free audit ("What ChatGPT says about your company: free audit"), next to the call and the free edits. Three asks in the first screen.
- "What you get, and what it is for" cards promise things no plan includes. /founders: "Never leak an inbound lead: DM and CRM automations route every reply..." and "Scale what already works: ...recut into static and video ads". /coaches: "A complete lead-magnet funnel" and "Email and DM nurture sequences". /business-owners: "Every form fill, DM, and call gets captured and routed automatically." Automations are scoped on a call, ads are Growth only, funnels are Growth or Custom. A buyer on $399 will expect them.
- Each page carries an essay section with third-party stats ("Your name is the one asset a competitor cannot copy", "People do not buy the program", "Sellers are not comparing houses", "The best client is the one who found you first"). Good writing, but it is 3 to 4 phone screens of talking before the price, and the founder asked for less talking.

**Wrong, page by page.**
- /founders H1 "Done-for-you content for founders, found on Google and AI." Two ideas, neither concrete.
- /coaches: no word for consultants in the H1 or sub; no answer to "can you use my client calls?" (confidentiality).
- /real-estate sub "Shoot on your phone, or we direct the shoot." Filming on location is not included (/pricing "What is not included"). "We direct the shoot" reads as a crew.
- /business-owners H1 "Content for service businesses, found on Google and AI." Generic; the closing line "prospects arrive already trusting you and negotiate like it" is a promise we cannot check.

**Rewrite.**

/founders
- H1: `You talk once a week. We turn it into your content.`
- Sub: `Lakshya's team edits your clips, writes your LinkedIn posts and blogs in your voice, posts what you approve, and keeps your site found on Google and in AI answers. From $399 a month, month to month.`
- Chips: `Short-form back in 48 hours` · `Month to month` · `Lakshya signs off every piece`
- Value card heads (keep four, cut the two that are not in a plan or label them):
  - `Be there when buyers research you` (LinkedIn posts)
  - `Arrive at the first call already known` (short video)
  - `Get found when they search your space` (2 blogs a month on Presence, 12 on Growth)
  - `Spend about 2 hours a month, not 20` (the weekly call and approvals)
  - If kept: `On Growth: ads made from your best posts`, and `Scoped on a call: automations so no reply goes cold`.
- Essay section: replace with one block. Head `Your name is the one thing a competitor cannot copy.` Body: `Buyers check the founder before they reply. We make sure there is something worth finding, and you do not have to make it.` Keep one Edelman stat if you must; cut the other three.

/coaches
- H1: keep "Content for coaches, cut from your sessions." Change to `Content for coaches and consultants, cut from your sessions.`
- Sub: `Send a workshop, a talk or a client call you have permission to share. We turn it into short videos, posts and blogs, post them, and get you found on Google and in AI answers.`
- New FAQ, near the top: `Can you use my client calls?` / `Only the ones you choose and have permission to share. Most coaches send workshops, webinars and solo teaching instead. Nothing is posted until you approve it.`
- Value cards: label "lead-magnet funnel" and "nurture sequences" as `On Growth` or `Scoped on a call`, or cut.

/real-estate
- H1: keep.
- Sub: `Shoot on your phone with our shot list. We edit listing reels and agent videos in 48 hours, post them, and keep your site and Google profile current so sellers find you.`
- Add under the buttons: `Lakshya edited for 200+ Canadian agents at a real estate media company before starting EchoPulse.`
- Chips: `Listing reels back in 48 hours` · `Month to month` · `Lakshya signs off every reel`

/business-owners
- H1: `Your customers search before they call. Make sure they find you.`
- Sub: `Short videos from your job and shop footage, posts, 2 SEO blogs a month, and your website and Google profile kept current. Posted for you. From $399 a month, month to month.`
- Stat block: delete the three third-party stats (Part 0). Replace the section with: head `The best customer is the one who found you first.` Body: `Referrals arrive already sold. Search and content bring you more people like that, and they keep working after the month ends.`

**Why.** Each H1 now names what the buyer does and what they get (Bly: the headline must state the benefit); removing promises that no plan delivers prevents the worst kind of churn, the buyer who feels misled in month one (Hopkins: never claim what you cannot deliver); cutting the essays respects the founder's "less talking" and moves the price up the page.

**Impact H. Effort M.**

---

### /[icp]/[service] (12 niche pages, shared template)

**Keep.** The one-sentence capsule under the H1 (e.g. "EchoPulse edits a real estate agent's phone footage into listing reels, agent talking-head clips and market update shorts, each back within 48 hours."). The price ladder table per ICP. The "When this is not a fit" block. /business-owners/websites-funnels "The two published site rebuilds" is honest framing: "the study says the site alone does not explain it".

**Wrong.**
- Template leaks on non-video pages. /business-owners/websites-funnels and /real-estate/websites-funnels show the chips "48-hour turnaround on short-form edits" and "You answer our questions", the line "Want to judge our editing first? Get 2 free edits", and the section head "From first clip to monthly plan". A website buyer gets a video pitch.
- An eyebrow above every H1 that repeats it word for word: "VIDEO EDITING FOR REAL ESTATE AGENTS" over "Video editing for real estate agents". Also eyebrows like "BE HONEST WITH ME", "WHAT IT COSTS", "PROOF".
- LinkedIn pages: "each draft back within 48 hours" (Part 0).
- Websites pages state "$599" for the Working With God build. That figure is not in `lib/pricing.ts`; Maya already flagged the case study for confirmation.

**Rewrite.**
- Remove every eyebrow on these pages.
- Websites pages, chips: `Copy and design built together` · `Tested on real phones` · `You own the code and the domain`. Secondary line: `Not ready to talk? See the two published rebuilds.` linking to the proof section. Section head: `From first look to a site that books calls`.
- LinkedIn pages, chips: `Written from your own words` · `Nothing posts until you approve it` · `Month to month`.
- Video pages: keep "Get 2 free edits" as the primary button (already right on /real-estate/video-editing and /founders/video-editing).

**Why.** A page that talks about the wrong service tells the visitor nobody read it (message match); the button and chips must match the job the visitor came for.

**Impact M. Effort S** (a per-template chip set and secondary line).

---

### /pricing

**Keep.** "We make your videos, posts, blogs, ads and website for you, every month." Prices in full, the comparison table, "What is not included" (every line, especially "We never hold or mark up ad money" and "Replying to comments and DMs on your behalf is not in any plan"), "How billing works", "Which plan fits your business", and the line "Growth takes blogs from 2 to 12 a month, and is the only plan with ad creative, long-form video and a full website rebuild."

**Wrong.**
- H1 "EchoPulse Media pricing. Every plan, what it costs, what you get." Fine for SEO, but no reason to pick.
- "Three plans. Growth covers every channel." (Part 0).
- The Growth card stat "22 videos a month" adds 10 edits, 10 clips and 2 long-form edits into one number. It overstates, and it sits next to the owner's rule against piece counts for Growth.
- The jump from $399 to $1,997 is five times, and nothing on the page tells a $399 buyer when they would need Growth.
- Nothing answers the loudest silent question: "How is $399 for 8 to 9 videos, 8 posts, 2 blogs and posting possible when your own guide says agencies charge $2,000 and up?" A price that looks too low is an objection, not a selling point, until it is explained.

**Rewrite.**
- H1: keep for SEO. Sub: `Every price is on this page, in US dollars, the same everywhere. Start free, try 14 days for $299, then go month to month or stop.`
- Plan section head: `Pick by how much you want handled.` (Part 0.)
- Growth stat tiles: `12 / SEO blogs a month` · `20 / social posts a month` · `10 + 10 + 2 / edits, clips, long-form` · `1 / call a week`.
- Add under the cards, one line: `Choose Presence Engine if you want to show up every week. Choose Growth when search and your website matter as much as social, or you run ads.`
- New FAQ, first in the list: `Why is the Presence Engine only $399?` / `Three reasons. We are a small team based in Bhopal, India, with no account managers and no office in a big city. The scope is fixed and written down, so nothing is padded. And the work starts from footage and calls you already have, so there is no crew to pay. The price is the same for every client, and you can judge the work free before you pay anything.`

**Why.** Explaining a low price turns suspicion into a reason to believe (Cialdini: a "because" lifts compliance; Hormozi: the offer must be believable to be valuable).

**Impact H. Effort S.**

---

### /pilot

**Keep.** H1 "The $299 Pilot: 14 days of real work on your brand". The scope list. "Content audit + 30-day plan at the end, so you know what to do next with or without us." "Stop, or go month to month".

**Wrong.**
- The only paid entry step on the site has no buy button. Both buttons say "Book a free 15-minute call", and the close says "Book a free 15-minute call to start the Pilot." `lib/links.ts` already holds `PILOT_CTA_LABEL = 'Start the $299 Pilot'` for exactly this, and `PlanIntakeModal` already opens with a plan selected.
- The same seven-line scope list appears three times: the price card, "Brief first, work next, plan last", and the first FAQ answer.
- Sub: "A one-off, 14-day trial of EchoPulse Media for founders, coaches, real estate agents and business owners who want to see real work on their brand before any monthly plan." 33 words that repeat the H1.
- Uppercase labels "PILOT, ONE-OFF, 14 DAYS", "WHAT YOU GET", "HOW THE 14 DAYS GO", "WHAT HAPPENS AFTER" are eyebrows.
- No proof on the page (Maya, item 1).

**Rewrite (the no-brainer version the founder asked for).**
- H1: `$299. 14 days. Real work on your brand, then you decide.`
- Sub: `6 short videos, 2 posts, 1 sourced blog and a 30-day plan, made from footage you already have. One payment. You keep everything, even if you stop.`
- Primary button: `Start the $299 Pilot` (opens `PlanIntakeModal` with pilot selected). Microcopy: `A short intake, then a 15-minute call with Lakshya before work starts.` **CONFIRM** that payment happens after the call, as /pricing step 3 implies; if so, add `You pay after the call.`
- Secondary: `Not sure yet? Get 2 free edits first.`
- The stack, shown once, as a list with day markers:
  - `Day 1: a 60-minute strategy session, recorded, and your brand brief`
  - `Days 2 to 12: 6 short-form edits, each back in 48 hours, re-done until you would post them`
  - `2 static or carousel posts, captions ready`
  - `1 long-form SEO blog, 1,500 words, sourced`
  - `Day 14: a content audit and a 30-day plan you can run with or without us`
  **CONFIRM** the day markers match how a Pilot really runs; if not, drop the days and keep the list.
- Delete the "Brief first, work next, plan last" section (it repeats the list) and shorten the first FAQ answer to: `Everything in the list above, for one payment of $299.`
- Section head for what comes after: `After day 14: stop, or keep going.`
- Close head: `See real work on your brand in 14 days.` Button: `Start the $299 Pilot`.

**Why.** Price, time, deliverables and risk reversal in the first two lines is the shape of a no-brainer offer (Hormozi: dream outcome, time, effort and risk, all visible); and a label that matches the next screen keeps the click honest (the `lib/links.ts` rule itself).

**Impact H. Effort S.**

---

### /free-edits

**Keep.** The whole page. Short, one job, one form. "Send raw footage. Get 2 edited videos back within 48 hours." "You keep the files whether or not you hire us." "We save your details at this step so we can follow up if you get stuck." (honest).

**Wrong.**
- H1 "Get 2 free edits" is a button label, not a promise.
- "FREE SAMPLE" eyebrow.
- No sign of who edits. A stranger is about to upload footage to a studio they have never heard of.

**Rewrite.**
- H1: `Send a clip. Get 2 edited videos back in 48 hours.`
- Sub: `Free, from footage you already have: a talk, a podcast, a listing tour or a job-site clip. Captions, hooks, pacing and music done. You keep the files either way.`
- One line above the form: `Lakshya reviews both edits before they reach you.` **CONFIRM** this is true for every free sample.
- Remove the eyebrow.
- Success screen copy: see Maya's item 3; button `Book a free 15-minute call`, line `While we edit, want 15 minutes with Lakshya on what to post next?`

**Why.** The headline should be the outcome, not the instruction (Caples: the headline sells the reward); a named reviewer reduces the risk of handing footage to a stranger.

**Impact M. Effort S.**

---

### /book

**Keep.** "Pick a time below. You get a calendar invite and a video link straight away." The three-step "what happens on the call". "If we are not, he will tell you so" (keep the idea, fix the pronoun). "Nothing to prepare."

**Wrong.**
- "He looks at your site and your last few posts before the call and tells you the first three things he would fix." and "he will tell you so". House style is "Lakshya".
- The meta description also says "Tell him how your business runs".
- "Before you book: Is it really free? Yes. 15 minutes" repeats the H1.
- Free audit detour above the calendar (Maya, item 6).

**Rewrite.**
- Sub: `15 minutes with Lakshya Soni, founder of EchoPulse Media. You leave with the first three things to fix on your site and your posts, whether or not you hire us.`
- Step 2: `Lakshya looks at your site and your last few posts before the call, then tells you the first three things to fix.`
- Step 3: `If we are a fit, the simplest way to start. If we are not, Lakshya will say so.`
- Meta: `Book a free 15-minute call with Lakshya Soni, founder of EchoPulse Media. Tell Lakshya how your business runs and get the first three things to fix.`
- Replace the "Is it really free?" item with: `Is this a sales call?` / `It is a working call. You get the first three fixes either way. If a plan fits, Lakshya will tell you which one and what it costs, and you decide later.`

**Why.** The page that converts should promise a takeaway, not just a meeting (Wiebe: sell the outcome of the click), and the sales-call worry is the main reason people do not book.

**Impact M. Effort S.**

---

### /work

**Keep.** The grid itself and the filters. Real edits are the best proof EchoPulse has for video buyers.

**Wrong.**
- H1 "48 video edits by EchoPulse Media" counts, but does not tell the visitor why to watch.
- "Want edits like these? Free 15-minute call. Your first 2 edits are free." The button is "Book a call", so the line offers two things and the button one.
- Tiles are labelled by format only ("Founder Reel", "Listing Reel"), 13 times "YouTube" at the top. No tile says what the edit did or whose it was.

**Rewrite.**
- H1: `Real edits, from real footage.`
- Sub: `Filter by your kind of business. Press any video to watch it with sound.`
- CTA line: `Want this on your footage? Send a clip and get 2 edits back in 48 hours, free.` Button: `Get 2 free edits`.
- Tile labels: add the source footage type, e.g. `Founder Reel: from a phone clip`, `Podcast Clip: from a 60-minute episode`, only where true. **CONFIRM** per tile.

**Why.** On a portfolio page the visitor's question is "would mine look like this?", so the CTA should be the free edits on their own footage (Ogilvy: give the reader a reason to act now, and make it easy).

**Impact M. Effort S.**

---

### /case-studies and each case study

**Keep.** The standard: "The client is named and linked", "Every claim is checkable, or it is not made", "The metrics that went the wrong way are printed too". "What is still not working?" on MagicBNB: "A case study that reports only wins is an advertisement." The founder story's labelling ("Founder background, not a client result").

**Wrong.**
- Hub H1 "Client results, with the receipts." Strong, keep. But the sub "Work for real businesses, named with their consent." does not say what the results are.
- MagicBNB H1 "5.8 impressions a day to 4,803 in seven months." Good. It is fine as is.
- Whites and Brights operating system H1 "One operating system for every outlet." The result ($3,400+ saved) first appears around one third of the way down a 65-screen phone page.
- Whites and Brights app H1 "Book a pickup in a tap. The store already knows." Clever, but the reader is a business owner, not the laundry's customer.
- Working With God: see Maya item 8. Until Lakshya confirms, do not add it to any new page.
- Case study CTAs: "Tell Lakshya how your business runs today; he will tell you what he would build first." Pronoun.
- Eyebrows "CASE STUDY / MAGICBNB" above every H1.

**Rewrite.**
- Hub sub: `Two businesses, what we did, and the numbers with their source: MagicBNB went from 5.8 to 4,803 daily Google impressions. Whites and Brights saved over $3,400 by our estimate with the client.`
- Whites and Brights OS H1: `One system for every outlet, and over $3,400 saved.` Sub: `By EchoPulse's estimate with the client. Counter billing, orders, delivery, reports and a head-office view, built for a laundry chain in Patna, with an assistant that answers staff in Hindi, Hinglish or English.`
- Whites and Brights app H1: `A customer app wired into the store, live on Google Play.` Sub: keep.
- CTA microcopy: `Tell Lakshya how your business runs today. Lakshya will tell you what to build first.`
- Remove the eyebrows.

**Why.** Lead with the number the reader came for (Caples: the headline that carries news wins), and write for the buyer of the work, not the user of the product.

**Impact M. Effort S.**

---

### /about

**Keep.** H1 "We are the content team you would have hired, if you had time to hire one." It is the best line on the site after the home H1: it names the buyer's real situation. Keep "Founders were managing five vendors... The founder becomes the project manager for their own marketing, which is the exact job they were trying to outsource."

**Wrong.**
- None of the verified founder facts are in the hero: 6 years in marketing, 5 in SEO, 200+ agents, founded 2025. Instead: "Years cutting video across formats".
- "Then marketing lead at a Canadian SaaS company" (Part 0, CONFIRM).
- "Senior review on every deliverable" is vaguer than the truth: Lakshya reviews it.
- "Eight services, one team" over nine names.
- The facts table omits India from Markets while /what-is says clients are in India.
- Eyebrows: "THE FOUNDER", "THE STORY", "BEFORE ECHOPULSE", "THE TEAM", "THE SHORT VERSION", "WHAT WE DO".

**Rewrite.**
- Sub: `EchoPulse Media was founded in 2025 by Lakshya Soni in Bhopal, India. Lakshya has 6 years in marketing and 5 in SEO, and edits, writes and builds the work. You record; we handle the videos, posts, blogs, ads and the website they point to. One team, one bill.`
- "Before EchoPulse" card: `Lakshya edited listing tours, agent videos and ads for 200+ Canadian real estate agents at a media company (those were that company's clients). Then 6 years in marketing, 5 of them in SEO, and enough code to build this site and every client site in-house.` **CONFIRM** the code line.
- Replace "Senior review on every deliverable" with `Lakshya reviews every deliverable before you see it.`
- Markets row: `United States, United Kingdom, Canada, Australia, Western Europe and India`.

**Why.** Specific credentials beat adjectives (Hopkins), and only verified ones survive a skeptical buyer's check.

**Impact M. Effort S.**

---

### /about/lakshya-soni

**Keep.** The facts table, "Not to be confused with", the monthly MagicBNB table and the honest caveats ("Impressions are not clicks: the click-through rate was 0.44 percent"). This is entity copy for Google and AI tools and it is well built.

**Wrong.**
- Third person "he" throughout: "He is an engineer and developer", "What he does himself", "What his writing did for MagicBNB", "Through EchoPulse he runs social content".
- "6 years in marketing" and "5 in SEO" appear nowhere on the page about the person.
- "What his writing did for MagicBNB" credits the writing, then the caveat says the result came from the whole system. The head and the caveat fight.

**Rewrite.**
- Intro: `Lakshya Soni is the founder and owner of EchoPulse Media, founded in 2025 in Bhopal, India. Lakshya has 6 years in marketing and 5 in SEO, and is an engineer who also edits video and writes, so one person builds the site, cuts the videos and writes the articles.`
- Table row labels: `What Lakshya does`, `Writing for MagicBNB`.
- Section heads: `What the MagicBNB work did`, `Growing social accounts`, `What Lakshya writes about`.
- Body: replace each "he" with "Lakshya" or restructure ("Through EchoPulse, Lakshya runs social content for clients...").

**Why.** Name repetition is the point of an entity page (it teaches search engines and AI who this is), and the house rule asks for it.

**Impact L. Effort S.**

---

### /what-is-echopulse-media

**Keep.** "Not to be confused with" list; the legal form row; "How to verify EchoPulse Media"; "Who it is not for" ("A one-off logo or a single graphic", "Guaranteed leads, rankings or revenue").

**Wrong.**
- "Who it serves: Founders and businesses of every kind" and the section head "Founders and businesses of every kind". Positioning by refusal to choose.
- "Three case studies you can check" and "Taking on new clients as of 20 November 2026" (Part 0).
- "How to start: Free digital presence audit, 2 free edits or the $299 Pilot" lists three free and paid doors with no guide to which.
- 35 phone screens. It is a reference page, so length is fine, but the first screen needs the one-line answer and one action.

**Rewrite.**
- First line under the H1: `EchoPulse Media is a done-for-you content, website and search studio for founders, business owners, coaches, consultants and real estate agents, founded in 2025 by Lakshya Soni in Bhopal, India.`
- Key facts, Who it serves: `Founders, business owners, coaches, consultants and real estate agents`.
- How to start: `Video first: 2 free edits. Search and website first: the free audit. Ready for real work: the $299 Pilot. Then monthly plans from $399.`
- Section head: `Who we work with` instead of "Founders and businesses of every kind".

**Why.** AI tools quote this page; it must state the category and the buyer in one sentence (Dunford: say what you are and who it is for before anything else).

**Impact M. Effort S.**

---

### /faq

**Keep.** Grouping by topic; the honest answers ("We cannot say which agency is best, and we do not claim to be"); the per-video maths for real estate ("under $50 a video").

**Wrong.**
- "Is EchoPulse Media legit?" (Part 0).
- "That is an honest answer, not a pitch." and "we would rather start there than with a pitch."
- "Where is the team based..." promises "Replies come within 3 hours in the workday".
- No answer to "Why is it so cheap?", "Who edits my videos?", "Do you need my passwords?", "Can you use my client calls?", "What happens to my site if I cancel?".

**Rewrite (new entries).**
- `Who actually edits my videos?` / `Lakshya's team edits, and Lakshya reviews every piece before you see it. On the free edits and the Pilot you see the same standard you would get every month.` **CONFIRM**.
- `What happens to my website and files if I cancel?` / `You keep everything we made: videos, posts, blogs and the site. The code and the domain are yours.` **CONFIRM** site handover on Presence tune-ups.
- `Do you need my passwords?` / `For posting, we use the access your platforms provide for a team member or scheduler, so you never share your main password.` **CONFIRM** process.
- Plus `Why is the Presence Engine only $399?` (from /pricing) and `Can you use my client calls?` (from /coaches).
- Team-hours answer, last two sentences: `Our working day overlaps with UK and Western European mornings and US East Coast mornings. If you need someone in your own time zone at 5pm on a Friday, say so on the call and we will tell you honestly whether we are the right fit.`

**Why.** An FAQ is where unspoken objections go to die; each new entry answers a question a buyer has but will not ask on a first call (Bly: anticipate the objection, answer it in the copy).

**Impact M. Effort S.**

---

### /resources

**Keep.** "Each one is complete on the page, with no sign-up needed." The two resource descriptions are specific ("24 shots", "phone height, movement, length in seconds").

**Wrong.**
- "More are planned." Signals an empty shelf.
- No path from a resource to an offer.
- Eyebrows "RESOURCES", "EDITORS, CREATORS AND SCRIPTWRITERS", "REAL ESTATE AGENTS".

**Rewrite.**
- Sub: `Shot lists and tools for people who make their own video. Free and complete on the page.`
- Cut "More are planned."
- Under the shot list card: `Filmed it? Send the clips and get 2 edited reels back in 48 hours, free.`

**Why.** A free tool should lead to the free offer that uses it (Hormozi: the lead magnet should make the next offer obvious).

**Impact L. Effort S.**

---

### /compare/ad-creative-agencies and /compare/ai-search-services

**Keep.** "EchoPulse is one labelled row", "Not a ranking", read dates on every row, "If you want the lowest price per ad, or 50 new concepts a week, a design subscription or a performance creative agency on this page will suit you better." This is how a comparison earns trust.

**Wrong.**
- AI search page: "Growth, at $1,997 a month, adds sourced long-form blogs" (Part 0).
- Ad page box: "PUBLISHED AD RESULTS: None. Ask for samples on the call." Honest, but it ends the EchoPulse section on a zero.
- Both close with "Book a free 15-minute call" only. A reader comparing AI search tools is a natural fit for the free audit.

**Rewrite.**
- Ad page box label and value: `Proof you can check` / `Ad samples on the /work page, and the MagicBNB case study, where we ran the ads as part of the whole system.`
- AI search page close button: `Check what AI says about me`, secondary `Book a free 15-minute call`.

**Why.** Keep the honesty, but end on what the reader can do (Sugarman: leave the reader in motion, not at a dead end).

**Impact L. Effort S.**

---

### /affordable-personal-branding-for-founders and /done-for-you-social-media-management

**Keep.** Price in the H1 ("$399 a month"), the four stat tiles, "Is it a fit? Yes, if / No, if", and on the social page the plain line "Replying to comments and DMs. Those conversations stay with you."

**Wrong.**
- "Social media management" usually means someone answers comments. That limit appears only in "Is it a fit" and the FAQ, deep on the page. A buyer who misses it feels tricked in week one.
- Both heroes have one button: "Book a free 15-minute call". These are price-led pages for buyers who already want the $399 plan; the free edits are the lower-friction proof.
- The personal branding page sub names "real estate agents" in a page titled "for founders".

**Rewrite.**
- Social page sub: `We plan your month, help you film, edit your videos, write your posts and blogs, and post everything you approve. Your site and Google profile stay current. Comments and DMs stay with you.`
- Personal branding sub: `We plan what you say, help you film it, edit your videos, write your posts and blogs in your voice, and post what you approve. For founders and owners who sell on trust.`
- Both: primary `Book a free 15-minute call`, secondary `Or judge the editing first: get 2 free edits.`

**Why.** State the main limit where the price is (Cialdini: a disclosed limit raises trust in the rest), and give a second, smaller yes.

**Impact M. Effort S.**

---

### /free-audit, /youtube-video-editing, /coaches/course-video-editing

Covered in full by `cro-copy.md`. Ship those rewrites. Three additions only:
- /free-audit is the one page where the CTA should be the audit everywhere, including the sticky phone button. Today `MobileStickyCTA` shows "Book a free 15-minute call" on every page.
- /youtube-video-editing: the sub "Send your raw recordings. Each month we edit 5 YouTube videos, cut 20 Shorts and design every thumbnail." is good; keep it if Dana's sub is not used.
- Course page: Dana's founding-price framing is the only true scarcity on the site. Keep it exactly as it is in `lib/pricing.ts` and never add a countdown or "spots left" line.

**Impact H (as a set, through Dana's rewrites). Effort S.**

---

### Blog posts (read: short-form-video-editing-cost-per-video, how-much-does-a-personal-branding-agency-cost, real-estate-video-editing-cost, why-b2b-saas-content-gets-traffic-but-no-demos-2026)

**Keep.** Prices in the H1 ("$30 to $200 per Video", "$65 to $327 Per Video"), read dates on every source, "When per-clip pricing is right, and when we are the wrong call", and the "Where EchoPulse fits" sections that state prices plainly.

**Wrong.**
- B2B SaaS post: the "twenty assets ... $99.85" maths (Part 0).
- Personal branding post: "three-hour reply window" (Part 0) and "Owner-operated with senior review on every deliverable".
- The footer block on every post is the free audit ("See what's costing you clients online."), shown twice, even on a post about the cost of video editing. A reader pricing editors wants to see editing. Ravi owns the blog CTA; this is a note for that work.
- The newsletter block "Get the weekly what's-working note" sits between the audit CTA and related posts. Three asks in a row.

**Rewrite (for Ravi to place).**
- On video posts: head `Price it on your own footage.` Body `Send a clip. Get 2 edited videos back in 48 hours, free, and compare them with any quote in this post.` Button `Get 2 free edits`.
- On SEO, website and AI search posts: keep the audit block, once.
- Personal branding post: replace "senior review on every deliverable" with `Lakshya reviews every deliverable`.

**Why.** The CTA should continue the thought the post started (message match; Schwartz: meet the reader at the awareness they arrived with).

**Impact M. Effort S.**

---

## Part 2. Sitewide

### Core message and positioning, one sentence (Dunford)

For founders, business owners, coaches, consultants and real estate agents who know they should show up online but have no time to make content, EchoPulse Media is a done-for-you content, website and search studio that turns the calls, talks and phone clips they already have into weekly videos, posts and blogs, and a site that gets found on Google and in AI answers; unlike a freelancer you have to manage or an agency with hidden prices, you work with the founder, Lakshya, every price is published, and you can judge the work free before you pay.

Short form for heroes and bios: **You run the business. We run the content, the website and the search.**

### Voice rules

1. Lead with what the reader gets, then what they do, then the price. Outcome, input, price.
2. One idea per sentence. Most sentences under 15 words. A business owner should get the point in one read.
3. Numbers over adjectives. "8 to 9 videos a month", not "lots of content". "48 hours", not "fast".
4. Name Lakshya. Never "he", never "the founder" alone where the name fits, never "senior review" when Lakshya does the review.
5. Say the limit in the same breath as the promise. "Comments and DMs stay with you." "Search takes months."
6. Never sell by denying you are selling, and never label your own answer as honest. Show it instead.
7. One ask per screen. One primary button and, at most, one smaller secondary link.
8. No eyebrow labels. If a section needs a label, its heading is not doing its job.
9. Plain verbs: make, edit, write, post, fix, build. Not "leverage", "scale", "machine", "engine" in body copy (Presence Engine stays as a plan name).
10. Never claim what a plan does not include. If a card describes a Growth or Custom item, label it.

### The offer ladder, and is it clear

Today a visitor can meet up to nine doors: 2 free edits, the free audit, the free 15-minute call, the free course lesson (after a call), the $299 Pilot, the $299 Automation Audit, the $299 Build Blueprint, $399 Presence Engine, $1,997 Growth, plus $997 YouTube Channel, $1,997 Course Sprint ($1,497 founding) and Custom.

The ladder itself is good: free proof, a cheap paid trial, a low monthly plan, a full plan. It is not clear because:
- **Three free doors compete on the same screens.** Most heroes offer the call, the free edits and the free audit at once. Fix: one free door per intent. Video pages and price-led pages: free edits. Search, website and AI pages: free audit. Everyone else: the call, with free edits as the small secondary link.
- **The paid trial cannot be bought.** The Pilot is the founder's no-brainer and every Pilot button books a call. Fix: `Start the $299 Pilot` opens the intake with the Pilot chosen.
- **Three products cost $299 with three names.** Fix: say so once, on /services and /what-is ("Same price, same idea: real work before a bigger commitment").
- **$399 to $1,997 is a five-times jump with no guidance.** Fix: the one-line "choose Presence if... choose Growth when..." under the cards. Whether a middle plan should exist is Lakshya's call; this audit does not propose a price.
- **The free sample shows only editing.** For a buyer who wants posts or search, the free door does not prove the thing they want. The free audit covers search. Writing has no free proof; the Pilot's 2 posts are the first look.

The no-brainer, stated once, everywhere it fits: **"Send a clip, get 2 edits free in 48 hours. Like them? $299 gets you 14 days of real work and a 30-day plan you keep. Then $399 a month, or stop."**

### Proof usage

- **What exists and is used well:** MagicBNB 5.8 to 4,803 with source and caveats; Whites and Brights $3,400+ with "by EchoPulse's estimate with the client"; the 200+ agents background, correctly labelled.
- **Where it is missing:** the first phone screen of every page (Maya's proof strip), /pilot, /free-edits, /book. The about page lacks the 6 and 5 years.
- **Where it is mismatched:** MagicBNB is a software company, so a real estate agent or a coach sees no proof from their world. Use the right proof per ICP: real estate pages lead with the 200+ agents background; founders pages lead with MagicBNB; business owners pages lead with Whites and Brights (a local, multi-outlet business). Coaches have no direct proof yet; say so plainly and point to the free edits, as Dana recommends for the course page.
- **Where it hurts:** unsourced third-party stats on /business-owners and possibly /real-estate. They undercut "every number is checkable".
- **Client voice:** none yet. Maya's item 2 (ask both clients) is the single biggest proof gain available.

### Objections that are not handled

1. "Why is $399 so cheap when your own guide says agencies charge $2,000 and up?" (answer on /pricing and /faq)
2. "Who actually edits my videos, Lakshya or someone junior?" (answered only in passing as "the team edits")
3. "A team in India: will the English, the time zones and the payments work?" (scattered; deserves one direct FAQ answer **CONFIRM** wording)
4. "Can you use my client calls?" (coaches, consultants)
5. "Do I have to give you my passwords?"
6. "What happens to my website and accounts if I cancel?"
7. "You have two case studies and neither is in my industry." (answer per ICP with the right proof and the free edits)
8. "I hate being on camera." (the site assumes the buyer will record; one line on each ICP page: `Not on camera? Start from calls, podcasts or a voice note, and posts and blogs that need no video.` **CONFIRM** the voice-note route)
9. "What if I pay $399 and nothing changes?" (the honest answer exists in the home FAQ; move a short version next to the Presence price: `We guarantee the output, the turnaround and the re-dos. Results depend on your offer and market, and we review the numbers with you every week.`)

### Top 15 across the site, in order

| # | Change | Pages | Impact | Effort |
|---|---|---|---|---|
| 1 | Fix every line that contradicts `lib/pricing.ts` (blogs "from Growth", "Three plans", Growth per-asset maths, compare page blogs) | home, /founders, /pricing, /compare/ai-search-services, one blog post | H | S |
| 2 | Remove reply-time promises outside the two allowed ones (3h stat, "terms on every plan", "each draft back within 48 hours", 24-hour rush and the unlisted 30 percent surcharge) | home, /services, /faq, /real-estate, LinkedIn niche pages, one blog post | H | S |
| 3 | Make the Pilot buyable and rewrite /pilot as the no-brainer: price, 14 days, the stack once, "Start the $299 Pilot" | /pilot, plus Pilot buttons sitewide | H | S |
| 4 | Homepage hero: one primary (free edits), one secondary (call), cut the repeated nav links and the audit link, swap the 3h stat for proof | home | H | S |
| 5 | Answer "why is $399 so cheap" in one honest paragraph | /pricing, /faq, home FAQ | H | S |
| 6 | Strip promises no plan includes from the ICP value cards (automations, funnels, nurture, ads), or label the plan | /founders, /coaches, /business-owners | H | S |
| 7 | Delete the unsourced stats and verify the NAR figure | /business-owners, /real-estate | H | S |
| 8 | New ICP heroes: founders, coaches and consultants, real estate, business owners, each with the matching proof line | four ICP pages | H | M |
| 9 | Rewrite "Is EchoPulse legit?" so the site never repeats the banned figures | /faq | M | S |
| 10 | Add an outcome sub line to every service page H1, and make "Get 2 free edits" the primary button on video editing | nine service pages | H | S |
| 11 | Fix template leaks on niche pages (video chips on website pages, "From first clip" heads) and remove the eyebrow that repeats each H1 | twelve niche pages | M | S |
| 12 | One free door per intent: free edits on video and price pages, free audit on search pages, call elsewhere | sitewide CTAs | M | M |
| 13 | Put the verified founder facts on /about and /about/lakshya-soni, confirm or cut "marketing lead at a Canadian SaaS company", fix the "Eight services" count, replace "he" with "Lakshya" | /about, /about/lakshya-soni, /book, case studies | M | S |
| 14 | Lead the Whites and Brights case study with the $3,400+ result, and resolve Working With God before any page cites it | case studies | M | S |
| 15 | Positioning cleanup: drop "businesses of every kind" and DTC from the homepage audience grid, add consultants, name the five buyers everywhere | home, /what-is-echopulse-media | M | S |

Two decisions for Lakshya, outside the list: whether the card-free reassurance lines stay on the site (the brief for this audit bans that phrase in new copy; it appears on 16 rendered pages and in `lib/pricing.ts`, and none of the rewrites here use it), and whether the 3-hour reply line stays on the Presence Engine card at all.
