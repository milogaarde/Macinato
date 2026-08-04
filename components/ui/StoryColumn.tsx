'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { FadeUp } from '@/components/ui/MaskText';
import { usePalette } from '@/components/JourneyStage';
import { site } from '@/content/site';
import { BLUR } from '@/lib/blur';

/**
 * One long-form column at 62ch with generous leading, broken once by a
 * full-bleed image. The break falls after the second paragraph — late enough
 * that the reader is committed, early enough that the column doesn't tire.
 */
export default function StoryColumn() {
  const ref = useRef<HTMLElement>(null);
  usePalette(ref, '--bone', '--ink', '--clay-on-bone', 'light');

  const page = site.pages.omOs;
  const [first, second, ...rest] = page.body;

  return (
    <article ref={ref} className="pb-[var(--section-y)]">
      <div className="gutter">
        <div className="measure">
          {[first, second].filter(Boolean).map((paragraph) => (
            <FadeUp key={paragraph?.slice(0, 24)}>
              <p className="mb-8 text-[clamp(1rem,1.2vw,1.15rem)] leading-[1.55] tracking-body">
                {paragraph}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>

      <figure className="relative my-[clamp(4rem,10vw,9rem)] aspect-[16/9] w-full overflow-hidden">
        <Image
          src="/journey/cart/cart-event.jpg"
          alt={page.imageAlt}
          fill
          sizes="100vw"
          className="object-cover"
          placeholder="blur"
          blurDataURL={BLUR.cart}
        />
      </figure>

      <div className="gutter">
        <div className="measure">
          {rest.map((paragraph) => (
            <FadeUp key={paragraph.slice(0, 24)}>
              <p className="mb-8 text-[clamp(1rem,1.2vw,1.15rem)] leading-[1.55] tracking-body">
                {paragraph}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </article>
  );
}
