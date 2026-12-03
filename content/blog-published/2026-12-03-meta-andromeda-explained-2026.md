---
title: "Meta Andromeda Explained: What Changed for Ads in 2026"
slug: meta-andromeda-explained-2026
excerpt: "Meta Andromeda cuts tens of millions of ads to a few thousand per person. A dated timeline of Meta's ad AI changes, Dec 2024 to Dec 2026, and what to do now."
category: Funnels
author: Lakshya Soni
icp: dtc
service: ad-creatives
postType: asset
targetQuery: "meta andromeda"
moneyPage: /dtc/ad-creatives
whatsNew: "A dated timeline of 20 Meta ads AI changes from Dec 2024 to Dec 2026 with Meta's own figures, and a creative plan by spend tier from Motion's 6,015 accounts."
thumbnailText: "Meta Andromeda: What Changed for Ads"
thumbnailSub: "Retrieval, GEM, Advantage+ and creative"
tags: [meta andromeda, meta ads, advantage plus, creative diversification, gem, ad creative, dtc]
---

Meta Andromeda is the machine learning system Meta uses for ad retrieval: the first step that narrows tens of millions of candidate ads to the few thousand worth ranking for each person. Meta announced it on 2 December 2024 and published a next-generation version on 28 October 2026.

We read Meta's engineering posts, earnings materials from Q4 2024 to Q3 2026, developer changelogs and Meta for Business articles, plus Motion's Creative Benchmarks 2026 and Haus's 640 incrementality experiments. EchoPulse makes ad creative but runs no ad accounts, ran no ad tests and publishes no ad results. Recommendations are labelled as ours. Last checked: 3 December 2026.

## What is Meta Andromeda?

Andromeda is the retrieval stage of Meta's ad system. Each time someone opens Facebook or Instagram, it scans the ads that could run and keeps a few thousand candidates for the ranking models to score. Meta calls it "Meta's proprietary machine learning (ML) system design for retrieval in ad recommendation." It does not set prices or pick the final ad.

The [December 2024 engineering post](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/) gave launch figures of "+6% recall improvement to the retrieval system, delivering +8% ads quality improvement on selected segments." Meta scoped the 8% to selected segments.

An ad now passes retrieval, then ranking, then the auction. Think of hiring: retrieval is the recruiter who skims twenty thousand CVs and passes on two, ranking is the manager reading those two, and the auction is the offer. An ad the recruiter never passes on cannot win, however high your bid. Meta's [28 October 2026 explainer](https://business.meta.com/news/how-metas-ads-system-matches-your-ad-to-the-right-person/) adds: "The highest bid or the biggest budget doesn't automatically win in the auction."

Andromeda is one of several models. **GEM** (Generative Ads Recommendation Model) is Meta's large ranking model, introduced on the [Q1 2025 earnings call](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q1/Transcripts/META-Q1-2025-Earnings-Call-Transcript.pdf). **Lattice** is Meta's architecture that merges many smaller ranking models into one. **GenRecs** (Meta Generative Recommender) is a generative model added to retrieval in mid-2026. GEM does not typically pick your ad in real time: on its [Q4 2025 call](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf), Meta said using models that large for inference "would make it too cost prohibitive," so GEM teaches smaller runtime models.

