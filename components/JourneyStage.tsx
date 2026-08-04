'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { gsap, ScrollTrigger, EASE, prefersReducedMotion } from '@/lib/motion';

/**
 * The connective tissue of the homepage.
 *
 * Sections do not paint their own background. Instead each one declares the
 * palette it wants, and this provider tweens `--page-bg` / `--page-fg` on
 * <body> as the scroll crosses it. Because the whole page shares one
 * continuously-animating surface, the journey reads as one movement rather
 * than as five stacked blocks.
 *
 * It also publishes whether the current surface is dark or light, which is
 * what lets <Logo variant="auto"> cross-fade between the two real wordmarks.
 */

export type Surface = 'light' | 'dark';

type JourneyContextValue = {
  /** Which wordmark the current background calls for. */
  surface: Surface;
  register: (entry: PaletteEntry) => () => void;
};

export type PaletteEntry = {
  element: HTMLElement;
  bg: string;
  fg: string;
  /** The graded clay that clears 4.5:1 against `bg`. */
  muted: string;
  surface: Surface;
};

const JourneyContext = createContext<JourneyContextValue>({
  surface: 'light',
  register: () => () => {},
});

export function useJourneySurface(): Surface {
  return useContext(JourneyContext).surface;
}

/** Resolves a token name like `--sand` to its computed hex value. */
function token(name: string): string {
  if (typeof window === 'undefined') return '#f4f1ec';
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

export function JourneyStage({ children }: { children: ReactNode }) {
  const [surface, setSurface] = useState<Surface>('light');

  // Held in a ref so `register` stays referentially stable and sections don't
  // tear down their ScrollTriggers on every surface change.
  const currentRef = useRef<{ bg: string; fg: string; muted: string } | null>(
    null
  );
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const applyPalette = useCallback((entry: PaletteEntry) => {
    const bg = token(entry.bg);
    const fg = token(entry.fg);
    const muted = token(entry.muted);
    const body = document.body;

    setSurface(entry.surface);

    const computed = getComputedStyle(body);
    const from = currentRef.current ?? {
      bg: computed.getPropertyValue('--page-bg').trim() || bg,
      fg: computed.getPropertyValue('--page-fg').trim() || fg,
      muted: computed.getPropertyValue('--page-muted').trim() || muted,
    };

    currentRef.current = { bg, fg, muted };

    tweenRef.current?.kill();

    if (prefersReducedMotion()) {
      body.style.setProperty('--page-bg', bg);
      body.style.setProperty('--page-fg', fg);
      body.style.setProperty('--page-muted', muted);
      return;
    }

    // GSAP interpolates the colours on a proxy rather than on the custom
    // property itself — CSSPlugin treats an unknown var as an opaque string,
    // which would step rather than blend.
    const mixBg = gsap.utils.interpolate(from.bg, bg);
    const mixFg = gsap.utils.interpolate(from.fg, fg);
    const mixMuted = gsap.utils.interpolate(from.muted, muted);
    const proxy = { t: 0 };

    tweenRef.current = gsap.to(proxy, {
      t: 1,
      duration: 0.9,
      ease: EASE.inOut,
      overwrite: true,
      onUpdate: () => {
        body.style.setProperty('--page-bg', mixBg(proxy.t));
        body.style.setProperty('--page-fg', mixFg(proxy.t));
        body.style.setProperty('--page-muted', mixMuted(proxy.t));
      },
    });
  }, []);

  const register = useCallback(
    (entry: PaletteEntry) => {
      const trigger = ScrollTrigger.create({
        trigger: entry.element,
        // The hand-over happens at the vertical middle of the viewport, so a
        // section owns the palette for exactly as long as it owns the screen.
        start: 'top 52%',
        end: 'bottom 52%',
        onEnter: () => applyPalette(entry),
        onEnterBack: () => applyPalette(entry),
      });

      return () => trigger.kill();
    },
    [applyPalette]
  );

  // First paint: the hero palette, without a tween.
  useEffect(() => {
    document.body.style.setProperty('--page-bg', token('--bone'));
    document.body.style.setProperty('--page-fg', token('--ink'));
    document.body.style.setProperty('--page-muted', token('--clay-on-bone'));
    currentRef.current = {
      bg: token('--bone'),
      fg: token('--ink'),
      muted: token('--clay-on-bone'),
    };
  }, []);

  useEffect(() => {
    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  const value = useMemo<JourneyContextValue>(
    () => ({ surface, register }),
    [surface, register]
  );

  return (
    <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>
  );
}

/**
 * Declares the palette a section owns. Renders nothing of its own — it is a
 * behaviour attached to whatever element the ref is placed on.
 */
export function usePalette(
  ref: React.RefObject<HTMLElement | null>,
  bg: string,
  fg: string,
  muted: string,
  surface: Surface
) {
  const { register } = useContext(JourneyContext);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    return register({ element, bg, fg, muted, surface });
  }, [ref, bg, fg, muted, surface, register]);
}
