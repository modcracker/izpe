import type { Metadata } from 'next';
import GetInvolvedClient from './GetInvolvedClient';

export const metadata: Metadata = {
  title: 'Get Involved - Institute for Zero-Point Energy (IZPE)',
  description: 'Join our research community to audit energy claims, contribute to open educational quantum archives, and participate in academic physics outreach.',
  alternates: {
    canonical: '/get-involved',
  },
  keywords: [
    'zero point energy research',
    'quantum physics volunteer',
    'scientific debunking',
    'educational outreach physics',
    'Casimir research contribution'
  ],
  openGraph: {
    title: 'Get Involved - Institute for Zero Point Energy',
    description: 'Join the mission to educate and explore quantum vacuum boundaries. Participate in our academic auditing network.',
    url: 'https://izpe.com/get-involved',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IZPE - Join the Quantum Research Network',
    description: 'Collaborate with scientists and educators in mapping vacuum dynamics & exposing thermodynamic fallacies.',
  }
};

export default function Page() {
  return <GetInvolvedClient />;
}
