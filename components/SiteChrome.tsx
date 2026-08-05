import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

/**
 * The original brand shell — header, footer and grain.
 *
 * The front page does not use it: that page runs the Apple-idiom layout with
 * its own slim nav, and its governing rule is that nothing exists on it except
 * the headline, the image and the cart. Every interior page wraps itself in
 * this instead, so the two systems stay cleanly separated rather than fighting
 * inside one root layout.
 */
export default function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
