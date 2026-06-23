'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Shield, 
  ChevronRight, 
  HelpCircle, 
  Info, 
  ShieldAlert, 
  ArrowLeft, 
  Activity, 
  Scale, 
  Fingerprint,
  Cpu
} from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';
import SafeImage from '@/components/SafeImage';

interface MythDetail {
  id: string;
  title: string;
  mythTitle: string;
  mythDesc: string;
  realityTitle: string;
  realityDesc: string;
  equation: string;
  equationLabel: string;
  thermoLaw: string;
}

const MYTHS_DATA: MythDetail[] = [
  {
    id: 'overunity',
    title: 'Perpetual Motion / Overunity',
    mythTitle: 'The "Infinite Power Source" Myth',
    mythDesc: 'Advertisements, forums, and clickbait videos claim that because the quantum vacuum has huge zero-point energy density, we can build tabletop electromagnetic generators that easily extract continuous, net-positive electrical power from empty space forever.',
    realityTitle: 'The Ground-State Thermodynamic Barrier',
    realityDesc: 'Zero-point energy is the absolute ground-state (lowest possible energy level) of a quantum field. By definition, a system cannot go below its ground state. Because you cannot transition a system into an energy state lower than its absolute minimum, no work can be extracted. Vacuum energy acts as a passive baseline, not a fuel tank.',
    equation: 'E₀ = 1/2 · ℏ · ω',
    equationLabel: 'Ground-state energy limit of a quantum harmonic oscillator (no lower state exists)',
    thermoLaw: 'First & Second Laws of Thermodynamics ($dQ \\le T dS$)'
  },
  {
    id: 'antigravity',
    title: 'Propellantless Propulsion / Antigravity',
    mythTitle: 'The "Gravity Warp Drive" Assertion',
    mythDesc: 'Fringe researchers claim the Casimir plate attraction can be asymmetric or amplified, allowing the creation of a propellantless electric space thruster or gravitational shielding. This claim is often accompanied by "antigravity" marketing.',
    realityTitle: 'Conservative Classical Forces',
    realityDesc: 'The Casimir force is electromagnetic, conservative, and subject to standard physical mechanics. Just as you cannot pull yourself up by your own bootstraps, two metal plates in a vacuum experience a closed, conservative state of tension. Moving them closer releases energy; separating them requires performing exactly equal external work.',
    equation: 'F/A = - (π² · ℏ · c) / (240 · d⁴)',
    equationLabel: 'Casimir force per unit area scales strictly with boundary size d',
    thermoLaw: 'Conservation of Momentum & Newton\'s Third Law'
  },
  {
    id: 'semiconductor',
    title: 'Ambient Space Energy Harvester',
    mythTitle: 'The "Virtual Particle Battery" Concept',
    mythDesc: 'Pseudoscience websites detail schemas utilizing exotic semiconductor materials, resonant antenna arrays, or catalytic coils that convert spontaneous background virtual particles into a continuous source of direct electric current.',
    realityTitle: 'Mathematical Uncertainty Reciprocity',
    realityDesc: 'Virtual particles are not real, independent physical structures that can be aggregated like lithium-ions. They are mathematical tools representing transient quantum fluctuations of fields. Attempting to filter or capture them inevitably requires inserting a real, macroscopic potential barrier that consumes more energy than any localized fluctuation represents.',
    equation: 'ΔE · Δt ≥ ℏ/2',
    equationLabel: 'Heisenberg Energy-Time Uncertainty Principle (fluctuations must self-annihilate)',
    thermoLaw: 'Conservation of Mass-Energy equivalence'
  }
];

