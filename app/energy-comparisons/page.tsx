import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { ComparisonsSkeleton } from '@/components/SkeletonLoader';

const EnergyComparisonsPageClient = dynamic(() => import('./EnergyComparisonsPageClient'), {
  loading: () => <ComparisonsSkeleton />,
});

export const metadata: Metadata = {
  title: 'Quantum Energy Comparisons & Zero-Point Physics Index',
  description: 'Explore the definitive physical differences separating Zero Point Energy (ZPE) from traditional energy sources like Solar, Nuclear, Thermal, Wind, Chemical, and Kinetic energies.',
  alternates: {
    canonical: '/energy-comparisons',
  },
  keywords: [
    'zero point energy comparisons',
    'ZPE vs solar energy',
    'quantum vacuum vs nuclear energy',
    'molecular bond vs zero point',
    'interactive zero point energy',
    'physics ground state contrast'
  ],
  openGraph: {
    title: 'Zero-Point Energy vs Traditional Energy Core Index',
    description: 'A scientifically academic breakdown exploring the structural boundaries separating quantum ground-states from mechanical, thermodynamic, chemical, and nuclear energy vectors.',
    url: 'https://www.izpe.com/energy-comparisons',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IZPE | Quantum Energy Comparisons Hub',
    description: 'Review the mathematical and physical contrasts demonstrating why ground-state energy density cannot be harvested for net mechanical power.',
  }
};

export default function Page() {
  return <EnergyComparisonsPageClient />;
}
