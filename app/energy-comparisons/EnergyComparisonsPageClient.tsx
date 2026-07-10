'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  HelpCircle, 
  Sun, 
  Atom, 
  Thermometer, 
  Wind, 
  Zap, 
  Move, 
  ChevronRight, 
  Scale, 
  Activity, 
  Compass, 
  Flame, 
  Waves,
  Globe,
  Volume2,
  Droplets
} from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';

interface EnergyOption {
  id: string;
  name: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  colorClass: string;
  formula: string;
  zpeContrastBrief: string;
}

const COMPARISON_ENERGIES: EnergyOption[] = [
  {
    id: 'solar',
    name: 'Solar Energy',
    shortDesc: 'Macroscopic electromagnetic radiation emitted via core solar nuclear fusion.',
    icon: Sun,
    colorClass: 'text-amber-500 dark:text-amber-400 bg-amber-500/10 dark:bg-amber-400/10',
    formula: 'E = hν',
    zpeContrastBrief: 'Solar is made of real, propagating excitation photons. ZPE consists of ground-state virtual fluctuations in absolute darkness.'
  },
  {
    id: 'nuclear',
    name: 'Nuclear Energy',
    shortDesc: 'Atomic binding energy stored in atomic nuclei mediated by the strong nuclear force.',
    icon: Atom,
    colorClass: 'text-emerald-500 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-400/10',
    formula: 'E = Δmc²',
    zpeContrastBrief: 'Nuclear energy utilizes nuclear body mass defects. ZPE exists at the ground state of empty spacetime where no nuclei exist.'
  },
  {
    id: 'thermal',
    name: 'Thermal Energy',
    shortDesc: 'Average kinetic vibration and collision of atoms in a macroscopic medium.',
    icon: Thermometer,
    colorClass: 'text-rose-500 dark:text-rose-400 bg-rose-500/10 dark:bg-rose-400/10',
    formula: 'E = ³/₂ k_B T',
    zpeContrastBrief: 'Thermal energy vanishes at absolute zero (0 K). ZPE is the persistent quantum motion that remains at absolute zero.'
  },
  {
    id: 'wind',
    name: 'Wind Energy',
    shortDesc: 'Convective kinetic air flow driven by atmospheric thermodynamic gradients.',
    icon: Wind,
    colorClass: 'text-sky-500 dark:text-sky-400 bg-sky-500/10 dark:bg-sky-400/10',
    formula: 'P = ¹/₂ ρ A v³',
    zpeContrastBrief: 'Wind uses bulk macroscopic mass displacement in gas. ZPE is micro-electrodynamic virtual flux present in a pure vacuum.'
  },
  {
    id: 'chemical',
    name: 'Chemical Energy',
    shortDesc: 'Potential storage within molecular electron valency shell configurations.',
    icon: Zap,
    colorClass: 'text-yellow-500 dark:text-yellow-400 bg-yellow-500/10 dark:bg-yellow-400/10',
    formula: 'ΔH = ΣE_b - ΣE_f',
    zpeContrastBrief: 'Chemical energy is released by rearranging electron bonds. ZPE is field oscillation contributing to van der Waals spacing.'
  },
  {
    id: 'kinetic',
    name: 'Kinetic Energy',
    shortDesc: 'Relative mechanical motion of a mass through local inertial spacetime.',
    icon: Move,
    colorClass: 'text-indigo-500 dark:text-indigo-400 bg-indigo-500/10 dark:bg-indigo-400/10',
    formula: 'E_k = ¹/₂ m v²',
    zpeContrastBrief: 'Kinetic energy changes under coordinate boosts (frame relative). ZPE is Lorentz-invariant—it looks identical in all frames.'
  },
  {
    id: 'gravitational',
    name: 'Gravitational Energy',
    shortDesc: 'Potential mechanical energy stored in a mass position within curved spacetime.',
    icon: Globe,
    colorClass: 'text-teal-500 dark:text-teal-400 bg-teal-500/10 dark:bg-teal-400/10',
    formula: 'E_p = mgh',
    zpeContrastBrief: 'Gravity potential requires position gradients in matter-warped space. ZPE is uniform, flat, and present in pure vaccum.'
  },
  {
    id: 'geothermal',
    name: 'Geothermal Energy',
    shortDesc: 'Subsurface planetary thermal energy originating from primordial heat and isotope decay.',
    icon: Thermometer,
    colorClass: 'text-orange-500 dark:text-orange-400 bg-orange-500/10 dark:bg-orange-400/10',
    formula: 'Q = m c ΔT',
    zpeContrastBrief: 'Geothermal runs on finite geological hot-to-cold thermal gradients. ZPE has no thermal gradient and remains active at 0 K.'
  },
  {
    id: 'hydroelectric',
    name: 'Hydroelectric Energy',
    shortDesc: 'Fluid dynamic kinetic water mass motion driven by solar evaporation and gravity.',
    icon: Droplets,
    colorClass: 'text-cyan-500 dark:text-cyan-400 bg-cyan-500/10 dark:bg-cyan-400/10',
    formula: 'P = ηρgQh',
    zpeContrastBrief: 'Hydroelectric is a bulk macroscopic molecular water flux. ZPE is a subatomic, non-material quantum wave background state.'
  },
  {
    id: 'fusion',
    name: 'Nuclear Fusion',
    shortDesc: 'Thermonuclear merger of light atomic nuclei releasing huge binding mass-defect energy.',
    icon: Flame,
    colorClass: 'text-red-500 dark:text-red-400 bg-red-500/10 dark:bg-red-400/10',
    formula: 'E_f = Δm c²',
    zpeContrastBrief: 'Fusion is a high-temperature atomic binding process. ZPE is a non-thermal, cold quantum baseline of empty spacetime.'
  },
  {
    id: 'sound',
    name: 'Acoustic Energy',
    shortDesc: 'Elastic mechanical compression waves propagating through physical atomic mediums.',
    icon: Volume2,
    colorClass: 'text-violet-500 dark:text-violet-400 bg-violet-500/10 dark:bg-violet-400/10',
    formula: 'I = p² / (ρ v_s)',
    zpeContrastBrief: 'Sound is a collective wave of atomic compression that cannot traverse vacuum. ZPE is a property of the vacuum itself.'
  }
];

