'use client';

import {
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react';
import { useGSAP } from '@gsap/react';
import {
  gsap,
  EASE,
  DURATION,
  prefersReducedMotion,
  toWords,
} from '@/lib/motion';

/**
 * A headline that reveals by sliding its words up out of overflow-hidden
 * boxes. Nothing fades in place, nothing scales, nothing bounces — the words
 * arrive from below with weight.
 *
 * Two implementations, deliberately:
 *
 *  - `onMount` headlines (the hero, interior page headers) animate in **CSS**.
 *    They are the Largest Contentful Paint element, and a JS-driven reveal
 *    cannot start until GSAP has hydrated — which pushed mobile LCP to 3.5s.
 *    A CSS animation starts at first paint instead.
 *  - Scroll-triggered headlines use GSAP, because they need ScrollTrigger.
 *
 * Under reduced motion both collapse to a single 200ms opacity fade.
 */

type MaskTextProps = {
  children: string;
  as?: ElementType;
  className?: string;
  /** Play immediately on mount rather than waiting for the scroll. */
  onMount?: boolean;
  /** Seconds of delay before the first word. */
  delay?: number;
  /** Seconds between words. */
  stagger?: number;
  id?: string;
};

const maskStyle: CSSProperties = {
  display: 'inline-block',
  overflow: 'hidden',
  verticalAlign: 'bottom',
  // Inline-block masks sit on the baseline, so descenders would be clipped
  // without the small vertical padding and matching negative margin.
  paddingBottom: '0.12em',
  marginBottom: '-0.12em',
};

export default function MaskText({
  children,
  as: Tag = 'h2',
  className,
  onMount = false,
  delay = 0,
  stagger = 0.08,
  id,
}: MaskTextProps) {
  const ref = useRef<HTMLElement>(null);
  const words = toWords(children);

  useGSAP(
    () => {
      // CSS owns the mount reveal.
      if (onMount) return;

      const targets = gsap.utils.toArray<HTMLElement>(
        '[data-word]',
        ref.current
      );
      if (targets.length === 0) return;

      if (prefersReducedMotion()) {
        gsap.fromTo(
          targets,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.2,
            delay,
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
        return;
      }

      gsap.fromTo(
        targets,
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: DURATION.reveal,
          ease: EASE.out,
          stagger,
          delay,
          scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        }
      );
    },
    { scope: ref, dependencies: [children, onMount] }
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {words.map((word, index) => (
        // The space belongs BETWEEN the masks, not inside one: a trailing
        // space inside an overflow-hidden inline-block collapses at the end
        // of its line box, which silently welds words together.
        <span key={`${word}-${index}`}>
          <span style={maskStyle}>
            <span
              data-word
              className={onMount ? 'word-rise' : undefined}
              style={{
                display: 'inline-block',
                willChange: 'transform',
                ...(onMount
                  ? { animationDelay: `${delay + index * stagger}s` }
                  : null),
              }}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}

/** Same reveal, for a block of prose or arbitrary children. */
export function FadeUp({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;

      if (prefersReducedMotion()) {
        gsap.fromTo(
          ref.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.2,
            delay,
            scrollTrigger: { trigger: ref.current, start: 'top 88%' },
          }
        );
        return;
      }

      gsap.fromTo(
        ref.current,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: EASE.out,
          delay,
          scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
