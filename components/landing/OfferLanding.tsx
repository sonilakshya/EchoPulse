'use client';

import { useEffect, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Nav from '@/components/Nav';
import BottomBlur from '@/components/BottomBlur';

// Same sections, same code-splitting and same server rendering as the
// homepage (components/HomeClient.tsx), so these pages look and load like it.
const OurWork = dynamic(() => import('@/components/OurWork'));
const Pricing = dynamic(() => import('@/components/Pricing'));
const CTABanner = dynamic(() => import('@/components/CTABanner'));
const Footer = dynamic(() => import('@/components/Footer'));

/**
 * Search landing pages (/affordable-personal-branding-for-founders,
 * /done-for-you-social-media-management). The work wall, pricing and closing
 * banner are the homepage parts; the hero is a plain H1 and one ask, like the
 * service pages. Only the copy and
 * the middle sections change.
 *
 * These pages are deliberately NOT linked from the nav, the footer or the
 * homepage. They are reached from search and AI answers (sitemap, llms.txt).
 *
 * `hero` is the server-rendered H1 and one ask (components/landing/LandingSections).
 * `intro` renders between the hero and the work wall (what you get, the
 * comparison); `details` renders after it (process, proof, fit, FAQ).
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
        <Pricing />
        <CTABanner />
      </main>
      <Footer />
      <BottomBlur />
    </div>
  );
}
