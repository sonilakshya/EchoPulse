'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from '@/components/IntentLink';
import {
  trackFreeAuditBooked,
  trackFreeAuditFormStart,
  trackFreeAuditStep,
  trackFreeAuditStepView,
  trackFreeAuditSubmit,
} from '@/lib/analytics';
import { getAttribution } from '@/lib/attribution';
import { bookingUrl } from '@/lib/links';
import { isCalBookingSuccess, readCalMessage, toInlineEmbed } from '@/lib/calEmbed';
import { AuditIcon, type AuditIconName } from '@/components/freeAudit/AuditIcons';

/**
 * The /free-audit picker. Six short steps instead of one long form, answered
 * mostly by tapping icon cards:
 *
 *   1 who       single, a tap moves on    Founder, coach, agent, owner, other
 *   2 check     multi, Next               AI search, website, social, automation
 *   3 headache  single, a tap moves on    what bothers them most
 *   4 business  what they sell, where their buyers are (worded by step 1)
 *   5 links     website, social, and the jobs that eat the week (if automation)
 *   6 contact   name and email, then the lead is saved
 *
 * Leaving step 6 posts to /api/lead (source "free_audit") so the request lands
 * in Asana, Slack and the owner's inbox like every lead, then the Cal.com
 * calendar opens inline with name, email and a notes summary prefilled. When
 * Cal.com reports the booking, the card turns into a confirmation.
 *
 * If saving the lead fails or hangs, the visitor still gets the calendar and
 * the answers ride along in the booking notes. We just do not claim they were
 * saved. Same rule as the plan intake modal.
 *
 * Accessibility: each step is a <form> with a real heading that takes focus
 * when the step changes. Single-choice steps are native radio groups (arrow
 * keys move, Enter or Next continues); multi-choice steps are native
 * checkboxes. A pointer tap on a single-choice card moves on by itself (even
 * when it was already picked); keyboard selection never skips a step.
 */

type Opt = { v: string; label: string; sub?: string; icon: AuditIconName };

const WHO: Opt[] = [
  { v: 'Founder', label: 'Founder', sub: 'You run a company and sell a product or service', icon: 'founder' },
  { v: 'Business coach or consultant', label: 'Business coach or consultant', sub: 'You sell your expertise, one to one or in groups', icon: 'coach' },
  { v: 'Real estate agent', label: 'Real estate agent', sub: 'You help people buy and sell homes', icon: 'home' },
  { v: 'Business owner', label: 'Business owner', sub: 'You run a local or service business', icon: 'store' },
  { v: 'Something else', label: 'Something else', sub: 'Tell us on the next steps', icon: 'more' },
];

const CHECK: Opt[] = [
  { v: 'AI search', label: 'AI search', sub: 'What ChatGPT, Perplexity, Gemini and Google say, and who they name instead', icon: 'ai' },
  { v: 'Website', label: 'Your website', sub: 'How it reads, loads and books on a phone', icon: 'site' },
  { v: 'Social', label: 'Your social', sub: 'Your profiles, recent posts and the link to the next step', icon: 'social' },
  { v: 'Automation', label: 'What to automate', sub: 'Admin and follow ups that could run on their own', icon: 'auto' },
];

const HEADACHE: Opt[] = [
  { v: 'AI tools name someone else', label: 'AI tools name someone else', sub: 'Buyers ask ChatGPT and a competitor comes up', icon: 'names' },
  { v: 'People find me but do not book', label: 'People find me but do not book', sub: 'Visits or views, but few calls, enquiries or sales', icon: 'funnel' },
  { v: 'My social goes nowhere', label: 'My social goes nowhere', sub: 'Posting, but no replies or buyers from it', icon: 'flat' },
  { v: 'Admin eats my week', label: 'Admin eats my week', sub: 'The same emails, texts and reminders, by hand', icon: 'admin' },
  { v: 'Not sure, I want a second opinion', label: 'Not sure, I want a second opinion', sub: 'A fresh look at everything', icon: 'eye' },
];

const WEEK: Opt[] = [
  { v: 'Replying to enquiries', label: 'Replying to enquiries', icon: 'mail' },
  { v: 'Following up with leads', label: 'Following up with leads', icon: 'followup' },
  { v: 'Booking and reminders', label: 'Booking and reminders', icon: 'calendar' },
  { v: 'Asking for reviews', label: 'Asking for reviews', icon: 'star' },
  { v: 'Invoices and payments', label: 'Invoices and payments', icon: 'receipt' },
  { v: 'Posting content', label: 'Posting content', icon: 'phone' },
];

/** Short forms for the Cal.com notes, which have to fit in 500 characters. */
const WEEK_SHORT: Record<string, string> = {
  'Replying to enquiries': 'enquiries',
  'Following up with leads': 'follow ups',
  'Booking and reminders': 'booking',
  'Asking for reviews': 'reviews',
  'Invoices and payments': 'invoices',
  'Posting content': 'posting',
};

/** How each check reads in a sentence ("Lakshya will check AI search, your website..."). */
const CHECK_PHRASE: Record<string, string> = {
  'AI search': 'AI search',
  Website: 'your website',
  Social: 'your social',
  Automation: 'what you could automate',
};

const AREA_CHIPS = ['One city or area', 'A few cities', 'My whole country', 'US, UK and Canada'];

type Copy = { q: string; sells: string; area: string };
const BY_WHO: Record<string, Copy> = {
  Founder: { q: 'What do you sell, and where are your buyers?', sells: 'Payroll software for clinics', area: 'US and UK, or London' },
  'Business coach or consultant': { q: 'Who do you coach, and where are they?', sells: 'Leadership coaching for new managers', area: 'US and UK, or London' },
  'Real estate agent': { q: 'Which area do you sell in?', sells: 'Homes for first-time buyers', area: 'Mississauga, or north Austin' },
  'Business owner': { q: 'What do you do, and which town or area?', sells: 'Kitchen remodels, HVAC repair', area: 'Columbus, Ohio' },
  'Something else': { q: 'What do you sell, and where are your buyers?', sells: 'In a few words', area: 'US and UK, or London' },
};

