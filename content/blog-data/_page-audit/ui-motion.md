# UI, layout and motion audit: /free-audit, /youtube-video-editing, /coaches/course-video-editing

Audited 6 December 2026 by Marco Bellini (UI and motion). Production build (`next build`, Next 16.2.4) served with `next start -p 3483`. Playwright Chromium at 1440 (DPR 1), 768 (DPR 1) and `devices['iPhone 14']` (390 x 664 visible, DPR 3).

Scope: layout, hierarchy, visual design and animation only. Copy for conversion and SEO/AEO are covered in `cro-copy.md` and `seo-aeo.md` next to this file. Nothing here changes copy meaning, metadata, JSON-LD, analytics event names, the picker logic, the `/api/lead` post or the Cal.com embed. WorkWall and /work are untouched.

**Screenshots.** All paths below are relative to
`/tmp/claude-0/-home-user/9646bf01-cbb5-5674-b8d0-99250a63cd2d/scratchpad/ui-audit/`
Naming: `<page>-<size>-NN.png`, where page is `free-audit`, `youtube` or `course`, and size is `d1440`, `t768` or `iphone`. Desktop slices are 1800 CSS px tall; 768 slices are 2400; iPhone slices are 1800 CSS px (5400 device px). Interaction captures start with `int-`. The raw metrics are in `report.json`.

---

## 0. What was measured (all three pages)

| Check | /free-audit | /youtube-video-editing | /coaches/course-video-editing |
|---|---|---|---|
| Page height, 1440 | 12,352 px | 17,077 px | 17,127 px |
| Page height, iPhone 14 | 20,233 px (about 30 screens) | 27,430 px (about 41 screens) | 27,594 px (about 42 screens) |
| LCP element, 1440 | `h1.fn-h1` text, 196 ms | hero poster `yt-real-normal-pricing-1280.webp`, 268 ms | `h1.vo-h1` text, 184 ms |
| LCP element, 768 | `p.fah-lead`, 636 ms | same poster, 296 ms | `lesson-start-here-640.webp`, 224 ms |
| LCP element, iPhone | `h1`, 164 ms | same poster (the 1280w file on a 390 px screen), 200 ms | `h1`, 132 ms |
| CLS on load and full scroll (PerformanceObserver, all 3 sizes) | 0.0000 | 0.0000 | 0.0000 |
| CLS with interactions (picker steps, Short hover, chip switch, lesson hover, plan hover) | 0.0000 | 0.0000 | 0.0000 |
| Horizontal overflow (`scrollWidth` vs viewport, unclipped descendants) | none | none | none |
| Tap targets under 44 px (non-inline) | none | `a.vo-hf-li` "Lakshya on LinkedIn" 195 x 40 | `a.vo-hf-li` 195 x 40; platform chips Kajabi, Skool, Thinkific, Teachable 55 to 83 x **30** |
| Scroll reveals (`[data-reveal]`) | none | none | none (homepage has 28, so the pages feel static next to it) |
| Mobile sticky CTA | none (route is in `SUPPRESSED_PREFIXES` in `components/MobileStickyCTA.tsx`) | yes, global ink bar, 74 px | yes, global ink bar, 74 px |
| Motion libraries in package.json | `framer-motion` 12, `gsap` 3, `lenis`. Not needed for anything below: use CSS, CSS scroll-driven animations behind `@supports`, and `lib/revealOnce.ts` / `components/icp/Reveal.tsx`. |

Interaction results:
- Picker (desktop): card height is locked at 684 px for every step (hero grid stretch), so no shift, but step 4 has about 150 px of dead space above Next (`int-picker-step4-d1440.png`). On iPhone the card height changes 796 to 710 to 783 px between steps 1, 2 and 3; the existing `scrollIntoView` brings the card to the top so nothing visible jumps.
- **Picker bug:** `.fa-bar` is defined twice. The picker's progress track (`FreeAuditForm.tsx`) and the proof meter in `PAGE_CSS` share the class, and the page CSS loads later, so the progress track computes as `height: 12px; background: rgba(12,12,11,0.06); overflow: hidden; border-radius: 99px` on a 6 px segment row. It renders as a faint 12 px slab on the dark card.
- Shorts hover: plays after 168 ms, muted loop of a 480 x 852 mp4. Each preview is 460 KB to 990 KB, and hover starts the download with no intent delay, so sweeping the cursor across the 6-up row pulls about 4 MB. Hover autoplay also ignores `prefers-reduced-motion`.
- Long player chips: a chip press loads the YouTube iframe at once (`pick()` sets playing), which is intended. The thumbnail stage has no crossfade between chips.
- Course window: hovering a lesson row swaps the big thumbnail and the title (`aria-live` updates correctly). The big image is `loading="lazy"` and keyed by `src`, so the first hover of each lesson fetches a new file and the `vo-fade` keyframe (opacity 0.4 to 1, 200 ms) plays before the image has decoded: a dark flash on cold cache (`int-course-window-swap-60ms.png`).
- PipeSteps: light up with a 180 ms stagger once at 60 % visibility; reduced motion handled.
- FAQ accordions: open and close instantly (the `details > div` has `transition: all` but nothing animates). The plus icon rotates 45deg over 300 ms; fine.
- Hover lifts: `.vo-plan` lifts 3 px, `.vo-hero .fn-btn` 2 px, `.vo-thumb img` 4 px plus scale 1.03, `.vo-take` 6 px plus scale 1.04. Free-audit plan cards and proof cards only change border colour. The two families of pages do not share one hover language.

---

## 1. /free-audit

### 1.1 Issues, ranked by impact

**1. Phones: no picker option is visible on the first screen.** Section: hero. `free-audit-iphone-01.png`.
The H1 starts at 92 px, the four part cards take about 250 px, and the picker card starts at 619 px; the first tappable option sits at 881 px against a 664 px viewport. The one job of this page is the first tap.
Fix, at `max-width: 640px`:
- Render `HeroParts` as one compact 2 x 2 grid of 44 px rows with the description hidden: `.fv-parts li { padding: 10px 12px; min-height: 44px } .fv-parts-txt span { display: none } .fv-parts { margin-top: 16px; gap: 8px }`. The descriptions already appear word for word in the "What the free audit checks" section.
- Or move `HeroParts` below the picker on phones with `grid-template-areas: "head" "form" "parts" "by"` (split `HeroParts` out of `.fah` into its own grid area).
- `.fa-card .fa-head { margin-bottom: 14px }`, `.fa-progress { margin-bottom: 14px }`.
Target: first option top at 600 px or less on a 390 x 664 viewport.

