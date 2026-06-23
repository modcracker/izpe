import type { Metadata } from 'next';
import EnergyCompareDetailClient from '../EnergyCompareDetailClient';

export const metadata: Metadata = {
  title: 'Molecular Chemical Energy vs Zero-Point Energy: Core Physical Disconnect',
  description: 'A scientific analysis of atomic valence electronic potential shufflings vs fundamental electrodynamic background baseline space fluctuations. Discover why combustion works while ZPE remains static.',
  alternates: {
    canonical: '/energy-comparisons/chemical',
  },
  keywords: [
    'Chemical energy vs Zero-point energy',
    'valence electron orbital rearrangement bond physics',
    'Gibbs free energy molecular reaction delta G H',
    'van der Waals dispersion forces quantum ZPE',
    'quantum vacuum science differences'
  ],
  openGraph: {
    title: 'Chemical bond potentials vs Zero-Point Energy | Technical Vetting',
    description: 'We deconstruct why rearrangement of electronic valence charges yields chemical reactions, whereas space ground-state field lines are already at minimum potential.',
    url: 'https://www.izpe.com/energy-comparisons/chemical',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chemical Potential vs ZPE | Academic Vetting',
    description: 'We discuss standard valence bonds and why subatomic zero-point oscillations outline van der Waals interactions without acting as static burn-rate fuels.',
  }
};

export default function Page() {
  return <EnergyCompareDetailClient energyId="chemical" />;
}
