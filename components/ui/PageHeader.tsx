'use client';

import { useRef } from 'react';
import MaskText from '@/components/ui/MaskText';
import { usePalette } from '@/components/JourneyStage';

/**
 * Every interior page opens the same way: a full-viewport, type-only header
 * on bone. No image, no card, no decoration — just an eyebrow, an oversized
 * headline and a lot of air.
 */
export default function PageHeader({
  eyebrow,
  headline,
  intro,
}: {
  eyebrow: string;
  headline: string;
  intro?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  usePalette(ref, '--bone', '--ink', '--clay-on-bone', 'light');

  return (
    <section
      ref={ref}
      className="gutter flex min-h-[100svh] flex-col justify-end pb-[clamp(4rem,12vh,10rem)] pt-[clamp(8rem,20vh,14rem)]"
    >
      <p className="eyebrow">{eyebrow}</p>

      <MaskText
        as="h1"
        onMount
        delay={0.15}
        className="mt-[clamp(1.5rem,3vw,2.5rem)] max-w-[14ch] text-hero font-bold tracking-display"
      >
        {headline}
      </MaskText>

      {intro ? (
        <p className="measure mt-[clamp(2rem,4vw,3rem)] text-[clamp(1rem,1.4vw,1.25rem)] leading-[1.55] tracking-body text-muted">
          {intro}
        </p>
      ) : null}
    </section>
  );
}
