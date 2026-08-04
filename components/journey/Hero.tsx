'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { useGSAP } from '@gsap/react';
import MaskText from '@/components/ui/MaskText';
import { usePalette } from '@/components/JourneyStage';
import { site } from '@/content/site';
import { gsap, prefersReducedMotion } from '@/lib/motion';

/**
 * Section 0.
 *
 * The ground is a slow-drifting mesh gradient built entirely from CSS
 * radial-gradients on the warm tokens — no image, nothing to download, and it
 * never repeats the same way twice within a visit. Blurred hard so the
 * individual blobs never resolve into shapes.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const meshRef = useRef<HTMLDivElement>(null);

  // The mesh is light, so the headline is --ink.
  usePalette(ref, '--bone', '--ink', '--clay-on-bone', 'light');

  useGSAP(
    () => {
      const reduced = prefersReducedMotion();

      // Parallax the whole hero out of the way as the journey begins.
      if (!reduced && ref.current) {
        gsap.to(ref.current.querySelector('[data-hero-inner]'), {
          yPercent: -12,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      // The mesh drift. 40s, linear, never restarts visibly.
      if (!reduced && meshRef.current) {
        const blobs = gsap.utils.toArray<HTMLElement>(
          '[data-blob]',
          meshRef.current
        );
        blobs.forEach((blob, index) => {
          gsap.to(blob, {
            xPercent: index % 2 === 0 ? 18 : -22,
            yPercent: index % 3 === 0 ? -16 : 20,
            duration: 40 + index * 7,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        });
      }
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      aria-labelledby="hero-headline"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden"
    >
      {/* Mesh ground */}
      <div
        ref={meshRef}
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ backgroundColor: 'var(--bone)' }}
      >
        <div className="absolute inset-[-25%]" style={{ filter: 'blur(80px)' }}>
          <div
            data-blob
            className="absolute left-[8%] top-[10%] h-[62vmax] w-[62vmax] rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, var(--sand) 0%, transparent 62%)',
              opacity: 0.9,
            }}
          />
          <div
            data-blob
            className="absolute right-[2%] top-[24%] h-[54vmax] w-[54vmax] rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, var(--clay) 0%, transparent 60%)',
              opacity: 0.42,
            }}
          />
          <div
            data-blob
            className="absolute bottom-[-8%] left-[26%] h-[58vmax] w-[58vmax] rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, var(--bone) 0%, transparent 66%)',
              opacity: 0.95,
            }}
          />
          <div
            data-blob
            className="absolute bottom-[6%] right-[18%] h-[44vmax] w-[44vmax] rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, var(--sand) 0%, transparent 58%)',
              opacity: 0.6,
            }}
          />
        </div>
      </div>

      <div data-hero-inner className="gutter w-full text-center">
        <MaskText
          as="h1"
          id="hero-headline"
          onMount
          delay={0.25}
          className="relative z-10 mx-auto max-w-[16ch] text-hero font-bold tracking-display text-ink"
        >
          {site.hero.headline}
        </MaskText>

        <div ref={ctaRef} className="relative z-10 mt-[clamp(2rem,5vh,3.5rem)]">
          {/*
            The sub-line is deliberately NOT animated. It is the largest text
            block on a narrow screen and therefore the LCP element, so any
            entrance delay is paid straight out of the score. The brief asks
            for the CTA to fade in at +0.6s — not this line.
          */}
          <p className="text-[0.95rem] tracking-body text-muted">
            {site.hero.sub}
          </p>

          <div className="cta-rise mt-[clamp(2rem,4vh,3rem)]">
            <Link href={site.hero.cta.href} className="cta-pill text-ink">
              <span>{site.hero.cta.label}</span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll invitation: a 1px rule that travels down its own track. */}
      <div
        aria-hidden="true"
        className="absolute bottom-[clamp(1.5rem,4vh,3rem)] left-1/2 h-12 w-px -translate-x-1/2 overflow-hidden"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--ink) 14%, transparent)',
        }}
      >
        <span className="scroll-tick absolute inset-x-0 top-0 h-1/2 bg-ink" />
      </div>

      <style jsx>{`
        .scroll-tick {
          animation: tick 2.6s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }

        @keyframes tick {
          0% {
            transform: translateY(-100%);
          }
          55%,
          100% {
            transform: translateY(200%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .scroll-tick {
            animation: none;
            transform: translateY(50%);
          }
        }
      `}</style>
    </section>
  );
}
