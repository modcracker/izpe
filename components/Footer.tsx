'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUp, Github, Globe, BookOpen, ShieldAlert, ExternalLink } from 'lucide-react';
import ZpeLogo from './ZpeLogo';
import { useTheme } from './ThemeContext';
import { cn } from '@/lib/utils';
import SocialShare from './SocialShare';

export default function Footer() {
  const [isVisible, setIsVisible] = React.useState(false);
  const { theme, themeClass, accentClass, isMounted } = useTheme();

  React.useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer 
      id="main-footer" 
      className={cn(
        "py-16 transition-colors duration-300 border-t",
        theme === 'light' 
          ? "bg-[#E2E8F3] border-slate-300 text-slate-700" 
          : "bg-[#070A11] border-white/[0.05] text-[#E8EAF0]/70"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-8">
          {/* Brand Column (Spans 4) */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="flex items-center space-x-2 group.">
              <div 
                className="flex items-center justify-center w-10 h-10 rounded-xl p-1.5 transition-all duration-300 group-hover:scale-105"
                style={{ 
                  backgroundColor: isMounted ? `${accentClass.primary}15` : 'rgba(79, 209, 197, 0.1)',
                  border: `1px solid ${isMounted ? `${accentClass.primary}30` : 'rgba(79, 209, 197, 0.2)'}`,
                  boxShadow: isMounted ? `0 0 15px ${accentClass.primary}10` : 'none'
                }}
              >
                <ZpeLogo className="w-full h-full" />
              </div>
              <div className="flex flex-col">
                <span className={cn(
                  "font-sans font-bold text-lg tracking-widest transition-colors duration-200 flex items-center gap-0.5",
                  themeClass.textPrimary
                )}>
                  IZPE<span className="text-[8px] font-sans font-light tracking-normal opacity-60 align-top relative -top-1">™</span>
                </span>
                <span className="text-[7.5px] font-mono tracking-widest uppercase -mt-1 opacity-60 leading-none">
                  Quantum Laboratory
                </span>
              </div>
            </Link>
            <p className={cn(
              "text-xs leading-relaxed font-sans transition-colors",
              theme === 'light' ? "text-slate-600" : "text-[#E8EAF0]/60"
            )}>
              Interactive Zero Point Energy — an accessible, scientifically sound portal dedicated to quantum vacuum physics and uncovering the truths behind energy pseudoscience.
            </p>
            <div className="flex space-x-3 pt-2">
              <a
                href="https://github.com/topics/quantum-mechanics"
                target="_blank"
                rel="noopener noreferrer"
                title="Explore Quantum Physics topics on GitHub"
                aria-label="Explore Quantum Physics topics on GitHub"
                className={cn(
                  "p-2 rounded-lg transition-colors border",
                  theme === 'light' 
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700 hover:text-slate-900" 
                    : "bg-white/[0.03] hover:bg-white/[0.08] border-white/[0.02]"
                )}
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://arxiv.org/archive/quant-ph"
                target="_blank"
                rel="noopener noreferrer"
                title="Cornell University arXiv Library - Quantum Physics"
                aria-label="Cornell University arXiv Library - Quantum Physics"
                className={cn(
                  "p-2 rounded-lg transition-colors border",
                  theme === 'light' 
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700 hover:text-slate-900" 
                    : "bg-white/[0.03] hover:bg-white/[0.08] border-white/[0.02]"
                )}
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="/about"
                title="Read our mission statement"
                aria-label="Read our mission statement"
                className={cn(
                  "p-2 rounded-lg transition-colors border",
                  theme === 'light' 
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700 hover:text-slate-900" 
                    : "bg-white/[0.03] hover:bg-white/[0.08] border-white/[0.02]"
                )}
              >
                <BookOpen className="w-4 h-4" />
              </a>
            </div>
            
            <div className="pt-4 border-t border-dashed border-slate-300/20 dark:border-white/5">
              <SocialShare size="sm" align="left" />
            </div>
          </div>

          {/* Column 2: Quantum Theory (Spans 2) */}
          <div className="md:col-span-2">
            <h3 className={cn(
              "font-sans font-semibold text-xs tracking-widest uppercase mb-4 transition-colors opacity-95",
              themeClass.textPrimary
            )}>
              Quantum Theory
            </h3>
            <ul className="space-y-3.5 text-xs">
              <li>
                <Link
                  href="/what-is-zpe"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  What Is ZPE?
                </Link>
              </li>
              <li>
                <Link
                  href="/casimir-effect"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  The Casimir Effect
                </Link>
              </li>
              <li>
                <Link
                  href="/applications"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Practical Applications
                </Link>
              </li>
              <li>
                <Link
                  href="/what-is-zpe#fluctuations"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80 decoration-dotted hover:underline"
                >
                  Vacuum Fluctuations
                </Link>
              </li>
              <li>
                <Link
                  href="/casimir-effect#equations"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80 decoration-dotted hover:underline"
                >
                  Wave equations
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Reality Vetting (Spans 2) */}
          <div className="md:col-span-2">
            <h3 className={cn(
              "font-sans font-semibold text-xs tracking-widest uppercase mb-4 transition-colors opacity-95",
              themeClass.textPrimary
            )}>
              Reality Vetting
            </h3>
            <ul className="space-y-3.5 text-xs">
              <li>
                <Link
                  href="/free-energy-myth"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  The Free Energy Myth
                </Link>
              </li>
              <li>
                <Link
                  href="/energy-comparisons"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Energy Comparisons
                </Link>
              </li>
              <li>
                <Link
                  href="/free-energy-myth#perpetual"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Perpetual Motion Fallacies
                </Link>
              </li>
              <li>
                <Link
                  href="/free-energy-myth#auditing"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Overunity Claims Auditing
                </Link>
              </li>
              <li>
                <Link
                  href="/free-energy-myth#thermodynamics"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Thermodynamic Laws
                </Link>
              </li>
              <li>
                <Link
                  href="/get-involved"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Vetting Framework
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Research Database (Spans 2) */}
          <div className="md:col-span-2">
            <h3 className={cn(
              "font-sans font-semibold text-xs tracking-widest uppercase mb-4 transition-colors opacity-95",
              themeClass.textPrimary
            )}>
              Research Library
            </h3>
            <ul className="space-y-3.5 text-xs">
              <li>
                <Link
                  href="/archive"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Quantum Archive
                </Link>
              </li>
              <li>
                <Link
                  href="/timeline"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Historical Timeline
                </Link>
              </li>
              <li>
                <Link
                  href="/glossary"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Quantum Glossary
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Academic F.A.Q.
                </Link>
              </li>
              <li>
                <Link
                  href="/archive#bibliography"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Research Papers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: School & Connect (Spans 2) */}
          <div className="md:col-span-2">
            <h3 className={cn(
              "font-sans font-semibold text-xs tracking-widest uppercase mb-4 transition-colors opacity-95",
              themeClass.textPrimary
            )}>
              Collaboration
            </h3>
            <ul className="space-y-3.5 text-xs">
              <li>
                <Link
                  href="/about"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  About the Project
                </Link>
              </li>
              <li>
                <Link
                  href="/get-involved"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Get Involved / Join Us
                </Link>
              </li>
              <li>
                <Link
                  href="/about#standards"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Vetting Standards
                </Link>
              </li>
              <li>
                <Link
                  href="/get-involved#anti-bot-math-puzzle"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Verification Shield
                </Link>
              </li>
              <li>
                <Link
                  href="/get-involved#anti-bot-math-puzzle"
                  className="transition-colors duration-200 block py-0.5 hover:opacity-100 opacity-80"
                >
                  Institutional Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Full Width Academic Disclaimer Banner for premium structural layout */}
          <div className={cn(
            "col-span-12 mt-4 p-5 rounded-2xl border text-xs leading-relaxed transition-all",
            theme === 'light' 
              ? "bg-slate-100/50 border-slate-200 text-slate-600" 
              : "bg-white/[0.01] border-white/[0.04] text-[#E8EAF0]/50"
          )}>
            <div className="flex flex-col sm:flex-row items-start gap-3.5">
              <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-slate-900 dark:text-slate-200">
                  Academic Vetting & Thermodynamic Disclaimer
                </p>
                <p>
                  This portal serves exclusively as an independent, non-commercial educational resource based on consensus particle kinetics and verifiable physical trials. All theories, references, and mathematical calculators compiled are anchored strictly in established physics, general relativity, and quantum mechanics literature. Under the second law of thermodynamics, no perpetual motion, overunity, or net-positive energy amplification claims are verified on this site.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={cn(
          "mt-10 pt-8 border-t flex flex-col lg:flex-row items-center justify-between gap-6 text-xs transition-colors",
          theme === 'light' ? "border-slate-300 text-slate-500" : "border-white/[0.05] text-[#E8EAF0]/45"
        )}>
          {/* Copyright, sitemap and robots */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-2.5">
            <p className="font-semibold tracking-wide" style={{ color: theme === 'light' ? '#334155' : 'rgba(232, 234, 240, 0.75)' }}>
              © {new Date().getFullYear()} Institute for Zero-Point Energy (IZPE). Designed to physical constants.
            </p>
            <p className="text-xs opacity-75">
              Dedicated to absolute academic rigor and quantum field analysis. No tracking cookies or commercial tracking systems are used.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-1 text-xs font-mono">
              <a 
                href="/sitemap.xml" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#4FD1C5] hover:underline transition-colors"
                title="View dynamic raw sitemap"
              >
                sitemap.xml
              </a>
              <span className="opacity-30">•</span>
              <a 
                href="/robots.txt" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#4FD1C5] hover:underline transition-colors"
                title="View robotics crawling crawler layout"
              >
                robots.txt
              </a>
              <span className="opacity-30">•</span>
              <span className="opacity-60">Web space by{' '}</span>
              <a 
                href="https://feelize.com/start" 
                target="_blank" 
                rel="noreferrer noopener"
                className="font-semibold underline decoration-dotted transition-all hover:text-[#4FD1C5]"
                style={{ color: isMounted ? accentClass.primary : '#4FD1C5' }}
              >
                feelize
              </a>
            </div>
          </div>

          {/* Partner & Sponsorship integrations */}
          <div className="flex items-center gap-4 shrink-0 flex-wrap justify-center">

            <a 
              href="https://www.evu.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={cn(
                "group/evu relative overflow-hidden flex items-center gap-3 rounded-full pl-5 pr-9 py-2 border backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 shadow-sm hover:shadow-md",
                theme === 'light' 
                  ? "bg-white border-slate-200 text-slate-800 hover:border-slate-300 hover:shadow-slate-100" 
                  : "bg-slate-900/60 border-white/[0.08] text-[#E8EAF0] hover:border-white/[0.15] hover:shadow-black/20"
              )}
            >
              {/* Interactive light beam sweep */}
              <div className="absolute inset-0 w-[50%] h-full skew-x-12 -translate-x-[180%] group-hover/evu:translate-x-[250%] transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/5 dark:via-white/[0.03] to-transparent pointer-events-none" />

              <span className={cn(
                "text-xs font-medium tracking-wide font-sans transition-colors duration-300",
                theme === 'light' ? "text-slate-600 group-hover/evu:text-slate-950" : "text-[#E8EAF0]/70 group-hover/evu:text-white"
              )}>
                An
              </span>
              
              <div className="relative shrink-0">
                <div className="relative flex items-center justify-center bg-slate-950 p-[1px] rounded-full ring-1 ring-slate-200/80 dark:ring-white/10 shrink-0 shadow-sm w-[32px] h-[32px] transition-all duration-300 overflow-hidden">
                  <svg
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full rounded-full transition-transform duration-300 group-hover/evu:scale-105"
                    aria-hidden="true"
                  >
                    <circle cx="50" cy="50" r="48" fill="#070B14" />
                    <circle cx="50" cy="50" r="44" stroke="#4FD1C5" strokeWidth="0.5" strokeDasharray="2 2" className="opacity-35" />
                    <circle cx="50" cy="50" r="41" stroke="#4FD1C5" strokeWidth="0.5" strokeDasharray="1 3" className="opacity-25" />
                    
                    {/* Measurement graduation ticks */}
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                      const rad = (angle * Math.PI) / 180;
                      const x1 = parseFloat((50 + 41 * Math.cos(rad)).toFixed(5));
                      const y1 = parseFloat((50 + 41 * Math.sin(rad)).toFixed(5));
                      const x2 = parseFloat((50 + 44 * Math.cos(rad)).toFixed(5));
                      const y2 = parseFloat((50 + 44 * Math.sin(rad)).toFixed(5));
                      return (
                        <line
                          key={angle}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="#4FD1C5"
                          strokeWidth="0.75"
                          className="opacity-40"
                        />
                      );
                    })}
                    <path
                      d="M 23 38 H 36 M 23 50 H 32 M 23 62 H 36 M 23 38 V 62"
                      stroke="#4FD1C5"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 43 38 L 51 62 L 59 38"
                      stroke="#FFFFFF"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 66 38 V 52 C 66 59, 77 59, 77 52 V 38"
                      stroke="#B794F6"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <span className={cn(
                "font-sans text-xs font-medium tracking-wide transition-colors duration-300",
                theme === 'light' ? "text-slate-600 group-hover/evu:text-slate-950" : "text-[#E8EAF0]/70 group-hover/evu:text-white"
              )}>
                Project
              </span>

              <ExternalLink 
                className={cn(
                  "absolute right-3.5 w-3 h-3 transition-colors duration-300 shrink-0",
                  theme === 'light' ? "text-slate-400 group-hover/evu:text-slate-600" : "text-white/40 group-hover/evu:text-white/70"
                )} 
              />
            </a>

          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {isVisible && (
        <button
          id="scroll-to-top-button"
          onClick={scrollToTop}
          type="button"
          className="fixed bottom-6 right-6 z-40 p-3 text-[#0A0E17] rounded-full shadow-lg hover:-translate-y-1 transition-all duration-300 pointer-events-auto cursor-pointer"
          style={{
            backgroundColor: isMounted ? accentClass.primary : '#4FD1C5',
            boxShadow: `0 4px 20px ${isMounted ? `${accentClass.primary}40` : 'rgba(79, 209, 197, 0.4)'}`
          }}
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      )}
    </footer>
  );
}
