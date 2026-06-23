import type { Metadata } from 'next';
import CasimirEffectPageClient from './CasimirEffectPageClient';

export const metadata: Metadata = {
  title: 'The Casimir Effect: Measuring empty space',
  description: 'Explore the attraction force of parallel conductive plates inside a quantum electromagnetic vacuum. Understand Hendrik Casimir’s 1948 theory and Steve Lamoreaux’s 1997 laboratory proof.',
  alternates: {
    canonical: '/casimir-effect',
  },
  keywords: [
    'The Casimir effect physics',
    'quantum vacuum pressure',
    'Hendrik Casimir 1948 prediction',
    'Steve Lamoreaux 1997 experiment',
    'Marcus Sparnaay measurements',
    'parallel metal plates attraction',
    'quantum electrodynamics force',
    'excluded electromagnetic wave modes'
  ],
  openGraph: {
    title: 'The Casimir Effect: Experimental Proof of the Quantum Vacuum',
    description: 'Learn about the physical attraction force arising from subatomic electromagnetic boundary exclusions in clean spaces.',
    url: 'https://izpe.com/casimir-effect',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Casimir Effect - Measuring Quantum Fluctuations',
    description: 'Deep dive into the math, physics, history, and experimental verification of the Casimir effect.',
  }
};

export default function Page() {
  return <CasimirEffectPageClient />;
}
