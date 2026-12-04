---
name: post-echopulse
description: Design EchoPulse Media social posts and visuals in the house style of echopulse.media (cream, ink and one orange, Inter Display 900 headlines with the orange second clause, frosted cards, a dark featured card with an orange pill, orange tick lists, real numbers only, no AI-slop design). Covers Instagram and LinkedIn carousels, single posts, stat posts, quote and insight posts, offer and pricing posts, stories, LinkedIn link images, blog OG images and YouTube thumbnails, plus web sections that match the site. Renders HTML to upload-ready PNGs and carousel PDFs with checks. Use whenever Lakshya or EchoPulse wants a post, carousel, graphic, thumbnail, cover or any visual in the EchoPulse style, or types /post-echopulse.
---

# post-echopulse

Makes EchoPulse visuals that look like they came off echopulse.media: calm, editorial, confident, specific. The style is the website's, scaled for social canvases. Look at `examples/` before designing anything; match that level, then beat it.

## Files
- `assets/post.css`: the full design system (canvas sizes, type scale, cards, pills, ticks, steps, numbers, prices, bars, quote, founder sign-off, CTA shape). Link it from every post.
- `assets/logo.png` (the stacked orange bars on ink), `assets/founder.jpg` (Lakshya).
- `scripts/render.js`: HTML to PNG per slide, carousel PDF, contact sheet, feed-size preview, overflow/clipping/dash check.
- `templates/carousel.html`: a 7-slide portrait carousel (hook, problem, method, proof, offer, us vs them, CTA).
- `templates/singles.html`: stat post, insight post, plans post, story, LinkedIn link image, YouTube thumbnail.
- `examples/`: rendered sheets of both templates. This is the quality bar.
- `reference/web.md`: the same style applied to website sections (cards, plan cards, hover, phone rules).

## Before you design
1. Load the `echopulse-context` skill (or `echopulse:echopulse-context`). Every price, plan scope, proof figure and rule comes from there. Never invent.
2. Decide the one job of the post: teach one idea, show one proof, sell one offer, or ask for one action. One post, one job.
3. Pick the format (sizes below) and the recipe (below). Write all the copy first in plain text, then design.

## Workflow
1. Make a working folder (scratchpad, or wherever the user wants the files). Copy a template into it and change the two asset paths (`../assets/`) to the skill's absolute `assets/` path. Keep one `.slide` per image.
2. Build with the post.css classes. Inline styles are fine for one-off spacing; never add new colours, fonts, gradients or effects.
3. Render: `NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt node <skill>/scripts/render.js post.html out/` (the env var only matters in the cloud sandbox). Add `--scale 2` for crisp preview copies. Multi-slide files also produce `post.pdf` for LinkedIn document carousels.
4. Open `out/<name>-sheet.png` and every slide PNG at full size, and `out/<name>-feed.png` (slide 1 at phone-feed size). Fix every reported problem, every orphan word, awkward break, cramped or empty area, then render again. Repeat until the sheet looks like it belongs next to `examples/`.
5. Hand over the PNGs (and the PDF for carousels) plus a short caption written in the same voice (rules below).

## Formats
| Use | Class | Size |
|---|---|---|
| Instagram and LinkedIn feed, carousels (default) | `s-portrait` | 1080 x 1350 |
| Square post | `s-square` | 1080 x 1080 |
| Story, Reel cover | `s-story` | 1080 x 1920, keep the top and bottom 250px clear |
| LinkedIn link image, X, blog OG | `s-landscape` | 1200 x 627 |
| YouTube thumbnail | `s-yt` | 1280 x 720, must read at 168px wide |

Canvas colour classes: default cream, `ink` (dark), `orange` (rare, for one stat), `white`.

