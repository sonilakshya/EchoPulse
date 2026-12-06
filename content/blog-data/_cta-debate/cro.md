# Blog CTA system: the free audit (CRO view)

Author: CRO and offer-design seat. Date: 6 December 2026. Status: proposal for debate, no code changed.

## 0. What is wrong today (from the code)

- `components/BlogSideCTA.tsx`: both rail cards open with an uppercase eyebrow ("15 MINUTES, FREE", "$299, ONE-OFF"). `reference/web.md` bans eyebrow labels. The sub copy is 12px grey, the button is a small 7px-padded pill, and only the pill or the underlined text is a link, so the card looks like a note, not a thing to press. The card is not a whole-card click.
- The offer is the call itself ("The first 3 things I'd fix on your site"). The reader is asked to give 15 minutes before getting anything they can picture. "No pitch" style reassurance has been written around it because the ask is weak, not because the reader asked.
- `components/BlogFooterCTA.tsx`: the closing card has an uppercase orange chip (`blog-cta-chip`), which is the same eyebrow pattern.
- Rail links are plain anchors with no `onClick`; clicks are only counted because `components/AttributionTracker.tsx` listens for Cal.com and `/free-edits` hrefs. Any new destination (an `/audit` page) is invisible to analytics until that listener knows it.
- On phones the relevant bar is `components/BlogStickyBar.tsx` (shows after 50% scroll), not `MobileStickyCTA.tsx`, which is suppressed on `/blog`.
- `lib/links.ts` has a hard rule: three CTA labels only, and the label must match what the next screen does. It records that "Get a free content audit" was retired because it opened a call booking. Any audit label must therefore lead to a screen that is about the audit, not straight to a calendar. This is the single most important constraint on the design below.

## 1. Offer mechanics

### What the free audit is (scope)

It is a small, honest sample of the month-one audit already sold inside Growth (`lib/pricing.ts`, GROWTH scope: "Month-one audit of your site, Google profile, socials and what ChatGPT, Claude, Gemini and Perplexity say about you, with fixes ranked and tracked"). That gives a clean ladder: free audit (snapshot) to Pilot $299 (includes "Content audit + 30-day plan") to Presence $399 a month or Growth $1,997 a month (full audit, tracked).

Scope, fixed so it can be done the same way every time:

1. **What AI says about you.** A small set of buyer questions (for example "best [service] in [city]", "[business name] reviews", "who should I hire for [service]") asked in ChatGPT, Perplexity and Google (AI Overviews). Screenshots of each answer: are you named, is what it says true, who is named instead.
2. **Your website.** The first three fixes, ranked (the current "first 3 things I'd fix", kept, because it is concrete). Includes Google Business Profile and structured data where it applies.
3. **Your socials.** One or two fixes on the main profile the reader names.
4. **Time back (optional).** One job that could be automated, only if the reader filled in the "what takes most of your week" question.

Out of scope, said plainly on the page: a full SEO crawl, competitor reports, rewriting anything.

Decision for Lakshya: the number of questions per AI tool (I suggest five, so it fits one screen and one page), and whether Claude and Gemini are included or only the three the reader knows.

### How it is requested: recommend form first, then calendar (one flow, two steps)

| Option | Conversion | Lakshya's time per lead | Verdict |
|---|---|---|---|
| A. Card links straight to Cal.com, intake as Cal.com booking questions | Fewest steps | Every booking costs prep plus call, no filter before the slot is taken | Breaks the label rule in `lib/links.ts` (label says audit, screen says calendar). No partial capture. |
| B. Short form only, recorded video sent later, call optional | High form completion | Highest: a video for every request, including people who will never buy | Good for volume, bad for one founder's week, and gives no reason to show up to a call. |
| **C. `/audit` page: 4-field form, then the Cal.com calendar inline, prefilled** | One extra screen, offset by a clear promise and partial capture | Prep only for people who booked; the form filters the rest | **Recommended.** Reuses the pattern that already exists for plans (`PlanIntakeModal` posts to `/api/lead`, then `planBookUrl` prefills Cal.com notes). |

Form fields (step 1, saved to `/api/lead` with `source: 'audit_request'` before the calendar shows, so an abandoned booking is still a lead in Asana and Slack):

1. Website URL (required)
2. What you sell, and the city or area you serve (required, one line)
3. Name and email (required)
4. Main social profile link (optional)
5. "What takes most of your week?" (optional, needed for the automation idea)

