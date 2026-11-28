'use client';

import { useSyncExternalStore } from 'react';
import { useRevealOnce } from '@/lib/revealOnce';

const noopSubscribe = () => () => {};
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Reveal — lightweight scroll-in wrapper for the ICP pages.
 *
 * Fades + lifts its children once, when they scroll into view, via a single
 * IntersectionObserver (no framer-motion dependency per node, so it stays cheap
 * across a long page). Respects prefers-reduced-motion: those users get the
 * content immediately with no transform. This is the ONLY client bit in the
 * otherwise server-rendered sections, so the copy is always in the raw HTML.
 */
export default function Reveal({
  children,
  delay = 0,
  as: Tag = 'div',
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  as?: 'div' | 'section' | 'li' | 'span';
  className?: string;
  style?: React.CSSProperties;
}) {
  // Shared trigger (lib/revealOnce): also reveals anything a fast scroll or an
  // anchor jump carried past, which a bare IntersectionObserver never reports.
  // A bottom inset, not a ratio: a ratio can never be reached by a block
  // taller than a few viewports, which left long lists invisible on phones.
  const [ref, seen] = useRevealOnce<HTMLElement>({ inset: '8%' });
  // Read during render (server snapshot: false), so reduced-motion visitors
  // get the content immediately without a state update inside an effect.
  const reduced = useSyncExternalStore(noopSubscribe, reducedMotion, () => false);
  const shown = seen || reduced;

  const T = Tag as React.ElementType;
  return (
    <T
      ref={ref}
      data-reveal=""
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown || reduced ? 'none' : 'translateY(16px)',
        transition: reduced ? 'none' : `opacity 0.5s ease ${delay}s, transform 0.5s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        willChange: shown ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </T>
  );
}
