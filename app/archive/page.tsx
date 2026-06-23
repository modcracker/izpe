import type { Metadata } from 'next';
import ArchiveClient from './ArchiveClient';

export const metadata: Metadata = {
  title: 'Quantum Vacuum & Zero-Point Energy Archive (100+ Topics)',
  description: 'A comprehensive educational database documenting over 100 topics in quantum vacuum dynamics, zero-point energy theories, vacuum propulsion physics, and thermodynamics debunking.',
  alternates: {
    canonical: '/archive',
  },
  keywords: [
    'Quantum vacuum database',
    'zero-point energy archive',
    'energy conservation physics',
    'Casimir effect list',
    'physics debunking library',
    'Heisenberg uncertainty',
    'vacuum fluctuation references'
  ],
  openGraph: {
    title: 'Quantum Vacuum & Zero-Point Energy Archive',
    description: 'Browse over 100 interactive reference topics covering Casimir force equations, quantum propulsion concepts, and thermodynamic debunking guides.',
    url: 'https://izpe.com/archive',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quantum Zero-Point Energy Archive',
    description: 'An expansive interactive scientific index covering 100+ quantum physics and thermodynamics concepts.',
  }
};

export default function Page() {
  return <ArchiveClient />;
}
