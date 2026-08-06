'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The scroll-linked cart.
 *
 * A 90-frame turntable of the cart, keyed off its green screen so it has a real
 * alpha channel and floats free above the layout. It is drawn into a fixed
 * <canvas> whose vertical position, scale and frame index are all read directly
 * from scroll position — no tweens, no timelines, no CSS keyframes.
 *
 * That directness is the requirement: every property is a pure function of
 * scrollY, so scrubbing up is exactly as accurate as scrubbing down and any
 * scroll position resolves to one specific frame. Nothing is interpolating
 * toward a target that could lag or overshoot.
 *
 * It travels from the hero to `#om-os` and settles there.
 */

const FRAME_COUNT = 90;

const framePath = (index: number) =>
  `/journey/cart-cut/cart-${String(index + 1).padStart(4, '0')}.webp`;

/** Canvas backing-store size. The cart is square-ish with room to rotate. */
const CANVAS = 1100;

/** How far the cart's top sits above the CTA, so the button reads as behind it. */
const OVERLAP = 28;

export default function CartStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const stepRef = useRef(1);
  const [reduced, setReduced] = useState<boolean | null>(null);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // Preload. The hero shows this immediately, so it is not deferred.
  useEffect(() => {
    if (reduced !== false) return;

    let cancelled = false;
    const step = window.innerWidth < 768 ? 2 : 1;
    stepRef.current = step;
    framesRef.current = new Array<HTMLImageElement | null>(FRAME_COUNT).fill(
      null
    );

    for (let i = 0; i < FRAME_COUNT; i += step) {
      const img = new window.Image();
      img.decoding = 'async';
      img.src = framePath(i);
      img.onload = () => {
        if (cancelled) return;
        framesRef.current[i] = img;
      };
    }

    return () => {
      cancelled = true;
    };
  }, [reduced]);

  // Scroll → position, scale, frame. One rAF, everything derived.
  useEffect(() => {
    if (reduced !== false) return;

    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    let raf = 0;
    let lastFrame = -1;

    const draw = (index: number) => {
      const step = stepRef.current;
      const snapped = Math.min(
        FRAME_COUNT - 1,
        Math.round(index / step) * step
      );
      if (snapped === lastFrame) return;

      const img = framesRef.current[snapped];
      if (!img) return;

      lastFrame = snapped;
      context.clearRect(0, 0, CANVAS, CANVAS);
      // Frames are near-square; letterbox them into the square canvas.
      const h = CANVAS * (img.naturalHeight / img.naturalWidth);
      context.drawImage(img, 0, (CANVAS - h) / 2, CANVAS, h);
    };

    const update = () => {
      raf = 0;

      const about = document.getElementById('om-os');
      const viewportH = window.innerHeight;

      // Progress from the top of the page to the moment About Us is centred.
      const end = about
        ? about.offsetTop + about.offsetHeight / 2 - viewportH / 2
        : viewportH * 3;
      const progress = Math.max(
        0,
        Math.min(1, window.scrollY / Math.max(1, end))
      );

      // Rotation is the frame index — a full turntable across the journey.
      draw(progress * (FRAME_COUNT - 1));

      // Travel: the cart starts over the hero CTA, so the button sits behind it
      // and is revealed as the cart moves away.
      //
      // Anchored to the button's real position rather than a viewport fraction:
      // the headline rewraps between breakpoints, so any fixed fraction only
      // frames correctly at the size it was tuned on.
      const cta = document.querySelector<HTMLElement>('[data-hero-cta]');
      const cartH = wrap.offsetHeight;
      const startY = cta
        ? cta.getBoundingClientRect().top +
          window.scrollY -
          OVERLAP -
          viewportH / 2 +
          cartH / 2
        : viewportH * 0.06;
      const endY = -viewportH * 0.12;
      const y = startY + (endY - startY) * progress;

      // Shrinks slightly as it settles, so arrival reads as "coming to rest".
      const scale = 1 - 0.14 * progress;

      wrap.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;

      // Fades out once it has settled and the page moves on.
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

    // Redraw once frames start landing.
    const warm = window.setInterval(() => {
      lastFrame = -1;
      update();
    }, 250);
    window.setTimeout(() => window.clearInterval(warm), 6000);

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.clearInterval(warm);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  // Reduced motion: a single still, no travel, no scrub.
  if (reduced !== false) {
    return null;
  }

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed z-[40] will-change-transform"
      style={{
        width: 'min(74vw, 26rem)',
        aspectRatio: '1 / 1',
        // The stage is centred; `transform` above supplies the travel.
        marginLeft: 'calc(min(74vw, 26rem) / -2)',
        marginTop: 'calc(min(74vw, 26rem) / -2)',
        left: '50%',
        top: '50%',
      }}
    >
      <canvas
        ref={canvasRef}
        width={CANVAS}
        height={CANVAS}
        className="h-full w-full"
        style={{ filter: 'drop-shadow(0 30px 50px rgb(0 0 0 / 45%))' }}
      />
    </div>
  );
}
