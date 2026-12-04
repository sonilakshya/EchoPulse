'use client';

import { useEffect, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Nav from '@/components/Nav';

// The work wall is the homepage part, with the same code-splitting.
const OurWork = dynamic(() => import('@/components/OurWork'));
const Footer = dynamic(() => import('@/components/Footer'));

/**
 * Search landing pages (/affordable-personal-branding-for-founders,
 * /done-for-you-social-media-management). The hero is a plain H1 and one
 * ask, like the service pages; the work wall is the homepage one.
 *
 * The homepage <Pricing />, <CTABanner /> and <BottomBlur /> are left out on
 * purpose (Dec 2026): the plans are shown in a compact block inside `intro`
 * and the close lives in `details`, so the page does not list the plans
 * twice, and the homepage parts carry lines these pages must not show (a
 * reply-time promise, "no card" copy) plus a backdrop blur.
 *
 * These pages are deliberately NOT linked from the nav, the footer or the
 * homepage. They are reached from search and AI answers (sitemap, llms.txt).
 *
 * `hero` is the server-rendered H1 and one ask (components/landing/LandingSections).
 * `intro` renders between the hero and the work wall (answer, what you get,
 * how it works, plans); `details` renders after it (why us, prices, proof,
 * fit, FAQ, reading, close).
 */
export default function OfferLanding({
  hero,
  intro,
  details,
}: {
  hero: ReactNode;
  intro: ReactNode;
  details: ReactNode;
}) {
  useEffect(() => {
    (window as unknown as { __epLoaded?: boolean }).__epLoaded = true;
    window.dispatchEvent(new CustomEvent('ep:loaded'));
  }, []);

  return (
    <div suppressHydrationWarning>
      <Nav />
      <main id="main">
        {hero}
        {intro}
        <OurWork />
        {details}
      </main>
      <Footer />
    </div>
  );
}
