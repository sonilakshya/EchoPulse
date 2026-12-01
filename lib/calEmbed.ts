/**
 * Cal.com's inline-embed protocol, shared by the /book calendar and the
 * booking modal.
 *
 * The embed page (/<user>/<event>/embed) posts messages to the parent:
 *   CAL::__iframeReady        answer with parentKnowsIframeReady
 *   CAL::__dimensionChanged   { iframeHeight } so the frame can grow to fit
 *   CAL::bookingSuccessful(V2) after a booking, on every Cal.com plan
 *
 * The last one is what lets the site count bookings on Cal.com's free plan,
 * where "Redirect on booking" (our /booked page) is not included.
 */
export type CalMessage = {
  originator?: string;
  type?: string;
  data?: { iframeHeight?: number; uid?: string; [k: string]: unknown };
};

/** True for a message from a cal.com origin that follows the embed protocol. */
export function readCalMessage(e: MessageEvent): CalMessage | null {
  if (!/^https:\/\/([a-z0-9-]+\.)?cal\.com$/.test(e.origin)) return null;
  const d = e.data as CalMessage | null;
  if (!d || typeof d !== 'object' || d.originator !== 'CAL') return null;
  return d;
}

export const isCalBookingSuccess = (m: CalMessage) =>
  m.type === 'bookingSuccessful' || m.type === 'bookingSuccessfulV2';

/**
 * The same booking page as Cal.com's inline embed (/embed), which renders the
 * booker without the full-page chrome and reports height and bookings to the
 * parent. New-tab links keep the plain URL.
 */
export function toInlineEmbed(href: string): string {
  try {
    const u = new URL(href);
    if (!u.pathname.endsWith('/embed')) u.pathname = `${u.pathname.replace(/\/$/, '')}/embed`;
    u.searchParams.set('embedType', 'inline');
    return u.toString();
  } catch {
    return href;
  }
}
