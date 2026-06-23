import type { Metadata } from 'next';
import EnergyCompareDetailClient from '../EnergyCompareDetailClient';

export const metadata: Metadata = {
  title: 'Thermal Kinetic Energy vs Zero-Point Energy: Core Physical Disconnect',
  description: 'A scientific analysis of atomic heat vibration vs irreducible quantum mechanical fluctuations at absolute zero. Discover why heat engines work while ZPE remains constant.',
  alternates: {
    canonical: '/energy-comparisons/thermal',
  },
  keywords: [
    'Thermal energy vs Zero-point energy',
    'absolute zero 0 Kelvin physics',
    'average molecule kinetic agitation heat ZPE',
    'Heisenberg uncertainty limit atomic shivering',
    'quantum vacuum science differences'
  ],
  openGraph: {
    title: 'Thermal Kinetic Heat vs Zero-Point Energy | Technical Vetting',
    description: 'We explore why atomic heat vibration vanishes completely at 0 Kelvin, while zero-point subatomic shivering remains completely stable.',
    url: 'https://www.izpe.com/energy-comparisons/thermal',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thermal Energy vs ZPE | Academic Vetting',
    description: 'We contrast random temperature-driven atomic movement with the cold, constant ground-state fluctuations of quantum electrodynamics.',
  }
};

export default function Page() {
  return <EnergyCompareDetailClient energyId="thermal" />;
}
