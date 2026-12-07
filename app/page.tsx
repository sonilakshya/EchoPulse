import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';
import HomeLatestPosts from '@/components/HomeLatestPosts';
import { HOME_TITLE, HOME_DESCRIPTION } from '@/lib/siteMeta';

// The homepage is the result for the brand query, so its snippet says who
// EchoPulse Media is, not what it costs. Strings live in lib/siteMeta.ts.
export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/' },
};

// Same cadence as the blog index so new posts reach the homepage without a redeploy.
export const revalidate = 60;

export default function Home() {
  return <HomeClient latestPosts={<HomeLatestPosts />} />;
}
