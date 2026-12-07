import type { Metadata } from 'next';
import { LandingScreen } from '@/context/landing/UI/LandingScreen';
import { LANDING_URL, SEO } from '@shared/seo/site';

export const metadata: Metadata = {
  title: SEO.title,
  alternates: { canonical: LANDING_URL },
  robots: { index: true, follow: true },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'waHub',
  url: LANDING_URL,
  description: SEO.description,
  image: SEO.image,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  author: { '@type': 'Person', name: 'Ismael Hurtado Vargas', url: 'https://ismaelhv.com/' },
};

export default function RootPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandingScreen />
    </>
  );
}
