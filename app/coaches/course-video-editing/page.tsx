import { VideoOfferView, videoOfferMetadata } from '@/components/videoOffer/VideoOfferView';
import { COURSE_PAGE } from '@/lib/videoOfferPages';
import { VIDEO_OFFER_PAGES_UPDATED_ISO } from '@/lib/siteMeta';

// Offer page for the fixed-price Course Sprint. A static route, so it wins
// over app/[icp]/[service] (whose niche template sells the monthly social
// plans); /coaches itself still resolves to app/[icp]. It is listed in
// lib/nicheIndex.ts so the /coaches link row and blog links reach it.
// Copy: lib/videoOfferPages.ts.
export const metadata = videoOfferMetadata(COURSE_PAGE);

export default function Page() {
  return <VideoOfferView page={COURSE_PAGE} dateModified={VIDEO_OFFER_PAGES_UPDATED_ISO} />;
}