const STEPS = ['who', 'check', 'headache', 'business', 'links', 'contact'] as const;
type StepKey = (typeof STEPS)[number];

// Same shape as the server check (isEmail in lib/apiGuard.ts), so an address
// the API would refuse (a@b.c, a trailing comma or dot) gets the inline
// message here instead of the generic 'did not go through' error.
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@(?:[^\s@<>()[\]\\,;:".]+\.)+[^\s@<>()[\]\\,;:".]{2,}$/;
/** Cal.com shows the notes in a small field. */
const NOTES_MAX = 500;
/** How long a tapped card stays highlighted before the next step slides in. */
const ADVANCE_MS = 250;
/** Tallest the calendar frame grows before it scrolls inside. */
const FRAME_MAX = 820;

type Answers = {
  who: string;
  check: string[];
  headache: string;
  sells: string;
  area: string;
  website: string;
  social: string;
  social2: string;
  week: string[];
  weekOther: string;
  name: string;
  email: string;
};
type FieldKey = 'check' | 'who' | 'headache' | 'sells' | 'area' | 'website' | 'name' | 'email';
type TextKey = 'sells' | 'area' | 'website' | 'social' | 'social2' | 'weekOther' | 'name' | 'email';

const EMPTY: Answers = {
  who: '',
  check: ['AI search', 'Website', 'Social'],
  headache: '',
  sells: '',
  area: '',
  website: '',
  social: '',
  social2: '',
  week: [],
  weekOther: '',
  name: '',
  email: '',
};

function clip(s: string, n: number) {
  const t = s.trim();
  return t.length > n ? `${t.slice(0, n - 3).trimEnd()}...` : t;
}

/** "a", "a and b", "a, b and c" */
function listJoin(xs: string[]) {
  if (xs.length < 2) return xs.join('');
  return `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
}

/** Cal.com's booking message carries the start time on most plans; show it in the visitor's own time zone. */
function formatStart(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return null;
  try {
    const day = d.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
    const time = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
    return `${day} at ${time}`;
  } catch {
    return null;
  }
}

export default function FreeAuditForm() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [a, setA] = useState<Answers>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [stepKey, setStepKey] = useState<StepKey>('who');
  const [addedAuto, setAddedAuto] = useState(false);
  const [phase, setPhase] = useState<'steps' | 'calendar' | 'booked'>('steps');
  /** Presentation only: which way the step transition slides. */
  const [dir, setDir] = useState<'fwd' | 'back'>('fwd');
  const [sending, setSending] = useState(false);
  const [saved, setSaved] = useState<boolean | null>(null);
  const [calUrl, setCalUrl] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  const [frameHeight, setFrameHeight] = useState<number | null>(null);
  const [bookedAt, setBookedAt] = useState<string | null>(null);
  const started = useRef(false);
  const moved = useRef(false);
  const advancing = useRef(false);
  const seen = useRef<Set<string>>(new Set());
  const origin = useRef<{ from: string; post: string }>({ from: 'direct', post: '' });
  const cardRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);

  const index = STEPS.indexOf(stepKey);
  const total = STEPS.length;
  const copy = BY_WHO[a.who] ?? BY_WHO['Something else'];
  const wantsAuto = a.check.includes('Automation');

  // Which button and which post sent the visitor (?from=&post=). Read once.
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      origin.current = {
        from: (q.get('from') || 'direct').replace(/[^a-z0-9_]/gi, '').slice(0, 40) || 'direct',
        post: (q.get('post') || '').replace(/[^a-z0-9-]/gi, '').slice(0, 100),
      };
    } catch { /* keep the defaults */ }
  }, []);

  // One view event per step per page view, so drop-off per step is visible.
  // Step 1 is on screen for everyone who loads the page, so it counts from the first touch (start()).
  useEffect(() => {
    if (phase !== 'steps' || index === 0 || seen.current.has(stepKey)) return;
    seen.current.add(stepKey);
    trackFreeAuditStepView(stepKey, index + 1, origin.current.from);
  }, [stepKey, index, phase]);

  // Move focus to the new step's heading, but never on the first render.
  useEffect(() => {
    if (!moved.current) return;
    headRef.current?.focus({ preventScroll: true });
    const top = cardRef.current?.getBoundingClientRect().top ?? 0;
    // Under the fixed site header (about 90px) counts as hidden too; scroll-margin-top keeps it clear.
    if (top < 90) cardRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }, [stepKey, phase]);

  useEffect(() => {
    if (phase !== 'calendar' || loaded) return;
    const t = window.setTimeout(() => setSlow(true), 4000);
    return () => window.clearTimeout(t);
  }, [phase, loaded]);

  // Cal.com's inline embed: answer its handshake, grow to its height, and
  // switch to the confirmation when it reports a booking. booking_confirmed is
  // counted site-wide by AnalyticsProvider from the same message.
  useEffect(() => {
    if (phase !== 'calendar') return;
    const onMessage = (e: MessageEvent) => {
      const frame = frameRef.current;
      if (!frame || e.source !== frame.contentWindow) return;
      const m = readCalMessage(e);
      if (!m) return;
      if (m.type === '__iframeReady') {
        frame.contentWindow?.postMessage({ originator: 'CAL', method: 'parentKnowsIframeReady' }, e.origin);
      }
      if (m.type === '__dimensionChanged') {
        const h = Number(m.data?.iframeHeight);
        // Grow to fit, up to a cap: a long day of slots would otherwise stretch the page by thousands of pixels.
        if (Number.isFinite(h) && h > 300) setFrameHeight(Math.min(Math.ceil(h), FRAME_MAX));
      }
      if (isCalBookingSuccess(m)) {
        const d = (m.data ?? {}) as Record<string, unknown>;
        const booking = (d.booking ?? {}) as Record<string, unknown>;
        setBookedAt(formatStart(d.startTime ?? booking.startTime ?? d.date));
        trackFreeAuditBooked(origin.current.from);
        moved.current = true;
        setPhase('booked');
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [phase]);

  const start = () => {
    if (started.current) return;
    started.current = true;
    trackFreeAuditFormStart(origin.current.from);
    if (!seen.current.has('who')) {
      seen.current.add('who');
      trackFreeAuditStepView('who', 1, origin.current.from);
    }
  };

  const go = (k: StepKey) => {
    moved.current = true;
    setErrors({});
    setStepKey(k);
  };

  /** Side effects of leaving a step, then the next step. `n` is the answers as they stand after this step. */
  const complete = (k: StepKey, answer: string, n: Answers = a) => {
    trackFreeAuditStep(k, STEPS.indexOf(k) + 1, answer, origin.current.from);
    let next = n;
    if (k === 'headache' && next.headache === 'Admin eats my week' && !next.check.includes('Automation')) {
      next = { ...next, check: [...next.check, 'Automation'] };
      setAddedAuto(true);
    }
    if (k === 'headache' && next.who === 'Real estate agent' && !next.sells.trim()) {
      next = { ...next, sells: 'Residential real estate' };
    }
    setA(next);
    const nk = STEPS[STEPS.indexOf(k) + 1];
    setDir('fwd');
    if (nk) go(nk);
  };

  const back = () => {
    const k = STEPS[index - 1];
    setDir('back');
    if (k) go(k);
  };

  const pickSingle = (field: 'who' | 'headache', v: string) => {
    start();
    setA((p) => ({ ...p, [field]: v }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  /** A pointer tap on a single-choice card moves on by itself. Keyboard users press Next or Enter. */
  const advanceFrom = (field: 'who' | 'headache', v: string) => {
    if (advancing.current) return;
    advancing.current = true;
    start();
    const n = { ...a, [field]: v };
    setA(n);
    window.setTimeout(() => {
      advancing.current = false;
      complete(field, v, n);
    }, ADVANCE_MS);
  };

  const toggle = (field: 'check' | 'week', v: string) => {
    start();
    setA((p) => {
      const has = p[field].includes(v);
      return { ...p, [field]: has ? p[field].filter((x) => x !== v) : [...p[field], v] };
    });
    if (field === 'check') {
      setAddedAuto(false);
      if (errors.check) setErrors((e) => ({ ...e, check: undefined }));
    }
  };

  const setText = (k: TextKey, e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    start();
    setA((p) => ({ ...p, [k]: v }));
    if (errors[k as FieldKey]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const focusFirst = (keys: FieldKey[], found: Partial<Record<FieldKey, string>>) => {
    const bad = keys.find((k) => found[k]);
    if (bad) document.getElementById(id(bad))?.focus();
    return !!bad;
  };

  const onStepSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (advancing.current) return;
    if (stepKey === 'who' || stepKey === 'headache') {
      if (!a[stepKey]) {
        setErrors({ [stepKey]: 'Pick the closest one.' });
        return;
      }
      complete(stepKey, a[stepKey]);
      return;
    }
    if (stepKey === 'check') {
      if (!a.check.length) {
        setErrors({ check: 'Pick at least one.' });
        return;
      }
      complete('check', a.check.join(', '));
      return;
    }
    if (stepKey === 'business') {
      const found: Partial<Record<FieldKey, string>> = {};
      if (!a.sells.trim()) found.sells = 'Say what you sell, in a few words.';
      if (!a.area.trim()) found.area = 'Say where your buyers are, even roughly.';
      setErrors(found);
      if (focusFirst(['sells', 'area'], found)) return;
      complete('business', 'filled');
      return;
    }
    if (stepKey === 'links') {
      const found: Partial<Record<FieldKey, string>> = {};
      if (!a.website.trim()) found.website = 'Add your website, or your Google or main social link.';
      setErrors(found);
      if (focusFirst(['website'], found)) return;
      complete('links', wantsAuto && a.week.length ? a.week.join(', ') : 'filled');
      return;
    }
    void submit();
  };

  const submit = async () => {
    if (sending) return;
    const found: Partial<Record<FieldKey, string>> = {};
    if (!a.name.trim()) found.name = 'Add your name.';
    if (!EMAIL_RE.test(a.email.trim())) found.email = 'Add an email we can send the report to.';
    setErrors(found);
    if (focusFirst(['name', 'email'], found)) return;

    const weekLong = wantsAuto ? [...a.week, a.weekOther.trim()].filter(Boolean).join(', ') : '';
    const weekShort = wantsAuto
      ? [a.week.map((w) => WEEK_SHORT[w] ?? w).join(', '), a.weekOther.trim()].filter(Boolean).join('; ')
      : '';
    const socials = [a.social.trim(), a.social2.trim()].filter(Boolean);
    const checkShort = a.check.map((c) => (c === 'AI search' ? c : c.toLowerCase())).join(', ');

    const lines = [
      `Who: ${a.who || 'not given'}`,
      `Check: ${checkShort}`,
      a.headache && `Headache: ${a.headache}`,
      `Sells: ${clip(a.sells, 120)}`,
      `Buyers in: ${clip(a.area, 80)}`,
      `Website: ${clip(a.website, 120)}`,
      socials[0] && `Social: ${clip(socials[0], 100)}`,
      socials[1] && `Also: ${clip(socials[1], 100)}`,
    ].filter(Boolean) as string[];
    const via = `${origin.current.from}${origin.current.post ? ` on /blog/${origin.current.post}` : ''}`;

    const payload = {
      fullName: a.name.trim(),
      email: a.email.trim(),
      source: 'free_audit',
      serviceInterest: `Free audit (${a.check.join(', ')})`,
      company: clip(a.sells, 120),
      notes: [
        'Free audit request. Report due 2 business days after the call.',
        ...lines,
        weekLong && `Takes most of the week: ${clip(weekLong, 300)}`,
        `Clicked: ${via}`,
      ]
        .filter(Boolean)
        .join('\n'),
      attribution: getAttribution(),
    };

    setSending(true);
    let ok = false;
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 8000);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });
      const json = res.ok ? await res.json().catch(() => null) : null;
      ok = !!json?.ok;
    } catch {
      ok = false;
    } finally {
      window.clearTimeout(timer);
    }

    setSaved(ok);
    trackFreeAuditStep('contact', total, 'submitted', origin.current.from);
    trackFreeAuditSubmit(ok, origin.current.from);
    let notes = ['Free audit', ...lines, weekShort && `Week: ${clip(weekShort, 160)}`].filter(Boolean).join('\n');
    if (notes.length > NOTES_MAX) notes = `${notes.slice(0, NOTES_MAX - 3).trimEnd()}...`;
    setCalUrl(
      toInlineEmbed(
        bookingUrl({
          location: 'free_audit',
          embed: true,
          prefill: { name: payload.fullName, email: payload.email, notes },
        }),
      ),
    );
    setLoaded(false);
    setSlow(false);
    setFrameHeight(null);
    setSending(false);
    moved.current = true;
    setPhase('calendar');
  };

  const firstName = a.name.trim().split(/\s+/)[0] || '';
  const arrow = (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
  const backIcon = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );

  if (phase === 'booked') {
    const checks = a.check;
    return (
      <div className="fa-card" ref={cardRef} data-phase="booked">
        <div className="fa-step2 fa-booked">
          <span className="fa-ico fa-ico-lg"><AuditIcon name="booked" size={26} /></span>
          <h3 className="fa-h" ref={headRef} tabIndex={-1}>You are booked{firstName ? `, ${firstName}` : ''}.</h3>
          <p className="fa-body">
            {bookedAt ? <>Your call with Lakshya is on {bookedAt}. </> : <>Your call with Lakshya is booked. </>}
            The invite is in {a.email.trim() || 'your inbox'}.
          </p>
          <p className="fa-body fa-strong">Before the call, Lakshya will:</p>
          <ul className="fa-list">
            {checks.includes('AI search') && (
              <li>
                Ask ChatGPT, Perplexity, Gemini and Google AI Overviews what your buyers ask, for {clip(a.sells, 80) || 'what you sell'} in{' '}
                {clip(a.area, 60) || 'your area'}
              </li>
            )}
            {(checks.includes('Website') || checks.includes('Social')) && <li>Read your website and profiles on a phone</li>}
            {checks.includes('Automation') && <li>Look at the jobs that take most of your week</li>}
          </ul>
          <p className="fa-body">After the call, your written report arrives within 2 business days.</p>
          <p className="fa-body fa-strong">While you wait</p>
          <div className="fa-links">
            <Link href="/blog/how-to-get-cited-by-chatgpt" className="fa-back">Read how AI tools choose who to name</Link>
            <Link href="/case-studies/magicbnb-seo-aeo" className="fa-back">See what the work did for MagicBNB</Link>
          </div>
          <p className="fa-fine">Need to change the time? Use the link in your invite.</p>
        </div>
        <style>{styles}</style>
      </div>
    );
  }

  if (phase === 'calendar') {
    return (
      <div className="fa-card" ref={cardRef} data-phase="calendar">
        <div className="fa-progress">
          <div className="fa-progress-row">
            <span className="fa-count">Last step: pick a time</span>
          </div>
          <span className="fa-bar" aria-hidden="true">
            {STEPS.map((k) => <span key={k} className="is-on" />)}
          </span>
        </div>
        <div className="fa-step2">
          <h3 className="fa-h" ref={headRef} tabIndex={-1}>Pick a time with Lakshya</h3>
          <div className="fa-status" role="status">
            <span>
              {saved
                ? `Your answers are saved${firstName ? `, ${firstName}` : ''}. One step left: pick a time for your 15-minute call below. Lakshya runs your searches before the call, and your written report arrives within 2 business days of it.`
                : 'We could not save your answers on our side just now. They are in the booking notes below, so pick a time and nothing is lost.'}
            </span>
            <button
              type="button"
              className="fa-back"
              onClick={() => {
                moved.current = true;
                setStepKey('contact');
                setPhase('steps');
              }}
            >
              Change answers
            </button>
          </div>
          <div className="fa-cal" style={frameHeight ? { height: frameHeight } : undefined}>
            {!loaded && (
              <div className="fa-cal-wait" role="status">
                <span>Loading the calendar</span>
                {slow && (
                  <a href={calUrl} data-track-location="free_audit_new_tab" data-no-modal target="_blank" rel="noopener noreferrer">
                    Taking a while? Open the calendar in a new tab
                  </a>
                )}
              </div>
            )}
            {calUrl && (
              <iframe
                ref={frameRef}
                title="Pick a time for your free audit with Lakshya Soni"
                src={calUrl}
                onLoad={() => setLoaded(true)}
                style={{ opacity: loaded ? 1 : 0 }}
                allow="autoplay; fullscreen; clipboard-write"
                loading="eager"
              />
            )}
          </div>
          {calUrl && (
            <p className="fa-cal-alt">
              <a href={calUrl} className="fa-cal-alt-link" data-track-location="free_audit_calendar_tab" data-no-modal target="_blank" rel="noopener noreferrer">
                Calendar not showing? Pick a time in a new tab
              </a>
            </p>
          )}
        </div>
        <style>{styles}</style>
      </div>
    );
  }

  const summaryChecks = a.check.map((c) => CHECK_PHRASE[c] ?? c);

  const QUESTIONS: Record<StepKey, { h: string; sub?: string }> = {
    who: { h: 'Which one sounds like you?' },
    check: { h: 'What should Lakshya check?', sub: 'Pick as many as you like. AI search is where most people start.' },
    headache: { h: 'What bothers you most right now?', sub: 'This tells Lakshya where to look first.' },
    business: { h: copy.q, sub: addedAuto ? 'We added What to automate for you.' : undefined },
    links: { h: 'Where should Lakshya look?' },
    contact: { h: 'Where should the report go?' },
  };
  const q = QUESTIONS[stepKey];

  return (
    <div className="fa-card" ref={cardRef} data-phase="steps">
      {stepKey === 'who' && (
        <div className="fa-head">
          <p className="fa-title">Get your free audit</p>
          <p className="fa-title-sub">Six short steps tell Lakshya where to look. Then book your 15 minutes.</p>
        </div>
      )}
      <div className="fa-progress">
        <div className="fa-progress-row">
          <span className="fa-count">Step {index + 1} of {total}</span>
          {index > 0 && (
            <button type="button" className="fa-backlink" onClick={back}>
              {backIcon}
              Back
            </button>
          )}
        </div>
        <span className="fa-bar" aria-hidden="true">
          {STEPS.map((k, i) => <span key={k} className={i <= index ? 'is-on' : undefined} />)}
        </span>
      </div>

      <form key={stepKey} className="fa-step" data-dir={dir} onSubmit={onStepSubmit} noValidate>
        <h3 className="fa-h" id={id('h')} ref={headRef} tabIndex={-1}>{q.h}</h3>
        {q.sub && <p className="fa-sub">{q.sub}</p>}

        {stepKey === 'who' && (
          <Cards name={id('who')} labelledBy={id('h')} describedBy={errors.who ? id('who-err') : undefined} opts={WHO} value={a.who} onPick={(v) => pickSingle('who', v)} onTap={(v) => advanceFrom('who', v)} />
        )}
        {stepKey === 'headache' && (
          <Cards name={id('headache')} labelledBy={id('h')} describedBy={errors.headache ? id('headache-err') : undefined} opts={HEADACHE} value={a.headache} onPick={(v) => pickSingle('headache', v)} onTap={(v) => advanceFrom('headache', v)} />
        )}
        {(stepKey === 'who' || stepKey === 'headache') && errors[stepKey] && (
          <p className="fa-err" id={id(`${stepKey}-err`)} role="alert">{errors[stepKey]}</p>
        )}
        {stepKey === 'check' && (
          <>
            <Ticks labelledBy={id('h')} opts={CHECK} values={a.check} onToggle={(v) => toggle('check', v)} />
            {errors.check && <p className="fa-err" role="alert">{errors.check}</p>}
          </>
        )}
        {stepKey === 'business' && (
          <div className="fa-fields">
            <Field id={id('sells')} label="What you sell" error={errors.sells}>
              <input id={id('sells')} placeholder={copy.sells} value={a.sells} onChange={(e) => setText('sells', e)} aria-invalid={!!errors.sells || undefined} aria-describedby={errors.sells ? `${id('sells')}-err` : undefined} />
            </Field>
            <Field id={id('area')} label="Where your buyers are" error={errors.area}>
              <input id={id('area')} placeholder={copy.area} value={a.area} onChange={(e) => setText('area', e)} aria-invalid={!!errors.area || undefined} aria-describedby={errors.area ? `${id('area')}-err` : undefined} />
            </Field>
            <div className="fa-chips" role="group" aria-label="Quick answers for where your buyers are">
              {AREA_CHIPS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`fa-chip${a.area === c ? ' is-on' : ''}`}
                  aria-pressed={a.area === c}
                  onClick={() => {
                    start();
                    setA((p) => ({ ...p, area: c }));
                    setErrors((p) => ({ ...p, area: undefined }));
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            <p className="fa-hint">Lakshya uses these exact words when asking the AI tools, so write them the way a buyer would.</p>
          </div>
        )}
        {stepKey === 'links' && (
          <div className="fa-fields">
            <Field id={id('website')} label="Your website" error={errors.website} hint="No site, or a brokerage page? Paste your Google Business Profile or main social link.">
              <input id={id('website')} inputMode="url" autoComplete="url" placeholder="yourbusiness.com" value={a.website} onChange={(e) => setText('website', e)} aria-invalid={!!errors.website || undefined} aria-describedby={errors.website ? `${id('website')}-err` : `${id('website')}-hint`} />
            </Field>
            <Field id={id('social')} label={<>Main social profile <span className="fa-optl">(optional)</span></>}>
              <input id={id('social')} inputMode="url" placeholder="instagram.com/you or linkedin.com/in/you" value={a.social} onChange={(e) => setText('social', e)} />
            </Field>
            <Field id={id('social2')} label={<>Another profile <span className="fa-optl">(optional)</span></>}>
              <input id={id('social2')} inputMode="url" placeholder="Your Google Business Profile, YouTube or TikTok" value={a.social2} onChange={(e) => setText('social2', e)} />
            </Field>
            {wantsAuto && (
              <div className="fa-fields">
                <p className="fa-group" id={id('week')}>What takes most of your week? <span className="fa-optl">(optional)</span></p>
                <Ticks labelledBy={id('week')} opts={WEEK} values={a.week} small onToggle={(v) => toggle('week', v)} />
                <Field id={id('weekOther')} label="Anything else?">
                  <input id={id('weekOther')} placeholder="Copying details from email into my spreadsheet" value={a.weekOther} onChange={(e) => setText('weekOther', e)} />
                </Field>
              </div>
            )}
          </div>
        )}
        {stepKey === 'contact' && (
          <div className="fa-fields">
            <Field id={id('name')} label="Your name" error={errors.name}>
              <input id={id('name')} autoComplete="name" value={a.name} onChange={(e) => setText('name', e)} aria-invalid={!!errors.name || undefined} aria-describedby={errors.name ? `${id('name')}-err` : undefined} />
            </Field>
            <Field id={id('email')} label="Email for the report" error={errors.email}>
              <input id={id('email')} type="email" autoComplete="email" inputMode="email" value={a.email} onChange={(e) => setText('email', e)} aria-invalid={!!errors.email || undefined} aria-describedby={errors.email ? `${id('email')}-err` : undefined} />
            </Field>
            {summaryChecks.length > 0 && (
              <p className="fa-summary">
                Lakshya will check {listJoin(summaryChecks)} for {clip(a.sells, 80) || 'what you sell'} in {clip(a.area, 60) || 'your area'}.
              </p>
            )}
          </div>
        )}

        <div className="fa-nav">
          {stepKey === 'contact' ? (
            <button type="submit" className="fa-btn fa-btn-wide" disabled={sending}>
              {sending ? 'One moment' : 'Pick a time with Lakshya'}
              {!sending && arrow}
            </button>
          ) : (
            <button type="submit" className={`fa-btn${stepKey === 'who' || stepKey === 'headache' ? ' fa-btn-quiet' : ''}`}>
              Next
              {arrow}
            </button>
          )}
        </div>
        {stepKey === 'who' && <p className="fa-fine">Lakshya runs the searches before the call. You keep the report either way.</p>}
        {stepKey === 'links' && <p className="fa-fine">We never ask for logins or passwords.</p>}
        {stepKey === 'contact' && (
          <p className="fa-fine">Free. The live walkthrough and the written report are yours to keep, whether or not you work with us.</p>
        )}
      </form>
      <style>{styles}</style>
    </div>
  );
}

function Cards({
  name,
  labelledBy,
  describedBy,
  opts,
  value,
  onPick,
  onTap,
}: {
  name: string;
  labelledBy: string;
  describedBy?: string;
  opts: Opt[];
  value: string;
  onPick: (v: string) => void;
  onTap: (v: string) => void;
}) {
  return (
    <div className="fa-grid" role="radiogroup" aria-labelledby={labelledBy} aria-describedby={describedBy}>
      {opts.map((o) => {
        const on = value === o.v;
        return (
          <label
            key={o.v}
            className={`fa-opt${on ? ' is-on' : ''}`}
            onClick={(e) => {
              // detail is 0 for keyboard-driven clicks (arrow keys, Space), so those never skip ahead.
              if (e.detail > 0) onTap(o.v);
            }}
          >
            <input type="radio" name={name} value={o.v} checked={on} onChange={() => onPick(o.v)} />
            <span className="fa-ico"><AuditIcon name={o.icon} size={24} /></span>
            <span className="fa-txt">
              <span className="fa-opt-t">{o.label}</span>
              {o.sub && <span className="fa-opt-s">{o.sub}</span>}
            </span>
          </label>
        );
      })}
    </div>
  );
}

function Ticks({
  labelledBy,
  opts,
  values,
  small = false,
  onToggle,
}: {
  labelledBy: string;
  opts: Opt[];
  values: string[];
  small?: boolean;
  onToggle: (v: string) => void;
}) {
  return (
    <div className={`fa-grid${small ? ' fa-grid-sm' : ''}`} role="group" aria-labelledby={labelledBy}>
      {opts.map((o) => {
        const on = values.includes(o.v);
        return (
          <label key={o.v} className={`fa-opt fa-multi${on ? ' is-on' : ''}${small ? ' fa-opt-sm' : ''}`}>
            <input type="checkbox" value={o.v} checked={on} onChange={() => onToggle(o.v)} />
            <span className="fa-tick" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            </span>
            <span className="fa-ico"><AuditIcon name={o.icon} size={small ? 20 : 24} /></span>
            <span className="fa-txt">
              <span className="fa-opt-t">{o.label}</span>
              {o.sub && <span className="fa-opt-s">{o.sub}</span>}
            </span>
          </label>
        );
      })}
    </div>
  );
}

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: React.ReactNode;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="fa-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && <p className="fa-hint" id={`${id}-hint`}>{hint}</p>}
      {error && <p className="fa-err" id={`${id}-err`}>{error}</p>}
    </div>
  );
}

const styles = `
  .fa-card { display: flex; flex-direction: column; background: #0C0C0B; color: #F2EEE7; border-radius: 24px; padding: 30px 32px; box-shadow: 0 30px 70px rgba(12,12,11,0.18); font-family: Inter, sans-serif; min-width: 0; scroll-margin-top: 96px; }
  .fa-head { margin-bottom: 20px; }
  .fa-title { margin: 0; font-size: 30px; font-weight: 900; letter-spacing: -0.03em; line-height: 1.1; color: #F2EEE7; }
  .fa-title-sub { margin: 8px 0 0; font-size: 16px; line-height: 1.5; color: rgba(242,238,231,0.7); }
  .fa-progress { display: flex; flex-direction: column; gap: 10px; margin-bottom: 22px; }
  .fa-progress-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 24px; }
  .fa-backlink { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; margin: -10px -10px -10px 0; padding: 0 10px; border: 0; border-radius: 10px; background: transparent; color: #F2EEE7; font: 700 14px Inter, sans-serif; cursor: pointer; }
  .fa-backlink:hover { background: rgba(242,238,231,0.08); }
  .fa-count { flex-shrink: 0; font-size: 14px; font-weight: 700; color: rgba(242,238,231,0.72); font-variant-numeric: tabular-nums; }
  .fa-bar { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
  /* Progress: each segment is a track with an orange layer that scales in
     from the left (transform only), so the fill reads as progress. */
  .fa-bar > span { position: relative; display: block; height: 6px; border-radius: 99px; background: rgba(242,238,231,0.14); overflow: hidden; }
  .fa-bar > span::after { content: ''; position: absolute; inset: 0; border-radius: inherit; background: #E8541A; transform: scaleX(0); transform-origin: left center; transition: transform .3s cubic-bezier(.16,1,.3,1); }
  .fa-bar > span.is-on::after { transform: scaleX(1); }
  /* A step slides in from the side it came from: forward from the right, Back from the left. */
  .fa-step { flex: 1 0 auto; display: flex; flex-direction: column; gap: 14px; min-width: 0; }
  @media (prefers-reduced-motion: no-preference) {
    .fa-step .fa-h, .fa-step .fa-sub, .fa-step .fa-opt { animation: fa-in-f .24s cubic-bezier(.2,.8,.2,1) both; }
    .fa-step[data-dir="back"] .fa-h, .fa-step[data-dir="back"] .fa-sub, .fa-step[data-dir="back"] .fa-opt { animation-name: fa-in-b; }
    .fa-step .fa-opt:nth-child(1) { animation-delay: 30ms; }
    .fa-step .fa-opt:nth-child(2) { animation-delay: 60ms; }
    .fa-step .fa-opt:nth-child(3) { animation-delay: 90ms; }
    .fa-step .fa-opt:nth-child(4) { animation-delay: 120ms; }
    .fa-step .fa-opt:nth-child(n+5) { animation-delay: 150ms; }
    /* Tap feedback: a quick press, filling the short pause before a tap moves on. */
    .fa-opt { transition: border-color .15s, background .15s, transform .18s cubic-bezier(.16,1,.3,1); }
    .fa-opt:active { transform: scale(.98); transition-duration: .12s; }
  }
  @keyframes fa-in-f { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: none; } }
  @keyframes fa-in-b { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: none; } }
  .fa-h { margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.2; color: #F2EEE7; outline: none; }
  .fa-sub { margin: -8px 0 0; font-size: 15px; line-height: 1.5; color: rgba(242,238,231,0.7); }
  .fa-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .fa-opt { position: relative; display: flex; flex-direction: row; align-items: flex-start; gap: 14px; min-height: 64px; padding: 16px; border-radius: 16px; border: 1.5px solid rgba(242,238,231,0.16); background: rgba(255,255,255,0.04); cursor: pointer; user-select: none; touch-action: manipulation; transition: border-color .15s, background .15s; }
  .fa-opt input { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
  .fa-ico { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; width: 36px; height: 36px; border-radius: 10px; background: #F2EEE7; color: #0C0C0B; transition: background .15s, color .15s; }
  .fa-ico-lg { width: 52px; height: 52px; border-radius: 14px; }
  .fa-txt { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
  .fa-opt-t { font-size: 15.5px; font-weight: 800; line-height: 1.25; color: #F2EEE7; }
  .fa-opt-s { font-size: 14px; line-height: 1.4; color: rgba(242,238,231,0.72); text-wrap: pretty; }
  /* An odd last option (step 1 and step 3 have five) becomes one slim full-width row, so the grid reads 2 + 2 + 1 with no hole. */
  .fa-grid > .fa-opt:last-child:nth-child(odd) { grid-column: 1 / -1; flex-direction: row; align-items: center; gap: 14px; padding-top: 12px; padding-bottom: 12px; }
  .fa-grid > .fa-opt:last-child:nth-child(odd) .fa-txt { flex-direction: row; flex-wrap: wrap; align-items: baseline; column-gap: 10px; }
  .fa-multi { padding-right: 44px; }
  .fa-opt.is-on { border-color: #E8541A; background: rgba(232,84,26,0.12); }
  .fa-opt.is-on .fa-ico { background: #E8541A; color: #fff; }
  .fa-opt:has(input:focus-visible) { outline: 3px solid #E8541A; outline-offset: 2px; }
  .fa-tick { position: absolute; top: 14px; right: 14px; width: 22px; height: 22px; border-radius: 7px; border: 1.5px solid rgba(242,238,231,0.3); display: inline-flex; align-items: center; justify-content: center; color: transparent; transition: background .15s, border-color .15s, color .15s; }
  .fa-opt.is-on .fa-tick { background: #E8541A; border-color: #E8541A; color: #fff; }
  .fa-grid-sm .fa-opt-sm { flex-direction: row; align-items: center; gap: 12px; padding: 10px 44px 10px 10px; min-height: 56px; }
  .fa-grid-sm .fa-opt-sm .fa-ico { width: 34px; height: 34px; border-radius: 10px; }
  .fa-grid-sm .fa-opt-sm .fa-opt-t { font-size: 14px; font-weight: 700; }
  .fa-grid-sm .fa-opt-sm .fa-tick { top: 50%; transform: translateY(-50%); }
  @media (hover: hover) and (pointer: fine) {
    .fa-opt:hover { border-color: rgba(242,238,231,0.4); background: rgba(255,255,255,0.07); }
    .fa-opt.is-on:hover { border-color: #E8541A; }
  }
  .fa-fields { display: flex; flex-direction: column; gap: 16px; }
  .fa-field { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  .fa-field label, .fa-group { margin: 0; font-size: 14px; font-weight: 700; color: #F2EEE7; }
  .fa-optl { font-weight: 500; color: rgba(242,238,231,0.55); }
  .fa-field input {
    width: 100%; box-sizing: border-box; min-height: 52px; padding: 12px 14px; font: 400 16px/1.4 Inter, sans-serif;
    color: #F2EEE7; background: rgba(255,255,255,0.06); border: 1px solid rgba(242,238,231,0.22); border-radius: 12px; transition: border-color .15s, background .15s;
  }
  .fa-field input:hover { border-color: rgba(242,238,231,0.42); }
  .fa-field input:focus { background: rgba(255,255,255,0.09); }
  .fa-field input::placeholder { color: rgba(242,238,231,0.4); }
  .fa-field [aria-invalid="true"] { border-color: #FF8A5C; }
  .fa-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: -6px; }
  .fa-chip { min-height: 44px; padding: 0 14px; border-radius: 999px; border: 1px solid rgba(242,238,231,0.26); background: transparent; color: #F2EEE7; font: 600 13.5px Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
  .fa-chip:hover { border-color: rgba(242,238,231,0.6); }
  .fa-chip.is-on { border-color: #E8541A; background: rgba(232,84,26,0.14); }
  .fa-hint { margin: 0; font-size: 13px; line-height: 1.45; color: rgba(242,238,231,0.6); }
  .fa-err { margin: 0; font-size: 13px; line-height: 1.45; color: #FF9F7A; font-weight: 600; }
  .fa-summary { margin: 0; padding: 12px 14px; border-radius: 12px; background: rgba(242,238,231,0.06); border-left: 3px solid #E8541A; font-size: 14.5px; line-height: 1.5; color: rgba(242,238,231,0.88); overflow-wrap: anywhere; }
  .fa-nav { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-top: auto; padding-top: 8px; }
  .fa-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 0 26px; border: 0; border-radius: 999px; background: #E8541A; color: #fff; font: 700 16px/1 Inter, sans-serif; cursor: pointer; touch-action: manipulation; transition: background .15s, opacity .15s; }
  .fa-btn:hover { background: #D14812; }
  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    .fa-btn { transition: background .15s, opacity .15s, transform .2s cubic-bezier(.16,1,.3,1); }
    .fa-btn:not(:disabled):hover { transform: translateY(-2px); }
    .fa-btn svg { transition: transform .2s cubic-bezier(.16,1,.3,1); }
    .fa-btn:not(:disabled):hover svg { transform: translateX(3px); }
  }
  .fa-btn:disabled { opacity: .55; cursor: not-allowed; }
  .fa-btn-quiet { background: transparent; color: #F2EEE7; border: 1px solid rgba(242,238,231,0.2); min-height: 44px; padding: 0 16px; font-size: 15px; }
  .fa-btn-quiet:hover { background: rgba(242,238,231,0.08); }
  .fa-btn-wide { width: 100%; }
  .fa-back { display: inline-flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 16px; border-radius: 999px; background: transparent; color: #F2EEE7; border: 1px solid rgba(242,238,231,0.28); font: 700 14px Inter, sans-serif; cursor: pointer; text-decoration: none; }
  .fa-back:hover { border-color: rgba(242,238,231,0.6); }
  .fa-fine { margin: 0; font-size: 13px; line-height: 1.5; color: rgba(242,238,231,0.6); }
  .fa-field input:focus-visible, .fa-btn:focus-visible, .fa-back:focus-visible, .fa-backlink:focus-visible, .fa-chip:focus-visible, .fa-card a:focus-visible { outline: 3px solid #E8541A; outline-offset: 2px; }
  .fa-step2 { display: flex; flex-direction: column; gap: 16px; }
  .fa-status { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; font-size: 15px; line-height: 1.5; color: rgba(242,238,231,0.82); }
  .fa-cal { position: relative; height: 700px; border-radius: 12px; overflow: hidden; background: #F2EEE7; }
  .fa-cal iframe { width: 100%; height: 100%; border: 0; display: block; color-scheme: light; transition: opacity .3s ease; }
  .fa-cal-wait { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; color: #0C0C0B; font-size: 15px; font-weight: 600; text-align: center; padding: 24px; }
  .fa-cal-wait a { color: #0C0C0B; text-decoration: underline; text-underline-offset: 3px; min-height: 44px; display: inline-flex; align-items: center; }
  .fa-cal-alt { margin: 0; text-align: center; }
  .fa-cal-alt-link { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 8px; color: #F2EEE7; font-size: 15px; font-weight: 700; text-decoration: underline; text-decoration-color: #E8541A; text-underline-offset: 4px; overflow-wrap: anywhere; }
  .fa-booked { gap: 12px; }
  .fa-body { margin: 0; font-size: 15.5px; line-height: 1.55; color: rgba(242,238,231,0.85); overflow-wrap: anywhere; }
  .fa-strong { font-weight: 800; color: #F2EEE7; margin-top: 4px; }
  .fa-list { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; font-size: 15px; line-height: 1.5; color: rgba(242,238,231,0.85); }
  .fa-list li::marker { color: #E8541A; }
  .fa-links { display: flex; flex-wrap: wrap; gap: 10px; }
  @media (max-width: 640px) {
    .fa-card { padding: 22px 18px; border-radius: 20px; }
    .fa-head { margin-bottom: 14px; }
    .fa-title { font-size: 24px; }
    .fa-title-sub { font-size: 15px; margin-top: 6px; }
    .fa-progress { margin-bottom: 14px; }
    .fa-h { font-size: 21px; }
    .fa-grid { grid-template-columns: minmax(0, 1fr); gap: 8px; }
    .fa-opt { flex-direction: row; align-items: center; gap: 14px; padding: 14px; }
    .fa-grid > .fa-opt:last-child:nth-child(odd) { padding: 14px; }
    .fa-grid > .fa-opt:last-child:nth-child(odd) .fa-txt { flex-direction: column; }
    .fa-multi { padding-right: 46px; }
    .fa-multi .fa-tick { top: 50%; transform: translateY(-50%); }
    .fa-opt-s { font-size: 14px; }
    .fa-btn { padding: 0 20px; }
    .fa-cal { margin: 0 -6px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .fa-step, .fa-step * { animation: none; }
    .fa-bar > span::after, .fa-opt, .fa-cal iframe { transition: none; }
  }
`;
