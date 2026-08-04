'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import MaskText from '@/components/ui/MaskText';
import { usePalette } from '@/components/JourneyStage';
import { site } from '@/content/site';
import { BLUR } from '@/lib/blur';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/motion';

/**
 * Section 2 — Rejsen.
 *
 * The one horizontal moment on the site. The section pins and the media strip
 * translates on X while the user scrolls Y, so the reading direction itself
 * becomes travel.
 *
 * Below 1024px the pin is dropped entirely and the four frames stack
 * vertically. A pinned horizontal scroll on a phone is either broken or
 * hostile, so it does not ship.
 */
export default function Transport() {
  const ref = useRef<HTMLElement>(null);

  usePalette(ref, '--sand', '--ink', '--clay-on-sand', 'light');

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const pinWrap = ref.current?.querySelector<HTMLElement>('[data-pin]');
        const strip = ref.current?.querySelector<HTMLElement>('[data-strip]');
        const progress =
          ref.current?.querySelector<HTMLElement>('[data-progress]');
        if (!pinWrap || !strip) return;

        const distance = () =>
          Math.max(0, strip.scrollWidth - window.innerWidth);

        const tween = gsap.to(strip, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinWrap,
            start: 'top top',
            // ~150vh of scroll spent inside the pin.
            end: () => `+=${distance() + window.innerHeight * 0.5}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progress) {
                progress.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: ref }
  );

  const { transport } = site.journey;

  return (
    <section
      ref={ref}
      id={transport.id}
      aria-labelledby={`${transport.id}-headline`}
      className="relative overflow-hidden py-[var(--section-y)]"
    >
      <div className="gutter">
        <div className="grid gap-[clamp(2rem,5vw,5rem)] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">{transport.eyebrow}</p>
            <MaskText
              id={`${transport.id}-headline`}
              className="mt-[clamp(1.5rem,3vw,2.5rem)] text-section font-bold tracking-display"
            >
              {transport.headline}
            </MaskText>
          </div>

          <div className="measure lg:col-span-5 lg:pt-[clamp(1rem,4vw,4rem)]">
            {transport.body.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="mt-6 text-[clamp(0.95rem,1.05vw,1.05rem)] leading-[1.55] tracking-body first:mt-0"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* ---- Desktop: pinned horizontal strip ---- */}
      <div
        data-pin
        className="relative mt-[clamp(3rem,8vw,7rem)] hidden h-[100svh] items-stretch overflow-hidden lg:flex"
      >
        <div
          data-strip
          className="flex items-stretch pr-[50vw] will-change-transform"
        >
          {transport.strip.map((frame, index) => (
            <figure
              key={frame.src}
              className="relative h-[100svh] w-[calc(100svh*1.5)] flex-none overflow-hidden"
            >
              <Image
                src={frame.src}
                alt={frame.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
                placeholder="blur"
                blurDataURL={BLUR.transport}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </figure>
          ))}
        </div>

        {/* Progress rule — fills as the strip travels. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-[var(--gutter)] bottom-[clamp(2rem,5vh,4rem)] h-px"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--ink) 14%, transparent)',
          }}
        >
          <span
            data-progress
            className="absolute inset-0 origin-left bg-ink"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>

      {/* ---- Mobile / tablet: honest vertical stack ---- */}
      <div className="mt-[clamp(2.5rem,8vw,4rem)] flex flex-col gap-[clamp(0.5rem,2vw,1rem)] lg:hidden">
        {transport.strip.map((frame) => (
          <figure
            key={frame.src}
            className="relative h-[70svh] w-full overflow-hidden"
          >
            <Image
              src={frame.src}
              alt={frame.alt}
              fill
              sizes="100vw"
              className="object-cover"
              placeholder="blur"
              blurDataURL={BLUR.transport}
              loading="lazy"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
