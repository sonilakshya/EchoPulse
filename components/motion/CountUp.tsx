'use client';

import { useEffect, useRef } from 'react';
import { revealOnce } from '@/lib/revealOnce';

/**
 * A number that counts up once, the first time it scrolls into view.
 *
 * Only for verified, published results (MagicBNB's 5.8 to 4,803 and Whites
 * & Brights' $3,400). Never for prices, offer terms or years.
 *
 * The server HTML holds the final value and so does the accessible name
 * (an sr-only copy). The visible copy is aria-hidden; JavaScript rewrites it
 * only when motion is allowed AND the number starts below the fold, so
 * nobody ever sees the swap to the start value. Reduced motion, no JS, or a
 * number already on screen: the final value, as rendered.
 */
const fmt = (n: number, decimals: number, prefix: string) =>
  prefix + n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export default function CountUp({
  to,
  from = 0,
  prefix = '',
  delay = 0,
  className,
}: {
  to: number;
  from?: number;
  prefix?: string;
  /** ms after the reveal, to stagger two numbers. */
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = fmt(to, Number.isInteger(to) ? 0 : 1, prefix);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    // Below 10 show one decimal (5.8, 6.4 ...), above it whole numbers.
    const show = (n: number) => fmt(n, n < 10 && !Number.isInteger(from) ? 1 : 0, prefix);
    el.textContent = show(from);
    let raf = 0;
    let timer = 0;
    const stop = revealOnce(
      el,
      () => {
        timer = window.setTimeout(() => {
          let t0 = 0;
          const step = (t: number) => {
            if (!t0) t0 = t;
            const p = Math.min(1, (t - t0) / 1100);
            const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
            el.textContent = p === 1 ? final : show(from + (to - from) * e);
            if (p < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        }, delay);
      },
      { inset: '15%' },
    );
    return () => {
      stop();
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      el.textContent = final;
    };
  }, [to, from, prefix, delay, final]);

  return (
    <>
      <span className="sr-only">{final}</span>
      <span ref={ref} className={className ? `u-count ${className}` : 'u-count'} aria-hidden="true">{final}</span>
    </>
  );
}
