'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Gauge, Settings, Globe2, ChevronRight, Waves, Flame } from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';
import SafeImage from '@/components/SafeImage';

interface ApplicationItem {
  id: number;
  title: string;
  tag: string;
  description: string;
  scientificImpact: string;
  icon: React.ReactNode;
  theme: 'teal' | 'violet' | 'amber';
  image: string;
  imageDesc: string;
}

const appsList: ApplicationItem[] = [
  {
    id: 1,
    title: "Nanotechnology and MEMS (Stiction Mitigation)",
    tag: "Sub-Micron Engineering",
    description: "At micro- and nano-scales, Casimir forces cease to be negligible theoretical numbers. When engineers build Microelectromechanical Systems (MEMS) like micro-mirrors, sensors, and actuators, the parallel plates are placed so close together that Casimir attraction pulls them together spontaneously. This causes them to stick permanently and break — a major engineering obstacle known as 'stiction'.",
    scientificImpact: "Engineers utilize intricate hydrophobic or Teflon coatings, or structure physical nanoscale shapes, to suppress or deflect Casimir attraction, allowing modern microchips and smart-sensors to operate reliably.",
    icon: <Settings className="w-6 h-6 text-[#4FD1C5]" />,
    theme: 'teal',
    image: "https://picsum.photos/seed/nanotech-mems/500/350",
    imageDesc: "Visual conceptual rendering of microelectromechanical stiction forces at sub-micron scales."
  },
  {
    id: 2,
    title: "Precision Metrology and Atomic Clocks",
    tag: "Quantum Standards",
    description: "Vacuum fluctuations naturally interfere with atomic level stability. This causes tiny shifts in energy known as the Lamb Shift. For ultra-precision atomic clock metrology (which drives international GPS systems and internet synchronization networks), physicists must actively isolate atomic cavities to suppress or control surrounding virtual fluctuational waves.",
    scientificImpact: "By placing atomic elements inside reflective cavities (Cavity QED), physicists suppress vacuum transition noise, pushing atomic clocks to a precision where they lose less than a single second over billions of years.",
    icon: <Gauge className="w-6 h-6 text-[#B794F6]" />,
    theme: 'violet',
    image: "https://picsum.photos/seed/atomic-clocks/500/350",
    imageDesc: "Precision subatomic shielding cage designed to isolate vacuum transitions."
  },
  {
    id: 3,
    title: "Cosmology and the 'Vacuum Catastrophe'",
    tag: "Astrophysical Relativity",
    description: "In Einstein's equations of general relativity, the volume of empty space contains a baseline energy cost called the Cosmological Constant, which drives the accelerating expansion of our universe (popularly labeled as 'Dark Energy'). According to quantum field theory, this constant is equivalent to the integrated sum of all zero-point electromagnetic energy fields.",
    scientificImpact: "Calculating this sum reveals a value 120 orders of magnitude larger than astronomical observations — the 'Vacuum Catastrophe,' the most severe disagreement between theory and experiment in modern science.",
    icon: <Globe2 className="w-6 h-6 text-amber-400" />,
    theme: 'amber',
    image: "https://picsum.photos/seed/cosmos-expansion/500/350",
    imageDesc: "Cosmic microwave background and cosmological vacuum energy space expansion model."
  }
];

