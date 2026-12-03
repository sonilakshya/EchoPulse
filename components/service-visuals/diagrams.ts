/**
 * Words for the hero diagram on each service page (ServiceDiagram.tsx).
 *
 * Every stage and output here restates a step or deliverable the service
 * already describes in lib/serviceData.ts. No numbers, prices, clients or
 * results: this is a picture of how the work moves, not a claim about it.
 * A slug with no entry gets a diagram built from its own steps and
 * deliverables (see diagramFor), so a new service renders without an edit here.
 */
import type { ServiceData } from '@/lib/serviceData';

export type DiagramStage = { label: string; detail: string; status: string };

export type Diagram = {
  /** Caption for the figure, shown in the card's top bar. */
  title: string;
  input: { label: string; items: string[] };
  stages: DiagramStage[];
  output: { label: string; items: string[] };
  /** Status word once the run has finished. */
  done: string;
};

const DIAGRAMS: Record<string, Diagram> = {
  'video-editing': {
    title: 'From raw footage to every feed',
    input: { label: 'You send', items: ['Raw footage', 'Podcast episode', 'Talking head', 'Course module'] },
    stages: [
      { label: 'Cut for retention', detail: 'Hook first, then pacing and pattern interrupts', status: 'Cutting' },
      { label: 'Captions and sound', detail: 'Burned-in captions, music and sound design', status: 'Captioning' },
      { label: 'Colour and exports', detail: 'Graded, then sized for each platform', status: 'Exporting' },
    ],
    output: { label: 'You post', items: ['Reels', 'TikTok', 'Shorts', 'YouTube', 'Podcast clips'] },
    done: 'Ready to post',
  },
  'linkedin-ghostwriting': {
    title: 'From one interview to posts in your voice',
    input: { label: 'You give', items: ['A recorded interview', 'Your stories', 'Your opinions'] },
    stages: [
      { label: 'Brand brief', detail: 'Your voice, your stories, your banned phrases', status: 'Briefing' },
      { label: 'Editorial calendar', detail: 'Topics planned before anything is written', status: 'Planning' },
      { label: 'Write, edit, ship', detail: 'Drafts scrubbed of AI tells, approved by you', status: 'Writing' },
    ],
    output: { label: 'You get', items: ['Short-form posts', 'Carousels', 'Profile refresh', 'Monthly review'] },
    done: 'Approved',
  },
  'blog-production': {
    title: 'From a buyer question to a sourced article',
    input: { label: 'Starts with', items: ['A buyer question', 'Your expertise', 'Search data'] },
    stages: [
      { label: 'Topic and outline', detail: 'You approve the outline before drafting', status: 'Outlining' },
      { label: 'Research and draft', detail: 'A working source on every statistic', status: 'Researching' },
      { label: 'Edit and ship', detail: 'A person edits it, then SEO and schema', status: 'Editing' },
    ],
    output: { label: 'You get', items: ['Long-form blog', 'SEO and meta pack', 'Distribution pack', 'Image briefs'] },
    done: 'Published',
  },
  'ad-creatives': {
    title: 'From one insight to ads that keep working',
    input: { label: 'Starts with', items: ['Your offer', 'Your buyers', "Last month's numbers"] },
    stages: [
      { label: 'Strategy and hook lab', detail: 'Angles and hooks worth testing', status: 'Testing hooks' },
      { label: 'Production', detail: 'Static, video and motion graphic ads', status: 'Producing' },
      { label: 'Iterate on the data', detail: 'New hook variations on what is working', status: 'Iterating' },
    ],
    output: { label: 'You run', items: ['Static ads', 'Video ads', 'Hook variations', 'Performance pack'] },
    done: 'Live',
  },
  'websites-funnels': {
    title: 'From a blank page to a site that books calls',
    input: { label: 'Starts with', items: ['Your offer', 'Your buyers', 'Your current site'] },
    stages: [
      { label: 'Strategy and wireframe', detail: 'Every page mapped to one action', status: 'Wireframing' },
      { label: 'Design and copywriting', detail: 'Conversion copy written by people', status: 'Designing' },
      { label: 'Build, launch, optimize', detail: 'Fast on mobile, tracked from day one', status: 'Building' },
    ],
    output: { label: 'You get', items: ['Website', 'Landing pages', 'Sales funnel', 'Analytics and tracking'] },
    done: 'Live',
  },
  automations: {
    title: 'From a new lead to a booked call',
    input: { label: 'A lead arrives', items: ['Instagram DM', 'Website form', 'Ad lead'] },
    stages: [
      { label: 'Captured', detail: 'Every enquiry lands in your CRM', status: 'Capturing' },
      { label: 'Qualified', detail: 'Scoring rules and filters', status: 'Qualifying' },
      { label: 'Followed up', detail: 'DMs and email in your brand voice', status: 'Following up' },
      { label: 'Booked', detail: 'Only serious buyers reach your calendar', status: 'Booking' },
    ],
    output: { label: 'You see', items: ['CRM', 'Calendar', 'Live dashboard'] },
    done: 'Call booked',
  },
  'apps-software': {
    title: 'From an idea to software you own',
    input: { label: 'Starts with', items: ['A workflow that hurts', 'A product idea', 'Tools that do not fit'] },
    stages: [
      { label: 'Map the value', detail: 'Fixed price and delivery date in writing', status: 'Scoping' },
      { label: 'Build in the open', detail: 'Working screens you can click, every week', status: 'Building' },
      { label: 'Ship and hand over the keys', detail: 'Code in your GitHub, documented', status: 'Shipping' },
    ],
    output: { label: 'You own', items: ['Client portal', 'Internal dashboard', 'AI tools', 'Web app'] },
    done: 'Handed over',
  },
  'seo-aeo': {
    title: 'From pages search skips to pages it quotes',
    input: { label: 'Starts with', items: ['Your site', 'Google Business Profile', 'Search Console'] },
    stages: [
      { label: 'Look at what is there', detail: 'Pages, structured data and search data', status: 'Auditing' },
      { label: 'Fix the pages and publish', detail: 'Pages built to be quoted, sourced writing', status: 'Publishing' },
      { label: 'Read the numbers and adjust', detail: 'A monthly review of impressions and clicks', status: 'Reviewing' },
    ],
    output: { label: 'Built for', items: ['Google search', 'AI answers', 'Google Maps'] },
    done: 'Reviewed',
  },
  'personal-branding': {
    title: 'From what you know to a brand people find',
    input: { label: 'You bring', items: ['Your story', 'Your expertise', 'Your footage'] },
    stages: [
      { label: 'Brand brief', detail: 'Your positioning, voice and topics', status: 'Briefing' },
      { label: 'Content every week', detail: 'Videos and posts made from your ideas', status: 'Producing' },
      { label: 'Posted and reviewed', detail: 'Scheduled for you, numbers read together', status: 'Posting' },
    ],
    output: { label: 'Where it goes', items: ['LinkedIn', 'Instagram', 'YouTube', 'Your website'] },
    done: 'Posted',
  },
};

function sentenceCase(s: string): string {
  // "You Send Footage" -> "You send footage", but keep acronyms and brand caps.
  return s
    .split(' ')
    .map((w, i) => (i > 0 && /^[A-Z][a-z]+$/.test(w) ? w.toLowerCase() : w))
    .join(' ');
}

function firstClause(text: string, max = 56): string {
  const clause = text.split(/[.:;]/)[0].trim();
  if (clause.length <= max) return clause;
  const cut = clause.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

/** The diagram for a service, or one built from its own steps and deliverables. */
export function diagramFor(service: ServiceData): Diagram {
  const known = DIAGRAMS[service.slug];
  if (known) return known;
  return {
    title: `How ${service.name.toLowerCase()} works`,
    input: { label: 'Starts with', items: ['A short call', 'Your goals'] },
    stages: service.steps.slice(0, 4).map((s) => ({
      label: sentenceCase(s.title),
      detail: firstClause(s.body),
      status: sentenceCase(s.title).split(' ')[0],
    })),
    output: { label: 'You get', items: service.deliverables.slice(0, 4).map((d) => firstClause(d.title, 28)) },
    done: 'Delivered',
  };
}
