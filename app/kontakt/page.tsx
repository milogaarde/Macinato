import type { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import ContactForm from '@/components/ui/ContactForm';
import { site } from '@/content/site';

const page = site.pages.kontakt;

export const metadata: Metadata = {
  title: 'Kontakt',
  description: page.intro,
  alternates: { canonical: '/kontakt' },
};

export default function KontaktPage() {
  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        headline={page.headline}
        intro={page.intro}
      />
      <ContactForm />
    </>
  );
}
