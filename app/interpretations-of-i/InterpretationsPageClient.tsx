'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  HelpCircle, 
  Layers, 
  Cpu, 
  Zap, 
  Scale, 
  Infinity, 
  Hourglass, 
  Compass, 
  ChevronRight, 
  ShieldAlert, 
  Sparkles
} from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';

interface InterpretationItem {
  id: string;
  word: string;
  subtitle: string;
  formula: string;
  formulaLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  overview: string;
  physicsDetail: string;
  mythDebunk: string;
}

const INTERPRETATIONS: InterpretationItem[] = [
  {
    id: 'interactive',
    word: 'Interactive',
    subtitle: 'Real-Time Visualization & Modeling',
    formula: 'F_{Casimir} \\propto \\frac{1}{d^4}',
    formulaLabel: 'Casimir Force is inversely proportional to the plate separation distance d to the fourth power',
    icon: Cpu,
    overview: 'Bridging the chasm between abstract quantum mechanics equations and human visual intuition. Interactive zero-point energy focuses on dynamic, real-time simulators that let researchers and students visualize vacuum field mode restriction and particle fluctuations.',
    physicsDetail: 'In typical classroom environments, quantum electrodynamics (QED) is taught purely through equations and operators. However, an interactive portal like IZPE allows users to dynamically slide plates to observe the Casimir force, alter temperatures to watch thermal blackbody noise fade into cold ZPE, and toggle variables in the Heisenberg uncertainty relation. By modeling the boundary condition restrictions of empty space, users can see how virtual waves are filtered out, creating real mechanical forces.',
    mythDebunk: 'Because the simulations are built on rigorous QED physics, they serve as a powerful teaching tool that automatically debunks claims of "free energy engines." When users interact with the models, they discover that restricting modes requires external energy input to restore boundaries, proving that no net-positive thermodynamic work can be stolen from empty space.'
  },
  {
    id: 'intrinsic',
    word: 'Intrinsic',
    subtitle: 'Inherent Ground-State Field Baseline',
    formula: 'E_0 = \\frac{1}{2} \\hbar \\omega',
    formulaLabel: 'Ground state energy E₀ of a quantum harmonic oscillator where ℏ is reduced Planck constant and ω is frequency',
    icon: Layers,
    overview: 'Zero-point energy is not a temporary charge or an injected fuel. It is the intrinsic, irreducible minimum energy density of all quantum fields present in the fabric of empty spacetime itself.',
    physicsDetail: 'According to quantum field theory, the vacuum is not empty; it is composed of fundamental fields (electromagnetic, electron-positron, strong quark-gluon fields). Each field mode behaves mathematically like a quantum harmonic oscillator. While classical physics predicts that freezing a system to absolute zero (0 Kelvin) brings all oscillations to a dead halt, quantum mechanics forbids absolute stillness due to the Heisenberg Uncertainty Principle. The lowest possible state—the ground state—possesses an intrinsic energy of 1/2 ℏω, which can never be removed or cooled further.',
    mythDebunk: 'Since this energy is intrinsic to the ground state, it is in absolute thermodynamic equilibrium. To extract energy, there must be a flow from a high-energy reservoir to a lower-energy reservoir. Because ZPE is the absolute floor of the universe, there is no lower state for it to flow into. Therefore, the intrinsic energy of the vacuum is completely unextractable for mechanical power.'
  },
  {
    id: 'inertial',
    word: 'Inertial',
    subtitle: 'The Electromagnetic Origin of Resistance',
    formula: 'F = m_{inertial} \\cdot a = -\\eta \\cdot a \\cdot \\rho_{ZPE}',
    formulaLabel: 'Theoretical HRP model showing inertial force as a vacuum electromagnetic drag proportional to acceleration',
    icon: Compass,
    overview: 'An advanced theoretical physics perspective (popularized by Haisch, Rueda, and Puthoff) suggesting that mass and inertia are not primitive, inherent properties of matter, but rather electromagnetic drag forces born from acceleration through the zero-point vacuum.',
    physicsDetail: 'In Newton\'s mechanics, inertia—the tendency of an object to resist acceleration—is simply assumed as a given property of mass. However, modern stochastic electrodynamics (SED) proposes a deeper mechanism: when a charged subatomic particle (like a quark or electron) accelerates, it undergoes an asymmetric distortion relative to the surrounding isotropic zero-point field. This asymmetry generates a Lorentz drag force that opposes the acceleration. Under this view, mass is literally a measure of an object\'s electromagnetic friction against the background quantum vacuum.',
    mythDebunk: 'While this "inertial drag" is a fascinating theoretical link, it does not mean we can "turn off" inertia to create massless propulsion systems. The vacuum coupling is a permanent, invariant property of charge. Any attempt to shield or modify this interaction would require energy densities that exceed the mass of the object itself, preserving the strict conservation of momentum.'
  },
  {
    id: 'induced',
    word: 'Induced',
    subtitle: 'Dynamic Boundary Condition Forces',
    formula: '\\Delta P_{vac} = P_{external} - P_{internal}',
    formulaLabel: 'Induced pressure differential resulting from restricted internal quantum vacuum modes',
    icon: Zap,
    overview: 'Zero-point fields are typically homogeneous and invisible. However, when we introduce physical boundaries (like metal plates or micro-cavities), we induce measurable physical forces and modifications to the vacuum state.',
    physicsDetail: 'In an open vacuum, virtual photons of all wavelengths bounce in all directions, exerting equal pressure on everything. However, if we place two parallel conductive plates extremely close together (nanometer scale), wavelengths longer than the gap distance cannot fit inside. This induces a state of lower energy density between the plates compared to the open space outside. The greater external vacuum pressure pushes the plates together. This is the Casimir Effect—a physical force induced entirely by modifying the boundary conditions of zero-point fluctuations.',
    mythDebunk: 'Although the induced Casimir force is a real, measurable mechanical pull, it cannot be used to run a continuous motor. Once the plates click together, they are in a stable, lower-energy equilibrium state. To pull them apart to reset the cycle, you must perform mechanical work that is exactly equal to (or greater than, due to friction) the energy released during the collapse. No net energy is generated.'
  },
  {
    id: 'instantaneous',
    word: 'Instantaneous',
    subtitle: 'Fleeting Sub-Femtosecond Fluctuations',
    formula: '\\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}',
    formulaLabel: 'Heisenberg Time-Energy Uncertainty Principle allowing temporary virtual particle existence',
    icon: Hourglass,
    overview: 'The vacuum is a boiling ocean of instantaneous fluctuations, where virtual particle-antiparticle pairs constantly emerge, interact, and self-annihilate on sub-femtosecond timescales.',
    physicsDetail: 'Under the laws of quantum mechanics, energy conservation can be temporarily "borrowed" for an incredibly brief duration, as governed by the time-energy uncertainty principle. An electron and a positron can bubble out of empty space, fly a tiny distance, and smash back together in self-annihilation. These are virtual particles. They are instantaneous perturbations that cannot be directly captured, yet their temporary existence is physically real—they alter the charge density around real electrons, a measurable phenomenon known as the Lamb Shift.',
    mythDebunk: 'Because these particle pairs are strictly virtual and instantaneous, they cannot be intercepted or "separated" to create a continuous stream of free electricity. Any attempt to split a virtual pair before they self-annihilate requires injecting real external energy (e.g., via a powerful electric field or laser, known as the Schwinger Effect) which is greater than the mass-energy of the particles produced.'
  },
  {
    id: 'infinite',
    word: 'Infinite',
    subtitle: 'The Vacuum Divergence Problem',
    formula: '\\rho_{vac} = \\int_{0}^{\\omega_{cutoff}} \\frac{\\hbar \\omega^3}{2\\pi^2 c^3} d\\omega \\to \\infty',
    formulaLabel: 'Integrating zero-point energy modes up to infinite frequency yields an infinite energy density',
    icon: Infinity,
    overview: 'The mathematical consequence of summing all zero-point electromagnetic modes in a volume. If no frequency cutoff is applied, the calculated density is infinite, exposing the deepest crisis in modern theoretical physics.',
    physicsDetail: 'In quantum field theory, the vacuum contains infinite possible modes of vibration at higher and higher frequencies. If we sum the zero-point energy ($1/2 \\hbar\\omega$) of every mode up to infinity, we get an infinite energy density. To make equations usable, physicists apply a "cutoff" at the Planck frequency ($10^{43}$ Hz), yielding a finite but mind-bogglingly huge density of $10^{93}$ grams per cubic centimeter. When general relativity calculates the gravitational pull of this density, it predicts the universe should have collapsed instantly. In reality, the observed cosmological constant is $10^{120}$ times smaller. This massive discrepancy is called the Cosmological Constant Problem.',
    mythDebunk: 'Pseudoscientific inventors frequently point to this mathematical "infinity" as proof that there is an endless ocean of free electricity waiting to be tapped. They confuse a mathematical renormalization problem with a physical fuel source. In reality, whether the background is infinite or finite, it represents the absolute ground-state baseline. It is a completely flat plane; without a slope or gradient, the energy is completely inaccessible, regardless of how much is theoretically present.'
  }
];

