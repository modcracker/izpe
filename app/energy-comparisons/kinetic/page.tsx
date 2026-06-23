import type { Metadata } from 'next';
import EnergyCompareDetailClient from '../EnergyCompareDetailClient';

export const metadata: Metadata = {
  title: 'Mechanical Kinetic Energy vs Zero-Point Energy: Core Physical Disconnect',
  description: 'A scientific analysis of relative coordinate movement mechanics vs Lorentz-invariant vacuum states. Discover why spaceship movement cannot tap clean vacuum momentum.',
  alternates: {
    canonical: '/energy-comparisons/kinetic',
  },
  keywords: [
    'Kinetic energy vs Zero-point energy',
    'frame-relative coordinates systems moving mass physics',
    'Lorentz invariance quantum vacuum fluctuations',
    'momentum transfer mechanics physical collisions ZPE',
    'quantum vacuum science differences'
  ],
  openGraph: {
    title: 'Frame Relative Kinetic Energy vs Zero-Point Energy | Technical Vetting',
    description: 'We explore why physical kinetic energy is relative to the observer, whereas the quantum zero-point vacuum looks completely identical across all moving benchmarks.',
    url: 'https://www.izpe.com/energy-comparisons/kinetic',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kinetic Momentum vs ZPE | Academic Vetting',
    description: 'We analyze classical momentum equations and explain why subatomic fluctuations do not create relative momentum friction on moving space probes.',
  }
};

export default function Page() {
  return <EnergyCompareDetailClient energyId="kinetic" />;
}
