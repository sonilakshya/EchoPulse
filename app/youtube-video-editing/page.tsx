import { VideoOfferView, videoOfferMetadata } from '@/components/videoOffer/VideoOfferView';
import { YOUTUBE_PAGE } from '@/lib/videoOfferPages';
import { VIDEO_OFFER_PAGES_UPDATED_ISO } from '@/lib/siteMeta';

// Offer page for the monthly YouTube Channel plan. Linked from
// /services/video-editing, the coaches pages and the course page; listed in
// the sitemap and llms.txt. Copy: lib/videoOfferPages.ts.
export const metadata = videoOfferMetadata(YOUTUBE_PAGE);

export default function Page() {
  return <VideoOfferView page={YOUTUBE_PAGE} dateModified={VIDEO_OFFER_PAGES_UPDATED_ISO} />;
}
