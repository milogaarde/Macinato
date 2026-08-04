import type { Metadata, Viewport } from 'next';
import { Inter_Tight } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import { JourneyStage } from '@/components/JourneyStage';
import { site } from '@/content/site';
import './globals.css';

/**
 * Inter Tight, 400 and 700 only.
 *
 * The brief asked for Inter Tight or General Sans. Inter Tight is served by
 * next/font, which self-hosts the file and inlines the @font-face — no
 * third-party request, no layout shift, nothing to configure. General Sans
 * would have meant a manual Fontshare download and a slower first paint.
 */
const display = Inter_Tight({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '700'],
  variable: '--font-display',
  display: 'swap',
  // Danish copy leans on æ, ø and å.
  preload: true,
});

const url = site.url;

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: site.locale,
    url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/icon.svg' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#f4f1ec',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

/**
 * A coffee caterer is both a local business and a food service, so the graph
 * declares both types on one node rather than emitting two competing entities.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'FoodEstablishment'],
  '@id': `${url}/#business`,
  name: site.name,
  description: site.description,
  url,
  email: site.contact.email,
  telephone: site.contact.phone,
  servesCuisine: 'Kaffe',
  priceRange: '$$',
  image: `${url}/opengraph-image`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.contact.address.street,
    postalCode: site.contact.address.postalCode,
    addressLocality: site.contact.address.city,
    addressCountry: 'DK',
  },
  areaServed: { '@type': 'Country', name: 'Danmark' },
  sameAs: [site.contact.instagram.href],
  vatID: `DK${site.contact.cvr.replace(/\s+/g, '')}`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="da" className={display.variable}>
      <body>
        <a href="#indhold" className="skip-link">
          Spring til indhold
        </a>

        <JourneyStage>
          <SmoothScroll />
          <Header />
          <main id="indhold">{children}</main>
          <Footer />
        </JourneyStage>

        {/* Grain sits above everything except the header and the overlay. */}
        <div className="grain" aria-hidden="true" />

        {/*
          A plain <script>, not next/script.

          `strategy="afterInteractive"` injects the tag on hydration, so the
          structured data is absent from the server-rendered HTML — which is
          exactly where crawlers look for it. A bare tag in a server component
          ships inside the document.
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
