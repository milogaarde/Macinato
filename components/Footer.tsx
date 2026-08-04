'use client';

import { useRef } from 'react';
import Logo from '@/components/Logo';
import MaskText from '@/components/ui/MaskText';
import { usePalette } from '@/components/JourneyStage';
import { site } from '@/content/site';

/**
 * Section 5 — the closing call and the footer, as one ink-coloured block.
 *
 * The palette lands here and stays: this is the end of the journey, so the
 * background stops moving.
 */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  usePalette(ref, '--ink', '--bone', '--clay-on-ink', 'dark');

  const { contact } = site;
  const telHref = `tel:${contact.phone.replace(/\s+/g, '')}`;

  return (
    <footer
      ref={ref}
      className="relative pt-[var(--section-y)]"
      // The journey tween drives the page background, but the footer must be
      // ink even on interior pages, where no journey is running.
      style={
        {
          backgroundColor: 'var(--ink)',
          color: 'var(--bone)',
          '--page-muted': 'var(--clay-on-ink)',
        } as React.CSSProperties
      }
    >
      <div className="gutter">
        <MaskText
          as="h2"
          className="max-w-[12ch] text-cta font-bold tracking-display"
        >
          {site.cta.headline}
        </MaskText>

        <div className="mt-[clamp(3rem,8vw,6rem)] flex flex-col gap-[clamp(1rem,2vw,1.5rem)]">
          <a
            href={`mailto:${contact.email}`}
            className="wipe-underline w-fit text-[clamp(1.35rem,3.5vw,2.75rem)] font-bold tracking-display"
          >
            {contact.email}
          </a>
          <a
            href={telHref}
            className="wipe-underline w-fit text-[clamp(1.35rem,3.5vw,2.75rem)] font-bold tracking-display"
          >
            {contact.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Footer rule */}
      <div
        className="mt-[clamp(5rem,12vw,10rem)] h-px w-full"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--clay) 40%, transparent)',
        }}
      />

      <div className="gutter flex flex-col gap-[clamp(2rem,5vw,3rem)] py-[clamp(2.5rem,5vw,4rem)]">
        <Logo variant="light" height={40} />

        <div className="grid gap-6 text-[0.78rem] leading-[1.7] tracking-body text-muted sm:grid-cols-2 lg:grid-cols-4">
          <address className="not-italic">
            {contact.address.street}
            <br />
            {contact.address.postalCode} {contact.address.city}
            <br />
            {contact.address.country}
          </address>

          <p>
            CVR-nr.
            <br />
            {contact.cvr}
          </p>

          <p>
            <a
              href={contact.instagram.href}
              className="wipe-underline"
              target="_blank"
              rel="noreferrer noopener"
            >
              {contact.instagram.label}
            </a>
            <br />
            {contact.instagram.handle}
          </p>

          <p className="sm:text-left lg:text-right">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
