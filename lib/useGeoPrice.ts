'use client';

import { useEffect, useState } from 'react';
import { useInitialGeo } from '@/components/GeoProvider';

/**
 * Geo + pricing detection.
 *
 * Architecture (inspired by Stripe / Linear / Notion):
 *   1. (Removed Dec 2026) proxy.ts and the ep_geo cookie. Prices are USD
 *      everywhere, so the only use of region is the consent banner.
 *   2. The root layout no longer reads geo on the server (that made every
 *      page dynamic), so <GeoProvider> always passes nulls.
 *   3. This hook therefore uses the browser time zone only (formerly cookie -> timezone
 *      guess -> ipapi.co, which then wrote the cookie).
 *
 * Pricing model: hand-tuned per market, not raw FX.
 *
 * INDIA PRICING WAS REMOVED (2026-07). Previously visitors from IN saw a
 * separate INR rate card (₹9,999 / ₹34,999 / ₹99,999+) priced against local
 * agency rates — roughly 40% of the US price for the same scope. Since the
 * business is now positioned at US/UK/global founders, there is one price
 * everywhere: India resolves to 'OTHER', which is USD.
 *
 * Knock-on effects, so nobody is surprised later:
 *   • Checkout for Indian buyers now routes to Dodo (USD) instead of Razorpay.
 *     The Razorpay API routes still exist but nothing calls them.
 *   • The Pune-gated on-site section and inquiry modal were removed with it.
 */

export type Region = 'US' | 'CA' | 'EU' | 'UK' | 'OTHER';
export type CurrencyCode = 'USD' | 'CAD' | 'EUR' | 'GBP';

export interface GeoPricing {
  region: Region;
  currency: string;
  currencyCode: CurrencyCode;
  countryLabel: string;
  country: string | null;
  city: string | null;
  prices: {
    pilot: string;
    pilotOriginal: string;
    presence: string;
    growth: string;
    full: string;
  };
  ready: boolean;
}

interface RegionPricing {
  currency: string;
  currencyCode: CurrencyCode;
  countryLabel: string;
  pilot: string;
  pilotOriginal: string;
  presence: string;
  growth: string;
  full: string;
}

// PRICING MATRIX — single source of truth for every region's RETAINER prices.
// Visible side-by-side at /pricing-matrix so Lakshya can sanity-check
// every market without poking through the codebase.
//
// FLAT USD WORLDWIDE, decided Oct 2026.
//
// Every region used to carry its own tuned numbers: $299 US, CA$419, EUR 279,
// GBP 239 for the Pilot, with matching spreads on Growth and Full. That held
// up until the CTA vocabulary was standardized, because the agreed button
// label is "Start the $299 Pilot", and a hard-coded $299 sitting directly
// under a card reading GBP 239 is exactly the two-answers-on-one-screen
// contradiction the Sept 30 audit was raising everywhere else. The call was to
// drop regional pricing rather than have the label chase it.
//
// This is a real pricing change, not a display change. UK and EU buyers
// previously paid less than $299; Canadian buyers paid more.
//
// The structure is left intact rather than torn out: re-enabling regional
// pricing later means editing the numbers below and nothing else, and
// /pricing-matrix still renders the table. If that ever happens, the Pilot CTA
// has to go back to lib/links.ts `pilotCtaLabel(localizedPrice)`, which is
// still exported for that reason.
const FLAT_USD = {
  currency: '$',
  currencyCode: 'USD' as CurrencyCode,
  // Numbers mirror lib/pricing.ts (the source of truth). Keep them in sync.
  pilot: '299',
  pilotOriginal: '599',
  presence: '399',
  growth: '1,997',
  full: '4,997',
};

const PRICING_BY_REGION: Record<Region, RegionPricing> = {
  US:    { ...FLAT_USD, countryLabel: 'USD pricing' },
  CA:    { ...FLAT_USD, countryLabel: 'USD pricing' },
  EU:    { ...FLAT_USD, countryLabel: 'USD pricing' },
  UK:    { ...FLAT_USD, countryLabel: 'USD pricing' },
  OTHER: { ...FLAT_USD, countryLabel: 'USD pricing' },
};
// Export for the /pricing-matrix admin page — single source of truth.
export const ALL_REGION_PRICING = PRICING_BY_REGION;

const EU_TZ = new Set([
  'Europe/Amsterdam','Europe/Andorra','Europe/Athens','Europe/Belgrade','Europe/Berlin',
  'Europe/Bratislava','Europe/Brussels','Europe/Bucharest','Europe/Budapest','Europe/Copenhagen',
  'Europe/Dublin','Europe/Helsinki','Europe/Lisbon','Europe/Luxembourg','Europe/Madrid',
  'Europe/Malta','Europe/Oslo','Europe/Paris','Europe/Prague','Europe/Riga','Europe/Rome',
  'Europe/Sofia','Europe/Stockholm','Europe/Tallinn','Europe/Vienna','Europe/Vilnius',
  'Europe/Warsaw','Europe/Zagreb','Europe/Zurich','Atlantic/Reykjavik',
]);
const CA_TZ = new Set([
  'America/Toronto','America/Vancouver','America/Edmonton','America/Winnipeg','America/Halifax',
  'America/Montreal','America/St_Johns','America/Regina',
]);
const UK_TZ = new Set(['Europe/London','Europe/Belfast','Europe/Edinburgh']);

const EU_COUNTRIES = new Set([
  'AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU',
  'MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','CH',
]);

function countryToRegion(c: string | null | undefined): Region {
  if (!c) return 'OTHER';
  const u = c.toUpperCase();
  if (u === 'US') return 'US';
  if (u === 'CA') return 'CA';
  if (u === 'GB' || u === 'UK') return 'UK';
  // 'IN' deliberately falls through to OTHER (USD) — see the header note.
  if (EU_COUNTRIES.has(u)) return 'EU';
  return 'OTHER';
}

function regionFromTimezone(): Region {
  if (typeof window === 'undefined') return 'OTHER';
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (UK_TZ.has(tz)) return 'UK';
    if (CA_TZ.has(tz)) return 'CA';
    if (EU_TZ.has(tz)) return 'EU';
    if (tz.startsWith('America/')) return 'US';
    if (tz.startsWith('Europe/')) return 'EU';
    if (tz.startsWith('Asia/')) return 'OTHER';
    return 'OTHER';
  } catch { return 'OTHER'; }
}

export function useGeoPrice(): GeoPricing {
  const { initialCountry, initialCity } = useInitialGeo();
  const hasServerGeo = initialCountry !== null;

  const [region, setRegion] = useState<Region>(countryToRegion(initialCountry));
  const [country] = useState<string | null>(initialCountry);
  const [city] = useState<string | null>(initialCity);
  const [ready, setReady] = useState(hasServerGeo);

  useEffect(() => {
    if (hasServerGeo) return;
    // Region only decides whether the consent banner shows (prices are USD
    // everywhere). The browser's time zone is enough for that, so there is
    // no cookie, no middleware and no third-party IP lookup.
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setRegion(regionFromTimezone());
      setReady(true);
    });
    return () => { cancelled = true; };
  }, [hasServerGeo]);

  const data = PRICING_BY_REGION[region];
  return {
    region,
    currency: data.currency,
    currencyCode: data.currencyCode,
    countryLabel: data.countryLabel,
    country,
    city,
    prices: {
      pilot: data.pilot,
      pilotOriginal: data.pilotOriginal,
      presence: data.presence,
      growth: data.growth,
      full: data.full,
    },
    ready,
  };
}
