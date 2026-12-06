# Buyer persona panel: blog CTA cards and the free audit idea

Written 2026-12-06 for the CTA debate. One of three expert inputs. No code edited.

## What the panel read

Sidebar lead card (non-video posts, `components/BlogSideCTA.tsx`):
"15 MINUTES, FREE / The first 3 things I'd fix on your site. / No pitch. For founders. Plans from $399 a month. / Book a free 15-minute call"

Second card on LinkedIn posts: "$299, ONE-OFF / The 14-day Pilot. / See real work on your brand in 14 days before any monthly plan. / See the $299 Pilot"

Footer card (`components/BlogFooterCTA.tsx`) uses `blogAskFor` in `lib/blogLinks.ts`: every non-video post gets "15 minutes with Lakshya, the founder. You get the first three things to fix on your site." Video and ad posts get the free 2-edit sample instead. Note the sidebar `For {ICP_LABEL}` link already personalises the audience word, but the headline, offer and button are the same for every reader.

Lakshya's proposed offer: a free audit of your digital presence: how ChatGPT, Perplexity and Google AI Overviews describe and recommend you, what to fix on your website and social, and optionally what you could automate.

## Grounding: what real buyers and the market actually say

These are quoted, with sources. I could not fetch Reddit (blocked to this crawler) or a paywalled ContractorTalk mirror, so quotes come from search snippets of those threads, trade press and forum pages that loaded.