**2. Phones: no way back to the picker once past it.** Section: whole page. `free-audit-iphone-03.png` to `-12.png`.
The page is about 30 screens long, the global sticky bar is suppressed here on purpose (it sat on the /free-edits form), and the in-page asks are an anchor in "How it works", one in the FAQ side card and one in the final band. See the sticky bar spec in 1.4.

**3. Class collision breaks the picker progress bar.** Section: picker. `free-audit-d1440-01.png`, `int-picker-step4-d1440.png`.
`.fa-bar` in `PAGE_CSS` (proof meter) overrides `.fa-bar` in the picker. Rename the page one: `.fa-bar` to `.fa-meter`, `.fa-bar-l` to `.fa-meter-l`, `.fa-bar i` to `.fa-meter i` in `app/free-audit/page.tsx` (markup and CSS). No logic changes. After the fix the track is the intended 6 px segments with 6 px gaps.

**4. The same dark card is used six times, so "featured" means nothing.** Sections: picker, featured AI part, call mock, report's ranked box, Whites and Brights proof card, Growth plan, plus the How it works and final ink bands. `free-audit-d1440-02.png` to `-06.png`.
House style reserves ink for the one featured card per block and for full-bleed bands. Keep ink for: the picker (the page's action), the How it works band, the Growth plan and the final band. Change:
- Whites and Brights proof card: frosted card like MagicBNB (`background: rgba(255,255,255,0.62); border: 1px solid rgba(12,12,11,0.1)`), and move the proof pair onto an ink band instead (see 1.2), where both cards become `rgba(255,255,255,0.04)` on ink.
- Featured AI part card: keep it dark only if the proof section becomes the ink band; otherwise fine. Either way drop its orange box-shadow (`0 30px 70px rgba(232,84,26,0.12)`), which reads as a pink halo on cream. Use `box-shadow: none` on ink cards that sit on cream; contrast already does the work.

**5. "What you get": a 120 px hole inside the call mock.** `free-audit-d1440-03.png`.
`.fa-get-col` uses subgrid so both mocks end on one line; the call stage stretches and `.fv-call-pip { margin-top: auto }` leaves an empty cream gap between "First fix" and the Lakshya picture-in-picture. Fix: drop the shared bottom line, use the asymmetric layout in 1.2, and set `.fv-call-pip { margin-top: 0 }`, `.fv-call-stage { flex: 0 0 auto }`.

**6. Plans: 400 px of empty white in Presence Engine and Pilot.** `free-audit-d1440-05.png`, `-06.png`.
Growth has five ticks; the two others have none, but `align-items: stretch` makes all three as tall as Growth with buttons pinned to the bottom. Fix (desktop, above 1024 px): `.fa-plans { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); grid-template-rows: auto auto; }`, Growth `grid-row: 1 / span 2`, Presence and Pilot stacked in the right column, each with `padding: 24px 28px`. The right cards end level with Growth and carry no hole.

**7. Founder photo does not show a face.** Sections: hero founder card, founder block, FAQ side card, final band. `free-audit-d1440-04.png`, `-06.png`, `-07.png`.
The only photo is a full-length shot with the head bowed, so every face crop (56 px, 72 px) shows hair. Until a portrait exists: founder block `object-position: 50% 38%` and `aspect-ratio: 4 / 5` to put the figure, not the lake, in frame; crops use `object-position: 46% 30%; transform: scale(2.2)`. Ask the owner for one front-facing portrait; it would lift trust across all three pages.

**8. Proof figures break their rows.** `free-audit-d1440-04.png`, `-05.png`.
- Founder facts: "5.8 to 4,803" wraps to two lines at 28 px while the others are one line. `.fv-facts dt { font-size: clamp(22px, 2vw, 28px); white-space: nowrap }`.
- Whites and Brights: "saved" drops to its own line under "Over $3,400" with a 40 px gap. Put the unit on one baseline: `.fa-big { display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 10px }`.

**9. Answer block is a 10-line wall at 19 px.** `free-audit-d1440-01.png`.
`.fa-answer { font-size: 18px; line-height: 1.6; max-width: 54ch }` and switch the split to `minmax(0, 5fr) minmax(0, 6fr)` so the AI answer mock, the stronger visual, gets the wider column. Tool pills: "Google AI Overviews" orphans onto a second row at 1440; set `.fa-tools { max-width: 520px }` so they break 2 and 2, or use a single ruled row of plain text with ticks.

**10. "What the free audit checks" columns are ragged.** `free-audit-d1440-02.png`.
Column 03 has no link, so the three links do not share a baseline; part numbers sit at the far right of each column while the icon is far left. Put the number beside the icon (`.fa-col .fa-part-top { justify-content: flex-start; gap: 14px }`, as the featured card already does) and pin links with `.fa-col .fa-more { margin-top: auto }` on a column that is `display: flex; flex-direction: column; height: 100%`.

**11. "Who it is for" link column wraps unevenly.** `free-audit-d1440-04.png`.
"How we work with business owners" wraps to two lines in the 272 px column and pushes its arrow out of line. `.fa-who { grid-template-columns: 52px minmax(0, 4fr) minmax(0, 5fr) 300px }` and `.fa-who-more { white-space: nowrap }`.

**12. Phones: "How it works" puts the button above the steps.** `free-audit-iphone-05.png`.
`.fa-how-head` stacks the CTA under the H2, so the ask comes before the explanation. On phones move it after the list: `.fa-how-head .fn-btn { order: 3 }` inside a flex column wrapper, or render the button a second time after `.fa-steps` with `display: none` above 640 px.

**13. Picker: single-choice steps show an outline "Next" in an empty footer.** `free-audit-d1440-01.png`.
A tap already advances, so on steps 1 and 3 the ghost Next is secondary. Keep it (keyboard path) but size it as a quiet link: `min-height: 44px; padding: 0 16px; border-color: rgba(242,238,231,0.2)`, so the empty footer looks intentional. On step 4 (`int-picker-step4-d1440.png`) the 150 px gap above Next is the cost of a fixed-height card; acceptable, because it keeps the hero from shifting.

**14. Hero picker sub-labels are small on dark.** `.fa-opt-s` is 13.5 px at 64 % cream. Raise to `14px` and `rgba(242,238,231,0.72)`. The option icon for "Founder" is an upload arrow, which reads as "upload a file"; swap it for a briefcase or building glyph in `AuditIcons.tsx`.

### 1.2 Layout plan (section by section)

Current rhythm: cream, paper, cream, paper, ink, cream, paper, cream, paper, cream, ink. Nine of eleven sections are pale, and five of them are the same "heading on top, block below" shape. Proposed:

| # | Section | Background | Layout |
|---|---|---|---|
| 1 | Hero and picker | cream | Keep the split (copy left, picker right). Phones: picker directly under the lead (1.1 item 1). |
| 2 | What is the audit (answer) and AI answer mock | paper | **Asymmetric media section.** 5 / 7 split, mock in the wider column, mock top offset `margin-top: -24px` so it overlaps the section edge slightly; answer text 54ch. |
| 3 | What the free audit checks | cream | **Sticky side column.** Left 4 / 12: H2, lead and a four-item index (AI search, Website, Social, Automation) that highlights the part in view (IntersectionObserver, `aria-current="true"` on the index link). Right 8 / 12: the AI part as the dark card, then the three other parts as full-width ruled rows (icon and number left, title and description middle, ticks in two columns right). This removes the three-column grid. |
| 4 | How it works | **ink, full bleed** | Moved before "What you get": the steps explain the order, then the outcome. Scroll-linked line (motion M4). |
| 5 | What you get | paper | **Asymmetric media.** Report page large (7 / 12, left), call mock smaller (5 / 12, right) dropped 96 px lower; each mock's heading sits above it, not in a shared row. No subgrid, no stretched stage. |
| 6 | Who runs the audit | cream | Keep the photo and text split; photo left at 5 / 12 with `aspect-ratio: 4 / 5`. |
| 7 | Who it is for | paper | Keep the ruled rows; they already break the grid pattern. |
| 8 | Proof, two clients | **ink, full bleed** | Two cards side by side on ink, MagicBNB 7 / 12 with the meter, Whites and Brights 5 / 12; count-ups (M5). |
| 9 | After the audit (plans) | paper | Growth left spanning two rows, Presence and Pilot stacked right (1.1 item 6). Custom band and note unchanged. |
| 10 | FAQ | cream | Keep the sticky side column. |
| 11 | Final ask | ink | Keep. Two ink bands are now separated by FAQ and plans, and there are four in total, spaced roughly every third section. |

### 1.3 Motion spec

All motion sits inside `@media (prefers-reduced-motion: no-preference)` or checks `matchMedia` in JS. Animate only `transform` and `opacity`. Easing tokens to add once in `PAGE_CSS` (or `funnelStyles.ts` for reuse):
`--ease-out: cubic-bezier(.16, 1, .3, 1)` (already used by `.fn-btn`), `--ease-std: cubic-bezier(.2, .8, .2, 1)`.

| ID | Element | Trigger | Property | Duration and easing | Stagger | Reduced-motion fallback | Verdict |
|---|---|---|---|---|---|---|---|
| M1 | Hero entrance: lead, four part cards, founder card, picker card | load (CSS animation, no JS) | `opacity` 0 to 1, `translateY(12px)` to 0 | 480 ms, `--ease-out` | lead 0 ms, parts 60 ms apart from 80 ms, picker 120 ms, founder card 320 ms | No animation; everything rendered final | **Do.** Never animate the H1: it is the LCP element on desktop and phone, and an opacity start delays LCP. |
| M2 | Picker step change | tap or Next or Back | new step: `opacity` 0 to 1 and `translateX(16px)` forward or `translateX(-16px)` back | 240 ms, `--ease-std` | heading first, options follow at 30 ms each (max 5) | Instant swap (already `animation: none`) | **Do.** Replace the vertical `fa-in` with a direction-aware one: set `data-dir="fwd" | "back"` on `.fa-step` from the existing `next` and `back` handlers (presentation only, no logic change). |
| M3 | Picker progress segments | step change | segment fill: `transform: scaleX(0)` to `scaleX(1)`, `transform-origin: left` on a `::after` orange layer | 300 ms, `--ease-out` | none | Fill shown instantly | **Do,** after the `.fa-bar` rename. |
| M3b | Option tap feedback | pointerdown on `.fa-opt` | `scale(.98)` then back | 120 ms down, 180 ms up | none | Border colour change only | **Do.** Fills the existing 250 ms `ADVANCE_MS` pause with a visible "got it". |
| M4 | How it works line | scroll | the connector (`.fa-steps::before`) becomes a track plus an orange fill `::after` with `transform: scaleX(var(--p))`; each `.fa-step-n` turns orange when the fill passes it | scroll-linked: CSS `animation-timeline: view(); animation-range: entry 20% cover 55%` under `@supports (animation-timeline: view())`; fallback: IntersectionObserver lights steps one by one at 120 ms apart once the list is 40 % visible | per step as the fill reaches it | Full line and all nodes shown lit | **Do.** Phones: same fill, vertical (`scaleY`) on a 2 px line at `left: 23px` behind the 48 px nodes. |
| M5 | Proof count-ups: "4,803" from 5.8, "$3,400" from 0 | scroll-in (`useRevealOnce`, inset 15 %) | number text; meter bar `transform: scaleX(0 to 1)` | 1,100 ms, ease-out-expo `t => 1 - 2^(-10t)`; meter 600 ms starting 200 ms after the number | numbers 150 ms apart | Final values in the server HTML and shown as is; JS only rewrites when motion is allowed | **Do, only these two verified figures.** Use `font-variant-numeric: tabular-nums` and a fixed `min-width: 6ch` on the number so it never reflows. Put the final value in `aria-label` and mark the animating span `aria-hidden`. Do not count 6 years, 5 years, prices or the 15 minutes. |
| M6 | Section reveals: H2 blocks, mocks, plan cards, who rows | scroll-in | `opacity` 0 to 1, `translateY(16px)` | 500 ms, `--ease-out` (the existing `Reveal` component) | rows and cards 60 ms apart, max 4 | `Reveal` already renders final state | **Do, sparingly**: one reveal per section head and one per media block. Not on FAQ items, not on body text. |
| M7 | AI answer mock | scroll-in | the three competitor rows appear 1, 2, 3, then the "Your business: not named" row | 280 ms each, `--ease-std` | 120 ms | Static | **Do.** It tells the story of the section in one second. |
| M8 | FAQ accordion | tap | content height via `::details-content` | 280 ms `--ease-std` open, 200 ms close | none | Instant | **Do.** CSS only: `.fn-faq { interpolate-size: allow-keywords }` `.fn-faq details::details-content { block-size: 0; overflow: clip; transition: block-size .28s var(--ease-std), content-visibility .28s allow-discrete }` `.fn-faq details[open]::details-content { block-size: auto }`. Browsers without support fall back to the current instant toggle. Remove the dead `transition: all` on `.fn-faq details > div`. Markup and FAQPage schema unchanged. |
| M9 | CTAs (`.fn-btn`, `.fa-btn`, plan buttons) | hover (fine pointer) | `translateY(-2px)`; arrow `translateX(3px)` | 200 ms `--ease-out` | none | Colour change only | **Do** as one shared rule. **Reject magnetic CTAs**: they fight the custom cursor, move the target the user is aiming at, and add a pointermove listener for no comprehension gain. |
| M10 | Hero parallax | scroll | | | | | **Reject** on this page. The hero visual is a form; moving a form while someone reads it is hostile. |
| M11 | Who it is for rows | hover | existing background and arrow fill | keep 200 ms | none | already gated | **Keep.** Add the same arrow `translateX(3px)`. |

### 1.4 Mobile spec

- **Spacing scale (all three pages):** 4, 8, 12, 16, 24, 32, 48, 64. Section padding on phones 64 px top and bottom (today a mix: `fn-section` gets 72 px from funnelStyles and 56 px `!important` from globals). Gutter 20 px (16 px under 375 px). Card padding 20 px. Gap between stacked cards 12 px.
- **Type scale on phones:** H1 32 px / 1.04 (today 31), H2 30 px / 1.08, H3 19 px / 1.3, lead 17 px / 1.55, body 16 px / 1.6, small 14 px, captions 13 px. Nothing interactive under 14 px; decorative mock text no smaller than 11 px.
- **Sticky bottom CTA (missing):** a page-local bar for /free-audit, not a change to the global `MobileStickyCTA` suppression.
  - Content: one orange pill, "Get my free audit", `href="#audit-form"` (an anchor, so no new analytics event).
  - Show when `#audit-form` is fully above the viewport and the final ink band is not in view (two IntersectionObservers). Hide while any input or textarea has focus (keyboard), and hide when the picker is in the Cal.com phase.
  - Style: `position: fixed; inset: auto 12px calc(12px + env(safe-area-inset-bottom)) 12px; min-height: 52px; border-radius: 999px; background: #E8541A; color: #fff; box-shadow: 0 10px 24px rgba(12,12,11,0.22)`. Enter `translateY(120%)` to 0 over 260 ms `--ease-out`; reduced motion: appear without travel. Reserve `padding-bottom: 76px` on `main` while it is shown.
  - Width under 768 px only.
- **Section order on phones:** H1, lead, picker, compact parts row, founder card, answer, checks, how it works, what you get, founder, who, proof, plans, FAQ, final.
- **Simplify dense mocks on phones:**
  - Call mock: hide the agenda row (`.fv-call-agenda { display: none }`); it repeats the three-step order stated in the paragraph above it. Saves about 90 px.
  - Report mock: hide the "Prepared by" meta line and show two of the three screenshot rows (`.fv-shot:nth-child(3) { display: none }`). Saves about 80 px.
  - AI answer mock: keep; it is the clearest visual on the page.
  - Combined, the two "What you get" mocks drop from about 1,350 px to about 1,100 px.

### 1.5 Performance budget

- **LCP element:** H1 text (desktop and phone), lead paragraph at 768. Keep LCP text-only: no entrance animation on the H1 or lead's first paint, Inter subset preloaded by `next/font` as today. Budget: LCP under 1.8 s on a mid phone over 4G.
- **Images:** founder JPG source is 720 KB, served through `next/image` (AVIF and WebP), fine. Face crops request `sizes = size x 2.4` px and then `scale(2.6)`, so a 56 px crop shows about 130 px of a 134 px file: soft on DPR 3. Ship one 400 x 400 face-crop asset (`lakshya-soni-face.jpg`, about 25 KB) and drop the transform scaling.
- **Lazy loading:** the founder block photo, FAQ face and final face are below the fold; `next/image` lazies them already. The hero face card is above the fold: add `priority` only if it ever becomes LCP (it is not today).
- **Animation properties:** only transform and opacity. The picker's `.fa-bar > span` transitions `background-color` (paint only, fine). The new meter in M5 must use `scaleX`, not `width`.
- **JS budget:** the motion above adds one small client island (the reveal and count-up helpers already exist in `lib/revealOnce.ts`). No framer-motion or GSAP on this route.

---

## 2. /youtube-video-editing

Both video pages are rendered by `components/videoOffer/VideoOfferView.tsx`, so fixes to shared components land on both. Issues that only show on one page are listed under that page.

### 2.1 Issues, ranked by impact

**1. The play button covers the thumbnail's headline.** Sections: hero board player, Work long player, podcast proof. `youtube-d1440-01.png` ("breaks he|re"), `youtube-d1440-02.png` ("watching t|e"), `youtube-d1440-08.png` ("IN |GCI").
These are real published thumbnails whose words are the hook; a centred 60 to 76 px orange disc erases a word in each. Fix: move the play control to the bottom-left over a 20 % ink scrim strip and pair it with the clip length: `.vo-stage-play { left: 20px; top: auto; bottom: 20px; transform: none; width: 56px; height: 56px }`, hover `transform: scale(1.06)`. In the hero board place it in `.vo-yt-controls` at the left of the progress track. The whole poster stays the button.

**2. Phones: the price and the plan facts arrive after 1,325 px.** Section: hero. `youtube-iphone-01.png`.
At 1024 px and below `.vo-hero-copy { display: contents }` reorders the hero to H1, lede, buttons, visual (827 px tall), then the price line, chips and founder card. A buyer on a phone has to scroll two screens to learn it is $997 a month.
Fix: order H1, lede, price line, buttons, visual, chips, founder. In `styles.ts` at `max-width: 1024px`: `.vo-price { order: 1; margin-top: 16px } .vo-asks { order: 2 } .vo-hero-visual { order: 3 } .vo-chips { order: 4 } .vo-hf { order: 5 }`. Then simplify the board on phones (2.4) to bring the visual under 560 px.

**3. Seventeen sections with long pale runs and three comparison blocks in a row.** `youtube-d1440-03.png` to `-09.png`.
After Work, the page is cream or paper for eight straight sections (Who, Problem, Gets, Steps, Plans) until the proof band, then cream again for six more. Plans, the proof strip, the compare columns and the price table sit back to back, so the decision content blurs. See the layout plan in 2.2.

**4. Orange glows.** Sections: Work player (`box-shadow: 0 30px 80px -30px rgba(232,84,26,0.45)`), plan featured (0.55), compare "ours" (0.5), problem turn card (0.5), course window (0.45), lesson player (0.4). `youtube-d1440-02.png` shows a brown halo under the player on ink, `youtube-d1440-05.png` and `-06.png` a pink smear under the dark cards.
The house rule bans glows; the soft orange shadow on the featured card is meant to be faint. Fix: on ink backgrounds `box-shadow: none`; on cream, the one featured card only, `box-shadow: 0 24px 48px -28px rgba(12,12,11,0.35)` (ink-tinted). Everything else: no shadow.

**5. "What $997 a month buys" is a 2 x 3 grid of identical frosted cards.** `youtube-d1440-03.png`, `-04.png`.
Six same-size cards with a tinted icon, title and grey body: the repeated card grid this page should avoid, and the sticky price beside it has 600 px of empty column under it. Fix: ruled list, two columns of rows, no card chrome: each row `display: grid; grid-template-columns: 40px minmax(0, 1fr); gap: 16px; padding: 24px 0; border-top: 1px solid rgba(12,12,11,0.12)`; icon as a 40 px ink square (the first one orange). Keep the sticky side with the price.

**6. Hero board is overloaded.** `youtube-d1440-01.png`.
Player, title bar, three fanned Shorts, a floating "Shorts" tag, a thumbnail row with captions and a three-cell tally all inside one frosted card at 1440 px. The eye has no first stop after the player. Fix (desktop): remove the floating `.vo-fan-tag` (the label row and aria-label already say Shorts); drop the thumbnail captions (`.vo-thumb-t { display: none }` in the hero; the same titles show in the Work section); reduce the tally to a single ruled row under the board rather than three white boxes: `.vo-tally li { background: none; border: 0; border-top: 2px solid #0C0C0B; border-radius: 0; padding: 12px 0 0 }`.

**7. The proof strip's middle card is lopsided.** `youtube-d1440-05.png`.
"Over $3,400 saved" breaks into three lines at 52 px in a 1fr column while MagicBNB fits on one, and its case-study link wraps with the arrow pushed right. Fix: `.vo-results { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 0.85fr) }`, `.vo-big { font-size: clamp(36px, 3.2vw, 48px) }`, `.vo-more { justify-content: flex-start }`.

**8. Duplicated numbers.** Hero tally (5 / 20 / 5) then the answer section facts (5 / 20 / $997 / 2 free) one screen later. `youtube-d1440-01.png`.
Same offer facts twice, both as big numbers. Presentation fix only: in the answer section show the facts as a compact ruled list at 22 px weight 800, not 44 px display numbers, so the hero tally stays the one big-number moment.

**9. Steps connector dangles past step 4.** `youtube-d1440-04.png`.
`.vo-steps::before { right: 12% }` leaves a dashed stub after the last node. Set `right: calc(25% - 32px + 16px)`, or end the line at the last node by drawing it per item (`li:not(:last-child)::after`).

**10. Founder card LinkedIn pill is 40 px tall.** Hero. `.vo-hf-li { min-height: 44px }`.

**11. Shorts hover: no intent delay, no reduced-motion check, no single-player rule.** Work row and hero fan. See M-V5.

**12. Podcast proof sits 10 sections away from the other real work.** `youtube-d1440-08.png`. A 16:9 still with a paragraph vertically centred in a half-empty cream band. Move it into the Work ink band (2.2).

**13. `.vo-tl-head` animates `left`.** Shared CSS, used on the course page. Layout property; see 3.1 item 6.

### 2.2 Layout plan

Current order: Hero (cream), Answer (paper), Work (ink), Who (cream), Problem (paper), Gets (cream), Steps (paper), Plans (cream), Proof strip (ink), Compare (paper), Details (cream), Founder (paper), Podcast proof (cream), Fit (paper), FAQ (cream), Related (paper), Close (ink).

Proposed (same content, same headings, new order and treatments):

| # | Section | Background | Layout |
|---|---|---|---|
| 1 | Hero | cream | Split. Lighter board (2.1 item 6). |
| 2 | Answer | paper | Split: answer card 7 / 12, facts as a compact ruled list 5 / 12. |
| 3 | Work: long player, Shorts row, then the podcast episode | **ink, full bleed** | **Asymmetric media**: long player full width; below it, the Shorts row at 8 / 12 and the podcast still at 4 / 12 with its paragraph under it. The podcast section keeps its own H2 inside the band. |
| 4 | Who it is for | cream | Keep the 4-column ruled row (not cards). |
| 5 | Problem | paper | Keep the **sticky** heading split. |
| 6 | What $997 a month buys | cream | **Sticky side column** with the price; right side as ruled rows (2.1 item 5). "Not included" stays below. |
| 7 | Four steps | **ink, full bleed** | Horizontal steps on ink, scroll-linked line (M-V4). The loop note becomes cream text with an orange tick. |
| 8 | Plans | cream | Keep three cards; featured centre card without glow. |
| 9 | Compare (EchoPulse, freelancer, yourself) | paper | Moved up to sit directly after Plans so the decision content is together. |
| 10 | Proof strip | **ink, full bleed** | Three cards, rebalanced (2.1 item 7), count-ups (M-V6). |
| 11 | Detail sections (prices table, Shorts, coaches, hire, course) | cream | Keep the 4 / 7 split rows. Make the left headings `position: sticky; top: 112px` inside each row so long answers keep their question in view. |
| 12 | Founder | paper | Split, photo left. |
| 13 | Fit | cream | Keep the yes and no pair. |
| 14 | FAQ | paper | Keep the sticky side with the booking button. |
| 15 | Related | cream | Keep. |
| 16 | Close | ink | Keep. |

Ink bands land at 3, 7, 10 and 16: a dark beat roughly every third section instead of a 7-section pale run.

### 2.3 Motion spec (shared by both video pages unless noted)

| ID | Element | Trigger | Property | Duration and easing | Stagger | Reduced-motion fallback | Verdict |
|---|---|---|---|---|---|---|---|
| M-V1 | Hero entrance: lede, price, chips, buttons, founder card; the board or course flow as one block | load, CSS animation | `opacity` 0 to 1, `translateY(12px)` | 480 ms `--ease-out` | copy items 60 ms apart from 80 ms; visual at 160 ms | Final state, no animation | **Do**, but never on the H1 (LCP on the course page) or on the hero poster image (LCP on the YouTube page). Animate the board frame, not the poster: the poster `img` must paint immediately. |
| M-V2 | Hero board Shorts fan | scroll (desktop only, above 1180 px) | `translateY` of the three tiles, -10 px to +10 px, opposite directions for tiles 0 and 2 | scroll-linked via `animation-timeline: view()`, `animation-range: cover 0% cover 60%`, linear | none | Static fan | **Do, subtle.** This is the only parallax worth having: it gives depth to an already layered object. No parallax on the player, the copy, or anywhere on phones. |
| M-V3 | Course flow pipe (course page) | scroll-in | existing PipeSteps light-up; add the dashed `.vo-pipe::before` drawing in with `scaleY(0 to 1)`, `transform-origin: top` | 400 ms `--ease-out`, then the existing 180 ms chip stagger | 180 ms (existing) | Lit, line drawn | **Do.** |
| M-V4 | Steps line (both pages) | scroll | dashed track plus orange fill `scaleX(var(--p))`; nodes turn orange as the fill passes; course timeline "when" labels fade from 50 % to 100 % opacity as reached | scroll-linked with `@supports`, IntersectionObserver fallback lighting nodes 120 ms apart | per node | All lit | **Do.** Phones: vertical fill on the existing `li::before` dashed line, `scaleY`. |
| M-V5 | Shorts autoplay on hover (Work row and hero fan) | hover with intent (mouse), tap (touch) | video `opacity` 0 to 1 (existing) | 200 ms linear (existing) | n/a | **No autoplay on hover under reduced motion**: hover shows the play icon at full opacity; play only on click | **Keep, with three changes:** start `play()` only after the pointer rests 150 ms (`setTimeout` cleared on `mouseleave`); pause any other playing tile when one starts (one shared module-level ref); pause when the tile leaves the viewport (one shared IntersectionObserver). Keeps the 460 KB to 990 KB previews from downloading on a cursor sweep. |
| M-V6 | Proof strip count-ups: 4,803 from 5.8, $3,400 from 0 | scroll-in, inset 15 % | number text | 1,100 ms ease-out-expo | 150 ms | Final values server-rendered and shown as is | **Do, only these two.** Tabular numbers, fixed `min-width`, final value in `aria-label`. Never count the hero tally (5, 20, 5), prices, "4 to 6", "~3 weeks" or "2 free": those are offer terms, not results. |
| M-V7 | Hero tally cells (YouTube page) | scroll-in of the board (or load, since it is above the fold) | each `i` cell `scaleX(0 to 1)` from the left | 220 ms `--ease-out` | 25 ms per cell, the 20-cell row capped at 400 ms total | Cells shown | **Do.** Shows quantity without a fake count-up. |
| M-V8 | Long player chips (YouTube Work) and lesson list (course Work) | press | stage poster crossfade before the iframe mounts: old poster `opacity` 1 to 0 while the new one is under it | 180 ms `--ease-std` | none | Instant swap | **Do.** Keep the existing behaviour that a press starts playback. |
| M-V9 | Course window lesson swap (course hero) | hover (fine pointer), focus, tap | two stacked `img` layers, new layer `opacity` 0 to 1; title line `opacity` and `translateY(4px)` | 180 ms `--ease-std` image, 160 ms text | text 40 ms after image | Instant swap | **Do.** Replace the keyed single `img` plus `vo-fade` (which flashes from 0.4 on an undecoded image) with: preload all lesson `big` images on first `pointerenter` of `.vo-mods` (`new Image().src = l.big`), and `await img.decode()` before starting the fade. Drop `translateY(-2px)` and the 1.08 thumb zoom on `.is-on`: the orange border already marks it, and moving rows under a hovering cursor is jittery. |
| M-V10 | Platform chips (course window) | press | background and colour (existing) | 180 ms (existing) | none | already none | **Keep;** fix their 30 px tap height (3.1 item 3). |
| M-V11 | Plan cards | hover (fine pointer) | `translateY(-3px)` (existing), shadow via a `::before` layer's `opacity` rather than transitioning `box-shadow` | 200 ms `--ease-out` | none | Border colour only | **Keep, tidy.** |
| M-V12 | Section reveals | scroll-in | `Reveal` component, 16 px lift | 500 ms | cards 60 ms, max 4 | final | **Do, sparingly:** section heads, the plan row, the compare grid, the proof cards. Not the detail prose or FAQ. |
| M-V13 | FAQ accordion | tap | same CSS-only `::details-content` spec as M8 | 280 ms open, 200 ms close | none | instant | **Do.** |
| M-V14 | CTAs | hover | `translateY(-2px)`, arrow `translateX(3px)` (existing on hero only; apply to every `.fn-btn` and `.vo-btn-ghost` on the page) | 200 ms `--ease-out` | none | colour only | **Do.** Magnetic buttons: **reject** (same reasons as 1.3 M9). |

### 2.4 Mobile spec (YouTube page)

- Spacing and type scales as in 1.4. `.vo-sec` 64 px on phones (today 72 px against the global 56 px `!important` on `fn-section`, so section rhythm differs between the two systems on one page).
- **Sticky bottom CTA:** present (global `MobileStickyCTA`, ink pill, 74 px, hides on scroll up). Keep. Two tweaks: hide it while the Work band's iframe is playing (a fixed bar over a video is the worst place for it), and hide it when the Close band is in view so two identical asks do not stack. Both are visibility conditions in that component, no new events.
- **Section order on phones:** Hero (H1, lede, price, buttons, simplified board, chips, founder), Answer, Work (long player, Shorts as a 2-up grid limited to 4 tiles, podcast), Who, Problem, Gets, Steps, Plans (featured first, as today), Compare, Proof, Details, Founder, Fit, FAQ, Related, Close.
- **Simplify the hero board on phones** (`youtube-iphone-01.png`, 827 px today, target 540 px or less): keep the player and the three Shorts; hide the thumbnail scroller (`.vo-thumbs-wrap { display: none }` under 768 px; the same thumbnails appear in Work); tally as one ruled line `5 long-form, 20 Shorts, 5 thumbnails` using the existing numbers and labels in a single row of three at 22 px.
- Work Shorts row: 6 tiles in a 2-up grid is three phone screens of posters. Show 4 under 768 px (`.vo-shorts .vo-short:nth-child(n+5) { display: none }`).
- Compare on phones: the three cards stack to about 2,000 px. Keep "ours" first and collapse the two others into `details` blocks with their name and price as the summary (CSS and markup only; same text).

### 2.5 Performance budget (YouTube page)

- **LCP element:** hero poster `/media/yt-real-normal-pricing-1280.webp` (44.7 KB). It is rendered by `Stage` in `Players.tsx` with `loading="lazy"` and no `srcset`, and the phone downloads the 1280 px file. Fix: give `Stage` a `priority` prop used only by `HeroTube`: `loading="eager" fetchPriority="high"`, `srcSet="...-640.webp 640w, ...-1280.webp 1280w"`, `sizes="(max-width: 768px) 92vw, 560px"`. Generate `yt-real-normal-pricing-640.webp`. Budget: LCP under 2.0 s on mid phone 4G.
- **Images:** above-the-fold hero thumbnails (`HERO_THUMBS`) are lazy but visible at 1440; set `loading="eager"` on the board's first row only at desktop widths, or leave lazy and accept the small delay. Long-form posters for `YT_POLICY` and `YT_PRICING` point at `i.ytimg.com/.../maxresdefault.jpg` in `lib/videoOfferMedia.ts`; confirm `localMedia` maps them to local WebP, otherwise add local 640 and 1280 WebP copies with `srcset` (maxres JPGs are 100 to 200 KB).
- **Video:** Short previews 460 to 990 KB each, `preload="none"` (good). With M-V5, at most one preview downloads per deliberate hover. Never autoplay on load or on scroll.
- **Iframes:** YouTube loads only after a press, on the privacy-enhanced domain. Keep. Add `loading="lazy"` to the iframe anyway for the case a press happens before the element is near the viewport (keyboard).
- **Animation properties:** transform and opacity only. Replace `box-shadow` transitions on `.vo-plan` and `.vo-thumb img` with an opacity-faded pseudo-element.
- **CLS:** 0.0000 today; keep `width` and `height` on every `img` and the `aspect-ratio` boxes on stages and tiles when touching these components.

---

## 3. /coaches/course-video-editing

Shares everything in 2.3 and 2.5. Course-specific findings:

### 3.1 Issues, ranked by impact

**1. Phones: the hero visual is 1,127 px tall and pushes the price to 1,661 px.** `course-iphone-01.png`.
Raw takes, timeline, pipe, course window with six full-size lesson rows and the platform chips all render at full size on a 390 px screen. Fix: the order change from 2.1 item 2, plus the simplification in 3.4. Target visual height 560 px or less; price line above the fold.

**2. The H1's orange clause is four lines; the black part is one.** `course-d1440-01.png`, `course-iphone-01.png`.
"that turns your recordings into a finished course" in orange outweighs "Course video editing". The house move puts the turn in orange, not most of the headline. Layout-only fix: keep the words, cap the measure so the black clause gets its own line and the orange clause wraps into two balanced lines: `.vo-hero-course .vo-h1 { font-size: clamp(36px, 3.2vw, 48px); max-width: 15ch }` with `.vo-h1 .vo-o { display: block }`. (Whether to shorten the orange clause is a copy call for `cro-copy.md`.)

**3. Platform chips are 30 px tall.** Course window. `course-d1440-01.png`, `report.json`.
Kajabi, Skool, Thinkific and Teachable measure 55 to 83 x 30 px. `.vo-plats button { min-height: 44px; padding: 0 14px }` on touch (`@media (pointer: coarse)`), and on desktop keep 36 px visual height with a 44 px hit area via `::before { content: ''; position: absolute; inset: -4px 0 }` and `position: relative` on the button.

**4. Hero course window: 150 px of empty ink under the chips.** `course-d1440-01.png`.
The left column (player, title, chips) is much shorter than the six-row lesson list. Fix: put the platform chips in the window footer row next to "Up to 40 finished minutes" (`.vo-course-foot`), and let the player column grow: `.vo-course-body { grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr) }`, so the player sets the height and the list uses `gap: 4px` and 44 px rows.

**5. Two course players on one page.** Hero CourseWindow and the Work section's lesson player (`course-d1440-03.png`) are the same object twice, and the same thumbnails appear in both. Differentiate by role: the hero window shows the finished course (thumbnails, ticks, workbook, platform); the Work player is the "watch the real edit" stage. Make the Work player plainly a video stage: remove the dots bar and the "Lesson 1 of 4" label styling that mimics a course platform (`.vo-lesson-bar { display: none }`), and present the list as the same chips used on the YouTube page, so the page has one course mock, not two.

**6. Timeline playhead animates `left`.** `.vo-tl-head { transition: left .25s }` and `.vo-raw:hover .vo-tl-head { left: 86% }`. Layout property on hover. Replace with `left: 38%` fixed and `transform: translateX(var(--x, 0))`; on hover set `--x` to the pixel distance via `calc((86% - 38%))` on a wrapper: simplest is to make the playhead a child of a full-width absolutely positioned track and animate `transform: translateX(48cqw)` with `container-type: inline-size` on `.vo-tl`. 600 ms `--ease-std`. Reduced motion: no movement (already covered).

**7. Work lesson list leaves a 270 px empty column.** `course-d1440-03.png`. Four items in a 340 px column beside a tall stage. With item 5's change to chips this disappears.

**8. Gets grid: same 2 x 3 card grid as the YouTube page.** `course-d1440-03.png`. Same ruled-rows fix as 2.1 item 5. On this page the six items are a sequence (pick lessons, edit, welcome lesson, captions, workbook, upload), so number them 1 to 6 down a single column and let the sticky price side carry the weight.

**9. Orange glow under the course window and the lesson player.** Same fix as 2.1 item 4.

**10. Lesson rows lift and zoom when active.** `.vo-mods > li > button.is-on { transform: translateY(-2px) }` plus a 1.08 image zoom: rows move under the cursor during hover-scrubbing. Remove both (M-V9).

### 3.2 Layout plan

Current order: Hero, Answer, Who, Problem, Work (ink), Gets, Steps (timeline), Plans, Proof (ink), Compare, Details, Founder, Podcast, Fit, FAQ, Related, Close (ink).

| # | Section | Background | Layout |
|---|---|---|---|
| 1 | Hero | cream | Split; course flow visual right. |
| 2 | Answer | paper | Split, compact facts list. |
| 3 | Who it is for | cream | 4-column ruled row. |
| 4 | Problem | paper | Sticky heading split. |
| 5 | Work: the real long-form edit, plus the podcast episode | **ink, full bleed** | **Asymmetric media**: stage 8 / 12, edit chips and the podcast still stacked in 4 / 12. |
| 6 | What the Course Sprint includes | cream | **Sticky side column** with the $1,997 price; numbered ruled rows 1 to 6 on the right. |
| 7 | How a course project works (timeline) | **ink, full bleed** | Week markers on top, nodes on the line, scroll-linked fill (M-V4). The "Course live in your platform" end note in cream with an orange tick. |
| 8 | Plans (free lesson door and the cards) | cream | Door band as a slim full-width bar above the cards (it already is); featured card without glow. |
| 9 | Compare | paper | Moved directly after Plans. |
| 10 | Proof strip | **ink, full bleed** | Count-ups for the two verified figures only. |
| 11 | Details | cream | Sticky questions on the left within each row. |
| 12 | Founder | paper | Split. |
| 13 | Fit | cream | Yes and no pair. |
| 14 | FAQ | paper | Sticky side. |
| 15 | Related | cream | |
| 16 | Close | ink | |

### 3.3 Motion spec

As 2.3, with these course-specific items: M-V3 (pipe line draw and chip light-up), M-V9 (lesson swap crossfade with decode-before-fade and preloading), M-V10 (platform chips), the playhead fix in 3.1 item 6, and M-V4 as a timeline where each week label brightens as the fill passes. M-V2 (parallax) does not apply: the course flow has no layered fan; **reject** parallax on this page. The raw take cards' hover (`rotate(0) translateY(-6px) scale(1.04)`) is fine on desktop; disable it under `(pointer: coarse)` where hover is sticky.

### 3.4 Mobile spec (course page)

- Spacing, type, sticky bar: as 2.4 (the global bar is present; add the "hide while a video plays" and "hide over the Close band" conditions).
- **Hero order:** H1, lede, price line ($1,997 fixed, about 3 weeks, and the founding-price note), buttons, simplified visual, chips, founder.
- **Simplify the course flow on phones:**
  - Hide the raw recordings block and the pipe under 768 px (`.vo-raw, .vo-pipe { display: none }`); the Problem section and the timeline already explain raw to finished. Saves about 330 px.
  - Course window lesson list: show Welcome, Lesson 1, Lesson 2 and the Workbook row, and collapse the rest behind a full-width 44 px row button labelled "Show every lesson" (new label; no dash, no stat). Saves about 240 px.
  - Platform chips move into the footer row (3.1 item 4).
  - Result: about 520 px instead of 1,127 px.
- **Section order on phones:** Hero, Answer, Who, Problem, Work, Gets, Timeline, Plans, Compare, Proof, Details, Founder, Fit, FAQ, Related, Close.

### 3.5 Performance budget (course page)

- **LCP element:** H1 at 1440 and on iPhone; at 768, `lesson-start-here-640.webp` in the course window. That image is `loading="lazy"` inside the hero: set `loading="eager" fetchPriority="high"` on the first lesson's `big` image only, and keep the rest lazy until the M-V9 preload on first pointer entry. Budget: LCP under 1.8 s on mid phone 4G.
- **Images:** raw takes (`raw-take-*-640.webp`) and the timeline strip are in the hero and lazy; with the phone simplification they are not rendered under 768 px at all, so mark them `loading="eager"` for desktop only via a `<picture>` with an empty `media="(max-width: 767px)"` source, or leave lazy (they are small). Lesson thumbs at 320 px: fine.
- **Iframes:** course window and lesson player load YouTube only after a press. Keep.
- **Animation properties:** remove the `left` transition on `.vo-tl-head` (3.1 item 6); everything else transform and opacity.

---

## 4. Shared notes for the implementer

- Put the easing tokens, the CTA hover rule, the CSS-only accordion rule and a `.u-count` helper in `components/icp/funnelStyles.ts` so all three pages (and the reference pages) use one motion language.
- Use `components/icp/Reveal.tsx` for reveals and `useRevealOnce` from `lib/revealOnce.ts` for count-ups and line fills; both already handle fast scroll, hash jumps and reduced motion. Do not import framer-motion or GSAP into these routes.
- Scroll-driven CSS (`animation-timeline: view()`) always behind `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`, with the IntersectionObserver fallback.
- Any element that animates must have its final state in the server HTML. No `opacity: 0` in CSS that waits for JS: `app/layout.tsx` already provides the no-JS fallback for `[data-reveal]`, so stick to that attribute.
- Proposed new labels in this spec ("Show every lesson") follow the copy rules: no em or en dashes, no eyebrow labels, no invented stats, and they refer to Lakshya by name where a person is meant.

---

## 5. Top 5 changes per page, ranked by impact

### /free-audit
1. **Get the first picker option above the fold on phones**: compact the four part cards to a 2 x 2 row of 44 px chips (or move them under the picker) so the first option sits at 600 px or less instead of 881 px.
2. **Add a page-local sticky "Get my free audit" bar on phones** that jumps to `#audit-form`, shown only when the picker is off screen and hidden while typing or over the final band.
3. **Fix the `.fa-bar` class collision** (rename the proof meter to `.fa-meter`) so the picker's progress track renders as intended, then add the progress fill and direction-aware step transitions (M2, M3, M3b).
4. **Re-rhythm the page**: sticky-index layout for "What the free audit checks", How it works as an ink band before an asymmetric "What you get", proof as an ink band, and stop using the dark card on six components.
5. **Fix the plans block and the call mock voids**: Growth spanning two rows with Presence and Pilot stacked beside it, and remove the stretched call stage.

### /youtube-video-editing
1. **Move the play buttons off the thumbnail headlines** (bottom-left control with the clip length) in the hero, Work and podcast players.
2. **Phones: price line above the visual and a simplified board** (no thumbnail scroller, one-line tally) so $997 a month is visible on the first screen and the visual drops from 827 px to about 540 px.
3. **Reorder and re-band the page**: podcast into the Work ink band, Steps as an ink band with a scroll-linked line, Compare directly after Plans, so ink beats land every third section and decision content sits together.
4. **Replace the 2 x 3 "what $997 buys" card grid with ruled rows** beside the sticky price, and remove every orange glow (ink-tinted shadow on the single featured card only).
5. **Make the LCP poster eager with `fetchPriority="high"` and a 640/1280 `srcset`**, and give Shorts hover autoplay a 150 ms intent delay, one-at-a-time playback and a reduced-motion opt-out.

### /coaches/course-video-editing
1. **Phones: cut the hero visual from 1,127 px to about 520 px** (hide raw takes and pipe, show three lessons plus the workbook behind "Show every lesson") and put the price line above it.
2. **Fix the course window**: chips into the footer at 44 px tap height, wider player column to remove the empty ink, and a decode-first crossfade with preloaded lesson images instead of the flashing `vo-fade`.
3. **One course mock, not two**: turn the Work lesson player into a plain stage with edit chips, and pair it with the podcast episode in one asymmetric ink band.
4. **Balance the H1** so "Course video editing" carries the line and the orange clause wraps into two balanced lines (`max-width: 15ch`, block-level orange clause).
5. **Timeline as an ink band with a scroll-linked fill**, the Sprint inclusions as numbered ruled rows beside the sticky $1,997, and the playhead moved from a `left` transition to `transform`.