interface InterpretationI {
  letter: string;
  title: string;
  meaning: string;
  implication: string;
}

const INTERPRETATIONS_OF_I: InterpretationI[] = [
  {
    letter: 'I',
    title: 'Interactive',
    meaning: 'Real-Time Visualization & Modeling',
    implication: 'Bridging abstract quantum mathematical theorems with physical intuition, utilizing reactive simulators like our Casimir field alignment lab.'
  },
  {
    letter: 'I',
    title: 'Intrinsic',
    meaning: 'Inherent Ground-State Field Baseline',
    implication: 'Represents the irreducible non-zero energy floor ($\\\\frac{1}{2}\\\\hbar\\\\omega$) that belongs to any quantum vacuum field harmonic oscillator by physical law.'
  },
  {
    letter: 'I',
    title: 'Inertial',
    meaning: 'The Hydrodynamic Zero-Point Origin of Inertia',
    implication: 'Investigates modern theoretical models (e.g., Haisch-Rueda-Puthoff) suggesting that gravity and inertial resistance are forces born from acceleration through ZPE vacuum drag.'
  },
  {
    letter: 'I',
    title: 'Induced',
    meaning: 'Dynamic Forces Produced in Real Materials',
    implication: 'Explores real, force-generating interactions of vacuum field modes with boundary plates (Casimir effect) and nearby atoms (van der Waals forces).'
  },
  {
    letter: 'I',
    title: 'Instantaneous',
    meaning: 'Fleeting Sub-Femtosecond Fluctuations',
    implication: 'Relates to how virtual particle pair production and mutual self-annihilation take place on instant localized frames to avoid violating time-energy uncertainty bounds.'
  },
  {
    letter: 'I',
    title: 'Infinite',
    meaning: 'Mathematical Divergence & Renormalization cutoffs',
    implication: 'Deals with the cosmological constant problem, where summing virtual modes up to the Planck frequency yields an infinite energy density, requiring strict physical cutoffs.'
  }
];