export default function AboutPage() {
  const { theme, isMounted, themeClass, accentClass } = useTheme();
  const [activeMythId, setActiveMythId] = React.useState<string>('overunity');

  const activeMyth = React.useMemo(() => {
    return MYTHS_DATA.find(m => m.id === activeMythId) || MYTHS_DATA[0];
  }, [activeMythId]);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://izpe.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About This Project",
        "item": "https://izpe.com/about"
      }
    ]
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': 'https://izpe.com/about#webpage',
    'url': 'https://izpe.com/about',
    'name': 'About IZPE - Interactive Zero Point Energy Portal',
    'description': 'Editorial charter, scientific integrity, and academic mission of the Interactive Zero Point Energy portal.',
    'publisher': {
      '@type': 'Organization',
      'name': 'IZPE Science Outreach',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://izpe.com/icon.jpg'
      }
    },
    'mainEntity': {
      '@type': 'EducationalOrganization',
      'name': 'Institute for Interactive Zero Point Energy',
      'description': 'A non-commercial science communication portal dedicated to standard physics clarity, mathematical model transparency, and consensus academic education.'
    }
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
        id="about-page-container" 
        className={`relative w-full min-h-screen transition-colors duration-300 ${
          isMounted ? themeClass.bg : 'bg-[#FAF7F2]'
        }`}
      >
        {/* Ambient Decorative Light Fields */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <AmbientBackground seed="education-research" opacityDark={0.12} opacityLight={0.05} />
          {/* Subtle Grid overlay */}
          <div 
            className={`absolute inset-0 opacity-[0.04] ${
              theme === 'light' ? 'bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)]' : 'bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)]'
            }`}
            style={{
              backgroundSize: '32px 32px',
            }}
          />
          {/* Accent glow behind title */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full bg-amber-500/[0.04] dark:bg-amber-500/[0.02] blur-[140px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 z-10">
          
          {/* BREADCRUMB NAVIGATION BAR WITH SOLID HIGH-CONTRAST TEXT */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b pb-4 border-slate-300/20 dark:border-white/[0.05]">
            <nav className="flex items-center space-x-2 text-xs font-mono">
              <Link 
                href="/" 
                className={`transition-colors font-bold ${
                  isMounted ? themeClass.textMuted : 'text-[#504A45]'
                } hover:text-amber-600 dark:hover:text-amber-400`}
              >
                HOME
              </Link>
              <span className="opacity-30">/</span>
              <span className={`transition-colors ${
                isMounted ? themeClass.textMuted : 'text-[#504A45]'
              }`}>
                EXPLORE RESEARCH
              </span>
              <span className="opacity-30">/</span>
              <span className="text-amber-600 dark:text-amber-400 font-extrabold uppercase">
                ABOUT MISSION
              </span>
            </nav>

            <Link
              href="/"
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                isMounted ? themeClass.textMuted : 'text-[#504A45]'
              } hover:text-amber-600 dark:hover:text-amber-400 transition-colors`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to home</span>
            </Link>
          </div>

          {/* EDITORIAL HERO SECTION - ASYMMETRIC, HIGH TYPOGRAPHIC RESOLUTION */}
          <section className="mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded">
                  <Scale className="w-3 h-3" />
                  Editorial Charter & Integrity
                </span>
                
                <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-sans font-bold tracking-tight mt-4 mb-6 leading-[1.1] ${
                  isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                }`}>
                  Demystifying <span className="text-amber-600 dark:text-amber-400">Zero-Point</span> Energy.
                </h1>
                
                <p className={`text-base sm:text-lg leading-relaxed ${
                  isMounted ? themeClass.textMuted : 'text-[#504A45]'
                }`}>
                  The subatomic universe operates on rules that are incredibly counter-intuitive. 
                  IZPE operates as an independent, non-commercial science communication portal dedicated to standard physics clarity, mathematical model transparency, and consensus academic education.
                </p>

                <div 
                  id="about-lab-image"
                  itemScope 
                  itemType="https://schema.org/ImageObject" 
                  className="mt-6 rounded-2xl overflow-hidden border border-slate-300/[0.15] dark:border-white/[0.06] shadow-md relative h-56 md:h-64 group bg-black/10"
                >
                  <SafeImage 
                    src="https://picsum.photos/seed/scientific-outreach/800/450" 
                    alt="Quantum Scientific Verification Lab" 
                    type="peer-review"
                    itemProp="contentUrl"
                    className="w-full h-full object-cover"
                  />
                  <meta itemProp="name" content="Quantum Vacuum Research Lab" />
                  <meta itemProp="description" content="A physics research facility representation used to conduct precision Casimir force measurements and vacuum stiction validation." />
                  <meta itemProp="width" content="800" />
                  <meta itemProp="height" content="450" />
                </div>
              </div>

              <div className="lg:col-span-5 lg:pl-6">
                <div className={`p-6 rounded-xl border ${
                  isMounted ? themeClass.card : 'bg-white border-slate-300 shadow-sm'
                } relative overflow-hidden backdrop-blur-sm`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/[0.02] rounded-full blur-2xl" />
                  <h3 className={`text-xs font-mono font-bold uppercase tracking-wider mb-3 flex items-center gap-2 ${
                    isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                  }`}>
                    <Fingerprint className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    Zero Commercial Affiliation
                  </h3>
                  <p className={`text-xs leading-relaxed mb-4 ${
                    isMounted ? themeClass.textMuted : 'text-[#504A45]'
                  }`}>
                    We do not sell merchandise, host ads, or track you with telemetry cookies. 
                    This resource is built exclusively to provide clarity, keeping editorial choices completely unclouded by commercial click-structures or overunity hype cycles.
                  </p>
                  <div className="flex gap-4 items-center">
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold uppercase">
                      No Ads
                    </span>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold uppercase">
                      No Tracking
                    </span>
                    <span className="text-[10px] bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-mono font-bold uppercase">
                      100% Open Access
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* DYNAMIC INTERACTIVE MATRIX: MYTH VS THERMODYNAMIC REALITY */}
          <section className="mb-20">
            <div className="mb-8">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#B794F6] font-bold">
                Scientific Guardrails
              </span>
              <h2 className={`text-2xl sm:text-3xl font-sans font-bold tracking-tight mt-1 ${
                isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
              }`}>
                Myth vs. Thermodynamic Reality Matchup
              </h2>
              <p className={`text-xs sm:text-sm mt-1.5 ${
                isMounted ? themeClass.textMuted : 'text-[#504A45]'
              }`}>
                Click on the common pseudoscientific assertions below to examine them against rigorous quantum formulas and validated physics laws.
              </p>
            </div>

            {/* Selector Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
              {MYTHS_DATA.map((item) => {
                const isActive = item.id === activeMythId;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveMythId(item.id)}
                    className={`p-4 rounded-xl text-left border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                      isActive 
                        ? 'bg-amber-500/10 border-amber-500 text-amber-600 dark:text-amber-400 shadow-sm shadow-amber-500/5'
                        : isMounted 
                          ? `${themeClass.card} hover:border-slate-300/80 dark:hover:border-white/10 hover:shadow-sm`
                          : 'bg-white border-slate-200 shadow-xs'
                    }`}
                  >
                    <span className="text-[10px] font-mono font-bold opacity-60 mb-2">CLAIM CATEGORY</span>
                    <div className="flex items-center justify-between w-full">
                      <span className={`text-sm font-sans font-bold ${
                        isActive 
                          ? 'text-[#1C1613] dark:text-[#ECE8E2]' 
                          : isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                      }`}>
                        {item.title}
                      </span>
                      <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${
                        isActive ? 'rotate-90 text-amber-500' : 'opacity-40'
                      }`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Explanatory Double-Panel Board */}
            <div className={`border rounded-2xl overflow-hidden ${
              isMounted ? themeClass.card : 'bg-white border-slate-300 shadow-sm'
            }`}>
              
              {/* Header inside table */}
              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x border-b border-slate-300/20 dark:border-white/[0.05] bg-slate-400/[0.02]">
                <div className="p-4 flex items-center gap-2 text-rose-600 dark:text-rose-400">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-mono font-extrabold uppercase tracking-wider">
                    The Popular Pseudoscience Assertion
                  </span>
                </div>
                <div className="p-4 flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-mono font-extrabold uppercase tracking-wider">
                    The Quantum & Thermodynamic Reality
                  </span>
                </div>
              </div>

              {/* Explanatory text grid */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMythId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-300/20 dark:divide-white/[0.05]"
                >
                  
                  {/* Left Side: Myth details */}
                  <div className="p-6 sm:p-8 space-y-4 bg-rose-500/[0.01]">
                    <h3 className="text-lg font-sans font-bold text-rose-600 dark:text-rose-400 leading-tight">
                      {activeMyth.mythTitle}
                    </h3>
                    <p className={`text-sm leading-relaxed leading-[1.65] ${
                      isMounted ? themeClass.textMuted : 'text-[#504A45]'
                    }`}>
                      {activeMyth.mythDesc}
                    </p>
                    
                    <div className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/10 text-xs text-amber-700 dark:text-amber-300/90 leading-relaxed font-sans">
                      <strong>The Bait:</strong> Pseudoscience marketers often present beautiful, real equations but slip in unwarranted assumptions to promise limitless energy and sell books or coordinate investments.
                    </div>
                  </div>

                  {/* Right Side: Scientific details */}
                  <div className="p-6 sm:p-8 space-y-6">
                    <div className="space-y-3">
                      <h3 className="text-lg font-sans font-bold text-emerald-600 dark:text-emerald-400 leading-tight">
                        {activeMyth.realityTitle}
                      </h3>
                      <p className={`text-sm leading-relaxed leading-[1.65] ${
                        isMounted ? themeClass.textMuted : 'text-[#504A45]'
                      }`}>
                        {activeMyth.realityDesc}
                      </p>
                    </div>

                    {/* Scientific Math Console */}
                    <div className="p-4 rounded-xl bg-[#141210] dark:bg-[#080706] border border-slate-300/10 shadow-inner">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[9px] font-mono text-amber-500 font-bold uppercase tracking-wider">
                          Consensus Physical Forumla
                        </span>
                        <span className="text-[9px] font-mono text-slate-500 font-bold">
                          {activeMyth.thermoLaw}
                        </span>
                      </div>
                      
                      {/* Monospaced Equation */}
                      <div className="font-mono text-xl text-[#ECE8E2] my-4 text-center select-all selection:bg-amber-500/30 selection:text-white">
                        {activeMyth.equation}
                      </div>

                      <div className="text-[10px] font-sans text-slate-400 text-center leading-relaxed">
                        {activeMyth.equationLabel}
                      </div>
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>
          </section>

          {/* FIXED PHYSICAL CONSTANTS DESK */}
          <section className="mb-20">
            <div className="mb-8">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
                Fundamental Metrics
              </span>
              <h2 className={`text-2xl sm:text-3xl font-sans font-bold tracking-tight mt-1 ${
                isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
              }`}>
                Verifiable Ground-State Constants
              </h2>
              <p className={`text-xs sm:text-sm mt-1.5 ${
                isMounted ? themeClass.textMuted : 'text-[#504A45]'
              }`}>
                Symmetric space functions don&apos;t use guessed variables or magical placeholders. They rely strictly on universal measurements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Constant 1 */}
              <div className={`p-5 rounded-xl border flex flex-col justify-between ${
                isMounted ? themeClass.card : 'bg-white border-slate-200'
              }`}>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 font-black">REDUCED PLANCK CONSTANT</span>
                  <div className="font-mono text-xl text-amber-600 dark:text-amber-400 font-black mt-2 mb-1">
                    ℏ = 1.054 × 10⁻³⁴ J·s
                  </div>
                </div>
                <p className={`text-xs mt-3 leading-relaxed ${
                  isMounted ? themeClass.textMuted : 'text-[#504A45]'
                }`}>
                  Determines the size of the quantum scale particles and sets the quantum of harmonic state action.
                </p>
              </div>

              {/* Constant 2 */}
              <div className={`p-5 rounded-xl border flex flex-col justify-between ${
                isMounted ? themeClass.card : 'bg-white border-slate-200'
              }`}>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 font-black">SPEED OF LIGHT IN VACUUM</span>
                  <div className="font-mono text-xl text-amber-600 dark:text-amber-400 font-black mt-2 mb-1">
                    c = 2.997 × 10⁸ m/s
                  </div>
                </div>
                <p className={`text-xs mt-3 leading-relaxed ${
                  isMounted ? themeClass.textMuted : 'text-[#504A45]'
                }`}>
                  Lays down the strict speed limit on the propagation of massless virtual fields across empty coordinates.
                </p>
              </div>

              {/* Constant 3 */}
              <div className={`p-5 rounded-xl border flex flex-col justify-between ${
                isMounted ? themeClass.card : 'bg-white border-slate-200'
              }`}>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 font-black">VACUUM PERMITTIVITY</span>
                  <div className="font-mono text-xl text-[#B794F6] font-black mt-2 mb-1">
                    ε₀ = 8.854 × 10⁻¹² F/m
                  </div>
                </div>
                <p className={`text-xs mt-3 leading-relaxed ${
                  isMounted ? themeClass.textMuted : 'text-[#504A45]'
                }`}>
                  Regulates the strength of standard electrostatic field coupling between boundaries like metallic Casimir plates.
                </p>
              </div>

              {/* Constant 4 */}
              <div className={`p-5 rounded-xl border flex flex-col justify-between ${
                isMounted ? themeClass.card : 'bg-white border-slate-200'
              }`}>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 font-black">GRAVITATIONAL CONSTANT</span>
                  <div className="font-mono text-xl text-[#B794F6] font-black mt-2 mb-1">
                    G = 6.674 × 10⁻¹¹ m³/kg·s²
                  </div>
                </div>
                <p className={`text-xs mt-3 leading-relaxed ${
                  isMounted ? themeClass.textMuted : 'text-[#504A45]'
                }`}>
                  Defines the coupling of stress-energy tensors to spacetime curvature, preventing runaway cosmological expansion.
                </p>
              </div>

            </div>
          </section>

          {/* CORE PRINCIPLE COLUMNS */}
          <section className="mb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              
              {/* Card Right */}
              <div id="standards" className={`p-8 rounded-2xl border flex flex-col justify-between ${
                isMounted ? themeClass.card : 'bg-white border-slate-200'
              }`}>
                <div className="space-y-4">
                  <div className="w-10 h-10 p-2 rounded-lg bg-[#B794F6]/10 text-[#B794F6] flex items-center justify-center">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h3 className={`text-lg font-sans font-bold ${
                    isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                  }`}>
                    Academic Honesty First
                  </h3>
                  <p className={`text-sm leading-relaxed ${
                    isMounted ? themeClass.textMuted : 'text-[#504A45]'
                  }`}>
                    We respect human curiosity. We understand why people want overunity to be real - cheaper power, interstellar flight, and clean energy are important goals. 
                    Rather than mock or mock-simulate, we provide respectful, detailed, mathematical arguments showing *why* physical barriers are in place.
                  </p>
                </div>
              </div>

              {/* Card Left */}
              <div className={`p-8 rounded-2xl border flex flex-col justify-between ${
                isMounted ? themeClass.card : 'bg-white border-slate-200'
              }`}>
                <div className="space-y-4">
                  <div className="w-10 h-10 p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h3 className={`text-lg font-sans font-bold ${
                    isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                  }`}>
                    Open Source & Public Domain
                  </h3>
                  <p className={`text-sm leading-relaxed ${
                    isMounted ? themeClass.textMuted : 'text-[#504A45]'
                  }`}>
                    This project is a pure educational utility. The source code, simulation assets, vectors, and layouts are transparent and open-access. 
                    Anyone can export, run locally, or read our math formulas for school, research, or scientific curiosity.
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* BOTTOM REDIRECT BOARD */}
          <section className="text-center">
            <p className={`text-xs font-mono font-bold mb-4 uppercase tracking-widest ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              CURIOUS ABOUT EXPERIMENTAL PROOFS?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/casimir-effect"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-amber-600/10 hover:shadow-lg transition-all duration-200"
              >
                <span>Simulate The Casimir Effect</span>
                <Activity className="w-4 h-4 ml-0.5" />
              </Link>
              <Link
                href="/"
                className={`w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-6 py-3 border rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isMounted 
                    ? `bg-transparent ${themeClass.border} ${themeClass.textPrimary} hover:bg-white/5` 
                    : 'bg-[#FAF7F2] border-slate-300 text-[#1C1613] hover:bg-slate-100'
                }`}
              >
                <span>Return Home</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