## The look (do exactly this)
- **Colour:** cream `#F2EEE7` canvas, ink `#0C0C0B` text, orange `#E8541A` as the only accent. Grey `#5A574F` for body, `#A8A49B` for hints. Deep orange `#C9440F` only for small orange text on cream. Nothing else. A carousel is mostly cream with one ink slide for the proof or the turn.
- **Headlines:** Inter Display 900, tight tracking (-0.035 to -0.045em), line height about 1, balanced wrap. The house move: the headline's second clause in orange. "What it costs, **and what you get.**" "How it runs, **every week.**" Put the turn, the payoff or the number in the orange part, never a random word.
- **Type scale (1080 canvas):** `h-xxl` 128 cover hooks, `h-xl` 96, `h-l` 72 slide titles, `h-m` 52, `h-s` 38 card titles, `lead` 38, `p` 32, `small` 24, never below 22. Headline max about 8 words on a cover, 10 on inner slides.
- **Layout:** 88px margins. Brand row top left (logo mark + "Echo**Pulse**"), slide counter top right in light grey (`2/7`). Footer: `echopulse.media` left, "Swipe" with an arrow right; the last slide gets Lakshya's sign-off instead. Content block centred vertically, left aligned. Generous empty space is part of the style; fill it with size, not decoration.
- **Cards:** frosted white (`rgba(255,255,255,.62)`) with a 1.5px hairline border and 28px radius on cream; solid white on white canvases. The featured or "us" card is the dark card (ink, soft orange shadow). Badges are the orange pill only, sentence case: "Everything handled".
- **Lists:** orange ticks (`checks`), grey crosses for the bad side (`checks cross`). Max 5 items, one line of meaning each.
- **Steps:** numbered ink circles, the first or active one orange.
- **Numbers:** huge Inter Display 900 (`num`), a plain label under it, and the source in small grey. Use horizontal `bars` drawn to scale from the real figures.
- **Photos:** only real ones: Lakshya (`founder.jpg`) or frames from real client work the client allows. Round crop for sign-offs, rounded panel otherwise.
- **The pricing push:** when plans appear together, Growth is the featured dark card with the "Everything handled" pill and the only orange button or CTA; Presence Engine and the Pilot are plain cards. Show what Growth adds in concrete numbers (12 SEO blogs vs 2, 20 posts vs 8). The $299 Pilot and the free 2 edits are the low-risk side doors, never the headline offer on a plans post.

## Never
Gradients, glows, glassmorphism, backdrop blur, drop-shadowed text, emoji, stock icons or stock photos, 3D renders, decorative blobs or shapes (the three-bar mark is the only ornament, used rarely), more than one accent colour, centred body paragraphs, ALL CAPS labels or eyebrow kickers above headlines, tiny text, text on busy photos, fake UI screenshots, fake charts, fake numbers.

## Recipes
**Carousel (7 slides, 1080 x 1350):** 1 hook (a buyer-side truth, `h-xxl`, one-line lead), 2 the problem (cross list), 3 the method (steps), 4 proof (ink slide, one real number with source), 5 the offer (card with price and ticks), 6 us vs them (`vs`, ours dark), 7 one CTA (book the free 15-minute call, the free 2 edits as the soft option, founder sign-off). 5 to 10 slides; every slide must earn the swipe and say something new.
**Stat post:** one real number, what it means in one line, the source. Orange or ink canvas.
**Insight post:** one opinion Lakshya actually holds, in Lakshya's own plain words, signed with the founder sign-off. No quote marks around things nobody said.
**Offer / plans post:** headline about the buyer's choice, plans as cards per the pricing push, side door line, URL footer.
**Story:** 2 to 6 words, giant, one CTA shape with a URL. Nothing in the top or bottom 250px.
**Link image / OG:** article title with the orange clause on the left, one white card on the right with the angle. No tiny text.
**YouTube thumbnail:** 3 to 5 words max, `h-xxl` size, ink canvas, a real face with an expression on one side. Check it at 168px wide.

## Copy rules (from the echopulse-context skill; that skill wins on any conflict)
- Plain, specific, human. Say what we do, for whom, what it costs, what happens next. Short sentences.
- No em dashes or en dashes anywhere (the renderer flags them). Use commas, colons, periods, "to".
- No slop: elevate, unlock, supercharge, game-changer, seamless, leverage, in today's digital landscape, "it's not X, it's Y" twists, triplet buzzword lists, rhetorical-question openers.
- Never invent numbers, clients, testimonials, reviews or results. Proof is only MagicBNB and Whites and Brights, worded as the context skill words them, with their caveats ("One client, not a typical result.").
- Never use 500+ videos, 10M+ views, 98% retention, Century 21 or RE/MAX. Never name Aiman. Write "Lakshya", not "he". No "No pitch", no "no card", no notice periods, no reply-time promises.
- Prices only from the context skill: Pilot $299 one-off (14 days), Presence Engine $399 a month, Growth $1,997 a month, free 2 edits. Audience: founders, business owners, business coaches, real estate agents (not e-commerce or DTC).
- Captions: first line is the hook restated for people who did not swipe, then 2 to 4 short lines, then one ask. 3 to 5 relevant hashtags on Instagram, none or 3 on LinkedIn.

## Final check before handing over
- [ ] render.js reports no problems; the sheet and every slide looked at full size.
- [ ] Slide 1 reads in the feed preview (360px wide) in under two seconds.
- [ ] Each slide has one idea; nothing repeats across slides.
- [ ] Every number and price matches the context skill, with source and caveat where needed.
- [ ] Only cream, ink, orange (and the greys); only Inter / Inter Display; no banned effects.
- [ ] No dashes, no slop words, no eyebrow labels, no orphan words on headlines.
- [ ] Plans shown together: Growth featured, Pilot and free edits as side doors.
