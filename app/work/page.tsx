import type { Metadata } from 'next';
import { ogImages } from '@/lib/ogImages';
import WorkWall from '@/components/WorkWall';
import { wallClips, youtubeWallClips } from '@/lib/videos';

const SITE_URL = 'https://echopulse.media';
const canonical = `${SITE_URL}/work`;
// Brand SERP pass, 7 Dec 2026: the old line ended on mouse instructions,
// which mean nothing in a search result or on a phone. 152 chars.
const DESCRIPTION =
  'Video edits by EchoPulse Media in one place: listing reels, founder videos, podcast clips, YouTube long-form and brand films, each playable on the page.';

export const metadata: Metadata = {
  title: { absolute: 'Our Work | EchoPulse Media' },
  description: DESCRIPTION,
  alternates: { canonical },
  openGraph: {
    title: 'Our Work | EchoPulse Media',
    description: DESCRIPTION,
    url: canonical,
    siteName: 'EchoPulse Media',
    type: 'website',
    images: ogImages('work'),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Work | EchoPulse Media',
    description: DESCRIPTION,
    images: ogImages('work'),
  },
};

const TYPE_LABEL: Record<string, string> = {
  longform: 'Long-form',
  podcast: 'Podcast',
  talking: 'Talking head',
  realestate: 'Real estate listing',
};

export default function WorkPage() {
  const clips = [...wallClips(), ...youtubeWallClips()];

  // The wall is canvas-like and useless to a crawler, so the same clips are
  // declared as VideoObjects and listed as plain links underneath it.
  const listLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${canonical}#collection`,
    name: 'Video edits by EchoPulse Media',
    description: DESCRIPTION,
    url: canonical,
    publisher: { '@id': `${SITE_URL}/#organization` },
    // Schema only, nothing visible changes: tie the page to the site and
    // give it the same Home > page trail every other indexable page has.
    isPartOf: { '@id': `${SITE_URL}/#website` },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Our work', item: canonical },
      ],
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: clips.length,
      itemListElement: clips.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'VideoObject',
          name: `${c.brand}: ${c.label}`,
          description: `${c.brand} (${c.types.map((t) => TYPE_LABEL[t] ?? t).join(', ')}) edited by EchoPulse Media.`,
          thumbnailUrl: c.poster,
          ...(c.youtube ? { embedUrl: c.full.split('?')[0], url: c.youtube.watchUrl } : { contentUrl: c.full }),
          // Full ISO 8601 with a timezone: Google flags a bare date as invalid
          // ("missing a timezone"). Noon IST on the day the wall went live.
          uploadDate: '2026-11-12T12:00:00+05:30',
        },
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <main id="main">
        {/* The page is nothing but the wall. Its visible h1 lives in the
            wall's bottom bar (WorkWall). The plain list of the same clips
            stays in the markup for screen readers and crawlers, which cannot
            use a canvas-like wall. */}
        <WorkWall clips={clips} />
        <nav className="work-sr" aria-label="All videos as a list">
          <ul>
            {clips.map((c) => (
              <li key={c.id}>
                <a href={c.youtube ? c.youtube.watchUrl : c.full}>
                  {c.brand}: {c.label}
                </a>{' '}
                <span>{c.types.map((t) => TYPE_LABEL[t] ?? t).join(', ')}</span>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <style>{`
        html, body { overflow: hidden; background: #0A0A09; }
        .work-sr {
          position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
          overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
        }
      `}</style>
    </>
  );
}
