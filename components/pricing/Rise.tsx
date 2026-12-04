import type { CSSProperties, ReactNode } from 'react';

/**
 * Scroll rise for a block on /pricing. Server component, CSS only.
 *
 * The block is rendered visible in the server HTML. The rise is a CSS
 * scroll-driven animation (see `.ppg-rise` in app/pricing/pricing.css) that
 * only runs when the browser supports `animation-timeline: view()` and the
 * visitor has not asked for reduced motion. Everywhere else, including
 * without JavaScript, the block simply shows. Nothing waits on hydration and
 * no inline opacity is ever written into the HTML.
 *
 * The rise animates the `translate` property, so a hover lift on `transform`
 * (plan cards) still works after the animation has filled.
 *
 * `index` staggers blocks that enter the viewport together (cards in a row).
 */
const TAGS = { div: 'div', article: 'article', li: 'li' } as const;

export default function Rise({
  as = 'div',
  className,
  id,
  index = 0,
  labelledBy,
  children,
}: {
  as?: keyof typeof TAGS;
  className?: string;
  id?: string;
  index?: number;
  labelledBy?: string;
  children: ReactNode;
}) {
  const Tag = TAGS[as];
  const style = index ? ({ '--ppg-i': index } as CSSProperties) : undefined;
  return (
    <Tag className={className ? `ppg-rise ${className}` : 'ppg-rise'} id={id} aria-labelledby={labelledBy} style={style}>
      {children}
    </Tag>
  );
}
