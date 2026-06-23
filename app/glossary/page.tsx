import type { Metadata } from 'next';
import GlossaryPageClient from './GlossaryPageClient';

export const metadata: Metadata = {
  title: 'Quantum Mechanical Glossary',
  description: 'Definitions of core subatomic concepts: Ground State, Vacuum Fluctuations, Virtual Particles, Casimir Force, Overunity, and Planck’s Constant.',
  alternates: {
    canonical: '/glossary',
  },
  keywords: [
    'quantum physics terms dictionary',
    'what is ground state physics',
    'definition of vacuum fluctuations',
    'what are virtual particles',
    'Casimir force definition',
    'overunity meaning',
    'Plancks constant explanation'
  ],
  openGraph: {
    title: 'Quantum Glossary — Core Definitions of the Vacuum',
    description: 'Learn clear definitions of high-level subatomic and thermodynamic terms with absolute physical precision.',
    url: 'https://izpe.com/glossary',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IZPE - Quantum Physics Glossary',
    description: 'A comprehensive, clear dictionary explaining the core vocabulary of quantum electrodynamics and vacuum fluctuations.',
  }
};

export default function Page() {
  return <GlossaryPageClient />;
}