Step 2: the Cal.com calendar inline on the same page, with these answers prefilled into the booking notes (the webhook in `app/api/cal-webhook/route.ts` already prints `responses` and `metadata` to Slack and Asana).

### When it is delivered: prepared before, shown live, written summary after

- Before the call: Lakshya runs the questions and captures the screenshots.
- On the 15-minute call: he walks through it. This keeps the reason to show up and gives the call a fixed agenda, which is what makes "15 minutes" believable.
- After the call: a one-page PDF (house style, `echopulse-pdf` skill) with the screenshots and the ranked fixes. It is the thing the reader keeps, and it is what makes the label "free audit" true, not just "free call".
- Next step on that page: the $299 Pilot for people who want the fixes done in 14 days; Presence $399 a month or Growth $1,997 a month for ongoing work. Prices from `lib/pricing.ts` only.

Test later, not at launch: an async arm ("Rather not get on a call? I'll send a short video instead.") to measure how much conversion the call itself adds against the time a video costs.

### Capacity guard

1. The form is the first filter: no website URL, no audit (route those readers to the free edits or the newsletter instead).
2. Cal.com booking limits on the event (limit per day or per week) are the hard cap. When slots run out the calendar shows the next free week, which is honest scarcity.
3. Lakshya times the first five audits and writes down the real minutes. That number, not a guess, decides the weekly cap.

**Decisions for Lakshya (do not publish any of these until he chooses):** any turnaround promise (for example "before your call" is safe; "within 48 hours" is not unless he wants it), a weekly number of audits, whether the call stays 15 minutes or becomes 20 for the audit (the Cal.com event offers several lengths), and whether to add a fourth CTA label to the three-label rule in `lib/links.ts` (needed: "Get my free audit").

## 2. What works now: research (verbatim, with sources)

### Free audit offers in market

1. **Proven ROI**, https://provenroi.com/ai-visibility-audit. Headline "Does AI Recommend Your Business?". Promises "See how AI describes you", "Know what to fix first", "Keep a printable report". Report: "Visibility score, platform breakdown, entity authority, and a prioritized action plan you can download." Form: website, company name, work email, industry (optional). Button: "Get My Free AI Visibility Audit". Guard: "Your work email must match your website domain." Also: "Illustration of the report structure only. Labels are placeholders, not real scores or findings." Lesson: a sample report image works even when labelled as illustrative; a domain-matched email is a cheap qualifier. Their "Not a sales pitch." line is exactly the kind of line our rules ban.
2. **HubSpot AI Search Grader**, https://www.hubspot.com/aeo-grader. Headline "AI Search Grader: Free One-Time AEO Brand Check, No Account Required". Sub: "a free, one-time check that reveals what ChatGPT, Perplexity, and Gemini say about you". Fields: company name, location, product or services, industry. Lesson: the big players ask for location and what you sell, the same two fields we need.
3. **BrightLocal**, https://www.brightlocal.com/free-local-seo-tools/local-ai-visibility-checker/. "Find out how your business is showing in AI search". "Just enter your email, fill in your location's details and you'll get a personalized PDF report in your inbox." Button: "Get your check". Lesson: local businesses respond to "your location", which suits real estate agents and business owners.
4. **Insites** (tool for agencies), https://insites.com/resources/free-ai-visibility-audit/. "Enter any business website to see how it performs in ChatGPT, Perplexity and Gemini. No sign-up required." "Results in under 60 seconds". Button: "Run a free audit". Lesson: automated AI checks are now a commodity; a free human audit has to win on judgement (what to fix first), not on the score.
5. **Red Evolution**, https://redevolution.com/free-video-based-website-audit. "free, personalised video showing you how to improve your online presence". "Simply fill in the form and we'll send you your audit." Form first, video after, call offered separately.
6. **Hook Agency**, https://hookagency.com/?p=11513. "Free 10-Minute "Winning Website" Audit Just For You". "We will go through your site, and show you how to implement with a 10 minute video." Fields: name, email, phone, website URL. Turnaround: "max 10 days". Also offers "Book an Intro Call." Lesson: a long stated turnaround still gets used; we should not promise one we cannot keep.
7. **Lilach Bullock**, https://www.lilachbullock.com/ai-citation-audit-small-business/. An article teaching the DIY AI citation audit, ending in "Book a free 30-minute call" and "Run the free check". Closest to our model: content teaches the audit, the CTA offers to do it for you.
8. **WebFX**, https://www.webfx.com/seo/services/ai-brand-visibility-audit/. Paid: "typically takes 30 business days", button "Send Me a Proposal". Useful contrast: the full audit is a paid product; our free one is a snapshot.

