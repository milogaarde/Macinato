'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { BLUR } from '@/lib/blur';
import { gsap, prefersReducedMotion } from '@/lib/motion';

/**
 * The bag that travels with you.
 *
 * A single object, fixed dead-centre in the viewport, that turns and shifts
 * as the journey scrolls — it is the one continuous thing on the page, so the
 * four sections read as one movement past a single object rather than as four
 * separate scenes.
 *
 * It is decorative: the bag is described in prose in the section it belongs
 * to, so this is `aria-hidden` and never announced twice.
 *
 * Fixed positioning means it is composited once and never re-laid-out; the
 * whole animation is transform-only, which is what keeps it at 60fps against
 * a full-bleed video underneath.
 */
export default function CenterObject() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;

      // Reduced motion gets no travelling object at all — a permanently
      // fixed image over changing content is disorienting, not calmer.
      if (prefersReducedMotion()) {
        gsap.set(element, { autoAlpha: 0 });
        return;
      }

      const journey = document.getElementById('journey');
      if (!journey) return;

      // One timeline scrubbed across the whole journey. Each `to` is a leg of
      // the trip, so the object is always mid-move and never parks.
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: journey,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        // Hero → Høsten: rises into view, turning.
        .fromTo(
          element,
          {
            autoAlpha: 0,
            scale: 0.55,
            rotateZ: -14,
            xPercent: 0,
            yPercent: 18,
          },
          { autoAlpha: 1, scale: 0.78, rotateZ: -4, xPercent: 0, yPercent: 0 }
        )
        // Høsten → Rejsen: swings out to the left as the strip travels right.
        .to(element, { xPercent: -46, rotateZ: 9, scale: 0.7 })
        // Rejsen → Vognen: comes back through centre, tipping the other way.
        .to(element, { xPercent: 34, rotateZ: -11, scale: 0.86 })
        // Vognen → Posen: settles upright in the middle, largest, then leaves.
        .to(element, { xPercent: 0, rotateZ: 0, scale: 1 })
        .to(element, { autoAlpha: 0, scale: 1.15, yPercent: -12 });
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-1/2 top-1/2 z-[60] hidden h-[clamp(260px,42vh,520px)] w-[clamp(195px,31.5vh,390px)] -translate-x-1/2 -translate-y-1/2 will-change-transform md:block"
      style={{ opacity: 0 }}
    >
      <Image
        src="/journey/bags/bag-single.png"
        alt=""
        fill
        sizes="(min-width: 768px) 390px, 0px"
        className="object-contain"
        placeholder="blur"
        blurDataURL={BLUR.bagSingle}
        priority={false}
      />
    </div>
  );
}
