import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import StoryColumn from '@/components/ui/StoryColumn';
import { site } from '@/content/site';

const page = site.pages.omOs;

export const metadata: Metadata = {
  title: 'Om os',
  description: page.body[0],
  alternates: { canonical: '/om-os' },
};

export default function OmOsPage() {
  return (
    <>
      <PageHeader eyebrow={page.eyebrow} headline={page.headline} />
      <StoryColumn />
    </>
  );
}