Pattern: almost everyone uses a short form first (URL plus a location or industry field), and the deliverable is a named artifact (report, PDF, video). Straight-to-calendar audit offers were rare in what I found. I could not find an independent study comparing form-first and calendar-first for audits, so that choice is a judgement, to be tested (section 5).

### Primary data I could verify

- Unbounce Conversion Benchmark Report 2024, https://unbounce.com/conversion-benchmark-report/: "The median conversion rate across all industries is 6.6%." "Conversion benchmarks backed by 57M+ conversions and 41K+ landing pages". "Landing pages written at a 5th to 7th grade level convert at 11.1%". "simple and shorter copy typically leads to healthier conversion rates". Use: write `/audit` in plain short sentences; it supports building the page and keeping it short.
- HubSpot, https://blog.hubspot.com/marketing/personalized-calls-to-action-convert-better-data: "After analyzing and comparing more than 330,000 CTAs over a six-month timeframe, we discovered that personalized CTAs convert 202% better than basic CTAs." Use: personalise the card by the post's `icp` and `service` (we already have both server side).
- Same HubSpot page, a table attributed to Grow and Convert, rough conversion rates: "Generic end of post CTAs" 0.5% to 1.5%; "Sliders and bars" 1% to 5% (ranges written with a dash on the page). Use: the generic closing card is the weakest slot; the phone bar and the in-article card matter more.
- SOCi, https://www.soci.ai/news/in-ai-driven-discovery-few-brands-are-chosen-most-disappear/: "Analyzing more than 350,000 locations across 2,751 multi-location brands," "ChatGPT recommends just 1.2% of brand locations, compared to an average 35.9% appearance rate in Google's local 3-Pack,". Use: a sourced reason on `/audit` why ranking on Google does not mean ChatGPT names you. Cite it as SOCi's study of multi-location brands, not as a fact about the reader.

## 3. Placement and design

### Which offer goes where

| Slot | Video and ad posts | SEO, blog, website, automation, apps posts | LinkedIn and personal-brand posts |
|---|---|---|---|
| In-article intro card (after the answer paragraph) | Free 2 edits (keep) | **Free audit** | **Free audit** |
| Desktop rail, card 1 | Free 2 edits (keep) | **Free audit** | **Free audit** |
| Desktop rail, card 2 | Free audit | Proof: MagicBNB (SEO, blog) or Whites and Brights (automations, apps, websites) | $299 Pilot |
| Mid-article compact card | Free 2 edits | Free audit | Free audit |
| Closing card | Free 2 edits, audit as the text link | Free audit, proof as the text link | Free audit, Pilot as the text link |
| Phone bar (`BlogStickyBar`) | Free 2 edits | Free audit | Free audit |

Why the Pilot drops out of the lead slots: a cold reader from search will not pay $299 from a sidebar; the Pilot is the step after the audit, offered on the `/audit` page, on the call and in the PDF. It stays as card 2 only on LinkedIn posts, where the reader is closest to "do this for me".

Why video posts keep free edits first: it is the only offer that delivers before any call, and the reader of a video post has footage. The audit sits second.

### Personalisation (headline by `icp`, extra line by `service`)

Headline by icp (questions the reader can picture themselves asking ChatGPT):

- real-estate: "When someone asks ChatGPT for an agent in your city, are you named?"
- founders: "What does ChatGPT say when someone asks about your company?"
- coaches: "Does ChatGPT recommend you when someone asks for a coach?"
- business-owners: "Does ChatGPT name your business when a customer asks?"
- dtc (post-mapped only): use the founders line.

Body (all): "I ask ChatGPT, Perplexity and Google what your buyers ask, then show you what they said and the first fixes for your site and socials. Free, 15 minutes with Lakshya."

Extra line by service: automations "Plus one job you could hand to automation."; websites-funnels "Plus the first three fixes on your site."; linkedin-ghostwriting "Plus what to change on your profile."; seo-aeo and blog-production nothing extra (the headline is the service).

Button label (all): "Get my free audit". Proof line under the button, small: "MagicBNB: 5.8 to 4,803 daily Google impressions." linking to the case study. For automation and apps posts: "Whites and Brights saved over $3,400, by our estimate with the client." linking to its case study.

