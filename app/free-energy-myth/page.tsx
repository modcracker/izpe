import type { Metadata } from 'next';
import FreeEnergyMythPageClient from './FreeEnergyMythPageClient';

export const metadata: Metadata = {
  title: 'The "Free Energy" Myth & Thermodynamics',
  description: 'A scientific analysis of free energy generator claims, overunity engine hoaxes, and the established physical barriers under the First and Second Laws of Thermodynamics.',
  alternates: {
    canonical: '/free-energy-myth',
  },
  keywords: [
    'Free energy myth',
    'ZPE overunity',
    'perpetual motion machines',
    'First law of thermodynamics',
    'Second law of thermodynamics',
    'energy gradient work',
    'scientific debunking',
    'overunity generators hoax',
    'conserved energy physics'
  ],
  openGraph: {
    title: 'The "Free Energy" Myth: Quantum Skepticism & Facts',
    description: 'We separate real quantum vacuum calculations from online overunity assertions with rigorous, accredited thermomechanical equations.',
    url: 'https://izpe.com/free-energy-myth',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thermodynamics vs. The "Free Energy" Myth',
    description: 'Discover why drawing net mechanical power from empty space ground states violates the conservation of energy.',
  }
};

export default function Page() {
  return <FreeEnergyMythPageClient />;
}
