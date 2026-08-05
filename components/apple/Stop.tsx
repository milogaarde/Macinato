'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { prefersReducedMotion } from '@/lib/motion';

/**
 * One scroll stop: one headline, one image, at most one line.
 *
 * The section is twice viewport height. Its inner frame pins for that span, so
 * the display type holds still while the media beneath it drifts, then the
 * whole thing releases — Apple's scroll grammar.
 *
 * The headline is rendered as real frosted glass over the media (see
 * `.ap-frost`), not as reduced-opacity text.
 */

export type StopMedia =
  | { type: 'image'; src: string }
  | { type: 'video'; src: string; srcSmall?: string; poster: string };

type StopProps = {
  id: string;
  headline: string;
  line: string;
  media: StopMedia;
  alt: string;
  /** Declares media brightness so the nav can darken over light stops. */
  luma: 'light' | 'dark';
  blurDataURL?: string;
  children?: ReactNode;
};

export default function Stop({
  id,
  headline,
  line,
  media,
  alt,
  luma,
  blurDataURL,
}: StopProps) {
  const ref = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [mounted, setMounted] = useState(media.type !== 'video');

  // Entrance: fade and rise, once.
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setShown(true);
          if (media.type === 'video') setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: '-12% 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [media.type]);

  // The media drifts under the pinned headline. Scroll-driven only.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = ref.current;
    const frame = mediaRef.current;
    if (!section || !frame) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const box = section.getBoundingClientRect();
      const span = box.height - window.innerHeight;
      if (span <= 0) return;
      // 0 → 1 across the pinned span.
      const progress = Math.max(0, Math.min(1, -box.top / span));
      // Low amplitude: the media breathes, it does not slide.
      frame.style.transform = `scale(${1.06 - progress * 0.06}) translate3d(0, ${(progress - 0.5) * -3}%, 0)`;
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
    <section
      ref={ref}
      id={id}
      data-luma={luma}
      aria-labelledby={`${id}-h`}
      className="relative"
      style={{ height: '200svh' }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <div className="ap-media">
          <div ref={mediaRef} className="h-full w-full will-change-transform">
            {media.type === 'image' ? (
              <Image
                src={media.src}
                alt={alt}
                fill
                sizes="100vw"
                className="object-cover"
                {...(blurDataURL
                  ? { placeholder: 'blur' as const, blurDataURL }
                  : {})}
              />
            ) : (
              <>
                <Image
                  src={media.poster}
                  alt={alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  {...(blurDataURL
                    ? { placeholder: 'blur' as const, blurDataURL }
                    : {})}
                />
                {mounted ? (
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                  >
                    {media.srcSmall ? (
                      <source
                        src={media.srcSmall}
                        type="video/mp4"
                        media="(max-width: 767px)"
                      />
                    ) : null}
                    <source src={media.src} type="video/mp4" />
                  </video>
                ) : null}
              </>
            )}
          </div>
        </div>

        {/* One column, centred, never full width. */}
        <div className="relative z-10 flex h-full items-center justify-center px-6">
          <div className="ap-col ap-frostbox ap-rise" data-in={shown}>
            <h2 id={`${id}-h`} className="ap-display ap-h2 ap-frost-ink">
              {headline}
            </h2>
            <p className="ap-body mx-auto mt-7 text-balance">{line}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
