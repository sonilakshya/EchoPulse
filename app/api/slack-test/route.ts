import { NextResponse } from 'next/server';
import { testRouteGate } from '@/lib/apiGuard';
import { postToSlack, buildOrderMessage, buildLeadMessage } from '@/lib/slack';

/**
 * Local test endpoint for the Slack integration.
 *
 *   curl http://localhost:3000/api/slack-test           → simple text
 *   curl http://localhost:3000/api/slack-test?type=order
 *   curl http://localhost:3000/api/slack-test?type=lead
 *
 * Remove this route before deploying to production.
 */
export async function GET(req: Request) {
  // ── Production gate ──────────────────────────────────────────────
  // Writes to Slack/Asana on every call. In production this answers a plain
  // 404 unless SLACK_TEST_TOKEN is set (16+ chars) and the request sends it in the
  // `x-test-token` header (or ?token=), compared in constant time. With the
  // env var unset (the normal state) the route does not exist in prod.
  const blocked = testRouteGate(req, 'SLACK_TEST_TOKEN');
  if (blocked) return blocked;

  const url = new URL(req.url);
  const type = url.searchParams.get('type');

  if (!process.env.SLACK_WEBHOOK_URL) {
    return NextResponse.json(
      { ok: false, error: 'SLACK_WEBHOOK_URL not set in .env.local' },
      { status: 500 },
    );
  }

  let opts;
  if (type === 'order') {
    opts = buildOrderMessage({
      fullName: 'Test Client',
      email: 'test@example.com',
      phone: '+91 9XXXX XXXXX',
      service: 'Reels',
      tier: 'Signature',
      total: '₹4,999',
      fileLink: 'https://drive.google.com/test',
    });
  } else if (type === 'lead') {
    opts = buildLeadMessage({
      fullName: 'Test Lead',
      email: 'lead@example.com',
      source: 'Cal.com booking',
      notes: 'Wants help with LinkedIn content for a B2B SaaS',
    });
  } else {
    opts = { text: ':rocket: EchoPulse Slack integration is live — this is a test message.' };
  }

  const ok = await postToSlack(opts);
  return NextResponse.json({ ok, posted: opts });
}
