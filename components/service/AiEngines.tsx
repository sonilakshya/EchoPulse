/**
 * "How AI tools pick which sites to quote", SEO and AI search page only.
 * Server-rendered and passed into ServicePageClient as the `aiEngines` slot.
 *
 * Every "how it finds sources" sentence paraphrases the vendor's own public
 * help or developer pages (checked 4 Dec 2026). Keep it that way: no claim a
 * vendor does not make, no promise of rankings or citations, no numbers.
 *   ChatGPT     help.openai.com/en/articles/9237897-chatgpt-search
 *               developers.openai.com/api/docs/bots (OAI-SearchBot)
 *   Claude      support.claude.com/en/articles/10684626 (web search, citations)
 *               support.claude.com/en/articles/8896518 (Claude-SearchBot, Claude-User)
 *   Gemini      gemini.google/overview ("relies on external sources such as Google Search")
 *   Perplexity  perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work
 *               docs.perplexity.ai/guides/bots (PerplexityBot)
 *   Google      developers.google.com/search/docs/appearance/ai-features
 *   Copilot     learn.microsoft.com/en-us/copilot/plan/manage-public-web-access (Bing)
 *
 * Logos: colour marks from @lobehub/icons-static-svg (MIT), saved as static
 * files in public/brand/ai/. Names and logos belong to their owners.
 */
import Image from '@/components/SiteImage';

type Engine = {
  key: string;
  name: string;
  logo: string;
  /** Accessible name of the mark. */
  alt: string;
  how: string;
  we: string;
};

const ENGINES: Engine[] = [
  {
    key: 'chatgpt',
    name: 'ChatGPT',
    logo: '/brand/ai/chatgpt.svg',
    alt: 'ChatGPT logo',
    how: 'ChatGPT can search the web and link to the sources it used. OpenAI says sites that block its OAI-SearchBot crawler are not shown in ChatGPT search answers.',
    we: 'We check your site lets OAI‑SearchBot in, and write pages that answer your buyers’ questions plainly.',
  },
  {
    key: 'claude',
    name: 'Claude',
    logo: '/brand/ai/claude.svg',
    alt: 'Claude logo',
    how: 'Claude can search the web and cites the pages it uses. Anthropic says blocking its Claude-SearchBot crawler can make a site show up less often in those results.',
    we: 'We check your site lets Claude‑SearchBot and Claude‑User in, and keep your key facts clear on your own pages.',
  },
  {
    key: 'gemini',
    name: 'Gemini',
    logo: '/brand/ai/gemini.svg',
    alt: 'Gemini logo',
    how: 'Google says Gemini draws on outside sources such as Google Search when it answers.',
    we: 'Gemini draws on Google Search, so we make sure Google can crawl and index your pages and that they answer clearly.',
  },
  {
    key: 'perplexity',
    name: 'Perplexity',
    logo: '/brand/ai/perplexity.svg',
    alt: 'Perplexity logo',
    how: 'Perplexity searches the web for each question and puts numbered citations to its sources in every answer. It documents PerplexityBot, the crawler it uses to find and link sites.',
    we: 'We make sure PerplexityBot can reach your pages, and that what you sell, who it is for and where you work are easy to find.',
  },
  {
    key: 'google',
    name: 'Google AI Overviews',
    logo: '/brand/ai/google.svg',
    alt: 'Google logo',
    how: 'AI Overviews sit inside Google Search. Google says a page must be indexed and able to show in Search with a snippet to be a supporting link, and needs no special AI file or markup.',
    we: 'A page has to be indexed in Google to be linked. We fix what stops that, and keep your Google Business Profile matching your site.',
  },
  {
    key: 'copilot',
    name: 'Microsoft Copilot',
    logo: '/brand/ai/copilot.svg',
    alt: 'Microsoft Copilot logo',
    how: 'Microsoft says that when web search is on, Copilot sends search queries to Bing and uses what comes back to write its answer.',
    we: 'We check that Bing can crawl and index your site, since Copilot’s web answers come from there.',
  },
];

/** Marks shown in the moving bar only (no claims made about these). */
const BAR: { name: string; logo: string }[][] = [
  [
    { name: 'ChatGPT', logo: '/brand/ai/chatgpt.svg' },
    { name: 'Claude', logo: '/brand/ai/claude.svg' },
    { name: 'Gemini', logo: '/brand/ai/gemini.svg' },
    { name: 'Perplexity', logo: '/brand/ai/perplexity.svg' },
    { name: 'Grok', logo: '/brand/ai/grok.svg' },
    { name: 'Meta AI', logo: '/brand/ai/metaai.svg' },
  ],
  [
    { name: 'Google AI Overviews', logo: '/brand/ai/google.svg' },
    { name: 'Microsoft Copilot', logo: '/brand/ai/copilot.svg' },
    { name: 'DeepSeek', logo: '/brand/ai/deepseek.svg' },
    { name: 'Mistral Le Chat', logo: '/brand/ai/mistral.svg' },
    { name: 'Bing', logo: '/brand/ai/bing.svg' },
    { name: 'Qwen', logo: '/brand/ai/qwen.svg' },
  ],
];

export default function AiEngines() {
  // Each row holds two copies of its marks so the loop is seamless; the copy is hidden from screen readers.
  const row = (items: { name: string; logo: string }[], hidden: boolean) => (
    <ul className="sp-ai-strip" aria-hidden={hidden || undefined}>
      {items.map((e) => (
        <li key={e.name} className="sp-ai-chip">
          <Image src={e.logo} alt={hidden ? '' : `${e.name} logo`} width={32} height={32} unoptimized />
          <span>{e.name}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="fn-section fn-paper sp-ai" aria-labelledby="sp-ai-h">
      <div className="fn-container">
        <div className="fn-head">
          <h2 id="sp-ai-h" className="fn-h2">Get found in AI answers, <span className="sp-acc">not just on Google.</span></h2>
          <p className="fn-lead">
            Many buyers now ask an AI tool before they search or call. These tools search the web while they answer and link to the pages they used. ChatGPT, Claude and Perplexity send their own crawlers, Gemini and AI Overviews draw on Google Search, and Copilot draws on Bing. If those can’t reach your site, or your pages don’t answer the question plainly, you are much less likely to be quoted.
          </p>
        </div>
      </div>
      <div className="sp-ai-bar">
        {BAR.map((items, i) => (
          <div key={i} className="sp-ai-marquee">
            <div className={i ? 'sp-ai-track sp-ai-rev' : 'sp-ai-track'}>{row(items, false)}{row(items, true)}</div>
          </div>
        ))}
      </div>
      <div className="fn-container">
        <h3 className="sp-ai-sub">What we do for each one</h3>
        <ul className="sp-ai-list">
          {ENGINES.map((e) => (
            <li key={e.key} className="sp-ai-row">
              <span className="sp-ai-tile">
                <Image src={e.logo} alt="" width={28} height={28} unoptimized />
              </span>
              <div>
                <p className="sp-ai-name">{e.name}</p>
                <p className="sp-ai-we">{e.we}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
