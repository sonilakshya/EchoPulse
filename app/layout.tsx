import { FOUNDER_PHOTO, BRAND_LOGO } from "@/lib/imageSeo";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ConsentGate from "@/components/ConsentGate";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import EmojiNormalizer from "@/components/EmojiNormalizer";
import AnalyticsProvider from "@/components/AnalyticsProvider";
import BookCallModal from "@/components/BookCallModal";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import AgentTools from "@/components/AgentTools";
import { GeoProvider } from "@/components/GeoProvider";
import { pricingOffers } from "@/lib/pricing";
import { BOOK_CALL_URL } from "@/lib/links";
import { AREA_SERVED, BUSINESS_ADDRESS } from "@/lib/schema";
import { ogImages } from "@/lib/ogImages";
import { HOME_TITLE, HOME_DESCRIPTION, BRAND_NAME, BRAND_ALTERNATE_NAMES, BRAND_EMAIL } from "@/lib/siteMeta";

const GA_ID = 'G-3PPKSJLR7F';
/** Microsoft Clarity project. Both tags are gated by ConsentGate. */
const CLARITY_ID = 'ukzjzunyk5';

// Slim font weights — only what we actually use, with display:swap for fast first paint
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F2EEE7",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://echopulse.media"),
  title: {
    // The old default was "EchoPulse Media. You hit record. We do the rest."
    // Beautiful brand copy, zero search relevance: it contains no term anyone
    // types into Google, so the homepage had nothing to rank for. This version
    // leads with the service + audience and keeps the brand at the end.
    // 58 chars, so it survives Google's ~60-char truncation with the brand
    // intact. The previous version was 84 chars and put "| EchoPulse" at the
    // very end, which is exactly the part that got cut — so the ~700 people
    // per month searching "echopulse" scanned the results, never saw the
    // brand name, and had no signal this was the right result.
    //
    // 7 Dec 2026 brand SERP pass: brand first, then what the studio makes, so
    // an "echopulse" searcher can tell at a glance this is a content studio and
    // not the "EchoPulse: Volume Booster" Android app ranked beside it.
    // 56 chars. The homepage sets its own title in app/page.tsx; this default
    // is the fallback for any route without one.
    default: HOME_TITLE,
    // Service/blog pages already carry their own name, so don't re-append it.
    template: "%s | EchoPulse Media",
  },
  // Entity-first: who EchoPulse Media is, who runs it, who it is for and what
  // it does. No price and no offer. The live description led with "from $399
  // a month. Start with 2 free edits.", which is what Google showed under the
  // brand result: a pitch where searchers expected a definition. 149 chars.
  description: HOME_DESCRIPTION,
  applicationName: "EchoPulse Media",
  authors: [{ name: "Lakshya Soni", url: "https://www.linkedin.com/in/lakshyasoni/" }],
  creator: "Lakshya Soni",
  publisher: "EchoPulse Media",
  // NOTE: the `keywords` meta tag was removed here on purpose. Google has
  // ignored it since 2009, and the same stuffed 18-term list was rendering on
  // every single page — which is a low-quality signal to human raters, not a
  // ranking input. Nothing to gain, something to lose.
  // No default canonical here on purpose. A layout-level canonical of "/" is
  // inherited by every route that forgets its own, which tells Google that
  // page is a duplicate of the homepage (it was on the 404 page and on the
  // three private pages until they set their own). Every indexable page sets
  // its own self-referencing canonical; the homepage sets "/" in app/page.tsx.
  // Trustpilot domain-ownership verification (one-time check, but harmless to
  // keep — removing it can un-verify the domain if Trustpilot re-checks).
  // Renders as: <meta name="trustpilot-one-time-domain-verification-id" content="…">
  other: {
    "trustpilot-one-time-domain-verification-id":
      "c3102d40-64ae-49d1-a3a1-d7253573f122",
  },
  openGraph: {
    // Was "EchoPulse Media. You hit record. We do the rest." The <title> tag
    // was rewritten away from that tagline because it contains no term anyone
    // searches, but the OG and Twitter titles were left behind. They drive
    // every social share, Slack unfurl and link preview, and several AI
    // browsing tools prefer og:title over <title> when summarising a page.
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "https://echopulse.media",
    siteName: "EchoPulse Media",
    type: "website",
    locale: "en_US",
    images: ogImages("default"),
  },
  twitter: {
    card: "summary_large_image",
    // No title or description here on purpose: pages that set only
    // openGraph were inheriting the homepage's twitter:description. Without
    // these tags X falls back to each page's og:title and og:description.
    creator: "@Lakshya_Creates",
    site: "@Lakshya_Creates",
    images: ogImages("default"),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  category: "Marketing",
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    // 180x180, opaque. iOS also finds /apple-touch-icon.png by name, but the
    // link tag lets Android, Slack and link-preview crawlers pick it up too.
    apple: '/apple-touch-icon.png',
  },
};

