'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import MaskText from '@/components/ui/MaskText';
import { usePalette } from '@/components/JourneyStage';
import { site } from '@/content/site';
import { BLUR } from '@/lib/blur';
import { gsap, EASE, prefersReducedMotion } from '@/lib/motion';

/**
 * Section 1 — Høsten.
 *
 * Full-viewport footage, edge to edge, with the copy floating over it on a
 * pane of glass. The frame itself drifts and settles from 1.18 → 1.0 as the
 * section crosses, so the picture is never quite still.
 */
export default function Harvest() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(false);

  usePalette(ref, '--leaf', '--bone', '--clay-on-leaf', 'dark');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (prefersReducedMotion()) return;

    let observer: IntersectionObserver | undefined;

    // The clip is the heaviest asset on the site and this section begins at
    // the fold on a phone, so an observer armed at load fires immediately and
    // the download lands on top of the hero's paint. Arm it on first scroll.
    const arm = () => {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setMounted(true);
            observer?.disconnect();
          }
        },
        { rootMargin: '200px 0px' }
      );
      observer.observe(element);
    };

    window.addEventListener('scroll', arm, { once: true, passive: true });

    return () => {
      window.removeEventListener('scroll', arm);
      observer?.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const media = ref.current?.querySelector('[data-media]');
      const panel = ref.current?.querySelector('[data-panel]');

      if (media) {
        gsap.fromTo(
          media,
          { scale: 1.18, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      if (panel) {
        gsap.fromTo(
          panel,
          { xPercent: -5, autoAlpha: 0 },
          {
            xPercent: 0,
            autoAlpha: 1,
            duration: 1.3,
            ease: EASE.out,
            scrollTrigger: { trigger: panel, start: 'top 82%', once: true },
          }
        );
      }
    },
    { scope: ref }
  );

  const { harvest } = site.journey;

  return (
    <section
      ref={ref}
      id={harvest.id}
      aria-labelledby={`${harvest.id}-headline`}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Full-bleed ground */}
      <div data-media className="absolute inset-[-4%] will-change-transform">
        <Image
          src="/journey/harvest/harvest-poster.jpg"
          alt={harvest.alt}
          fill
          sizes="100vw"
          className="object-cover"
          placeholder="blur"
          blurDataURL={BLUR.harvest}
        />

        {mounted ? (
          <video
            ref={videoRef}
            className="bleed"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            {/*
              Phones get a 960×540 / 339 kB encode instead of the 1920×1080 /
              2.1 MB master — indistinguishable at that size, six times less
              cellular data.
            */}
            <source
              src="/journey/harvest/harvest-960.mp4"
              type="video/mp4"
              media="(max-width: 767px)"
            />
            <source src="/journey/harvest/harvest.mp4" type="video/mp4" />
          </video>
        ) : null}
      </div>

      {/* Copy, on glass */}
      <div className="gutter relative z-10 w-full py-[clamp(4rem,10vh,8rem)]">
        <div
          data-panel
          className="glass-dark max-w-[46rem] p-[clamp(1.75rem,4vw,3.5rem)]"
        >
          <p className="eyebrow relative z-10">{harvest.eyebrow}</p>

          <MaskText
            id={`${harvest.id}-headline`}
            className="relative z-10 mt-[clamp(1.25rem,2.5vw,2rem)] text-section font-bold tracking-display"
          >
            {harvest.headline}
          </MaskText>

          <div className="measure relative z-10">
            {harvest.body.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="mt-6 text-[clamp(0.95rem,1.05vw,1.05rem)] leading-[1.55] tracking-body"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
