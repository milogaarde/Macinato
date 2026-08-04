'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import MaskText from '@/components/ui/MaskText';
import { usePalette } from '@/components/JourneyStage';
import { site } from '@/content/site';
import { BLUR } from '@/lib/blur';
import { gsap, EASE, prefersReducedMotion } from '@/lib/motion';

/**
 * Section 4 — I koppen.
 *
 * Full-bleed catalogue photograph, with the three coffees listed on glass.
 *
 * The row of individual bags that used to live here has moved to
 * <CenterObject>: one bag that travels the whole journey reads as a single
 * object you are moving past, where five stacked here read as a product grid.
 * The photograph does the work of showing the range instead.
 */
export default function Bags() {
  const ref = useRef<HTMLElement>(null);

  usePalette(ref, '--bone', '--ink', '--clay-on-bone', 'light');

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const media = ref.current?.querySelector('[data-media]');
      const items = gsap.utils.toArray<HTMLElement>(
        '[data-roast]',
        ref.current
      );

      if (media) {
        gsap.fromTo(
          media,
          { scale: 1.14, yPercent: -3 },
          {
            scale: 1,
            yPercent: 3,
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

      if (items.length > 0) {
        gsap.fromTo(
          items,
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.2,
            ease: EASE.out,
            stagger: 0.09,
            scrollTrigger: { trigger: items[0], start: 'top 88%', once: true },
          }
        );
      }
    },
    { scope: ref }
  );

  const { bags } = site.journey;

  return (
    <section
      ref={ref}
      id={bags.id}
      aria-labelledby={`${bags.id}-headline`}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div data-media className="absolute inset-[-4%] will-change-transform">
        <Image
          src="/journey/bags/bags.jpg"
          alt={bags.alt}
          fill
          sizes="100vw"
          className="object-cover"
          placeholder="blur"
          blurDataURL={BLUR.bags}
          loading="lazy"
        />
      </div>

      <div className="gutter relative z-10 w-full py-[clamp(4rem,10vh,8rem)]">
        <div className="glass max-w-[52rem] p-[clamp(1.75rem,4vw,3.5rem)]">
          <p className="eyebrow relative z-10">{bags.eyebrow}</p>

          <MaskText
            id={`${bags.id}-headline`}
            className="relative z-10 mt-[clamp(1.25rem,2.5vw,2rem)] max-w-[16ch] text-section font-bold tracking-display"
          >
            {bags.headline}
          </MaskText>

          {/* Plain text. No cards, no borders, no prices. */}
          <div className="relative z-10 mt-[clamp(2.5rem,5vw,4rem)] grid gap-[clamp(1.75rem,3vw,3rem)] sm:grid-cols-3">
            {bags.roasts.map((roast) => (
              <div key={roast.name} data-roast>
                <h3 className="text-[clamp(1.15rem,1.8vw,1.6rem)] font-bold tracking-display">
                  {roast.name}
                </h3>
                <p className="mt-3 max-w-[28ch] text-[0.88rem] leading-[1.55] tracking-body text-muted">
                  {roast.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
