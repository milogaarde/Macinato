'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';

/**
 * Slim persistent bar. Blurred, translucent, and it darkens as it passes over
 * light media so the mark never washes out.
 *
 * "Light media" is declared by the sections themselves via `data-luma="light"`
 * rather than sampled from pixels — a canvas readback every frame would be the
 * single most expensive thing on the page, for information the layout already
 * knows.
 */
export default function ApNav() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-luma]')
    );
    if (sections.length === 0) return;

    let raf = 0;
    let last = '';

    const update = () => {
      raf = 0;
      // Whichever section owns the strip of page directly under the bar.
      const y = nav.offsetHeight / 2;
      let luma = 'dark';

      for (const section of sections) {
        const box = section.getBoundingClientRect();
        if (box.top <= y && box.bottom >= y) {
          luma = section.dataset.luma ?? 'dark';
          break;
        }
      }

      if (luma !== last) {
        last = luma;
        nav.dataset.over = luma;
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header ref={ref} className="ap-nav" data-over="dark">
      <Link
        href="/"
        aria-label="Macinato — til forsiden"
        className="flex items-center"
      >
        <Logo variant="light" height={15} />
      </Link>

      <nav aria-label="Primær">
        <Link href="/kontakt">Book vognen</Link>
      </nav>
    </header>
  );
}
