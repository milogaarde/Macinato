'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

/** The supplied cart cut-out travels from the hero towards About Us. */
export default function CartStage() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (
      !wrap ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const about = document.getElementById('om-os');
      const viewportH = window.innerHeight;
      const end = about
        ? about.offsetTop + about.offsetHeight / 2 - viewportH / 2
        : viewportH * 3;
      const progress = Math.max(
        0,
        Math.min(1, window.scrollY / Math.max(1, end))
      );
      const startY = viewportH * 0.29;
      const endY = -viewportH * 0.12;
      const y = startY + (endY - startY) * progress;
      const scale = 1 - 0.14 * progress;
      wrap.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;

      const fade = about
        ? Math.max(
            0,
            Math.min(
              1,
              (about.getBoundingClientRect().bottom - viewportH * 0.2) /
                Math.max(1, viewportH)
            )
          )
        : 1;
      wrap.style.opacity = String(Math.min(1, fade));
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
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="ap-cart-stage pointer-events-none fixed z-[40] will-change-transform"
    >
      <Image
        src="/journey/cart/coffee-cart.png"
        alt=""
        fill
        priority
        sizes="(max-width: 767px) 82vw, (max-width: 1440px) 48vw, 42rem"
        className="object-contain"
      />
    </div>
  );
}
