import type { NextConfig } from "next";
import { BLOG_REDIRECTS } from "./lib/redirects";

/**
 * Next.js config — tuned for production deploys on **Vercel** and
 * **Netlify** (via @netlify/plugin-nextjs). Keep this minimal: both
 * platforms auto-detect Next App Router and don't need an `output`
 * directive. Adding `output: 'export'` would break the /api/lead-magnet
 * route, so it's intentionally omitted.
 */
// Security headers (audit 2026-12-09). CSP ships Report-Only first: watch the
// browser console, then rename to "Content-Security-Policy".
const csp = [
  "default-src 'self'",
  // cdn.jsdelivr.net: the Twemoji script (components/EmojiNormalizer.tsx), path-scoped.
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms https://scripts.clarity.ms https://cdn.jsdelivr.net/npm/@twemoji/",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self' blob: https://res.cloudinary.com https://player.cloudinary.com",
  // GA4 posts page views to the bare analytics.google.com (the *. wildcard
  // does not match the apex) and, with Google signals, to stats.g.doubleclick.net
  // and www.google.com. Seen in the QA CSP run on 9 Dec 2026.
  "connect-src 'self' https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://*.clarity.ms https://c.bing.com",
  "frame-src https://cal.com https://app.cal.com https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.loom.com https://player.cloudinary.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), usb=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Content-Security-Policy-Report-Only", value: csp }]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Strict mode catches subtle React bugs in dev.
  reactStrictMode: true,

  // Strip console.* from production bundles (except errors + warnings).
  // Cuts a few KB and avoids leaking dev logs in the wild.
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },

  // Image optimization formats (used by next/image when adopted).
  // Both Vercel and Netlify support next/image out of the box.
  //
  // Cloudinary hosts all the OurWork showcase videos and any future <Image>
  // posters built from those clips. Adding both `res.cloudinary.com` (asset
  // delivery) and `player.cloudinary.com` (embed player) up-front so a
  // future next/image swap doesn't fail the Vercel build.
  images: {
    // Vercel Image Optimization is switched off on purpose: the free plan has
    // 5,000 transformations a month and the site was running out. The custom
    // loader sends Sanity images to Sanity's free resizer and serves /public
    // files as-is. See lib/imageLoader.ts.
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    remotePatterns: [
      { protocol: "https", hostname: "cdn.jsdelivr.net" },        // Twemoji
      { protocol: "https", hostname: "emojicdn.elk.sh" },         // Apple emoji proxy
      { protocol: "https", hostname: "res.cloudinary.com" },      // Cloudinary asset CDN (videos + future posters)
      { protocol: "https", hostname: "player.cloudinary.com" },   // Cloudinary embed player (older video links)
      // Sanity is where every blog cover and in-article image lives, and it
      // was the one host missing from this list, which meant next/image
      // physically could not be used for them — the blog shipped raw <img>
      // tags requesting one fixed desktop width (900px cards, a 1600px hero)
      // to every phone.
      //
      // FOLLOW-UP DONE: that conversion has since landed. app/blog/[slug]/page.tsx,
      // app/blog/page.tsx and components/BlogIndexClient.tsx now render through
      // <Image> with responsive `sizes` and explicit width/height (parsed off the
      // Sanity filename by sanityDims(), which also removed the layout shift).
      // Each keeps a guarded raw-<img> fallback, because `mainImageUrl` is a
      // free-form string in Sanity and older posts point at hosts that are not
      // on this list — an unguarded <Image> would throw and 500 the article.
      // So: do not "re-do" the image work; check isOptimizableHost() first.
      { protocol: "https", hostname: "cdn.sanity.io" },           // Sanity image CDN (blog covers + article images)
    ],
  },

  /**
   * Redirects — three jobs, and order matters (Next applies the first match).
   *
   *   1. Canonical host. GSC was counting https://, https://www. and http://
   *      as three separate sites, splitting what little equity exists. Force
   *      everything to the apex https://echopulse.media.
   *   2. Blog consolidation. ~65 near-duplicate posts are unpublished in Sanity;
   *      each 301s to the surviving post for its topic cluster so the equity
   *      consolidates instead of 404ing. Emitted for BOTH /blog/* and /blogs/*
   *      so a dead /blogs/ URL resolves in one hop, not two.
   *   3. Section consolidation. /blogs/* -> /blog/*. Two live blog paths means
   *      duplicate section signals; /blog is the canonical one.
   */
  // `/blog/feed` (in redirects) must win over the /blog/[slug] page; Next
  // applies redirects before the filesystem, so it does.
  async redirects() {
    const deadSlugRedirects = Object.entries(BLOG_REDIRECTS).flatMap(
      ([slug, destination]) => [
        { source: `/blog/${slug}`, destination, permanent: true },
        // Same target, so a dead /blogs/ URL never chains through /blog/.
        { source: `/blogs/${slug}`, destination, permanent: true },
      ],
    );

    return [
      // 1. www -> apex. `has` matches the incoming Host header.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.echopulse.media" }],
        destination: "https://echopulse.media/:path*",
        permanent: true,
      },

      // Guessable audience URLs that used to 404.
      { source: "/agents", destination: "/real-estate", permanent: true },
      // A la carte /order menu retired Nov 2026; plans and the free sample live on /pricing.
      { source: "/order", destination: "/pricing", permanent: true },
      { source: "/home-services", destination: "/business-owners", permanent: true },
      // /contact is what buyers and directories guess; booking is how we take contact.
      { source: "/contact", destination: "/book", permanent: true },
      // A stray "&" got crawled as its own URL (from the old unescaped sitemap); send it home.
      { source: "/&", destination: "/", permanent: true },
      // Short, memorable address for the free tool (shared in videos and posts).
      { source: "/offcut", destination: "/resources/offcut", permanent: true },
      // Addresses feed readers and crawlers guess for the RSS feed and the
      // sitemap. Each used to render the full 404 page in the Worker (no
      // cache); a redirect is answered by OpenNext's routing layer without
      // rendering, and the crawler learns the real address.
      { source: "/feed", destination: "/blog/rss.xml", permanent: true },
      { source: "/rss.xml", destination: "/blog/rss.xml", permanent: true },
      { source: "/feed.xml", destination: "/blog/rss.xml", permanent: true },
      { source: "/blog/feed", destination: "/blog/rss.xml", permanent: true },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },

      // 2. Retired duplicate posts -> their cluster survivor.
      ...deadSlugRedirects,

      // 3. Everything still living under /blogs -> /blog.
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/blogs/:slug", destination: "/blog/:slug", permanent: true },
    ];
  },

  // Set correct Content-Type + cache headers for the AI-readable files.
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Local copies of the video previews and posters (see lib/localMedia.ts).
      // File names are content hashes of the source URL, so they never change.
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      // API responses and private funnel pages must never be indexed. The
      // three pages already carry a noindex meta tag; the header also covers
      // non-HTML responses (JSON from /api). Public pages are deliberately
      // not listed here. These run in the Worker on Cloudflare (OpenNext
      // applies next.config headers to every response it renders).
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/onboard",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/booked",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/pricing-matrix",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600, must-revalidate" },
        ],
      },
      {
        source: "/robots.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600, must-revalidate" },
        ],
      },
    ];
  },

  // Production source maps off — smaller deploys, faster cold starts.
  productionBrowserSourceMaps: false,
};

export default nextConfig;
