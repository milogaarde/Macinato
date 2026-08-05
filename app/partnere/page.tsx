import type { Metadata } from 'next';
import SiteChrome from '@/components/SiteChrome';
import PageHeader from '@/components/ui/PageHeader';
import PartnerGrid from '@/components/ui/PartnerGrid';
import { site } from '@/content/site';

const page = site.pages.partnere;

export const metadata: Metadata = {
  title: 'Partnere',
  description: page.intro,
  alternates: { canonical: '/partnere' },
};

export default function PartnerePage() {
  return (
    <SiteChrome>
      <PageHeader
        eyebrow={page.eyebrow}
        headline={page.headline}
        intro={page.intro}
      />
      <PartnerGrid />
    </SiteChrome>
  );
}
