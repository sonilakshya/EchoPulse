/**
 * True when the visitor has asked to save data (Chrome's Data Saver / Lite
 * mode, `prefers-reduced-data`) or the browser reports a slow connection
 * (effective type 3g or worse). Preview clips then stay as their poster frame
 * and never download; the full video still plays when someone taps a card.
 * Browsers without the Network Information API (Safari, Firefox) get false.
 * Client only.
 */
type NetInfo = { saveData?: boolean; effectiveType?: string };

export function prefersLowData(): boolean {
  if (typeof navigator === 'undefined') return false;
  const c = (navigator as Navigator & { connection?: NetInfo }).connection;
  if (c?.saveData) return true;
  if (c?.effectiveType && /^(slow-2g|2g|3g)$/.test(c.effectiveType)) return true;
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-data: reduce)').matches;
}
