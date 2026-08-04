import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return site.nav.map((item) => ({
    url: `${site.url}${item.href === '/' ? '' : item.href}`,
    lastModified: now,
    changeFrequency: item.href === '/' ? 'monthly' : 'yearly',
    priority: item.href === '/' ? 1 : 0.7,
  }));
}
