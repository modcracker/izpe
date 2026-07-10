import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { TimelineSkeleton } from '@/components/SkeletonLoader';

const TimelinePageClient = dynamic(() => import('./TimelinePageClient'), {
  loading: () => <TimelineSkeleton />,
});

export const metadata: Metadata = {
  title: 'Historical Timeline of Zero-Point Energy',
  description: 'Track the physical and conceptual history of quantum vacuum ground states: from Max Planck’s blackbody radiation quanta in 1900 to modern nanotechnology stiction solutions.',
  alternates: {
    canonical: '/timeline',
  },
  keywords: [
    'Zero-Point Energy timeline',
    'history of physics',
    'Max Planck quantum',
    'Albert Einstein',
    'Otto Stern',
    'Werner Heisenberg',
    'Hendrik Casimir prediction',
    'Steve Lamoreaux experiment',
    'quantum vacuum history'
  ],
  openGraph: {
    title: 'A History of the Idea: Quantum Vacuum Timeline',
    description: 'Track the physical evolution of zero-point vacuum energy fields from Planck’s early blackbody equations to nanotechnology.',
    url: 'https://izpe.com/timeline',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Historical Timeline of Zero-Point Energy',
    description: 'Track the physical evolution of zero-point vacuum energy fields from 1900 to the present.',
  }
};

export default function Page() {
  return <TimelinePageClient />;
}
