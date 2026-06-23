import type { Metadata } from 'next';
import HomePageClient from './HomePageClient';

export const metadata: Metadata = {
  title: 'IZPE - Interactive Zero Point Energy | Quantum Vacuum Science',
  description: 'An interactive science portal exploring quantum zero-point energy, vacuum fluctuations, the Casimir effect, and scientifically debunking overunity free-energy myths.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Zero-point energy',
    'quantum vacuum science',
    'Casimir effect',
    'vacuum fluctuations',
    'Heisenberg uncertainty principle',
    'free energy debunked',
    'overunity myth',
    'subatomic quantum mechanics'
  ],
  openGraph: {
    title: 'IZPE - Interactive Zero Point Energy',
    description: 'An interactive science portal exploring quantum zero-point energy, vacuum fluctuations, the Casimir effect, and scientifically debunking overunity free-energy myths.',
    url: 'https://izpe.com',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IZPE - Quantum Vacuum Science',
    description: 'Discover why zero-point energy exists, how the Casimir effect is measured, and why overunity claims violate thermodynamic laws.',
  }
};

export default function Page() {
  return <HomePageClient />;
}