export default function InterpretationsPageClient() {
  const { theme, isMounted, themeClass } = useTheme();
  const [activeTab, setActiveTab] = React.useState<string>('interactive');

  const selectedItem = INTERPRETATIONS.find(item => item.id === activeTab) || INTERPRETATIONS[0];
  const IconComp = selectedItem.icon;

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
        'name': 'Interpretations of I',
        'item': 'https://izpe.com/interpretations-of-i',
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
        id="interpretations-container"
        className={`relative min-h-screen w-full transition-colors duration-300 ${isMounted ? themeClass.bg : 'bg-[#FAF7F2]'}`}
      >
        {/* Ambient background styling */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <AmbientBackground seed="quantum-lexicon" opacityDark={0.12} opacityLight={0.05} />
          <div 
            className={`absolute inset-0 ${isMounted ? themeClass.starOpacity : 'opacity-[0.03]'}`}
            style={{
              backgroundImage: theme === 'light' 
                ? 'radial-gradient(ellipse at center, rgba(0,0,0,0.1) 1px, transparent 1px)' 
                : 'radial-gradient(ellipse at center, rgba(255,255,255,0.05) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          {/* Return link */}
          <div className="mb-10">
            <Link
              href="/energy-comparisons"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity"
              style={{ color: isMounted ? 'var(--text-color)' : undefined }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Comparisons</span>
            </Link>
          </div>

          {/* Page Hero */}
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full inline-block mb-4">
              Quantum Physics Lexicon
            </span>
            <h1 className={`text-4xl sm:text-5xl font-sans font-bold tracking-tight mb-6 ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              The Interpretations of <span className="font-mono font-black italic text-[#B794F6]">I</span> in IZPE
            </h1>
            <p className={`text-base leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              Our official name is <strong>Interactive</strong> Zero-Point Energy. But in quantum physics, the letter <span className="text-[#B794F6] font-bold font-mono">I</span> serves as a multi-dimensional prism. Explore the six different physical concepts represented by this letter to understand the scientific reality of empty space.
            </p>
          </div>

          {/* Interactive Interface */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Tabs Selector list (Left side on desktop) */}
            <div className="lg:col-span-4 space-y-3">
              <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2 px-1">
                Select interpretation
              </div>
              <div className="flex flex-col gap-2">
                {INTERPRETATIONS.map((item) => {
                  const isActive = activeTab === item.id;
                  const TabIcon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                        isActive
                          ? theme === 'light'
                            ? 'bg-white border-[#B794F6] text-[#B794F6] shadow-md'
                            : 'bg-white/[0.04] border-[#B794F6] text-[#B794F6] shadow-lg'
                          : theme === 'light'
                            ? 'bg-transparent border-slate-300/30 hover:bg-white text-slate-700'
                            : 'bg-transparent border-white/[0.02] hover:bg-white/[0.01] text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          isActive 
                            ? 'bg-[#B794F6] text-[#141211]' 
                            : 'bg-slate-200/50 dark:bg-black/40 text-slate-400'
                        }`}>
                          <TabIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-sans font-extrabold text-sm tracking-wide">
                            {item.word}
                          </div>
                          <div className="text-[10px] font-mono opacity-50 mt-0.5">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'translate-x-1 text-[#B794F6]' : 'opacity-20'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Display Readout panel (Right side on desktop) */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.25 }}
                  className={`p-8 rounded-3xl border ${
                    theme === 'light' ? 'bg-white border-slate-300/40 shadow-xl' : 'bg-[#141211] border-white/[0.04] shadow-2xl'
                  }`}
                >
                  {/* Title and Math Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-dashed border-slate-300/40 dark:border-white/5 pb-6 mb-8 gap-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-[#B794F6]/10 text-[#B794F6] rounded-2xl">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className={`text-2xl font-sans font-bold ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                          {selectedItem.word}
                        </h2>
                        <p className={`text-xs font-mono text-[#4FD1C5] uppercase tracking-wider mt-0.5 font-bold`}>
                          {selectedItem.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#05080E] border border-white/[0.06] rounded-xl p-3 text-center sm:text-right min-w-[200px]">
                      <div className="font-mono text-xs text-[#4FD1C5] font-bold tracking-wider mb-0.5">
                        {selectedItem.formula}
                      </div>
                      <div className="text-[9px] font-mono text-white/40 leading-tight uppercase">
                        {selectedItem.formulaLabel}
                      </div>
                    </div>
                  </div>

                  {/* Body Content Blocks */}
                  <div className="space-y-8">
                    {/* Block 1: Overview */}
                    <div>
                      <h3 className={`text-sm font-sans font-bold uppercase tracking-widest text-[#B794F6] mb-3`}>
                        Conceptual Overview
                      </h3>
                      <p className={`text-sm sm:text-base leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                        {selectedItem.overview}
                      </p>
                    </div>

                    {/* Block 2: Physics Vetting */}
                    <div>
                      <h3 className={`text-sm font-sans font-bold uppercase tracking-widest text-[#4FD1C5] mb-3`}>
                        Core Subatomic Physics Vetting
                      </h3>
                      <p className={`text-sm sm:text-base leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                        {selectedItem.physicsDetail}
                      </p>
                    </div>

                    {/* Block 3: Thermodynamic Debunk */}
                    <div className="bg-rose-500/5 border border-rose-500/10 rounded-2xl p-6 flex gap-4">
                      <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-sans font-bold text-rose-400 uppercase tracking-widest mb-2">
                          Why It Can Not Be Used as a Fuel Source
                        </h3>
                        <p className="text-xs sm:text-sm text-rose-300/80 leading-relaxed font-sans">
                          {selectedItem.mythDebunk}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Footing Context */}
                  <div className="mt-8 pt-6 border-t border-dashed border-slate-300/40 dark:border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#B794F6]" />
                      Verified Academic Physics Curriculum
                    </span>
                    <span className="opacity-60">IZPE Lexicon Portal</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

          {/* Bottom Call to Action */}
          <div className="mt-16 text-center max-w-2xl mx-auto border-t border-slate-300/20 dark:border-white/5 pt-12">
            <h3 className={`text-lg font-bold font-sans mb-3 ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
              Have questions about these interpretations?
            </h3>
            <p className={`text-xs sm:text-sm mb-6 ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
              Check out our Comprehensive FAQ and Glossary pages to clarify key equations or read about experimental proofs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/faq"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all duration-300"
              >
                Read FAQ Accordion
              </Link>
              <Link
                href="/glossary"
                className="px-5 py-2.5 border border-slate-300/30 bg-muted/20 hover:bg-muted/40 rounded-xl text-xs font-semibold transition-all duration-300"
                style={{ color: isMounted ? 'var(--text-color)' : undefined }}
              >
                Browse Glossary Terms
              </Link>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
