'use client';

import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Register GSAP plugins exactly once, on the client.
 * Importing this module from a client component is enough.
 */
let registered = false;

export function registerGsap() {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

registerGsap();

/** The motion vocabulary of the site, in one place. Slow, heavy, no bounce. */
export const EASE = {
  /** Reveals — long tail, no overshoot. */
  out: 'expo.out',
  /** Masked type. */
  mask: 'power4.out',
  /** Colour and cross-fades. */
  inOut: 'power2.inOut',
} as const;

export const DURATION = {
  reveal: 1.1,
  mask: 0.9,
  crossfade: 0.35,
  logo: 1.0,
} as const;

/**
 * Tracks `prefers-reduced-motion` reactively.
 *
 * Returns `null` until the first client-side read so callers can avoid
 * committing to an animated or static branch during hydration.
 */
export function useReducedMotion(): boolean | null {
  const [reduced, setReduced] = useState<boolean | null>(null);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);

    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduced;
}

/** Synchronous read, for use inside GSAP contexts where hooks don't fit. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Splits a string into words wrapped in mask elements, ready to be revealed.
 * Kept as data rather than DOM so the server render stays identical.
 */
export function toWords(text: string): string[] {
  return text.split(' ').filter(Boolean);
}

export { gsap, ScrollTrigger };
