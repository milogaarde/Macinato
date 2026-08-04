'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { usePalette } from '@/components/JourneyStage';
import { site } from '@/content/site';
import { gsap, EASE, prefersReducedMotion } from '@/lib/motion';

/**
 * Three offerings as full-width rows separated by 1px rules. Not cards.
 *
 * The hover fill sweeps the row in --sand from the left, which is the same
 * gesture as the underline wipe elsewhere — one motion idea, reused.
 */
export default function OfferingRows() {
  const ref = useRef<HTMLElement>(null);
  usePalette(ref, '--bone', '--ink', '--clay-on-bone', 'light');

  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>('[data-row]', ref.current);

      rows.forEach((row, index) => {
        if (prefersReducedMotion()) {
          gsap.fromTo(
            row,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.2,
              scrollTrigger: { trigger: row, start: 'top 90%', once: true },
            }
          );
          return;
        }

        gsap.fromTo(
          row,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: EASE.out,
            delay: index * 0.08,
            scrollTrigger: { trigger: row, start: 'top 90%', once: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="pb-[var(--section-y)]">
      <ul>
        {site.pages.ydelser.offerings.map((offering) => (
          <li
            key={offering.name}
            data-row
            className="border-clay/35 group relative border-t last:border-b"
          >
            {/* Fill sweeps from the left, behind the type. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-sand transition-transform duration-500 ease-heavy group-hover:scale-x-100"
            />

            <div className="gutter relative grid gap-[clamp(1rem,3vw,4rem)] py-[clamp(2.5rem,6vw,4.5rem)] lg:grid-cols-12">
              <h2 className="text-[clamp(1.6rem,3.2vw,2.75rem)] font-bold tracking-display lg:col-span-5">
                {offering.name}
              </h2>
              <p className="measure text-[clamp(0.95rem,1.05vw,1.05rem)] leading-[1.55] tracking-body lg:col-span-6 lg:col-start-7">
                {offering.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
