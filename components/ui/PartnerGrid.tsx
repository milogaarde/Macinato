'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { usePalette } from '@/components/JourneyStage';
import { site } from '@/content/site';
import { gsap, EASE, prefersReducedMotion } from '@/lib/motion';

/**
 * Partners set in type, not logos.
 *
 * Twelve borrowed logo lockups would drag twelve other brands' design
 * languages onto the page and undo the restraint everywhere else. Names in
 * the site's own typeface keep one voice.
 */
export default function PartnerGrid() {
  const ref = useRef<HTMLElement>(null);
  usePalette(ref, '--bone', '--ink', '--clay-on-bone', 'light');

  useGSAP(
    () => {
      const names = gsap.utils.toArray<HTMLElement>(
        '[data-partner]',
        ref.current
      );

      names.forEach((name, index) => {
        if (prefersReducedMotion()) {
          gsap.fromTo(
            name,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.2,
              scrollTrigger: { trigger: name, start: 'top 92%', once: true },
            }
          );
          return;
        }

        gsap.fromTo(
          name,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: EASE.out,
            delay: (index % 3) * 0.06,
            scrollTrigger: { trigger: name, start: 'top 92%', once: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="gutter pb-[var(--section-y)]">
      <ul className="grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-[clamp(1.5rem,4vw,3.5rem)] sm:grid-cols-2 lg:grid-cols-3">
        {site.pages.partnere.partners.map((partner) => (
          <li
            key={partner}
            data-partner
            className="text-[clamp(1.5rem,3vw,3rem)] font-bold leading-[1.05] tracking-display"
          >
            {partner}
          </li>
        ))}
      </ul>
    </section>
  );
}
