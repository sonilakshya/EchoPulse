'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { prefersLowData } from '@/lib/lowData';

/**
 * A muted looping preview that costs nothing until it is near the screen.
 *
 * The niche pages' work rail used to mount every clip (twice, for the
 * marquee) with autoPlay and preload="metadata", so /coaches and /dtc opened
 * 14 to 16 video downloads, about 4 to 5 MB, on a phone before the visitor
 * scrolled at all. Here the src is only attached when the card comes within
 * `rootMargin` of the viewport, playback runs only while it is visible, and a
 * poster frame stands in until then.
 */
export default function LazyLoopVideo({
  src,
  poster,
  width,
  height,
  style,
  className,
  onLoadedMetadata,
}: {
  src: string;
  poster?: string | null;
  width?: number;
  height?: number;
  style?: CSSProperties;
  className?: string;
  onLoadedMetadata?: (el: HTMLVideoElement) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  // The poster is a network request too (one per card, mostly to
  // Cloudinary), so it is attached only when the card comes within ~1.5
  // screens. `scrollMargin` extends that reach inside the rail's own
  // overflow box, so a card about to slide in already has its frame. Where
  // the browser lacks scrollMargin the poster is set straight away, as before.
  useEffect(() => {
    const el = ref.current;
    if (!el || !poster) return;
    const setPoster = () => { if (el.getAttribute('poster') !== poster) el.poster = poster; };
    if (typeof IntersectionObserver === 'undefined' || !('scrollMargin' in IntersectionObserver.prototype)) {
      setPoster();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setPoster(); io.disconnect(); } },
      { rootMargin: '1200px 600px', scrollMargin: '600px' } as IntersectionObserverInit,
    );
    io.observe(el);
    return () => io.disconnect();
  }, [poster]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Data saver or a slow connection: keep the poster, skip the clip.
    if (prefersLowData()) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof IntersectionObserver === 'undefined') {
      el.src = src;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (poster && el.getAttribute('poster') !== poster) el.poster = poster;
          if (!el.getAttribute('src')) {
            el.preload = 'auto';
            el.src = src;
          }
          if (!reduced) el.play().catch(() => { /* autoplay can be refused; the poster stays */ });
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src, poster]);

  return (
    <video
      ref={ref}
      className={className}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      onLoadedMetadata={onLoadedMetadata ? (e) => onLoadedMetadata(e.currentTarget) : undefined}
      style={style}
    />
  );
}
