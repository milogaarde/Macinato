'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

/**
 * A thin ring that replaces the pointer.
 *
 * It lags the real cursor slightly (a 0.18 lerp per frame), expands and softens
 * over anything interactive, and contracts on press. Driven by rAF rather than
 * a transition on every mousemove, so the lag stays smooth instead of stepping.
 *
 * Only mounts where a real pointer exists — never on touch, never under
 * reduced motion.
 */
export default function RingCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches)
      return;

    const ring = ref.current;
    if (!ring) return;

    document.documentElement.classList.add('ap-cursor-active');

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };
    let raf = 0;
    let visible = false;

    const onMove = (event: MouseEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;

      if (!visible) {
        visible = true;
        // Jump on the first sighting so the ring doesn't fly in from centre.
        current.x = target.x;
        current.y = target.y;
        ring.style.opacity = '1';
      }

      const interactive = (event.target as HTMLElement | null)?.closest?.(
        'a, button, input, select, textarea, [role="button"]'
      );
      ring.dataset.state = interactive ? 'hover' : 'idle';
    };

    const onDown = () => {
      ring.dataset.state = 'down';
    };
    const onUp = (event: MouseEvent) => onMove(event);
    const onLeave = () => {
      ring.style.opacity = '0';
      visible = false;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;
      ring.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('ap-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="ap-cursor"
      data-state="idle"
      style={{ opacity: 0 }}
      aria-hidden="true"
    />
  );
}
