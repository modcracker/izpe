import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeContext';
import ThemeLayout from '@/components/ThemeLayout';
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.izpe.com'),
  title: {
    template: '%s | IZPE - Interactive Zero Point Energy',
    default: 'IZPE - Interactive Zero Point Energy | Quantum Vacuum Science',
  },
  description: 'An interactive science portal exploring quantum zero-point energy, vacuum fluctuations, the Casimir effect, and scientifically debunking overunity free-energy myths.',
  icons: {
    icon: '/icon.jpg',
    shortcut: '/icon.jpg',
    apple: '/icon.jpg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://izpe.com',
    siteName: 'IZPE',
    title: 'IZPE - Interactive Zero Point Energy',
    description: 'An interactive science portal exploring quantum zero-point energy, vacuum fluctuations, the Casimir effect, and scientifically debunking overunity free-energy myths.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'IZPE - Understanding the energy of empty space',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IZPE - Interactive Zero Point Energy',
    description: 'Explore quantum vacuum energy interactive models and learn why overunity devices are a thermodynamic impossibility.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              'name': 'IZPE',
              'alternateName': 'Interactive Zero Point Energy',
              'url': 'https://izpe.com',
              'description': 'An interactive science portal exploring quantum zero-point energy, vacuum fluctuations, the Casimir effect, and scientifically debunking overunity free-energy myths.',
              'inLanguage': 'en-US'
            }),
          }}
        />
        <ThemeProvider>
          <ThemeLayout>
            <Navbar />
            <main className="flex-grow flex flex-col">
              {children}
            </main>
            <Footer />
          </ThemeLayout>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
