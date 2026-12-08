# Site growth and conversion audit: every page, every journey

Written 8 December 2026 by Nina Okafor (growth). Read-only. No code, Sanity, Cal.com or account was touched. The only file created is this one.

**How it was checked.** A production build of the current branch at http://localhost:3500, driven with Playwright at 1440 x 900 (desktop) and iPhone 14 (390 x 664 usable). For every route I measured page length in screens, the calls to action in the first screen, where the first proof and the first price appear (in screens from the top), fixed and sticky elements, small tap targets and copy-rule flags. I walked the /free-audit picker and the /free-edits form end to end on a phone with `POST /api/lead` intercepted by `page.route`, so nothing was submitted. Screenshots and raw numbers are in the session scratchpad, not in the repo.

**Built on.** `growth-priorities.md` (Maya), `cro-copy.md` (Dana), `ui-motion.md`, `ranking-diagnosis.md` (Tom), and `docs/tracking.md`. Where they already cover a fix I say "see X" and do not repeat the detail. Prices come only from `lib/pricing.ts`. Proof uses only: MagicBNB daily Google impressions from 5.8 to 4,803; Whites and Brights over $3,400 saved, by EchoPulse's estimate with the client; Lakshya's 6 years in marketing and 5 in SEO.

**Not checked.** The /blog index (being redesigned). The live Cal.com calendar inside the iframe (it is third party). Real GA4 data (none in the repo). The live site (all numbers are from the branch build).

---

## 0. Where the visitors actually are

From `gsc-pages-2026-11-18.csv` (3 months to 18 Nov 2026):

| Bucket | Clicks | Impressions | Note |
|---|---|---|---|
| Whole site | 154 | 25,363 | About 1.7 clicks a day |
| Blog posts | 78 | 19,145 | 51% of clicks, 75% of impressions |
| Homepage (all three hostname variants) | 68 | 3,776 | 44% of clicks, mostly brand and near-brand searches at position 5 to 6 |
| /about | 3 | 386 | Position 4.0, a brand page |
| All service, ICP and niche pages together | 2 | about 900 | Barely in the race (Tom's verdict 1) |

What this means for conversion work:

1. **Two pages carry the site: the homepage and a dozen blog posts.** Every fix that does not touch those two journeys is a second-order fix for the next 60 days.
2. **Volume is too low for A/B tests.** At roughly 50 organic visits a month, no split test will reach significance this quarter. Measure each change as a before and after over 14 days (event counts in GA4), and watch 20 Clarity recordings per changed page. That is the honest method at this size.
3. **There is a click problem before there is a conversion problem.** Several posts sit on page 1 with zero clicks: `best-content-agency-for-startups-2026` at position 5.0 with 547 impressions and 0 clicks; `how-to-choose-a-personal-branding-agency` at 8.5 with 226 and 0; `course-platform-video-specs-2026` at 6.9 with 225 and 0; `how-much-does-a-personal-branding-agency-cost` at 6.8 with 164 and 0. The biggest post, `best-personal-branding-agencies`, has 5,133 impressions at 12.2 and 8 clicks. More booked calls this month start with better titles and descriptions on those posts (see section 3, item 7).

---

## 1. Sitewide components

### 1.1 Navigation (desktop pill and mobile menu)

**Job.** Get a visitor from any page to pricing, proof or a booking in one tap. **Working, keep:** the desktop pill keeps "Book a free 15-minute call" in view at all times; the mobile menu is large, fast and ends with one black booking button.

**Wrong.**
- The mobile menu has six links (Services, Work, Case studies, Pricing, Blog, FAQ) and the booking button. It has no link to the two free entry points (free audit, 2 free edits) and no "who we work with" route, so a coach or agent cannot find /coaches or /real-estate from the menu. Evidence: menu screenshot; `components/Nav.tsx` lines 14 to 23.
- "FAQ" points to `/#faq` (line 23), not to the /faq page. Clicking it from any inner page reloads the 24.7-screen homepage and scrolls. /faq is the better page and gets no nav link.

**Fix.** Add one small row under the six links in the mobile menu: "Free audit" and "2 free edits". Add "Who we work with" as a menu item that opens the five audience pages (or links to /services#who). Point FAQ at `/faq`.

**Impact M, effort S.** Measure: `free_audit_click` and `free_edits_click` with `location` ending in `_nav` (the tracker already derives `{page}_nav` for links inside `nav`); visits to /real-estate, /coaches, /founders from internal referrers.

### 1.2 Footer

**Job.** Catch the reader who scrolled to the end. **Working, keep:** a full "Quick links" column with Case studies, pricing, Book a call, Free audit, 2 free edits, Pilot and Free resources; all five audience pages and all services are linked (good for crawl and for lost visitors).

**Wrong.** Nothing material. On a phone the footer is about 3 screens of links; that is fine because the sticky bar covers the action.

**Fix.** None now.

### 1.3 Mobile sticky booking bar (`components/MobileStickyCTA.tsx`)

**Job.** Keep the main action one tap away on long phone pages. **Working, keep:** appears after 600px of scroll, hides when the keyboard is open, tracked as `book_call_click {location: mobile_sticky}`, reserves its own space so it never covers the footer.

**Wrong.**
- It is suppressed on `/blog` (line 45: `SUPPRESSED_PREFIXES = ['/blog', ...]`). The comment says the blog "has its own bar", but on a phone the blog post has no fixed element except the nav pill (checked by scrolling four posts to 3,000px). Blog posts are 23 to 34 phone screens long and are where half the organic visitors land.
- It shows on downward scroll and hides on upward scroll. That is the right way round for reading, but it means a reader who scrolls back up to re-read a price loses the button. Minor.

**Fix.** Add a blog variant of the bar on `/blog/[slug]` only, with the post's own ask (the same button `BlogInlineCTA` already resolves via `blogAskFor`), shown after the reader passes the first inline card. Keep it off the /blog index while that is redesigned.

**Impact H, effort S.** Measure: new `location: blog_sticky` on `free_audit_click` / `free_edits_click`; `free_audit_submit` with `from=blog_sticky`.

### 1.4 Booking modal (`components/BookCallModal.tsx`)

**Job.** Book without leaving the page. **Working, keep:** every cal.com link opens in an on-site modal; the click is recorded first; there is a new-tab fallback.

**Wrong.** No measurement of modal opens versus bookings, so we cannot see how many people open the calendar and leave it. `booking_confirmed` depends on Cal.com's embed message reaching the page.

**Fix.** Fire `booking_modal_open {location}` when the modal opens. Then the drop between `booking_modal_open` and `booking_confirmed` is visible per button.

**Impact M, effort S.** Measure: the ratio `booking_confirmed / booking_modal_open`, by `location`.

### 1.5 Popups and consent banner

**Job and state.** There are no popups, exit-intent modals or timed overlays anywhere on the site (searched every component; `LeadMagnet.tsx` is not mounted). The consent banner only shows to UK and EU visitors. **Keep it that way.** A founder or agent reading a price guide does not need an interruption; the fix list below adds help at the moments of intent instead.

---

## 2. Page by page

Each entry: 1) job and what to keep, 2) what is wrong with evidence, 3) fix, 4) impact, effort, measure.

