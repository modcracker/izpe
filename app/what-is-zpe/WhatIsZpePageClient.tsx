'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { HelpCircle, ChevronRight, CornerDownRight, ShieldAlert, Waves, Info } from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';
import SocialShare from '@/components/SocialShare';
import ZpeLogo from '@/components/ZpeLogo';

export default function WhatIsZpePage() {
  const { theme, isMounted, themeClass, accentClass } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [modelType, setModelType] = React.useState<'quantum' | 'classical'>('quantum');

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
        'name': 'What Is Zero-Point Energy?',
        'item': 'https://izpe.com/what-is-zpe',
      },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://izpe.com/what-is-zpe#webpage',
    'url': 'https://izpe.com/what-is-zpe',
    'name': 'What Is Zero-Point Energy? Core Quantum Theory - IZPE',
    'description': 'A comprehensive exploration of the Heisenberg Uncertainty Principle, zero-temperature ground states, and quantum vacuum fluctuations.',
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    'headline': 'What Is Zero-Point Energy? Quantum Vacuum Physics Explained',
    'description': 'To understand zero-point energy, we must enter the subatomic world, where absolute stillness is mathematically outlawed by the universe.',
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
    'mainEntityOfPage': 'https://izpe.com/what-is-zpe'
  };

  // Coordinates for the energy levels based on whether it is classical or quantum
  const energyLevels = [
    { label: 'n = 3 (3rd Excitation)', quantumVal: 50, classicalVal: 90, formula: 'E = 7/2 ħω' },
    { label: 'n = 2 (2nd Excitation)', quantumVal: 100, classicalVal: 130, formula: 'E = 5/2 ħω' },
    { label: 'n = 1 (1st Excitation)', quantumVal: 150, classicalVal: 170, formula: 'E = 3/2 ħω' },
    { label: 'n = 0 (Ground State)', quantumVal: 200, classicalVal: 250, formula: 'E = 1/2 ħω' },
  ];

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
        id="what-is-zpe-container" 
        className={`relative w-full ${isMounted ? themeClass.bg : 'bg-[#FAF7F2]'}`}
      >
        {/* Subtle CSS Drifting star background and Ambient Image */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <AmbientBackground seed="quantum-fluctuations" opacityDark={0.12} opacityLight={0.05} />
          <div 
            className={`absolute inset-0 ${isMounted ? themeClass.starOpacity : 'opacity-[0.03]'}`}
            style={{
              backgroundImage: theme === 'light' 
                ? 'radial-gradient(ellipse at center, rgba(0,0,0,0.12) 1px, transparent 1px)' 
                : 'radial-gradient(ellipse at center, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#4FD1C5]/5 blur-[150px]" />
        </div>

        {/* Header Block */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-500/10 px-3.5 py-1 rounded-full mb-3">
              <ZpeLogo className="w-3.5 h-3.5 text-teal-500" />
              <span>Core Physics</span>
            </span>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mb-4 ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              What Is Zero-Point Energy?
            </h1>
            <p className={`text-base sm:text-lg font-sans leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              To understand zero-point energy, we must enter the subatomic world, where absolute stillness is mathematically outlawed by the universe.
            </p>

            <div className="mt-5 flex justify-center">
              <SocialShare 
                title="What Is Zero-Point Energy? Core Physics"
                description="To understand zero-point energy, we must enter the subatomic world, where absolute stillness is mathematically outlawed by the universe."
                align="center"
                size="sm"
              />
            </div>
          </div>
        </section>

        {/* Content Section with Interactive Schematic */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Hand: Explanatory Core Text */}
            <div className={`lg:col-span-7 space-y-6 ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
              <div className={`border p-6 rounded-xl transition-all duration-300 ${isMounted ? themeClass.card : 'bg-white border-slate-300'}`}>
                <h2 className={`text-xl font-sans font-bold mb-3 ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                  The Ground-State Foundation
                </h2>
                <p className={`text-sm sm:text-base leading-relaxed font-sans ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  In classical physics, we expect that if we cool a system down to <strong>absolute zero temperature</strong> (<span className="font-mono text-xs font-bold text-teal-600 dark:text-teal-400">-273.15°C</span>), all atomic motion ceases, and energy falls to absolute zero. This is the intuitive model of a resting pendulum.
                </p>
                <p className={`text-sm sm:text-base leading-relaxed font-sans mt-3 ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  However, quantum mechanics rejects this view. The lowest possible quantum state is called the <strong>ground state</strong>, and its corresponding energy is the <strong>zero-point energy</strong>.
                </p>
              </div>

              <div id="fluctuations" className={`border p-6 rounded-xl transition-all duration-300 ${
                isMounted 
                  ? `${themeClass.card} hover:border-[#B794F6]/30` 
                  : 'bg-white border-slate-300 hover:border-violet-500/25'
              }`}>
                <h2 className={`text-xl font-sans font-bold mb-3 flex items-center space-x-2 ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                  <span className="text-[#B794F6] dark:text-[#A78BFA]">The Heisenberg Uncertainty Constraint</span>
                </h2>
                <p className={`text-sm leading-relaxed font-sans ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  The ultimate mechanism responsible is the <strong>Heisenberg Uncertainty Principle</strong>. Mathematically expressed as:
                </p>
                <div className="my-4 bg-[#05080E] p-4 border border-white/5 rounded-lg text-center font-mono text-sm text-[#4FD1C5]">
                  &Delta;x &middot; &Delta;p &ge; &#8463; / 2
                </div>
                <p className={`text-sm leading-relaxed font-sans ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  This dictates that a subatomic particle&apos;s exact <strong>position (x)</strong> and <strong>momentum (p)</strong> cannot both be known simultaneously with absolute precision. If a quantum system were to rest in a state of absolute stillness, its exact position and momentum would both be exactly defined. To satisfy this uncertainty relation, particles must maintain a perpetual &quot;zero-point&quot; vibration.
                </p>
              </div>

              <div className={`border p-6 rounded-xl ${isMounted ? themeClass.card : 'bg-white border-slate-300'}`}>
                <h2 className={`text-lg font-sans font-bold mb-2 ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                  Not Just Particles: Quantum Fields
                </h2>
                <p className={`text-sm leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  This ground-state bounce applies to fields as well. Think of the vacuum as a collection of infinite microscopic springs (harmonic oscillators). Every magnetic, electric, and gravitational field has its own ground-state oscillations that are active even when no matter is present.
                </p>
              </div>
            </div>

            {/* Right Hand: Interactive Schematic Widget */}
            <div className="lg:col-span-5">
              <div className="bg-[#0D121F] border border-white/[0.08] rounded-2xl p-6 shadow-2xl relative">
                
                {/* Header context area inside widget */}
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/[0.04]">
                  <div>
                    <h3 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
                      Interactive Schematic
                    </h3>
                    <p className="text-[11px] font-mono text-[#E8EAF0]/50 uppercase tracking-widest mt-0.5">
                      Harmonic Oscillator Energy
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 border border-white/10 rounded-lg p-0.5 text-xs bg-[#05080E]">
                    <button
                      onClick={() => setModelType('quantum')}
                      className={`px-2.5 py-1 rounded-md transition-all font-sans font-medium text-xs ${
                        modelType === 'quantum'
                          ? 'bg-[#4FD1C5] text-[#0A0E17]'
                          : 'text-[#E8EAF0]/70 hover:text-white'
                      }`}
                    >
                      Quantum
                    </button>
                    <button
                      onClick={() => setModelType('classical')}
                      className={`px-2.5 py-1 rounded-md transition-all font-sans font-medium text-xs ${
                        modelType === 'classical'
                          ? 'bg-[#B794F6] text-[#0A0E17]'
                          : 'text-[#E8EAF0]/70 hover:text-white'
                      }`}
                    >
                      Classical
                    </button>
                  </div>
                </div>

                {/* Main Interactive Diagram Output Screen */}
                <div className="bg-[#05080E] h-72 sm:h-80 rounded-xl border border-white/[0.04] p-4 relative flex flex-col justify-between overflow-hidden">
                  
                  {/* Energy Axis labels */}
                  <div className="absolute left-3 top-3 bottom-8 flex flex-col justify-between text-[10px] font-mono text-white/30 z-10 pointer-events-none">
                    <span>E = High Energy</span>
                    <span>E = Ground State</span>
                    <span>E = Zero Limit</span>
                  </div>

                  {/* SVG Stage */}
                  <svg className="w-full h-full z-0 absolute inset-0">
                    {/* Arrow energy indicator line */}
                    <line x1="35" y1="20" x2="35" y2="250" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                    <polygon points="35,15 32,22 38,22" fill="rgba(255,255,255,0.2)" />

                    {/* True Zero Reference line */}
                    <line
                      x1="45"
                      y1="250"
                      x2="90%"
                      y2="250"
                      stroke="#ef4444"
                      strokeWidth="1.5"
                      strokeDasharray="4,4"
                      className="opacity-70"
                    />
                    <text x="50" y="244" fill="#ef4444" className="text-[10px] font-mono tracking-widest opacity-80 select-none">
                      Absolute Zero Energy Link
                    </text>

                    {/* Levels lines with animations */}
                    {energyLevels.map((lvl, index) => {
                      const computedY = modelType === 'quantum' ? lvl.quantumVal : lvl.classicalVal;
                      return (
                        <g key={lvl.label} style={{ transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)' }} transform={`translate(0, ${computedY - 100})`}>
                          <line
                            x1="45"
                            y1="100"
                            x2="90%"
                            y2="100"
                            stroke={
                              index === 3
                                ? modelType === 'quantum' ? '#4FD1C5' : '#E8EAF0'
                                : 'rgba(255, 255, 255, 0.25)'
                            }
                            strokeWidth={index === 3 ? '2.5' : '1.5'}
                            className="transition-all duration-300"
                            style={index === 3 && modelType === 'quantum' ? { filter: 'drop-shadow(0 0 4px #4FD1C5)' } : {}}
                          />
                          <text
                            x="50"
                            y="92"
                            fill={
                              index === 3
                                ? modelType === 'quantum' ? '#4FD1C5' : '#E8EAF0'
                                : 'rgba(255, 255, 255, 0.4)'
                            }
                            className="text-[10px] font-mono transition-colors duration-300 select-none"
                          >
                            {lvl.label} {modelType === 'quantum' ? `(${lvl.formula})` : ''}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Dynamic caption overlay in interactive box */}
                  <div className="mt-auto pt-4 relative z-10 bg-gradient-to-t from-[#05080E] via-[#05080E]/90 to-transparent">
                    {modelType === 'quantum' ? (
                      <div className="bg-[#4FD1C5]/10 border border-[#4FD1C5]/20 p-3 rounded-lg flex items-start space-x-2.5">
                        <Info className="w-4 h-4 text-[#4FD1C5] shrink-0 mt-0.5" />
                        <p className="text-[11px] text-[#4FD1C5] leading-relaxed font-sans">
                          <strong>Quantum Reality:</strong> Physics mandates that even at ground level (n=0), the system remains vibrating with positive energy <span className="font-mono">1/2 ħω</span>. It is physically impossible to drop below this limits.
                        </p>
                      </div>
                    ) : (
                      <div className="bg-[#B794F6]/10 border border-[#B794F6]/20 p-3 rounded-lg flex items-start space-x-2.5">
                        <Info className="w-4 h-4 text-[#B794F6] shrink-0 mt-0.5" />
                        <p className="text-[11px] text-[#B794F6] leading-relaxed font-sans">
                          <strong>Classical Prediction:</strong> In Newtonian predictions, we assume freezing a system removes all movement, permitting energy levels to slide all the way to absolute zero.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 bg-white/[0.02] border border-white/[0.05] p-3 rounded-xl flex items-center justify-between text-xs font-sans text-[#E8EAF0]/60">
                  <span>Switch toggles to compare predictions</span>
                  <Waves className="w-4 h-4 text-[#4FD1C5]/70 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Closing related block */}
        <section className={`border-t py-16 z-10 text-center ${
          isMounted ? themeClass.border : 'border-slate-200'
        }`}>
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <h3 className={`font-sans font-bold text-xl mb-3 ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              How do we know this energy is actually there?
            </h3>
            <p className={`text-sm mb-6 leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              It is not just a theoretical convenience. We have physical, experimental proof of this energy in laboratories.
            </p>
            <Link
              href="/casimir-effect"
              className="inline-flex items-center space-x-1.5 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-amber-600/10 hover:shadow-lg transition-all duration-300"
            >
              <span>Explore Proof: The Casimir Effect</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
