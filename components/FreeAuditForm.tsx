'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { trackFreeAuditFormStart, trackFreeAuditSubmit } from '@/lib/analytics';
import { getAttribution } from '@/lib/attribution';
import { bookingUrl } from '@/lib/links';

/**
 * The /free-audit form. Two steps in one card:
 *   1. A few questions, posted to /api/lead (source "free_audit") so the
 *      request lands in Asana, Slack and the owner's inbox like every lead.
 *   2. The Cal.com calendar inline, with name, email and the answers
 *      prefilled into the booking notes, so Lakshya can run the searches and
 *      read the site before the call.
 *
 * If saving the lead fails or hangs, the visitor still gets the calendar and
 * the answers ride along in the booking notes. We just do not claim they were
 * saved. Same rule as the plan intake modal.
 */

const WHO = ['Founder', 'Coach or consultant', 'Real estate agent', 'Business owner', 'Something else'] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Cal.com shows the notes in a small field. */
const NOTES_MAX = 500;

type Answers = {
  name: string;
  email: string;
  website: string;
  sells: string;
  area: string;
  who: string;
  social: string;
  week: string;
};
type ErrorKey = 'name' | 'email' | 'website' | 'sells' | 'area' | 'who';

const EMPTY: Answers = { name: '', email: '', website: '', sells: '', area: '', who: '', social: '', week: '' };

function clip(s: string, n: number) {
  const t = s.trim();
  return t.length > n ? `${t.slice(0, n - 3).trimEnd()}...` : t;
}

