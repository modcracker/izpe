'use client';

import * as React from 'react';
import { ChevronDown, ChevronUp, HelpCircle, AlertOctagon } from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import AmbientBackground from '@/components/AmbientBackground';
import SafeImage from '@/components/SafeImage';
import ZpeLogo from '@/components/ZpeLogo';

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqList: FaqItem[] = [
  {
    id: 1,
    question: "Is zero-point energy the same thing as dark energy?",
    answer: "They are closely related but not identical in terminology. Zero-point energy refers to the ground-state energy density of the quantum vacuum. Dark energy is the astrophysical name given to the force that drives the accelerating expansion of our universe. Physicists suspect that dark energy is the physical sum of all zero-point electromagnetic fields, though calculations currently disagree with astronomy logs by a factor of 10¹²⁰."
  },
  {
    id: 2,
    question: "Did NASA ever fund research into zero-point energy?",
    answer: "Yes. From 1996 through 2002, NASA's Breakthrough Propulsion Physics (BPP) program sponsored small preliminary scientific studies into Casimir forces, quantum vacuums, and gravity to evaluate if they could ever yield extreme deep-space flight propulsions. The project concluded that zero-point energy cannot produce overunity or net work under known physical laws, and the project was retired."
  },
  {
    id: 3,
    question: "Why is it physically impossible to use zero-point energy as fuel?",
    answer: "Thermodynamic work (powering a motor, charging a battery) requires a gradient: energy flowing from a region of higher potential to a region of lower potential. Zero-point energy is, by definition, empty space's ground state—its lowest possible energy potential. Because there is no lower state for this energy to drain into, you cannot perform net thermodynamic work with it. It's like trying to drain a pool that is already dry."
  },
  {
    id: 4,
    question: "Is zero-point energy related to quantum vacuum fluctuations?",
    answer: "Yes, they are two sides of the same mechanical coin. Quantum vacuum fluctuations represent the dynamic behavior—virtual wave packets and particle-antiparticle pairs randomly appearing and self-annihilating. Zero-point energy is the mathematical baseline average of those infinite continuous oscillations."
  },
  {
    id: 5,
    question: "Does zero-point energy violate the laws of physics?",
    answer: "No, zero-point energy is perfectly compliant with physics and thermodynamics. In fact, it is required by the Heisenberg Uncertainty Principle to prevent position and momentum from being precisely defined simultaneously. It only violates physical laws when inventors claim they can extract net overunity power from it, which breaks the Conservation of Energy."
  },
  {
    id: 6,
    question: "Can the Casimir Effect be used to generate unlimited clean power?",
    answer: "No. The Casimir Effect acts as a conservative mechanical potential well, exactly like gravitational pull or magnetism. Two parallel uncharged metal plates will perform minor mechanical work as they attract and snap together. However, pulling those plates apart to reset the apparatus and prepare for the next cycle takes exactly the same amount of mechanical work, resulting in zero net energy gain."
  },
  {
    id: 7,
    question: "Is there any connection between ZPE and cold fusion?",
    answer: "No. They represent entirely different branches of physics. Zero-point energy deals with electromagnetic vacuum ground states and quantum electrodynamics (QED). Cold fusion (theorized Low Energy Nuclear Reactions) refers to hypothetical low-temperature nuclear fusion. They do not share mechanics."
  },
  {
    id: 8,
    question: "Who discovered zero-point energy?",
    answer: "Max Planck calculated the persistent energy limit equations in 1911. Two years later, Albert Einstein and Otto Stern published equations explaining how hydrogen molecular systems never lose all kinetic motion at absolute zero temperature, coining the original term Nullpunktsenergie (Zero-Point Energy)."
  }
];

