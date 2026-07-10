'use client';

import * as React from 'react';
import Link from 'next/link';
import { ShieldAlert, CheckCircle, AlertTriangle, ChevronRight, Waves, BookOpen } from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';
import SafeImage from '@/components/SafeImage';
import SocialShare from '@/components/SocialShare';

interface ClaimPair {
  id: number;
  claim: string;
  reality: string;
}

const comparisons: ClaimPair[] = [
  {
    id: 1,
    claim: "Zero-point energy represents an infinite, untapped ocean of energy that we can actively drain to power houses or electric vehicles.",
    reality: "ZPE is is indeed everywhere, but it is Ground State energy — the lowest possible energy state a quantum system can possess. Siphoning energy out of a system that is already in its absolute lowest possible state is a logical contradiction; it is like trying to siphon water out of a dry puddle, or drain a swimming pool that is already at sea level."
  },
  {
    id: 2,
    claim: "The mechanical force of Casimir plate attraction proves we can construct endless overunity generators by resetting the plates.",
    reality: "While the plates attract and perform mechanical work as they close together, pulling those uncharged plates apart to reset the apparatus and prepare for the next cycle takes exactly the same amount of mechanical work (and slightly more, due to friction and thermal dissipation). It functions like a spring: it holds potential, but cannot act as an open energy generator."
  },
  {
    id: 3,
    claim: "Magnetic multi-rotor 'permanent magnet generators' utilize zero-point electromagnetic fields to output more electricity than they import.",
    reality: "These multi-rotor machines are standard 'perpetual motion' apparatuses. Any claims of overunity power output have repeatedly failed independent peer-reviewed lab validation. They violate the First and Second Laws of Thermodynamics, and operate on hidden wire networks or transient electrical currents."
  },
  {
    id: 4,
    claim: "Secret military research groups have already deployed working zero-point flight thrusters, but suppress them to guard energy monopolies.",
    reality: "While aerospace research commands interest, the block is fundamental boundary physics, not institutional censorship. Real thermodynamic work requires an active energy gradient. Generating net thrust with no propellant or chemical/nuclear fuel source violates the Conservation of Momentum, and has never been reliably demonstrated."
  }
];

