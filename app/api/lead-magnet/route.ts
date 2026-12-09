/**
 * Lead-magnet endpoint.
 *
 * Posts each signup (email + source) to the Slack leads channel.
 * TODO: replace the body of POST() with a real ESP integration:
 *   • MailerLite: https://developers.mailerlite.com (POST /subscribers)
 *   • ConvertKit: https://developer.convertkit.com (POST /forms/:id/subscribe)
 *   • Beehiiv:   https://developers.beehiiv.com (POST /publications/:id/subscriptions)
 *
 * Add the API key to .env.local under MAILERLITE_API_KEY (or equivalent),
 * then uncomment one of the integration blocks below.
 */

import { NextRequest } from 'next/server';
import { postToSlack, slackEscape } from '@/lib/slack';
import { rateLimit } from '@/lib/rateLimit';
import { cleanLine, honeypotTripped, isEmail, jsonNoStore, readJsonObject } from '@/lib/apiGuard';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  // Best-effort per-isolate throttle; the real limit is the Cloudflare
  // Rate Limiting rule on /api/* (see the Dec 2026 security audit).
  if (!rateLimit(req, 'lead-magnet', 6, 60_000)) {
    return jsonNoStore({ ok: false, error: 'too_many_requests' }, 429);
  }
  const read = await readJsonObject(req, 8 * 1024);
  if (!read.ok) return read.res;
  if (honeypotTripped(read.data)) return jsonNoStore({ ok: true });

  const email = cleanLine(read.data.email, 254);
  const source = cleanLine(read.data.source, 80) || 'unknown';

  if (!isEmail(email)) {
    return jsonNoStore({ ok: false, error: 'invalid_email' }, 400);
  }

  // Production builds strip console.log (next.config.ts), so the old stub
  // dropped every signup. Post each one to the Slack leads channel instead.
  const delivered = await postToSlack({
    channel: 'leads',
    text: `New email signup: ${slackEscape(email)} (source: ${slackEscape(source)})`,
  });
  if (!delivered) {
    console.error('[lead-magnet] Slack delivery failed', { source });
  }

  // ── ESP INTEGRATION (uncomment + fill when ready) ────────────
  // const apiKey = process.env.MAILERLITE_API_KEY;
  // if (apiKey) {
  //   await fetch('https://connect.mailerlite.com/api/subscribers', {
  //     method: 'POST',
  //     headers: {
  //       'Authorization': `Bearer ${apiKey}`,
  //       'Content-Type': 'application/json',
  //     },
  //     body: JSON.stringify({
  //       email,
  //       fields: { source },
  //       groups: ['linkedin_playbook'],
  //     }),
  //   });
  // }
  // ──────────────────────────────────────────────────────────────

  return jsonNoStore({ ok: true });
}