export default function FaqPage() {
  const { theme, isMounted, themeClass, accentClass } = useTheme();
  const [openIds, setOpenIds] = React.useState<number[]>([1]); // open first by default

  const toggleAccordion = (id: number) => {
    if (openIds.includes(id)) {
      setOpenIds(openIds.filter(item => item !== id));
    } else {
      setOpenIds([...openIds, id]);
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
        'name': 'Frequently Asked Questions',
        'item': 'https://izpe.com/faq',
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqList.map(item => ({
      '@type': 'Question',
      'name': item.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div id="faq-page-container" className="relative w-full">
        {/* Decorative star background and Ambient Image */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <AmbientBackground seed="scientific-faq" opacityDark={0.11} opacityLight={0.04} />
          <div 
            className={`absolute inset-0 ${isMounted ? themeClass.starOpacity : 'opacity-[0.03]'}`}
            style={{
              backgroundImage: theme === 'light' 
                ? 'radial-gradient(ellipse at center, rgba(0,0,0,0.12) 1px, transparent 1px)' 
                : 'radial-gradient(ellipse at center, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#4FD1C5]/5 blur-[120px]" />
        </div>

        {/* Header Block */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-500/10 px-3.5 py-1 rounded-full mb-3">
              <ZpeLogo className="w-3.5 h-3.5 text-teal-500" />
              <span>FAQ Center</span>
            </span>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mb-4 leading-tight ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              Frequently Asked Questions
            </h1>
            <p className={`text-base sm:text-lg font-sans leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-[#504A45]'
            }`}>
              Find objective, scientifically accurate answers to common queries regarding quantum thermodynamics and overunity theories.
            </p>

            <div 
              id="faq-library-banner"
              itemScope 
              itemType="https://schema.org/ImageObject"
              className="mt-8 rounded-2xl overflow-hidden border border-slate-300/[0.12] dark:border-white/[0.04] h-52 sm:h-64 max-w-2xl mx-auto shadow-md relative bg-black/10 group"
            >
              <SafeImage 
                src="https://picsum.photos/seed/physics-library/800/450" 
                alt="Scientific Inquiry Library and Research Papers" 
                type="faq"
                itemProp="contentUrl"
                className="w-full h-full object-cover"
              />
              <meta itemProp="name" content="Physics Inquiry Archive" />
              <meta itemProp="description" content="An academic references bookcase containing published papers on thermodynamics and zero-point ground state boundary criteria." />
              <meta itemProp="width" content="800" />
              <meta itemProp="height" content="450" />
            </div>
          </div>
        </section>

        {/* Accordion list wrapper */}
        <section className="relative max-w-4xl mx-auto px-4 sm:px-6 pb-24 z-10">
          <div className="space-y-4">
            {faqList.map((item) => {
              const isOpen = openIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  id={`faq-item-accordion-${item.id}`}
                  className={`border rounded-[14px] overflow-hidden transition-all duration-300 ${
                    isMounted ? themeClass.card : 'bg-white border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full text-left p-6 flex items-start justify-between transition-all focus:outline-none focus:ring-1 focus:ring-teal-500/30 group btn-faq"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start space-x-3.5 pr-4">
                      <HelpCircle className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <span className={`font-sans font-bold text-sm sm:text-base leading-snug group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors ${
                        isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
                      }`}>
                        {item.question}
                      </span>
                    </div>
                    <div className={`p-1 rounded-md shrink-0 ${
                      theme === 'light' ? 'bg-slate-100 text-slate-500' : 'bg-white/[0.03] text-white/50'
                    }`}>
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className={`px-6 pb-6 pt-2 border-t ${
                      theme === 'light' ? 'bg-slate-50 border-slate-100' : 'bg-[#090D17] border-white/[0.03]'
                    }`}>
                      <p className={`text-xs sm:text-sm leading-relaxed font-sans ${
                        isMounted ? themeClass.textMuted : 'text-[#504A45]'
                      }`}>
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Verification standard footer note */}
          <div className={`mt-12 border rounded-2xl p-6 flex items-start space-x-3 text-xs font-sans max-w-xl mx-auto ${
            isMounted ? `${themeClass.card} ${themeClass.textMuted}` : 'bg-white border-slate-200 text-[#504A45]'
          }`}>
            <AlertOctagon className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className={`font-semibold ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}>A Note on Scientific Rigor:</p>
              <p className="mt-1 leading-relaxed">
                All responses above align with peer-reviewed physics literature. If you discover online articles or video advertisements making contrary mechanical claims regarding ZPE power extraction, we recommend verifying if they provide independent test logs from accredited physical calibration labs.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
