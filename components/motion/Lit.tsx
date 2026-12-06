'use client';

import { useEffect, useRef } from 'react';
import { revealOnce } from '@/lib/revealOnce';

/**
 * Marks a block for a one-time, CSS-driven entrance with stagger.
 *
 * The server HTML carries no attribute, so it always shows the final state
 * (no JavaScript, no animation, nothing hidden). On mount, and only when
 * motion is allowed and the block starts below the fold, this adds
 * `data-armed` (CSS hides the children that will animate); when the block
 * reaches the viewport (lib/revealOnce, which also catches fast scrolls and
 * anchor jumps) it adds `data-lit` and CSS transitions them in. Children set
 * their own order with a `--i` custom property.
 *
 * Also the IntersectionObserver fallback for the scroll-linked step lines:
 * their CSS keys off the same two attributes where `animation-timeline` is
 * not supported.
 */
export default function Lit({
  as: Tag = 'div',
  className,
  id,
  inset = '12%',
  children,
  style,
  ...rest
}: {
  as?: 'div' | 'ol' | 'ul' | 'section' | 'figure';
  className?: string;
  id?: string;
  inset?: `${number}%` | number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.setAttribute('data-armed', '');
    const stop = revealOnce(el, () => el.setAttribute('data-lit', ''), { inset });
    return () => {
      stop();
      el.removeAttribute('data-armed');
      el.removeAttribute('data-lit');
    };
  }, [inset]);
  const T = Tag as React.ElementType;
  return (
    <T ref={ref} className={className} id={id} style={style} {...rest}>
      {children}
    </T>
  );
}
