'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { usePalette } from '@/components/JourneyStage';
import { site } from '@/content/site';
import { gsap, EASE, prefersReducedMotion } from '@/lib/motion';

/**
 * Partners set in type, not logos — borrowed logo lockups would drag other
 * brands' design languages onto the page and undo the restraint everywhere
 * else. Names in the site's own typeface keep one voice.
 *
 * With no partners listed the page says so rather than rendering an empty
 * grid. Adding real names to `content/site.ts` brings the grid back with no
 * code change.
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

  const { partners, empty } = site.pages.partnere;

  if (partners.length === 0) {
    return (
      <section ref={ref} className="gutter pb-[var(--section-y)]">
        <p
          data-partner
          className="measure text-[clamp(1.25rem,2.4vw,2rem)] font-bold leading-[1.2] tracking-display text-muted"
        >
          {empty}
        </p>
      </section>
    );
  }

  return (
    <section ref={ref} className="gutter pb-[var(--section-y)]">
      <ul className="grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-[clamp(1.5rem,4vw,3.5rem)] sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((partner) => (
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
