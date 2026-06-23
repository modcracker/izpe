import type { Metadata } from 'next';
import AboutPageClient from './AboutPageClient';

export const metadata: Metadata = {
  title: 'About the IZPE Project',
  description: 'An independent, non-commercial science communication initiative dedicated to quantum vacuum physics transparency and established thermodynamic consensus.',
  alternates: {
    canonical: '/about',
  },
  keywords: [
    'About IZPE',
    'Independent science communication',
    'quantum field theory education',
    'academic honesty physics',
    'debunking overunity',
    'energy conservation education'
  ],
  openGraph: {
    title: 'About the IZPE Project: Editorial Mission',
    description: 'An independent, non-commercial educational resource dedicated to physics clarity and scientific transparency.',
    url: 'https://izpe.com/about',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About the IZPE Project',
    description: 'Learn about our educational goals: explaining exciting quantum physics accurately while maintaining strict scientific consensus.',
  }
};

export default function Page() {
  return <AboutPageClient />;
}
