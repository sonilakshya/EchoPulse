# Search insights: what the owner's Search Console data says

The memory of what echopulse.media's own search data has taught us. Every
session that receives a new Search Console export and the daily engine read
this file. Add a dated entry under "Log" for each new export; change "What we
know" only when new data confirms or contradicts it, and say which.

Raw exports live next to this file:
- `gsc-pages-YYYY-MM-DD.csv`: all pages, all queries (read by `--refresh-list`).
- `gsc-questions-*-YYYY-MM-DD.csv`: queries matching
  `(?i)^(who|what|when|where|why|how|which|can|does|do|is|are|should|will)\b`.
- `gsc-prompts-*-YYYY-MM-DD.csv`: queries of 8 or more words, `^(\S+\s+){7,}\S+$`
  (AI Mode and assistant-style prompts).
- `gsc-buyer-*-YYYY-MM-DD.csv`: queries matching
  `(?i)^(who|what|which|how|where|best|top).*(agency|agencies|service|cost|price|pricing|hire|editor|ghostwriter|freelancer)`
  (buyers asking who to hire or what it costs).
- `gsc-price-*-YYYY-MM-DD.csv`: queries matching
  `(?i)(cost|costs|price|pricing|rates|how much|cheap|affordable|budget|per month|package)`.

The priority queue built from these lives in `owner-priority.md`.

## What we know (as of 25 November 2026)

1. **Buyers ask, AI answers, nobody clicks.** Question and long prompt-style
   queries got 1,558 and 1,199 impressions in 3 months, with 0 clicks, at
   average positions around 7 to 9 (short keywords sit around 29). 92% of the
   impressions are desktop. Reading: AI Overviews and AI Mode answer on the
   results page and use our pages as sources. Winning means being named in the
   answer and offering what a summary cannot: a full dated price table, a
   checklist, a template. A position alone does not bring clicks here.
2. **Personal branding is the money cluster.** 37% of question impressions,
   weighted position 6.9. Sub-intents seen: affordable, done-for-you, for
   early-stage founders, executive and CEO, PR plus personal branding, LinkedIn
   agencies, high-end and luxury, "strategy, website and content together"
   (which is our offer word for word), Europe 1:1 strategists.
3. **PR for founders is a gap we already rank in.** "which pr agencies are best
   known for helping founders build a personal brand in the media in the united
   states?" (position 2), "purchase an expert package for personal branding and
   digital pr" (2.8). We do not sell PR placements: answer honestly and name
   who does.
4. **LinkedIn agency queries rank near the top with no dedicated page:**
   "find me a simple b2b linkedin agency for personal branding" (2.0),
   "best linkedin personal branding firms for early-stage founders pricing" (5.0).
5. **Coaching automation ranks for prompts, not keywords.** The coaching
   automation post sits around 3.9 for long prompts but around 35 for "how to
   automate your coaching business". Lead with the short question's answer.
6. **Online course queries are mostly learners, not buyers.** "how long does
   online course take" (230 impressions) is a student asking. Coaches who sell
   courses search differently ("how much do online course platforms cost").
   Do not spend refreshes on learner intent.
7. **Countries.** The US gives most impressions but the worst position (about
   10 to 14); UK and Western Europe sit at 5 to 7; Canada is small but best
   (about 3). Ukraine showed an outsized share in one export: treat as bots.
8. **Noise to ignore.** Queries with `-site:` or `-filetype:` (scrapers and AI
   agents), requests for team phone numbers, prompt-injection text addressed to
   an AI, "najmiahmukhtar", and other brands named EchoPulse or EchoFlicks.
   Exclude with the Query filter "Doesn't match regex":
   `(?i)(site:|filetype:|phone|mobile number|najmiahmukhtar|echoflicks|vocab|vtuber|echopulsereads|celepulse)`
9. **Search appearance is empty**: no rich results yet. Not a fix target.
10. **Long questions rank, short price keywords do not.** The same topic sits
    near 4 to 10 for a long question and 30 to 65 for the short keyword:
    "what are the best affordable personal branding services?" 3.7 vs
    "personal branding cost" 31.5 and "personal branding pricing" 47.8;
    "how much does it cost to hire a real estate video editor?" 8.1 vs
    "real estate video pricing" 64.5. AI Mode surfaces us for questions; the
    classic results do not yet trust us for competitive keywords. That gap
    closes with stronger pages AND off-site signals (reviews, listings,
    mentions), not with more posts.
