'use client';

import { useEffect, useRef } from 'react';
import MarkDark from '@/public/brand/macinato-sort.svg';
import MarkLight from '@/public/brand/macinato-hvid.svg';
import { useJourneySurface } from '@/components/JourneyStage';
import { gsap, EASE, DURATION, prefersReducedMotion } from '@/lib/motion';

/**
 * The Macinato wordmark.
 *
 * The mark is hand-lettered — fat, rounded, slightly wobbly marker capitals.
 * It is the only organic thing on this site, and it stays that way: nothing
 * else imitates it. Everything around it is machined.
 *
 * Two real SVG files exist, one black and one white. We cross-fade between
 * them rather than recolouring one, and we never use `filter: invert()`.
 *
 * Aspect ratio is fixed at 901.73 : 172.02 (5.24 : 1). Height is the only
 * dimension ever set; width follows.
 */

type LogoProps = {
  /**
   * `auto` follows the journey background and cross-fades as it tweens.
   * `dark` = the black mark (for light surfaces).
   * `light` = the white mark (for dark surfaces).
   */
  variant?: 'auto' | 'light' | 'dark';
  /** Rendered height in px. Width is derived from the ratio. */
  height?: number;
  className?: string;
  /** Play the one-time draw-on reveal. Homepage header only. */
  revealOnMount?: boolean;
};

export const LOGO_RATIO = 901.73 / 172.02;

export default function Logo({
  variant = 'auto',
  height = 22,
  className,
  revealOnMount = false,
}: LogoProps) {
  const surface = useJourneySurface();
  const wrapRef = useRef<HTMLSpanElement>(null);
  const darkRef = useRef<HTMLSpanElement>(null);
  const lightRef = useRef<HTMLSpanElement>(null);

  // Which mark the current state calls for. A dark surface needs the white
  // mark, and vice versa.
  const resolved: 'light' | 'dark' =
    variant === 'auto' ? (surface === 'dark' ? 'light' : 'dark') : variant;

  // Cross-fade, not a hard swap — the background underneath is continuously
  // animating, so a snap would be visible.
  useEffect(() => {
    const dark = darkRef.current;
    const light = lightRef.current;
    if (!dark || !light) return;

    const showLight = resolved === 'light';
    const duration = prefersReducedMotion() ? 0.2 : DURATION.crossfade;

    gsap.to(dark, {
      opacity: showLight ? 0 : 1,
      duration,
      ease: EASE.inOut,
      overwrite: 'auto',
    });
    gsap.to(light, {
      opacity: showLight ? 1 : 0,
      duration,
      ease: EASE.inOut,
      overwrite: 'auto',
    });
  }, [resolved]);

  // The one permitted flourish: a left-to-right mask reveal, as if the mark
  // were being drawn. First load only, never on route change.
  useEffect(() => {
    if (!revealOnMount) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    if (prefersReducedMotion() || hasRevealed()) {
      gsap.set(wrap, { clipPath: 'inset(0% 0% 0% 0%)' });
      return;
    }

    markRevealed();

    const tween = gsap.fromTo(
      wrap,
      { clipPath: 'inset(0% 100% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: DURATION.logo,
        ease: EASE.out,
      }
    );

    return () => {
      tween.kill();
    };
  }, [revealOnMount]);

  const width = Math.round(height * LOGO_RATIO * 100) / 100;

  return (
    <span
      ref={wrapRef}
      className={className}
      role="img"
      aria-label="Macinato"
      style={{
        display: 'block',
        position: 'relative',
        height,
        width,
        // Reserve the box before the reveal runs so nothing reflows.
        flex: '0 0 auto',
      }}
    >
      <span
        ref={darkRef}
        aria-hidden="true"
        style={{ ...layer, opacity: resolved === 'dark' ? 1 : 0 }}
      >
        <MarkDark
          height={height}
          width={width}
          preserveAspectRatio="xMidYMid meet"
        />
      </span>
      <span
        ref={lightRef}
        aria-hidden="true"
        style={{ ...layer, opacity: resolved === 'light' ? 1 : 0 }}
      >
        <MarkLight
          height={height}
          width={width}
          preserveAspectRatio="xMidYMid meet"
        />
      </span>
    </span>
  );
}

const layer: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  display: 'block',
  lineHeight: 0,
};

/**
 * "First page load only" means the session, not the mount — a client-side
 * route change back to `/` must not replay it.
 */
const KEY = 'macinato:logo-revealed';

function hasRevealed(): boolean {
  try {
    return window.sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

function markRevealed() {
  try {
    window.sessionStorage.setItem(KEY, '1');
  } catch {
    /* Private mode — replaying the reveal once is harmless. */
  }
}