export default function ApplicationsPage() {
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
        'name': 'What Vacuum Energy Is Used For',
        'item': 'https://izpe.com/applications',
      },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://izpe.com/applications#webpage',
    'url': 'https://izpe.com/applications',
    'name': 'What Vacuum Energy Is Used For - IZPE',
    'description': 'Discover real-world applications of Zero-Point Energy and Casimir force equations in nanotechnology, quantum standards, and cosmology.',
    'about': [
      {
        '@type': 'DefinedTerm',
        'name': 'Nanotechnology and MEMS',
        'description': 'Mitigating stiction caused by sub-micron Casimir forces in microelectromechanical systems.'
      },
      {
        '@type': 'DefinedTerm',
        'name': 'Precision Metrology',
        'description': 'Suppression of background vacuum Lamb shifts to stabilize atomic clocks.'
      },
      {
        '@type': 'DefinedTerm',
        'name': 'Cosmological Constant',
        'description': 'The Vacuum Catastrophe which stands as the biggest discrepancy in modern physics.'
      }
    ]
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

      <div 
        id="applications-page-container" 
        className={`relative w-full ${isMounted ? themeClass.bg : 'bg-[#FAF7F2]'}`}
      >
        {/* Subtle star background and Ambient Image */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <AmbientBackground seed="quantum-nanotools" opacityDark={0.10} opacityLight={0.04} />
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

        {/* Header Block */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="text-xs font-mono font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-500/10 px-3 py-1 rounded-full inline-block mb-3">
              Legitimate Science
            </span>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mb-4 leading-tight ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              Real-World Legitimate <br />
              Applications of Vacuum Energy
            </h1>
            <p className={`text-base sm:text-lg font-sans leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              We do not tap the vacuum to run electric grids, but zero-point quantum equations are critical to engineering atomic clocks, space exploration, and microfluidics.
            </p>
          </div>
        </section>

        {/* Content Alternating Grid */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 z-10">
          <div className="space-y-16">
            {appsList.map((app, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={app.id}
                  id={`app-section-card-${app.id}`}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 shadow-xl p-8 lg:p-12 ${
                    isMounted ? themeClass.card : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    
                    {/* Icon & Microdata Image section inside card */}
                    <div className={`lg:col-span-12 xl:col-span-4 flex flex-col items-center gap-6 ${isEven ? 'lg:order-first' : 'lg:order-last'}`}>
                      <div className={`relative flex items-center justify-center w-20 h-20 rounded-2xl p-[1.5px] bg-gradient-to-br ${
                        app.theme === 'teal' 
                          ? 'from-teal-500/40 to-transparent' 
                          : app.theme === 'violet' 
                          ? 'from-[#B794F6]/40 to-transparent' 
                          : 'from-amber-400/40 to-transparent'
                      }`}>
                        <div className={`flex items-center justify-center w-full h-full rounded-[14px] ${
                          isMounted ? (theme === 'light' ? 'bg-[#FAF7F2]' : 'bg-[#0A0E17]') : 'bg-white'
                        }`}>
                          {app.icon}
                        </div>
                        {/* Glowing ring */}
                        <div className={`absolute -inset-2 blur-xl opacity-20 -z-10 rounded-2xl ${
                          app.theme === 'teal' ? 'bg-teal-500' : app.theme === 'violet' ? 'bg-[#B794F6]' : 'bg-amber-400'
                        }`} />
                      </div>

                      {/* Structural Image with Invisible Meta Tags */}
                      <div 
                        itemScope 
                        itemType="https://schema.org/ImageObject"
                        className="w-full h-44 rounded-xl overflow-hidden shadow-inner relative border border-slate-300/[0.12] dark:border-white/[0.05] bg-black/10 hover:scale-[1.02] duration-300 transition-all cursor-pointer"
                      >
                        <SafeImage 
                          src={app.image} 
                          alt={app.title} 
                          type={app.theme === 'teal' ? 'nanotech' : app.theme === 'violet' ? 'metrology' : 'cosmology'}
                          itemProp="contentUrl"
                          className="w-full h-full object-cover"
                        />
                        <meta itemProp="name" content={app.title} />
                        <meta itemProp="description" content={app.imageDesc} />
                        <meta itemProp="width" content="500" />
                        <meta itemProp="height" content="350" />
                      </div>
                    </div>

                    {/* Metadata Content area */}
                    <div className="lg:col-span-12 xl:col-span-8 space-y-4">
                      <div>
                        <span className={`text-[10px] font-mono tracking-widest uppercase font-bold px-2.5 py-1 rounded ${
                          app.theme === 'teal' 
                            ? 'text-teal-600 dark:text-teal-400 bg-teal-500/10' 
                            : app.theme === 'violet' 
                            ? 'text-violet-600 dark:text-violet-400 bg-violet-500/10' 
                            : 'text-amber-600 dark:text-amber-400 bg-amber-500/10'
                        }`}>
                          {app.tag}
                        </span>
                        <h2 className={`text-xl sm:text-2xl font-sans font-bold mt-2.5 ${
                          isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                        }`}>
                          {app.title}
                        </h2>
                      </div>
                      <p className={`text-sm sm:text-base leading-relaxed font-sans ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                        {app.description}
                      </p>
                      <div className={`p-4 rounded-xl border space-y-1.5 ${
                        isMounted ? 'bg-slate-50 dark:bg-slate-900/55 border-slate-200/50 dark:border-white/5' : 'bg-slate-50 border-slate-200'
                      }`}>
                        <span className={`text-[10px] uppercase font-mono tracking-widest font-bold block ${
                          isMounted ? themeClass.textMuted : 'text-slate-400'
                        }`}>Scientific & Practical Solution</span>
                        <p className={`text-xs sm:text-sm italic ${
                          isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                        }`}>
                          &quot;{app.scientificImpact}&quot;
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Closing glossary linkage section */}
        <section className={`border-t py-16 z-10 text-center ${
          isMounted ? themeClass.border : 'border-slate-200'
        }`}>
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <h3 className={`font-sans font-bold text-xl mb-3 ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              Ready to Expand Your Vocabulary?
            </h3>
            <p className={`text-sm mb-6 leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              Understand all quantum vocabulary, from vacuum energy and virtual particles to Heisenberg uncertainty limits.
            </p>
            <Link
              href="/glossary"
              className="inline-flex items-center space-x-1.5 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-amber-600/10 hover:shadow-lg transition-all duration-300"
            >
              <span>Explore Quantum Glossary</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
