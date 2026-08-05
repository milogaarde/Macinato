import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const runtime = 'edge';
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * The share card is the same design language as the site: bone ground, ink
 * type, one full stop, nothing else. Rendered at build/request time by
 * next/og rather than shipped as a static file, so it stays in sync with
 * content/site.ts.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#f4f1ec',
        padding: '72px',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          fontSize: 22,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: '#b08968',
          fontWeight: 500,
        }}
      >
        Macinato
      </div>

      <div
        style={{
          display: 'flex',
          fontSize: 112,
          lineHeight: 1,
          letterSpacing: '-0.035em',
          fontWeight: 700,
          color: '#0a0707',
          maxWidth: '90%',
        }}
      >
        {site.front.hero.headline}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          fontSize: 26,
          letterSpacing: '-0.01em',
          color: '#0a0707',
        }}
      >
        <span>{site.front.hero.line}</span>
        <span style={{ color: '#b08968' }}>macinato.dk</span>
      </div>
    </div>,
    size
  );
}