Meta uses the name Andromeda only for retrieval, and no Meta source we read says "Andromeda 2.0": its [28 October 2026 post](https://engineering.fb.com/2026/10/28/ml-applications/meta-andromeda-next-gen-ads-retrieval-gpu-co-design/) compares the new system with "the 2024 Meta Andromeda system."

## What has Meta changed since December 2024?

Retrieval was upgraded repeatedly from Q2 2025 to October 2026. Advantage+ became the default for sales, app and lead campaigns by October 2025. Meta announced the removal of detailed targeting exclusions in January 2025. Generating video from static images in Advantage+ creative became generally available in October 2026.

| Date (timeline as of 3 Dec 2026) | What Meta announced or did | Meta's own reported figure | Source |
| --- | --- | --- | --- |
| 2 Dec 2024 | Andromeda announced | +6% recall; +8% ads quality on selected segments | Engineering at Meta |
| 21 Jan 2025 | Removal of detailed targeting exclusions announced (API deadline 21 Apr 2025; existing campaigns keep them until edited) | 22.6% lower median cost per conversion in one advertiser test | Meta for Developers |
| 29 Jan 2025 | Andromeda described to investors; Advantage+ on from the start tested for sales, app and lead campaigns | Andromeda: 10,000x increase in retrieval model complexity (a size figure, not a result) | Q4 2024 earnings call |
| Feb 2025 | Advantage+ shopping campaigns renamed Advantage+ sales campaigns | None given | Meta Newsroom (Spanish edition) |
| 30 Apr 2025 | GEM introduced for ad ranking | Up to 5% more ad conversions in a Facebook Reels test | Q1 2025 earnings call |
| 13 Jun 2025 | Advantage+ audience becomes the API default for new ad sets (v23.0) | None given | Meta for Developers |
| 30 Jul 2025 | Andromeda expanded to Facebook Reels; Advantage+ sales and app setup rolled out | Nearly 4% higher conversions on Facebook mobile Feed and Reels | Q2 2025 earnings call |
| 29 Oct 2025 | Retrieval and early ranking merged into one model; Advantage+ leads setup rolled out | 14% increase in ads quality on Facebook surfaces | Q3 2025 earnings call |
| 16 Dec 2025 | Look-alike ads grouped as one creative | No threshold given | Meta for Business |
| 28 Jan 2026 | Andromeda runs on Nvidia, AMD and MTIA chips | Nearly triple compute efficiency | Q4 2025 earnings call |
| 31 Mar 2026 | Adaptive Ranking Model described | +3% ad conversions on Instagram for targeted users since Q4 2025 | Engineering at Meta |
| 29 Apr 2026 | Ads AI connectors (MCP server and CLI) in open beta | None given for connectors (same day: video generation users saw over 3% higher conversion rates in tests) | Q1 2026 earnings call; Meta for Business |
| 7 Jul 2026 | Muse Image to power Advantage+ creative image generation "in the coming weeks" | None given | Meta for Business |
| 29 Jul 2026 | GenRecs, the first generative model in ad retrieval, introduced | LLM preference pilots: 1% more app event conversions on Instagram. Separately, user understanding models with GEM and sequence learning: 8.3% more clicks, 15.7% more conversions on Facebook | Q2 2026 earnings call |
| 12 Aug 2026 | Guidance to add 3 or more creative formats | 2.1x higher purchase intent with diverse formats (Meta internal analysis) | Meta for Business |
| 6 Oct 2026 | Video from static images generally available; agentic assistant features in testing | 5% more conversions at the same cost for adopters of assistant recommendations vs non-adopters | Meta for Business |
| 13 Oct 2026 | 2026 generation of GEM as one central model | 18.9% conversion and 12% click-through improvement | Engineering at Meta |
| 21 Oct 2026 | Q3 2026 results | Andromeda +1.4% conversions on Facebook; GenRecs nearly 2% on Facebook Feed | Q3 2026 prepared remarks |
| 28 Oct 2026 | Next-generation Andromeda (mixture-of-experts retrieval) | Over one billion ads per second on a single GPU server; 2.4% more conversions on Facebook since 2025 | Engineering at Meta |
| 2 Dec 2026 | 28-day optimization window for in-app purchase value | Over 4.7% higher 28-day ROAS in an Android test | Meta for Business |

> **Cite this:** Meta's own figures for Andromeda, its ad retrieval system, are "+8% ads quality improvement on selected segments" at launch on 2 December 2024 and a 2.4% increase in conversions on Facebook since 2025, reported on 28 October 2026, and no Meta source we read gives a recommended number of creatives or a similarity threshold (checked 3 December 2026). Source: EchoPulse Media, "Meta Andromeda Explained: What Changed for Ads in 2026", https://echopulse.media/blog/meta-andromeda-explained-2026

Every figure is Meta's own, often for "selected segments" or "targeted users", so none is a promise for your account. Meta says generative tools "have helped advertisers rapidly create hundreds of millions of new ads," which is why retrieval had to scale.

Row sources: [GEM 2026 post](https://engineering.fb.com/2026/10/13/ml-applications/metas-generative-ads-model-gem-scaling-the-central-model-and-compute-engine-for-frontier-ads-ai/), [Q3 2026 prepared remarks](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Prepared-Remarks.pdf), [Q2 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf), [AI connectors](https://business.meta.com/news/meta-ads-ai-connectors/), [Muse Image](https://business.meta.com/news/muse-image-for-businesses/) and the [28-day window](https://business.meta.com/news/28d-app-value-optimzation/).

## How does Andromeda change Facebook ads for advertisers?

The change is in setup and creative. New sales, app and lead campaigns start with Advantage+ on, new ad sets default to Advantage+ audience in the API, and detailed targeting exclusions are being removed. Meta calls creative diversification "the best lever", and its own tools now generate variations, including video from a static image.

**Advantage+ is the default.** On the [Q3 2025 call](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf) Meta said "now advertisers running sales, app or lead campaigns have end-to-end automation turned on from the beginning." Its [June 2025 developer note](https://developers.facebook.com/blog/post/2025/06/03/advantage-plus-campaign-experience-for-sales-and-app/) defines that as Advantage+ budget, audience and placements together. From API v23.0, Advantage+ audience ["will automatically default to 1"](https://developers.facebook.com/blog/post/2025/06/13/marketing-api-changes-to-advantage-plus-audience-behaviors/) for new ad sets in default targeting setups.

**Exclusions.** Meta's [21 January 2025 post](https://developers.facebook.com/blog/post/2025/01/21/removal-of-detailed-targeting-exclusions/) announced the removal of detailed targeting exclusions, citing a test where "the median Cost per Conversion was 22.6% lower" without them. Developers had until 21 April 2025; existing campaigns keep exclusions until the ad set is edited. Custom audience exclusions still work.

## Is interest targeting dead on Meta?

Interest targeting is not dead, but it is no longer the main control. Detailed Targeting still exists, and Meta said on [6 October 2026](https://business.meta.com/news/advertising-week-new-york-2026/) that AI audience discovery "will be available in Detailed Targeting by the end of the year." With Advantage+ audience on, interests are a starting signal the system can go beyond.

Meta's [22 April 2025 diversification article](https://business.meta.com/news/the-creative-advantage-unlocking-the-power-of-diversification-with-meta-andromeda/) says the focus has moved "from niche targeting to creative diversification as the best lever to find the most relevant audiences." Our illustration, not a Meta test: a 60-year-old talking about knee pain and a gym clip for the same supplement give the system two different people to find, with identical targeting.

## What does creative diversity mean on Meta?

Creative diversity means ads that differ in who they speak to and why, not in small details. Meta defined diversification in December 2025 as "distinct campaign assets tailored to different personas or use cases." It groups look-alike ads as one creative and advises 3 or more formats.

**Grouping.** Meta's [16 December 2025 article](https://business.meta.com/news/demystifying-creative-diversification/) says: "Our ads system also analyzes creatives and groups together ads that share key visual and thematic attributes." Look-alike ads "are seen as variations of the same creative," and learnings are shared "at the creative level." "Creative iteration", A/B tests of small changes to one asset, "should not replace true creative diversification."

**Fatigue is not similarity.** In the same article, fatigue is overexposure to the same image or video; similarity is when ads are "visually too alike, even if technically different assets."

**Formats.** Meta's [12 August 2026 holiday guidance](https://business.meta.com/news/holiday-advantage-is-creative-advantage/) says "Adding 3 or more creative formats can make the difference," citing internal analysis of "2.1× higher purchase intent when shoppers engage with diverse formats."

How that plays out for a skincare brand selling a $38 moisturizer (our examples, built on Meta's grouping description):

| Change (our examples, 3 Dec 2026) | Likely treated as | Why |
| --- | --- | --- |
| Same founder video, new headline | Same creative | Visuals and theme unchanged |
| Same product photo on 4 background colors | Same creative | One visual idea |
| Founder explains the ingredient vs a customer shows her morning routine | Different creatives | New person, new reason to buy |
| "Fixes dry winter skin" vs "replaces three products" | Different creatives | New problem, new buyer |
| Talking-head video vs static before-and-after vs product carousel | Different creatives | New formats |

Different formats need the right sizes, usually 9:16 for Reels and 4:5 for Feed; see [Meta ad specs and the 12 disputed fields](/blog/meta-ad-specs-2026-sources-disagree) and [static vs video: which to use](/blog/static-vs-video-ads-how-to-decide).

## How many creatives per ad set do you need on Meta in 2026?

Meta publishes no number. Its only hard limit is technical: 50 non-archived ads per ad set. What matters more is how many genuinely different concepts you run, and whether each ad set gets roughly 50 conversions a week, Meta's own guideline for enough data to learn from.

The 50-ad cap is in Meta's [Ad Set API reference](https://developers.facebook.com/docs/marketing-api/reference/ad-campaign). The conversion guidance is in Meta's [21 October 2026 peak-season article](https://business.meta.com/news/you-dont-beat-the-auction-you-brief-it/): "Roughly fifty conversions a week. Below that the system is guessing." Ad sets under that level "ran about 28% more expensive per purchase" in Meta's analysis.

## Which myths about Meta Andromeda are wrong?

As of 3 December 2026, the most repeated myths overstate what Meta has published. Andromeda launched in 2024, no Meta source we read gives a creative count or similarity threshold, interest targeting still exists, and none links CPM rises to Andromeda.

| Myth (checked 3 Dec 2026) | What Meta's own sources say | Source |
| --- | --- | --- |
| Andromeda was a sudden 2025 algorithm update | Published 2 Dec 2024; Meta says it began introducing it in the second half of 2024, then upgraded it through 2026 | Engineering at Meta; Q2 2025 call |
| Meta says you need 10, 20 or 50 creatives per ad set | No recommended count; 50 is the technical cap on ads and the weekly conversion guideline | Meta for Developers; Meta for Business |
| Ads over 60% similar get penalized | Meta groups look-alike ads as one creative; it publishes no threshold or penalty | Meta for Business, 16 Dec 2025 |
| Andromeda raised CPMs | Meta reports a rising average price per ad and credits demand, ad performance and macro conditions; Andromeda is not named as a cause in the reports we read | Meta earnings reports |

## Should you use Advantage+ or manual campaigns?

Test both if your budget allows. Haus summarized 640 Meta incrementality tests on 28 July 2025. In the head-to-head Advantage+ vs manual subset (test count not stated), 58% of brands saw higher incremental ROAS on manual and 42% on Advantage+. The data predates the mature Andromeda and GEM rollout, so treat it as a reason to test.

[Haus](https://www.haus.io/blog/the-meta-report-lessons-from-640-haus-incrementality-experiments) sells incrementality testing; tests with holdouts are a stronger method than comparing dashboards. It found: "On average, Advantage+ drove 12% lower DTC iROAS at 18% lower daily spend."

Meta's own figure, "a 14% lower cost per lead on average" for Advantage+ leads (Q3 2025 call), points the other way but is not an independent holdout test.

Our recommendation: keep Advantage+ on for one campaign and run a manual campaign with the same creative alongside it for at least four weeks, if your spend can feed both. If it cannot (see the 50-conversion rule), run one campaign and put your effort into creative.

## Why did my Meta ads performance drop?

Meta has not tied any drop to Andromeda in the sources we read, and the usual causes are measurable. Meta's average price per ad rose 14% year over year in Q3 2026. Winning ads also lose share, thin ad sets underperform, and settings changes restart learning.

**Price per ad.** Meta's Q3 2026 prepared remarks credit the rise to "ad performance gains and improvements in macro conditions." Meta reported rises of 6% to 14% every quarter from Q4 2024. This global average is a yardstick, not a diagnosis: if your cost per purchase rose by a similar amount, market-wide prices are one likely cause, and the checks below still apply.

**Winners get replaced.** [Biddyco](https://www.biddyco.com/blog-posts/creative-fatigue-meta-ads), a creative agency, tracked the top 10 ads of 10 large US accounts with $22 million in spend (21 October 2026). "Only 34% of each account's top 10 ads were still in its top 10 two months later." It is a small sample of big spenders.

**Too many ad sets or edits.** Thin ad sets miss Meta's weekly conversion guideline, and each change restarts learning. Meta's advice: "Take one learning phase instead of five."

## What should you change this week?

Our recommendation for a small team: consolidate to the ad sets your budget can feed, in one sitting. Then brief 3 to 5 genuinely different concepts in at least 3 formats, launch them together and leave the setup alone for at least 7 days.

1. **Run the formula.** Weekly budget divided by (cost per result times 50) gives the most ad sets your budget can support. Under 1 means even one ad set will fall short of 50 conversions a week: run one ad set anyway and judge it over a longer window.
2. **Consolidate in one sitting.** Merge ad sets that chase the same conversion into one Advantage+ campaign, down to the number the formula allows. Meta's advice is to group changes, "Then hold it still."
3. **Set the brief Meta describes:** what you optimize for, "How hard should it chase?" and how results are counted. Optimize for the event your business is paid on.
4. **Audit live ads by concept.** Tag each ad with its concept. Ads that differ only in headline, color or button count as one, by Meta's grouping description.
5. **Brief 3 to 5 new concepts** with the template below, each with a different persona or reason to buy and 3 formats where you can. Let Meta's tools resize and animate.
6. **Wait at least 7 days** before judging; see [how long to run a creative test](/blog/ad-creative-testing-how-long-to-run).
7. **Read by concept, then replace.** Judge on cost per result or ROAS, as Meta's 28 October 2026 explainer advises. Replace the weakest concept with a new angle, not a new headline. [Ad naming conventions that scale](/blog/meta-tiktok-ad-naming-conventions) shows a tagging format.

What to stop, in our view: duplicate ad sets, headline variants sold as new creative and daily edits. Do not treat platform ROAS as proof; Meta says a lift study "shows what happened because of your ads."

| Business type (our recommendations, 3 Dec 2026) | Distinct concepts to start with | Formats | Setup note |
| --- | --- | --- | --- |
| DTC and ecommerce | Problem, ingredient, customer routine, gift, founder story | Video, static, carousel or catalog | Test generated video from your best static |
| Local service and real estate agents | Before-and-after job, owner on camera, neighborhood tour, review read aloud | Video, static, listing carousel | Listing ads follow Meta's housing rules (see limits below); trades set the location |
| Coaches and info products | Client story in their words, myth you reject, framework teaser, cohort deadline | Talking-head video, quote static, carousel | Advantage+ leads; judge on qualified calls, not form fills |
| B2B and lead generation | Cost of the problem, demo, peer case, founder view | Video, document-style carousel, static | Low volume, so fewer ad sets |

These rows are our judgment, built on Meta's persona and format guidance, not results we measured.

## How do you brief a genuinely different concept?

Brief each concept around a person and a reason to buy, not a layout. Meta advises ads that "speak to different audience motivations or use cases" and differ in "look, feel, storyline, and message." Our template adds the field that matters most: what makes this concept different from those already live.

Angles that yield different concepts: the problem, the outcome, customer proof, a comparison, a gift occasion, an objection answered. Meta's examples include "a Reels ad tailored for GenZ" and "a separate partnership ad featuring a creator who connects with new moms." For opening lines, see our [20 UGC hook scripts by product category](/blog/ugc-ad-hook-scripts-by-product-category).

| Brief field | What to write | Hypothetical example: $38 moisturizer |
| --- | --- | --- |
| Concept tag | Short name for the ad name | WINTER-RESCUE |
| Persona | One person and her situation | Woman, 45, office heating dries her skin by noon |
| Reason to buy | Motivation or use case | Flaky skin her current cream does not fix |
| Different from live concepts because | New person, problem, moment or format | Live ads show the founder; this shows a customer and a winter problem |
| Hook | First 3 seconds or first line | Hand on flaky cheek: "By 2pm my face felt like paper" |
| Proof | Why the claim is believable | Her routine, filmed at her desk, in her words |
| Formats | 3 or more, with sizes | 9:16 phone video, 4:5 quote static, 3-step carousel |
| How to judge it | Metric, days, comparison | Cost per purchase after 7 days, against the founder concept |

## How much should a small business spend on Meta ads?

None of the Meta sources we read recommends a budget. Meta's test is conversion volume: an ad set learns at roughly 50 conversions a week, so one ad set needs about 50 times your cost per result each week. At a $60 cost per purchase, that is $3,000 a week, about $13,000 a month (our arithmetic).

Below that line, use the Micro row. Motion's Creative Benchmarks 2026 shows how creative volume scales with spend:

| Monthly Meta spend (Motion tiers, Sep 2025 to Jan 2026) | Avg new creatives a week | Top 25% of accounts, creatives a week | Avg winners a month | Our recommendation |
| --- | --- | --- | --- | --- |
| Micro, under $10K | 2.8 | 4.8 | 0.0 | 1 campaign, 1 or 2 ad sets, 3 to 5 distinct concepts live |
| Small, $10K to $50K | 4.1 | 8.0 | 0.2 | 2 to 4 new concepts a month, each in 2 or 3 formats |
| Medium, $50K to $200K | 6.6 | 15.9 | 0.7 | A weekly creative pipeline with tagged concepts |
| Large, $200K to $1M | 11.2 | 31.1 | 1.7 | Dedicated creative team or partner |
| Enterprise, $1M and up | 18.8 | 54.6 | 3.9 | Concept testing as its own process |

Motion, a creative analytics firm, studied $1.29 billion of Meta spend, 578,750 creatives and 6,015 accounts. Its motionapp.com report address now redirects to [runneth.com](https://runneth.com/library/research/creative-benchmarks-2026/); Runneth describes itself as an AI marketing product [built by Motion](https://runneth.com/what-is-runneth). A "winner" spent at least 10 times the account's median and at least $500. Motion measures spend share, not ROAS, and calls its findings associations, not causation.

Motion found hit rate "remarkably stable across volume levels once you control for budget tier," so more launches went with more winners, not a better hit rate.

## Worked example: a hypothetical $3,000-a-month DTC brand

This brand is invented to show the arithmetic. It spends $3,000 a month on Meta at a $60 cost per purchase. Its weekly budget is about $692 ($3,000 times 12, divided by 52), which buys about 11 or 12 purchases. Meta's formula gives $692 divided by ($60 times 50), or 0.23 ad sets (our arithmetic).

It cannot give even one ad set 50 purchases a week. So we would run one Advantage+ sales campaign with one ad set. Inside go 4 concepts in 3 formats: founder story video, customer routine video, a benefit static and a carousel of three uses.

Every 2 to 4 weeks, the weakest concept gets replaced with a new angle. Following Meta's advice to optimize for what the business is paid on, purchases stay the goal, judged over a longer window.

## Can Meta's AI make your ads, and does Meta allow AI-made ads?

Yes, within limits. Meta builds generative AI into Advantage+ creative: image variants, backgrounds, text and video from your static images. More than 8 million advertisers used at least one such tool by the [Q1 2026 call](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf). The tools vary assets you supply; they do not invent a new customer angle, a real testimonial or your founder on camera.

Meta's [Advantage+ creative page](https://www.facebook.com/business/ads/meta-advantage-plus/creative) says AI features "display an AI logo" in Ads Manager and "Some enhancements may be turned on by default, but you can turn them off at any time." Meta recommends "checking and approving the previews of all your ads before they go live." Our advice: check every ad's enhancement settings once and switch off anything off-brand.

Meta's own figures: video generation users saw "more than 3% higher conversion rates in tests" (same call), and image generation campaigns "see an 11% higher CTR and 7.6% higher CVR" (December 2025).

Our recommendation: use Meta's tools to turn each real concept into more formats, and spend your own effort, or a creator's or agency's, on the concepts. Outside prices are in [UGC creator rates vs agency cost](/blog/ugc-creator-rates-vs-agency-cost), [ad creative agency pricing](/blog/ad-creative-agency-pricing) and [ad creative subscriptions that publish a price](/blog/ad-creative-subscription-published-prices).

## How often should you refresh ad creative?

Meta publishes no refresh calendar. It defines fatigue as overexposure leading to "declining engagement and higher cost per result." Refresh a concept when its cost per result climbs and its spend share falls, after at least 7 days live. At small budgets, we recommend one new concept every 2 to 4 weeks.

Motion's [report PDF](https://content.motionapp.com/hubfs/Benchmarks-Report-2026.pdf) says roughly half of all ads get no spend or almost none, so a quiet new ad is not by itself a sign the concept failed. Monthly volumes by spend are in [our creative fatigue guide](/blog/ad-creative-fatigue-meta-ads-2026).

## What is Meta building next?

As of December 2026, Meta has announced generative retrieval (GenRecs) on more surfaces, fewer and larger ranking models, and agentic assistant tools that plan campaigns, now in testing. Zuckerberg has [described](https://stratechery.com/2025/an-interview-with-meta-ceo-mark-zuckerberg-about-ai-and-the-evolution-of-social-media/) ads that need only an objective and a bank account (1 May 2025), with no date; the "by 2026" timing comes from a press report, not Meta.

**Announced by Meta.** On the Q2 2026 call, Meta said it "deployed the first generative model into our ads retrieval system." On the Q3 2025 call it said it expects to "consolidate another two hundred models over the coming years." On 6 October 2026 it said: "We're beginning to test new capabilities in the assistant", covering campaign planning, creative, targeting and budgets, with approvals.

**Reported, not announced.** In June 2025 the Wall Street Journal reported, citing "people familiar with the matter," that Meta was building tools to create and target whole campaigns. [Social Media Today](https://www.socialmediatoday.com/news/meta-plans-to-enable-fully-ai-automated-ads-by-2026/749604/) summarized the timing as "fully automated ads by 2026". As of 3 December 2026 we found no generally available Meta product that builds and runs a whole campaign from a budget and a URL.

## Where does EchoPulse Media fit?

We make the creative, not the media buying. Our Growth plan is $1,997 a month, month-to-month, and includes 6 ad creatives a month (4 static, 2 video) alongside social, blog and website work. That suits a Micro or Small account feeding a few distinct concepts. Details are on our page for [ad creative for DTC brands](/dtc/ad-creatives).

To see our editing first, [send footage and get 2 edited short-form videos back free](/free-edits) within 48 hours.

## When does this not apply?

- **Tiny budgets.** At a few hundred dollars a month, run one campaign, one ad set and two or three strong concepts.
- **Special Ad Categories.** Housing, employment and financial products and services ads based in or reaching the US, Canada or Europe follow Meta's [Special Ad Category rules](https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category). Ages are generally fixed at 18 to 65+, gender cannot be chosen, lookalikes and ZIP or location exclusions are unavailable, and US and Canada radiuses must be at least 15 miles. In our reading, a property listing ad is a housing ad, so this guide's targeting advice does not apply to it.
- **App campaigns.** App advertisers have their own settings, such as the 28-day value window.
- **Your own test results.** If a holdout test in your account shows manual campaigns or interest targeting winning, trust your test over any general rule, including ours.

## FAQ

### Is Meta GEM the same as Andromeda?

No. GEM is Meta's large ranking model, introduced in Q1 2025, and Andromeda is the retrieval system that runs before ranking. Meta's Q2 2025 call says Andromeda "powers the ads retrieval stage" and GEM "powers the ranking stage."

### Does Andromeda apply to Instagram too?

Yes. Meta's 2024 post says it was deployed "across Instagram and Facebook applications." Meta's [28 October 2026 advertiser post](https://business.meta.com/news/three-new-ai-innovations-in-ads-ranking/) reports that Q3 2026 upgrades "increased conversions by 1.37% on Facebook and 0.24% on Instagram Reels."

### Do I need UGC ads after Andromeda?

You need different people and angles, and UGC is one way to get them. In Motion's 2026 data, UGC ranked above high-production video on spend-based hit rate, but behind text-only, product-image-with-text and lifestyle-product images, in a window that included Black Friday.

### Does Meta show a creative diversity score?

Third-party coverage, such as [Search Engine Land](https://searchengineland.com/meta-ads-creative-diversity-485751) (which blocked our requests), reports a "creative diversity" label in Ads Manager. As of 3 December 2026 we found no Meta documentation for it and no numeric similarity threshold.

## Sources

All read 3 December 2026 unless noted.

- [Engineering at Meta, Meta Andromeda, 2 Dec 2024](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/): definition, launch figures.
- [Engineering at Meta, next-generation Andromeda, 28 Oct 2026](https://engineering.fb.com/2026/10/28/ml-applications/meta-andromeda-next-gen-ads-retrieval-gpu-co-design/): 2.4% since 2025, ad volume.
- [Engineering at Meta, GEM 2026, 13 Oct 2026](https://engineering.fb.com/2026/10/13/ml-applications/metas-generative-ads-model-gem-scaling-the-central-model-and-compute-engine-for-frontier-ads-ai/): 18.9% and 12%.
- [Engineering at Meta, Adaptive Ranking Model, 31 Mar 2026](https://engineering.fb.com/2026/03/31/ml-applications/meta-adaptive-ranking-model-bending-the-inference-scaling-curve-to-serve-llm-scale-models-for-ads/): +3% conversions.
- [Meta Q4 2024 earnings call transcript, 29 Jan 2025](https://s21.q4cdn.com/399680738/files/doc_financials/2024/q4/META-Q4-2024-Earnings-Call-Transcript.pdf): Advantage+ default test, 10,000x.
- [Meta Q1 2025 earnings call transcript, 30 Apr 2025](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q1/Transcripts/META-Q1-2025-Earnings-Call-Transcript.pdf): GEM introduced.
- [Meta Q2 2025 earnings call transcript, 30 Jul 2025](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q2/META-Q2-2025-Earnings-Call-Transcript.pdf): Reels expansion, stage roles.
- [Meta Q3 2025 earnings call transcript, 29 Oct 2025](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf): 14% ads quality, Advantage+ leads, model consolidation.
- [Meta Q4 2025 earnings call transcript, 28 Jan 2026](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf): chips, GEM not served directly.
- [Meta Q1 2026 earnings call transcript, 29 Apr 2026](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf): 8 million advertisers, 3% figure.
- [Meta Q2 2026 earnings call transcript, 29 Jul 2026](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf): GenRecs.
- [Meta Q3 2026 prepared remarks, 21 Oct 2026](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Prepared-Remarks.pdf): price per ad, Q3 figures.
- [Meta Newsroom, Spanish edition, Advantage+ updates, 6 Feb 2025](https://about.fb.com/ltam/news/2025/02/maximiza-el-rendimiento-de-tu-campana-con-las-nuevas-funciones-de-advantage-ai-y-recomendaciones-probadas-empiricamente/): rename to Advantage+ sales.
- [Meta for Developers, removal of detailed targeting exclusions, 21 Jan 2025](https://developers.facebook.com/blog/post/2025/01/21/removal-of-detailed-targeting-exclusions/): 22.6% figure.
- [Meta for Developers, Advantage+ campaign experience, 3 Jun 2025](https://developers.facebook.com/blog/post/2025/06/03/advantage-plus-campaign-experience-for-sales-and-app/): "Advantage+ on" defined.
- [Meta for Developers, Advantage+ audience default, 13 Jun 2025](https://developers.facebook.com/blog/post/2025/06/13/marketing-api-changes-to-advantage-plus-audience-behaviors/): v23.0 default.
- [Meta for Developers, Ad Set reference](https://developers.facebook.com/docs/marketing-api/reference/ad-campaign): 50-ad cap.
- [Meta for Business, creative diversification with Meta Andromeda, 22 Apr 2025](https://business.meta.com/news/the-creative-advantage-unlocking-the-power-of-diversification-with-meta-andromeda/): "best lever".
- [Meta for Business, demystifying creative diversification, 16 Dec 2025](https://business.meta.com/news/demystifying-creative-diversification/): grouping, fatigue vs similarity.
- [Meta for Business, Meta ads AI connectors, 29 Apr 2026](https://business.meta.com/news/meta-ads-ai-connectors/): open beta.
- [Meta for Business, Muse Image, 7 Jul 2026](https://business.meta.com/news/muse-image-for-businesses/): "in the coming weeks".
- [Meta for Business, holiday creative guidance, 12 Aug 2026](https://business.meta.com/news/holiday-advantage-is-creative-advantage/): 3 or more formats, 2.1x.
- [Meta for Business, Advertising Week New York 2026, 6 Oct 2026](https://business.meta.com/news/advertising-week-new-york-2026/): video from static, assistant tests.
- [Meta for Business, briefing the auction, 21 Oct 2026](https://business.meta.com/news/you-dont-beat-the-auction-you-brief-it/): 50 conversions, 28%, formula, brief.
- [Meta for Business, how Meta's ads system matches your ad, 28 Oct 2026](https://business.meta.com/news/how-metas-ads-system-matches-your-ad-to-the-right-person/): auction, how to judge results.
- [Meta for Business, three new AI innovations in ads ranking, 28 Oct 2026](https://business.meta.com/news/three-new-ai-innovations-in-ads-ranking/): 1.37% and 0.24%, "up to" 18.9%.
- [Meta for Business, 28-day app value optimization, 2 Dec 2026](https://business.meta.com/news/28d-app-value-optimzation/): 4.7% figure.
- [Meta for Business, Advantage+ creative product page](https://www.facebook.com/business/ads/meta-advantage-plus/creative): AI features, defaults, previews.
- [Meta for Developers, Special Ad Category](https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category): audience restrictions.
- [Runneth, what is Runneth](https://runneth.com/what-is-runneth): "built by Motion".
- [Motion, Creative Benchmarks 2026 (now at runneth.com)](https://runneth.com/library/research/creative-benchmarks-2026/): tier volumes, winners.
- [Haus, The Meta Report: 640 incrementality experiments, 28 Jul 2025](https://www.haus.io/blog/the-meta-report-lessons-from-640-haus-incrementality-experiments): Advantage+ vs manual.
- [Biddyco, creative fatigue on Meta, 21 Oct 2026](https://www.biddyco.com/blog-posts/creative-fatigue-meta-ads): top-10 turnover.
- [Stratechery, interview with Mark Zuckerberg, 1 May 2025](https://stratechery.com/2025/an-interview-with-meta-ceo-mark-zuckerberg-about-ai-and-the-evolution-of-social-media/): automation quote.
- [Social Media Today on the WSJ report, Jun 2025](https://www.socialmediatoday.com/news/meta-plans-to-enable-fully-ai-automated-ads-by-2026/749604/): the reported "by 2026" timing.
- [Search Engine Land, Meta creative diversity](https://searchengineland.com/meta-ads-creative-diversity-485751): Ads Manager label.
