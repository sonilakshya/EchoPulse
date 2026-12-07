# Growth priorities: what moves booked calls next

Written 7 December 2026 by Maya Chen (growth). Branch: feat/work-grid, built locally and checked on an iPhone 13 viewport (390 x 844) with Playwright. Live site checked with curl. Read-only: no code, Sanity or account was touched.

This builds on the five audits in this folder. I do not repeat them. The short version of what they already cover: deploy the branch (four money pages are 404 live), fix cannibalisation, do the free off-site listings (Bing Webmaster Tools, Clutch, GoodFirms, Crunchbase, LinkedIn page), and the copy, SEO and UI fixes for /free-audit, /youtube-video-editing and /coaches/course-video-editing. Ravi owns the blog call to action. Treat the deploy as step zero for everything below.

My lens: a domain this young will not win short buyer keywords for months. Booked calls in the next 60 days come from three places: the visitors you already get trusting you faster, the leads you already get not going cold, and Lakshya putting the offer in front of buyers himself. Ranked by impact per effort.

---

## 1. Put the real proof on the homepage, visible on a phone

**What.** Add one proof strip directly under the homepage hero (above "Work we've shipped"): "MagicBNB: 5.8 to 4,803 daily Google impressions in seven months" and "Whites and Brights: over $3,400 saved (EchoPulse's estimate with the client)", each linking to its case study, plus "See all case studies". Do the same on /pilot, which has no proof at all.

**Why.**
- On a phone, the homepage is 24.7 screens long and shows **zero** visible mentions of MagicBNB, 4,803 or Whites and Brights. I scrolled the full page and searched every visible text node. The only MagicBNB number on the homepage is the floating card in `components/HeroReel.tsx` (line 290), which is desktop only and `aria-hidden="true"`.
- Mobile is where founders, coaches and agents read you first. They currently see a slogan, a price and two buttons, with nothing that proves it works.
- /pricing shows the proof at screen 7.8. The audience pages (/real-estate, /founders, /coaches) show it at screens 13 to 14. /services at 16.9. /pilot, the one paid entry step ($299), never shows it.
- The proof exists and is strong for a 2025 studio. It is just placed where nobody on a phone reaches it.

**Effort.** S. One small component reused on two pages. Numbers only from `lib/caseStudyData.ts`.
**Who.** Code change.

## 2. Get two real client quotes, then put them next to the proof