### Visual hierarchy (house style)

- No eyebrow labels anywhere (rail, closing chip). The headline is the first thing read.
- Rail card 1: frosted card `rgba(255,255,255,0.62)`, 1px hairline, 16 to 20px radius, 20px padding (up from 14). Headline 17 to 18px 800 ink. Body 14px `#5A574F`. One orange pill button, 48px tall, full card width, arrow icon. Proof line 12.5px below a hairline.
- Rail card 2: same card, no button; a single underlined ink text link with an orange underline. Visually quieter so card 1 wins.
- Closing card: keep the dark ink card (it is the featured card), drop the chip, headline is the icp question with the second clause in orange, one orange button, one quiet text link.
- In-article card: keep ink background and orange button (already 44px), copy swapped to the audit.
- One primary per card: orange on light cards, orange on the ink card. Never two filled buttons in one card.

### Whole-card click and tap targets

- Use the pattern in `reference/web.md`: card `position: relative`, the real `<a>` inside gets `::after { content:''; position:absolute; inset:0 }`, the anchor stays `position: static`, add its selector to the `transform: none` rule in `app/globals.css` (line 533 area) so `:active` scaling does not break the click. Focus ring via `.card:has(:focus-visible)`. Hover only under `(hover:hover) and (pointer:fine)`: lift 4px, orange border.
- Card 2 and the proof link must sit above the `::after` layer (`position: relative; z-index: 1`) so they stay separately clickable, or be left out of whole-card cards.
- Phone: buttons 48px, full width, `touch-action: manipulation`; text links at least 44px tall (the inline card already does this). Phone bar button 48px, close control 44px.

### Tracking

Do not put `utm_*` on internal links to `/audit`: in GA4 that starts a new session and overwrites the real source (Google, ChatGPT). Use plain parameters instead: `/audit?from=side_rail&post=<slug>`. Keep `blogBookUrl` UTMs only on the external Cal.com link, as today.

New events (add to the table in `lib/analytics.ts` and `docs/tracking.md`, no personal data):

| Event | When | Params |
|---|---|---|
| `audit_click` | Any blog card or bar link to `/audit` (add `/audit` to the `AttributionTracker` listener, like `/free-edits`) | `location` (side_rail_1, side_rail_2, inline_intro, inline_mid, blog_footer, sticky_bar), `page`, `icp`, `service` |
| `audit_form_start` | First field focused on `/audit` | `from`, `post` |
| `audit_request_submit` | Step 1 saved via `/api/lead` | `saved`, `from`, `post`, `ft_*` |
| `book_call_click` | Calendar opened on `/audit` | `location: audit_form` |
| `booking_confirmed` | Existing; `location` will read `audit_form`, `booked_from` `/audit` | existing |

Cal.com link from `/audit`: `bookingUrl({ location: 'audit_form', embed: true, plan: 'audit', prefill })` so the webhook gets `metadata[ep_plan]=audit` plus `ep_location`; add `from` and `post` to the prefilled notes so the Slack message names the post that earned the booking. Mark `audit_request_submit` as a GA4 key event.

## 4. Dedicated `/audit` page vs straight to Cal.com: build `/audit`

Reasons: (1) the three-label rule in `lib/links.ts` requires the next screen to match the label; (2) a place to collect the URL and city before a slot is spent, and to save the lead even if no slot is booked; (3) a link Lakshya can share in DMs and outreach with our own preview (same reason `/book` exists); (4) an answer box and FAQ that can rank and be quoted for "free AI visibility audit".

URL: `/audit` (short, covers site and socials, not only AI). Title and H1: "Free AI visibility audit".

Sections, top to bottom, phone first:

1. H1 and answer box (40 to 60 words): what the audit is, what you get, that it is free and done by Lakshya on a 15-minute call, and that you keep a one-page summary.
2. The form (step 1), visible without scrolling on a phone.
3. What you get: the four scope items above, as orange-tick lines.
4. A sample: a real screenshot of a ChatGPT and Perplexity answer about EchoPulse itself (we can audit ourselves without asking anyone), clearly labelled as our own audit. Never a client's without written permission, never a mock-up presented as real.
5. Why it matters: the SOCi quote with its source.
6. Proof: MagicBNB and Whites and Brights lines only.
7. After the audit: Pilot $299 for the fixes done in 14 days, monthly plans from $399, link to `/pricing`.
8. FAQ (native `details`, FAQPage schema): Is it free? What do I need to send? Which AI tools do you check? What if ChatGPT already recommends me? Do I have to buy anything? (Answer plainly: no, you keep the summary.) No notice periods, no reply-time promises.

