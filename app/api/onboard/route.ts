import { addAsanaSubtask, createAsanaTask } from '@/lib/asana';
import { postToSlack, slackEscape } from '@/lib/slack';
import { rateLimit } from '@/lib/rateLimit';
import { cleanLine, cleanText, containsLink, honeypotTripped, isEmail, jsonNoStore, readJsonObject } from '@/lib/apiGuard';

/**
 * Kickoff-brief submission endpoint.
 *
 * Fires when the client fills out the /onboard form after checkout. It:
 *   1. Creates a new "Kickoff Brief — {clientName}" task in Asana
 *      → Profile Cards · Active Clients
 *   2. Adds the brief answers as subtasks (one per question) so the
 *      production team sees a clean checklist
 *   3. Pings Slack #ops so the team knows the brief is in
 *
 * Required body fields:  fullName, email
 * All other fields are stored as subtasks if present.
 */
/**
 * The brief questions this route accepts (the fields of app/onboard/
 * OnboardingClient.tsx) and the longest answer kept for each. Anything else
 * in the body is ignored, so a caller cannot write arbitrary keys into Asana.
 */
const ANSWER_FIELDS = {
  niche: 300,
  icp: 1000,
  tone: 500,
  goals: 1500,
  brandAssets: 600,
  references: 800,
  handles: 600,
  notes: 3000,
} as const;
type AnswerKey = keyof typeof ANSWER_FIELDS;

export async function POST(req: Request) {
  // Public, unauthenticated form: best-effort throttle here, the real limit
  // is the Cloudflare Rate Limiting rule on /api/* (Dec 2026 audit).
  if (!rateLimit(req, 'onboard', 5, 60_000)) {
    return jsonNoStore({ ok: false, error: 'Too many submissions. Please wait a minute and try again.' }, 429);
  }
  try {
    const read = await readJsonObject(req, 32 * 1024);
    if (!read.ok) return read.res;
    const body = read.data;
    if (honeypotTripped(body)) return jsonNoStore({ ok: true });

    const fullName = cleanLine(body.fullName, 120);
    const email = cleanLine(body.email, 254);
    if (!fullName || !email) {
      return jsonNoStore({ ok: false, error: 'fullName and email are required' }, 400);
    }
    if (!isEmail(email) || containsLink(fullName)) {
      return jsonNoStore({ ok: false, error: 'Please check your name and email.' }, 400);
    }
    const answers = {} as Record<AnswerKey, string>;
    for (const [k, max] of Object.entries(ANSWER_FIELDS) as Array<[AnswerKey, number]>) {
      answers[k] = cleanText(body[k], max);
    }

    const briefNotes = [
      `Brief from: ${fullName}  (${email})`,
      '',
      ...Object.entries(answers)
        .filter(([, v]) => v.length > 0)
        .map(([k, v]) => `${k}: ${v}`),
    ].join('\n');

    // 1. New task in Profile Cards · Active Clients
    const card = await createAsanaTask({
      projectId: process.env.ASANA_PROFILE_PROJECT_GID!,
      sectionId: process.env.ASANA_SEC_PROFILE_ACTIVE,
      name: `Kickoff Brief — ${fullName}`,
      notes: briefNotes,
    });

    // 2. One subtask per answered field so the team has a clean checklist
    if (card) {
      const subtasks = [
        answers.niche ? `🎯 Niche / industry: ${answers.niche}` : null,
        answers.icp ? `👥 ICP / target audience: ${answers.icp}` : null,
        answers.tone ? `🗣️ Tone of voice: ${answers.tone}` : null,
        answers.goals ? `📈 30-day goals: ${answers.goals}` : null,
        answers.brandAssets ? `🎨 Brand assets: ${answers.brandAssets}` : null,
        answers.references ? `🔗 Reference accounts: ${answers.references}` : null,
        answers.handles ? `📱 Their handles: ${answers.handles}` : null,
        answers.notes ? `📝 Anything else: ${answers.notes}` : null,
      ].filter(Boolean) as string[];

      await Promise.all(subtasks.map((t) => addAsanaSubtask(card.gid, t)));
    }

    // 3. Slack ping — to #ops so production sees brief is in
    await postToSlack({
      text: `📋 Kickoff brief received from ${slackEscape(fullName)}`,
      channel: 'ops',
      blocks: [
        { type: 'header', text: { type: 'plain_text', text: '📋 Kickoff Brief Received', emoji: true } },
        { type: 'section', text: { type: 'mrkdwn', text: `*From:* ${slackEscape(fullName)}\n*Email:* ${slackEscape(email)}\n\nProduction can start. Full brief is in the Asana subtasks.` } },
        ...(card ? [{
          type: 'actions' as const,
          elements: [{ type: 'button' as const, text: { type: 'plain_text' as const, text: 'Open Brief in Asana' }, url: card.permalink_url, style: 'primary' as const }],
        }] : []),
      ],
    });

    // The Asana link is internal (clients cannot open it), so it is not returned.
    return jsonNoStore({ ok: true });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[/api/onboard] failed:', err instanceof Error ? err.message : 'unknown error');
    return jsonNoStore({ ok: false, error: 'Something went wrong. Please try again or email us.' }, 500);
  }
}
