import type { Metadata } from 'next';
import EnergyCompareDetailClient from '../EnergyCompareDetailClient';

export const metadata: Metadata = {
  title: 'Geothermal Heat vs Zero-Point Energy: Core Thermodynamic Comparison',
  description: 'A professional physics exploration comparing continental crust thermal heat flow and isotope decay to the irreducible zero-point energy of empty space.',
  alternates: {
    canonical: '/energy-comparisons/geothermal',
  },
  keywords: [
    'Geothermal energy vs zero point energy',
    'crustal heat flux quantum physics',
    'radioactive decay thermal reservoirs',
    'Carnot limit geothermal power',
    'vacuum field baseline at zero Kelvin'
  ],
  openGraph: {
    title: 'Geothermal Heat vs Zero-Point Energy | Technical Vetting',
    description: 'Compare geological hot rock aquifers with the cold, constant ground-state field fluctuations present throughout the universe.',
    url: 'https://www.izpe.com/energy-comparisons/geothermal',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Geothermal Heat vs ZPE | Academic Vetting',
    description: 'Analyzing finite subterranean heat flow gradients vs lorentz-invariant vacuum zero-point states.',
  }
};

export default function Page() {
  return <EnergyCompareDetailClient energyId="geothermal" />;
}
