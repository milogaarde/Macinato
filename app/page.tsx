import Hero from '@/components/journey/Hero';
import Harvest from '@/components/journey/Harvest';
import Transport from '@/components/journey/Transport';
import Cart from '@/components/journey/Cart';
import Bags from '@/components/journey/Bags';
import CenterObject from '@/components/journey/CenterObject';
import ContactForm from '@/components/ui/ContactForm';
import { site } from '@/content/site';

/**
 * The scroll journey: farm → road → the cart → the cup, closing on the
 * enquiry form so a visitor can book without leaving the page.
 *
 * Two things make this read as one continuous movement rather than a stack of
 * five blocks:
 *
 *  - <JourneyStage> tweens the page background as the scroll crosses each
 *    section, so the colour never snaps.
 *  - <CenterObject> is a single bag fixed at the centre of the viewport that
 *    turns and shifts across the whole `#journey` range, so every section is
 *    the same object seen from a different point in the trip.
 */
export default function HomePage() {
  return (
    <>
      <Hero />

      <div id="journey" className="relative">
        <CenterObject />
        <Harvest />
        <Transport />
        <Cart />
        <Bags />
      </div>

      <ContactForm
        id="booking"
        eyebrow="05 — Booking"
        headline={site.pages.kontakt.headline}
        intro={site.pages.kontakt.intro}
      />
    </>
  );
}
