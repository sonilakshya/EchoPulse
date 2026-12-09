import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { createLead, addAsanaSubtask, noteLeadEvent } from '@/lib/asana';
import { postToSlack, slackEscape } from '@/lib/slack';
import { readBodyText } from '@/lib/apiGuard';
import { notifyOwner } from '@/lib/email';
import { formatBookingOrigin } from '@/lib/attribution';

/**
 * Cal.com webhook receiver — fires when someone books / cancels / reschedules.
 *
 * SETUP (one-time):
 *   1. cal.com → Settings → Developer → Webhooks → New
 *   2. Subscriber URL:  https://YOUR-DOMAIN/api/cal-webhook
 *   3. Secret:          generate a random string, paste here AND into
 *                       .env.local as CAL_WEBHOOK_SECRET
 *   4. Events:          ✓ BOOKING_CREATED   ✓ BOOKING_CANCELLED
 *                       ✓ BOOKING_RESCHEDULED
 *   5. Save → click "Ping test" to verify
 *
 * WHAT IT DOES on BOOKING_CREATED:
 *   • Creates a lead in Asana → Sales Pipeline · Discovery Call Booked
 *     (with subtasks for: call prep, follow-up email, proposal)
 *   • Pings Slack with attendee name, email, time, and Asana deep-link
 *   • You walk into the call knowing exactly who's on the line
 *
 * On CANCELLED or RESCHEDULED — pings Slack so you don't show up to a
 * dead meeting.
 */

interface CalWebhookPayload {
  triggerEvent: 'BOOKING_CREATED' | 'BOOKING_CANCELLED' | 'BOOKING_RESCHEDULED' | 'MEETING_ENDED' | string;
  createdAt: string;
  payload: {
    title?: string;
    type?: string;
    startTime?: string;
    endTime?: string;
    organizer?: { name?: string; email?: string; timeZone?: string };
    attendees?: Array<{ name?: string; email?: string; timeZone?: string }>;
    responses?: Record<string, { label?: string; value?: unknown }>;
    bookingId?: number;
    rescheduleUid?: string;
    uid?: string;
    location?: string;
    additionalNotes?: string;
    cancellationReason?: string;
    rescheduleReason?: string;
    /** metadata[...] URL parameters from the booking link (see bookingUrl in lib/links.ts). */
    metadata?: Record<string, unknown>;
  };
}

function verifySignature(rawBody: string, signature: string | null, secret: string): boolean {
  if (!signature) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  } catch {
    return false;
  }
}

/** Signed events older than this are acknowledged but not acted on (replay guard). */
const MAX_EVENT_AGE_MS = 72 * 60 * 60 * 1000;

