/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    // AVIF first, WebP as the fallback modern format.
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920, 2560],
    imageSizes: [128, 256, 384, 512, 768],
  },

  // The two wordmarks are imported as React components so they stay real
  // vector geometry in the DOM — never rasterised, never `filter: invert()`.
  webpack(config) {
    const fileLoaderRule = config.module.rules.find((rule) =>
      rule.test?.test?.('.svg')
    );

    if (fileLoaderRule) {
      fileLoaderRule.exclude = /\.svg$/i;
    }

    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            // The wordmarks carry their own <style> block with the brand fill.
            // Keep it — that is what makes the two files genuinely different.
            svgo: false,
            titleProp: true,
            svgProps: { focusable: 'false' },
          },
        },
      ],
    });

    return config;
  },

  turbopack: {
    rules: {
      '*.svg': {
        loaders: [
          {
            loader: '@svgr/webpack',
            options: { svgo: false, titleProp: true },
          },
        ],
        as: '*.js',
      },
    },
  },
};

export default nextConfig;
