import type { Metadata } from 'next';
import EnergyCompareDetailClient from '../EnergyCompareDetailClient';

export const metadata: Metadata = {
  title: 'Hydroelectric Fluid Flow vs Zero-Point Energy: Fluid Dynamics Contrast',
  description: 'Understand the mechanical limits separating bulk molecular H2O water flows from the non-material, isotropic electromagnetic fields of the quantum vacuum.',
  alternates: {
    canonical: '/energy-comparisons/hydroelectric',
  },
  keywords: [
    'Hydroelectric vs zero point energy',
    'fluid dynamics vacuum physics',
    'Bernoulli principle quantum vacuum',
    'molecular water mass kinetic momentum',
    'Casimir pressure versus fluid head'
  ],
  openGraph: {
    title: 'Hydroelectric Fluid Flow vs Zero-Point Energy | Technical Vetting',
    description: 'Contrast high-pressure kinetic water turbine drops with the static, uniform baseline vacuum state of empty space.',
    url: 'https://www.izpe.com/energy-comparisons/hydroelectric',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hydroelectric vs ZPE | Academic Vetting',
    description: 'A study on macroscopic water molecular currents versus lorentz-invariant quantum background fields.',
  }
};

export default function Page() {
  return <EnergyCompareDetailClient energyId="hydroelectric" />;
}