export default function FreeAuditForm() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [a, setA] = useState<Answers>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [step, setStep] = useState<1 | 2>(1);
  const [sending, setSending] = useState(false);
  const [saved, setSaved] = useState<boolean | null>(null);
  const [calUrl, setCalUrl] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  const started = useRef(false);
  const origin = useRef<{ from: string; post: string }>({ from: 'direct', post: '' });
  const cardRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (step !== 2 || loaded) return;
    const t = window.setTimeout(() => setSlow(true), 4000);
    return () => window.clearTimeout(t);
  }, [step, loaded]);

  const set = (k: keyof Answers) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = e.target.value;
    setA((prev) => ({ ...prev, [k]: v }));
    if (errors[k as ErrorKey]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const onFirstTouch = () => {
    if (started.current) return;
    started.current = true;
    trackFreeAuditFormStart(origin.current.from);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const found: Partial<Record<ErrorKey, string>> = {};
    if (!a.name.trim()) found.name = 'Add your name.';
    if (!EMAIL_RE.test(a.email.trim())) found.email = 'Add an email we can send the report to.';
    if (!a.website.trim()) found.website = 'Add your website, or your Google Business Profile or main social link.';
    if (!a.sells.trim()) found.sells = 'Say what you sell, in a few words.';
    if (!a.area.trim()) found.area = 'Say where your buyers are.';
    if (!a.who) found.who = 'Pick the closest one.';
    setErrors(found);
    const firstBad = (['name', 'email', 'website', 'sells', 'area', 'who'] as ErrorKey[]).find((k) => found[k]);
    if (firstBad) {
      document.getElementById(firstBad === 'who' ? id('who-0') : id(firstBad))?.focus();
      return;
    }

    const lines = [
      `Website: ${clip(a.website, 160)}`,
      `Sells: ${clip(a.sells, 160)}`,
      `Buyers in: ${clip(a.area, 80)}`,
      `Who: ${a.who}`,
      a.social.trim() && `Social: ${clip(a.social, 160)}`,
      a.week.trim() && `Takes most of the week: ${clip(a.week, 300)}`,
    ].filter(Boolean) as string[];
    const via = `${origin.current.from}${origin.current.post ? ` on /blog/${origin.current.post}` : ''}`;

    const payload = {
      fullName: a.name.trim(),
      email: a.email.trim(),
      source: 'free_audit',
      serviceInterest: 'Free audit (AI search, website, social, automation)',
      company: clip(a.sells, 120),
      notes: ['Free audit request. Report due 2 business days after the call.', ...lines, `Clicked: ${via}`].join('\n'),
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
    trackFreeAuditSubmit(ok, origin.current.from);
    let notes = ['Free audit', ...lines].join('\n');
    if (notes.length > NOTES_MAX) notes = `${notes.slice(0, NOTES_MAX - 3).trimEnd()}...`;
    setCalUrl(
      bookingUrl({
        location: 'free_audit',
        embed: true,
        prefill: { name: payload.fullName, email: payload.email, notes },
      }),
    );
    setLoaded(false);
    setSlow(false);
    setSending(false);
    setStep(2);
    window.setTimeout(() => cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
  };

  return (
    <div className="fa-card" ref={cardRef} tabIndex={-1} aria-live="polite">
      {step === 1 ? (
        <form onSubmit={submit} noValidate onFocus={onFirstTouch} className="fa-form">
          <div className="fa-top">
            <p className="fa-title">Tell us about the business</p>
            <p className="fa-sub">Two minutes. Then you pick a time for the walkthrough.</p>
          </div>

          <div className="fa-row">
            <Field id={id('name')} label="Your name" error={errors.name}>
              <input id={id('name')} autoComplete="name" value={a.name} onChange={set('name')} aria-invalid={!!errors.name || undefined} aria-describedby={errors.name ? `${id('name')}-err` : undefined} />
            </Field>
            <Field id={id('email')} label="Email for the report" error={errors.email}>
              <input id={id('email')} type="email" autoComplete="email" inputMode="email" value={a.email} onChange={set('email')} aria-invalid={!!errors.email || undefined} aria-describedby={errors.email ? `${id('email')}-err` : undefined} />
            </Field>
          </div>

          <Field id={id('website')} label="Website" error={errors.website} hint="No site yet? Paste your Google Business Profile or main social link.">
            <input id={id('website')} inputMode="url" autoComplete="url" placeholder="yourbusiness.com" value={a.website} onChange={set('website')} aria-invalid={!!errors.website || undefined} aria-describedby={errors.website ? `${id('website')}-err` : `${id('website')}-hint`} />
          </Field>

          <div className="fa-row">
            <Field id={id('sells')} label="What you sell" error={errors.sells}>
              <input id={id('sells')} placeholder="Kitchen remodels, B2B onboarding software" value={a.sells} onChange={set('sells')} aria-invalid={!!errors.sells || undefined} aria-describedby={errors.sells ? `${id('sells')}-err` : undefined} />
            </Field>
            <Field id={id('area')} label="Where your buyers are" error={errors.area}>
              <input id={id('area')} placeholder="Austin, or US and UK" value={a.area} onChange={set('area')} aria-invalid={!!errors.area || undefined} aria-describedby={errors.area ? `${id('area')}-err` : undefined} />
            </Field>
          </div>

          <fieldset className="fa-chips" aria-invalid={!!errors.who || undefined} aria-describedby={errors.who ? `${id('who')}-err` : undefined}>
            <legend>You are a</legend>
            <div>
              {WHO.map((w, i) => (
                <label key={w} className={`fa-chip${a.who === w ? ' is-on' : ''}`}>
                  <input
                    id={id(`who-${i}`)}
                    type="radio"
                    name={id('who')}
                    checked={a.who === w}
                    onChange={() => {
                      setA((prev) => ({ ...prev, who: w }));
                      if (errors.who) setErrors((prev) => ({ ...prev, who: undefined }));
                    }}
                  />
                  {w}
                </label>
              ))}
            </div>
            {errors.who && <p className="fa-err" id={`${id('who')}-err`}>{errors.who}</p>}
          </fieldset>

          <Field id={id('social')} label={<>Main social profile <span className="fa-opt">(optional)</span></>}>
            <input id={id('social')} inputMode="url" placeholder="linkedin.com/in/you or instagram.com/you" value={a.social} onChange={set('social')} />
          </Field>

          <Field id={id('week')} label={<>What takes most of your week? <span className="fa-opt">(optional, for automation ideas)</span></>}>
            <textarea id={id('week')} rows={3} placeholder="Answering the same enquiry emails, chasing reviews, posting" value={a.week} onChange={set('week')} />
          </Field>

          <button type="submit" className="fa-btn" disabled={sending}>
            {sending ? 'One moment' : 'Pick a time for my audit'}
            {!sending && (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            )}
          </button>
          <p className="fa-fine">Free. The written report is yours to keep, whether or not you work with us.</p>
        </form>
      ) : (
        <div className="fa-step2">
          <div className="fa-status" role="status">
            <span>
              {saved
                ? 'Got it. Now pick a time below, and Lakshya will run your audit before the call.'
                : 'We could not save your answers on our side just now. They are in the booking notes below, so pick a time and nothing is lost.'}
            </span>
            <button type="button" className="fa-back" onClick={() => setStep(1)}>Change answers</button>
          </div>
          <div className="fa-cal">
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
                title="Pick a time for your free audit · EchoPulse"
                src={calUrl}
                onLoad={() => setLoaded(true)}
                style={{ opacity: loaded ? 1 : 0 }}
                allow="autoplay; fullscreen; clipboard-write"
                loading="eager"
              />
            )}
          </div>
        </div>
      )}
      <style>{styles}</style>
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
  .fa-card { background: #0C0C0B; color: #F2EEE7; border-radius: 16px; padding: 32px; box-shadow: 0 24px 64px rgba(12,12,11,0.16); font-family: Inter, sans-serif; min-width: 0; scroll-margin-top: 96px; outline: none; }
  .fa-form { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
  .fa-top { margin-bottom: 4px; }
  .fa-title { margin: 0; font-size: 22px; font-weight: 900; letter-spacing: -0.02em; line-height: 1.2; }
  .fa-sub { margin: 6px 0 0; font-size: 15px; line-height: 1.5; color: rgba(242,238,231,0.66); }
  .fa-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; align-items: start; }
  .fa-field { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  .fa-field label, .fa-chips legend { font-size: 14px; font-weight: 700; color: #F2EEE7; }
  .fa-opt { font-weight: 500; color: rgba(242,238,231,0.55); }
  .fa-field input, .fa-field textarea {
    width: 100%; box-sizing: border-box; min-height: 48px; padding: 12px 14px; font: 400 16px/1.4 Inter, sans-serif;
    color: #F2EEE7; background: rgba(255,255,255,0.06); border: 1px solid rgba(242,238,231,0.22); border-radius: 12px; transition: border-color .15s, background .15s;
  }
  .fa-field textarea { resize: vertical; }
  .fa-field input:hover, .fa-field textarea:hover { border-color: rgba(242,238,231,0.42); }
  .fa-field input:focus, .fa-field textarea:focus { background: rgba(255,255,255,0.09); }
  .fa-field input::placeholder, .fa-field textarea::placeholder { color: rgba(242,238,231,0.4); }
  .fa-field [aria-invalid="true"], .fa-chips[aria-invalid="true"] .fa-chip { border-color: #FF8A5C; }
  .fa-hint { margin: 0; font-size: 13px; line-height: 1.45; color: rgba(242,238,231,0.55); }
  .fa-err { margin: 0; font-size: 13px; line-height: 1.45; color: #FF9F7A; font-weight: 600; }
  .fa-chips { border: 0; padding: 0; margin: 0; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
  .fa-chips legend { padding: 0; margin-bottom: 8px; }
  .fa-chips > div { display: flex; flex-wrap: wrap; gap: 8px; }
  .fa-chip { position: relative; display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid rgba(242,238,231,0.24); font-size: 14.5px; font-weight: 600; cursor: pointer; user-select: none; transition: background .15s, border-color .15s, color .15s; }
  .fa-chip input { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
  .fa-chip.is-on { background: #F2EEE7; color: #0C0C0B; border-color: #F2EEE7; }
  .fa-chip:has(input:focus-visible) { outline: 3px solid #E8541A; outline-offset: 2px; }
  .fa-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; width: 100%; min-height: 56px; margin-top: 4px; padding: 0 24px; border: 0; border-radius: 999px; background: #E8541A; color: #fff; font: 700 16px/1 Inter, sans-serif; cursor: pointer; touch-action: manipulation; transition: background .15s; }
  .fa-btn:hover { background: #D14812; }
  .fa-btn:disabled { opacity: .7; cursor: wait; }
  .fa-fine { margin: 0; font-size: 13px; line-height: 1.5; color: rgba(242,238,231,0.55); text-align: center; }
  .fa-field input:focus-visible, .fa-field textarea:focus-visible, .fa-btn:focus-visible, .fa-back:focus-visible, .fa-card a:focus-visible { outline: 3px solid #E8541A; outline-offset: 2px; }
  .fa-step2 { display: flex; flex-direction: column; gap: 16px; }
  .fa-status { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; font-size: 15px; line-height: 1.5; }
  .fa-back { min-height: 44px; padding: 0 16px; border-radius: 999px; background: transparent; color: #F2EEE7; border: 1px solid rgba(242,238,231,0.28); font: 700 14px Inter, sans-serif; cursor: pointer; }
  .fa-cal { position: relative; height: 680px; border-radius: 12px; overflow: hidden; background: #F2EEE7; }
  .fa-cal iframe { width: 100%; height: 100%; border: 0; display: block; color-scheme: light; transition: opacity .3s ease; }
  .fa-cal-wait { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; color: #0C0C0B; font-size: 15px; font-weight: 600; text-align: center; padding: 24px; }
  .fa-cal-wait a { color: #0C0C0B; text-decoration: underline; text-underline-offset: 3px; min-height: 44px; display: inline-flex; align-items: center; }
  @media (max-width: 640px) {
    .fa-card { padding: 24px 20px; }
    .fa-row { grid-template-columns: minmax(0, 1fr); }
    .fa-cal { height: 720px; margin: 0 -8px; }
  }
  @media (prefers-reduced-motion: reduce) { .fa-cal iframe { transition: none; } }
`;
