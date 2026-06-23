'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { 
  Users, 
  Beaker, 
  BookOpen, 
  Mail, 
  ChevronRight, 
  CheckCircle2, 
  Copy, 
  HelpCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';
import SafeImage from '@/components/SafeImage';

export default function GetInvolvedClient() {
  const { theme, isMounted, themeClass, accentClass } = useTheme();
  
  // Math Puzzle state
  const [phiValue, setPhiValue] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');
  const [solved, setSolved] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const handleSubmitPuzzle = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(phiValue.trim(), 10);
    // (9 * 6) - Phi = 46  =>  54 - Phi = 46  =>  Phi = 8
    if (parsed === 8) {
      setSolved(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Incorrect wavefunction constant. Please recalculate your equation.');
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('info@izpe.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://izpe.com/'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Get Involved',
        'item': 'https://izpe.com/get-involved'
      }
    ]
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': 'https://izpe.com/get-involved#webpage',
    'url': 'https://izpe.com/get-involved',
    'name': 'Get Involved & Technical Vetting Outreach - IZPE',
    'description': 'Engage with our scientific peer-review processes, audit energy claims, and contribute to standard-compliant consensus quantum educational outreach.',
    'breadcrumb': { '@id': 'https://izpe.com/get-involved#breadcrumb' }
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
      <main id="get-involved-viewport" className="relative w-full min-h-screen pt-28 pb-20 overflow-hidden">
      {/* Background Image & Effects */}
      <AmbientBackground seed="quantum-outreach" opacityDark={0.12} opacityLight={0.05} />
      
      {/* Subtle coordinate/mesh visual alignment overlays */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.06]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(ellipse at center, #ffffff 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Navigation Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center space-x-2 text-xs font-mono">
            <li>
              <Link 
                href="/" 
                className="opacity-60 hover:opacity-100 transition-colors"
                style={{ color: isMounted ? 'inherit' : 'white' }}
              >
                IZPE
              </Link>
            </li>
            <li className="opacity-40"><ChevronRight className="w-3.5 h-3.5" /></li>
            <li className="font-semibold" style={{ color: isMounted ? accentClass.primary : '#4FD1C5' }}>
              Get Involved
            </li>
          </ol>
        </nav>

        {/* Section Header */}
        <header className="mb-12">
          <span 
            className="text-xs font-mono tracking-widest uppercase mb-2 inline-block px-2.5 py-1 rounded bg-[#4FD1C5]/10"
            style={{ color: isMounted ? accentClass.primary : '#4FD1C5' }}
          >
            COMMUNITY & RESEARCH VETTING
          </span>
          <h1 className="text-4xl sm:text-5xl font-sans font-bold tracking-tight mb-4" style={{ color: isMounted ? undefined : 'white' }}>
            Join the Scientific Mission
          </h1>
          <p className="text-lg opacity-85 leading-relaxed max-w-2xl">
            At the Institute for Zero-Point Energy, we are dedicated to bridging the gap between cutting-edge quantum field mechanics and rigorous thermodynamic integrity. Help us educate the world and separate actual pioneering physics from persistent pseudoscientific myths.
          </p>

          <div 
            id="community-involvement-visual"
            itemScope 
            itemType="https://schema.org/ImageObject"
            className="mt-8 rounded-2xl overflow-hidden border border-slate-300/[0.12] dark:border-white/[0.04] h-52 sm:h-64 shadow-md relative bg-black/10 group"
          >
            <SafeImage 
              src="https://picsum.photos/seed/academic-peer-review/800/450" 
              alt="Scientific research consensus and academic discussion workshop" 
              type="peer-review"
              itemProp="contentUrl"
              className="w-full h-full object-cover"
            />
            <meta itemProp="name" content="Academic Peer Consensus Discussion" />
            <meta itemProp="description" content="A group of researchers reviewing experimental validation procedures in a university conference seating space." />
            <meta itemProp="width" content="800" />
            <meta itemProp="height" content="450" />
          </div>
        </header>

        {/* Opportunity Tracks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          <div className={`p-6 rounded-2xl border ${isMounted ? themeClass.card : 'bg-white/5 border-white/10'} hover:border-[#4FD1C5]/30 transition-all duration-300`}>
            <div className="w-10 h-10 rounded-xl bg-[#4FD1C5]/10 flex items-center justify-center mb-4">
              <Beaker className="w-5 h-5 text-[#4FD1C5]" />
            </div>
            <h3 className="text-lg font-sans font-semibold mb-2">Technical Vetting</h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Help us audit claims of &apos;overunity&apos; devices, magnet motors, and proprietary generator architectures using fundamental physical equations.
            </p>
          </div>

          <div className={`p-6 rounded-2xl border ${isMounted ? themeClass.card : 'bg-white/5 border-white/10'} hover:border-[#4FD1C5]/30 transition-all duration-300`}>
            <div className="w-10 h-10 rounded-xl bg-[#B794F6]/10 flex items-center justify-center mb-4">
              <BookOpen className="w-5 h-5 text-[#B794F6]" />
            </div>
            <h3 className="text-lg font-sans font-semibold mb-2">Curate the Archive</h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Contribute new mathematical analyses, reference links, and peer-reviewed journals to our interactive Quantum Archive to make knowledge accessible.
            </p>
          </div>

          <div className={`p-6 rounded-2xl border ${isMounted ? themeClass.card : 'bg-white/5 border-white/10'} hover:border-[#4FD1C5]/30 transition-all duration-300`}>
            <div className="w-10 h-10 rounded-xl bg-[#F6AD55]/10 flex items-center justify-center mb-4">
              <Users className="w-5 h-5 text-[#F6AD55]" />
            </div>
            <h3 className="text-lg font-sans font-semibold mb-2">Public Outreach</h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Translate scientific literature, write clear summaries of quantum concepts, and distribute educational graphics to dispel internet disinformation.
            </p>
          </div>

        </div>

        {/* The Brief / Guideline section */}
        <section className={`mb-16 p-8 rounded-3xl border ${isMounted ? themeClass.card : 'bg-white/5 border-white/10'} relative overflow-hidden backdrop-blur-md`}>
          <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
            <Sparkles className="w-24 h-24 text-[#4FD1C5]" />
          </div>

          <h2 className="text-2xl font-sans font-bold tracking-tight mb-4">Academic Collaboration Protocol</h2>
          <div className="space-y-4 text-sm opacity-90 leading-relaxed">
            <p>
              We welcome submissions, peer feedback, and partnership suggestions from physicists, educators, and science communicators. To maintain high academic standards, every contribution follows a blind peer-review protocol managed by volunteer editors.
            </p>
            <p className="font-semibold text-[#4FD1C5] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> No proprietary secrets required: We only evaluate public-domain concepts and transparent research.
            </p>
            <p>
              We receive dozens of queries weekly. To ensure our volunteers prioritize genuine research proposals and standard public communications over spam, we protect our institutional address with a dynamic anti-bot verification puzzle.
            </p>
          </div>
        </section>

        {/* Math Puzzle Box */}
        <section id="anti-bot-math-puzzle" className="max-w-xl mx-auto">
          <div className={`p-8 rounded-3xl border transition-all duration-300 relative ${
            solved 
              ? 'border-emerald-500/40 bg-emerald-500/5' 
              : theme === 'light' 
                ? 'border-slate-300 bg-white shadow-md' 
                : 'border-[#B794F6]/30 bg-[#0A0E17]/40 backdrop-blur-lg'
          }`}>
            
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-2 rounded-lg ${
                theme === 'light' ? 'bg-purple-100 text-[#7C3AED]' : 'bg-[#B794F6]/10 text-[#B794F6]'
              }`}>
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className={`font-sans font-bold text-lg ${
                  theme === 'light' ? 'text-slate-800' : 'text-white'
                }`}>Quantum Verification Shield</h3>
                <p className={`text-xs ${
                  theme === 'light' ? 'text-slate-500' : 'opacity-75'
                }`}>Solve the parameter value to unlock our administrative inbox.</p>
              </div>
            </div>

            {!solved ? (
              <form onSubmit={handleSubmitPuzzle} className="space-y-5">
                <div className={`p-5 rounded-2xl border font-mono text-center ${
                  theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-black/20 border-white/5'
                }`}>
                  <p className={`text-xs uppercase tracking-widest mb-2 font-mono ${
                    theme === 'light' ? 'text-slate-400' : 'opacity-60'
                  }`}>Schrödinger Wave Constant</p>
                  <p className={`text-2xl md:text-3xl font-semibold tracking-wide ${
                    theme === 'light' ? 'text-slate-800' : 'text-white'
                  }`}>
                    (9 &times; 6) &minus; &Phi; = 46
                  </p>
                </div>

                <div className="space-y-2">
                  <label htmlFor="phi-value-input" className={`block text-xs font-mono uppercase tracking-wider ${
                    theme === 'light' ? 'text-slate-600' : 'opacity-80'
                  }`}>
                    What is the value of the wavefunction parameter &Phi;?
                  </label>
                  <div className="flex gap-3">
                    <input
                      id="phi-value-input"
                      type="text"
                      pattern="[0-9]*"
                      inputMode="numeric"
                      value={phiValue}
                      onChange={(e) => setPhiValue(e.target.value)}
                      placeholder="Calculate Φ..."
                      className={`flex-1 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#4FD1C5] font-mono text-center transition-colors ${
                        theme === 'light' 
                          ? 'bg-slate-50 border-slate-300 text-slate-800 placeholder-slate-400' 
                          : 'bg-white/[0.04] border-white/10 text-white placeholder-white/30'
                      }`}
                      required
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl text-xs font-bold font-mono uppercase tracking-wider bg-gradient-to-r from-[#4FD1C5] to-[#B794F6] text-[#0A0E17] hover:opacity-90 active:scale-95 transition-all duration-150 cursor-pointer"
                    >
                      Verify
                    </button>
                  </div>
                  {errorMsg && (
                    <p className="text-rose-500 font-medium text-xs font-mono mt-2" role="alert">
                      {errorMsg}
                    </p>
                  )}
                </div>
              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center py-4"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 mb-2">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                
                <div>
                  <h4 className="font-sans font-bold text-xl text-emerald-600 dark:text-emerald-400">Wave Constant Aligned!</h4>
                  <p className={`text-xs mt-1 ${theme === 'light' ? 'text-slate-600' : 'opacity-80'}`}>Verification parameters successfully calibrated.</p>
                </div>

                {/* Decoding display */}
                <div className={`border rounded-2xl p-4 max-w-sm mx-auto flex items-center justify-between gap-4 ${
                  theme === 'light' ? 'bg-slate-50 border-emerald-500/30' : 'bg-black/30 border-emerald-500/20'
                }`}>
                  <div className="flex items-center gap-3 text-left">
                    <Mail className="w-5 h-5 text-emerald-600 dark:text-[#4FD1C5]" />
                    <div>
                      <p className={`text-[10px] font-mono uppercase tracking-widest leading-none ${
                        theme === 'light' ? 'text-slate-400' : 'opacity-50'
                      }`}>Institutional Email</p>
                      <span className={`text-sm font-semibold font-mono tracking-wider ${
                        theme === 'light' ? 'text-slate-800' : 'text-white'
                      }`}>
                        info@izpe.com
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    type="button"
                    className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-1 cursor-pointer font-mono transition-colors ${
                      theme === 'light' ? 'bg-slate-200 text-teal-700 hover:bg-slate-300' : 'bg-white/5 text-[#4FD1C5] hover:bg-white/10'
                    }`}
                    title="Copy to Clipboard"
                  >
                    {copied ? (
                      <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span className="opacity-80">Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs opacity-70 font-mono">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Avg Response: 24 - 48 Hours</span>
                </div>
              </motion.div>
            )}

          </div>
        </section>

      </div>
    </main>
  </>
);
}
