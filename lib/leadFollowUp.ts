import { BOOK_CALL_URL } from './links';

/**
 * Follow-up for leads who answered a form but have not picked a call time.
 *
 * Two forms hand a warm lead to /api/lead without a booked call:
 *   free_audit       the /free-audit picker posts before the calendar shows,
 *                    so a visitor who closes the tab at the calendar has given
 *                    full details and booked nothing.
 *   free_edits_form  the /free-edits form never books a call at all.
 *
 * There is no paid tool for this. Instead the Slack post and the Asana card
 * carry a plain flag, a due date of tomorrow (Asana), and a ready-to-send
 * reminder as a mailto: link, so Lakshya can follow up in one click. The
 * confirmation email to the lead goes through lib/email.ts and stays a no-op
 * until RESEND_API_KEY (and a verified RESEND_FROM) are set.
 *
 * Pure functions only, so they can be unit tested without the route.
 * Copy rules: no dashes, "Lakshya" not a pronoun, the only time promises are
 * the 2-business-day audit report and the 48-hour short-form edits.
 */

export type FollowUpSource = 'free_audit' | 'free_edits_form';

export function needsBookingReminder(source: unknown): source is FollowUpSource {
  return source === 'free_audit' || source === 'free_edits_form';
}

/** First name for a greeting, or an empty string. */
export function firstNameOf(fullName: string): string {
  return String(fullName || '').trim().split(/\s+/)[0]?.slice(0, 40) || '';
}

/**
 * Tomorrow's date as YYYY-MM-DD in Lakshya's time zone (India), for the Asana
 * due date. Computed from the date in Asia/Kolkata so a lead at 11pm in the
 * US still gets "tomorrow" as Lakshya sees it.
 */
export function nextDayIso(now: Date = new Date(), timeZone = 'Asia/Kolkata'): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const d = new Date(Date.UTC(get('year'), get('month') - 1, get('day') + 1));
  return d.toISOString().slice(0, 10);
}

/** The one-line flag shown at the top of the Slack post and the Asana notes. */
export function reminderFlag(source: FollowUpSource): string {
  return source === 'free_audit'
    ? 'No time picked yet: send the booking reminder tomorrow. Skip it if a Cal.com booking from this email comes in first.'
    : 'No time picked yet: send the booking reminder tomorrow. They asked for 2 free edits, not a call.';
}

/** Subject and body of the reminder Lakshya sends by hand (first person, from Lakshya). */
export function reminderEmail(args: { fullName: string; source: FollowUpSource }): { subject: string; body: string } {
  const hi = firstNameOf(args.fullName) ? `Hi ${firstNameOf(args.fullName)},` : 'Hi,';
  if (args.source === 'free_audit') {
    return {
      subject: 'Your free audit: pick a time',
      body: [
        hi,
        '',
        'Thanks for answering the free audit questions. The last step is a 15-minute call, so I can walk you through what I find. Pick a time that suits you here:',
        BOOK_CALL_URL,
        '',
        'After the call, your written report arrives within 2 business days.',
        '',
        'Lakshya',
        'EchoPulse Media',
      ].join('\n'),
    };
  }
  return {
    subject: 'Your 2 free edits, and a quick call',
    body: [
      hi,
      '',
      'Thanks for asking for the 2 free edits. Your edited videos come back within 48 hours of the footage arriving.',
      '',
      'While we edit, would 15 minutes help to plan what comes next? Pick a time here:',
      BOOK_CALL_URL,
      '',
      'Lakshya',
      'EchoPulse Media',
    ].join('\n'),
  };
}

/** A mailto: link with the reminder prefilled, addressed to the lead. */
export function reminderMailto(args: { fullName: string; email: string; source: FollowUpSource }): string {
  const { subject, body } = reminderEmail(args);
  const to = encodeURIComponent(String(args.email || '').trim()).replace(/%40/g, '@');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** The automatic confirmation sent to the lead (via lib/email.ts, once Resend is set up). */
export function leadConfirmationEmail(args: { fullName: string; source: FollowUpSource }): { subject: string; text: string } {
  const first = firstNameOf(args.fullName);
  const thanks = first ? `Thanks, ${first}.` : 'Thanks.';
  if (args.source === 'free_audit') {
    return {
      subject: 'Your free audit with Lakshya',
      text: [
        `${thanks} Your answers are in.`,
        '',
        'If you have not picked a time yet, here is the calendar for your 15-minute call:',
        BOOK_CALL_URL,
        '',
        'After the call, your written report arrives within 2 business days.',
        '',
        'Lakshya',
        'EchoPulse Media',
        'https://echopulse.media',
      ].join('\n'),
    };
  }
  return {
    subject: 'Your 2 free edits',
    text: [
      `${thanks} Once we can open your footage, your 2 edited videos come back within 48 hours. If the link needs access, we will ask by reply.`,
      '',
      'Want to plan what comes next? Book 15 minutes with Lakshya:',
      BOOK_CALL_URL,
      '',
      'Lakshya',
      'EchoPulse Media',
      'https://echopulse.media',
    ].join('\n'),
  };
}

/**
 * Plain-text block for the Asana notes: the flag, the one-click reminder
 * link, and the reminder itself so it can be copied if the link does not open.
 */
export function asanaFollowUpNotes(args: { fullName: string; email: string; source: FollowUpSource; dueOn: string }): string {
  const { subject, body } = reminderEmail(args);
  return [
    `⏰ ${reminderFlag(args.source)}`,
    `Reminder due: ${args.dueOn}`,
    `Send it in one click: ${reminderMailto(args)}`,
    '',
    `Reminder subject: ${subject}`,
    body,
    '',
  ].join('\n');
}