11. **The US is where price queries are hardest.** Price queries: US position
    31.4 and UK 20.8, against 5 to 8 in Germany, Spain, France and Italy. The
    buyers are mostly US, so price pages must be the best page on the web for
    a US buyer: US prices, US vendors, USD.
12. **UGC rates is the biggest price topic and mostly the wrong searcher.**
    About 420 impressions (26% of price impressions) at around position 55;
    many are creators pricing themselves. Only the brand-side buyer
    ("ugc agency pricing", "how much do ugc ads cost") is worth a refresh, and
    it comes last in the queue.
14. **The head term is the prize and is on page 3.** "best personal branding
    agency" has 152 impressions at 28.1, the largest buyer query we have,
    while its long variants rank 1 to 4 for the same page. Refreshes of the
    cluster's main post must lead with the head term, not only the questions.
13. **Price-query impressions are climbing fast**: 28 in August, 67 in
    September, 451 in October, 1,031 in November to the 23rd. Average position
    swings (11 to 30) because new queries keep entering on page 3; judge pages
    and query groups, not the site average.

## How to read a new export (method)

1. Drop the noise (regex above).
2. Group queries by intent: buyer (price, hire, agency, best, compare,
   alternatives, done-for-you, "who provides"), learner (how long, what is),
   or noise. Only buyer intent earns a refresh slot.
3. Within buyer intent, rank by impressions where position is 3 to 20: that is
   striking distance. Position 1 to 3 with 0 clicks means the page is a source
   but not the destination: add the asset a summary cannot replace.
4. Map each query to the page Google already shows for it (Pages tab after
   clicking the query). Refresh that page; write a new one only when no page
   is close (no live page within position 20 for the cluster).
5. Compare with the previous export: note what moved and which refresh or post
   caused it, in the Log.

## Log

- **25 Nov 2026** (exports: questions and prompts, last 3 months). Built the
  owner-priority queue in the scheduled task: refreshes of
  best-personal-branding-agencies, how-to-choose-a-personal-branding-agency,
  best-content-agency-for-startups-2026, how-much-does-a-personal-branding-agency-cost,
  how-much-does-linkedin-ghostwriting-cost-2026, real-estate-video-editing-cost,
  5-automations-every-coaching-business-should-set-up-2026,
  real-estate-marketing-budget-2026; new post on executive and CEO branding and
  PR. Baseline to beat next time: best-personal-branding-agencies 477 question
  impressions at 6.8; how-to-choose-a-personal-branding-agency 98 at 7.3;
  coaching automation 31 + 31 at about 35; real estate video editor cost 33 at
  8.1; all with 0 clicks.
- **25 Nov 2026** (export: price filter, last 3 months; 274 queries, 1,577
  impressions, 0 clicks). Groups: UGC 26% (position 52.8), personal branding,
  PR and LinkedIn 25% (10.6), online courses 24% (10.6), real estate video 9%
  (22.0), content agency 3% (5.7), automation 3% (11.1). Moved the queue to
  `owner-priority.md` and added: short price keywords to the personal branding
  cost refresh; "affordable options for linkedin personal branding services"
  (4.8) to the LinkedIn refresh; a refresh of
  real-estate-videographer-cost-vs-diy (26.8); a refresh of
  marketing-automation-cost-for-founders ("marketing task automation for b2b
  founders pricing" at 2.0); a brand-side UGC refresh last. Baseline:
  "personal branding cost" 31.5, "cheaper alternatives to a big branding
  agency" 27.3, "real estate video pricing" 64.5, "ugc rates" 58.0.
- **25 Nov 2026** (export: buyer-question filter, last 3 months; 154 queries,
  843 impressions, 0 clicks, page best-personal-branding-agencies 555 at 13.1).
  Found the head term "best personal branding agency" at 28.1 (152) and
  page-1 positions for "best content agency for startups in 2026",
  "best always-on content agency subscription" and "best personal branding
  agency for linkedin". Queue: refresh 1 now leads with the head term;
  refresh 3 and new post A gained queries. Baseline: "best personal branding
  agency" 28.1, "top personal branding agency" 21.2.
  Trend for this filter: 39 impressions at 35.4 in August, 161 at 13.0 in
  September, 210 at 9.6 in October, 433 at 9.5 in November to the 23rd. The
  US is 67% of these impressions at 12.7 (far better than its 31.4 on short
  price keywords); UK 12.7; Canada 4.5. This filter is the one to watch month
  to month: it is buyers, and it is moving.
