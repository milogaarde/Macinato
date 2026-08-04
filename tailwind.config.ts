import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        bone: 'var(--bone)',
        sand: 'var(--sand)',
        clay: 'var(--clay)',
        espresso: 'var(--espresso)',
        leaf: 'var(--leaf)',
        muted: 'var(--page-muted)',
      },
      fontFamily: {
        sans: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // The three typographic sizes the whole site is built from.
        hero: ['clamp(3.5rem, 11vw, 12rem)', { lineHeight: '0.92' }],
        section: ['clamp(2.5rem, 6vw, 6rem)', { lineHeight: '0.92' }],
        menu: ['clamp(3rem, 9vw, 8rem)', { lineHeight: '0.95' }],
        cta: ['clamp(2.5rem, 8vw, 9rem)', { lineHeight: '0.92' }],
        eyebrow: ['0.7rem', { lineHeight: '1', letterSpacing: '0.22em' }],
      },
      letterSpacing: {
        display: '-0.035em',
        body: '-0.01em',
        eyebrow: '0.22em',
      },
      maxWidth: {
        measure: '62ch',
      },
      transitionTimingFunction: {
        // Matches gsap power2.inOut / expo.out closely enough for CSS work.
        heavy: 'cubic-bezier(0.65, 0, 0.35, 1)',
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
