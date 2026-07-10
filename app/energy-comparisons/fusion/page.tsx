import type { Metadata } from 'next';
import EnergyCompareDetailClient from '../EnergyCompareDetailClient';

export const metadata: Metadata = {
  title: 'Nuclear Fusion vs Zero-Point Energy: High-Energy Plasma vs Vacuum Floor',
  description: 'An in-depth scientific look comparing high-temperature light-nuclei coalescence fusion reactions with the cold quantum mechanical zero-point ground state.',
  alternates: {
    canonical: '/energy-comparisons/fusion',
  },
  keywords: [
    'Nuclear fusion vs zero point energy',
    'thermonuclear reaction quantum vacuum',
    'Coulomb barrier quantum tunneling',
    'deuterium tritium fusion energy',
    'ground state minimum kinetic vibration'
  ],
  openGraph: {
    title: 'Nuclear Fusion vs Zero-Point Energy | Technical Vetting',
    description: 'We contrast million-degree hydrogen plasma fusion with the stable, uniform subatomic field perturbations present in complete dark voids.',
    url: 'https://www.izpe.com/energy-comparisons/fusion',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nuclear Fusion vs ZPE | Academic Vetting',
    description: 'A study on relativistic mass-defect mergers versus lorentz-invariant baseline field oscillations.',
  }
};

export default function Page() {
  return <EnergyCompareDetailClient energyId="fusion" />;
}
