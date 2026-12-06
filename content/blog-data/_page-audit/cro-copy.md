# CRO copy audit: /free-audit, /youtube-video-editing, /coaches/course-video-editing

Auditor: Dana Whitfield, conversion copy and CRO. Written 6 December 2026. Copy and conversion only. No code was edited.

Files read, section by section: `app/free-audit/page.tsx`, `components/freeAudit/Visuals.tsx`, `components/FreeAuditForm.tsx`, `app/youtube-video-editing/page.tsx`, `app/coaches/course-video-editing/page.tsx`, `lib/videoOfferPages.ts`, `components/videoOffer/*` (VideoOfferView, HeroVisuals, CourseWindow, Players), `lib/pricing.ts`, `lib/links.ts` (CTA labels), `components/PlanButton.tsx`, `components/MobileStickyCTA.tsx`. Inputs: the echopulse-context skill, `content/blog-data/_course-page/personas.md` and `offer.md`, `content/blog-data/free-audit-copy-spec.md`, `content/blog-data/_cta-debate/*`.

How to use this file:
- Every rewrite gives the exact current string (copied from the code) and the new string. Paste the new string in place of the old.
- A rewrite marked **CONFIRM** depends on a fact or a process only Lakshya can confirm. Do not ship it until Lakshya says yes.
- A note marked **OVERLAP (SEO)** or **OVERLAP (UI)** touches the other two audits. I give the copy view; they decide the rest.
- Shared constants: the button labels come from `lib/links.ts` (`BOOK_CALL_LABEL`, `FREE_AUDIT_LABEL`, `FREE_EDITS_LABEL`), and `lib/links.ts` has a rule that a label must match what the next screen does. Every label change below keeps that rule, but changing a shared label is a site-wide decision, so page-specific labels need a prop or a new constant.

