# The EchoPulse style on the website

Use this when the "post" is a web section, landing page block or email graphic rather than a social image. These are the patterns echopulse.media uses (Next.js, inline CSS strings per component). Copy the patterns, keep the tokens.

## Tokens
- Cream `#F2EEE7` page, ink `#0C0C0B`, orange `#E8541A` (hover `#D14812`, small text `#C9440F`), grey `#5A574F`, hint `#6E6B63` / `#A8A49B`, hairline `rgba(12,12,11,0.12)`, card `rgba(255,255,255,0.62)`.
- Inter via next/font, weights 400 to 900. Section H2: `clamp(30px, 3.2vw, 46px)`, weight 900, tracking -0.03em, line height 1.06, `text-wrap: balance`, second clause in orange. H3 20px 800. Lead 19px, line height 1.6, max 60ch.
- Radii: cards 16 to 20px, buttons and pills 999px. Gaps 16px between cards.

## Components
- **Primary button:** orange pill, 56px tall (48px on small cards), 700 15 to 16px, arrow icon that moves 2 to 3px on hover. Secondary: transparent with a 1px ink hairline, fills ink with cream text on hover.
- **Card:** frosted white, 1px hairline, 28 to 32px padding. Hover (only under `(hover:hover) and (pointer:fine)`): lift 4px, border turns orange, soft shadow. Respect `prefers-reduced-motion`.
- **Whole-card click:** put the real link or button inside, give the card `position: relative`, and give the link or button `::after { content:''; position:absolute; inset:0 }`. The button itself must stay `position: static`. Add its selector to the `transform: none` rule at the end of `app/globals.css`, because the global `button:active { transform: scale(.98) }` would make the button the containing block mid-press and the click would never land. Focus ring on the card with `:has(:focus-visible)`.
- **Plan cards:** name in normal case, one who-it's-for line, price big (34 to 40px 900) with the unit small and muted, 4 to 6 ticks, full-width button at the bottom, equal heights on one grid. Growth is the dark featured card with the orange "Everything handled" pill and the only orange button; on phones it stacks first. Custom is a slim dashed band under the grid. Link "Compare everything in each plan" to /pricing. No dropdowns.
- **Free edits bar:** under the plan grid, same width, radius and padding as the cards, 16px gap, text left and button right; stacked with a full-width button on phones.
- **Answer box (for AEO):** a self-contained 40 to 60 word paragraph that answers the page's main question, near the top, quotable on its own.
- **FAQ:** native `details`, question-style summaries, a round plus that rotates to a cross, FAQPage schema from the same array that renders.
- **Video hero:** fanned phones playing real client clips (`components/service-visuals/VideoHero.tsx`); never stock or placeholder video.

## Rules
- No eyebrow labels, no backdrop-filter or blur (it lags the custom cursor), no gradients, no emoji.
- Phone first: 16 to 20px gutters, tap targets 44px or more, no horizontal scroll, one column under 640px.
- Prices only from `lib/pricing.ts`. Copy rules are the same as for posts.
