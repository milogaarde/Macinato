'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Fade and rise, 20px, ease-out, once. Nothing moves unless scroll brings it
 * into view — there are no autoplaying entrances on this page.
 */
export default function ApReveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          window.setTimeout(() => setShown(true), delay);
          observer.disconnect();
        }
      },
      { rootMargin: '-8% 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className="ap-rise" data-in={shown}>
      {children}
    </div>
  );
}
