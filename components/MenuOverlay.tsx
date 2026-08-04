'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { site } from '@/content/site';
import { gsap, EASE, DURATION, prefersReducedMotion } from '@/lib/motion';

/**
 * Full-viewport menu. Bone ground, ink type, right-aligned and oversized.
 *
 * Items reveal with a staggered clip-path mask. Hovering one drops every
 * sibling to 25% — the list dims around whatever you are pointing at.
 */

type MenuOverlayProps = {
  open: boolean;
  onClose: () => void;
};

export default function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<Element | null>(null);

  // Reveal / conceal
  useEffect(() => {
    const root = rootRef.current;
    const list = listRef.current;
    if (!root || !list) return;

    const items = list.querySelectorAll<HTMLElement>('[data-menu-item]');
    const reduced = prefersReducedMotion();

    if (open) {
      openerRef.current = document.activeElement;
      const ctx = gsap.context(() => {
        gsap.set(root, { visibility: 'visible', pointerEvents: 'auto' });
        gsap.fromTo(
          root,
          { opacity: 0 },
          { opacity: 1, duration: reduced ? 0.2 : 0.5, ease: EASE.inOut }
        );

        if (reduced) {
          gsap.set(items, { clipPath: 'inset(0% 0% 0% 0%)', yPercent: 0 });
        } else {
          gsap.fromTo(
            items,
            { clipPath: 'inset(0% 0% 100% 0%)', yPercent: 40 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              yPercent: 0,
              duration: DURATION.mask,
              ease: EASE.mask,
              stagger: 0.06,
            }
          );
        }
      }, root);

      // Focus the close control so keyboard users land inside the trap.
      const id = window.setTimeout(() => closeRef.current?.focus(), 60);
      return () => {
        ctx.revert();
        window.clearTimeout(id);
      };
    }

    const tween = gsap.to(root, {
      opacity: 0,
      duration: reduced ? 0.2 : 0.4,
      ease: EASE.inOut,
      onComplete: () => {
        gsap.set(root, { visibility: 'hidden', pointerEvents: 'none' });
      },
    });

    return () => {
      tween.kill();
    };
  }, [open]);

  // Escape to close, and return focus to whatever opened it.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        (openerRef.current as HTMLElement | null)?.focus?.();
        return;
      }

      if (event.key !== 'Tab') return;

      // Focus trap.
      const focusables = rootRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  // Lock the page behind the overlay.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Sibling dimming.
  const onItemEnter = (index: number) => {
    if (prefersReducedMotion()) return;
    const items =
      listRef.current?.querySelectorAll<HTMLElement>('[data-menu-item]');
    if (!items) return;
    items.forEach((item, i) => {
      gsap.to(item, {
        opacity: i === index ? 1 : 0.25,
        duration: 0.4,
        ease: EASE.inOut,
        overwrite: 'auto',
      });
    });
  };

  const onListLeave = () => {
    const items =
      listRef.current?.querySelectorAll<HTMLElement>('[data-menu-item]');
    if (!items) return;
    gsap.to(items, {
      opacity: 1,
      duration: 0.4,
      ease: EASE.inOut,
      overwrite: 'auto',
    });
  };

  return (
    <div
      ref={rootRef}
      id="menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Hovedmenu"
      // `inert` keeps the closed overlay out of the tab order and the
      // accessibility tree without needing display:none, which would break
      // the fade. React 19 passes it through as a real boolean attribute.
      inert={!open}
      className="fixed inset-0 z-[120] bg-bone text-ink"
      style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}
    >
      <div className="gutter flex h-full flex-col">
        <div className="flex items-center justify-between pt-[clamp(1.5rem,3vh,2.25rem)]">
          {/* Bone ground — always the black mark here. */}
          <Link
            href="/"
            onClick={onClose}
            aria-label="Macinato — til forsiden"
            className="block"
          >
            <Logo variant="dark" height={22} />
          </Link>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="wipe-underline text-eyebrow font-medium uppercase tracking-eyebrow text-ink"
          >
            Luk
          </button>
        </div>

        <nav
          aria-label="Hovedmenu"
          className="flex flex-1 items-center justify-end"
        >
          <ul
            ref={listRef}
            onMouseLeave={onListLeave}
            className="flex w-full flex-col items-end gap-[0.1em] pb-[10vh] text-right"
          >
            {site.nav.map((item, index) => (
              <li key={item.href} className="overflow-hidden">
                <Link
                  href={item.href}
                  onClick={onClose}
                  data-menu-item
                  onMouseEnter={() => onItemEnter(index)}
                  onFocus={() => onItemEnter(index)}
                  onBlur={onListLeave}
                  className="block text-menu font-bold tracking-display"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
