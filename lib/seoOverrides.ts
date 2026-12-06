/**
 * Search-result title and meta description overrides for blog posts, keyed by
 * slug. The on-page H1 still comes from Sanity; only <title>, the meta
 * description and the social cards use these.
 *
 * Why: the 18 Nov 2026 Search Console export showed the top posts earning
 * thousands of impressions at 0 to 0.5% CTR (best-personal-branding-agencies:
 * 5,133 impressions, 8 clicks). These rewrites lead with the searcher's
 * question and the payoff (a number, a price range, a named comparison),
 * keep titles under about 60 characters so Google does not cut them, and keep
 * descriptions under about 155.
 *
 * Re-check CTR in Search Console 4 weeks after deploy; keep what wins.
 *
 * 6 Dec 2026 pass: every number in a title or description below is in the
 * post body with its source (the old startup-agency line quoted $5,000 to
 * $40,000 and 8 agencies, which the post no longer says). No dashes, and
 * none leads on our own price.
 */
export const BLOG_SEO: Record<string, { title: string; description: string }> = {
  'best-personal-branding-agencies': {
    title: 'Best Personal Branding Agencies 2026: Real Prices Compared',
    description:
      'Compare 10 personal branding agencies. Published prices run from $1,000 one-off to $50,000 a month, and we name the ones that hide theirs.',
  },
  'online-course-completion-rates-real-data': {
    title: 'Online Course Completion Rates: Real Data, Not 3 Percent',
    description:
      'The 3 percent completion stat is wrong. See real studies: median 12.6 percent, and how deadlines and course length change completion.',
  },
  'video-editing-turnaround-time': {
    title: 'Video Editing Turnaround Time: How Long 9 Services Take',
    description:
      'Most editors promise 1 to 3 business days, but the real range is same day to 5 weeks. See each service\'s published turnaround and what starts the clock.',
  },
  'local-seo-ranking-factors-evidence': {
    title: 'Local SEO Ranking Factors: Only 3 Are Confirmed by Google',
    description:
      'Google confirms just 3 local ranking factors: relevance, distance and prominence. What is proven, what is guesswork, and which famous stats are myths.',
  },
  'ugc-ad-hook-scripts-by-product-category': {
    title: 'UGC Ad Hook Scripts by Product Category: Ready to Use',
    description:
      '20 UGC hook scripts with the first shot, the spoken line and the on-screen text, for skincare, supplements, apparel, home, tech, food and pets.',
  },
  'best-content-agency-for-startups-2026': {
    title: 'Best Content Agency for Startups 2026: What to Look For',
    description:
      'We checked 9 content agencies and writing services. Published prices run from $49 a month plus $0.05 a word to $10,000 a month. Compare them here.',
  },
  'ugc-creator-rates-vs-agency-cost': {
    title: 'UGC Creator Rates 2026: What Creators vs Agencies Charge',
    description:
      'UGC creators charge $100 to $300 a video; agencies start near $2,000 a month. See the real math, and why the rates you find online disagree.',
  },
  'course-platform-pricing-compared-2026': {
    title: 'Online Course Platform Pricing Compared 2026: Real Costs',
    description:
      'Teachable starts at $39, Thinkific $40, Podia $42 and Kajabi $179 a month, but transaction fees change what you really pay. All 12 plans side by side.',
  },
  'best-video-editing-services-for-founders': {
    title: '15 Best Video Editing Services for Founders (2026 Prices)',
    description:
      'We compared 15 video editing services on real price, monthly output and hidden terms. See why "unlimited" never means unlimited, and which fits you.',
  },
  'short-form-video-editing-cost-per-video': {
    title: 'Short Form Video Editing Cost 2026: $30 to $200 per Video',
    description:
      'Reels, Shorts and TikTok editing costs $30 to $200 a clip, or $200 to $500 with a senior editor. See real rate cards and what cheap quotes leave out.',
  },
  'how-long-should-an-online-course-be': {
    title: 'How Long Should an Online Course Be? Data-Backed Answer',
    description:
      'For most coaching courses: 2 to 4 hours of finished video, in lessons under 6 minutes. See the research, the Udemy data and two stats with no source.',
  },
  'static-vs-video-ads-how-to-decide': {
    title: 'Static vs Video Ads: How to Decide for Your Product',
    description:
      'Meta and TikTok publish no verdict on static vs video ads. Use static when one frame carries the product, video when something must change on screen.',
  },
};
