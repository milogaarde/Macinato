import Link from 'next/link';
import ApNav from '@/components/apple/ApNav';
import RingCursor from '@/components/apple/RingCursor';
import CartStage from '@/components/apple/CartStage';
import Stop, { type StopMedia } from '@/components/apple/Stop';
import ApReveal from '@/components/apple/ApReveal';
import { site } from '@/content/site';
import { BLUR } from '@/lib/blur';
import '@/app/apple.css';

/**
 * Front page, in Apple's product-page idiom.
 *
 * One idea per viewport. Content locked to a narrow centred column over
 * full-bleed inset media. Sections stitched with colour and negative space —
 * no rules, no borders, no shadows.
 *
 * The cart is the only thing that moves of its own accord, and it moves only
 * because you scroll: <CartStage> reads scroll position and resolves it to a
 * frame, a position and a scale, travelling from the hero and settling into
 * About Us.
 */

const blurFor: Record<string, string> = {
  '/journey/cart/cart-event.jpg': BLUR.cart,
  '/journey/harvest/harvest-poster.jpg': BLUR.harvest,
  '/journey/bags/bags.jpg': BLUR.bags,
};

export default function HomePage() {
  const { hero, stops, about, close } = site.front;

  return (
    <div className="ap">
      <RingCursor />
      <ApNav />
      <CartStage />

      {/* ---- Hero ---- */}
      <section
        data-luma="dark"
        aria-labelledby="hero-h"
        className="relative flex h-[100svh] items-start justify-center overflow-hidden"
        style={{ background: 'var(--ap-black)' }}
      >
        <div className="ap-col ap-col--hero relative z-10 px-6 pt-[8vh]">
          <ApReveal>
            <p className="ap-scrap-meta">Macinato / kaffevogn på hjul</p>
            <h1 id="hero-h" className="ap-display ap-h1">
              {hero.headline}
            </h1>
          </ApReveal>

          <ApReveal delay={120}>
            <p className="ap-body mx-auto mt-5">{hero.line}</p>
          </ApReveal>

          <ApReveal delay={240}>
            <div className="mt-6">
              <Link href={hero.cta.href} className="ap-glass">
                {hero.cta.label}
              </Link>
            </div>
          </ApReveal>
        </div>
      </section>

      {/* ---- About Us — where the cart settles ---- */}
      <section
        id={about.id}
        data-luma="dark"
        aria-labelledby="about-h"
        className="relative flex h-[100svh] items-end justify-center overflow-hidden"
        style={{ background: 'var(--ap-black)' }}
      >
        <div className="ap-col relative z-10 px-6 pb-[14vh]">
          <ApReveal>
            <h2 id="about-h" className="ap-display ap-h2">
              {about.headline}
            </h2>
          </ApReveal>
          <ApReveal delay={120}>
            <p className="ap-body mx-auto mt-7">{about.line}</p>
          </ApReveal>
        </div>
      </section>

      {/* ---- One idea per stop ---- */}
      <Stop
        {...stops[0]!}
        media={stops[0]!.media as StopMedia}
        blurDataURL={blurFor[stops[0]!.media.src]}
      />
      <Stop
        {...stops[1]!}
        media={stops[1]!.media as StopMedia}
        blurDataURL={blurFor['/journey/harvest/harvest-poster.jpg']}
      />
      <Stop
        {...stops[2]!}
        media={stops[2]!.media as StopMedia}
        blurDataURL={blurFor[stops[2]!.media.src]}
      />

      {/* ---- Close ---- */}
      <section
        data-luma="dark"
        aria-labelledby="close-h"
        className="relative flex h-[100svh] items-center justify-center"
        style={{ background: 'var(--ap-black)' }}
      >
        <div className="ap-col px-6">
          <ApReveal>
            <h2 id="close-h" className="ap-display ap-h2">
              {close.headline}
            </h2>
          </ApReveal>
          <ApReveal delay={120}>
            <p className="ap-body mx-auto mt-7">{close.line}</p>
          </ApReveal>
          <ApReveal delay={240}>
            <div className="mt-9">
              <Link href={close.cta.href} className="ap-glass">
                {close.cta.label}
              </Link>
            </div>
          </ApReveal>
        </div>
      </section>
    </div>
  );
}