export default function FreeEnergyMythPage() {
  const { theme, isMounted, themeClass, accentClass } = useTheme();
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://izpe.com/',
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'The Free Energy Myth',
        'item': 'https://izpe.com/free-energy-myth',
      },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://izpe.com/free-energy-myth#webpage',
    'url': 'https://izpe.com/free-energy-myth',
    'name': 'The Free Energy Myth and Thermodynamics - IZPE',
    'description': 'Why zero-point ground state energy cannot perform net thermodynamic work. Deconstructing overunity perpetual claims using physics.',
    'breadcrumb': { '@id': 'https://izpe.com/free-energy-myth#breadcrumb' }
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': 'Skepticism and Physics: The "Free Energy" Myth',
    'description': 'Why zero-point ground state energy cannot perform net thermodynamic work. Deconstructing overunity perpetual claims using physics.',
    'image': 'https://izpe.com/og-image.jpg',
    'author': {
      '@type': 'Organization',
      'name': 'IZPE',
      'url': 'https://izpe.com'
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Institute for Zero-Point Energy',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://izpe.com/icon.jpg'
      }
    },
    'datePublished': '2026-01-01T00:00:00Z',
    'dateModified': '2026-07-09T00:00:00Z',
    'mainEntityOfPage': 'https://izpe.com/free-energy-myth'
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div 
        id="free-energy-myth-container" 
        className={`relative w-full ${isMounted ? themeClass.bg : 'bg-[#FAF7F2]'}`}
      >
        {/* Subtle background star elements and Ambient Image */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <AmbientBackground seed="entropy-conservation" opacityDark={0.11} opacityLight={0.04} />
          <div 
            className={`absolute inset-0 ${isMounted ? themeClass.starOpacity : 'opacity-[0.03]'}`}
            style={{
              backgroundImage: theme === 'light' 
                ? 'radial-gradient(ellipse at center, rgba(0,0,0,0.12) 1px, transparent 1px)' 
                : 'radial-gradient(ellipse at center, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />
        </div>

        {/* SECTION 1: HEADER BLOCK */}
        <section id="thermodynamics" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="text-xs font-mono font-bold text-red-600 dark:text-red-400 uppercase tracking-widest bg-red-500/10 px-3 py-1 rounded-full inline-block mb-3">
              Thermodynamic Foundations
            </span>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mb-4 leading-tight ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              Skepticism and Physics: <br className="hidden sm:inline" />
              The &quot;Free Energy&quot; Myth
            </h1>
            <p className={`text-base sm:text-lg font-sans leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              We separate real, Measurable quantum vacuum phenomena from internet overunity pseudoscience claims with objective facts.
            </p>

            <div className="mt-5 flex justify-center">
              <SocialShare 
                title="Skepticism and Physics: The 'Free Energy' Myth"
                description="Why zero-point ground state energy cannot perform net thermodynamic work. Deconstructing overunity perpetual claims using consensus physics."
                align="center"
                size="sm"
              />
            </div>

            <div 
              id="thermodynamics-whiteboard"
              itemScope 
              itemType="https://schema.org/ImageObject"
              className="mt-8 rounded-2xl overflow-hidden border border-slate-300/[0.12] dark:border-white/[0.04] h-52 sm:h-64 max-w-2xl mx-auto shadow-md relative bg-black/10 group"
            >
              <SafeImage 
                src="https://picsum.photos/seed/entropy-and-physics/800/450" 
                alt="Thermodynamics equations sketched on blackboard" 
                type="thermodynamics"
                itemProp="contentUrl"
                className="w-full h-full object-cover"
              />
              <meta itemProp="name" content="Conservation laws whiteboard" />
              <meta itemProp="description" content="Vector sketch detailing classical conservation equations of energy and entropy gradients." />
              <meta itemProp="width" content="800" />
              <meta itemProp="height" content="450" />
            </div>
          </div>
        </section>

        {/* SECTION 2: SCIENCE LESSON (Theme-Aware Block) */}
        <section id="perpetual" className={`relative py-16 z-10 border-y ${
          theme === 'light' 
            ? 'bg-amber-50/50 border-amber-900/10' 
            : 'bg-[#0E1524] border-white/[0.04]'
        }`}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-red-600 dark:text-red-400">
                  <ShieldAlert className="w-6 h-6 shrink-0" />
                  <h2 className={`text-xl font-sans font-bold tracking-tight ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                    The Conservative Boundaries
                  </h2>
                </div>
                <p className={`text-sm sm:text-base leading-relaxed font-sans ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  The primary hurdle to &quot;tapping&quot; or &quot;harnessing&quot; zero-point energy is the fundamental definition of energy itself. Standard thermodynamics models dictate that to perform <strong>work</strong> (extract energy to do something useful), we require a <strong>gradient</strong> of high energy to low energy.
                </p>
                <p className={`text-sm sm:text-base leading-relaxed font-sans ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  Because vacuum fluctuations occupy the absolute <strong>ground state</strong> (the uniform base level of space), there is no lower state for energy to drain into. Attempting to consume ground state energy violates the First Law of Thermodynamics (Conservation of Energy) and the Second Law of Thermodynamics (Entropy limits).
                </p>
              </div>

              <div className={`space-y-4 rounded-2xl p-6 border shadow-sm ${
                isMounted ? themeClass.card : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center space-x-2 text-teal-600 dark:text-teal-400">
                  <Waves className="w-5 h-5 shrink-0" />
                  <h3 className={`text-lg font-sans font-bold tracking-tight ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                    Can It Ever Be Extracted?
                  </h3>
                </div>
                <p className={`text-sm leading-relaxed font-sans ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  Technically, yes, but in extremely minor quantum interactions that cannot deliver net bulk power. In 1987, physicist Robert Forward proposed a highly theoretical cycle where Casimir structures could perform minute work, but concluded it was bounded strictly by thermodynamics.
                </p>
                <p className={`text-sm leading-relaxed font-sans mt-2 ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  There is no physics equation or experimental discovery that permits extraction of bulk electricity from space. Any device claiming otherwise operates on faulty wiring, flawed measurements, or deceptive advertising.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 3: CLAIM VS REALITY TABLE GRID */}
        <section id="auditing" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className={`text-2xl sm:text-3xl font-sans font-bold ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
              Deconstructing Common Claims
            </h2>
            <p className={`text-sm mt-3 font-sans ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
              Internet articles and overunity marketers often twist honest quantum vocabulary to lend credit to unscientific overunity contraptions. Here is the peer-reviewed physics truth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {comparisons.map((c) => {
              return (
                <div
                  key={c.id}
                  id={`claim-reality-card-${c.id}`}
                  className={`border rounded-[14px] overflow-hidden transition-all duration-300 flex flex-col ${
                    isMounted ? themeClass.card : 'bg-white border-slate-200'
                  }`}
                >
                  <div className={`p-6 border-b flex items-start space-x-3 ${
                    theme === 'light' ? 'bg-amber-50/40 border-slate-200' : 'bg-[#12192B]/50 border-white/[0.04]'
                  }`}>
                    <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                    <div>
                      <span className="text-[10px] uppercase tracking-widest font-mono text-amber-600 dark:text-amber-400 font-bold block">Pseudoscience Assertion</span>
                      <p className={`text-sm font-sans font-medium mt-1 leading-relaxed ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                        &quot;{c.claim}&quot;
                      </p>
                    </div>
                  </div>
                  <div className={`p-6 flex-grow flex items-start space-x-3 ${
                    theme === 'light' ? 'bg-slate-50/50' : 'bg-[#090D17]'
                  }`}>
                    <CheckCircle className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-widest font-mono text-teal-600 dark:text-teal-400 font-bold block">Scientific Reality</span>
                      <p className={`text-sm font-sans mt-1 leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                        {c.reality}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: CLOSE OUT CTA */}
        <section className={`border-t py-16 z-10 text-center ${
          isMounted ? themeClass.border : 'border-slate-200'
        }`}>
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <h3 className={`font-sans font-bold text-xl mb-3 ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              If it can&apos;t power machines, what is it used for?
            </h3>
            <p className={`text-sm mb-6 leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              While we cannot use vacuum energy as a fuel source, it plays a vital role in nanotechnology, cosmology, and extreme-precision measurements.
            </p>
            <Link
              href="/applications"
              className="inline-flex items-center space-x-1.5 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-amber-600/10 hover:shadow-lg transition-all duration-300"
            >
              <span>Explore Legitimate Applications</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