export async function POST(req: Request) {
  // Raw body, capped at 256 KB, read once: the HMAC is computed over exactly
  // these bytes, so it must never be re-serialised before verification.
  const read = await readBodyText(req, 256 * 1024);
  if (!read.ok) return read.res;
  const rawBody = read.text;
  const signature = req.headers.get('x-cal-signature-256');
  const secret = process.env.CAL_WEBHOOK_SECRET;

  // Signature is optional in dev (no secret set) but REQUIRED in prod. Before
  // Dec 2026 a missing secret in production let any unsigned POST through, so
  // anyone who found this URL could post fake bookings into Slack, Asana and
  // the owner's inbox. Now production refuses everything until
  // CAL_WEBHOOK_SECRET is set (Vercel env) and Cal.com signs with it.
  if (!secret && process.env.NODE_ENV === 'production') {
    return NextResponse.json({ ok: false, error: 'webhook secret not configured' }, { status: 503 });
  }
  if (secret && !verifySignature(rawBody, signature, secret)) {
    return NextResponse.json({ ok: false, error: 'invalid signature' }, { status: 401 });
  }

  let event: CalWebhookPayload;
  try {
    event = JSON.parse(rawBody) as CalWebhookPayload;
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid json' }, { status: 400 });
  }
  if (!event || typeof event !== 'object' || Array.isArray(event)) {
    return NextResponse.json({ ok: false, error: 'invalid json' }, { status: 400 });
  }

  // Replay guard. Cal.com sends no signed timestamp header, but createdAt is
  // inside the signed body: a captured request replayed days later is
  // acknowledged (so Cal.com does not retry) and ignored. Full dedupe by
  // booking uid needs storage (Workers KV); see the Dec 2026 audit.
  const createdMs = Date.parse(event?.createdAt ?? '');
  if (Number.isFinite(createdMs) && (Date.now() - createdMs > MAX_EVENT_AGE_MS || createdMs - Date.now() > 10 * 60 * 1000)) {
    return NextResponse.json({ ok: true, ignored: 'stale_event' });
  }

  const p = event.payload ?? {};
  const attendee = p.attendees?.[0] ?? {};
  const startTime = p.startTime ? new Date(p.startTime) : null;
  const startStr = startTime ? startTime.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }) : 'unknown time';
  const eventTypeName = p.title ?? p.type ?? 'Discovery call';
  const fullName = attendee.name ?? 'Unknown attendee';
  const email = attendee.email ?? 'no-email@unknown';
  const notes = p.additionalNotes ?? '';
  // Where the visitor came from and which button they booked with, when the
  // booking link carried it. Empty for links shared by hand.
  const cameFrom = formatBookingOrigin(p.metadata);
  // Answers to any extra questions on the Cal.com booking form (phone,
  // company, budget, whatever the event type asks), minus the fields
  // already shown above.
  const skip = new Set(['name', 'email', 'notes', 'guests', 'location', 'rescheduleReason']);
  const answerPairs = Object.entries(p.responses ?? {})
    .filter(([k, r]) => !skip.has(k) && r && r.value !== undefined && r.value !== null && r.value !== '')
    .slice(0, 30)
    .map(([k, r]) => {
      const v = r.value;
      const text = Array.isArray(v) ? v.join(', ') : typeof v === 'object' ? JSON.stringify(v) : String(v);
      return { label: String(r.label || k).slice(0, 60), text: text.slice(0, 300) };
    });
  // Plain text for Asana and email; escaped mrkdwn for Slack. Every value
  // here was typed by whoever booked, so Slack gets slackEscape() (no
  // <!channel> pings, no disguised links).
  const answers = answerPairs.map((a) => `${a.label}: ${a.text}`).join('\n');
  const answersSlack = answerPairs.map((a) => `*${slackEscape(a.label)}:* ${slackEscape(a.text)}`).join('\n');
  const e = slackEscape;

  // ── BOOKING_CREATED — the meaty path ─────────────────────────────────
  if (event.triggerEvent === 'BOOKING_CREATED') {
    const asanaTask = await createLead({
      fullName, email,
      source: 'Cal.com',
      serviceInterest: eventTypeName,
      notes: `Meeting: ${eventTypeName}\nWhen: ${startStr}\n${notes ? `Notes from attendee: ${notes}` : ''}${answers ? `\n${answers}` : ''}`,
      originNotes: cameFrom ? `Where this booking came from\n${cameFrom.split(' · ').join('\n')}` : undefined,
    });

    // Pre-seed prep subtasks so the call doesn't ambush you
    if (asanaTask) {
      await Promise.all([
        addAsanaSubtask(asanaTask.gid, `📋 Pre-call: research ${fullName} / company (15 min before)`),
        addAsanaSubtask(asanaTask.gid, '🎯 Pre-call: skim their website + LinkedIn'),
        addAsanaSubtask(asanaTask.gid, '📞 Run discovery call (45m)'),
        addAsanaSubtask(asanaTask.gid, '✍️ Post-call: send recap email within 2h'),
        addAsanaSubtask(asanaTask.gid, '💬 Post-call: send proposal within 24h'),
        addAsanaSubtask(asanaTask.gid, '🔁 Day 3: follow up if no reply'),
        addAsanaSubtask(asanaTask.gid, '🔁 Day 7: final nudge before "no" close'),
      ]);
    }

    await postToSlack({
      text: `📞 Meeting booked: ${e(fullName)} — ${startStr}`,
      channel: 'leads',
      blocks: [
        { type: 'header', text: { type: 'plain_text', text: '📞 Meeting Booked', emoji: true } },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `*${e(fullName)}*  ·  ${e(email)}\n*When:* ${startStr} (IST)\n*Type:* ${e(eventTypeName)}${cameFrom ? `\n*Came from:* ${e(cameFrom)}` : ''}${notes ? `\n*Notes:* ${e(notes.slice(0, 1500))}` : ''}${answersSlack ? `\n${answersSlack}` : ''}`.slice(0, 2990),
          },
        },
        ...(asanaTask ? [{
          type: 'actions' as const,
          elements: [{ type: 'button' as const, text: { type: 'plain_text' as const, text: 'Open Pipeline Card' }, url: asanaTask.permalink_url, style: 'primary' as const }],
        }] : []),
        { type: 'context', elements: [{ type: 'mrkdwn' as const, text: '✅ Prep checklist pre-seeded in Asana — 15min before, do the research subtask.' }] },
      ],
    });

    await notifyOwner({
      subject: `Call booked: ${fullName}, ${startStr} IST`,
      replyTo: email,
      lines: [
        'New call booked',
        '',
        `Name: ${fullName}`,
        `Email: ${email}`,
        `When: ${startStr} (IST)`,
        `Type: ${eventTypeName}`,
        cameFrom && `Came from: ${cameFrom}`,
        notes && `Notes: ${notes}`,
        answers && `\n${answers}`,
        asanaTask?.permalink_url && `\nAsana: ${asanaTask.permalink_url}`,
      ],
    });

    return NextResponse.json({ ok: true });
  }

  // ── CANCELLED — don't show up to a dead meeting ──────────────────────
  if (event.triggerEvent === 'BOOKING_CANCELLED') {
    // The same card the booking made (or the earlier form card): comment, and
    // due in 7 days for one follow-up that adds something new.
    const followUpOn = new Date(Date.now() + 7 * 86400000).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
    const card = await noteLeadEvent(
      email,
      `Booking cancelled: ${eventTypeName} on ${startStr} (IST).${p.cancellationReason ? `\nReason: ${p.cancellationReason}` : ''}\nOne follow-up on ${followUpOn}, only with something new (a fix spotted on their site, a relevant example). No "just checking in". If nothing new, close it.`,
      followUpOn,
    );
    await postToSlack({
      text: `🚫 Meeting cancelled: ${e(fullName)} (${startStr})`,
      channel: 'leads',
      blocks: [
        { type: 'section', text: { type: 'mrkdwn', text: `🚫 *Cancelled:* ${e(fullName)} — ${startStr}\nOne follow-up in 7 days, only with something new. No "just checking in".${card ? ' Due date set on the card.' : ''}` } },
        ...(card ? [{ type: 'actions' as const, elements: [{ type: 'button' as const, text: { type: 'plain_text' as const, text: 'Open Pipeline Card' }, url: card.permalink_url }] }] : []),
      ],
    });
    return NextResponse.json({ ok: true });
  }

  // ── RESCHEDULED — quietly update Slack ───────────────────────────────
  if (event.triggerEvent === 'BOOKING_RESCHEDULED') {
    await noteLeadEvent(email, `Booking rescheduled: ${eventTypeName}, now ${startStr} (IST).${p.rescheduleReason ? `\nReason: ${p.rescheduleReason}` : ''}`);
    await postToSlack({
      text: `📅 Meeting rescheduled: ${e(fullName)} → ${startStr}`,
      channel: 'leads',
    });
    return NextResponse.json({ ok: true });
  }

  // Unknown event — accept it so Cal.com doesn't retry forever.
  return NextResponse.json({ ok: true, ignored: String(event.triggerEvent ?? '').slice(0, 40) });
}
