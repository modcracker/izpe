import type { Metadata } from 'next';
import EnergyCompareDetailClient from '../EnergyCompareDetailClient';

export const metadata: Metadata = {
  title: 'Atmospheric Wind Energy vs Zero-Point Energy: Core Physical Disconnect',
  description: 'A scientific analysis of convective macroscopic gaseous air draft movement vs isotropic micro-electrodynamic vacuum pressure. Discover why wind turbine rotors excel while ZPE stays static.',
  alternates: {
    canonical: '/energy-comparisons/wind',
  },
  keywords: [
    'Wind energy vs Zero-point energy',
    'atmospheric kinetic fluid movement physics',
    'Betz limit wind turbine conversion',
    'isotropic quantum vacuum static pressure',
    'quantum vacuum science differences'
  ],
  openGraph: {
    title: 'Atmospheric Wind Flux vs Zero-Point Energy | Technical Vetting',
    description: 'A comparison demonstrating why high-to-low weather pressure gradients generate breeze work, whereas uniform zero-point states hold complete physical equilibrium.',
    url: 'https://www.izpe.com/energy-comparisons/wind',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wind Energy vs ZPE | Academic Vetting',
    description: 'We outline the differences separating weather mass air pressure vectors from homogeneous, stationary quantum ground state baselines.',
  }
};

export default function Page() {
  return <EnergyCompareDetailClient energyId="wind" />;
}
