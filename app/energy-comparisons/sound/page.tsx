import type { Metadata } from 'next';
import EnergyCompareDetailClient from '../EnergyCompareDetailClient';

export const metadata: Metadata = {
  title: 'Acoustic Sound vs Zero-Point Energy: Medium Waves vs Vacuum Fields',
  description: 'Analyze why sound mechanical waves require an elastic matter medium to propagate while zero-point energy fields persist in an absolute void.',
  alternates: {
    canonical: '/energy-comparisons/sound',
  },
  keywords: [
    'Acoustic sound vs zero point energy',
    'sound propagation vacuum physics',
    'elastic medium wave mechanics',
    'zero point phonons lattice vibration',
    'compression waves subatomic fields'
  ],
  openGraph: {
    title: 'Acoustic Sound vs Zero-Point Energy | Technical Vetting',
    description: 'Contrast coherent atomic compression waves (sound) with the chaotic virtual field perturbations (ZPE) present in a total physical vacuum.',
    url: 'https://www.izpe.com/energy-comparisons/sound',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Acoustic Sound vs ZPE | Academic Vetting',
    description: 'Analyzing physical medium acoustic longitudinal waves vs independent background spacetime zero-point modes.',
  }
};

export default function Page() {
  return <EnergyCompareDetailClient energyId="sound" />;
}
