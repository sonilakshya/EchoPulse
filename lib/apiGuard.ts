import 'server-only';

import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { HONEYPOT_FIELD } from '@/lib/honeypot';

/**
 * Input guards shared by the public API routes (/api/lead, /api/lead-magnet,
 * /api/onboard, /api/cal-webhook, the test routes). Security audit, 9 Dec 2026.
 *
 * Everything here is stateless, so it behaves the same on Cloudflare Workers,
 * Vercel and `next dev`. Per-IP throttling that actually holds across
 * isolates lives at the edge (Cloudflare Rate Limiting rules); the in-memory
 * limiter in lib/rateLimit.ts is only a best-effort extra layer.
 */

/** JSON reply that is never cached by a CDN or the browser. */
export function jsonNoStore(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

type ReadResult<T> = { ok: true; data: T; raw: string } | { ok: false; res: NextResponse };

/**
 * Read the request body as text, refusing anything over `maxBytes` without
 * buffering more than that (works when Content-Length is missing or lies).
 */
export async function readBodyText(req: Request, maxBytes: number): Promise<{ ok: true; text: string } | { ok: false; res: NextResponse }> {
  const declared = Number(req.headers.get('content-length') ?? '');
  if (Number.isFinite(declared) && declared > maxBytes) {
    return { ok: false, res: jsonNoStore({ ok: false, error: 'payload_too_large' }, 413) };
  }
  if (!req.body) return { ok: true, text: '' };
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => {});
      return { ok: false, res: jsonNoStore({ ok: false, error: 'payload_too_large' }, 413) };
    }
    chunks.push(value);
  }
  const buf = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) { buf.set(c, off); off += c.byteLength; }
  return { ok: true, text: new TextDecoder().decode(buf) };
}

/**
 * Parse a JSON object body: Content-Type must be JSON, size capped, and the
 * top level must be a plain object. Errors are generic (no parser messages).
 */
export async function readJsonObject(req: Request, maxBytes = 32 * 1024): Promise<ReadResult<Record<string, unknown>>> {
  const ct = (req.headers.get('content-type') ?? '').toLowerCase();
  if (!ct.includes('application/json')) {
    return { ok: false, res: jsonNoStore({ ok: false, error: 'unsupported_media_type' }, 415) };
  }
  const body = await readBodyText(req, maxBytes);
  if (!body.ok) return body;
  let parsed: unknown;
  try {
    parsed = JSON.parse(body.text);
  } catch {
    return { ok: false, res: jsonNoStore({ ok: false, error: 'invalid_json' }, 400) };
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, res: jsonNoStore({ ok: false, error: 'invalid_body' }, 400) };
  }
  return { ok: true, data: parsed as Record<string, unknown>, raw: body.text };
}

// C0/C1 control characters except tab and newline, plus bidi overrides and
// zero-width characters that can disguise text in Slack, Asana and email.
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F​-‏‪-‮⁦-⁩﻿]/g;

/** Single-line string: no CR/LF (header injection), no control chars, trimmed, capped. '' for non-strings. */
export function cleanLine(v: unknown, max: number): string {
  if (typeof v !== 'string' && typeof v !== 'number') return '';
  return String(v).replace(CONTROL, '').replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim().slice(0, max);
}

/** Multi-line string: keeps newlines (normalised to \n), drops other control chars, capped. */
export function cleanText(v: unknown, max: number): string {
  if (typeof v !== 'string' && typeof v !== 'number') return '';
  return String(v).replace(/\r\n?/g, '\n').replace(CONTROL, '').replace(/\n{4,}/g, '\n\n\n').trim().slice(0, max);
}

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@(?:[^\s@<>()[\]\\,;:".]+\.)+[^\s@<>()[\]\\,;:".]{2,63}$/;

/** Practical email check: one @, no whitespace/CRLF/angle brackets, a dotted domain, <= 254 chars. */
export function isEmail(v: unknown): v is string {
  return typeof v === 'string' && v.length <= 254 && EMAIL_RE.test(v);
}

/** True when a short field (a name) carries a link, which spammers use to turn confirmations into phishing. */
export function containsLink(v: string): boolean {
  return /(?:[a-z][a-z0-9+.-]*:\/\/|www\.|<|>)/i.test(v);
}

/** True when the hidden honeypot field (lib/honeypot.ts) was filled in. */
export function honeypotTripped(body: Record<string, unknown>): boolean {
  const v = body[HONEYPOT_FIELD];
  return typeof v === 'string' ? v.trim().length > 0 : v !== undefined && v !== null && v !== '';
}

/** Constant-time string comparison (hashes first, so lengths do not leak either). */
export function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash('sha256').update(a).digest();
  const hb = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(ha, hb) && a.length === b.length;
}

/**
 * Gate for the test routes (/api/crm-test, /api/slack-test). In production
 * they answer 404 unless the named env var is set AND the request carries it
 * in the `x-test-token` header (preferred, stays out of access logs) or
 * `?token=`. Returns a 404 response to send, or null when allowed.
 */
export function testRouteGate(req: Request, envName: string): NextResponse | null {
  if (process.env.NODE_ENV !== 'production') return null;
  const expected = process.env[envName];
  const given = req.headers.get('x-test-token') ?? new URL(req.url).searchParams.get('token') ?? '';
  if (!expected || expected.length < 16 || !given || !safeEqual(given, expected)) {
    return new NextResponse('Not Found', { status: 404, headers: { 'Cache-Control': 'no-store', 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  return null;
}
