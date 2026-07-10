'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { 
  Sparkles, 
  HelpCircle, 
  Activity, 
  ShieldAlert, 
  ChevronRight,
  Sun,
  Atom,
  Thermometer,
  Wind,
  Zap,
  Move,
  Globe,
  Waves,
  Flame,
  Volume2,
  Droplets,
  Compass
} from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import ZpeLogo from '@/components/ZpeLogo';
import HeroQuantumField from '@/components/HeroQuantumField';
import QuantumConsole from '@/components/QuantumConsole';
import AmbientBackground from '@/components/AmbientBackground';

interface Particle {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: number;
  duration: number;
}

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const [particles, setParticles] = React.useState<Particle[]>([]);
  const { theme, accent, themeClass, accentClass, isMounted } = useTheme();

  const containerRef = React.useRef<HTMLDivElement>(null);
  const layerSectionRef = React.useRef<HTMLElement>(null);
  const section2Ref = React.useRef<HTMLElement>(null);
  const section3Ref = React.useRef<HTMLElement>(null);

  // Scroll progress for the window/relative container
  const { scrollY } = useScroll();

  // Fine-tuned parallax offsets for the Hero layer
  const yHeroText = useTransform(scrollY, [0, 600], [0, -45]);
  const yHeroConsole = useTransform(scrollY, [0, 600], [0, 50]);
  const opacityHero = useTransform(scrollY, [0, 420], [1, 0]);

  // Section 1.5 Layer storytelling reveal scroll progress
  const { scrollYProgress: layerProgress } = useScroll({
    target: layerSectionRef,
    offset: ["start end", "end start"]
  });

  // Vertical pull-apart offsets for the interactive stack diagram
  const layer1Y = useTransform(layerProgress, [0, 1], [-50, 50]);
  const layer3Y = useTransform(layerProgress, [0, 1], [50, -50]);
  const layer2Y = useTransform(layerProgress, [0, 1], [0, 0]);
  const layerScale = useTransform(layerProgress, [0.1, 0.7], [0.95, 1.05]);

  // Section 2 Scroll reveal
  const { scrollYProgress: s2Progress } = useScroll({
    target: section2Ref,
    offset: ["start end", "end start"]
  });

  // Staggered card drifts relative to section 2 viewport visibility
  const yS2Card1 = useTransform(s2Progress, [0.1, 0.9], [40, -40]);
  const yS2Card2 = useTransform(s2Progress, [0.1, 0.9], [75, -75]);
  const yS2Card3 = useTransform(s2Progress, [0.1, 0.9], [25, -25]);
  const opacityS2Title = useTransform(s2Progress, [0.05, 0.45], [0.35, 1]);
  const yS2Title = useTransform(s2Progress, [0.05, 0.45], [25, 0]);

  // Section 3 Scroll reveal
  const { scrollYProgress: s3Progress } = useScroll({
    target: section3Ref,
    offset: ["start end", "end start"]
  });

  const yS3Card1 = useTransform(s3Progress, [0.1, 0.9], [30, -30]);
  const yS3Card2 = useTransform(s3Progress, [0.1, 0.9], [55, -55]);
  const yS3Card3 = useTransform(s3Progress, [0.1, 0.9], [15, -15]);

  // Initialize randomized vacuum fluctuation particle-antiparticle pairs
  React.useEffect(() => {
    const timer = setTimeout(() => {
      const generated: Particle[] = Array.from({ length: 6 }).map((_, i) => {
        // Create random coordinate pairs representing particles and antiparticles
        const x1 = Math.random() * 80 + 10;
        const y1 = Math.random() * 80 + 10;
        // Pair exits close by
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 30 + 15;
        const x2 = x1 + Math.cos(angle) * (dist / 5);
        const y2 = y1 + Math.sin(angle) * (dist / 5);
        
        return {
          id: i,
          x1,
          y1,
          x2: Math.min(Math.max(x2, 5), 95),
          y2: Math.min(Math.max(y2, 5), 95),
          delay: i * 0.8,
          duration: 1.8 + Math.random() * 1.2,
        };
      });
      setParticles(generated);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    'name': 'IZPE - Interactive Zero Point Energy',
    'url': 'https://izpe.com',
    'logo': 'https://izpe.com/icon.jpg',
    'description': 'An interactive, educational website explaining zero-point energy, quantum vacuum fluctuations, the Casimir effect, and debunking free energy pseudoscience.',
    'knowsAbout': [
      'Quantum Mechanics',
      'Zero-Point Energy',
      'Vacuum Fluctuations',
      'Casimir Effect',
      'Thermodynamics',
    ],
  };

  // Choose companion colors for antiparticles based on active accent
  const getCompanionColor = () => {
    if (!isMounted) return '#B794F6';
    if (accent === 'teal') return '#B794F6'; // Violet companion
    if (accent === 'violet') return '#4FD1C5'; // Teal companion
    if (accent === 'amber') return '#ED64A6'; // Rose companion
    return '#F6AD55'; // Amber companion
  };

  // Get gradient classes for hero & headers
  const getGradientTextClass = () => {
    if (!isMounted) return 'from-[#4FD1C5] to-[#B794F6]';
    if (accent === 'teal') return 'from-[#2DD4BF] to-[#0D9488]';
    if (accent === 'violet') return 'from-[#A78BFA] to-[#7C3AED]';
    if (accent === 'amber') return 'from-[#F59E0B] to-[#D97706]';
    return 'from-[#FB7185] to-[#E11D48]';
  };

  return (
    <>
      {/* Structured SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />

      <div id="home-page-container" ref={containerRef} className={`relative w-full overflow-hidden transition-colors duration-300 ${isMounted ? themeClass.bg : 'bg-[#FAF7F2]'}`}>
        <AmbientBackground />
 
        {/* SECTION 1: HERO */}
        <section 
          id="hero-section"
          className="relative w-full overflow-hidden"
        >
 
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-28 md:pb-28 z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center justify-between">
              
              {/* Left Column: Clear Academic Value Proposition */}
              <div className="lg:col-span-7 text-center lg:text-left pointer-events-none">
                <motion.div
                  initial={prefersReducedMotion ? {} : { opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    y: prefersReducedMotion ? 0 : yHeroText,
                    opacity: prefersReducedMotion ? 1 : opacityHero
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="max-w-2xl mx-auto lg:mx-0 pointer-events-auto"
                >
                  <div 
                    className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-md text-[11px] font-mono tracking-wider mb-8 border transition-all duration-300 ${
                      theme === 'light'
                        ? 'bg-slate-100/85 border-slate-300 text-slate-700 font-semibold shadow-sm'
                        : 'bg-white/[0.02] border-white/[0.05] text-[#ECE8E2]/85 shadow-md'
                    }`}
                  >
                    <div className="w-4 h-4 text-amber-500 shrink-0">
                      <ZpeLogo className="w-full h-full" />
                    </div>
                    <span className="uppercase tracking-widest font-bold">Consensus Quantum Vacuum & Field Mechanics</span>
                  </div>
                  
                  <h1 className={`text-4xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight mb-6 leading-[1.1] transition-colors ${
                    isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                  }`}>
                    The quantum hum <br />
                    <span className={`bg-gradient-to-r ${getGradientTextClass()} bg-clip-text text-transparent`}>
                      of empty space.
                    </span>
                  </h1>
                  
                  <p className={`text-sm sm:text-base md:text-md font-sans leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 transition-colors ${
                    isMounted ? themeClass.textMuted : 'text-[#504A45]'
                  }`}>
                    A rigorous educational project examining vacuum fluctuating field equations, Casimir plate measurements, and thermodynamic laws. No commercial tracking, no overunity pseudoscience. Only verifiable physical constants.
                  </p>
 
                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                    <Link
                      href="/what-is-zpe"
                      className={`w-full sm:w-auto px-6 py-3.5 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center justify-center space-x-2 border shadow-sm ${
                        theme === 'light'
                          ? 'bg-slate-900 border-slate-950 hover:bg-slate-800 text-white'
                          : 'bg-white border-white hover:bg-slate-100 text-slate-950'
                      }`}
                    >
                      <span>Begin Core Curricula</span>
                      <ChevronRight className="w-4 h-4 stroke-[2]" />
                    </Link>
                    <Link
                      href="/free-energy-myth"
                      className={`w-full sm:w-auto px-6 py-3.5 border rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 font-semibold text-sm ${
                        theme === 'light' 
                          ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100' 
                          : 'bg-transparent border-white/10 text-[#E8EAF0] hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span>Fact-checking overunity</span>
                    </Link>
                  </div>
                </motion.div>
              </div>
 
              {/* Right Column: Premium Interactive Quantum Laboratory Instrument Console */}
              <div className="lg:col-span-5 flex justify-center z-20">
                <motion.div
                  initial={prefersReducedMotion ? {} : { opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  style={{
                    y: prefersReducedMotion ? 0 : yHeroConsole,
                    opacity: prefersReducedMotion ? 1 : opacityHero
                  }}
                  transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
                  className="w-full max-w-md sm:max-w-lg lg:max-w-full"
                >
                  <QuantumConsole />
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 1.5: VACUUM DEPTH STORYTELLING REVEAL */}
        <section 
          ref={layerSectionRef}
          className={`relative py-28 border-t overflow-hidden transition-colors duration-300 z-10 ${
            theme === 'light' 
              ? 'bg-[#FCFAF7] border-slate-300/30' 
              : 'bg-[#0E0C0A] border-white/[0.03]'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left text column - Narrative walk-through */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <span className="text-[10px] font-mono tracking-widest font-bold text-amber-600 dark:text-amber-400 uppercase">
                    Interactive Depth Map
                  </span>
                  <h2 className={`text-3xl sm:text-4xl font-sans font-bold tracking-tight mt-3 mb-4 ${
                    isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                  }`}>
                    Peeling back the layers <br />of the vacuum.
                  </h2>
                  <p className={`text-sm leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                    Scroll to physically pull apart the three theoretical layers of empty space. What appears to be an absolute void is actually a structured composite of zero-point potentials.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Step 1 indicator */}
                  <div className="flex gap-4 items-start">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-mono font-bold shrink-0 mt-0.5">
                      01
                    </span>
                    <div>
                      <h4 className={`text-sm font-sans font-bold ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                        The Classical Spacetime Grid
                      </h4>
                      <p className={`text-xs mt-1 leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]/80'}`}>
                        In classical physics, a vacuum is entirely inert. It acts as an empty container or coordinate grid with absolute zero energy.
                      </p>
                    </div>
                  </div>

                  {/* Step 2 indicator */}
                  <div className="flex gap-4 items-start">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-mono font-bold shrink-0 mt-0.5">
                      02
                    </span>
                    <div>
                      <h4 className={`text-sm font-sans font-bold ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                        The Quantum Wave Potential
                      </h4>
                      <p className={`text-xs mt-1 leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]/80'}`}>
                        Incorporating quantum field equations reveals background waves. Every mode of the electromagnetic field behaves as a harmonic oscillator with non-zero residual ground-state energy.
                      </p>
                    </div>
                  </div>

                  {/* Step 3 indicator */}
                  <div className="flex gap-4 items-start">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-mono font-bold shrink-0 mt-0.5">
                      03
                    </span>
                    <div>
                      <h4 className={`text-sm font-sans font-bold ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                        Virtual Particle Pair Excitations
                      </h4>
                      <p className={`text-xs mt-1 leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]/80'}`}>
                        At the ultimate subatomic limit, energy-time uncertainty permits transient particle-antiparticle pairs to spontaneously emerge, correlate, and self-annihilate in fractions of a second.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right column: Interactive Parallax Perspective Stack */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center min-h-[440px] relative pointer-events-none">
                
                {/* Visual perspective container */}
                <motion.div 
                  style={{ scale: prefersReducedMotion ? 1 : layerScale }}
                  className="relative w-full max-w-[400px] h-[360px] flex flex-col items-center justify-between"
                >
                  
                  {/* LAYER 1: CLASSICAL (TOP LAYER) */}
                  <motion.div
                    style={{ y: prefersReducedMotion ? 0 : layer1Y }}
                    className={`absolute top-2 w-full h-[88px] rounded-xl border p-4 transition-all flex flex-col justify-between ${
                      theme === 'light'
                        ? 'bg-white border-slate-300/55 shadow-md shadow-slate-100'
                        : 'bg-[#181614] border-white/[0.06] shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                        <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500 font-bold">1. Classical Spacetime Frame</span>
                      </div>
                      <span className="text-[10px] font-sans text-slate-400 font-bold">U = 0</span>
                    </div>
                    {/* Plain layout layout with standard grid lines */}
                    <div className="w-full h-8 border border-dashed border-slate-200/50 dark:border-white/[0.03] rounded relative flex items-center justify-around">
                      <span className="w-full h-px border-t border-dashed border-slate-200/30 dark:border-white/[0.02]" />
                      <span className="absolute left-1/3 h-full w-px border-l border-dashed border-slate-200/30 dark:border-white/[0.02]" />
                      <span className="absolute left-2/3 h-full w-px border-l border-dashed border-slate-200/30 dark:border-white/[0.02]" />
                    </div>
                  </motion.div>

                  {/* LAYER 2: QUANTUM FIELDS (MIDDLE LAYER) */}
                  <motion.div
                    style={{ y: prefersReducedMotion ? 0 : layer2Y }}
                    className={`absolute top-36 w-full h-[88px] rounded-xl border p-4 transition-all flex flex-col justify-between z-10 ${
                      theme === 'light'
                        ? 'bg-amber-50/70 border-amber-300/40 shadow-md shadow-amber-100/30'
                        : 'bg-[#221D17]/80 border-amber-500/[0.12] shadow-[0_15px_35px_rgba(217,119,6,0.1)]'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <span className="text-[9px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold">2. Field Wave Function</span>
                      </div>
                      <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold">E = 1/2 ℏω</span>
                    </div>
                    
                    {/* Interactive wavy graphic */}
                    <div className="w-full h-8 relative overflow-hidden flex items-center">
                      <svg className="w-full h-6 stroke-amber-500/60 dark:stroke-amber-400/50" viewBox="0 0 360 24" fill="none">
                        <path d="M0,12 Q30,1 60,12 T120,12 T180,12 T240,12 T300,12 T360,12" strokeWidth="1.5" />
                        <path d="M0,12 Q45,23 90,12 T180,12 T270,12 T360,12" strokeWidth="1" strokeDasharray="3 3" className="opacity-60" />
                      </svg>
                    </div>
                  </motion.div>

                  {/* LAYER 3: VIRTUAL FOAM (BOTTOM LAYER) */}
                  <motion.div
                    style={{ y: prefersReducedMotion ? 0 : layer3Y }}
                    className={`absolute bottom-2 w-full h-[88px] rounded-xl border p-4 transition-all flex flex-col justify-between ${
                      theme === 'light'
                        ? 'bg-white border-slate-300/55 shadow-md shadow-slate-100'
                        : 'bg-[#181614] border-white/[0.06] shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <span className="text-[9px] font-mono uppercase tracking-wider text-[#D97706] font-bold">3. Quantum Pair Foam</span>
                      </div>
                      <span className="text-[10px] font-mono text-amber-500 font-bold">ΔE Δt ≥ ℏ/2</span>
                    </div>
                    
                    {/* Spontaneous interactive nodes representation */}
                    <div className="w-full h-8 relative flex items-center justify-around">
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-amber-500/20 animate-ping absolute" />
                        <span className="w-2 h-2 rounded-full bg-amber-500 relative" />
                        <span className="text-[8px] font-mono opacity-50">Virtual Pair</span>
                      </div>
                      <span className="h-4 w-px border-l border-dashed border-slate-300 dark:border-white/10" />
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-700" />
                        <span className="text-[8px] font-mono opacity-45">Annihilation</span>
                      </div>
                    </div>
                  </motion.div>

                </motion.div>
                
                {/* Visual Connector Lines linking the layers to indicate the deconstructive stack */}
                <div className="absolute top-12 bottom-12 w-1 border-l border-dashed border-amber-500/20 left-1/2 -ml-px pointer-events-none" />

              </div>

            </div>
          </div>
        </section>

        {/* SECTION 2: EMPIRICAL EVIDENCE INDEX */}
        <section 
          ref={section2Ref}
          id="verification-index-section"
          className={`relative border-y py-24 z-10 transition-colors duration-300 overflow-hidden ${
            theme === 'light' 
              ? 'bg-[#F5EFE5]/40 border-slate-300/40' 
              : 'bg-[#12100E] border-white/[0.04]'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              style={{
                y: prefersReducedMotion ? 0 : yS2Title,
                opacity: prefersReducedMotion ? 1 : opacityS2Title
              }}
              className="max-w-3xl mx-auto text-center mb-16"
            >
              <span 
                className={`text-[10px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-sm border ${
                  theme === 'light'
                    ? 'bg-amber-100 border-amber-200 text-amber-800'
                    : 'bg-amber-950/25 border-amber-800/20 text-[#F59E0B]/90'
                }`}
              >
                Scientific Foundations
              </span>
              <h2 className={`text-2xl sm:text-3xl font-sans font-bold tracking-tight mt-4 mb-4 transition-colors ${
                isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
              }`}>
                Verifiable vacuum observations.
              </h2>
              <p className={`text-sm leading-relaxed max-w-2xl mx-auto transition-colors ${
                isMounted ? themeClass.textMuted : 'text-[#504A45]'
              }`}>
                Zero-point energy is not speculative. It is a fundamental consequence of the quantum wave-particle duality, verified repeatedly through rigorous empirical proof.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-25">
              {/* Landmark 1 */}
              <motion.div 
                style={{ y: prefersReducedMotion ? 0 : yS2Card1 }}
                className={`p-6 rounded-xl border transition-all ${
                  theme === 'light'
                    ? 'bg-white border-slate-300/30 shadow-sm'
                    : 'bg-[#1A1816]/70 border-white/[0.04]'
                }`}
              >
                <div className="text-xs font-mono text-amber-600 dark:text-amber-400 font-bold mb-2">01 / ELECTROMAGNETIC PROOF</div>
                <h3 className={`text-base font-sans font-bold mb-3 ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                  The Casimir Effect (1948)
                </h3>
                <p className={`text-xs sm:text-[13px] leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]/80'}`}>
                  Two uncharged metal plates placed nanometers apart in a vacuum experience an attractive force. Because longer wavelengths are excluded between the plates, the external vacuum pressure pushes them together.
                </p>
              </motion.div>

              {/* Landmark 2 */}
              <motion.div 
                style={{ y: prefersReducedMotion ? 0 : yS2Card2 }}
                className={`p-6 rounded-xl border transition-all ${
                  theme === 'light'
                    ? 'bg-white border-slate-300/30 shadow-sm'
                    : 'bg-[#1A1816]/70 border-white/[0.04]'
                }`}
              >
                <div className="text-xs font-mono text-amber-600 dark:text-amber-400 font-bold mb-2">02 / CRYOGENIC BEHAVIOR</div>
                <h3 className={`text-base font-sans font-bold mb-3 ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                  Liquid Helium Saturation
                </h3>
                <p className={`text-xs sm:text-[13px] leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]/80'}`}>
                  Helium remains liquid down to absolute zero temperature under standard atmospheric pressure. Constant zero-point ground state vibrations provide enough kinetic energy to prevent solid crystal formation.
                </p>
              </motion.div>

              {/* Landmark 3 */}
              <motion.div 
                style={{ y: prefersReducedMotion ? 0 : yS2Card3 }}
                className={`p-6 rounded-xl border transition-all ${
                  theme === 'light'
                    ? 'bg-white border-slate-300/30 shadow-sm'
                    : 'bg-[#1A1816]/70 border-white/[0.04]'
                }`}
              >
                <div className="text-xs font-mono text-amber-600 dark:text-amber-400 font-bold mb-2">03 / QUANTUM METROLOGY</div>
                <h3 className={`text-base font-sans font-bold mb-3 ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
                  Lamb Shift Measurement
                </h3>
                <p className={`text-xs sm:text-[13px] leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]/80'}`}>
                  A slight energy division in the hydrogen atom&apos;s electron levels triggered by interactions with virtual electromagnetic vacuum fluctuations, honored with the 1955 Nobel Prize in Physics.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 2.5: CANONICAL COMPARATIVE PHYSICS DIRECTORY */}
        <section 
          id="comparative-directory"
          className={`relative py-24 z-10 transition-colors duration-300 ${
            theme === 'light' ? 'bg-white' : 'bg-[#0E0C0A]'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
              <div className="max-w-2xl">
                <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full inline-block mb-3">
                  Academic Comparisons
                </span>
                <h2 className={`text-3xl sm:text-4xl font-sans font-bold tracking-tight ${
                  isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                }`}>
                  ZPE vs Standard Energy Vectors
                </h2>
                <p className={`text-sm mt-3 leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]'}`}>
                  How does Zero-Point Energy stack up against traditional power generators? Discover the mathematical formulas, physical carriers, and thermodynamic boundaries across 11 core energy sectors.
                </p>
              </div>
              <div>
                <Link
                  href="/energy-comparisons"
                  className="inline-flex items-center space-x-1 text-xs font-mono font-bold uppercase tracking-widest text-[#4FD1C5] hover:text-[#B794F6] transition-colors"
                >
                  <span>View Comparisons Index</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { id: 'solar', name: 'Solar', formula: 'E = hν', icon: Sun },
                { id: 'nuclear', name: 'Nuclear', formula: 'E = Δmc²', icon: Atom },
                { id: 'thermal', name: 'Thermal', formula: 'E = ³/₂ k_B T', icon: Thermometer },
                { id: 'wind', name: 'Wind', formula: 'P = ¹/₂ ρ A v³', icon: Wind },
                { id: 'chemical', name: 'Chemical', formula: 'ΔH = ΣE_b - ΣE_f', icon: Zap },
                { id: 'kinetic', name: 'Kinetic', formula: 'E_k = ¹/₂ mv²', icon: Move },
                { id: 'gravitational', name: 'Gravitational', formula: 'E_p = mgh', icon: Globe },
                { id: 'geothermal', name: 'Geothermal', formula: 'Q = m c ΔT', icon: Thermometer },
                { id: 'hydroelectric', name: 'Hydroelectric', formula: 'P = ηρgQh', icon: Droplets },
                { id: 'fusion', name: 'Fusion', formula: 'E_f = Δm c²', icon: Flame },
                { id: 'sound', name: 'Acoustic', formula: 'I = p² / (ρ v_s)', icon: Volume2 },
              ].map((item) => {
                const IconComp = item.icon;
                return (
                  <Link
                    key={item.id}
                    href={`/energy-comparisons/${item.id}`}
                    className={`group p-4 rounded-xl border transition-all flex flex-col justify-between h-[150px] ${
                      theme === 'light'
                        ? 'bg-slate-50 border-slate-300/40 hover:bg-white hover:shadow-md'
                        : 'bg-[#181614] border-white/[0.04] hover:bg-white/[0.01] hover:shadow-xl'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:bg-[#B794F6]/15 group-hover:text-[#B794F6] transition-colors">
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>
                    <div>
                      <h4 className={`text-sm font-sans font-bold group-hover:text-[#4FD1C5] transition-colors ${
                        isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                      }`}>
                        {item.name}
                      </h4>
                      <div className="font-mono text-[9px] opacity-50 mt-1 truncate">
                        {item.formula}
                      </div>
                    </div>
                  </Link>
                );
              })}

              {/* Extra Lexicon of I Block */}
              <Link
                href="/interpretations-of-i"
                className={`p-4 rounded-xl border transition-all flex flex-col justify-between h-[150px] col-span-2 sm:col-span-1 border-[#B794F6]/20 bg-[#B794F6]/5 hover:bg-[#B794F6]/10`}
              >
                <div className="flex justify-between items-start">
                  <div className="p-2 rounded-lg bg-[#B794F6]/25 text-[#B794F6]">
                    <Compass className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-sans font-bold text-[#B794F6]">
                    What is the &quot;I&quot;?
                  </h4>
                  <div className="font-mono text-[9px] text-[#B794F6]/75 mt-1">
                    6 Vacuum Lexicons
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 3: THREE-CARD CORNERSTONE SECTION */}
        <section 
          ref={section3Ref}
          id="preview-section"
          className={`relative py-20 z-10 transition-colors duration-300 overflow-hidden ${
            isMounted ? themeClass.bgMuted : 'bg-[#0D121F]'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span 
                className={`text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-3 transition-colors ${
                  isMounted ? `${accentClass.accentBg} ${accentClass.accentText}` : 'bg-[#4FD1C5]/10 text-[#4FD1C5]'
                }`}
              >
                Core Curriculum
              </span>
              <h2 className={`text-3xl sm:text-4xl font-sans font-bold tracking-tight transition-colors ${
                isMounted ? themeClass.textPrimary : 'text-white'
              }`}>
                Navigate the Quantum Reality
              </h2>
              <p className={`mt-4 leading-relaxed text-sm sm:text-base transition-colors ${
                isMounted ? themeClass.textMuted : 'text-[#E8EAF0]/70'
              }`}>
                Explore dedicated educational guides breaking down real observations, physical equations, and thermodynamic facts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-25">
              {/* Card 1 */}
              <motion.div style={{ y: prefersReducedMotion ? 0 : yS3Card1 }} className="h-full">
                <Link 
                  href="/what-is-zpe"
                  id="landing-card-what-is-zpe"
                  className={`group block h-full rounded-xl p-8 border transition-all duration-300 hover:-translate-y-1 ${
                    isMounted ? themeClass.card : 'bg-white border-slate-300/30 shadow-sm'
                  } hover:border-amber-500/40`}
                >
                  <div 
                    className={`w-10 h-10 p-2.5 rounded-lg mb-6 transition-all duration-350 bg-amber-500/10 text-amber-700 dark:text-amber-400`}
                  >
                    <HelpCircle className="w-full h-full" />
                  </div>
                  <h3 className={`text-lg font-sans font-bold mb-2 transition-colors duration-200 ${
                    isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                  }`}>
                    What Is ZPE?
                  </h3>
                  <p className={`text-xs sm:text-[13px] leading-relaxed mb-6 font-sans transition-colors ${
                    isMounted ? themeClass.textMuted : 'text-[#504A45]/80'
                  }`}>
                    Unravel the physics of ground-state energy, fields, quantum harmonic oscillators, and why physical systems can never have absolutely zero energy.
                  </p>
                  <span 
                    className="inline-flex items-center text-[11px] font-mono font-bold transition-transform duration-200 text-amber-600 dark:text-amber-400 group-hover:translate-x-1"
                  >
                    <span>Open Interactive Model</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </span>
                </Link>
              </motion.div>

              {/* Card 2 */}
              <motion.div style={{ y: prefersReducedMotion ? 0 : yS3Card2 }} className="h-full">
                <Link 
                  href="/casimir-effect"
                  id="landing-card-casimir-effect"
                  className={`group block h-full rounded-xl p-8 border transition-all duration-300 hover:-translate-y-1 ${
                    isMounted ? themeClass.card : 'bg-white border-slate-300/30 shadow-sm'
                  } hover:border-amber-500/40`}
                >
                  <div 
                    className={`w-10 h-10 p-2.5 rounded-lg mb-6 transition-all duration-350 bg-amber-500/10 text-amber-700 dark:text-amber-400`}
                  >
                    <Activity className="w-full h-full" />
                  </div>
                  <h3 className={`text-lg font-sans font-bold mb-2 transition-colors duration-200 ${
                    isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                  }`}>
                    Is It Real?
                  </h3>
                  <p className={`text-xs sm:text-[13px] leading-relaxed mb-6 font-sans transition-colors ${
                    isMounted ? themeClass.textMuted : 'text-[#504A45]/80'
                  }`}>
                    Analyze the Casimir Effect — the definitive experimental mechanism proving the real force and pressure generated by quantum vacuum fluctuations.
                  </p>
                  <span 
                    className="inline-flex items-center text-[11px] font-mono font-bold transition-transform duration-200 text-amber-600 dark:text-amber-400 group-hover:translate-x-1"
                  >
                    <span>Simulate Plate Force</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </span>
                </Link>
              </motion.div>

              {/* Card 3 */}
              <motion.div style={{ y: prefersReducedMotion ? 0 : yS3Card3 }} className="h-full">
                <Link 
                  href="/free-energy-myth"
                  id="landing-card-free-energy-myth"
                  className={`group block h-full rounded-xl p-8 border transition-all duration-300 hover:-translate-y-1 ${
                    isMounted ? themeClass.card : 'bg-white border-slate-300/30 shadow-sm'
                  } hover:border-amber-500/40`}
                >
                  <div className={`w-10 h-10 p-2.5 rounded-lg mb-6 transition-all duration-350 bg-amber-500/10 text-amber-700 dark:text-amber-400`}>
                    <ShieldAlert className="w-full h-full" />
                  </div>
                  <h3 className={`text-lg font-sans font-bold mb-2 transition-colors duration-200 ${
                    isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                  }`}>
                    The Free Energy Myth
                  </h3>
                  <p className={`text-xs sm:text-[13px] leading-relaxed mb-6 font-sans transition-colors ${
                    isMounted ? themeClass.textMuted : 'text-[#504A45]/80'
                  }`}>
                    Directly confront &quot;free energy generators&quot; and pseudo-scientific overunity assertions through standard thermodynamic mechanics.
                  </p>
                  <span className="inline-flex items-center text-[11px] font-mono font-bold transition-transform duration-200 text-amber-600 dark:text-amber-400 group-hover:translate-x-1">
                    <span>Read Claim vs Reality</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 4: CLOSING CTA */}
        <section 
          id="closing-cta-section"
          className={`relative py-24 z-10 border-t transition-colors ${isMounted ? themeClass.border : 'border-slate-300/40'}`}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
            <div className="w-12 h-12 mx-auto mb-4 text-[#4FD1C5] relative flex items-center justify-center">
              {/* Pulsing vacuum wave indicator */}
              <div className="absolute inset-0 rounded-full border border-[#4FD1C5]/30 animate-ping opacity-25" />
              <ZpeLogo className="w-full h-full" />
            </div>
            <div className="text-[10px] font-mono tracking-[0.25em] uppercase text-amber-600 dark:text-amber-400 mb-2 font-bold">
              IZPE VERIFIED MECHANICAL COGNITION
            </div>
            <h2 className={`text-2xl sm:text-3xl font-sans font-bold tracking-tight mb-4 ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>
              New to Quantum Particle Mechanics?
            </h2>
            <p className={`text-sm max-w-xl mx-auto mb-10 font-sans leading-relaxed ${isMounted ? themeClass.textMuted : 'text-[#504A45]/80'}`}>
              No problem. Familiarize yourself with our curated Glossary of key terms, from virtual particles to vacuum ground-states.
            </p>
            <Link
              href="/glossary"
              className={`inline-flex items-center px-8 py-3.5 hover:scale-[1.01] font-sans font-bold text-sm rounded-lg transition-all decoration-none ${
                theme === 'light'
                  ? 'bg-slate-900 border border-slate-950 text-white hover:bg-slate-800'
                  : 'bg-[#ECE8E2] text-[#0E0D0C] hover:bg-white'
              }`}
            >
              <span>Explore Quantum Glossary</span>
              <ChevronRight className="w-4 h-4 ml-1.5 stroke-[2.5]" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