### 2.1 Homepage `/`

1. **Job.** The brand landing page: 44% of all organic clicks. It must say in one screen what EchoPulse does, for whom, at what price, and that it works, then send the visitor to a call, the free edits or pricing. **Keep:** the H1 ("You run the business. We run the content.") is clear; the sub puts the $399 price on screen one; "Work we've shipped" starts at 1.1 screens on a phone; the FAQ and pricing blocks answer real objections.

2. **Wrong.**
   - **No proof a phone visitor can see.** Mobile is 24.7 screens; desktop 12.4. Neither shows the words MagicBNB, 4,803 or Whites and Brights as readable text. The only MagicBNB number is the floating hero card on desktop (`components/HeroReel.tsx`), marked `aria-hidden`. The first proof link on a phone is "Read the case studies" at 5.6 screens (confirms Maya's item 1; still not shipped).
   - **Six actions in the first screen.** Phone hero: "Book a free 15-minute call", "Get 2 free edits", three text links (Services, Our Work, Pricing) and "See what ChatGPT says about your business: free audit". Three different offers (call, edits, audit) compete before the visitor knows which fits. The audit link is the longest, most underlined line on the screen.
   - **Positioning drift.** The H1 sells content ("We run the content"). Every blog post now sends readers to an AI search and digital presence audit. A blog reader who clicks to the homepage meets a different promise from the one that brought them.
   - **Pricing is far down on a phone.** "Prices, in full." starts at 12.9 screens; plan buttons at 14.5. The services block alone runs 8.1 to 11.6.
   - **A reply-time claim in the hero strip.** The desktop strip under the hero shows "3h reply window every workday". That is a Presence Engine plan line in `lib/pricing.ts`, shown here as a sitewide promise to every visitor, including Growth and Pilot buyers. It is outside the two promises this audit may make (2-business-day audit report, 48-hour short-form).

3. **Fix.**
   - Ship Maya's proof strip directly under the hero on both sizes, as text, not an image: "MagicBNB: daily Google impressions grew from 5.8 to 4,803." and "Whites and Brights: over $3,400 saved, by EchoPulse's estimate with the client." Each links to its case study.
   - Cut the hero to two buttons (book the call, 2 free edits) and one text link to pricing. Move Services and Our Work to the nav (they are already there on desktop). Move the audit link into the "How it works" or FAQ block where it can explain itself.
   - On phones, collapse the eight service rows into a list of names (Maya's item 7) so pricing lands near screen 9.
   - Replace the "3h" stat with one of the verified numbers (for example "5.8 to 4,803 MagicBNB daily impressions"), or ask Lakshya to confirm the 3-hour reply applies to every visitor before keeping it.

4. **Impact H, effort S to M.** Measure: homepage `book_call_click` and `free_edits_click` per 100 homepage sessions, before and after; homepage `scroll_depth` 50 and 75; Clarity heatmap of the first screen.

### 2.2 Services hub `/services`

1. **Job.** For the visitor who wants to know everything EchoPulse does before choosing. **Keep:** "Two ways to start" at 1 screen with the $299 Pilot card; the Content / Website and search / Systems grouping; the audience cards; real case study links.

2. **Wrong.**
   - Mobile is 29.5 screens. Proof first appears at 16.9 screens (MagicBNB) and 18.2 (Whites and Brights).
   - The first-screen ask is a text link "free audit of your online presence" (46px tall) above the booking button, so the hub opens with a detour to a third offer.
   - Three sticky group headers stack on desktop as you scroll (`header.sx-group-head`, 176 to 221px each). On a 900px laptop the sticky header plus the nav pill cover about a third of the screen while reading the services list.
   - One pronoun for Lakshya in the Whites and Brights block.

3. **Fix.** Move the proof strip to just after "Two ways to start". Put the booking button first in the hero and the audit link second. Cap the sticky group header at about 80px on desktop (title only) or unstick it.

4. **Impact M, effort S.** Measure: `book_call_click {location: services_*}`; `cta_pilot_click` from /services; clicks on case study links from /services.

### 2.3 Service pages `/services/[slug]` (11 pages; checked video-editing, seo-aeo, personal-branding)

1. **Job.** Rank for the service term and convert a buyer who already knows what they need. **Keep:** H1s name the service and the audience; price section with all plans; "What we commit to"; the "same service for your industry" links; real edits on video pages; `/services/seo-aeo` puts the free AI visibility audit in the first screen, which matches intent.

2. **Wrong.**
   - Phone length 28.7 to 30.8 screens. Proof first at 12.2 to 12.8 screens.
   - `/services/video-editing` and `/services/personal-branding` show only one action in the phone's first screen (the booking button). For video, the strongest low-risk step (2 free edits on your own footage) first appears at 9.5 screens as a "Free sample" tile and as a button at 18.2.
   - Desktop has a split sticky panel (`fn-split-sticky`) that is fine.

3. **Fix.** On `/services/video-editing`, `/services/ad-creatives` and `/services/personal-branding` add "Get 2 free edits" as the second hero button (it already exists on the niche pages). Add a one-line proof under the hero on every service page: MagicBNB for seo-aeo, blog-production and websites-funnels; Whites and Brights for apps-software and automations.

4. **Impact M, effort S.** Measure: `free_edits_click {location: service_*}`; `free_edits_submit` with `ft_landing` = a service page.

### 2.4 Audience pages `/[icp]` (real-estate, coaches, founders, business-owners, dtc)

1. **Job.** Make an agent, coach, founder or owner feel the page is for them, then book. /founders has 226 impressions at 4.1 and 0 clicks; /real-estate 73 at 8.7. **Keep:** H1s in the buyer's words ("Listing reels and agent videos, edited for you."); three actions in the first screen that are each tailored (the audit question per audience is excellent: "Which agent does ChatGPT recommend in your city?"); FAQ in the buyer's voice; niche guides.

2. **Wrong.**
   - Phone length 27.4 to 28.5 screens; proof first at 12.8 to 14.0 screens.
   - Zero clicks from 226 impressions on /founders at position 4.1 points to the search snippet, not the page (title and description do not earn the click).
   - DTC is in the audience set although DTC is not in the stated ICP; it takes one of five homepage and footer slots.

3. **Fix.** Proof strip after the hero (same component). Rewrite the /founders and /business-owners meta description to lead with the price and the free step: "Done-for-you videos, posts, blogs and website for founders, from $399 a month. Start with 2 free edits or a free 15-minute call with Lakshya." Keep /dtc live (it has its own buyers) but list it last.

4. **Impact M, effort S.** Measure: GSC clicks and CTR for /founders and /business-owners (28 days before and after); `book_call_click {location: icp_*}`.

### 2.5 Niche service pages `/[icp]/[service]` (checked real-estate/video-editing, coaches/video-editing, coaches/linkedin-ghostwriting)

1. **Job.** Long-tail landing (for example "video editing for real estate agents"). **Keep:** the free edits button first on the video pages, which is the right ask; "When this is not a fit"; "The price ladder, for coaches".

2. **Wrong.** `/real-estate/video-editing` and `/coaches/video-editing` show no proof at all (no MagicBNB, no Whites and Brights anywhere on the page). These are the pages a cold visitor from a long query lands on with zero context about EchoPulse.

3. **Fix.** Add the same proof strip above "The price ladder". Where no niche case study exists, say so in one line and point to the free edits: "No real estate case study yet. Judge us on your own footage: 2 free edits."

4. **Impact M, effort S.** Measure: `free_edits_submit` with `ft_landing` on `/[icp]/[service]`.

### 2.6 Pricing `/pricing`

1. **Job.** The highest-intent page after /book. Answer "what does it cost and what do I get", then route to the right first step. **Keep:** four price tiles in the first screen (Free, $299 Pilot, $399 a month Presence Engine, $1,997 a month Growth); the comparison table; "What is not included"; "What other studios charge" with compare links; MagicBNB proof at 7.8 screens on a phone (earlier than any other page); the free audit fallback "Not sure which plan? Start with a free audit".

2. **Wrong.**
   - The four tiles in the first screen are anchors, not buttons. The first real action on a phone is "Choose Growth" at 3.5 screens. "Choose the Pilot" is at 4.9, "Choose Presence Engine" at 6.8. A visitor who wants to ask a question first has no button until the close at 24.7.
   - On a phone the Growth card renders before the Pilot card. Leading with $1,997 can anchor well, but the person who came for "from $399" scrolls past $1,997 first.
   - Every plan button opens the plan intake modal. That is good. But the modal's first line repeats the payment-card reassurance phrasing; the copy rule for this audit avoids it. Ask Lakshya whether to keep it sitewide (it appears on most pages).
   - Desktop: 7 links under 32px tall in the comparison and FAQ areas.
   - Phone length 28.8 screens.

3. **Fix.**
   - Under the four tiles add one line and a button: "Not sure which fits? Lakshya will tell you on a free 15-minute call." with the booking button. Keep the audit link as the secondary.
   - Keep Growth featured, but on phones order the cards Pilot, Presence Engine, Growth so the price climbs as you scroll.
   - Raise small table links to 44px rows.

4. **Impact H, effort S.** Measure: `book_call_click {location: pricing_*}`, `plan_select` by plan, `plan_intake_submit` by plan, and `booking_confirmed` with `booked_from=/pricing`.

### 2.7 Pilot `/pilot`

1. **Job.** Sell the $299 one-off step to someone who wants proof before a monthly plan. **Keep:** H1 "The $299 Pilot: 14 days of real work on your brand" is clear; scope list; "Stop, or go month to month" answers the trap fear; short page (10.8 phone screens).

2. **Wrong.**
   - **No proof anywhere** (no MagicBNB, no Whites and Brights). The one paid entry step asks for money with zero results on the page.
   - **The button does not match the offer.** /pricing says "Start the $299 Pilot" and opens the plan intake with the Pilot chosen. /pilot itself only offers "Book a free 15-minute call" and "Get 2 free edits". A visitor ready to start is pushed into a generic call.
   - An orange uppercase eyebrow label above the H1 ("PILOT, ONE-OFF, 14 DAYS"), which the house copy rules ban.
   - Nothing says what happens after the call: how payment works, when work starts.

3. **Fix.** Make the hero button "Start the $299 Pilot" opening the same plan intake modal with `plan=pilot` (reuse `PlanButton`), keep "Book a free 15-minute call" as the second action. Add the proof strip under the scope list. Replace the eyebrow with nothing. Add a three-step "After you start" block: "1. A 15-minute call with Lakshya to confirm the brief. 2. Payment link for $299, one-off. 3. Onboarding session, then 6 short-form edits with a 48-hour turnaround each." (Confirm step 2 wording with Lakshya.)

4. **Impact H, effort S.** Measure: `plan_select {plan: pilot, location: pilot_*}`, `plan_intake_submit {plan: pilot}`, Pilot sales in Asana.

### 2.8 Free audit `/free-audit` (page, step picker and lead form)

1. **Job.** The single destination of every blog call to action and of the homepage audit link. Turn a reader into a booked call with context. **Keep:** the picker works well. On a phone I completed all six steps and reached the calendar in 7.6 seconds of scripted taps; every step fires `free_audit_step_view` and `free_audit_step` with the `from` value (`blog_inline_intro`), so drop-off per step and per source is measurable today. The lead is saved before the calendar loads, with a clear fallback message if saving fails. The booked state is excellent: it restates what Lakshya will check, promises the written report within 2 business days, and offers two reads while waiting.

2. **Wrong.**
   - **The first choice is below the fold on a phone.** The picker card starts at 363px of a 664px screen, so the visitor sees the H1, the credential sub, the card title and "Step 1 of 6", but not the first option until they scroll.
   - **The H1 and sub are unchanged** from what Dana scored: "Free digital presence audit for your business, done by Lakshya, not a tool." and a credential-first sub. See `cro-copy.md` 1.2 items 1 and 2 for the rewrite.
   - **A plan grid with buy buttons** is still on the page (prices at 26.3 phone screens, "Choose Growth" and others). On a free-offer page it confirms the "audit then pitch" fear (`cro-copy.md` 1.2 item 3).
   - **The page is 32.2 phone screens.** Whites and Brights proof is at 23.4.
   - **The gap after the form.** If the visitor submits step 6 but does not pick a time, they leave with nothing: no email, no saved link back to the calendar. Lakshya sees a Slack card. See section 3.2.

3. **Fix.**
   - Ship Dana's H1 and sub. On phones, shorten the hero to H1 plus one line so the first option sits inside the first screen (target: card top under 250px).
   - Delete the plan grid; replace with one line linking to /pricing (Dana's 1.3 "After the audit").
   - Add a reminder path for submit-without-booking (section 3.2).

4. **Impact H, effort M.** Measure: `free_audit_form_start / page views`; step 1 to step 6 completion (`free_audit_step` index 6 / index 1); `free_audit_submit` to `free_audit_booked`; by `from`.

### 2.9 Free edits `/free-edits`

1. **Job.** The lowest-risk proof step for video buyers: send footage, judge two edits. **Keep:** short page (6.8 phone screens) with the form at the top; three clear steps; step 1 saves a "started, not finished" lead so Lakshya can rescue drop-offs (`app/api/lead/route.ts` handles `free_edits_started`); you keep the files.

2. **Wrong.**
   - **The success state is a dead end** (`components/FreeEditsForm.tsx` line 219 to 224): "Got it. Two edited videos will be back within 48 hours of the footage arriving." and a line that replies come from support@echopulse.media. No next action, at the moment the visitor is warmest.
   - **No email confirms the request.** The visitor has only the on-screen line (section 3.2).
   - **No step or error events** inside the form (known gap in `docs/tracking.md`), so we cannot see whether people stall at "Your footage" (the hardest step: they need a share link ready).
   - No proof on the page.

3. **Fix.**
   - Success state: add "While we edit, book 15 minutes with Lakshya to plan what comes next." with the booking button, and a second line: "See the edits we have cut" linking to /work.
   - Add `free_edits_step {step}` and `free_edits_error {field}`.
   - Add one line under the form: "Edited for MagicBNB, whose daily Google impressions grew from 5.8 to 4,803." Only if Lakshya confirms MagicBNB founder videos were edited by EchoPulse (the case study says EchoPulse ran the founder videos).

4. **Impact H, effort S.** Measure: `free_edits_submit`; new `book_call_click {location: free_edits_success}`; step completion from the new events.

### 2.10 Book `/book`

1. **Job.** The person already decided to talk. Show a calendar and remove doubt. **Keep:** H1 is the action; the three "what happens on the call" steps; "Who you will talk to" with a link to Lakshya's page; calendar starts at 0.7 screens on desktop and 1.2 on a phone.

2. **Wrong.**
   - A bold underlined detour sits between the intro and the calendar: "Want your AI search and website checked first? Use the free audit". It sends a ready buyer into a six-step flow.
   - Zero images. The page sells a call with a named person and never shows the face.
   - Step 2, the "what to expect" line and the meta description refer to Lakshya by pronoun.

3. **Fix.** Move the audit line below the calendar (or delete it). Add the founder photo (`/lakshya-soni-echopulse-media.jpg`) next to "Who you will talk to". Rewrite step 2: "Lakshya looks at your site and your last few posts before the call and tells you the first three things to fix." (Maya's item 6, still open.)

4. **Impact M, effort S.** Measure: `booking_confirmed` with `booked_from=/book`; `free_audit_click {location: book}` should fall.

### 2.11 Booked `/booked`

1. **Job.** Confirm, reduce no-shows, and make the call better. **Keep:** short, clear, tells the visitor what to have open, links to the MagicBNB case study and the work wall.

2. **Wrong.** An orange uppercase eyebrow ("CONFIRMED") above the H1. No action that raises show-up or call quality, for example sending footage so the call can review real edits. On Cal.com's free plan the redirect to /booked may not fire at all (see `docs/tracking.md` section 5 item 4), so many bookers never see this page.

3. **Fix.** Remove the eyebrow. Add: "Want edits to look at on the call? Send footage now and get 2 free edits." linking to /free-edits?from=booked. Put the same line in the Cal.com confirmation email text (editable free in Cal.com event settings).

4. **Impact M, effort S.** Measure: `free_edits_click {location: booked}`; call show-up rate tracked in Asana (Booked, Held, No-show).

### 2.12 Onboard `/onboard`

1. **Job.** After a paid checkout, collect the kickoff brief. **Keep:** noindex; one clear button.
2. **Wrong.** The only way in is the Dodo checkout return URL (`app/api/dodo/checkout/route.ts`). No page on the site starts a checkout now (the Pilot and plans go through a call), so this page is effectively orphaned. Its H1 says "The 48-hour clock starts now", which is right only for short-form edits.
3. **Fix.** Confirm whether checkout is still used. If yes, send the payment link after the call and land buyers here; change the H1 to "You are in. Start your kickoff brief." If no, leave it.
4. **Impact L, effort S.** Measure: `/api/onboard` submissions.

### 2.13 Work `/work` (design not touched)

1. **Job.** Show the craft fast. **Keep:** 48 edits in one wall; "Book a call" visible in the first screen; video opens tracked (`work_video_open`) and CTA clicks tracked (`work_wall_cta_click`).
2. **Wrong.** Nothing to change in design (out of scope). The page's single action is the call; video buyers would also want the free edits there, but that is a design decision.
3. **Fix.** Tracking only: report `work_video_open` count per session and the share of sessions that open 3 or more videos and then book. That tells Lakshya whether the wall sells.
4. **Impact L, effort S.** Measure: as above.

### 2.14 Case studies index `/case-studies`

1. **Job.** Proof hub. **Keep:** "Client results, with the receipts." and the standard-of-proof block ("What has to be true before anything is published here.").
2. **Wrong.** The index lists "Working With God" and "Lakshya Soni" (the 200 real estate agents story) as cards next to the two real clients. Maya's item 8: confirm Working With God in writing or remove it; label the founder story as background, not a client. On a phone the first screen has no action.
3. **Fix.** As above. Put the MagicBNB and Whites and Brights numbers on their cards as text.
4. **Impact M, effort S.** Measure: case study card clicks; `case_study_cta_click`.

### 2.15 Case study pages `/case-studies/*`

1. **Job.** Convert the skeptic who clicked "see the proof". **Keep:** MagicBNB opens with the result in the H1 ("5.8 impressions a day to 4,803 in seven months."), a booking button and "See prices" in the first screen, honest "What is still not working" and "This is one client" sections, and a closing link to the free audit ("Get the same checks on your business, free").

2. **Wrong.**
   - Length on a phone: MagicBNB 44.8 screens; Whites and Brights operating system 82.6 screens (with 16 links under 32px tall). Most readers will not reach the close; the sticky bar helps, but the free audit link (the natural next step after an SEO story) exists only at the very end.
   - The Whites and Brights page uses pronouns for Lakshya in the closing call to action ("Tell Lakshya how your business runs today" followed by two pronouns).
   - The $3,400 figure is shown with the estimate qualifier. Keep that qualifier everywhere.

3. **Fix.** On MagicBNB, add the free audit link next to "See prices" in the hero ("Get the same checks on your business, free"). On Whites and Brights, add a "Jump to the result" link under the hero and a mid-page call card after the results section. Rewrite the close: "Tell Lakshya how your business runs today. Lakshya will tell you what to build first."

4. **Impact M, effort S.** Measure: `case_study_cta_click` by `location`; `free_audit_submit {from: case_study_magicbnb}`.

### 2.16 About `/about`

1. **Job.** Brand searchers (386 impressions, position 4.0) checking who is behind the studio. **Keep:** a person, a story and a small-team promise; short page (12.2 phone screens).
2. **Wrong.** No proof on the page (no MagicBNB, no Whites and Brights). The only action is "Get 2 free edits"; there is no booking button in the body, so a brand searcher who is ready to talk relies on the sticky bar.
3. **Fix.** Add the proof strip and a closing pair: "Book a free 15-minute call" and "Get 2 free edits". Add one line with the verified credential: "Lakshya has 6 years in marketing and 5 in SEO."
4. **Impact M, effort S.** Measure: `book_call_click` and `free_edits_click` with `page=/about`.

### 2.17 Lakshya's page `/about/lakshya-soni`

1. **Job.** Entity and trust page for the founder (search and AI answers). **Keep:** facts, links to case studies, photo.
2. **Wrong.** About six pronouns for Lakshya on the page, including two section headings. The heading about MagicBNB ("What [pronoun] writing did for MagicBNB") credits the whole MagicBNB result to the blog, while the case study says EchoPulse rebuilt the site, wrote the library, ran the founder videos and ads, and set up tracking (`cro-copy.md` 1.2 item 9 flags the same mismatch). No booking button in the first two screens.
3. **Fix.** Replace pronouns with "Lakshya". Rename the heading "What Lakshya's team did for MagicBNB" and use the full scope. Add "Book a free 15-minute call with Lakshya" after the intro.
4. **Impact L, effort S.** Measure: `book_call_click {page: /about/lakshya-soni}`.

### 2.18 What is EchoPulse Media `/what-is-echopulse-media`

1. **Job.** The entity page for AI answers and brand queries. **Keep:** booking button and "See prices" in the first screen; both verified proof points around 7 desktop screens; a page built to be quoted.
2. **Wrong.** 44.9 phone screens; 11 small links on desktop. For a human that is long, but the job is mostly machine reading.
3. **Fix.** Leave the structure. Add a short "In one minute" box at the top for humans (what, for whom, prices, proof, next step) with jump links.
4. **Impact L, effort S.** Measure: scroll depth and `book_call_click {page: /what-is-echopulse-media}`.

### 2.19 FAQ `/faq`

1. **Job.** Answer objections that block a booking. **Keep:** topic jump links at the top, pricing answers with a link to /pricing, both proof points at 10.9 phone screens.
2. **Wrong.** Not in the nav (nav FAQ goes to the homepage anchor). Two pronouns for Lakshya. The question "Will I be sold to on the call?" (the main fear behind not booking) is not answered as a question.
3. **Fix.** Point nav FAQ here. Add: "What happens on the free 15-minute call? Lakshya looks at your site and recent posts, tells you the first three things to fix, and says which step fits, if any. You keep the advice whether or not you hire EchoPulse."
4. **Impact L, effort S.** Measure: `book_call_click {page: /faq}`.

### 2.20 Blog posts `/blog/[slug]` (in-post calls to action; checked the four highest-impression posts)

1. **Job.** The main acquisition channel: half the clicks and three quarters of impressions. Turn a question-searcher into a lead. **Keep:** the first ask sits directly after the answer paragraph at about 2 phone screens (`BlogInlineCTA`, `variant="intro"`); a mid-post card at about 19 screens; a closing card; an author box with Lakshya's photo; every link is tagged with `from` and `post`, so `free_audit_submit` already reports which post and which slot earned the lead. Pricing posts get the EchoPulse price line built from `lib/pricing.ts`. The best-personal-branding-agencies post has an honest "Our conflict of interest, stated up front" section; keep it.

2. **Wrong.**
   - **One offer for every intent.** Since commit `3bcaed6` every post's button is "Get my free audit" (`lib/blogLinks.ts` `blogAskFor`, line 244). A reader of "Real Estate Video Editing Cost: $65 to $327 Per Video" wants a video editor; the button offers an AI search and website audit, and the relevant offer (2 free edits) is the small secondary link. Same for "Video Editing Turnaround Time" (697 impressions) and the course posts.
   - **No sticky action on phones** (section 1.3). Between the first card at 2 screens and the mid card at 19, a phone reader scrolls 17 screens with no visible action. Posts are 23 to 34 screens.
   - **The newsletter form promises a weekly email.** "Get the weekly what's-working note" and on success "You are on the list. The next note lands this week." There is no email service in the code (`/api/lead` only creates an Asana card). If no note goes out, every subscriber learns the site does not keep a small promise. It also adds non-buyers to the sales pipeline in Asana.
   - **Snippets do not earn clicks** (section 0): several posts on page 1 with 0% CTR.

3. **Fix.**
   - Route the button by post topic using the switch that already exists in `blogAskFor`: for `video-editing` and `ad-creatives` posts, make "Get 2 free edits" the button and the audit the link; keep the audit as the button for seo-aeo, blog-production, personal-branding, websites and automation posts. Run it for 4 weeks and compare `free_edits_submit + free_audit_submit` per 100 post sessions against the 4 weeks before.
   - Add the blog sticky bar (section 1.3).
   - Newsletter: either start the weekly note (free on MailerLite or Brevo free tiers) or change the promise to what is true, for example "Get new guides by email when they are published." and route signups to a separate Asana section or list, not New Lead.
   - Rewrite the title and meta description for the zero-click page 1 posts, leading with the number the post answers.

4. **Impact H, effort S.** Measure: `free_audit_submit` and `free_edits_submit` with `from` starting `blog_` or `inline_`, per post; GSC CTR per post (28 days before and after).

### 2.21 Resources `/resources`, `/resources/listing-video-shot-list`, `/resources/offcut`

1. **Job.** Top-of-funnel tools that capture an email from agents and creators. **Keep:** genuinely useful free assets; short index page.
2. **Wrong.** The shot list form says "Done. The PDF will be emailed to you shortly." while the code says the PDF is "sent by hand for now" (`components/ShotListCapture.tsx` lines 12 and 40). The forms sit at 14.9 and 17.5 phone screens. The shot list page has no bridge to the obvious next step for an agent who just filmed 24 shots: send them for 2 free edits.
3. **Fix.** Put the PDF link on the success screen (no email needed) or send it with the confirmation email in section 3.2. Add under the shot list: "Filmed these shots? Send them over and get 2 edited videos back within 48 hours." linking to /free-edits?from=shot_list.
4. **Impact M, effort S.** Measure: `lead_magnet_submit {source: shot_list}`; `free_edits_click {location: shot_list}`.

### 2.22 Compare pages `/compare/ad-creative-agencies`, `/compare/ai-search-services`

1. **Job.** Catch buyers comparing vendors on price. **Keep:** booking button in the first screen; honest tables with prices and terms.
2. **Wrong.** The ad creative page has no proof. Both pages have 11 to 13 links under 32px tall on a phone (table cells). The AI search page has one pronoun for Lakshya.
3. **Fix.** Add the MagicBNB line to the AI search comparison's EchoPulse row (already partly there) and the free audit as the second hero action there; add 2 free edits as the second action on the ad creative page. Enlarge table link rows.
4. **Impact L, effort S.** Measure: `free_audit_click` and `free_edits_click` with `page=/compare/*`.

### 2.23 YouTube video editing `/youtube-video-editing`

1. **Job.** Sell the $997 a month YouTube Channel plan. **Keep:** real long-form edits playable in the hero; "Try 2 free edits" in the first screen; plans and FAQ.
2. **Wrong.** 40.7 phone screens; proof at 20.4. Hero button is the generic "Book a free 15-minute call" while `lib/pricing.ts` already holds "Book a channel call". Not live on the production site yet (Tom).
3. **Fix.** Follow `cro-copy.md` page 2 and `ui-motion.md` section 2 (hero button, objections block, proof reframing, price anchor). From a growth view, the first must-do is deploy, the second is the page-true button label.
4. **Impact M, effort S.** Measure: `book_call_click {location: youtube_*}`; `free_edits_submit` with `ft_landing=/youtube-video-editing`.

### 2.24 Course video editing `/coaches/course-video-editing`

1. **Job.** Sell the $1,997 Course Sprint (founding price $1,497 for the first 3 projects). **Keep:** the price in the first screen; lesson player.
2. **Wrong.** 42.4 phone screens; proof at 20.2 (and neither proof is a course). The hero's second action is "See the price" rather than the free lesson that `lib/pricing.ts` describes as the free door after a call.
3. **Fix.** Follow `cro-copy.md` page 3. Growth priority: make the founding price and the free lesson the hero pair, and state once that no course case study exists yet.
4. **Impact M, effort S.** Measure: `book_call_click {location: course_*}`.

---

## 3. Sitewide

### 3.1 The main journeys, and where each leaks

**Journey A: Google question, blog post, free audit, booked call.** (Half of all visitors.)
- Leak 1, the click: page 1 posts with 0% CTR (section 0). Fix the snippets.
- Leak 2, the offer: every post offers the audit, including video cost readers who want an editor (2.20).
- Leak 3, the phone scroll: no sticky action between screen 2 and screen 19 (1.3).
- Leak 4, the landing: /free-audit opens with a jargon H1 and the first choice below the fold (2.8).
- Leak 5, after the form: submit without booking means no email and no reminder (3.2). This is the most expensive leak, because these people have already given their name, email, website and problem.
- What works: per-post and per-slot attribution all the way to `free_audit_submit`.

**Journey B: brand search, homepage, pricing, book.**
- Leak 1: no visible proof on a phone (2.1).
- Leak 2: six actions in the hero; the audit link pulls brand visitors into a long flow.
- Leak 3: pricing at screen 12.9 on a phone; on /pricing the first button is at 3.5 screens (2.6).
- Leak 4: plan intake then calendar; submitting the plan questions without booking gets no email either (3.2).

**Journey C: video buyer (agent, coach, founder), service or niche page, free edits, first paid step.**
- Leak 1: on /services/video-editing the free edits button is at 18.2 phone screens (2.3).
- Leak 2: free edits success is a dead end and sends no email (2.9).
- Leak 3: after the edits are delivered there is no defined next step on the site. Recommend Lakshya's delivery email always ends with two options: the $299 Pilot or a 15-minute call (manual today).

**Journey D: Pilot buyer, /pilot.**
- Leak: no proof and the button does not start the Pilot (2.7).

**Journey E: skeptic, case studies.**
- Leak: very long pages and the free audit only at the end (2.15); unconfirmed cards next to real clients on the index (2.14).

### 3.2 The lead follow-up gap

**What happens today, by form** (read from `app/api/lead/route.ts`, `lib/email.ts`, `app/api/cal-webhook/route.ts`, and the success states walked on a phone):

| Form | On screen after submit | Email to the lead | Owner alert |
|---|---|---|---|
| Free audit picker | Calendar; booked state if a time is picked | None from the site. Cal.com sends its invite only if a time is booked | Asana card, Slack, owner email only if `RESEND_API_KEY` is set |
| Plan intake modal | Calendar | Same as above | Same |
| Free edits | "Got it. Two edited videos will be back within 48 hours of the footage arriving." | None | Same, plus a "started, not finished" card at step 1 |
| Shot list PDF | "The PDF will be emailed to you shortly." | None; sent by hand | Same |
| Newsletter | "The next note lands this week." | None; no email service | Same (lands in New Lead) |
| Booking via /book or the modal | Cal.com confirmation | Cal.com's own invite | Slack, Asana, owner email via the webhook |

**The gaps.**
1. **No lead ever gets an email from EchoPulse.** `sendEmail()` in `lib/email.ts` is a stub that logs and returns true unless a provider key is set, and the only templates are for a Pune shoot and a paid order. Nothing calls it for any form. Even with a key, `/api/lead` only calls `notifyOwner`.
2. **Submitted but not booked is invisible to the lead.** An audit or plan lead who closes the tab at the calendar has given full details and gets nothing. Recovery depends on Lakshya noticing a Slack card.
3. **Owner alerts may be Slack only.** `notifyOwner` returns early without `RESEND_API_KEY`. Lakshya should check Vercel for the key (Maya's item 3).
4. **Nobody measures speed to first reply.** The Asana card has a creation time; nothing records when Lakshya replied. Lead response speed is the variable small service firms most often lose deals on, and it is free to measure.
5. **Two on-screen promises depend on manual work** (shot list PDF, weekly note).

**Fixes, all on free tools.**
- Resend free tier (3,000 emails a month) for transactional email. Verify echopulse.media (DNS records), set `RESEND_API_KEY` and `RESEND_FROM=support@echopulse.media` in Vercel, then add one `sendEmail` call per form in `/api/lead` keyed on `source`. Reply-to Lakshya's inbox so a reply starts a real conversation.
- Proposed confirmation copy (only promises allowed by this brief):
  - Free audit, submitted: Subject "Your free audit with Lakshya". Body: "Thanks, {first name}. Your answers are in. If you have not picked a time yet, here is the calendar: {booking link}. After the call, your written report arrives within 2 business days. Lakshya, EchoPulse Media."
  - Free edits: Subject "Your 2 free edits". Body: "Thanks, {first name}. Once we can open your footage, your 2 edited videos come back within 48 hours. If the link needs access, we will ask by reply. Want to plan what comes next? Book 15 minutes with Lakshya: {booking link}."
  - Plan intake: Subject "Your {plan} questions are in". Body: "Thanks, {first name}. If you have not picked a time yet: {booking link}. On the call Lakshya will confirm the scope and the first two weeks. Prices are on https://echopulse.media/pricing."
  - Shot list: attach or link the PDF directly.
- Submitted-not-booked reminder: the cal-webhook already receives the booking with the email. Each morning, compare yesterday's `free_audit` and `plan_intake` leads with bookings by email (a 20-line scheduled route or a manual Asana filter at first) and send one personal reminder from Lakshya with the calendar link. Start manual this week; automate once volume justifies it.
- Speed to lead: add an Asana custom field "First reply at" (free) and a weekly median. Keep the target internal; do not publish a reply time.
- Newsletter: route to a list (MailerLite or Brevo free) or change the copy (2.20).

**Impact H, effort M.** Measure: share of `free_audit_submit` that reach `free_audit_booked` (before and after the reminder); share of `plan_intake_submit` that reach `booking_confirmed`; median time to first reply in Asana; free edits to booked call rate.

### 3.3 Tracking gaps

What is good: one analytics wrapper (`lib/analytics.ts`) with a documented event table; a document-level listener that tracks every booking, free edits, free audit and Pilot link with a `location`; first-touch attribution sent with every lead; per-step audit events; booking attribution back to the page and button.

Gaps, in order of value:
1. **GA4 setup is unverified.** `docs/tracking.md` section 5 lists owner tasks (key events `booking_confirmed`, `free_edits_submit`, `plan_intake_submit`, and add `free_audit_submit`; custom dimensions; cal.com as an unwanted referral; Cal.com redirect; webhook). Until these are done, the events exist but cannot be reported. Effort S for Lakshya, 30 minutes.
2. **Bookings counted only in the browser.** `booking_confirmed` relies on Cal.com's embed message or the /booked redirect (the redirect is not on Cal.com's free plan). Bookings made from a Cal.com link in an email or DM never reach GA4. The webhook knows every booking. Fix: each Monday, reconcile Asana bookings by source against GA4 `booking_confirmed` in one sheet; later, send the webhook booking to GA4 with the free Measurement Protocol.
3. **No outcome after the lead.** Nothing records held, no-show, Pilot sold, plan sold. Add Asana pipeline sections or fields and a weekly count by first-touch source. This is the only way to know whether the blog or the homepage makes money.
4. **Free edits form steps and errors** not tracked (known): add `free_edits_step`, `free_edits_error`.
5. **Booking modal opens** not tracked (1.4): add `booking_modal_open`.
6. **New locations needed** for the fixes above: `blog_sticky`, `free_edits_success`, `booked`, `shot_list`, `pilot_hero`.
7. **Newsletter and resource signups land in the sales pipeline.** They inflate "New Lead" in Asana. Tag or route them separately.
8. **Clarity is loaded but not used as a funnel tool.** Set up free Clarity funnels for /free-audit (page view, step 1, step 6, calendar) and /pricing, and save filters for phone sessions from Google.
9. **No full Search Console query export** in the repo (Tom's next step). Without it there is no data for brand or short service queries.

### 3.4 Copy-rule notes found on the live pages

These are not conversion bugs, but they conflict with the rules given for this audit; Lakshya should decide.
- The payment-card reassurance phrase appears on most pages (homepage, /pricing, /pilot, /free-edits, /about, /faq, service pages, `lib/pricing.ts` `FREE_SAMPLE.per` and `PRESENCE.terms`).
- "Replies within 3 hours in the workday" (Presence Engine scope) is repeated on /faq, /services, /pricing, /what-is-echopulse-media and as a sitewide hero stat on the homepage.
- Orange uppercase eyebrows on /pilot and /booked.
- Pronouns for Lakshya on /book, /faq, /about/lakshya-soni, the Whites and Brights case study and /compare/ai-search-services.

### 3.5 Prioritized top 15

Ranked by expected booked calls per hour of work, given that the homepage and the blog carry the site.

| # | Fix | Pages | Impact | Effort | Measure |
|---|---|---|---|---|---|
| 1 | Turn on Resend and send a confirmation email from every form, with the booking link | all forms, `lib/email.ts`, `/api/lead` | H | M | submit to booked rate; replies to confirmations |
| 2 | Recover leads who submit the audit or plan questions but do not book: one personal reminder with the calendar link next morning (manual now) | /free-audit, plan intake | H | S | `free_audit_submit` to `free_audit_booked`; `plan_intake_submit` to `booking_confirmed` |
| 3 | Put the two verified proof lines as text under the homepage hero, on phones too, and on /pilot, /about and the niche pages | /, /pilot, /about, /[icp]/[service] | H | S | homepage `book_call_click` and `free_edits_click` per 100 sessions |
| 4 | Rewrite titles and meta descriptions of page 1 posts with 0% CTR, starting with best-content-agency-for-startups-2026 and how-to-choose-a-personal-branding-agency | blog | H | S | GSC clicks and CTR per post, 28 days before and after |
| 5 | Add a sticky action bar on blog posts on phones | /blog/[slug] | H | S | `location: blog_sticky` clicks and submits |
| 6 | Match the blog button to the post: 2 free edits first on video and ad posts, the audit first on search, branding, website and automation posts | blog | H | S | submits per 100 post sessions, 4 weeks before and after |
| 7 | Give the free edits success screen a next step (book a call, see the work) | /free-edits | H | S | `book_call_click {location: free_edits_success}` |
| 8 | Ship Dana's /free-audit H1 and sub, pull the first choice into the first phone screen, delete the plan grid | /free-audit | H | M | form start rate; step 1 to step 6 completion |
| 9 | Make /pilot start the Pilot: "Start the $299 Pilot" opens the plan intake, add proof and an "after you start" block, remove the eyebrow | /pilot | H | S | `plan_intake_submit {plan: pilot}` |
| 10 | Add a booking button under the four price tiles on /pricing and order phone cards Pilot, Presence Engine, Growth | /pricing | H | S | `book_call_click {page: /pricing}`; `plan_select` |
| 11 | Cut the homepage hero to two buttons and a pricing link; move the audit link lower; replace the "3h" stat with a verified number | / | M | S | homepage first-screen click share in Clarity |
| 12 | Move the audit detour below the calendar on /book, add Lakshya's photo, remove pronouns | /book | M | S | `booking_confirmed {booked_from: /book}` |
| 13 | Finish the GA4 owner setup, track modal opens and free edits steps, and log held, no-show and sold in Asana by source | tracking | M | S | a weekly source to sale table exists |
| 14 | Add free audit and 2 free edits to the mobile menu, add a "Who we work with" route, point FAQ at /faq | nav | M | S | nav-located clicks |
| 15 | Keep promises true and proof clean: send the shot list PDF on screen, fix or start the weekly note, confirm or remove the Working With God case study, label the founder story | /resources, blog, /case-studies | M | S | fewer manual sends; no unconfirmed proof live |

**If only one thing ships this week:** items 1 and 2 together. They cost one afternoon plus DNS records, they work on the leads the site already earns, and nothing else on this list converts a person who has already handed over an email.
