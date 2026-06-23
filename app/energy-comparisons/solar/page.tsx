import type { Metadata } from 'next';
import EnergyCompareDetailClient from '../EnergyCompareDetailClient';

export const metadata: Metadata = {
  title: 'Solar Energy vs Zero-Point Energy: Core Physical Disconnect',
  description: 'A scientific analysis of propagating solar wave photons vs subatomic quantum vacuum fluctuations in absolute space. Discover why solar current collection succeeds while ZPE stays constant.',
  alternates: {
    canonical: '/energy-comparisons/solar',
  },
  keywords: [
    'Solar energy vs Zero-point energy',
    'excited state photon emission physics',
    'Heisenberg uncertainty limits solar',
    'photovoltaic semiconductor vacuum ZPE',
    'quantum vacuum science differences'
  ],
  openGraph: {
    title: 'Solar Energy vs Zero-Point Energy | Technical Vetting',
    description: 'Contrast electromagnetic solar energy radiation waves with the baseline quantum field ground states present in complete cosmic darkness.',
    url: 'https://www.izpe.com/energy-comparisons/solar',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Solar Energy vs ZPE | Academic Vetting',
    description: 'We deconstruct propagating solar photon dynamics versus baseline zero-point virtual pressure states.',
  }
};

export default function Page() {
  return <EnergyCompareDetailClient energyId="solar" />;
}
