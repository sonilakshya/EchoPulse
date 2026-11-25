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
