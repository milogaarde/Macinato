import type { Metadata } from 'next';
import SiteChrome from '@/components/SiteChrome';
import PageHeader from '@/components/ui/PageHeader';
import OfferingRows from '@/components/ui/OfferingRows';
import { site } from '@/content/site';

const page = site.pages.ydelser;

export const metadata: Metadata = {
  title: 'Ydelser',
  description: page.intro,
  alternates: { canonical: '/ydelser' },
};

export default function YdelserPage() {
  return (
    <SiteChrome>
      <PageHeader
        eyebrow={page.eyebrow}
        headline={page.headline}
        intro={page.intro}
      />
      <OfferingRows />
    </SiteChrome>
  );
}
