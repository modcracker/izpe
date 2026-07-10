'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { Activity, ChevronRight, Sliders, Info, Bookmark } from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';
import SafeImage from '@/components/SafeImage';
import SocialShare from '@/components/SocialShare';

export default function CasimirEffectPage() {
  const { theme, isMounted, themeClass, accentClass } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [distance, setDistance] = React.useState<number>(50); // range: 25 to 120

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
        'name': 'The Casimir Effect',
        'item': 'https://izpe.com/casimir-effect',
      },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://izpe.com/casimir-effect#webpage',
    'url': 'https://izpe.com/casimir-effect',
    'name': 'Is Vacuum Energy Real? The Casimir Effect - IZPE',
    'description': 'Interactive simulation and educational analysis of the Casimir Effect predicted in 1948 by Hendrik Casimir and measured in high precision laboratories.',
    'about': {
      '@type': 'DefinedTerm',
      'name': 'The Casimir Effect',
      'description': 'A physical attractive force between two uncharged parallel metal plates in vacuum, arising from quantum electrodynamic suppression of virtual wave fields.'
    }
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': 'Is Vacuum Energy Real? The Casimir Effect',
    'description': 'Interactive simulation and educational analysis of the Casimir Effect predicted in 1948 by Hendrik Casimir and measured in high precision laboratories.',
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
    'mainEntityOfPage': 'https://izpe.com/casimir-effect'
  };

  // Safe illustrative calculation representing F ∝ 1/d^4
  // Let distance range from 25 to 120
  // Scaling constant chosen so force is around 250.00 at min distance (25) and near 0.40 at max distance (120)
  const relativeForce = React.useMemo(() => {
    const k = 100000000;
    const force = k / Math.pow(distance, 4);
    return Math.min(Math.max(Number(force.toFixed(2)), 0.01), 500);
  }, [distance]);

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
        id="casimir-page-container" 
        className={`relative w-full ${isMounted ? themeClass.bg : 'bg-[#FAF7F2]'}`}
      >
        {/* Subtle CSS star background and Ambient Image */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <AmbientBackground seed="casimir-plates" opacityDark={0.11} opacityLight={0.04} />
          <div 
            className={`absolute inset-0 ${isMounted ? themeClass.starOpacity : 'opacity-[0.03]'}`}
            style={{
              backgroundImage: theme === 'light' 
                ? 'radial-gradient(ellipse at center, rgba(0,0,0,0.12) 1px, transparent 1px)' 
                : 'radial-gradient(ellipse at center, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />
          <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-[#B794F6]/5 blur-[140px]" />
        </div>

        {/* Header Block */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-mono font-bold text-[#B794F6] dark:text-[#A78BFA] uppercase tracking-widest bg-[#B794F6]/10 px-3 py-1 rounded-full inline-block mb-3">
              Experimental Evidence
            </span>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mb-4 ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              Is Vacuum Energy Real?
            </h1>
            <p className={`text-base sm:text-lg font-sans leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              If empty space is overflowing with infinite quantum fluctuational oscillations, how can we possibly prove it? The answer lies in two parallel uncharged plates.
            </p>

            <div className="mt-5 flex justify-center">
              <SocialShare 
                title="Is Vacuum Energy Real? The Casimir Effect"
                description="If empty space is overflowing with infinite quantum fluctuational oscillations, how can we possibly prove it? The answer lies in two parallel uncharged plates."
                align="center"
                size="sm"
              />
            </div>
          </div>
        </section>

        {/* Interactive Simulator Section */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Explanatory Core Text */}
            <div className={`lg:col-span-6 space-y-6 ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
              <div 
                id="casimir-hardware-illustration"
                itemScope 
                itemType="https://schema.org/ImageObject"
                className="rounded-2xl overflow-hidden border border-slate-300/[0.15] dark:border-white/[0.05] h-48 sm:h-56 relative bg-black/10 group shadow-md"
              >
                <SafeImage 
                  src="https://picsum.photos/seed/laboratory-casimir-experiment/800/450" 
                  alt="Precision electrodynamics lab bench trying to capture Casimir attraction force" 
                  type="casimir"
                  itemProp="contentUrl"
                  className="w-full h-full object-cover"
                />
                <meta itemProp="name" content="Vacuum Electrodynamics Bench" />
                <meta itemProp="description" content="A highly isolated vacuum cavity setup with light beams aligned to measure the spatial stiction pull between uncharged conductant plates." />
                <meta itemProp="width" content="800" />
                <meta itemProp="height" content="450" />
              </div>

              <div className={`border p-6 rounded-xl ${
                isMounted ? themeClass.card : 'bg-white border-slate-300'
              }`}>
                <h2 className={`text-xl font-sans font-bold mb-3 ${
                  isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                }`}>
                  Hendrik Casimir&apos;s 1948 Prediction
                </h2>
                <p className={`text-sm leading-relaxed font-sans ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  In 1948, Dutch physicist Hendrik Casimir proposed a simple but mind-bending experiment. If you place two perfectly flat, highly conducting metal plates very close together in a complete electromagnetic vacuum:
                </p>
                <p className={`text-sm leading-relaxed font-sans mt-3 ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  The plates will experience an attractive force drawing them together — <em>even when they carry absolutely no electrostatic charge</em>.
                </p>
              </div>

              <div id="equations" className={`border p-6 rounded-xl transition-all duration-300 ${
                isMounted 
                  ? `${themeClass.card} hover:border-teal-500/30 dark:hover:border-teal-400/30` 
                  : 'bg-white border-slate-300 hover:border-teal-500/25'
              }`}>
                <h3 className="text-lg font-sans font-bold text-teal-600 dark:text-teal-400 mb-2">
                  The Physics of Wavelength Exclusion
                </h3>
                <p className={`text-sm leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  In quantum electrodynamics (QED), a vacuum is full of virtual electromagnetic wave fluctuations. 
                  Outside the plates, waves of any imaginable frequency/wavelength can form freely.
                </p>
                <p className={`text-sm leading-relaxed mt-2.5 ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  However, inside the narrow gap between the plates, only certain matching &quot;standing wave&quot; harmonics can exist. Wave modes with wavelengths larger than the gap size are physically squeezed out and excluded.
                </p>
                <p className={`text-sm leading-relaxed mt-2.5 ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  This creates a radiation pressure deficit: there is more energy pressing on the plates from the outside than there is pushing back from the inside, resulting in a measurable inward squeeze.
                </p>
              </div>

              <div className={`border shadow-sm px-5 py-4 rounded-xl flex items-start space-x-3 text-xs leading-relaxed font-sans ${
                isMounted 
                  ? `${themeClass.card} ${themeClass.textMuted}` 
                  : 'border-slate-300 bg-white text-[#504A45]'
              }`}>
                <Bookmark className="w-4 h-4 text-[#B794F6] shrink-0 mt-0.5" />
                <p>
                  <strong>Historical Note:</strong> First predicted by Hendrik Casimir in 1948 and confirmed experimentally in subsequent decades by laboratories (such as precision measurements in 1997 by Steve Lamoreaux).
                </p>
              </div>
            </div>

            {/* Right Column: HTML5 Interactive Plate Exclusion Simulator */}
            <div className="lg:col-span-6">
              <div className="bg-[#0D121F] border border-white/[0.08] rounded-2xl p-6 shadow-2xl relative">
                
                {/* Header Context Box */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
                      Casimir Exclusion Chamber
                    </h3>
                    <p className="text-[11px] font-mono text-[#4FD1C5] uppercase tracking-widest mt-0.5">
                      Visualizing Virtual Mode Suppression
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="block text-[9px] font-mono text-white/40 uppercase">Distance Indicator</span>
                    <span className="text-xs font-mono font-semibold text-[#B794F6]">d = {distance} nm</span>
                  </div>
                </div>

                {/* Main Simulator Window Stage */}
                <div className="bg-[#05080E] h-64 rounded-xl border border-white/[0.04] relative p-4 overflow-hidden flex flex-col justify-between">
                  
                  {/* SVG containing Plates, waves, and force vectors */}
                  <svg className="w-full h-full absolute inset-0 z-0">
                    {/* Wavelength waves outside LEFT plate */}
                    <path
                      d="M 10 30 Q 20 15 30 30 T 50 30 T 70 30 T 90 30"
                      fill="none"
                      stroke="rgba(79, 209, 197, 0.25)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 10 110 Q 15 100 20 110 T 30 110 T 40 110 T 50 110"
                      fill="none"
                      stroke="rgba(183, 148, 246, 0.2)"
                      strokeWidth="1"
                    />
                    <path
                      d="M 10 210 Q 30 190 50 210 T 90 210"
                      fill="none"
                      stroke="rgba(79, 209, 197, 0.15)"
                      strokeWidth="2"
                    />

                    {/* Wavelength waves outside RIGHT plate */}
                    <path
                      d="M 230 40 Q 240 25 250 40 T 270 40 T 290 40 M 290 40 Q 300 25 310 40 T 330 40"
                      fill="none"
                      stroke="rgba(79, 209, 197, 0.25)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 230 140 Q 235 130 240 140 T 250 140 T 260 140 T 270 140"
                      fill="none"
                      stroke="rgba(183, 148, 246, 0.2)"
                      strokeWidth="1"
                    />

                    {/* Left Plate Group */}
                    <g style={{ transform: `translateX(${110 - distance / 2}px)`, transition: 'transform 0.1s linear' }}>
                      <rect x="0" y="20" width="16" height="200" fill="#2D3748" rx="3" stroke="rgba(255,255,255,0.15)" />
                      {/* Left force vector arrow */}
                      <path
                        d={`M -60 120 h ${45 + 0.18 * relativeForce}`}
                        stroke="#f56565"
                        strokeWidth={Math.max(1, 0.05 * relativeForce)}
                        fill="none"
                        className="transition-all duration-100"
                        style={{ filter: `drop-shadow(0 0 4px rgba(245,101,101,${Math.min(1, relativeForce / 100)}))` }}
                      />
                      <polygon
                        points={`${-15 + 0.18 * relativeForce},115 ${-5 + 0.18 * relativeForce},120 ${-15 + 0.18 * relativeForce},125`}
                        fill="#f56565"
                      />
                    </g>

                    {/* Right Plate Group */}
                    <g style={{ transform: `translateX(${190 + distance / 2}px)`, transition: 'transform 0.1s linear' }}>
                      <rect x="0" y="20" width="16" height="200" fill="#2D3748" rx="3" stroke="rgba(255,255,255,0.15)" />
                      {/* Right force vector arrow */}
                      <path
                        d={`M 80 120 h -${60 + 0.18 * relativeForce}`}
                        stroke="#f56565"
                        strokeWidth={Math.max(1, 0.05 * relativeForce)}
                        fill="none"
                        className="transition-all duration-100"
                        style={{ filter: `drop-shadow(0 0 4px rgba(245,101,101,${Math.min(1, relativeForce / 100)}))` }}
                      />
                      <polygon
                        points={`${20 - 0.18 * relativeForce},115 ${10 - 0.18 * relativeForce},120 ${20 - 0.18 * relativeForce},125`}
                        fill="#f56565"
                      />
                    </g>

                    {/* Dynamic Electromagnetic Wave Modes inside plates */}
                    {/* Mode 1 - High Frequency Wave (always fits) */}
                    <path
                      d={`M ${126 - distance / 2} 60 Q ${126 - distance / 2 + distance * 0.25} 45 ${126 - distance / 2 + distance * 0.5} 60 T ${190 + distance / 2} 60`}
                      fill="none"
                      stroke="rgba(79, 209, 197, 0.6)"
                      strokeWidth="1.5"
                      style={{ transition: 'all 0.1s linear' }}
                    />

                    {/* Mode 2 - Medium Frequency Wave (fades out as gap narrows < 55) */}
                    <path
                      d={`M ${126 - distance / 2} 120 Q ${126 - distance / 2 + distance * 0.5} 90 ${190 + distance / 2} 120`}
                      fill="none"
                      stroke="rgba(183, 148, 246, 0.6)"
                      strokeWidth="1.5"
                      style={{
                        opacity: distance < 50 ? 0 : (distance - 50) / 30,
                        transition: 'all 0.1s linear, opacity 0.3s ease-out',
                      }}
                    />

                    {/* Mode 3 - Low Frequency Wave (fades out first as gap narrows < 85) */}
                    <path
                      d={`M ${126 - distance / 2} 180 Q ${126 - distance / 2 + distance * 0.5} 140 ${190 + distance / 2} 180`}
                      fill="none"
                      stroke="rgba(79, 209, 197, 0.4)"
                      strokeWidth="1"
                      style={{
                        opacity: distance < 80 ? 0 : (distance - 80) / 40,
                        transition: 'all 0.1s linear, opacity 0.3s ease-out',
                      }}
                    />
                  </svg>

                  {/* Force gauge indicator bottom right overlay */}
                  <div className="absolute right-4 bottom-4 bg-[#0A0E17]/90 px-3 py-2 border border-white/5 rounded-lg z-10 text-right">
                    <span className="block text-[8px] font-mono uppercase tracking-widest text-[#E8EAF0]/40">relative force (F ∝ 1/d⁴)</span>
                    <span className="font-mono text-base font-semibold text-red-400">
                      {relativeForce} <span className="text-[10px] text-[#E8EAF0]/60">μN</span>
                    </span>
                  </div>
                  
                  {/* Vacuum Indicator label */}
                  <div className="absolute left-4 top-4 pointer-events-none text-[9px] font-mono text-white/30 uppercase tracking-widest bg-white/[0.02] border border-white/5 px-2 py-0.5 rounded">
                    Ultrahigh Vacuum
                  </div>
                </div>

                {/* Squeeze Distance Control Panel Slider */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[#E8EAF0]/80">
                    <span className="flex items-center space-x-1.5 grayscale shrink-0">
                      <Sliders className="w-3.5 h-3.5 text-[#4FD1C5]" />
                      <span>Squeeze Gap:</span>
                    </span>
                    <span className="text-[#4FD1C5] font-bold">
                      {distance < 45 ? 'Extreme Squeeze' : distance > 100 ? 'Wide Separation' : 'Neutral Gap'}
                    </span>
                  </div>
                  <input
                    id="casimir-distance-slider"
                    type="range"
                    min="25"
                    max="120"
                    value={distance}
                    onChange={(e) => setDistance(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg bg-white/10 appearance-none cursor-pointer accent-[#4FD1C5] focus:outline-none"
                    aria-label="Drag to change distance between Casimir plates"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-white/30 uppercase">
                    <span>25 nm (Max Force)</span>
                    <span>120 nm (Min Force)</span>
                  </div>
                </div>

                {/* Explanation insight box inside interactive card */}
                <div className="mt-5 pt-4 border-t border-white/[0.04] text-xs font-sans text-white/60">
                  {distance < 55 ? (
                    <p className="text-red-400 font-medium">
                      ⚠️ **Extreme Proximity:** Under 50nm, long wavelengths are entirely banned from forming between the plates. The sheer imbalance of electromagnetic radiation pressure creates a crushing inward force.
                    </p>
                  ) : (
                    <p>
                      💡 **Drag plates together** to see longer waves fade out (wavelength exclusion) and watch the relative inwards force (and vector thickness) explode exponentially.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Closing related guide */}
        <section className={`border-t py-16 z-10 text-center ${
          isMounted ? themeClass.border : 'border-slate-200'
        }`}>
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <h3 className={`font-sans font-bold text-xl mb-3 ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              The Thermodynamic Wall
            </h3>
            <p className={`text-sm mb-6 leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              If this physical attraction is a real force, can we extract it endlessly to power machinery and generate electricity? This is where established physics meets thermodynamic reality.
            </p>
            <Link
              href="/free-energy-myth"
              className="inline-flex items-center space-x-1.5 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-amber-600/10 hover:shadow-lg transition-all duration-300"
            >
              <span>Address the Free Energy Myth</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
