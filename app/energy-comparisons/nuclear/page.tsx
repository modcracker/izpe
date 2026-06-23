import type { Metadata } from 'next';
import EnergyCompareDetailClient from '../EnergyCompareDetailClient';

export const metadata: Metadata = {
  title: 'Nuclear Binding Energy vs Zero-Point Energy: Core Physical Disconnect',
  description: 'A scientific analysis of atomic mass deficits under E=mc² vs uniform subatomic quantum field vacuum fluctuations. Discover why nuclear fission excels while ZPE remains constant.',
  alternates: {
    canonical: '/energy-comparisons/nuclear',
  },
  keywords: [
    'Nuclear binding vs Zero-point energy',
    'mass defect atomic fission physics',
    'residual strong nuclear force QCD ZPE',
    'Heisenberg uncertainty limits',
    'quantum vacuum science differences'
  ],
  openGraph: {
    title: 'Nuclear Binding Energy vs Zero-Point Energy | Technical Vetting',
    description: 'We contrast nuclear mass deficit thermal release reactions with baseline quantum field ground states present inside all vacant spacetime.',
    url: 'https://www.izpe.com/energy-comparisons/nuclear',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nuclear Energy vs ZPE | Academic Vetting',
    description: 'A technical analysis demonstrating why nuclear restructuring releases work while uniform space zero-point states remain resting.',
  }
};

export default function Page() {
  return <EnergyCompareDetailClient energyId="nuclear" />;
}
