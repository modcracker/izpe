import type { Metadata } from 'next';
import ApplicationsPageClient from './ApplicationsPageClient';

export const metadata: Metadata = {
  title: 'Real-World Applications & Scientific Impact',
  description: 'While ZPE cannot serve as free fuel, its physics play an essential role in nanotechnology stiction mitigation, the cosmological constant in astrophysics, and Casimir force modulation.',
  alternates: {
    canonical: '/applications',
  },
  keywords: [
    'ZPE applications',
    'MEMS stiction mitigation nanotechnology',
    'cosmological constant dark energy',
    'Casimir force engineering microcomponents',
    'quantum vacuum technology',
    'physics lab high-accuracy instruments',
    'NASA space propulsion research'
  ],
  openGraph: {
    title: 'Real-World Applications & Impact of Zero-Point Energy',
    description: 'Explore how macro-engineering and micro-nanotechnology grapple with and utilize quantum vacuum forces.',
    url: 'https://izpe.com/applications',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zero-Point Energy: Real-World Applications',
    description: 'Learn why nanotechnology and cosmology depend heavily on calculating vacuum field fluctuations accurately.',
  }
};

export default function Page() {
  return <ApplicationsPageClient />;
}
