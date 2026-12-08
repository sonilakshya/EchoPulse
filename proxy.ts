import { NextResponse, type NextRequest } from 'next/server';

/**
 * Proxy (formerly middleware.ts): sets the ep_geo cookie, nothing else.
 *
 * Who reads it: only the browser. useGeoPrice (lib/useGeoPrice.ts) reads
 * ep_geo first, which drives the consent banner for UK/EU visitors
 * (components/ConsentGate.tsx) and the /order-style price localisation. With
 * no cookie the client falls back to the timezone and then an ipapi.co
 * lookup, so the site works without this file; the cookie just makes the
 * region right on the first paint, from the platform's own IP geo headers.
 *
 * Nothing on the server reads geo any more (the root layout stopped reading
 * headers()/cookies() so pages can be static), so this no longer forwards
 * x-ep-country / x-ep-city request headers, and lib/geoServer.ts is gone.
 *
 * Cost: on Vercel Hobby every proxy run is billed Active CPU. The matcher
 * below runs it only for page requests from a browser that has no ep_geo
 * cookie yet (about once per visitor per 30 days), or that carries a
 * ?city= preview override. It never runs for /api, /_next, /media, /og, or
 * any path with a file extension (robots.txt, sitemap.xml, llms.txt,
 * rss.xml, favicon, icons, images, video). It never redirects or rewrites,
 * so it has no effect on URLs, status codes or crawlability.
 */
export function proxy(req: NextRequest) {
  // ── Query-string override ──────────────────────────────────────────────
  // Lets us preview geo-gated sections without spoofing IP:
  //   /?city=Pune&country=IN          → become a Pune user
  //   /?city=Mumbai                   → become a Mumbai user (country defaults to IN)
  //   /?city=                         → clears the override
  // The override sets the same ep_geo cookie real geo detection uses, so it
  // persists across page navigations. Delete the cookie to go back to real geo.
  const overrideCity = req.nextUrl.searchParams.get('city');
  const overrideCountry = req.nextUrl.searchParams.get('country');
  const existing = req.cookies.get('ep_geo')?.value;

  let country = '';
  let city = '';
  if (overrideCity !== null) {
    city = overrideCity.trim();
    country = (overrideCountry || (city ? 'IN' : '')).trim().toUpperCase();
  } else {
    // Matched only because the cookie is missing; nothing to do if it is set.
    if (existing) return NextResponse.next();
    country = (
      req.headers.get('x-vercel-ip-country') ||
      req.headers.get('cf-ipcountry') ||
      ''
    ).toUpperCase();
    const raw = req.headers.get('x-vercel-ip-city') || req.headers.get('cf-ipcity') || '';
    if (raw) {
      try { city = decodeURIComponent(raw).replace(/_/g, ' '); } catch { city = raw; }
    }
  }

  const res = NextResponse.next();
  if (country || city) {
    // Raw value: cookies.set() percent-encodes it once itself, which is the
    // single encoding readGeoCookie() undoes. This used to pre-encode as well,
    // so the browser got `GB%257CLondon`, the client decoded it to
    // `GB%7CLondon`, read that whole string as the country, and resolved
    // every visitor to region OTHER (no consent banner for UK/EU).
    res.cookies.set('ep_geo', `${country}|${city}`, {
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
      sameSite: 'lax',
      httpOnly: false,
    });
  }
  return res;
}

// Page paths only: not /api, /_next, /media, /og, and nothing with a file
// extension. Matcher values must be literals (statically analysed at build).
export const config = {
  matcher: [
    {
      source: '/((?!api(?:/|$)|_next/|media/|og/|.*\\.[^/]+$).*)',
      missing: [{ type: 'cookie', key: 'ep_geo' }],
    },
    {
      source: '/((?!api(?:/|$)|_next/|media/|og/|.*\\.[^/]+$).*)',
      has: [{ type: 'query', key: 'city' }],
    },
  ],
};
