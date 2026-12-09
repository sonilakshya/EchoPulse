import { createLead } from '@/lib/asana';
import { postToSlack, buildLeadMessage } from '@/lib/slack';
import { notifyOwner, sendLeadConfirmation } from '@/lib/email';
import { asanaFollowUpNotes, leadConfirmationEmail, needsBookingReminder, nextDayIso, reminderFlag, reminderMailto } from '@/lib/leadFollowUp';
import { rateLimit } from '@/lib/rateLimit';
import { countryFromHeaders, formatCameFromLine, formatOriginNotes, sanitizeAttribution } from '@/lib/attribution';
import { cleanLine, cleanText, containsLink, honeypotTripped, isEmail, jsonNoStore, readJsonObject } from '@/lib/apiGuard';

/**
 * Generic lead-capture endpoint.
 *
 * Wire any lead-magnet form, newsletter signup, or "talk to us" form on
 * the site to POST here. The handler:
 *   1. Creates a card in Asana → Sales Pipeline · New Lead
 *   2. Pings Slack → #leads (with Asana deep-link in the message)
 *   3. Returns { ok: true } (the internal Asana link is no longer exposed)
 *
 * Required body fields:  fullName, email, source
 * Optional body fields:  phone, company, serviceInterest, notes, attribution
 *
 * `attribution` is the object from getAttribution() in lib/attribution.ts:
 * where the visitor first landed, the referring host, UTM values and the
 * pages seen this visit. It is validated here (known keys, strings only,
 * length caps) and printed as a "Came from" line in Slack and a short block
 * in the Asana notes, together with the visitor's country from the platform's
 * geo header. The IP address is never read, logged or stored by this route.
 *
 * Source values to use:
 *   "Contact form" | "Lead magnet" | "Cal.com" | "WhatsApp" | "DM" |
 *   "Referral" | "Cold outbound reply" | "Footer newsletter" |
 *   "free_audit" (the /free-audit form; the report is due 2 business days after the call)
 *
 * Booking reminder: "free_audit" and "free_edits_form" leads have not picked
 * a call time when they land here. Their Slack post and Asana card carry a
 * "No time picked yet" flag, a mailto: link with the reminder prefilled, and
 * (Asana) a due date of tomorrow. The lead also gets a confirmation email,
 * which is a no-op until RESEND_API_KEY and RESEND_FROM are set. See
 * lib/leadFollowUp.ts.
 */
export async function POST(req: Request) {
  if (!rateLimit(req, 'lead', 6, 60_000)) {
    return jsonNoStore({ ok: false, error: 'too_many_requests' }, 429);
  }
  try {
    // Validation (security audit, 9 Dec 2026): JSON only, 32 KB cap, every
    // field a capped string with control characters removed, a real email,
    // no links in the name (it is echoed into the confirmation email), and
    // the honeypot. Bots that fill the honeypot get a normal-looking reply.
    const read = await readJsonObject(req, 32 * 1024);
    if (!read.ok) return read.res;
    const body = read.data;
    if (honeypotTripped(body)) return jsonNoStore({ ok: true });

    const fullName = cleanLine(body.fullName, 120);
    const email = cleanLine(body.email, 254);
    const source = cleanLine(body.source, 60);
    const phone = cleanLine(body.phone, 40) || undefined;
    const company = cleanLine(body.company, 160) || undefined;
    const serviceInterest = cleanLine(body.serviceInterest, 200) || undefined;
    const notes = cleanText(body.notes, 6000) || undefined;
    const attribution = sanitizeAttribution(body.attribution);
    const country = countryFromHeaders(req.headers);
    const cameFrom = formatCameFromLine(attribution, country);
    const originNotes = formatOriginNotes(attribution, country);

    if (!fullName || !email || !source) {
      return jsonNoStore({ ok: false, error: 'fullName, email and source are required' }, 400);
    }
    if (!isEmail(email)) {
      return jsonNoStore({ ok: false, error: 'invalid_email' }, 400);
    }
    if (!/^[A-Za-z0-9][A-Za-z0-9 _.:/-]*$/.test(source)) {
      return jsonNoStore({ ok: false, error: 'invalid_source' }, 400);
    }
    if (containsLink(fullName)) {
      return jsonNoStore({ ok: false, error: 'invalid_name' }, 400);
    }

    const started = source === 'free_edits_started';
    const leadNotes = started
      ? `Started, not finished: they passed step 1 of the free edits form but have not sent footage yet.${notes ? `\n${notes}` : ''}`
      : notes;

    // Booking reminder for leads who have not picked a call time yet.
    const remind = !started && needsBookingReminder(source);
    const dueOn = remind ? nextDayIso() : undefined;
    const followUp = remind && dueOn
      ? { flag: reminderFlag(source), mailto: reminderMailto({ fullName, email, source }), dueOn }
      : undefined;

    // 1. Asana card (Sales Pipeline · New Lead)
    const asanaTask = await createLead({
      fullName, email, phone, company, serviceInterest, source, notes: leadNotes, originNotes,
      titleOverride: started ? `${fullName} · 2 free edits · started, not finished` : undefined,
      ...(remind && dueOn ? {
        titleSuffix: `booking reminder due ${dueOn}`,
        dueOn,
        followUpNotes: asanaFollowUpNotes({ fullName, email, source, dueOn }),
      } : {}),
    });

    // 2. Slack ping (#leads channel — falls back to firehose)
    await postToSlack({
      channel: 'leads',
      ...buildLeadMessage({
        fullName, email, source,
        notes: leadNotes ?? `${serviceInterest ? `Interest: ${serviceInterest}` : ''}${company ? ` · Company: ${company}` : ''}`,
        cameFrom,
        asanaTaskUrl: asanaTask?.permalink_url,
        followUp,
        title: started ? '🟡 Free edits started (not finished)' : source === 'free_edits_form' ? '🎬 Free edits request' : source === 'plan_intake' ? '📦 Plan request' : source === 'free_audit' ? '🔎 Free audit request' : undefined,
      }),
    });

    // 3. Email copy to the owner (no-op until RESEND_API_KEY is set)
    const kind = started ? 'Free edits started (not finished)' : source === 'free_edits_form' ? 'Free edits request' : source === 'plan_intake' ? 'Plan request' : source === 'free_audit' ? 'Free audit request' : 'New lead';
    await notifyOwner({
      subject: `${kind}: ${fullName}`,
      replyTo: email,
      lines: [
        `${kind}`,
        '',
        `Name: ${fullName}`,
        `Email: ${email}`,
        phone && `Phone: ${phone}`,
        company && `Company: ${company}`,
        serviceInterest && `Interest: ${serviceInterest}`,
        `Source: ${source}`,
        leadNotes && `\n${leadNotes}`,
        followUp && `\n${followUp.flag}\nReminder due: ${followUp.dueOn}\nSend it: ${followUp.mailto}`,
        cameFrom && `\nCame from: ${cameFrom}`,
        asanaTask?.permalink_url && `Asana: ${asanaTask.permalink_url}`,
      ],
    });

    // 4. Confirmation to the lead (no-op until RESEND_API_KEY and RESEND_FROM are set)
    if (remind) {
      const confirmation = leadConfirmationEmail({ fullName, source });
      await sendLeadConfirmation({ to: String(email).trim(), ...confirmation });
    }

    // The Asana link is internal; no form reads it, so it is not returned.
    return jsonNoStore({ ok: true });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[/api/lead] failed:', err instanceof Error ? err.message : 'unknown error');
    return jsonNoStore({ ok: false, error: 'internal' }, 500);
  }
}
