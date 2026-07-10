import type { Metadata } from 'next';
import EnergyCompareDetailClient from '../EnergyCompareDetailClient';

export const metadata: Metadata = {
  title: 'Gravitational Potential vs Zero-Point Energy: Physical Warp Contrast',
  description: 'An academic analysis of general relativistic spacetime gravity wells vs quantum vacuum ground-state field oscillations. Explore why vertical position gradient work operates differently than ZPE.',
  alternates: {
    canonical: '/energy-comparisons/gravitational',
  },
  keywords: [
    'Gravitational potential vs zero point energy',
    'spacetime curvature potential energy',
    'metric tensor vacuum baseline',
    'gravity well mechanics quantum',
    'Heisenberg uncertainty vs general relativity'
  ],
  openGraph: {
    title: 'Gravitational Potential vs Zero-Point Energy | Technical Vetting',
    description: 'Contrast gravity potential mass height gradients with the absolute baseline quantum field energy present in flat, empty cosmic spacetime.',
    url: 'https://www.izpe.com/energy-comparisons/gravitational',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gravitational Potential vs ZPE | Academic Vetting',
    description: 'We deconstruct spacetime metric warping dynamics versus baseline zero-point vacuum field pressure states.',
  }
};

export default function Page() {
  return <EnergyCompareDetailClient energyId="gravitational" />;
}
