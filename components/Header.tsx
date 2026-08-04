'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/Logo';
import MenuOverlay from '@/components/MenuOverlay';
import { useJourneySurface } from '@/components/JourneyStage';

/**
 * Fixed, transparent, nothing in it but the mark and the word Menu.
 *
 * DESIGN NOTE — why this is not `mix-blend-mode: difference`:
 *
 * The brief asked for difference blending so the header stays legible over
 * every section, and separately asked <Logo variant="auto"> to cross-fade
 * between the two real wordmarks as the journey background tweens. Those two
 * instructions cannot both hold — difference blending recolours the mark
 * itself, which makes the cross-fade invisible and, worse, off-brand: white
 * differenced against --leaf (#5A6B4F) resolves to a lavender (#A594B0) that
 * appears nowhere in the palette.
 *
 * The cross-fade achieves the same goal — legibility over any ground — while
 * keeping the mark in real brand colours, so that is what ships. See README
 * § Design decisions.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const surface = useJourneySurface();

  // Close on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[110]">
        <div className="gutter flex items-center justify-between pt-[clamp(1.5rem,3vh,2.25rem)]">
          {/*
            Clear space: the padding here is >= the cap-height of the M at
            both sizes, so nothing ever crowds the mark.
          */}
          <Link
            href="/"
            aria-label="Macinato — til forsiden"
            className="pointer-events-auto block py-2 pr-6"
          >
            <span className="hidden sm:block">
              <Logo height={22} revealOnMount />
            </span>
            <span className="block sm:hidden">
              <Logo height={18} revealOnMount />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menu-overlay"
            className="wipe-underline pointer-events-auto py-2 pl-6 text-eyebrow font-medium uppercase tracking-eyebrow transition-colors duration-[350ms] ease-heavy"
            // Matches the wordmark's cross-fade, so the two sides of the bar
            // change together rather than one lagging the other.
            style={{ color: surface === 'dark' ? 'var(--bone)' : 'var(--ink)' }}
          >
            Menu
          </button>
        </div>
      </header>

      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
