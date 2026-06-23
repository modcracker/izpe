import type { Metadata } from 'next';
import FaqPageClient from './FaqPageClient';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQ)',
  description: 'Uncover objective, scientifically accurate answers to common queries regarding quantum thermodynamics, overunity theories, dark energy, and the Casimir effect.',
  alternates: {
    canonical: '/faq',
  },
  keywords: [
    'Zero-point energy FAQ',
    'NASA breakthrough propulsion physics',
    'Is ZPE dark energy',
    'Why is overunity impossible',
    'Casimir effect clean energy myth',
    'quantum vacuum fluctuations FAQ',
    'thermodynamic physical laws'
  ],
  openGraph: {
    title: 'Zero-Point Energy FAQ — Physics & Truths',
    description: 'Find objective answers to common queries regarding quantum thermodynamics and overunity free energy claims.',
    url: 'https://izpe.com/faq',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IZPE - Frequently Asked Questions',
    description: 'Uncover peer-reviewed answers to common questions on quantum vacuum mechanics and overunity assertions.',
  }
};

export default function Page() {
  return <FaqPageClient />;
}
