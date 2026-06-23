import type { Metadata } from 'next';
import WhatIsZpePageClient from './WhatIsZpePageClient';

export const metadata: Metadata = {
  title: 'What Is Zero-Point Energy (ZPE)?',
  description: 'Understand the fundamental ground-state energy density of the quantum vacuum. Explore Heisenberg’s Uncertainty Principle and how it keeps the subatomic universe in constant fluctuation.',
  alternates: {
    canonical: '/what-is-zpe',
  },
  keywords: [
    'What is Zero-point energy',
    'Heisenberg uncertainty principle equation',
    'quantum vacuum fluctuations explained',
    'Nullpunktsenergie Definition',
    'ground state minimum kinetic energy',
    'subatomic particle quantum fields',
    'virtual particle-antiparticle pairs'
  ],
  openGraph: {
    title: 'What Is Zero-Point Energy? Core Physics Explanation',
    description: 'A scientifically sound explanation of empty space’s baseline activity, guided by the mathematics of quantum mechanics.',
    url: 'https://izpe.com/what-is-zpe',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Understanding Zero-Point Energy',
    description: 'Explore the baseline energy of the universe and learn why quantum states can never rest at pure absolute stillness.',
  }
};

export default function Page() {
  return <WhatIsZpePageClient />;
}