Facts the rewrites rely on (and nothing else): prices from `lib/pricing.ts` (Pilot $299, Presence Engine $399 a month, Growth $1,997 a month, Course Sprint $1,997 fixed with the first 3 at $1,497, YouTube Channel $997 a month, one free lesson up to 6 finished minutes after a call, 2 free edits); the 48-hour short-form turnaround; the written audit report within 2 business days of the call; month to month; re-done until you would ship it under your own name; you keep everything made; MagicBNB 5.8 to 4,803 daily impressions; Whites and Brights over $3,400 saved by EchoPulse's estimate with the client; Lakshya's 6 years in marketing, 5 in SEO, 200+ Canadian real estate agents edited for at a media company (that company's clients), EchoPulse founded 2025; competitor prices as published and read on 6 December 2026 (from `offer.md` and the page itself).

---

# Page 1: /free-audit

## 1.1 Scores (1 to 10)

| Section | Clarity | Specificity | Objection handling | CTA pull |
|---|---|---|---|---|
| Hero H1 and sub | 6 | 5 | 4 | 5 |
| Hero parts (the four ticks) | 8 | 6 | 3 | 4 |
| Picker card header and steps 1 to 6 | 7 | 8 | 6 | 6 |
| Picker calendar and booked screen | 9 | 9 | 8 | 8 |
| Hero founder card | 7 | 8 | 6 | 4 |
| Answer box ("What is the EchoPulse free digital presence audit?") | 6 | 7 | 4 | 2 |
| What the free audit checks | 8 | 9 | 5 | 4 |
| What you get, and keep | 8 | 8 | 7 | 5 |
| How it works | 8 | 8 | 6 | 6 |
| Who runs the audit | 7 | 8 | 6 | 3 |
| Who it is for (the ICP questions) | 9 | 8 | 5 | 7 |
| Proof (two clients) | 7 | 9 | 5 | 4 |
| After the audit (plan cards) | 6 | 6 | 3 | 3 |
| FAQ | 8 | 8 | 7 | 4 |
| Final CTA | 8 | 6 | 5 | 7 |

Read on the page as a whole: the depth is excellent and honest. The problem is the frame. The first thing a skeptical owner reads is a product label ("digital presence audit") and a résumé ("6 years in marketing, 5 in SEO"), not the question that makes them want to know the answer. The best hooks on the page (the ICP questions) sit in the ninth section. And a full plan grid with "Choose Growth" buttons sits above the FAQ, which confirms the exact fear the persona panel named: "they audit you, then they sell you."

## 1.2 Top 10 conversion problems, ranked by impact

**1. The H1 sells a product label the buyer does not use, and the panel rejected it.**
Current: `Free digital presence audit for your business,` + orange `done by Lakshya, not a tool.`
Why it costs bookings: every persona in `_cta-debate/personas.md` called "digital presence" meaningless or agency-speak, and Rick read "audit" as a red flag. The question "who does ChatGPT name instead of you?" was the one thing all four wanted answered. The orange half ("done by Lakshya, not a tool") is the strongest differentiator on page one of Google and should stay, but as a tick, not as the headline's payoff.

**2. The hero sub leads with credentials, not with what the buyer gets.**
Current: `6 years in marketing, 5 in SEO. Lakshya checks what buyers and AI tools see, then shows you the fixes live and in writing.`
Why: the reader decides in one line whether the page is about them. "6 years in marketing" is about Lakshya. The same credential appears six more times on the page (hero card, founder block twice, FAQ, final byline, answer box), so here it is wasted space.

**3. A plan grid with "Choose Growth" sits before the FAQ.**
Current heading `After the audit`, three plan cards with buttons `Choose Growth`, `Choose Presence Engine`, `Choose the Pilot`, Growth featured at $1,997 with the pill `Everything handled`.
Why: the visitor has not had the audit yet. A $1,997 featured card and three buy buttons on a free-offer page tell Claire (coach) and Rick (owner) that the call is the pitch. Coaches run this funnel themselves and spot it. It also pulls clicks away from the only action that matters on this page (the picker) into an intake modal for a plan they cannot judge yet.

**4. "Six quick taps" is not true, and a false small claim taxes every true claim after it.**
Current: `Six quick taps tell Lakshya where to look. Then book your 15 minutes.` / `Six quick taps: who you are, what to check, your biggest headache, where your buyers are, your links and your email. About two minutes.` / `Six quick taps, 15 minutes with Lakshya, and a written report with your fixes ranked by impact.`
Why: steps 4, 5 and 6 are typing (what you sell, where, website, socials, name, email). A visitor who hits a text field on step 4 feels tricked at the exact moment drop-off is highest.

**5. Nothing near the button says what the 15 minutes are, so the call reads as a sales call.**
Current picker header sub ends `Then book your 15 minutes.` and the only reassurance is the fine print on step 6: `Free. The live walkthrough and the written report are yours to keep, whether or not you work with us.`
Why: the panel's round 2 finding was clear: Claire books only if the page says what happens on the call and that she keeps the result whatever she decides. The line that "tips her" (copywriter microcopy 1) is missing from the first screen.

**6. The button label repeats the word the panel said repels.**
Current: `Get my free audit` (picker title area, How it works band, FAQ side link, final CTA; constant `FREE_AUDIT_LABEL` in `lib/links.ts`).
Why: all four panel personas preferred `Check what AI says about me`. It says what happens next, in the buyer's voice, and avoids "audit". It also matches the picker's first screen, so it keeps the label rule in `lib/links.ts`.

**7. The best copy on the page is buried in section 9.**
Current: `Who it is for, and the question Lakshya runs first` with `Which agent does ChatGPT recommend in my city, and why is it not me?`, `Who does ChatGPT send customers to in my town?` and so on.
Why: these are the lines a buyer recognises as their own. Below the fold they do no work. On a phone they come after the picker, the answer box, four audit parts, the report mock, the steps and the founder block.

**8. An orange label sits above the featured heading.**
Current: `Where most people start` (pill above `AI search: does ChatGPT recommend your business?`).
Why: it is an eyebrow label in pill form, which the copy rules ban, and it says nothing the buyer needs. The step 2 helper line already says `AI search is where most people start.`

**9. The founder facts risk being read as EchoPulse's own client list.**
Current: `In marketing, starting with video for 200+ real estate agents` (founder block fact) and `Writes MagicBNB's blog, where daily Google impressions grew from 5.8 to 4,803.` (hero card).
Why: "video for 200+ real estate agents" without "at a media company, its clients" reads as EchoPulse's 200 clients, which is not true. The MagicBNB line credits the whole lift to the blog, while the case study says EchoPulse rebuilt the site, built the article library, ran the founder videos and ads and set up tracking. A buyer who clicks through and sees a different story trusts the rest less.

**10. The answer box repeats the jargon and is built for a robot, at the top of the page.**
Current heading: `What is the EchoPulse free digital presence audit?` Answer opens: `The EchoPulse Media free digital presence audit is a hands-on review of how a business shows up online, run by founder Lakshya Soni, who has 6 years in marketing and 5 in SEO.`
Why: for a human it is the third restatement of the hero in third person. It is fine for AI quoting, but it should say the outcome first. OVERLAP (SEO): the answer box exists for AEO; I only change the words, the SEO auditor decides the placement and keyword.

## 1.3 Ready-to-paste rewrites

### Hero H1 and sub (`app/free-audit/page.tsx`)

| Old | New |
|---|---|
| `Free digital presence audit for your business,` | `Free AI visibility audit:` |
| `done by Lakshya, not a tool.` (orange span) | `who does ChatGPT name instead of you?` |
| `6 years in marketing, 5 in SEO. Lakshya checks what buyers and AI tools see, then shows you the fixes live and in writing.` | `Lakshya Soni, founder of EchoPulse Media, asks ChatGPT, Perplexity, Gemini and Google the questions your buyers ask, then checks your website and social. You see the answers on a 15-minute call, then get a written report to keep.` |

OVERLAP (SEO): this is the H1 the copy spec already recommended ("free AI visibility audit" as the primary keyword). If the SEO auditor wants a different keyword, keep the question as the orange half.

### Ticks

Add three text ticks directly under the sub, above the four hero parts (new strings, no old string):
- `Checked by Lakshya, not a tool`
- `Dated screenshots of every AI answer`
- `Written report within 2 business days of the call`

Hero parts (`HERO_PARTS` in `components/freeAudit/Visuals.tsx`):

| Old | New |
|---|---|
| `Who ChatGPT and Google name for you` | `Who ChatGPT, Gemini and Google name, and why` |
| `Titles, speed and the first screen` | `Your first screen, titles and speed, on a phone` |
| `Bio, link in bio and recent posts` | `Bio, link in bio and what your posts say` |
| `Repeat tasks that could run alone` | `Optional: jobs that could run without you` |

### CTAs and the microcopy under them

| Where | Old | New |
|---|---|---|
| Picker card title (`FreeAuditForm.tsx`) | `Get your free audit` | `Check what AI says about you` |
| Picker card sub | `Six quick taps tell Lakshya where to look. Then book your 15 minutes.` | `Six short steps, about two minutes. Then pick a 15-minute time with Lakshya.` |
| Step 6 fine print | `Free. The live walkthrough and the written report are yours to keep, whether or not you work with us.` | `Free. Lakshya runs your searches before the call, and the report is yours whether or not you work with us.` |
| All anchor buttons to `#audit-form` (`FREE_AUDIT_LABEL`) | `Get my free audit` | `Check what AI says about me` |
| FAQ side line | `Anything else? Ask Lakshya on the call.` | `Anything else? Ask Lakshya on the call, or in the notes when you book.` |
| Final lead | `Six quick taps, 15 minutes with Lakshya, and a written report with your fixes ranked by impact.` | `Two minutes of questions, 15 minutes with Lakshya, and a written report with your fixes ranked by impact.` |
| Final byline | `Run by Lakshya Soni, founder of EchoPulse Media. 6 years in marketing, 5 in SEO.` | keep as is (one credential mention at the close is right) |

New microcopy line directly under the hero ticks on desktop, and under the picker title on phones (no old string):
`Lakshya runs the searches before the call. You keep the report either way.`

Note: changing `FREE_AUDIT_LABEL` changes the blog cards too, which the CTA debate already recommended. It needs Lakshya's decision on the three-label rule in `lib/links.ts`.

### Section headings

| Old | New |
|---|---|
| `What is the EchoPulse free digital presence audit?` | `What is the EchoPulse free AI visibility audit?` (OVERLAP SEO) |
| `What the free audit checks` | `What Lakshya checks before your call` |
| `Four parts, checked by hand before the call. The 15 minutes go on what Lakshya found and what to fix first.` | keep |
| `Where most people start` (pill) | delete |
| `How it works` | `What happens after you book` (see the box in 1.4) |
| `Who it is for,` + `and the question Lakshya runs first` | keep, move up (see order) |
| `What this work has done,` + `for two clients` | `What fixing it did` + orange `for two clients` |
| `After the audit` | `After the audit, if you want help` |
| `Questions about the free digital presence audit` | `Questions about the free audit` |
| `Find out who AI recommends` + `instead of you.` | keep (it is the best line on the page) |

Answer box text (`ANSWER`), old:
`The EchoPulse Media free digital presence audit is a hands-on review of how a business shows up online, run by founder Lakshya Soni, who has 6 years in marketing and 5 in SEO. Lakshya runs real buyer questions in ChatGPT, Perplexity, Gemini and Google AI Overviews (a free AI visibility audit), then checks the website, schema, Google Business Profile, social profiles and the repeat tasks worth automating. It ends with a 15-minute live walkthrough and a written report within 2 business days.`
New:
`The EchoPulse Media free AI visibility audit shows founders, business owners, coaches and real estate agents what ChatGPT, Perplexity, Gemini and Google AI Overviews say when buyers ask for what they do, and who gets named instead. Lakshya Soni, the founder, also checks the website, Google Business Profile and social profiles, walks through the findings on a 15-minute call, then sends a written report within 2 business days.`

### Objection handling (new FAQ entries, add near the top of `FAQ`)

1. Q: `Is the call a sales call?`
   A: `The call is the audit. Lakshya shows you the AI answers, then your website and social, then the first fixes. If you ask what EchoPulse would do, you get the options and the prices. If you do not ask, the call ends with the fixes, and your report follows within 2 business days.` **CONFIRM** (it matches the existing FAQ "Nothing, unless you ask", but Lakshya must run calls this way).
2. Q: `What if ChatGPT already names me?`
   A: `Then the report shows for which questions, in which tools, and what they get wrong about you, such as old prices or the wrong area. Plus the website and social fixes that keep you named.`
3. Q: `How long does it take me?`
   A: `About two minutes to answer the questions, then the 15-minute call. Lakshya does the searches and the reading before you join.`

Keep the existing `Is the audit really free?`, `What do you need from me?` (it already carries `Lakshya never asks for logins or passwords`) and `What happens after the audit?` answers. They are good.

### Risk reversal (only true things)

Group the true reassurances into one strip directly under the picker on desktop and under the hero ticks on phones (no old string):
- `Free, and the report is yours to keep`
- `Lakshya never asks for logins or passwords`
- `Make every fix yourself, or ask EchoPulse to`

### Proof framing

| Where | Old | New |
|---|---|---|
| Hero founder card (`HeroFounder` in Visuals.tsx) | `Writes MagicBNB's blog, where daily Google impressions grew from 5.8 to 4,803.` | `For MagicBNB, EchoPulse rebuilt the site and built the article library: daily Google impressions went from 5.8 to 4,803.` |
| Founder block fact | `In marketing, starting with video for 200+ real estate agents` | `In marketing, starting at a Canadian real estate media company, editing for its 200+ agent clients` |
| Founder block fact | `In SEO, now including the MagicBNB blog Lakshya writes` | keep |
| Founder lead | `Lakshya runs every free audit, start to finish, with 6 years in marketing and 5 in SEO behind it. Lakshya is also an engineer who builds websites, writes articles and edits video, so every fix in your report is one a builder would actually ship.` | `Lakshya runs every free audit, start to finish. Lakshya also builds websites, writes articles and edits video, so every fix in your report is one a builder would actually ship.` |
| MagicBNB proof card | `MagicBNB's average daily Google impressions, April 2026 against 1 to 16 November 2026 (Google Search Console). Lakshya writes the blog, and EchoPulse rebuilt the site and built the article library. One client, not a typical result.` | keep (it is accurate and honest) |

### Plans section ("After the audit"), replace the three cards with one block

Old: three `fa-plan` cards with `PlanButton` buttons, the Custom band and `Monthly plans are month to month. See everything in each plan`.
New (heading `After the audit, if you want help`), lead:
`Most fixes in the report are ones you or your team can make. If you would rather hand them over, there is the $299 Pilot (14 days, one-off), Presence Engine at $399 a month, or Growth at $1,997 a month. Lakshya will say on the call which one fits, or that none does yet.`
Second line (the pricing anchor):
`Growth starts with a fuller version of this audit in month one: your site, Google profile, socials and what ChatGPT, Claude, Gemini and Perplexity say about you, with fixes ranked and tracked.`
Link: `See what each plan includes` to `/pricing`. Under it: `Monthly plans are month to month.`
No buy buttons on this page. Prices interpolated from `lib/pricing.ts` as today.

### How it works step text

| Old | New |
|---|---|
| `Six quick taps: who you are, what to check, your biggest headache, where your buyers are, your links and your email. About two minutes.` | `Six short steps: who you are, what to check, your biggest headache, where your buyers are, your links and your email. About two minutes, mostly taps.` |
| `15 minutes on a video call. The AI answers first, then your website and social, then the fixes that matter most.` | keep |

### The order of sections

Current: Hero and picker, Answer box, What it checks, What you get, How it works, Who runs it, Who it is for, Proof, After the audit (plans), FAQ, Final CTA.

New:
1. Hero and picker (with the new ticks and microcopy)
2. Who it is for, and the question Lakshya runs first (moved up from 7th: it turns a generic page into "this is about me")
3. Answer box plus the AI answer mock (OVERLAP SEO on placement)
4. What Lakshya checks before your call
5. What you get, and keep
6. What happens after you book (the renamed How it works, see 1.4)
7. Who runs the audit
8. Proof (two clients)
9. FAQ (with the three new objections at the top)
10. After the audit, if you want help (the compact block, no buttons)
11. Final CTA

## 1.4 Missing pieces that would lift conversion

1. **A "what happens after you book" box beside the picker.** The booked screen already has the best copy for this, and it is invisible until after booking. Put it on the page:
   `What happens after you pick a time`
   1. `The invite lands in your inbox.`
   2. `Lakshya asks ChatGPT, Perplexity, Gemini and Google AI Overviews what your buyers ask, and reads your site and profiles on a phone.`
   3. `On the 15-minute call: the AI answers first, then your website and social, then the first fixes.`
   4. `Your written report within 2 business days of the call.`
2. **An objections block** (the three FAQ entries in 1.3, shown open, not inside the accordion, right under "What you get").
3. **A real sample report.** The mocks are honestly labelled "Example", which is right, but the panel's main doubt is "what am I actually getting?". An audit of EchoPulse's own business, labelled as EchoPulse's own, is a verifiable sample. **CONFIRM**: only once it exists.
4. **A sticky mobile CTA.** `/free-audit` is in `SUPPRESSED_PREFIXES`, so once a phone visitor scrolls past the picker there is no way back except three in-page buttons. Add a page-specific bar that shows only when `#audit-form` is out of view: label `Check what AI says about me`, tap scrolls back to the picker. OVERLAP (UI).
5. **The pricing anchor** in 1.3 (Growth's month-one audit). The page deliberately gives no dollar value for the audit, which is right; the anchor shows depth without inventing a figure.

## 1.5 Persona read

**Persona 1, Dana (business coach, 60-video channel, $3k to $10k program).**
- Hero: "Free digital presence audit" does not register as hers. The orange "done by Lakshya, not a tool" earns a second look. She scrolls.
- Picker: step 1 card "Business coach or consultant" is a relief; she is named. Steps 2 and 3 are easy taps. Step 4 "Who do you coach, and where are they?" is good.
- Drop-off point: the plan grid. She reaches "After the audit" with a featured $1,997 card and "Choose Growth" before she has read the FAQ. She runs this exact funnel with her own clients and closes the tab: "I know what this call is." If she gets past it, the FAQ "What happens after the audit? Nothing, unless you ask" is the line that brings her back, and it is the second-last section.
- What keeps her: the ICP question "Does ChatGPT recommend me when someone asks for a coach like me?" moved to the top, the microcopy "You keep the report either way", and the plans reduced to a quiet paragraph.

**Persona 4, Tom (founder, weekly channel, wants competitors vs him).**
- Hero: "6 years in marketing, 5 in SEO" is the first thing Tom reads after the H1; he skims past résumé lines. He wants "what does ChatGPT say about my category". The AI answer mock ("Competitor A, B, C ... Your business: not named") is what sells him, and it sits in section 2, below the picker on phones.
- Picker: fine until step 4 hits two text fields after the card promised "six quick taps". He finishes, because he is curious, but notices.
- Drop-off point: the calendar. He books only if a slot this week is visible right there. If none is, there is no reason given to wait.
- What keeps him: the H1 question, the mock near the top, an honest "Six short steps" label.

## 1.6 Overlap notes for the other auditors

- OVERLAP (SEO): the title tag `Free Digital Presence Audit and AI Search Audit by Lakshya`, the meta description, OG title, the H1, the answer box heading and the schema `name` all say "digital presence". My copy view is to move to "free AI visibility audit" (the spec's choice). The SEO auditor owns the final keyword.
- OVERLAP (UI): removing the `Where most people start` pill, the sticky bar for `/free-audit`, and moving the "Who it is for" list up the page.

---

# Page 2: /youtube-video-editing

## 2.1 Scores (1 to 10)

| Section | Clarity | Specificity | Objection handling | CTA pull |
|---|---|---|---|---|
| Hero H1, sub, price line, chips, buttons | 5 | 6 | 4 | 5 |
| Hero visual (MonthBoard) and founder card | 7 | 7 | 4 | 3 |
| Answer box and facts | 8 | 9 | 5 | 3 |
| Real edits, not mockups | 7 | 6 | 5 | 4 |
| Who it is for | 7 | 6 | 4 | 3 |
| Problem ("You already recorded it.") | 9 | 8 | 6 | 5 |
| What $997 a month buys | 8 | 9 | 7 | 4 |
| Four steps | 8 | 8 | 6 | 3 |
| Plans | 7 | 8 | 6 | 6 |
| Proof strip ("No YouTube case study yet.") | 7 | 8 | 5 | 3 |
| Compare | 8 | 7 | 6 | 4 |
| Detail sections (cost, Shorts, videos, hire, course) | 7 | 8 | 5 | 3 |
| Who edits your videos | 7 | 7 | 6 | 2 |
| Long-form work you can watch | 6 | 6 | 4 | 3 |
| Is it a fit? | 8 | 8 | 7 | 3 |
| FAQ | 8 | 8 | 7 | 4 |
| Close | 6 | 5 | 4 | 5 |

Read on the page as a whole: the offer is clear and countable, the problem section is the best writing on the site, and the honesty about no case study is right. What costs bookings: a generic H1 that makes a promise the page cannot prove, a hero that asks for a call with no reason given, and the top buyer objections ("same editor?", "will it look like a hype channel?") are never answered. Seventeen sections bury the founder and the price anchor.

## 2.2 Top 10 conversion problems, ranked by impact

**1. The H1 is generic and implies a retention result with no proof.**
Current: `YouTube video editing` + orange `that keeps people watching`.
Why: every editing shop says this. It names neither the buyer nor the deliverable, and "keeps people watching" is a performance claim the page itself refuses to make two sections later (`Guaranteed views or subscribers. Nobody can promise those honestly.`). Tom (persona 4) also reads it as the "aggressive internet-marketing editing" he is trying to avoid.

**2. The hero asks for a call and gives no reason to take it.**
Current: primary button `Book a free 15-minute call` (shared `BOOK_CALL_LABEL`), secondary `Try 2 free edits`, no microcopy.
Why: a cold buyer does not know what the call is for. The plan already has its own label (`CHANNEL.cta`: `Book a channel call`) and it is not used in the hero. And "2 free edits" does not say they are short edits, so a long-form buyer expects a free long video and is disappointed at /free-edits.

**3. The close promises one action and the button does another.**
Current: heading `Send one recording.` + orange `See what comes back.`; body `Book a 15-minute call to talk about the channel, or start with 2 free edits from footage you already have.`; primary button `Book a free 15-minute call`.
Why: "Send one recording" is the free-edits action, but the filled button books a call. The reader who acts on the headline clicks the wrong thing.

**4. The top objection, "is it the same editor every week?", is answered in a way that worries the buyer.**
Current: `A small team led by Lakshya, so there is cover when one person is away` (compare table) and `Lakshya leads every channel personally and works with a small delivery team, so there is always someone to edit when one person is away.` (founder section).
Why: persona 4's number one fear is editor churn ("Same editor every week is the thing he is buying"). "Cover when one person is away" reads as "your editor rotates". There is no FAQ on it.

**5. A free long-form test edit is promised without approval.**
Current (FAQ): `A single long-form test edit can be arranged on a call.`
Why: it is not in `lib/pricing.ts` or the skill. An unapproved promise either costs Lakshya unpaid long-form hours or gets walked back on the call, which kills trust at the moment of decision.

**6. Proof is framed weakly and away from video.**
Current: hero founder card `Writes MagicBNB's blog, where daily Google impressions grew from 5.8 to 4,803.`; work note `Every clip here is client work from [our work page](/work). Shorts play muted.`; proof H2 `No YouTube case study yet.` + `Here is what we can show.`
Why: the hero credential is an SEO blog on a video page. The real edits never say whose channel they are, so they read as anonymous. And the proof section headline leads with what is missing. Honesty belongs in the body line, not as the biggest words in the section.

**7. The cost table makes EchoPulse look like the most expensive option, with no per-unit math.**
Current rows: `Tasty Edits | $327 per video, or $278 each in an 8-pack`, `Vidchops | $495 a month`, `Vidpros | From $1,000 a month`, then EchoPulse `$997 a month`.
Why: a buyer scanning the price column sees $997 near the top. The page never does the arithmetic that shows what $997 buys against a per-video price.

**8. The style objection goes unanswered, and the copy leans toward hype cues.**
Current: `that keeps people watching`, `opened with a hook`, `cut for watch time`.
Why: Tom wants "premium business podcast or founder-interview style"; Dana fears looking like an internet marketer. Nothing says the edit follows the client's own style.

**9. The founder and the "after you book" detail sit too low.**
Current order: Hero, Answer, Work, Who for, Problem, Gets, Steps, Plans, Proof strip, Compare, five detail sections, Founder (12th), Podcast proof, Fit, FAQ, Related, Close.
Why: for a $997 monthly decision the buyer wants to see who does the work before the price, not after five SEO sections.

**10. Empty labels and spec talk where buyer benefits should be.**
Current: plan card badge `Monthly`; compare pill `Our offer`; thumbnail body `Designed to YouTube’s spec (JPG or PNG, at least 640 pixels wide) and tested at phone size, where most people decide.`; deliverable title `Re-done until it is right`.
Why: each wastes a line the buyer reads. The revision title is weaker than the promise it introduces.

## 2.3 Ready-to-paste rewrites (`lib/videoOfferPages.ts`, `YOUTUBE_PAGE`, unless stated)

### Hero H1 and sub

| Old | New |
|---|---|
| `line1: 'YouTube video editing'` | `line1: 'YouTube video editing for coaches and consultants:'` |
| `accent: 'that keeps people watching'` | `accent: '5 videos, 20 Shorts and every thumbnail, each month.'` |
| `sub: 'Send your raw recordings. Each month we edit 5 YouTube videos, cut 20 Shorts and design every thumbnail.'` | `sub: 'Send the raw recording, as it is. Lakshya’s team cuts the long video, pulls the Shorts and designs the thumbnail. You approve, then upload.'` |
| `note: 'Month to month. Try 2 free edits first.'` | `note: 'Month to month. Re-done until you would ship it under your own name.'` |

OVERLAP (SEO): keeps "YouTube video editing" at the front of the H1.

### Ticks (hero chips)

| Old | New |
|---|---|
| `'Zoom calls, webinars, camera or phone footage, as it is'` | keep |
| `'Chapters, captions and title ideas with every upload'` | keep |
| `'You record, we edit, you approve, it is ready to upload'` | `'Shorts back within 48 hours'` |
| `'Edited by Lakshya’s team for coaches, consultants and business owners'` | `'A weekly check-in on what to film next'` |

### CTAs and microcopy

| Where | Old | New |
|---|---|---|
| Hero primary (needs a page label, `BOOK_CALL_LABEL` is shared) | `Book a free 15-minute call` | `Book a channel call` (`CHANNEL.cta`) |
| Hero secondary | `Try 2 free edits` | `Or get 2 free short edits first` |
| New microcopy under the hero buttons | (none) | `15 minutes with Lakshya on what you record and how often. Prefer to see the editing first? Send footage and get 2 short edits back within 48 hours, free.` |
| FAQ side and close button | `Book a free 15-minute call` | `Book a channel call` |
| Close heading | `Send one recording.` + `See what comes back.` | `You record it.` + orange `We get it ready for YouTube.` |
| Close body | `Book a 15-minute call to talk about the channel, or start with 2 free edits from footage you already have.` | `Book 15 minutes with Lakshya to plan the channel. Or send one recording and get 2 short edits back within 48 hours, free. You keep them either way.` |
| Close secondary | `Or get 2 free edits first` | keep |
| Plan card note | `An editor on Fiverr or Upwork, a thumbnail designer and a Shorts clipper, in one plan.` | keep (good) |
| Plan card badge | `badge: 'Monthly'` | remove the badge |

### Section headings

| Old | New |
|---|---|
| `Real edits,` + `not mockups` | `Real client edits,` + orange `press play` |
| `Built for people who teach, sell or advise` + `on camera` | keep |
| `You already recorded it.` + `It is still sitting in a folder.` | keep (best heading on the page) |
| `What $997 a month buys,` + `line by line` | keep |
| `From raw recording to upload,` + `in four steps` | keep |
| `One plan for the channel,` + `two ways to start` | keep |
| `No YouTube case study yet.` + `Here is what we can show.` | `Real edits,` + orange `and two published results.` |
| Proof strip lead `Two published results from the rest of EchoPulse's work, and every edit on one wall.` | `EchoPulse has no YouTube client case study yet. These are results from the rest of EchoPulse's work, one client each, and every edit on one wall.` |
| `Long-form work you can watch` | merge into the proof strip (see order) |
| `Questions` | `Questions before you book` |

### Objection handling (new FAQ entries, top of the list, and shown open in a new block, see 2.4)

1. Q: `Will it look like a hype YouTube channel?`
   A: `Only if you want it to. Tell us on the first video how you want to come across. The edit follows your style, and anything you do not like is re-done until you would ship it under your own name.`
2. Q: `Is it the same editor every week?`
   A: **CONFIRM** draft: `Lakshya leads every channel and checks the work. A small team does the editing, so your uploads keep coming when someone is away, and your style notes carry over from week to week.` Only ship once Lakshya confirms how editors are assigned. If one named editor per channel is true, say that instead; it is the stronger line.
3. Q: `What if I miss a week of recording?`
   A: **CONFIRM**: needs Lakshya's rule (do unused edits carry over?). Until then, leave it out rather than guess.

Replace the unapproved line:

| Old | New |
|---|---|
| `Yes. Send footage you already have and get 2 edited short videos back within 48 hours, free. You keep the files either way. A single long-form test edit can be arranged on a call.` | `Yes. Send footage you already have and get 2 edited short videos back within 48 hours, free. You keep the files either way.` |

### Risk reversal (only true things)

Add one strip directly under the plan cards (no old string; replaces the lone `Month-to-month. No contract.` terms line):
- `Month to month`
- `Re-done until you would ship it under your own name`
- `You keep everything made, whether or not you continue`
- `2 free short edits before you pay anything`

| Old | New |
|---|---|
| `title: 'Re-done until it is right'` | `title: 'Re-done until you would publish it'` |
| `body: 'Designed to YouTube’s spec (JPG or PNG, at least 640 pixels wide) and tested at phone size, where most people decide.'` | `body: 'Designed for each long video and checked at phone size, where most people decide whether to click.'` |

### Proof framing

| Where | Old | New |
|---|---|---|
| Hero founder card (`HeroFounder` in `components/videoOffer/HeroVisuals.tsx`, needs a per-page line) | `Writes MagicBNB's blog, where daily Google impressions grew from 5.8 to 4,803.` | `Edited for 200+ Canadian real estate agents at a media company, before founding EchoPulse in 2025.` |
| Work note | `Every clip here is client work from [our work page](/work). Shorts play muted.` | **CONFIRM** `Every clip here is client work, most of it from MagicBNB's founder videos. More on [our work page](/work). Shorts play muted.` (the clips and thumbnails in `lib/videoOfferMedia.ts` are Airbnb pricing and policy topics; Lakshya must confirm they are MagicBNB's and that naming them is fine) |
| Founder para 1 | `Those agents were that company’s clients, not EchoPulse’s, and we say so.` | `Those agents were that company’s clients.` |
| Thumbnails caption (HeroVisuals) | `Thumbnails, as published on the client's channel` | **CONFIRM** `Thumbnails, as published on MagicBNB's channel` |
| Proof strip MagicBNB card | keep (accurate, says "One client, not a typical result") | keep |

### Pricing anchor (add to the plans intro)

Old intro: `Try the editing for free, then keep the channel edited every month. If the videos would also make a course, that is a fixed price, quoted in writing.`
New intro: `Try the editing for free, then keep the channel edited every month. For scale: Tasty Edits publishes $327 for one long-form edit (read 6 December 2026). Five of those is $1,635 before any Shorts or thumbnails. The Channel plan is $997 for 5 long edits, 20 Shorts and 5 thumbnails.`

(Arithmetic from a published price, labelled with its date. Re-check the Tasty Edits page before shipping.)

### The order of sections

Current: Hero, Answer, Work, Who for, Problem, Gets, Steps, Plans, Proof strip, Compare, Detail sections, Founder, Podcast proof, Fit, FAQ, Related, Close.

New:
1. Hero (new H1, chips, microcopy)
2. Real client edits (keep high: proof before promise)
3. Problem
4. What $997 a month buys (with "Not included")
5. Plans (with the price anchor and the risk-reversal strip)
6. Questions before you book (new open block: the three objections above, plus "How fast do you deliver?")
7. What happens after you book (replaces the four steps, see 2.4)
8. Who edits your videos (founder, moved up from 12th)
9. Real edits and two published results (proof strip merged with the podcast episode)
10. Who it is for (shortened)
11. Compare
12. Is it a fit?
13. FAQ, with the detail sections (cost, Shorts, videos, hire, course) folded in or below it (OVERLAP SEO: these sections carry the long-tail answers; the SEO auditor decides whether they stay as H2s)
14. Related
15. Close

## 2.4 Missing pieces that would lift conversion

1. **A "what happens after you book" box** (new, under the plans):
   `What happens after you book`
   1. `A 15-minute call with Lakshya: what you record, how often, and who the channel is for.`
   2. `Send your first recording, as it is.`
   3. `Shorts come back within 48 hours. The day for each long video is agreed when you send it.`
   4. `You approve, then upload. Month to month from there.`
   (Steps 3 and 4 restate the existing FAQ "How fast do you deliver?" and the scope.)
2. **An objections section shown open**, not hidden in the accordion: hype style, same editor (CONFIRM), how fast, contract.
3. **The pricing anchor** above.
4. **A page-specific sticky mobile CTA.** Today the site-wide bar shows `Book a free 15-minute call` and opens the generic book-call modal. On this page it should read `Book a channel call`. OVERLAP (UI).
5. **One named long-form before and after** (raw minutes vs finished minutes, stated as what happened) from a client who agrees. **CONFIRM**: only with permission.

## 2.5 Persona read

**Persona 4, Tom (founder, weekly YouTube, wants one reliable editor).**
- Hero: "that keeps people watching" is the line agencies use. Tom almost leaves, but the facts strip (5, 20, $997, month-to-month) is exactly his math and keeps him.
- Work and Problem: the real player and "One freelancer edits, another makes thumbnails, and you manage both of them" land hard. This is the high point.
- Drop-off point: the compare table and founder section. "A small team ... so there is cover when one person is away" tells him his editor will change. He was buying "same editor every week". He goes back to Upwork to find "one great editor".
- What keeps him: a direct, confirmed answer to "same editor?", a style line, and the "Book a channel call" microcopy telling him the call is about his recording schedule.

**Persona 5, Lisa (real estate agent, weekly market updates).**
- Hero: "coaches, consultants and business owners" in the chip; she is not named until the Who-for section. She keeps reading because the video is good.
- Price: $997 a month is above the "$400 to $1200 a month" range she has seen and well above Presence Engine ($399), which `personas.md` calls her natural plan.
- Drop-off point: the plans section. She does not record 5 long videos a month, and nothing tells her what fits a lighter schedule.
- What keeps her: the free edits link in the hero with "2 short edits back within 48 hours" made explicit, and a single line in the Fit section such as `Recording less than one long video a week? Presence Engine at $399 a month covers Shorts, posts and posting. [See it](/pricing)` (facts from `lib/pricing.ts`).

## 2.6 Overlap notes

- OVERLAP (SEO): the meta title and description, the H1 keyword, the answer box, and whether the five detail sections stay as H2s.
- OVERLAP (UI): page-specific hero and sticky button labels need a prop on `ICPBookButton` / `MobileStickyCTA`; section reorder; removing the `Monthly` and `Our offer` pills.

---

# Page 3: /coaches/course-video-editing

## 3.1 Scores (1 to 10)

| Section | Clarity | Specificity | Objection handling | CTA pull |
|---|---|---|---|---|
| Hero H1, sub, price line, chips, buttons | 6 | 8 | 7 | 5 |
| Hero visual (CourseFlow) and founder card | 7 | 8 | 5 | 3 |
| Answer box and facts | 8 | 9 | 6 | 3 |
| Who it is for | 7 | 7 | 5 | 3 |
| Problem ("The course is recorded.") | 9 | 8 | 7 | 5 |
| A real long-form edit, in a lesson player | 6 | 5 | 4 | 3 |
| What the Course Sprint includes | 9 | 9 | 7 | 4 |
| How a course project works (steps) | 9 | 9 | 8 | 5 |
| Plans (free lesson door, Sprint, Channel) | 8 | 9 | 8 | 7 |
| Proof strip ("No course case study yet.") | 5 | 7 | 4 | 3 |
| Compare | 8 | 8 | 7 | 4 |
| Detail sections (YouTube to course, lead magnet, own videos, specs, cost) | 6 | 8 | 6 | 2 |
| Who edits your course | 7 | 7 | 5 | 2 |
| Work you can check (podcast) | 4 | 5 | 3 | 2 |
| Is it a fit? | 8 | 8 | 7 | 3 |
| FAQ | 8 | 9 | 8 | 4 |
| Close | 9 | 7 | 7 | 7 |

Read on the page as a whole: this is the strongest of the three. Fixed price, a date in writing, the map approved before editing and a free lesson are exactly what the personas asked for. What costs bookings: the free lesson (the best risk reversal on the site) is not on the hero button, the H1 says "course" twice and none of the buyer's pain, "no case study" is said three times, and one line overpromises.

## 3.2 Top 10 conversion problems, ranked by impact

**1. The free lesson is the strongest offer on the page and the hero button does not mention it.**
Current: primary `Book a free 15-minute call`, secondary `See the price` linking to `#plans`, while the price is already printed two lines above.
Why: Priya (persona 3) and Dana (persona 1) both said one real lesson edit is what gets them to commit. The hero spends its secondary link on a price the reader has already seen.

**2. The H1 is feature-led and says "course" twice.**
Current: `Course video editing` + orange `that turns your recordings into a finished course`.
Why: it describes the service, not the buyer's problem. The real pain in `personas.md` is "I have 60 videos and no idea which 6 make a course", and "We pick the lessons" is the answer, which only appears in section 6.

**3. "No case study" is said three times, and the proof section leads with it.**
Current: work note `EchoPulse has no course client case study yet, so these are long-form edits made for clients, shown in a course-style player.`; proof strip H2 `No course case study yet.` + `Here is what we can show.`; proof para `EchoPulse has no course client case study yet, which is why the first 3 projects get the founding price...`
Why: once is honest. Three times is a drumbeat that makes the gap the story. The third one is the right one, because it ties the gap to the founding price and the free lesson.

**4. One line overpromises.**
Current: `Lakshya reviews every module map personally, and a small delivery team does the editing, so a sick day never moves your launch.`
Why: "never" is a guarantee with no backing in `lib/pricing.ts`. The verifiable promise is the date in writing. A buyer who has been burned by "missed the deadline" will not believe "never" and will discount the rest.

**5. The number one objection for a coach with a channel is not answered.**
The objection (`personas.md`, Dana, objection 1): "Why would anyone opt in for videos that are already free on YouTube?"
Why: the page argues for lead magnets with a stat but never answers the buyer's own doubt.

**6. The hero sub misses the pain that sells the Sprint.**
Current: `We edit your course lessons, or turn your YouTube videos into a short course, uploaded to your platform.`
Why: "we pick the lessons" and "you approve the map before any editing" are the two things no freelancer offers. Neither is in the hero.

**7. Two third-party stats in the selling path read as padding, one with its own disclaimer.**
Current: `MailerLite reported in March 2026 that learning resources used as lead magnets "have an overall conversion rate of 27.4%"` and `A 2018 CXL test found "PDFs are 34% more probable to convert than video", with its own warning that the figure is a probability, not an expected conversion rate.`
Why: a skeptical buyer reads the CXL line twice and trusts it less, and a 27.4% figure next to a price reads like a promise of results. They are sourced, so they are allowed, but they belong in the FAQ, not mid-page. OVERLAP (SEO): they may be there for AI citation.

**8. No price anchor against per-minute editors.**
Current: `Most editors price course work per finished minute or per hour of raw footage, which is how a quote creeps.`
Why: the page says competitors creep but never shows what they cost, so $1,997 floats without context. `offer.md` has the published numbers.

**9. The podcast proof is off-topic, and the founder is too low.**
Current: `Work you can check` with `Market Pulse real estate podcast, full multi-camera episode`; founder section 13th of 17.
Why: a real estate podcast does not help a coach judge a lesson edit, and the lesson player above already shows real edits. For a $1,997 one-off, the buyer wants to see who is responsible before the price.

**10. The Channel card in the plan grid splits the decision, and the step labels act as eyebrows.**
Current: third plan card `After the course: keep the channel edited every month.` with `See the channel plan`; orange step labels `Start`, `Before you pay`, `Week 1`, `Weeks 2 to 3` above each step heading.
Why: a third card at $997 a month makes the buyer compare a monthly plan with a project they have not bought yet. The orange labels above headings are the eyebrow pattern in another form; the content is good and belongs in the heading.

## 3.3 Ready-to-paste rewrites (`lib/videoOfferPages.ts`, `COURSE_PAGE`, unless stated)

### Hero H1 and sub

| Old | New |
|---|---|
| `line1: 'Course video editing'` | `line1: 'Course video editing for coaches:'` |
| `accent: 'that turns your recordings into a finished course'` | `accent: 'we pick the lessons, edit them and upload the course.'` |
| `sub: 'We edit your course lessons, or turn your YouTube videos into a short course, uploaded to your platform.'` | `sub: 'Send your Zoom replays, workshop recordings or YouTube links. We choose what teaches, map the modules for you to approve, edit 4 to 6 lessons and upload them into Kajabi, Skool, Thinkific or Teachable.'` |
| `main: '$1,997 fixed, about 3 weeks.'` | keep |
| `note: '$1,497 for the first 3 projects, in return for written permission to show the work.'` | keep (real, specific, the right kind of scarcity) |

OVERLAP (SEO): keeps "Course video editing" at the front.

### Ticks (hero chips)

| Old | New |
|---|---|
| `'4 to 6 lessons plus a welcome lesson, captions and a workbook'` | keep |
| `'Uploaded into Kajabi, Skool, Thinkific or Teachable'` | `'You approve the module map before any editing starts'` |
| `'Your first lesson edited free after a call'` | keep |
| `'Lakshya reviews every module map, and the team edits'` | `'Fixed price and delivery date in writing before you pay'` |

### CTAs and microcopy

| Where | Old | New |
|---|---|---|
| Hero primary (page label needed) | `Book a free 15-minute call` | `Book a course call` (`COURSE_SPRINT.cta`) |
| Hero secondary | `secondary: { label: 'See the price', href: '#plans' }` | `secondary: { label: 'See a finished lesson', href: '#work' }` |
| New microcopy under hero buttons | (none) | `After the call, send one lesson and get it back edited, free, up to 6 finished minutes. Then decide.` |
| FAQ side and close button | `Book a free 15-minute call` | `Book a course call` |
| Free lesson card CTA | `Book the call` | `Book the call for my free lesson` |
| Close body | `Book a 15-minute call. We agree the scope and the date in writing, and edit your first lesson free.` | `Book a 15-minute course call. You get the scope and the date in writing, then your first lesson edited free, before you pay anything.` |
| Close heading | `Your course is already recorded.` + `Let us finish it.` | keep (best line on the page) |

### Section headings

| Old | New |
|---|---|
| `For coaches and consultants` + `with a course stuck in their recordings` | keep |
| `The course is recorded.` + `Finishing it is the part that stalls.` | keep |
| `A real long-form edit,` + `in a lesson player` | `See how a finished lesson plays,` + orange `from real client edits` |
| `What the Course Sprint includes,` + `from recordings to a live course` | keep |
| `How a course project works,` + `in about 3 weeks` | `What happens after you book,` + orange `in about 3 weeks` |
| Step `when` labels and titles: `Start` / `A 15-minute call`; `Before you pay` / `Your free lesson`; `Week 1` / `The module map`; `Weeks 2 to 3` / `Edit, review, upload` | fold into the titles and drop the orange labels: `First, a 15-minute call`; `Before you pay, your free lesson`; `Week 1, the module map`; `Weeks 2 to 3, edit, review, upload` |
| `One fixed price.` + `One free lesson first.` | keep |
| `No course case study yet.` + `Here is what we can show.` | `Real edits,` + orange `and two published results.` |
| `Work you can check` | remove (merged, see order) |
| `Should the course be a free lead magnet or a paid product?` | keep (OVERLAP SEO) |

### Objection handling (new FAQ entries at the top, also shown open in a block)

1. Q: `Why would anyone sign up for videos that are already free on YouTube?`
   A: `Because the course is not the playlist. Each lesson is cut down to one idea, put in an order that teaches, opened by a welcome lesson and paired with a workbook, behind your opt-in. On YouTube the same videos sit in any order and collect no email.`
2. Q: `How much of my time does it take?`
   A: `One 15-minute call, one module map to approve, and comments on each lesson. We watch the footage so you do not have to.`
3. Q: `What if clients appear in my workshop recordings?`
   A: `Tell us on the call. We only use footage of clients who have given you written permission, and we cut the rest.` (Built on the existing rule "Client calls are only used with the client's written permission"; **CONFIRM** the "we cut the rest" step.)
4. Q: `What if I hate the first edit?`
   A: `Then you see it before you pay. Your first lesson is edited free, and every lesson after is re-done until you would ship it under your own name.`

### Risk reversal (only true things)

The page already has most of these; the fix is to collect them in one strip under the plan cards (replacing the lone terms line `One payment. Bigger courses are extra Sprints or quoted on a call.`, which moves into the Sprint card):
- `First lesson edited free, up to 6 finished minutes, after a call`
- `Fixed price and delivery date in writing before you pay`
- `Module map approved before any editing`
- `Re-done until you would ship it under your own name`
- `You keep everything made`

Overpromise fix:

| Old | New |
|---|---|
| `Lakshya reviews every module map personally, and a small delivery team does the editing, so a sick day never moves your launch.` | `Lakshya reviews every module map personally, and a small delivery team does the editing, against a delivery date agreed in writing before you pay.` |

### Proof framing

| Where | Old | New |
|---|---|---|
| Hero founder card (per-page line in `HeroVisuals.tsx`) | `Writes MagicBNB's blog, where daily Google impressions grew from 5.8 to 4,803.` | `Edited for 200+ Canadian real estate agents at a media company, before founding EchoPulse in 2025.` |
| Work note | `EchoPulse has no course client case study yet, so these are long-form edits made for clients, shown in a course-style player. More on [our work page](/work).` | `These are long-form client edits shown in a course-style player, so you can judge the cutting, the sound and the captions. More on [our work page](/work).` |
| Proof strip lead (course variant) | `Two published results from the rest of EchoPulse's work, and every edit on one wall.` | `EchoPulse has no course client yet. That is why the first 3 projects pay $1,497 in return for permission to show the work, and why your first lesson is edited free. Meanwhile, two published results from the rest of EchoPulse's work.` |
| Proof para (podcast section) | `EchoPulse has no course client case study yet, which is why ...` | remove the section; its message now lives in the proof strip lead |
| Founder para 1 | `Those agents were that company’s clients, not EchoPulse’s.` | `Those agents were that company’s clients.` |

### Third-party stats (move out of the selling path)

| Old (lead-magnet section, para 2) | New |
|---|---|
| `Pair the videos with something people can print. A 2018 CXL test found "PDFs are 34% more probable to convert than video", with its own warning that the figure is a probability, not an expected conversion rate. That is why the Sprint includes a workbook.` | `Pair the videos with something people can print and fill in. That is why every Sprint includes a workbook.` |

Keep the MailerLite figure in the FAQ answer only, where it already sits. OVERLAP (SEO): if these stats are there for AI citation, the SEO auditor can keep them in the FAQ.

### Pricing anchor (cost section)

Old: `Most editors price course work per finished minute or per hour of raw footage, which is how a quote creeps. The Course Sprint is one number: ...`
New: `Most editors price course work per finished minute or per hour of raw footage, which is how a quote creeps. Montagic, for example, publishes $25 to $40 per finished minute (read 6 December 2026). For 40 finished minutes that is $1,000 to $1,600 for the cutting alone, before anyone picks the lessons, writes the workbook or uploads the course. The Course Sprint is one number: ...` (rest unchanged)

Also add the first sentence of the anchor as a line under the Sprint price in the plan card (no old string): `Per-minute editors charge $1,000 to $1,600 for 40 minutes of cutting alone.` Re-check Montagic before shipping.

### Plans grid

| Old | New |
|---|---|
| Third card `Channel`: `After the course: keep the channel edited every month.` + `See the channel plan` | remove the card; add one line under the grid: `Publishing on YouTube after the course? The Channel plan keeps it edited for $997 a month. [See the channel plan](/youtube-video-editing)` |

### The order of sections

Current: Hero, Answer, Who for, Problem, Work, Gets, Steps, Plans, Proof strip, Compare, Detail sections, Founder, Podcast proof, Fit, FAQ, Related, Close.

New:
1. Hero (new H1, sub, chips, button, microcopy)
2. Problem
3. See how a finished lesson plays (Work)
4. What the Course Sprint includes
5. Plans (free lesson door, Sprint card with anchor, risk-reversal strip, Channel as one line)
6. Questions before you book (the four objections, open)
7. What happens after you book (the steps, retitled)
8. Who edits your course (founder, moved up)
9. Real edits and two published results (proof strip with the course lead; podcast section removed)
10. Who it is for
11. Compare
12. Is it a fit?
13. FAQ, with the detail sections folded in or after it (OVERLAP SEO)
14. Related
15. Close

## 3.4 Missing pieces that would lift conversion

1. **An objections section shown open** (the four above). The FAQ has good answers hidden in an accordion at the bottom.
2. **A "what happens after you book" box**: the steps already are one. Retitle them (done above) and add the end line that is already there: `Course live in your platform, on the date agreed in writing.`
3. **The pricing anchor** against per-minute editors.
4. **A page-specific sticky mobile CTA**: `Book a course call`, with the second line `First lesson edited free`. Today the site-wide bar says `Book a free 15-minute call` and opens the generic modal. OVERLAP (UI).
5. **EchoPulse's own sample course** (module map, one lesson before and after, a workbook page), as `offer.md` section 4.4 recommends. **CONFIRM**: only once it exists. It answers the proof gap for every course persona.

## 3.5 Persona read

**Persona 2, Marcus (consultant, years of Zoom workshops, wants a paid course).**
- Hero: "Course video editing ... that turns your recordings into a finished course" is close enough. "$1,997 fixed" is the line that matters to him; he thinks in project fees.
- Problem: "Hours of Zoom replays full of retakes, tangents and dead air" is his folder. Strong.
- Drop-off point: confidentiality. His workshops include clients on screen. The page says client calls need written permission (FAQ, far down) but never says what happens to footage of people who have not agreed. He also fears reviewing 40 hours himself, and "comment on the lessons" does not tell him the team watches the raw hours.
- What keeps him: the "What if clients appear in my recordings?" and "How much of my time does it take?" answers shown open, before the price.

**Persona 3, Priya (course creator relaunching on Kajabi or Skool).**
- Hero: Kajabi and Skool named in the chips; she is in. The "~3 weeks, with the date agreed in writing" fact is her number one need.
- Plans: the free lesson door is exactly what she asked for ("Send one lesson. See it edited before you decide.").
- Drop-off point: the founder section line "so a sick day never moves your launch". She has heard "never" from Fiverr sellers who then "missed the deadline". It turns a promise she believed (date in writing) into one she doubts. Second risk: the hero button says "Book a free 15-minute call", not "free lesson", so if she skims she does not know the lesson exists until section 8.
- What keeps her: the free lesson in the hero microcopy and a date promise without "never".

## 3.6 Overlap notes

- OVERLAP (SEO): H1 keyword, meta title `Course Video Editing for Coaches, Plus YouTube to Course`, the stats as citation bait, the five detail sections as H2s, FAQ schema built from the FAQ array (new entries change the schema too).
- OVERLAP (UI): page-specific button labels on `ICPBookButton`, removing the orange step labels, the sticky bar, removing the podcast section and the third plan card.

---

# Cross-page notes

- **The hero founder card is shared and shows an SEO credential on two video pages.** `HeroFounder` in `components/videoOffer/HeroVisuals.tsx` hard-codes the MagicBNB blog line. Give it a per-page credential prop: the editing fact for the video pages, the MagicBNB site-and-library fact for /free-audit.
- **One shared button label everywhere.** `BOOK_CALL_LABEL` ("Book a free 15-minute call") is used in every hero, FAQ and close. `lib/pricing.ts` already holds better, page-true labels: `Book a channel call` and `Book a course call`. They pass the `lib/links.ts` label rule because the next screen is the same call booking.
- **Checks on this file:** no em or en dashes; no invented stats, clients, reviews or results; the only results used are MagicBNB (5.8 to 4,803) and Whites and Brights (over $3,400, by EchoPulse's estimate with the client); founder facts only as given; prices only from `lib/pricing.ts`; no eyebrow labels proposed; no reply-time promise beyond the 2-business-day report and the 48-hour short-form turnaround; no notice period; Lakshya named, never a pronoun, in every rewrite.

---

# Summary: top 5 changes per page

**/free-audit**
1. Replace the H1 with `Free AI visibility audit:` + `who does ChatGPT name instead of you?`, and the résumé sub with the outcome sub.
2. Strip the plan grid down to one paragraph with no buy buttons, and move it below the FAQ.
3. Fix "Six quick taps" to `Six short steps, about two minutes`, and add `Lakshya runs the searches before the call. You keep the report either way.` next to the picker.
4. Move "Who it is for" (the ICP questions) to directly under the hero, and add the "Is the call a sales call?" objection.
5. Change the button to `Check what AI says about me`, and fix the two founder-fact lines (200+ agents context, MagicBNB attribution).

**/youtube-video-editing**
1. Replace the H1 with `YouTube video editing for coaches and consultants:` + `5 videos, 20 Shorts and every thumbnail, each month.`
2. Hero button `Book a channel call` plus microcopy that says what the call is and that the free edits are short edits back within 48 hours.
3. Answer "same editor every week?" (CONFIRM) and "will it look like a hype channel?" in an open objections block; delete the unapproved free long-form test edit line.
4. Fix the close so the headline matches the button, and add the Tasty Edits price anchor to the plans intro.
5. Reframe proof: editing credential in the hero card, name the client channel in the work section (CONFIRM), and lead the proof section with what exists, not what does not.

**/coaches/course-video-editing**
1. Put the free lesson on the hero: button `Book a course call`, microcopy about the free lesson, secondary link to a finished lesson instead of `See the price`.
2. Replace the H1 with `Course video editing for coaches:` + `we pick the lessons, edit them and upload the course.`, and rewrite the sub around "we choose what teaches, you approve the map".
3. Say "no case study" once, tied to the founding price and the free lesson; remove the off-topic podcast section.
4. Delete "so a sick day never moves your launch" and answer the "why opt in for free YouTube videos?" and "clients on screen" objections in an open block.
5. Add the per-minute price anchor ($1,000 to $1,600 for 40 minutes of cutting alone), and replace the Channel plan card with one line under the grid.
