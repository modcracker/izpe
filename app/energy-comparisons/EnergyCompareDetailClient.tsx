'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  BookOpen, 
  HelpCircle, 
  Activity, 
  Compass, 
  Scale, 
  CheckCircle,
  FileText,
  AlertCircle
} from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';
import { ENERGY_DETAILS, EnergyTypeData } from './energyData';

interface EnergyCompareDetailClientProps {
  energyId: string;
}

export default function EnergyCompareDetailClient({ energyId }: EnergyCompareDetailClientProps) {
  const { theme, isMounted, themeClass } = useTheme();
  
  const data = React.useMemo(() => {
    return ENERGY_DETAILS[energyId];
  }, [energyId]);

  if (!data) {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-4">
        <AmbientBackground />
        <div className="text-center max-w-sm p-8 rounded-2xl border bg-black/40 border-white/5 relative z-10">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold font-sans mb-2">Energy Correlation Missing</h2>
          <p className="text-xs opacity-75 mb-6">The requested energy correlation record does not exist or has been recompiled.</p>
          <Link href="/energy-comparisons" className="px-5 py-2.5 bg-[#4FD1C5] text-[#0A0E17] font-sans font-bold text-xs rounded-xl hover:opacity-90 transition-opacity">
            Return to Index
          </Link>
        </div>
      </div>
    );
  }

  // Schema configurations
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.izpe.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Energy Comparisons",
        "item": "https://www.izpe.com/energy-comparisons"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": `${data.name} vs ZPE`,
        "item": `https://www.izpe.com/energy-comparisons/${data.id}`
      }
    ]
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    'headline': `Zero Point Energy vs ${data.name}: Thermodynamic Analysis`,
    'description': data.description,
    'inLanguage': 'en-US',
    'isPartOf': {
      '@type': 'WebSite',
      'name': 'IZPE',
      'url': 'https://www.izpe.com'
    },
    'author': {
      '@type': 'Organization',
      'name': 'Institute for Zero-Point Energy (IZPE)'
    }
  };

  return (
    <div className="relative min-h-screen font-sans overflow-hidden">
      {/* Search Engine Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <AmbientBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        
        {/* Navigation Breadcrumbs */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-xs font-mono opacity-65" id="detail-breadcrumbs">
          <Link href="/" className="hover:text-[#4FD1C5] transition-colors">HOME</Link>
          <span>/</span>
          <Link href="/energy-comparisons" className="hover:text-[#4FD1C5] transition-colors">ENERGY COMPARISONS</Link>
          <span>/</span>
          <span className="opacity-100 text-transparent bg-clip-text bg-gradient-to-r from-[#4FD1C5] to-[#B794F6] font-bold">
            {data.name.toUpperCase()} VS ZPE
          </span>
        </div>

        {/* Back Link */}
        <div className="mb-8" id="back-nav-container">
          <Link
            href="/energy-comparisons"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity"
            style={{ color: isMounted ? 'var(--text-color)' : undefined }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to comparisons index</span>
          </Link>
        </div>

        {/* Header Block */}
        <div className="max-w-3xl mb-12" id="detail-hero-content">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-4 bg-[#4FD1C5]/5 border-[#4FD1C5]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4FD1C5]" />
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#4FD1C5] font-bold">
              Thermodynamic Correlation Protocol
            </span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight mb-4" style={{ color: isMounted && theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
            {data.name} vs Zero-Point Energy
          </h1>
          <p className="text-lg leading-relaxed opacity-85" style={{ color: isMounted && theme === 'light' ? '#504A45' : '#ECE8E2/80' }}>
            {data.description}
          </p>
        </div>

        {/* Multi-Column Scientific Readout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16" id="detail-grid-analytics">
          
          {/* Left Column: Physics & Equations */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Core Equations Card */}
            <div className={`p-6 md:p-8 rounded-2xl border ${
              theme === 'light' ? 'bg-white border-slate-300/40 shadow-sm' : 'bg-[#171513] border-white/[0.04] shadow-2xl'
            }`}>
              <div className="flex items-center justify-between border-b pb-4 mb-6 border-slate-300/30 dark:border-white/5">
                <h3 className="font-bold text-lg font-sans tracking-tight" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                  The Mathematical Disconnect
                </h3>
                <span className="font-mono text-[10px] uppercase opacity-55">Physics Formula Notation</span>
              </div>

              {/* Head-to-Head Equation Display */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="p-4 rounded-xl bg-black/5 dark:bg-black/30 border border-neutral-300/20 dark:border-white/5 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase opacity-45 font-bold block mb-2">
                      {data.name} Equation
                    </span>
                    <div className="font-mono text-xl font-bold tracking-tight text-amber-500 mb-2">
                      {data.symbol}
                    </div>
                  </div>
                  <p className="text-[10px] font-mono opacity-65 leading-relaxed border-t border-dashed border-neutral-300/20 dark:border-white/5 pt-2 mt-2">
                    {data.formulaLabel}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-black/5 dark:bg-black/30 border border-neutral-300/20 dark:border-white/5 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase opacity-45 font-bold block mb-2">
                      Zero-Point Ground State
                    </span>
                    <div className="font-mono text-xl font-bold tracking-tight text-[#4FD1C5] mb-2">
                      E₀ = ¹/₂ ℏ ω
                    </div>
                  </div>
                  <p className="text-[10px] font-mono opacity-65 leading-relaxed border-t border-dashed border-neutral-300/20 dark:border-white/5 pt-2 mt-2">
                    Heisenberg Uncertainty Limit: irreducible quantum vacuum vibration of frequency ω
                  </p>
                </div>
              </div>
            </div>

            {/* In-depth Contrast */}
            <div className={`p-6 md:p-8 rounded-2xl border ${
              theme === 'light' ? 'bg-white border-slate-300/40 shadow-sm' : 'bg-[#171513] border-white/[0.04] shadow-2xl'
            }`}>
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#4FD1C5] mb-4">
                GROUND-STATE PHYSICAL CONTRAST
              </h3>
              <h2 className="text-xl font-extrabold font-sans mb-4" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                Why {data.name} can be harvested, but ZPE cannot
              </h2>
              <p className="text-sm leading-relaxed opacity-85 mb-6" style={{ color: theme === 'light' ? '#334155' : 'rgba(232, 234, 240, 0.8)' }}>
                {data.zpeContrast}
              </p>

              <div className="p-5 rounded-xl border border-[#B794F6]/20 bg-[#B794F6]/5">
                <h4 className="flex items-center gap-2 font-bold font-sans text-xs uppercase text-[#B794F6] mb-2">
                  <Compass className="w-4 h-4" />
                  &quot;Interactive ZPE&quot; Paradigm Analogy
                </h4>
                <p className="text-xs opacity-90 leading-relaxed italic">
                  {data.interactiveZpeContrast}
                </p>
              </div>
            </div>

            {/* Accordion FAQ Block */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold font-sans tracking-tight mb-2" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                Direct Physical FAQs
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                {data.faqs.map((faq, idx) => (
                  <div 
                    key={idx} 
                    className={`p-5 rounded-xl border ${
                      theme === 'light' ? 'bg-white border-slate-300/40' : 'bg-[#171513] border-white/[0.04]'
                    }`}
                  >
                    <div className="flex gap-3 items-start">
                      <HelpCircle className="w-5 h-5 text-[#4FD1C5] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm tracking-tight mb-2" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                          {faq.q}
                        </h4>
                        <p className="text-xs opacity-75 leading-relaxed pl-1">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Key Difference Details Panel */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Physics Profile attributes */}
            <div className={`p-6 rounded-2xl border ${
              theme === 'light' ? 'bg-white border-slate-300/40 shadow-sm' : 'bg-[#171513] border-white/[0.04] shadow-2xl'
            }`}>
              <h3 className="font-bold text-sm uppercase tracking-wider mb-4 border-b pb-2 border-slate-300/30 dark:border-white/5" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                Physics Profile
              </h3>

              <div className="space-y-4 text-xs font-sans">
                <div>
                  <span className="block opacity-55 font-bold uppercase tracking-wider text-[10px] font-mono mb-1">
                    Force / Carrier
                  </span>
                  <span className="font-semibold block" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                    {data.carrier}
                  </span>
                  <p className="text-[10px] opacity-70 leading-normal mt-0.5">
                    {data.carrierDesc}
                  </p>
                </div>

                <div className="border-t border-slate-300/20 dark:border-white/5 pt-4">
                  <span className="block opacity-55 font-bold uppercase tracking-wider text-[10px] font-mono mb-1">
                    System Energy Density
                  </span>
                  <span className="font-semibold block" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                    {data.density}
                  </span>
                  <p className="text-[10px] opacity-70 leading-normal mt-0.5">
                    {data.densityDesc}
                  </p>
                </div>

                <div className="border-t border-slate-300/20 dark:border-white/5 pt-4">
                  <span className="block opacity-55 font-bold uppercase tracking-wider text-[10px] font-mono mb-1">
                    Harnessing Method
                  </span>
                  <span className="font-semibold block" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                    {data.harnessMethod}
                  </span>
                  <p className="text-[10px] opacity-70 leading-normal mt-0.5">
                    {data.harnessDesc}
                  </p>
                </div>
              </div>
            </div>

            {/* Key differences check list */}
            <div className={`p-6 rounded-2xl border ${
              theme === 'light' ? 'bg-white border-slate-300/40 shadow-sm' : 'bg-[#171513] border-white/[0.04] shadow-2xl'
            }`}>
              <h3 className="font-bold text-sm uppercase tracking-wider mb-4 border-b pb-2 border-slate-300/30 dark:border-white/5" style={{ color: theme === 'light' ? '#1C1613' : '#ECE8E2' }}>
                Quick Differences
              </h3>

              <div className="space-y-4">
                {data.keyDifferences.map((item, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start text-xs font-sans">
                    <CheckCircle className="w-4 h-4 text-[#4FD1C5] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block text-slate-800 dark:text-slate-200">
                        {item.title}
                      </span>
                      <p className="opacity-70 leading-normal mt-0.5 text-[11px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Thermodynamic consensus statement */}
            <div className="p-5 rounded-2xl border border-rose-500/10 bg-rose-500/5 text-xs font-sans leading-relaxed">
              <span className="font-mono font-bold text-rose-500 uppercase tracking-wider block text-[10px] mb-2">
                Thermodynamic Status: Approved consensus
              </span>
              <p className="opacity-80">
                {data.thermoStatus}
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
