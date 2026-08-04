'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import MaskText from '@/components/ui/MaskText';
import { usePalette } from '@/components/JourneyStage';
import { site } from '@/content/site';
import { BLUR } from '@/lib/blur';
import { gsap, EASE } from '@/lib/motion';

/**
 * Section 3 — Vognen. The hero moment.
 *
 * A 90-frame sequence drawn into a full-viewport <canvas> and scrubbed against
 * scroll position, so the cart comes to life — steam rising, the barista
 * working — forward as you scroll down and backward as you scroll up. Frames
 * rather than a <video> element because seeking a compressed video on every
 * scroll tick is unreliable on iOS.
 *
 * Costs:
 *  - Frames are only fetched once the section is within ~1.5 viewports.
 *  - Small screens load every second frame, halving the payload for a
 *    difference nobody can see at scroll speed.
 *  - Under `prefers-reduced-motion` nothing is fetched at all — the poster
 *    is served as a plain <Image> and the canvas never mounts.
 */

const FRAME_COUNT = 90;
const POSTER = '/journey/cart/cart-poster.jpg';

const framePath = (index: number) =>
  `/journey/cart/cart-${String(index + 1).padStart(4, '0')}.jpg`;

export default function Cart() {
  const ref = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const stepRef = useRef(1);
  const [reduced, setReduced] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);

  usePalette(ref, '--bone', '--ink', '--clay-on-bone', 'light');

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // Preload the sequence, but only as the section approaches.
  useEffect(() => {
    if (reduced !== false) return;
    const element = ref.current;
    if (!element) return;

    let cancelled = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        // Halve the payload on small screens.
        const step = window.innerWidth < 768 ? 2 : 1;
        stepRef.current = step;
        framesRef.current = new Array<HTMLImageElement | null>(
          FRAME_COUNT
        ).fill(null);

        let loaded = 0;
        const total = Math.ceil(FRAME_COUNT / step);

        for (let i = 0; i < FRAME_COUNT; i += step) {
          const img = new window.Image();
          img.decoding = 'async';
          img.src = framePath(i);
          img.onload = () => {
            if (cancelled) return;
            framesRef.current[i] = img;
            loaded += 1;
            // Paint as soon as the first frame lands so the canvas is never
            // an empty box.
            if (loaded === 1 || loaded === total) setReady(true);
          };
          img.onerror = () => {
            loaded += 1;
            if (loaded === total) setReady(true);
          };
        }
      },
      { rootMargin: '150% 0px' }
    );

    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [reduced]);

  // Scrub.
  useGSAP(
    () => {
      if (reduced !== false) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const context = canvas.getContext('2d', { alpha: false });
      if (!context) return;

      const state = { frame: 0 };

      const draw = () => {
        const step = stepRef.current;
        // Snap to the nearest frame we actually loaded.
        const index = Math.min(
          FRAME_COUNT - 1,
          Math.round(Math.round(state.frame) / step) * step
        );
        const img = framesRef.current[index];
        if (!img) return;
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
      };

      const tween = gsap.to(state, {
        frame: FRAME_COUNT - 1,
        ease: 'none',
        snap: 'frame',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
        onUpdate: draw,
      });

      draw();

      // Counters.
      const stats = gsap.utils.toArray<HTMLElement>('[data-stat]', ref.current);
      stats.forEach((node) => {
        const target = Number(node.dataset.stat ?? '0');
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.8,
          ease: EASE.out,
          scrollTrigger: { trigger: node, start: 'top 92%', once: true },
          onUpdate: () => {
            node.textContent = String(Math.round(counter.value));
          },
        });
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: ref, dependencies: [reduced, ready] }
  );

  const { cart } = site.journey;

  return (
    <section
      ref={ref}
      id={cart.id}
      aria-labelledby={`${cart.id}-headline`}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Full-bleed ground */}
      <div className="absolute inset-0">
        {reduced === false ? (
          <canvas
            ref={canvasRef}
            width={1600}
            height={900}
            role="img"
            aria-label={cart.alt}
            className="bleed"
            style={{
              backgroundColor: 'var(--bone)',
              objectPosition: '32% 46%',
            }}
          />
        ) : (
          <Image
            src={POSTER}
            alt={cart.alt}
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: '32% 46%' }}
            placeholder="blur"
            blurDataURL={BLUR.cart}
            loading="lazy"
          />
        )}
      </div>

      {/* Copy sits right, so it never fights the travelling object at centre. */}
      <div className="gutter relative z-10 flex w-full justify-end py-[clamp(4rem,10vh,8rem)]">
        <div className="glass w-full max-w-[38rem] p-[clamp(1.75rem,4vw,3rem)]">
          <p className="eyebrow relative z-10">{cart.eyebrow}</p>

          <MaskText
            id={`${cart.id}-headline`}
            className="relative z-10 mt-[clamp(1.25rem,2.5vw,2rem)] text-section font-bold tracking-display"
          >
            {cart.headline}
          </MaskText>

          <div className="measure relative z-10">
            {cart.body.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="mt-6 text-[clamp(0.95rem,1.05vw,1.05rem)] leading-[1.55] tracking-body"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="relative z-10 mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1rem,2vw,2rem)] sm:grid-cols-3">
            {cart.stats.map((stat) => (
              <li
                key={stat.label}
                className="border-t pt-4"
                style={{
                  borderColor:
                    'color-mix(in srgb, var(--ink) 20%, transparent)',
                }}
              >
                <p className="whitespace-nowrap text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-none tracking-display">
                  {reduced === false ? (
                    <span data-stat={stat.value}>0</span>
                  ) : (
                    <span>{stat.value}</span>
                  )}
                  {stat.suffix}
                </p>
                <p className="mt-2 text-[0.8rem] leading-snug tracking-body text-muted">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