**What.** Lakshya asks the MagicBNB founder and the Whites and Brights owner for two or three sentences each, in their own words, with written permission to show their name, role and company. Ask the same two people to post the identical text as a free Clutch review (the profile is already on Tom's list). Then add the quotes beside the proof strip from item 1 and on /pricing.

**Why.**
- The site has no client voice anywhere. The code says so itself: `components/Testimonials.tsx` notes "there are no testimonials on the site", and the section is the founder's own letter.
- Every page currently asks a stranger to trust Lakshya's account of Lakshya's work. One sentence from a named client does more for a skeptical coach or agent than another paragraph of founder copy.
- It costs nothing, takes ten minutes to ask, and the same words do double duty as off-site proof on Clutch.
- Rule: use only what the clients actually write. Never draft it for them, never paraphrase it into a result.

**Effort.** S for Lakshya (two messages). S for code once the quotes arrive.
**Who.** Lakshya first, then a code change.

## 3. Close the loop after a form: next step on screen, and an email that arrives

**What.**
- On the free edits success screen, add one line and a button: "While we edit, want 15 minutes with Lakshya? Book a call." Same on the free audit and plan intake success states.
- Send the person an automatic confirmation email from the site that says what happens next and when, from support@echopulse.media, with the booking link.
- Send the shot list PDF automatically instead of by hand.

**Why.**
- The free edits success screen (`components/FreeEditsForm.tsx`, line 219) is a dead end: "Got it. Two edited videos will be back within 48 hours" and nothing else. That is the moment the visitor is most warm, and the page offers no next action.
- The lead never gets an email from the site. `lib/email.ts` is a stub, and `notifyOwner` returns early unless `RESEND_API_KEY` is set. Lakshya should check in Vercel whether that key exists. If not, even his own lead copies are going only to Slack and Asana.
- `components/ShotListCapture.tsx` says "The PDF is sent by hand for now", while the screen promises "The PDF will be emailed to you shortly". A promise that depends on Lakshya remembering is a leak.
- Resend's free tier covers this volume. The code path is already written; it needs the key and a verified domain.

**Effort.** S for the success screens. M for the emails (DNS records to verify the domain, plus three short templates).
**Who.** Lakshya creates the free Resend account, adds the DNS records and the key in Vercel. The rest is a code change.

## 4. Use the free AI visibility audit as Lakshya's outreach, five a week

**What.** Each week Lakshya picks five ideal buyers (a business coach, a consultant, a real estate agent, a founder), runs the same checks the /free-audit page describes (what ChatGPT and Google show for their category and city), and sends each one a short screen recording with the top three findings and a link to /book. Track replies in the existing Asana pipeline.

**Why.**
- Search Console shows the money pages sitting on page 2 or 3, and the ranking diagnosis puts top 10 for short buyer terms at 6 to 9 months away. Waiting for inbound is the slowest path to calls.
- The audit is the most specific, most personal thing EchoPulse offers, and it shows skill instead of claiming it. It is also already built into the site, so a prospect who clicks lands on a page that matches the message (once deployed).
- It produces real conversations, real objections and, over time, the second and third case studies the site needs.
- It is free and needs no domain authority.

**Effort.** M (about 3 to 4 hours a week).
**Who.** Lakshya. No code.

## 5. Take the page 1 blog answers to LinkedIn from Lakshya's own profile

**What.** Twice a week, turn one blog post that already ranks on page 1 into a LinkedIn post on Lakshya's personal profile: the single best answer or price table from the post, in plain words, with the link in the post or first comment. Start with the posts the ranking diagnosis names: short form video editing cost per video (about 6.5), video editing turnaround time (about 8.4), real estate video editing cost (8.1 for the hire question) and how to choose a personal branding agency (7.3).

**Why.**
- The ICP (founders, consultants, business coaches) spends its time on LinkedIn, not on page 2 of Google.
- The research is already done and sourced. This is repackaging, not new writing.
- Every post builds the "Lakshya Soni, founder of EchoPulse Media" association that brand-serp.md says Google and AI tools cannot find today, and some readers will link to the posts.

**Effort.** S to M (about 1 hour a week).
**Who.** Lakshya.

## 6. Stop /book from sending people away from the calendar

**What.** On /book, move "Want your AI search and website checked first? Use the free audit" below the calendar or remove it, and add Lakshya's photo next to "Who you will talk to".

**Why.**
- On a phone, the first screen of /book shows the H1, one paragraph, and then a bold underlined link that sends the visitor to a different, longer flow (/free-audit) before they ever see a time slot. Someone who already chose to book is being offered a detour.
- /book has no image at all (checked: zero images in `main`). The page asks for a call with a named person and never shows his face. The founder photo already exists (`/lakshya-soni-echopulse-media.jpg`).
- The step copy also says "He looks at your site" and "he would fix"; house style is "Lakshya". Small, but it is the page that converts.

**Effort.** S.
**Who.** Code change.

## 7. Make the homepage shorter on a phone

**What.** On phones, show the eight services as a compact list of names linking to their pages, instead of eight full rows with paragraphs. Keep the full rows on desktop.

**Why.**
- The homepage is 24.7 phone screens. The services block runs from screen 8.1 to about 11.6, and pricing does not start until screen 12.9. Many phone visitors stop scrolling before the price or the FAQ.
- /services already has the full detail for anyone who wants it.

**Effort.** M.
**Who.** Code change.

## 8. Keep the proof set clean before more people see it

**What.** Lakshya confirms in writing that the "Working With God" case study (live at /case-studies/working-with-god-rebuild, with a $599 figure) is a real, approved client, or it comes down. Keep /case-studies/founder-200-real-estate-agents clearly labelled as Lakshya's background at a media company, not EchoPulse clients.

**Why.** Both are flagged in ranking-diagnosis.md and brand-serp.md, and the first is live today. Items 1, 2, 4 and 5 all send more skeptical buyers to /case-studies. One claim that does not hold up costs more trust than a third case study earns.

**Effort.** S.
**Who.** Lakshya decides, then a code change if needed.

---

## What I would not do yet

- New niche pages or more blog volume. The ranking diagnosis is right: the bottleneck is authority and trust, not page count.
- Any redesign of /work (out of scope, and it is not the leak).
- Paid tools, ads or listings.

## How this fits with the other work

- Ravi's blog call to action sends readers to a next step. Items 1, 2 and 3 make sure the page they land on proves the work and that the lead does not go cold after the form.
- The off-site listings in ranking-diagnosis.md and items 2, 4 and 5 here feed the same thing: third-party pages that say who Lakshya and EchoPulse are.

## The one thing to do first

Ship the proof strip (item 1) with the deploy. It is under an hour of work, uses only numbers that are already verified and on the site, and every phone visitor to the homepage and /pilot sees real results for the first time. Send the two quote requests (item 2) the same day, because they take days to come back.