// JSON-LD structured data — describes EchoPulse + the founder for AI agents,
// search engines, and rich-result eligibility. Lives in the layout so every
// route inherits the Organization + Person schema; service pages add their
// own Service schema on top.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://echopulse.media/#organization",
      name: BRAND_NAME,
      // "Echo Pulse" (two words) is deliberate. A YouTube vocab channel of that
      // name currently outranks us for our OWN brand query — most of our search
      // impressions are people looking for them, not us. Declaring the spaced
      // variant as an alternateName is how you tell Google the two-word string
      // is also this entity. Table stakes: you must be #1 for your own name.
      alternateName: BRAND_ALTERNATE_NAMES,
      url: "https://echopulse.media",
      email: BRAND_EMAIL,
      logo: {
        "@type": "ImageObject",
        url: BRAND_LOGO.url,
        contentUrl: BRAND_LOGO.url,
        width: BRAND_LOGO.width,
        height: BRAND_LOGO.height,
        caption: BRAND_LOGO.caption,
        creditText: "EchoPulse Media",
        copyrightNotice: "EchoPulse Media",
        license: "https://echopulse.media/terms#ownership",
        acquireLicensePage: "https://echopulse.media/terms#ownership",
        creator: { "@type": "Organization", name: "EchoPulse Media", url: "https://echopulse.media" },
      },
      image: BRAND_LOGO.url,
      description:
        // Matches the first two sentences of the entity page lede
        // (/what-is-echopulse-media) and the opening block of public/llms.txt.
        // No results claims here.
        "EchoPulse Media is a growth partner for founders and businesses, founded in 2025 by Lakshya Soni and based in Bhopal, India. It makes the content that builds the founder and the brand, builds websites, funnels and custom software such as CRMs, sets up AI and automation, and gets businesses found on Google and in AI answers.",
      disambiguatingDescription:
        "EchoPulse Media (echopulse.media) is a growth partner for businesses run by Lakshya Soni from Bhopal, India. It is not the EchoPulse: Volume Booster Android app on Google Play, the Echo Pulse YouTube vocabulary channel, the Echopulse thyroid treatment device made by Theraclion, the ECHOPulse echocardiogram research model, the EchoPulse heart diagnosis device from IIT (ISM) Dhanbad, the website echopulse.in (an AI social comment tool), EchoPulse AS (construction safety software), EchoPulse Cloud (software licensing) or Rezono's EchoPulse BI.",
      slogan: "A growth partner for founders and businesses",
      foundingDate: "2025",
      founder: { "@id": "https://echopulse.media/about/lakshya-soni#person" },
      // Where we operate FROM (Bhopal, India) vs which markets we SELL INTO
      // (US/CA/UK/AU/Western Europe) are two different properties. India was
      // removed from areaServed in Sept 2026 because declaring it as a served
      // market was pulling 51% of all site clicks from South Asia at a 0%
      // conversion rate; it lives here instead, where it is true. See
      // lib/schema.ts for the Search Console numbers behind that decision.
      address: BUSINESS_ADDRESS,
      areaServed: AREA_SERVED,
      knowsAbout: [
        "Content marketing",
        "Short-form video editing",
        "LinkedIn ghostwriting",
        "Personal branding",
        "Ad creative",
        "Website design and development",
        "Sales funnels and landing pages",
        "Custom software development",
        "Custom CRM development",
        "Client portals",
        "Business process automation",
        "AI automation",
        "Search engine optimization",
        "Answer engine optimization",
        "Structured data",
      ],
      // sameAs: only company profiles the owner controls and has checked. Add GoodFirms, Sortlist and Crunchbase once each URL is verified live (DesignRush profile not created yet).
      sameAs: [
        "https://www.linkedin.com/company/echopulse-media/",
        "https://www.youtube.com/@echopulsemedia",
        "https://clutch.co/profile/echopulse-media",
      ],
      mainEntityOfPage: "https://echopulse.media/what-is-echopulse-media",
      makesOffer: pricingOffers(),
      // The full price list lives on /pricing as an OfferCatalog. Pointing at
      // it by @id joins the two, so an engine reading the Organization on any
      // page can follow one edge to every plan and its scope.
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        "@id": "https://echopulse.media/pricing#catalog",
        name: "EchoPulse Media plans",
        url: "https://echopulse.media/pricing",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        url: BOOK_CALL_URL,
        email: BRAND_EMAIL,
        availableLanguage: ["en"],
      },
      employee: [
        { "@id": "https://echopulse.media/#shaurya" },
      ],
    },
    {
      "@type": "Person",
      "@id": "https://echopulse.media/about/lakshya-soni#person",
      name: "Lakshya Soni",
      jobTitle: "Founder",
      // The one Person node for Lakshya on the site. Pages reference it by
      // @id only and never repeat it. Verified facts only: founder of
      // EchoPulse Media (2025, Bhopal, India), 6 years in marketing and 5 in
      // SEO, and the 200+ agents were the media company's clients.
      description:
        "Lakshya Soni founded EchoPulse Media in 2025 in Bhopal, India. Lakshya has 6 years in marketing and 5 in SEO, and before EchoPulse edited videos for more than 200 Canadian real estate agents at a Canadian real estate media company; those agents were that company's clients.",
      knowsAbout: [
        "Search engine optimization",
        "Answer engine optimization",
        "Generative engine optimization",
        "AI search visibility",
        "Structured data",
        "Schema markup",
        "Google Business Profile",
        "Video editing",
        "YouTube video editing",
        "Course video editing",
        "Content marketing",
        "Content strategy",
        "Social media marketing",
        "Ad creative",
        "Real estate marketing",
        "Website development",
        "Marketing automation",
      ],
      worksFor: { "@id": "https://echopulse.media/#organization" },
      // Point the Person entity at the dedicated founder page, not the homepage.
      // An entity needs one canonical page describing it; /about/lakshya-soni
      // is that page (its ProfilePage schema names this node as mainEntity),
      // and bylines link to it.
      url: "https://echopulse.media/about/lakshya-soni",
      mainEntityOfPage: "https://echopulse.media/about/lakshya-soni",
      sameAs: [
        "https://www.linkedin.com/in/lakshyasoni/",
        "https://x.com/Lakshya_Creates",
      ],
      image: {
        "@type": "ImageObject",
        url: FOUNDER_PHOTO.url,
        contentUrl: FOUNDER_PHOTO.url,
        width: FOUNDER_PHOTO.width,
        height: FOUNDER_PHOTO.height,
        caption: FOUNDER_PHOTO.caption,
        creditText: "EchoPulse Media",
        copyrightNotice: "EchoPulse Media",
        license: "https://echopulse.media/terms#ownership",
        acquireLicensePage: "https://echopulse.media/terms#ownership",
        creator: { "@type": "Organization", name: "EchoPulse Media", url: "https://echopulse.media" },
      },
    },
    {
      "@type": "Person",
      "@id": "https://echopulse.media/#shaurya",
      name: "Shaurya",
      jobTitle: "Partner and design lead",
      worksFor: { "@id": "https://echopulse.media/#organization" },
    },
    {
      "@type": "WebSite",
      "@id": "https://echopulse.media/#website",
      url: "https://echopulse.media",
      // Site name markup (Google "site names"): name plus alternateName on
      // the homepage. Same list as the Organization so the two never drift.
      name: BRAND_NAME,
      alternateName: BRAND_ALTERNATE_NAMES,
      description:
        "EchoPulse Media is a growth partner for founders and businesses, founded in 2025 by Lakshya Soni and based in Bhopal, India. It makes the content that builds the founder and the brand, builds websites, funnels and custom software such as CRMs, sets up AI and automation, and gets businesses found on Google and in AI answers.",
      publisher: { "@id": "https://echopulse.media/#organization" },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Geo is NOT read on the server any more. `headers()`/`cookies()` in the
  // root layout made every route dynamic (`Cache-Control: private, no-store`),
  // so the 150-URL site had no CDN cache and the blog's `revalidate = 60` did
  // nothing. Tier prices are flat USD worldwide (lib/pricing.ts) and only the
  // /order flow localizes, which useGeoPrice already does on the client from
  // the browser time zone. Pages are static/ISR again.
  const country: string | null = null;
  const city: string | null = null;

  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Microsoft Clarity used to boot from here on every page load.
            It now lives in components/ConsentGate.tsx, mounted at the bottom
            of <body>, and does not load at all until the visitor allows it.
            Clarity is a session recorder: it instruments DOM mutations and
            input events and replays the session. Running that on a UK or EU
            visitor before they have been asked is the GDPR problem, and the
            performance note that used to be here (lazyOnload keeps ~40KB of
            parse off the interaction path) still holds inside ConsentGate. */}
        {/* Cal.com: DNS resolved early, but NO preconnect.
            A preconnect opens a real TCP + TLS connection immediately, and on
            4G those two round trips compete for bandwidth with the hero paint
            for every single visitor, including the ~99% who never open the
            booking modal. DNS is the part that is genuinely slow on mobile
            networks (100-300ms) and dns-prefetch is nearly free, so we keep
            that and let the TLS handshake happen on click, where it is hidden
            behind the modal's own open animation. */}
        {/* WebMCP origin trial (Chrome). Register the domain at
            developer.chrome.com/origintrials, then set NEXT_PUBLIC_WEBMCP_OT_TOKEN in Vercel. */}
        {process.env.NEXT_PUBLIC_WEBMCP_OT_TOKEN && (
          <meta httpEquiv="origin-trial" content={process.env.NEXT_PUBLIC_WEBMCP_OT_TOKEN} />
        )}
        {/* Scroll reveals (lib/revealOnce) start hidden in the server HTML
            and are shown by JavaScript. Without JavaScript nothing would ever
            show them, so show everything marked data-reveal outright. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <link rel="dns-prefetch" href="https://cal.com" />
        <link rel="dns-prefetch" href="https://app.cal.com" />
        {/* No Cloudinary preconnect: the hero reel and the homepage work cards
            now load from /media, Cloudinary is only reached lazily (posters
            near the viewport, full videos on tap), and the old preconnect was
            crossOrigin, so the no-cors image and video requests could not
            reuse it anyway. It was an idle TLS handshake on every page. */}
        {/* NOTE: the unpkg preconnect and the Shery.css <link> used to live
            here. A stylesheet with a non-matching `media` is still DOWNLOADED
            by every browser (just at low priority and without blocking
            render), so the "skipped via media on mobile" comment was wrong:
            phones were paying for Shery's CSS, its DNS lookup and its TLS
            handshake to serve a magnetic-hover effect that a touchscreen can
            never trigger. Both are now injected by the desktop-only loader at
            the bottom of <body>. */}
      </head>
      <body className="pb-20 md:pb-0" suppressHydrationWarning>
        {/* Skip-to-content — first focusable element. Invisible until the
            user Tabs to it. Lets keyboard users bypass the nav. */}
        <a href="#main" className="skip-to-content">Skip to content</a>
        {/* Structured data for search engines + AI agents (Organization + Person + WebSite). */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
        {/* GeoProvider wraps the whole tree so every component that calls
            useGeoPrice gets the server-detected region on the FIRST render
            — no client fetch, no flash, no flicker. */}
        <GeoProvider initialCountry={country} initialCity={city}>
          <SmoothScroll>
            <Cursor />
            {children}
          </SmoothScroll>
          {/* Normalizes every emoji in the DOM to Twemoji SVGs for consistent rendering. */}
          <EmojiNormalizer />
          {/* Analytics — scroll milestones, Calendly book listener, Clarity loader */}
          <AnalyticsProvider />
          {/* Global "Book a call" modal — open from anywhere via window.openBookCallModal() */}
          <BookCallModal />
          {/* Mobile sticky CTA. Mounted here rather than per-page because <body>
              already reserves `pb-20` for it on phones — without the component
              that padding was just a gap at the bottom of every page, and the
              service and blog routes had no mobile conversion path at all. The
              component no-ops above 768px and stays hidden until 600px of
              scroll, so desktop and above-the-fold are untouched. */}
          <MobileStickyCTA />
          <AgentTools />
          {/* The Pune-only on-site inquiry modal was removed in July 2026 with
              the India rate card. components/PuneInquiryModal.tsx and
              /api/pune-inquiry are now unused. */}
        </GeoProvider>
        {/* Analytics consent, and the tags it gates. Renders nothing on the
            server; the banner appears after hydration and GA and Clarity mount
            only once the visitor has allowed them.
            CLARITY_ID is the hard-coded project that used to run from <head>.
            components/AnalyticsProvider carries a second Clarity snippet gated
            on NEXT_PUBLIC_CLARITY_ID; that one is now consent-gated too, so
            there is no ungated path left. */}
        <ConsentGate gaId={GA_ID} clarityId={CLARITY_ID} />
        {/* Shery.js (and its stylesheet) were removed on 29 Nov 2026: nothing
            calls it any more (the Services hover magnet that used it is
            gone), so desktop visitors were downloading ~100 KB of unpinned
            third-party script from unpkg after load for no effect. */}
      </body>
    </html>
  );
}
