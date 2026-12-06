'use client';

import { useEffect, useState } from 'react';
import { AuditIcon, type AuditIconName } from './AuditIcons';

/**
 * The two client islands on /free-audit besides the picker itself.
 *
 * StickyAuditBar: a page-local bar on phones (under 768px) that jumps back to
 * the picker. It is an in-page anchor, so it fires no analytics event of its
 * own (AttributionTracker ignores #audit-form on this page). Shown only while
 * the picker is fully above the viewport and the final band is not in view;
 * hidden while someone is typing in a field and while the picker is in its
 * calendar step. The site-wide MobileStickyCTA stays suppressed here.
 *
 * ChecksIndex: the four-part index beside "What the free audit checks". It
 * marks the part in view with aria-current. The links work without it.
 */

export function StickyAuditBar({ label }: { label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const form = document.getElementById('audit-form');
    const fin = document.getElementById('fa-final');
    if (!form) return;
    let formAbove = false;
    let finalIn = false;
    let typing = false;
    let cal = false;
    const update = () => setShow(formAbove && !finalIn && !typing && !cal);

    const ioForm = new IntersectionObserver(([e]) => {
      formAbove = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    });
    ioForm.observe(form);
    const ioFinal = new IntersectionObserver(([e]) => {
      finalIn = e.isIntersecting;
      update();
    });
    if (fin) ioFinal.observe(fin);

    const isField = (t: EventTarget | null) =>
      t instanceof HTMLElement && t.matches('input:not([type="radio"]):not([type="checkbox"]), textarea, select');
    const onIn = (e: FocusEvent) => {
      typing = isField(e.target);
      update();
    };
    const onOut = () => {
      window.setTimeout(() => {
        typing = isField(document.activeElement);
        update();
      }, 0);
    };
    document.addEventListener('focusin', onIn);
    document.addEventListener('focusout', onOut);

    const readPhase = () => {
      cal = !!form.querySelector('[data-phase="calendar"]');
      update();
    };
    const mo = new MutationObserver(readPhase);
    mo.observe(form, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-phase'] });
    readPhase();

    return () => {
      ioForm.disconnect();
      ioFinal.disconnect();
      mo.disconnect();
      document.removeEventListener('focusin', onIn);
      document.removeEventListener('focusout', onOut);
    };
  }, []);

  return (
    <a href="#audit-form" className="fa-sticky" data-show={show ? '' : undefined} aria-hidden={!show} tabIndex={show ? 0 : -1}>
      {label}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </a>
  );
}

export function ChecksIndex({ items }: { items: Array<{ id: string; t: string; icon: AuditIconName }> }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const visible = new Map<string, number>();
    // A band across the middle of the screen: the part crossing it is "in view".
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top);
          else visible.delete(e.target.id);
        }
        const first = items.find((i) => visible.has(i.id));
        setCurrent(first ? first.id : null);
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);

  return (
    <ol className="fa-index" aria-label="The four parts">
      {items.map((i, n) => (
        <li key={i.id}>
          <a href={`#${i.id}`} aria-current={current === i.id ? 'true' : undefined}>
            <span className="fa-index-n" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
            <AuditIcon name={i.icon} size={18} />
            {i.t}
          </a>
        </li>
      ))}
    </ol>
  );
}