export default function EnergyComparisonsPageClient() {
  const { theme, isMounted, themeClass, accentClass } = useTheme();
  const [activeIIdx, setActiveIIdx] = React.useState<number>(0);

  return (
    <div className="relative min-h-screen font-sans overflow-hidden">
      <AmbientBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        
        {/* Back Link */}
        <div className="mb-8" id="back-nav-container">
          <Link
            id="back-home-link"
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity"
            style={{ color: isMounted ? 'var(--text-color)' : undefined }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Quantum Core</span>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="max-w-3xl mb-16" id="comparison-hero">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-4 bg-muted/50 border-slate-300/30 dark:border-white/10">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-wider opacity-80">
              Entropy & Quantum Indexing
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-sans font-extrabold tracking-tight mb-6" style={{ color: isMounted && theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
            Zero-Point Energy <span id="vs-accent-text" className="text-transparent bg-clip-text bg-gradient-to-r from-[#4FD1C5] to-[#B794F6]">vs</span> All Systems
          </h1>
          
          <p className="text-base leading-relaxed opacity-85" style={{ color: isMounted && theme === 'light' ? '#504A45' : '#ECE8E2/80' }}>
            To master quantum vacuum mechanics, you must first clear the fog of overunity pseudoscientific marketing. Discover how Zero-Point Energy (ZPE) structurally contrasts with traditional macroscopic, thermal, and chemical energy carriers, and why the laws of thermodynamics prevent us from harvesting ZPE as a net-positive resource.
          </p>
        </div>

        {/* Section 1: The Six Core Energy Comparison Directory (Statically Routed for SEO Content) */}
        <div className="mb-20" id="comparison-grid-sec">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-6 mb-8">
            <div>
              <h2 className="text-2xl font-bold font-sans tracking-tight mb-2" style={{ color: isMounted && theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                Accredited Energy Comparison Directory
              </h2>
              <p className="text-sm opacity-70">
                Google Index Compliant. Select any energy sub-niche to inspect physical formulas and ground-state contrasts.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono opacity-60 border-l pl-4 border-slate-300 dark:border-white/10">
              <span>Primary Engine: canonical integration Enabled</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPARISON_ENERGIES.map((energy) => {
              const IconComp = energy.icon;
              return (
                <Link
                  id={`link-to-${energy.id}`}
                  key={energy.id}
                  href={`/energy-comparisons/${energy.id}`}
                  className={`group p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between h-[230px] ${
                    theme === 'light'
                      ? 'bg-white border-slate-300/40 hover:border-slate-400 hover:shadow-lg'
                      : 'bg-[#171513] border-white/[0.04] hover:border-white/[0.1] hover:shadow-2xl'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-2.5 rounded-xl ${energy.colorClass}`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs opacity-60 font-medium px-2 py-0.5 rounded-md border border-neutral-300/30 dark:border-white/5 bg-black/5 dark:bg-black/20">
                        {energy.formula}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold font-sans tracking-tight mb-2 group-hover:text-[#4FD1C5] transition-colors" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                      {energy.name} <span className="opacity-40 text-xs font-normal">vs ZPE</span>
                    </h3>
                    
                    <p className="text-xs opacity-75 line-clamp-3 leading-relaxed">
                      {energy.shortDesc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-dashed border-slate-300/40 dark:border-white/5 text-xs font-mono text-[#4FD1C5] group-hover:text-[#B794F6] transition-colors">
                    <span>Explore Contrast Details</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Section 2: What else does the 'I' in IZPE stand for? */}
        <div className="p-8 md:p-12 rounded-3xl border mb-16 relative overflow-hidden" 
          style={{ 
            backgroundColor: theme === 'light' ? '#ffffff' : '#141211',
            borderColor: theme === 'light' ? 'rgba(203, 213, 225, 0.4)' : 'rgba(255, 255, 255, 0.04)'
          }}
          id="i-interpretations-panel"
        >
          {/* Subtle Watermark */}
          <div className="absolute -bottom-10 -right-10 font-mono text-[140px] font-black opacity-5 pointer-events-none select-none select-all-none leading-none">
            I
          </div>

          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border mb-4 bg-[#B794F6]/5 border-[#B794F6]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B794F6]" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#B794F6] font-bold">
                Dynamic Physics Lexicon Terminology
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-sans tracking-tight mb-4" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
              Deconstructing the <span className="text-[#B794F6] font-mono font-black italic">I</span> in IZPE
            </h2>
            <p className="text-sm opacity-80 leading-relaxed">
              While our official portal name is <strong className="text-slate-900 dark:text-white font-semibold">Interactive</strong> Zero Point Energy, in subatomic field mechanics, the letter <span className="text-[#B794F6] font-bold font-mono">I</span> serves as a perfect linguistic prism representing six separate scientific dimensions of the quantum vacuum:
            </p>
          </div>

          {/* Interactive tab block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left buttons selectors */}
            <div className="lg:col-span-5 space-y-2 flex flex-col justify-between">
              <div className="space-y-2">
                {INTERPRETATIONS_OF_I.map((item, idx) => {
                  const isActive = activeIIdx === idx;
                  return (
                    <button
                      key={item.title}
                      onClick={() => setActiveIIdx(idx)}
                      className={`w-full text-left p-3.5 rounded-xl transition-all duration-200 border flex items-center justify-between text-xs font-medium cursor-pointer ${
                        isActive
                          ? theme === 'light'
                            ? 'bg-slate-100 border-[#B794F6] text-[#B794F6] shadow-sm'
                            : 'bg-white/[0.04] border-[#B794F6] text-[#B794F6] shadow-inner'
                          : theme === 'light'
                            ? 'bg-transparent border-slate-300/30 text-slate-700 hover:bg-slate-50'
                            : 'bg-transparent border-white/[0.02] text-slate-300 hover:bg-white/[0.01]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-md font-mono font-bold flex items-center justify-center border ${
                          isActive 
                            ? 'bg-[#B794F6] text-[#0E0D0C] border-transparent' 
                            : 'bg-black/10 dark:bg-black/30 border-neutral-300/20 text-neutral-400'
                        }`}>
                          {item.letter}
                        </span>
                        <span className="font-sans font-bold tracking-wide">{item.title}</span>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform duration-250 ${isActive ? 'translate-x-1 opacity-100 text-[#B794F6]' : 'opacity-30'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right descriptive readout */}
            <div className="lg:col-span-7 flex">
              <div className={`p-6 rounded-2xl border flex-1 flex flex-col justify-between relative overflow-hidden ${
                theme === 'light' ? 'bg-slate-50/50 border-slate-200/60' : 'bg-[#0E0D0C]/40 border-white/[0.03]'
              }`}>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIIdx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-2xl font-black text-[#B794F6]">
                          {INTERPRETATIONS_OF_I[activeIIdx].letter}.
                        </span>
                        <h3 className="font-sans font-extrabold text-xl lg:text-2xl" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                          {INTERPRETATIONS_OF_I[activeIIdx].title} Option
                        </h3>
                      </div>
                      <div className="text-xs font-mono text-[#4FD1C5] uppercase tracking-wider mb-4 font-bold">
                        {INTERPRETATIONS_OF_I[activeIIdx].meaning}
                      </div>
                    </div>

                    <p className="text-sm opacity-90 leading-relaxed font-sans">
                      {INTERPRETATIONS_OF_I[activeIIdx].implication}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 pt-4 border-t border-dashed border-slate-300/40 dark:border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-slate-400" />
                    Conceptual interpretation {activeIIdx + 1} of 6
                  </span>
                  <span className="opacity-60">IZPE Lexicon Framework</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Dynamic SEO Vetting checklist */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8" id="seo-barriers-guidelines">
          <div className={`p-6 rounded-2xl border ${
            theme === 'light' ? 'bg-white border-slate-200 shadow-sm' : 'bg-[#171513] border-white/[0.04]'
          }`}>
            <h3 className="font-bold text-base mb-3 leading-snug flex items-center gap-2" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
              <Scale className="w-4 h-4 text-emerald-400" />
              Sitemap & Indexing Optimization
            </h3>
            <p className="text-xs opacity-80 leading-relaxed mb-3">
              We have compiled static subdirectories for solar, wind, nuclear, chemical, thermal, and mechanical kinetic energy comparisons. This enables Google Search Consoles crawler bot to discover direct long-tail search keyword answers regarding subatomic ZPE myths.
            </p>
            <ul className="text-xs space-y-2 opacity-75 font-mono">
              <li>✓ Fully isolated static URLs canonicalized to www.izpe.com</li>
              <li>✓ No messy Query parameters or client-side fragment triggers</li>
              <li>✓ Rich metadata schemas paired with direct physical formula indexing</li>
            </ul>
          </div>

          <div className={`p-6 rounded-2xl border ${
            theme === 'light' ? 'bg-white border-slate-200 shadow-sm' : 'bg-[#171513] border-white/[0.04]'
          }`}>
            <h3 className="font-bold text-base mb-3 leading-snug flex items-center gap-2" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
              <Activity className="w-4 h-4 text-amber-500" />
              Thermodynamic Consolidation
            </h3>
            <p className="text-xs opacity-80 leading-relaxed mb-3">
              By structuring these detailed comparative equations on each page, we mathematically prove that vacuum fluctuations represent a closed energy state. There is no thermodynamic gradient, ensuring zero work done ($W \leq 0$) can ever be mined.
            </p>
            <ul className="text-xs space-y-2 opacity-75 font-mono">
              <li>✓ No magic self-pushed overunity converters or batteries</li>
              <li>✓ Established first & second laws of thermodynamics upheld</li>
              <li>✓ Interactive particle fluctuation modeling</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
