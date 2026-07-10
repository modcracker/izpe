'use client';

import * as React from 'react';
import Link from 'next/link';
import { Search, ChevronDown, ChevronUp, BookOpen, RotateCcw, X } from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';
import SafeImage from '@/components/SafeImage';
import ZpeLogo from '@/components/ZpeLogo';

interface GlossaryTerm {
  term: string;
  shortDef: string;
  longDef: string;
}

const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Zero-Point Energy (ZPE)",
    shortDef: "The absolute lowest physical energy state that a quantum system can possess.",
    longDef: "Unlike classical systems, cooling a quantum system to absolute zero temperature does not reduce energy to absolute zero. The residual vibration is fundamental, meaning space contains a background baseline electromagnetic quantum buzz at all times."
  },
  {
    term: "Vacuum Fluctuation",
    shortDef: "Spontaneous, temporary changes in the amount of energy in empty space.",
    longDef: "Driven by the Heisenberg Uncertainty Principle, empty space is never truly still. Instead, it is a turbulent foam where virtual particle-antiparticle pairs form out of nothing, exist briefly, and instantly annihilate."
  },
  {
    term: "Ground State",
    shortDef: "The lowest potential energy state of a quantum physical system.",
    longDef: "By scientific definition, a system already in its ground state cannot have any more work or energy extracted from it. This forms the absolute physical baseline wall that invalidates overunity zero-point power devices."
  },
  {
    term: "The Casimir Effect",
    shortDef: "A real, measurable physical attractive force between parallel plates in a vacuum.",
    longDef: "Discovered by Hendrik Casimir in 1948, it is the definitive proof of vacuum energy. Because uncharged metal plates squeeze and exclude long wave modes, external vacuum fluctuations compress the plates together."
  },
  {
    term: "Heisenberg Uncertainty Principle",
    shortDef: "The core wave mechanics law restricting precise knowledge of quantum states.",
    longDef: "First formulated by Werner Heisenberg, it states that position (x) and momentum (p) cannot both be precisely known at the same time. This fundamental limit makes absolute stillness - and thus absolute zero energy - a thermodynamic impossibility."
  },
  {
    term: "Quantum Field",
    shortDef: "The basic continuous fabric that blankets all of empty space.",
    longDef: "Instead of space being empty, it is layered with fields (electromagnetic, Higgs, etc.). Fluctuations in these fields are what materialize into what we perceive as real physical particles."
  },
  {
    term: "Virtual Particle",
    shortDef: "A transient quantum packet appearing from fluctuations in a field.",
    longDef: "Virtual particles do not exist permanently. They arise in paired matches (particle and antiparticle), coordinate briefly, and then immediately collide and self-annihilate, conserving the net energy of the universe over time."
  },
  {
    term: "Cosmological Constant",
    shortDef: "Einstein's baseline energy density term representing the cost of space.",
    longDef: "In astrophysics, this constant represents the energy density of the cosmic vacuum. Physicists try to link this back to zero-point quantum equations, but calculations yield a value 120 orders of magnitude larger than observed."
  },
  {
    term: "Dark Energy",
    shortDef: "The uniform hypothetical energy force driving accelerated cosmic expansion.",
    longDef: "Comprising roughly 68% of the active universe, dark energy causes galaxies to fly apart at accelerating speeds. Many astrophysicists suspect dark energy is directly related to quantum zero-point vacuum fields."
  },
  {
    term: "Planck's Constant (h)",
    shortDef: "The core universal constant linking wave frequencies back to energy.",
    longDef: "First calculated by Max Planck, this constant establishes the discrete packet sizes (quanta) of subatomic exchanges. It mathematically dictates the minimal size of zero-point vibrations."
  },
  {
    term: "Overunity",
    shortDef: "A hypothetical machine state that outputs more energy than is imported.",
    longDef: "Operating on a claimed thermodynamic efficiency greater than 100%, overunity devices claim to make energy from nothing. These devices violate the First Law of Thermodynamics and are mathematically impossible."
  },
  {
    term: "Stiction",
    shortDef: "Microscopic friction locking nanomechanical devices together.",
    longDef: "In nanotechnology and Microelectromechanical Systems (MEMS), Casimir attractive force becomes so strong at sub-micron separations that it fuses microscopic gears together, posing major design challenges."
  },
  {
    term: "Spontaneous Emission",
    shortDef: "An excited atom dropping energy states due to vacuum fluctuations.",
    longDef: "An atom in an excited state will spontaneously decay and drop to a lower energy state. This transition is not random, but stimulated by constant background zero-point electromagnetic field noise."
  },
  {
    term: "First Law of Thermodynamics",
    shortDef: "The foundational law of conservation of physical energy.",
    longDef: "Energy can never be created out of nothing, nor can it be destroyed; it can only shift from one coordinate or category to another. This law rules out the possibility of drawing net power out of empty space."
  }
];

