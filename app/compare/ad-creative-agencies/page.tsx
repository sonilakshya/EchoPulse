import type { Metadata } from 'next';
import ComparePage from '@/components/compare/ComparePage';
import { ogImages } from '@/lib/ogImages';
import { AD_CREATIVE_COMPARE as DATA } from '@/lib/compareData';

/**
 * /compare/ad-creative-agencies: comparison page. All content, prices and
 * sources live in lib/compareData.ts; the layout is components/compare/ComparePage.tsx.
 */

const PAGE_URL = `https://echopulse.media${DATA.path}`;

export const metadata: Metadata = {
  title: { absolute: DATA.metaTitle },
  description: DATA.metaDescription,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: DATA.metaTitle,
    description: DATA.metaDescription,
    url: PAGE_URL,
    type: 'article',
    siteName: 'EchoPulse Media',
    images: ogImages('default'),
  },
  twitter: {
    card: 'summary_large_image',
    title: DATA.metaTitle,
    description: DATA.metaDescription,
    images: ogImages('default'),
  },
};

export default function AdCreativeAgenciesComparePage() {
  return <ComparePage data={DATA} />;
}
