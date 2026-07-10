import type { Metadata } from 'next';
import InterpretationsPageClient from './InterpretationsPageClient';

export const metadata: Metadata = {
  title: 'Interpretations of I in IZPE | Subatomic Quantum Physics Lexicon',
  description: 'Deconstruct the meaning of the letter I in Interactive, Intrinsic, Inertial, Induced, Instantaneous, and Infinite Zero-Point Energy. Deepen your understanding of quantum electrodynamics.',
  alternates: {
    canonical: '/interpretations-of-i',
  },
  keywords: [
    'Interactive Zero Point Energy',
    'Intrinsic Zero Point Energy',
    'Inertial Zero Point Energy',
    'Induced Zero Point Energy',
    'Instantaneous vacuum fluctuations',
    'Infinite Zero Point Energy divergence',
    'isotropic quantum vacuum fields',
    'IZPE meaning'
  ],
  openGraph: {
    title: 'Interpretations of the "I" in IZPE | Quantum Vacuum Science',
    description: 'A comprehensive academic lexicon exploring the six distinct physical definitions of the "I" in quantum ground-state vacuum field studies.',
    url: 'https://www.izpe.com/interpretations-of-i',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IZPE | Deconstructing the Letter "I" in Quantum Physics',
    description: 'Explore Interactive, Intrinsic, Inertial, Induced, Instantaneous, and Infinite dimensions of zero-point vacuum energy.',
  }
};

export default function Page() {
  return <InterpretationsPageClient />;
}