export default function GlossaryPage() {
  const { theme, isMounted, themeClass, accentClass } = useTheme();
  const [search, setSearch] = React.useState('');
  const [openIndex, setOpenIndex] = React.useState<number | null>(0); // initially open the first one

  const filteredTerms = React.useMemo(() => {
    return glossaryTerms.filter(t => 
      t.term.toLowerCase().includes(search.toLowerCase()) || 
      t.shortDef.toLowerCase().includes(search.toLowerCase()) || 
      t.longDef.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const toggleAccordion = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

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
        'name': 'Glossary of Key Terms',
        'item': 'https://izpe.com/glossary',
      },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': 'https://izpe.com/glossary#webpage',
    'url': 'https://izpe.com/glossary',
    'name': 'Quantum Physics Glossary - IZPE',
    'description': 'A comprehensive, mathematically and thermodynamically exact database of key terms on Zero-Point Energy, Virtual Particles, and the Casimir Effect.',
    'breadcrumb': { '@id': 'https://izpe.com/glossary#breadcrumb' }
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
        id="glossary-page-container" 
        className={`relative w-full ${isMounted ? themeClass.bg : 'bg-[#FAF7F2]'}`}
      >
        {/* Subtle decorative mesh background and Ambient Image */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <AmbientBackground seed="scientific-library" opacityDark={0.11} opacityLight={0.04} />
          <div 
            className={`absolute inset-0 ${isMounted ? themeClass.starOpacity : 'opacity-[0.03]'}`}
            style={{
              backgroundImage: theme === 'light' 
                ? 'radial-gradient(ellipse at center, rgba(0,0,0,0.12) 1px, transparent 1px)' 
                : 'radial-gradient(ellipse at center, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#4FD1C5]/5 blur-[120px]" />
        </div>

        {/* Header Grid Section */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-500/10 px-3.5 py-1 rounded-full mb-3">
              <ZpeLogo className="w-3.5 h-3.5 text-teal-500" />
              <span>Education Engine</span>
            </span>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mb-4 ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              Quantum & Physics Glossary
            </h1>
            <p className={`text-base sm:text-lg font-sans ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              Filter through critical equations, core vacuum mechanics rules, and thermodynamic vocabulary directly in real-time.
            </p>

            <div 
              id="glossary-book-banner"
              itemScope 
              itemType="https://schema.org/ImageObject"
              className="mt-8 rounded-2xl overflow-hidden border border-slate-300/[0.12] dark:border-white/[0.04] h-52 sm:h-64 max-w-2xl mx-auto shadow-md relative bg-black/10 group"
            >
              <SafeImage 
                src="https://picsum.photos/seed/physics-dictionary/800/450" 
                alt="Open physics compendium dictionary with blueprint sketches" 
                type="dictionary"
                itemProp="contentUrl"
                className="w-full h-full object-cover"
              />
              <meta itemProp="name" content="Glossary Dictionary Sketch" />
              <meta itemProp="description" content="An open encyclopedia focusing on quantum mechanic formulas and atomic scale terminology definitions." />
              <meta itemProp="width" content="800" />
              <meta itemProp="height" content="450" />
            </div>
          </div>
        </section>

        {/* Main interactive search list container */}
        <section className="relative max-w-4xl mx-auto px-4 sm:px-6 pb-24 z-10">
          
          {/* Real-time search element bar */}
          <div className={`border rounded-xl p-3 flex items-center space-x-3 shadow-md mb-8 ${
            isMounted ? themeClass.card : 'bg-white border-slate-200'
          }`}>
            <Search className={`w-5 h-5 shrink-0 ml-1 ${theme === 'light' ? 'text-slate-400' : 'text-white/30'}`} />
            <input
              id="glossary-search-input"
              type="text"
              placeholder="Search terms, definitions, laws..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`flex-grow bg-transparent text-sm focus:outline-none focus:ring-0 min-w-0 ${
                isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
              }`}
              aria-label="Search definitions"
            />
            {search && (
              <button
                id="reset-search-button"
                onClick={() => setSearch('')}
                className={`p-1 rounded transition-all ${
                  theme === 'light' ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' : 'bg-white/[0.05] hover:bg-white/[0.1] text-white'
                }`}
                aria-label="Clear search input"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Results display area */}
          <div className="space-y-4">
            {filteredTerms.length > 0 ? (
              filteredTerms.map((term, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={term.term}
                    id={`glossary-item-${term.term.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    className={`border rounded-xl overflow-hidden transition-all duration-200 ${
                      isMounted ? themeClass.card : 'bg-white border-slate-200'
                    }`}
                  >
                    {/* Trigger row */}
                    <button
                      type="button"
                      onClick={() => toggleAccordion(idx)}
                      className="w-full text-left p-5 flex items-center justify-between transition-all focus:outline-none focus:ring-1 focus:ring-teal-500/30 group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex-grow pr-4">
                        <h2 className={`text-base sm:text-lg font-sans font-bold transition-colors duration-200 group-hover:text-teal-600 dark:group-hover:text-teal-400 ${
                          isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                        }`}>
                          {term.term}
                        </h2>
                        <p className={`text-xs sm:text-sm mt-1 line-clamp-2 ${
                          isMounted ? themeClass.textMuted : 'text-[#504A45]'
                        }`}>
                          {term.shortDef}
                        </p>
                      </div>
                      <div className={`p-1.5 rounded-lg shrink-0 ${
                        theme === 'light' ? 'bg-slate-50 text-slate-400' : 'bg-white/[0.03] text-white/50'
                      }`}>
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </button>

                    {/* Expandable full view detail */}
                    {isOpen && (
                      <div className={`px-5 pb-5 pt-1 border-t ${
                        theme === 'light' ? 'bg-slate-50 border-slate-100' : 'bg-[#090D17] border-white/[0.03]'
                      }`}>
                        <span className="text-[9px] font-mono tracking-widest text-teal-600 dark:text-teal-400 font-bold uppercase block mb-1.5">Extended Scientific Context</span>
                        <p className={`text-xs sm:text-sm leading-relaxed font-sans ${
                          isMounted ? themeClass.textMuted : 'text-[#504A45]'
                        }`}>
                          {term.longDef}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className={`border border-dashed rounded-2xl p-12 text-center ${
                isMounted ? 'border-slate-200 dark:border-white/10' : 'border-slate-300'
              }`}>
                <BookOpen className="w-8 h-8 text-slate-400/50 mx-auto mb-3 animate-pulse" />
                <p className={`text-sm ${isMounted ? themeClass.textMuted : 'text-slate-500'}`}>No physics terms matches your search query.</p>
                <button
                  onClick={() => setSearch('')}
                  className="mt-4 inline-flex items-center space-x-1.5 px-4 py-2 bg-teal-500/10 hover:bg-teal-500/20 text-teal-600 dark:text-teal-400 text-xs font-semibold rounded-lg transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Search Filter</span>
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
