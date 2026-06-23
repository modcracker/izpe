'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Calendar, Award, ChevronRight, Check } from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';

interface TimelineEvent {
  year: string;
  title: string;
  contributor: string;
  description: string;
}

const events: TimelineEvent[] = [
  {
    year: "1900",
    title: "Blackbody Radiation Quanta",
    contributor: "Max Planck",
    description: "Max Planck derives equations explaining blackbody radiation, assuming energy is transferred in discrete packets (quanta) represented by E = hν. This establishes Planck's constant and triggers the quantum physics revolution."
  },
  {
    year: "1911",
    title: "The Birth of 'Nullpunktsenergie'",
    contributor: "Albert Einstein and Otto Stern",
    description: "Einstein and Stern propose the existence of residual kinetic energy persisting in atomic oscillations even at absolute zero temperature, coining the original term Nullpunktsenergie (Zero-Point Energy)."
  },
  {
    year: "1927",
    title: "Heisenberg's Uncertainty Law",
    contributor: "Werner Heisenberg",
    description: "Heisenberg publishes his wave-mechanics uncertainty principle. Mechanically declaring that position and momentum cannot be jointly determined with infinite accuracy, he proves atomic stillness is a physical impossibility."
  },
  {
    year: "1948",
    title: "Squeezing the Quantum Vacuum",
    contributor: "Hendrik Casimir",
    description: "Dutch physicist Hendrik Casimir calculates that parallel conductive plates in an empty vacuum will exclude long-wave electromagnetic fluctuations, causing a measurable attraction force."
  },
  {
    year: "1958",
    title: "Early Casimir Measurements",
    contributor: "Marcus Sparnaay",
    description: "Marcus Sparnaay performs the first experimental tests of the Casimir force prediction. While confirming attraction, measurement devices suffer from an error margin too wide to be considered definitive proof."
  },
  {
    year: "1997",
    title: "Definitive Precision Verification",
    contributor: "Steve Lamoreaux",
    description: "At the Los Alamos National Laboratory, Steve Lamoreaux conducts a highly precise torsion pendulum experiment. The resulting force measurements match Hendrik Casimir's predictions within a tight 5% error threshold."
  },
  {
    year: "2001",
    title: "Nanotechnology and MEMS Stiction",
    contributor: "Modern Engineering Teams",
    description: "NASA and industrial labs confirm that Casimir forces attract and fuse sub-micron gears (MEMS) together. Modern engineering must now actively mitigate stiction across nanomechanical chips."
  }
];

export default function TimelinePage() {
  const { theme, isMounted, themeClass, accentClass } = useTheme();
  const prefersReducedMotion = useReducedMotion();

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
        'name': 'Historical Timeline',
        'item': 'https://izpe.com/timeline',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div 
        id="timeline-page-container" 
        className={`relative w-full min-h-screen transition-colors duration-300 ${
          isMounted ? themeClass.bg : 'bg-[#FAF7F2]'
        }`}
      >
        {/* Subtle dot star pattern and Ambient Image */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <AmbientBackground seed="scientific-timeline" opacityDark={0.11} opacityLight={0.04} />
          <div 
            className={`absolute inset-0 ${isMounted ? themeClass.starOpacity : 'opacity-[0.03]'}`}
            style={{
              backgroundImage: theme === 'light' 
                ? 'radial-gradient(ellipse at center, rgba(0,0,0,0.1) 1px, transparent 1px)' 
                : 'radial-gradient(ellipse at center, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#B794F6]/5 blur-[150px]" />
        </div>

        {/* Header Block */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="text-xs font-mono font-bold text-[#B794F6] uppercase tracking-widest bg-[#B794F6]/10 px-3 py-1 rounded-full inline-block mb-3">
              Historical Track
            </span>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mb-4 leading-tight ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              A History of the Idea
            </h1>
            <p className={`text-base sm:text-lg font-sans leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              From Max Planck&apos;s early blackbody calculations to nanotechnology stiction solutions, track the physical evolution of zero-point vacuum energy fields.
            </p>
          </div>
        </section>

        {/* Timeline main viewport */}
        <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-24 z-10">
          <div className="relative">
            {/* Center spine on desktop, left spine on mobile */}
            <div className={`absolute left-6 md:left-1/2 top-4 bottom-4 w-[2px] -translate-x-[1px] ${
              theme === 'light' ? 'bg-slate-300/60' : 'bg-white/[0.08]'
            }`} />

            <div className="space-y-12">
              {events.map((ev, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={ev.year}
                    id={`timeline-node-${ev.year}`}
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className={`relative flex flex-col md:flex-row items-stretch ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Circle Node Dot Marker */}
                    <div className={`absolute left-6 md:left-1/2 w-8 h-8 rounded-full -translate-x-4 flex items-center justify-center shadow-lg z-10 font-mono text-xs font-bold transition-colors ${
                      theme === 'light' 
                        ? 'bg-white border-2 border-teal-600 text-teal-600 shadow-teal-600/5' 
                        : 'bg-[#0A0E17] border-2 border-[#4FD1C5] text-[#4FD1C5]'
                    }`}>
                      <Calendar className="w-3.5 h-3.5" />
                    </div>

                    {/* Timeline card section */}
                    <div className="w-full md:w-1/2 pl-14 md:pl-0 md:px-8 mt-1 md:mt-0">
                      <div className={`border rounded-2xl p-6 transition-all duration-300 hover:scale-[1.01] ${
                        isMounted ? themeClass.card : 'bg-white border-slate-300/50 shadow-sm'
                      } ${isMounted ? themeClass.cardHover : ''}`}>
                        <div className="flex flex-wrap items-center justify-between mb-3 gap-2">
                          <span className={`font-mono font-bold text-xl leading-none ${
                            isMounted ? accentClass.accentText : 'text-teal-600'
                          }`}>
                            {ev.year}
                          </span>
                          <span className={`text-[10px] font-mono uppercase tracking-widest block ${
                            isMounted ? themeClass.textMuted : 'text-slate-400'
                          }`}>
                            Historical Milestone
                          </span>
                        </div>
                        
                        <h3 className={`text-base sm:text-lg font-sans font-bold mb-1 ${
                          isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                        }`}>
                          {ev.title}
                        </h3>
                        <p className={`text-xs font-semibold mb-4 ${
                          isMounted ? accentClass.accentText : 'text-violet-600'
                        }`}>
                          Contributor: {ev.contributor}
                        </p>
                        
                        <p className={`text-xs sm:text-sm leading-relaxed font-sans ${
                          isMounted ? themeClass.textMuted : 'text-[#504A45]'
                        }`}>
                          {ev.description}
                        </p>
                      </div>
                    </div>

                    {/* Empty placeholder spacer to maintain desktop dual columns alignment layout */}
                    <div className="hidden md:block w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