Add `/audit` to `SUPPRESSED_PREFIXES` in `components/MobileStickyCTA.tsx` (the visitor is already doing the thing).

## 5. Measurement plan

Baseline first (pull now, last 28 days, GA4 Explore):

- Blog post views on non-video posts.
- `book_call_click` where `location` starts with `side_rail`, `inline_`, `blog_footer`, `sticky_bar`.
- `booking_confirmed` where `booked_from` starts with `/blog/`.
- Bookings per 1,000 blog post views: the primary metric.

Test design: split by post, not by visitor. Pages are server-rendered and cached, so assign each non-video post to an arm by a stable hash of its slug (half keep the current call cards with eyebrows removed, half get the audit). After four weeks swap the arms (crossover), so a few high-traffic posts cannot decide the result alone.

Metrics, in funnel order: card click rate by slot; `/audit` form start rate; submit rate; booking rate; show rate (Lakshya marks in Asana); qualified calls; Pilot or plan sales per call. Guardrail: Lakshya's minutes per booked audit (from his own log), and no-show rate.

Decision rule (proposal for Lakshya to set): run until each arm has a set number of bookings or eight weeks, whichever is first. Blog bookings are low volume, so read the result as a direction plus the funnel shape, not as a significance test. If the audit arm brings more bookings per 1,000 views and the minutes per booking are acceptable to Lakshya, roll it out to all non-video posts. If it brings more bookings but fewer shows or fewer qualified calls, tighten the form before rolling out.

Before/after fallback: if the split is too much work, ship to all non-video posts and compare 28 days after against the 28-day baseline, with the same season caveat noted beside the numbers.

## Summary of the recommendation

Free AI visibility audit as the lead offer on every non-video post; free edits stay first on video posts. Cards link to a new `/audit` page with a 4-field form that saves the lead, then the Cal.com calendar inline and prefilled. Lakshya prepares the audit before the call, walks through it live in 15 minutes, and sends a one-page PDF after, with the $299 Pilot and monthly plans as the next step. Cal.com booking limits are the capacity cap. Eyebrows removed, whole-card click, one orange button per card, headline personalised by icp. New events `audit_click`, `audit_form_start`, `audit_request_submit`; no UTMs on internal links. Test by post-level split with a crossover.

## Round 2

### Push back or concede

**I concede the order.** The panel is clear: nobody wants a live call as step one, and every buyer wanted the AI answers. My round 1 flow (form, then calendar) still made the call the price of the result. I also concede the name: "audit" reads as the cold SEO email that home service owners already get, and "digital presence" means nothing to them. The copywriter is right that the call is where the sale happens. The fix is to make the call step two, booked by people who have already seen something useful.

**I push back on two points.** First, the panel personas are written from research, not measured. They are a strong prior, not data, so the live option stays in the flow and we measure both. Second, the copywriter worries that sending the result first lowers show-up. Lakshya's goal is calls that convert, not a high show rate. Someone who books after reading their own ChatGPT screenshots has already qualified themselves. The send-first step must stay cheap, though. A custom video for every request is the main way Lakshya ends up doing lots of unpaid work, so video goes only to qualified leads.

### Final system

**Name of the free thing:** the free AI check. Headline is always the question, by audience (from the copywriter's table): "When someone asks ChatGPT for [an agent in your area / a coach like you / a business like yours near you], does it name you?" Founders: "What does ChatGPT say about you?" Button: "Check what AI says about me" (the panel's pick). Never "audit", "digital presence", "No pitch".