- Contractors on cold SEO pitches (ContractorTalk, via search snippets): a member says SEO firms cold calling you is a warning sign and advises walking away; another says they know of no reputable SEO firm that needs to telemarket; a "Website Scams, Contractors Beware" thread says "any email or phone call you get about SEO is a scam" and notes solicitors often claim to represent Google. https://www.contractortalk.com/f101/recommendations-search-engine-optimization-company-80338/ and https://www.contractortalk.com/threads/website-scams-contractors-beware.330225/
- What the spam looks like (Footbridge Media's collection of real pitches): "I have been checking your website very often, and see that the main keywords are not in top 10 rank." "I have found some things for better performance." Subject lines: "1st Page On Google Ranking", "Get First Page Ranking", and offers of a "custom website review". https://footbridgemedia.com/marketing-tips/seo-spam-emails-misleading-reports-sent-by-salespeople
  - This matters most for the panel: "the first 3 things I'd fix on your site" and "free audit" sound exactly like these emails to a home-service owner.
- Real estate and AI recommendation (HousingWire): a test of 240 queries across ChatGPT, Perplexity and Gemini in 10 US markets surfaced "656 Realtors among roughly 51,870 licensed professionals in those markets", about 1.3 percent. An agent who ran tests: "My initial surprise wasn't the agents that were listed; it was the ones that were missing from the list." Also: "Most likely, you probably won't show up." https://www.housingwire.com/articles/your-next-client-may-ask-chatgpt-for-an-agent-will-your-name-come-up/
- Agents on AI referrals (RISMedia, July 2026): "Every once in a while it would be through a Google search. But now once a week it's through ChatGPT." And from a referral-based agent: "Most of my business is referral-based... you can get some good recommendations, but it's not always correct." https://www.rismedia.com/2026/07/16/ai-recommended-agents-asked-why-whether-matters/
- Agents and investors on social (BiggerPockets): "Do what you have time for and do what generates business." "The thing is go slow, see what works, and build from there." "The leads we get from our website increased as we moved up the Google listing for long tail and localized key words." https://www.biggerpockets.com/forums/311/topics/1017781-does-social-media-really-work
- Founders on hiring marketing (Indie Hackers, via search snippet): one founder advises "don't commit to anything until a 2 month dating period"; a commenter: "early-stage SaaS = no budget = no path to retainers." https://www.indiehackers.com/post/have-you-hired-out-your-marketing-efforts-9112095e8c
- What agency buyers praise on Clutch, per Clutch's own review summaries: straightforward quotes, "no hidden fees", transparent reporting. https://clutch.co/agencies/digital-marketing/small-business?page=6
- Coaches on calls: coaching sales guides keep stressing the discovery call must feel "like a natural next step rather than a sales pitch" (AWeber) and that many people "confuse discovery call with a free coaching session" (GetResponse). Coaches know the free-call-to-pitch playbook because they run it themselves. https://blog.aweber.com/learn/email-marketing-best-practices-for-coaches.htm and https://www.getresponse.com/blog/10-simple-actions-to-make-your-discovery-calls-lead-to-sales
- EchoPulse's own Search Console (content/blog-data/gsc-buyer-queries-2026-11-25.csv) shows the queries that land readers on these posts: "how to choose a personal branding agency", "what do top personal branding agencies actually deliver", "which content marketing agencies work with early-stage startups on limited budgets?", "how much does it cost to hire a real estate video editor?", "community manager cost for coaches". Readers arrive comparing and pricing, not looking for a call.

---

## Persona 1: Dan, B2B SaaS founder

Age 38, Austin. Co-founder and CEO of a vertical SaaS for logistics brokers, about $1.8M ARR, 14 people, no marketing hire yet. Posts on LinkedIn maybe twice a month when he remembers, usually a product update. Tried before: a $4k/month content agency that sent "thought leadership" he was embarrassed to post, then a Fiverr ghostwriter. Distrusts: retainers with no exit, "personal brand" gurus, anything that wants 45 minutes on his calendar. Calendar is wall to wall; reads blogs on his phone between calls. Googles "what do top personal branding agencies actually deliver". Asks ChatGPT: "best B2B content agency for a seed to Series A SaaS, under $3k a month, honest pros and cons."

**1. Gut reaction to the current cards.** "First three things I'd fix on my site. Every agency says that. I don't need my site fixed, I need pipeline. And 'For founders' with a link, ok, at least it's not for dentists." The $299 Pilot: "That one I'd actually click. A price and a deliverable. But 'see real work on your brand' is vague. Work like what, how many posts?" Would click: the Pilot, maybe. The call: no.

**2. Free audit.** Irresistible part: "What does ChatGPT say when a buyer asks for the best tool in my category? If a competitor shows up and we don't, that's a board meeting slide." He cares most about AI recommendation, then site, barely about social, and automation only if it is specific ("you're losing demo requests because your Calendly isn't in HubSpot"). Fears: a 20-page generic PDF with a Lighthouse score, and being upsold on a call. Would book if he saw a real sample: a redacted example showing actual ChatGPT and Perplexity answers for a real prompt, screenshotted, with the competitor names visible.

**3. Phrases.** Click: "See what ChatGPT says when buyers ask for a tool like yours." "Your competitors vs you, in AI answers." "Sample report, no call needed." Leave: "No pitch" ("which means pitch"), "digital presence", "unlock", "grow your brand", "book a discovery call".

**4. Format.** Short form first, then a recorded video he can watch at 1.5x. "Don't make me show up live to be told my site is slow." A written one-pager is fine as a companion so he can forward it to his cofounder.

**5. After.** A price and a scoped plan in writing. "If the fix is $299 for 14 days, I'll just do it. Don't make me get on a second call to find out."

## Persona 2: Claire, business coach

Age 46, Manchester (UK), formerly HR director, now leadership coach for new managers. Turnover around £90k, a £495 self-paced course on Kajabi, an email list of about 1,400, a podcast she has paused twice. Tried before: a funnel builder who sold her a £3k "launch", a VA doing Canva posts, a 12-week group program on "visibility". Distrusts: American bro marketing, fake scarcity, "6-figure launch" language, being made to feel behind. Has time but guards it; reads on a laptop in the evening. Googles "community manager cost for coaches" and "best course platform for coaches 2026". Asks ChatGPT: "how do I get more people onto my email list without posting every day on Instagram?"

**1. Gut reaction.** "For founders. Well, I'm not a founder, am I, so not for me." (If the ICP link says coaches she softens.) "'The first 3 things I'd fix on your site' feels a bit like someone's about to tell me my baby is ugly." "$399 a month, I'd want to know what's in it first." On the Pilot: "14 days of what, though?" Would she click: probably not today.

**2. Free audit.** Irresistible: "If someone asks ChatGPT for a leadership coach for new managers in the UK, do I come up? I've honestly never checked." Second: automation. "If you could tell me how to stop manually sending welcome emails and chasing payments, that's worth an hour of my week." Social she feels guilty about, so she is ambivalent: wants it, fears being judged. Fear number one: being judged or shamed. Number two: the free call turning into a pitch, "because I know exactly how that works, I run them." Would book if: it said a real person looks, she gets to keep it whatever happens, and it shows one example for a coach, not a SaaS company.

**3. Phrases.** Click: "Does ChatGPT recommend you when someone asks for a coach like you?" "What you could stop doing by hand." "Yours to keep, whether or not we work together." Leave: "scale", "10x", "crush", "funnel", "fix your site" (feels critical), "no pitch" (coaches use this line themselves).

**4. Format.** Recorded video sent first. "I want to hear a human voice, but I don't want to be on camera being told what's wrong. Let me watch it with a cup of tea, then I'll book if I like you."

**5. After.** A short plan with what she could do herself versus what EchoPulse would do. Price visible but not pushed. The Pilot only if it clearly includes her (course promo, list growth), not "brand".

## Persona 3: Marco, real estate agent

Age 41, Mississauga, Ontario (could equally be Phoenix). Solo agent on a brokerage team, about 22 deals a year, most from past clients and referrals. Posts listing reels on Instagram, 1,900 followers, inconsistent. Tried before: Zillow-style paid leads ("garbage"), a social media manager at C$800/month who posted stock quotes, a real estate videographer per listing. Distrusts: lead-gen companies, anyone promising "listings on autopilot", contracts. Busy at evenings and weekends, reads on his phone in the car between showings. Googles "how much does a real estate videographer cost". Asks ChatGPT: "best realtor in Mississauga for first-time buyers" (he has done this out of curiosity and did not see his name).

**1. Gut reaction.** "First 3 things I'd fix on my site? My site is the brokerage template, I don't even touch it." "For founders, not me." The Pilot: "What's 'your brand'? I'm a realtor." Would not click either.

**2. Free audit.** This is the persona the audit hits hardest. "My clients' kids are asking ChatGPT for an agent before they call me. If I'm not there, that's my referral leaking." He cares about AI recommendation first, Google Business Profile and reviews second, Instagram third, the website last. Fears: getting put into a lead-gen sales funnel and phoned every week; being told to "post more". Would book if the audit names his actual city and shows the actual AI answer for "best agent in [city]", and if it tells him what to do with reviews and his Google profile, things he controls.

**3. Phrases.** Click: "When someone asks ChatGPT for an agent in your city, are you named?" "See the exact answer, with screenshots." "Fixes you can do this week." Leave: "leads", "listings on autopilot", "digital presence", "brand", "book a call" with no reason, "plans from $399 a month" before he knows what he gets.

**4. Format.** Short form (name, city, Instagram handle) then a recorded screen video he can watch in the car with sound off and captions. "Don't make me book a time, my week changes every day."

**5. After.** "Tell me the 3 things. If I can't do them myself, tell me what it costs." A per-listing or small fixed price lands better than a monthly plan. The Pilot is fine only if it is named in his terms: "14 days of reels and your Google profile fixed".

## Persona 4: Rick, home-service owner

Age 54, outside Columbus, Ohio. Owns an HVAC and plumbing company, 11 trucks, around $3.5M revenue, wife runs the office. Most work from repeat customers, Google, and a yard sign. Website built by a nephew years ago, Facebook page with occasional posts. Tried before: Angi and HomeAdvisor ("paying for leads 5 other guys also get"), a local SEO company on a 12-month contract that sent monthly PDFs. Distrusts: anyone who cold calls about Google, contracts, "reports", anything that says he's "not ranking". Very busy, reads on his phone at night, a few minutes at a time, rarely on a marketing blog unless he googled a cost question. Googles "what to automate first small business" or "how much should I pay for HVAC SEO". Probably asks his office manager, not ChatGPT, though his younger techs use it.

**1. Gut reaction.** "The first 3 things I'd fix on your site. That's the same email I get 4 times a week." "No pitch. Sure." "$399 a month, there it is." Would not click. The Pilot: "What do I get for $299, a video?"

**2. Free audit.** The word "audit" itself is a red flag ("they audit you, then they sell you"). What would hook him is the AI angle stated plainly: "When somebody in Columbus asks ChatGPT who fixes furnaces, what does it say?" and automation framed as time: "stop my office manager typing the same text 40 times a day". Site and social come last. Fears: a sales call, a contract, being made to feel dumb about computers, a generic report. Would book only if: no call needed, it's clearly about his town and his trade, and there is a real person and a real name behind it, ideally another tradesman who used it.

**3. Phrases.** Click: "What does ChatGPT say when someone in your town needs a furnace fixed?" "No call. No contract. We send it, you read it." "Save your office a few hours a week." Leave: "audit", "digital presence", "SEO", "rank", "fix your site", "founders", anything with "unlock" or "transform".

**4. Format.** Short form (business name, town) and a written result he can read in 3 minutes, or a short video his office manager can watch. A live call is a hard no for a first touch. "If it's good, I'll call you."

**5. After.** Nothing pushy. A single price for a single fix ("we fix your Google profile and set up review texts for $X"). Monthly plans only after he has seen one thing work.

---

## Panel summary

**What all 4 agree on**
- "The first 3 things I'd fix on your site" reads as the generic cold-pitch email that every small business already gets. It makes the reader the problem.
- "No pitch" signals a pitch. "For founders" excludes 3 of the 4.
- The AI recommendation question ("what does ChatGPT say about you") is the one part that is new, specific and slightly scary in a useful way. Everyone wanted to know.
- Nobody wants a live call as the first step. All prefer something sent to them first.
- Proof beats promises: show a real sample with real screenshots, and say it is theirs to keep.
- The word "audit" and the phrase "digital presence" are weak to negative. Name the outcome instead.
- A price for a next step is welcome after they see value, not on the first card.

**Where they differ (personalise by audience)**
- Hook: Dan wants competitors vs him in AI answers for his category; Claire wants "do I come up for a coach like me" plus time saved; Marco wants "best agent in [my city]"; Rick wants "who fixes furnaces in [my town]" plus office time saved.
- Component that matters: SaaS and real estate lead with AI recommendation; coaches split between AI and automation; home services lead with automation and Google, AI second.
- Format: Dan and Claire prefer a recorded video; Marco wants video with captions; Rick wants a short written result.
- After: Dan wants a scoped price fast and will take the Pilot; Claire wants a plan that shows DIY vs done-for-you; Marco and Rick want one fixed-price fix before any monthly plan.
- Language: "founder", "brand" and "pipeline" work only for Dan. "Your city" and "your town" work for Marco and Rick. Coaches need "a coach like you".

**5 lines the panel would actually click, ranked**
1. "Ask ChatGPT who the best [coach / agent / HVAC company / tool] in your space is. Are you named? We check and send you the screenshots, free."
2. "See what ChatGPT, Perplexity and Google say about you. Free, sent as a short video. No call needed."
3. "We check if AI tools recommend you, then send 3 fixes you can do yourself. Yours to keep."
4. "Your competitors vs you in AI answers. Free check, back in 48 hours."
5. "Plus one thing you could stop doing by hand. Free, sent to you, no call."

Button text the panel preferred: "Check what AI says about me" over "Book a free 15-minute call" or "Get my free audit".

---

## Round 2

The panel read copywriter.md (top pick: "Does ChatGPT name you when clients ask?" / "Lakshya runs the searches your clients run, then shows you the answers and the fixes." / "Show me what it says"; prepared before, walked through live on 15 minutes, written notes after) and cro.md (cards go to `/audit`: a short form saved as a lead, then the Cal.com calendar inline and prefilled; live 15 minutes plus a one-page PDF after).

### Dan, SaaS founder

- **Card:** "Does ChatGPT name you when clients ask? Yes, I'd click that. 'Clients' is a bit agency-ish, I'd say 'customers' or 'buyers', but the question lands." The CRO founders line, "What does ChatGPT say when someone asks about your company?", is the one he would tap hardest. "Show me what it says" works as a button.
- **Form:** finishes it. URL, what you sell, name and email is fine. "If it asks for revenue or team size I'm out."
- **Calendar:** books, if a slot this week is visible right there. He would not book from a separate email later. "Fifteen minutes where someone already did the work and shows me competitors in the answer? That's a good use of a slot. A cold discovery call isn't."
- **What stops him:** no sample of the output on the page. Option C (sample audit) or the CRO section 4 screenshot of EchoPulse's own audit fixes it.

### Claire, coach

- **Card:** "Does ChatGPT name you when clients ask? Ooh. I don't know. That's annoying, now I want to know." Clicks. The CRO coach line ("Does ChatGPT recommend you when someone asks for a coach?") is also fine.
- **Form:** finishes it, and likes the "What takes most of your week?" box, it makes the audit feel like hers.
- **Calendar:** hesitates. "The moment a calendar appears I know what this is. I run this exact funnel." She books if the page says plainly what happens on the call (the copywriter's 5, 5, 3, 2 minute split said out loud) and that she keeps the notes whatever she decides. Microcopy 1 ("Lakshya runs the searches before the call. You keep the notes either way.") is what tips her.
- **What stops her:** being made to feel behind, or any hint the call is the pitch. She would prefer a video, but admits: "If you sent me a video I'd watch it and probably never book."

### Marco, real estate agent

- **Card:** the copywriter's Option 3 wins: "ChatGPT recommends someone in your area. Who?" He clicks that faster than the generic "clients" line. "Ask ChatGPT for an agent in your area. Are you there?" is also strong.
- **Form:** finishes it on his phone if it is 4 fields and the city box is obvious.
- **Calendar:** this is where he drops. "My week changes every day. I'll book later." Later rarely happens. Because the CRO flow saves the lead before the calendar, Lakshya still has his name, city and email, which is the saving grace.
- **What stops him:** no slot that fits, and no way to get the answer without a call. A one-line follow-up the same day ("I ran the search for agents in your city. Want to see who was named?") with the booking link would very likely get him back. He would book to see his competitors' names.

### Rick, home-service owner

- **Card:** "Does ChatGPT name you when clients ask? I don't have clients, I have customers. But yeah, who's it naming?" The copywriter's competitor line pulls him more: "ChatGPT recommends someone in your area. Who?" The word "audit" on the button and the `/audit` H1 ("Free AI visibility audit") push him back: "audit means a report and a salesman".
- **Form:** maybe, if the page looks like a person's work, not a tool.
- **Calendar:** no, not as a first touch. "If it's good, I'll call you." He is the one reader video or written first serves best, and also the one least likely to buy a monthly plan from a blog post.
- **What stops him:** the call, the word audit, and "visibility".

### The compromise the panel accepts

Honest answer on the business goal: **the call-first flow (CRO: form, then calendar inline; copywriter: prepared before, shown live, notes after) gets Lakshya the most booked calls.** Dan and Claire both said a video sent first would satisfy their curiosity and they would not book. The copywriter's reason holds: if the answers arrive before the call, the reason to show up is gone. A video-first flow is nicer for readers and gets more form fills, but fewer calls, and every video costs Lakshya time on people who never meet him.

So the panel accepts call-first, with three guards so it does not leak Marco and Rick:

1. **Form saves the lead before the calendar** (CRO step 1). Abandoned bookings become a short personal follow-up, not lost readers.
2. **A small, secondary escape hatch on `/audit`, not on the card:** "Can't do a call? Leave your details and Lakshya will send the screenshots instead." Lakshya decides case by case who gets one (capacity), and the note it comes with ends with the booking link for the fixes. This catches Rick and Marco without training everyone to skip the call.
3. **The teaser before the call** (copywriter's open decision): one line the day before, about what the search found, without the full answer. All four personas said this would make them show up. Lakshya should only promise it if he will do it every time.

The panel also asks: say exactly what happens in the 15 minutes, show a real sample on `/audit` (EchoPulse's own audit, labelled as such), say "you keep the notes", and keep price as quiet microcopy, never the headline. The Pilot belongs after the call, in the notes, which all four agreed with.

Wording fixes from the panel: "clients" works for coaches and agents; use "customers" for business owners and "buyers" or "customers" for founders (the copywriter's per ICP sub already does this for the sub; do it for the title too). Keep "audit" out of the card headline and button; it is fine on `/audit` lower down. The panel prefers the H1 as a question ("Does ChatGPT name you?") over "Free AI visibility audit".

### The 5 best final lines, ranked (from all three files)

1. **"ChatGPT recommends someone in your area. Who?"** (copywriter Option 3). Strongest for Marco and Rick, works for Claire. Loss framing with a name they want to know.
2. **"Does ChatGPT name you when clients ask?"** (copywriter Option 1), with "clients" swapped per ICP (customers, buyers). Best all-round default.
3. **"What does ChatGPT say about you?"** (copywriter Option 2). Best for founders and personal-brand posts; Dan's pick.
4. **"Lakshya runs the searches before the call. You keep the notes either way."** (copywriter microcopy 1). The line that turns a click into a booking for Claire and Dan.
5. **Button: "Show me what it says"** (copywriter Option 1). Preferred by all four over "Get my free audit" and "Book my free audit", which Rick and Claire read as a sales call.

Close runners up: "See who it names" (button, Option 3) and the founders variant "Ask ChatGPT who you are. Do you like the answer?" (copywriter closing Option 3), which Dan liked but Claire found a little smug.