**Page:** `/ai-check`. H1 is the question. Then a 40 to 60 word answer box, the form, a real sample (EchoPulse's own check, labelled as ours), what you get, the SOCi quote with source, the MagicBNB and Whites and Brights lines, the next step (Pilot $299, plans from $399 a month), and the FAQ. The title tag and meta description can say "free AI visibility check" for search. Add `/ai-check` to `SUPPRESSED_PREFIXES` in `MobileStickyCTA.tsx`.

**Flow (a choice, async by default):**

1. Form on `/ai-check`, posting to the existing `/api/lead` with `source: 'ai_check'`. This creates the Asana card, the Slack message and the owner email it already sends. Fields: name, email, website or Google Business Profile link (required), what you sell and the town or area (required), main social link (optional), and a tick box "Also tell me one thing I could stop doing by hand" (optional).
2. After submit, two paths on the thank-you state:
   - **Default, sent to you:** "Lakshya will send your result by email." No calendar.
   - **Optional, see it live:** "Rather see it on a call? Pick a 15-minute time." This opens the Cal.com calendar inline with `bookingUrl({ location: 'ai_check_live', embed: true, plan: 'ai_check', prefill })`. This is for buyers like Dan who want speed.
3. **What is sent (every qualified request):** a short email with screenshots of what ChatGPT, Perplexity and Google AI Overviews answered to the buyer questions, who was named instead, and 3 fixes written so the reader can do them alone. If they ticked the box, one automation idea too. This is written for Rick and is quick to produce.
4. **Short recorded video:** only for leads that pass the qualifier below, and only if Lakshya chooses. Captions on, for Marco. It goes in the same email.
5. **The call is the next step:** every result email ends with one Cal.com link, tagged `location: ai_check_result` via the existing `bookingUrl`, with the line "Want these done for you, or the fixes in order of payoff? Book 15 minutes." The Pilot $299 and the monthly plans are offered on that call, or in a second email if they do not book. The webhook already prints `metadata` and `responses` to Slack and Asana.

**What qualifies a lead for Lakshya's time:**
- **Qualified:** a real business with a website or a Google profile, a stated town or area, and an audience EchoPulse serves (founders, business owners, coaches, real estate agents).
- **Not qualified** (students, other agencies, no business yet, a duplicate): they get a prewritten email with the questions to ask ChatGPT themselves and a link to the newsletter. It costs zero minutes.
- **Video tier:** only qualified leads, and only up to the weekly cap. Past the cap, a lead gets the written result only, and the page never shows fake scarcity.

**Placements:**

| Slot | Video and ad posts | All other posts |
|---|---|---|
| In-article intro card | 2 free edits | AI check |
| Rail card 1 | 2 free edits | AI check, headline by icp, whole-card click, one orange button |
| Rail card 2 | AI check | Proof by service: MagicBNB (SEO, blog, LinkedIn, branding) or Whites and Brights (websites, automations, apps). The Pilot leaves the rail. |
| Mid-article compact | 2 free edits | AI check |
| Closing card (no chip) | 2 free edits, AI check as text link | AI check, proof as text link |
| Phone bar (`BlogStickyBar`) | 2 free edits | AI check, 48px button |

**Tracking** (add to `lib/analytics.ts`, `docs/tracking.md`, and the `AttributionTracker` listener for `/ai-check` hrefs). No UTMs on internal links: use `/ai-check?from=<slot>&post=<slug>`.

| Event | When | Params |
|---|---|---|
| `ai_check_click` | Any blog link to `/ai-check` | `location`, `page`, `icp`, `service` |
| `ai_check_form_start` | First field focused | `from`, `post` |
| `ai_check_submit` | `/api/lead` saved | `saved`, `from`, `post`, `ft_*` (key event in GA4) |
| `book_call_click` | Live path or result email link | `location`: `ai_check_live` or `ai_check_result` |
| `booking_confirmed` | Existing | `location` shows which path booked |

Asana fields Lakshya sets by hand: qualified yes or no, video sent yes or no, minutes spent, booked, Pilot or plan bought. These give the real numbers: minutes per booked call and paid clients per check.

**Measurement:** same post-level split as round 1. Half of the non-video posts get the AI check, half keep the cleaned-up call card, and the halves swap after four weeks. Primary metric: paid Pilots or plans per 1,000 blog views, read next to Lakshya's minutes per paid client. Secondary: the live path share against the async path, and booked calls from result emails.

### What Lakshya must decide before launch

1. **Turnaround:** whether the page states one at all, and if so which. Until he decides, the copy says only "Lakshya will send your result by email."
2. **Weekly cap:** how many video results a week, set after he times his first five checks. Also whether written results are capped too.
3. **Video tool and format:** Loom or another screen recorder, captions on, and a length limit he sets.
4. **Delivery channel:** a plain email, or a private page per lead (that needs new code).
5. **Number of buyer questions per AI tool:** a fixed set, so every check takes the same time.
6. **The three-label rule in `lib/links.ts`:** whether to add "Check what AI says about me" as a fourth label.
7. **Whether the live calendar path is shown at all** at launch, or added in week five if async bookings are low.
