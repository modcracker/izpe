'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  HelpCircle, 
  Waves, 
  BookOpen, 
  ShieldAlert, 
  Settings, 
  Calendar, 
  Database, 
  Info, 
  Users, 
  ChevronDown, 
  Sparkles, 
  ArrowRight,
  Scale
} from 'lucide-react';
import { cn } from '@/lib/utils';
import ZpeLogo from './ZpeLogo';
import { useTheme } from './ThemeContext';
import SearchBar from './SearchBar';

interface MegaMenuItem {
  label: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface MegaMenuCategory {
  title: string;
  items: MegaMenuItem[];
}

const megaMenuCategories: MegaMenuCategory[] = [
  {
    title: "Quantum Theory",
    items: [
      {
        label: "What Is ZPE?",
        description: "Dirac sea history, fluctuations, and vacuum-particle physics.",
        href: "/what-is-zpe",
        icon: HelpCircle,
      },
      {
        label: "Casimir Effect",
        description: "Interactive real-time wave alignment and force equations.",
        href: "/casimir-effect",
        icon: Waves,
      },
      {
        label: "Glossary Lexicon",
        description: "Scholarly index of vacuum dynamics and thermodynamic laws.",
        href: "/glossary",
        icon: BookOpen,
      }
    ]
  },
  {
    title: "Reality Vetting",
    items: [
      {
        label: "Free Energy Myth",
        description: "Rigorous scientific deconstruction of perpetual motion claims.",
        href: "/free-energy-myth",
        icon: ShieldAlert,
      },
      {
        label: "Energy Comparisons",
        description: "ZPE contrasted with solar, thermal, kinetic, and nuclear vectors.",
        href: "/energy-comparisons",
        icon: Scale,
      },
      {
        label: "Applications",
        description: "Real-world engineering: micro-cavities and micro-actuators.",
        href: "/applications",
        icon: Settings,
      },
      {
        label: "Theoretical Timeline",
        description: "Tracing research boundaries from blackbody formula to today.",
        href: "/timeline",
        icon: Calendar,
      }
    ]
  },
  {
    title: "Resources & Databases",
    items: [
      {
        label: "Quantum Archive",
        description: "A database of 100+ peer-reviewed papers on vacuum systems.",
        href: "/archive",
        icon: Database,
      },
      {
        label: "Frequently Asked",
        description: "Direct academic clarifications on zero-point field theories.",
        href: "/faq",
        icon: Info,
      },
      {
        label: "About Project",
        description: "Our academic mission, vetting standards, and board credentials.",
        href: "/about",
        icon: Users,
      }
    ]
  }
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isMegaOpen, setIsMegaOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const { theme, themeClass, accentClass, isMounted } = useTheme();
  
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Close menus on path change safely
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(false);
      setIsMegaOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsMegaOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsMegaOpen(false);
    }, 200); // 200ms grace period for smooth cursor trailing
  };

  // Determine if active route is child of the mega menu
  const isResearchActive = megaMenuCategories.some(cat => 
    cat.items.some(item => pathname === item.href)
  );

  return (
    <header
      id="main-header"
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300 border-b',
        themeClass.border,
        scrolled
          ? theme === 'light'
            ? 'bg-white/90 backdrop-blur-md py-3 shadow-[0_5px_20px_-5px_rgba(0,0,0,0.05)]'
            : 'bg-[#0A0E17]/90 backdrop-blur-md py-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]'
          : themeClass.bg,
        !scrolled && (theme === 'light' ? 'bg-[#F3F5FA] py-5' : 'bg-[#0A0E17] py-5')
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Wordmark */}
          <Link
            id="nav-logo"
            href="/"
            className="flex items-center space-x-2 group focus:outline-none"
            aria-label="IZPE Home"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#4FD1C5] to-[#B794F6] p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-md">
              <div className={cn(
                "flex items-center justify-center w-full h-full rounded-[10px] p-1.5 transition-colors",
                isMounted && theme === 'light' ? 'bg-white/95' : 'bg-[#0E0D0C]/95'
              )}>
                <ZpeLogo className="w-full h-full" />
              </div>
            </div>
            <div className="flex flex-col pl-0.5">
              <span className={cn(
                "font-sans font-bold text-xl tracking-widest transition-colors duration-200 flex items-center gap-0.5",
                themeClass.textPrimary,
                "group-hover:text-opacity-80"
              )} style={{ color: isMounted ? undefined : 'white' }}>
                IZPE<span className="text-[9px] font-sans font-light tracking-normal opacity-70 align-top relative -top-1.5">™</span>
              </span>
              <span 
                className="text-[8px] font-mono tracking-[0.2em] uppercase -mt-1.5 leading-none transition-colors font-bold"
                style={{ color: isMounted ? accentClass.primary : '#4FD1C5' }}
              >
                Quantum Lab
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <nav id="desktop-nav" className="flex items-center space-x-1" aria-label="Main Navigation">
              
              <Link
                id="nav-link-home"
                href="/"
                className={cn(
                  'relative px-3 py-2 text-xs xl:text-sm font-sans font-medium transition-colors duration-250 focus:outline-none'
                )}
                style={{
                  color: isMounted && pathname === '/' 
                    ? accentClass.primary 
                    : (theme === 'light' ? '#334155' : 'rgba(232, 234, 240, 0.85)')
                }}
              >
                <span>Home</span>
                <span
                  className="absolute bottom-0 left-0 w-full h-[2px] rounded-full transition-transform duration-250 ease-out origin-left scale-x-0"
                  style={{
                    backgroundColor: isMounted ? accentClass.primary : '#4FD1C5',
                    transform: pathname === '/' ? 'scaleX(1)' : 'scaleX(0)'
                  }}
                />
              </Link>

              {/* Mega Menu Trigger */}
              <div 
                className="relative"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  id="nav-link-mega-trigger"
                  type="button"
                  className={cn(
                    'relative px-3 py-2 text-xs xl:text-sm font-sans font-medium transition-colors duration-250 focus:outline-none flex items-center gap-1 cursor-pointer'
                  )}
                  style={{
                    color: isMounted && isResearchActive 
                      ? accentClass.primary 
                      : (theme === 'light' ? '#334155' : 'rgba(232, 234, 240, 0.85)')
                  }}
                  aria-expanded={isMegaOpen}
                >
                  <span>Explore Research</span>
                  <ChevronDown className={cn(
                    "w-3.5 h-3.5 transition-transform duration-200",
                    isMegaOpen ? "transform rotate-180 text-[#4FD1C5]" : "opacity-70"
                  )} />
                  <span
                    className="absolute bottom-0 left-0 w-full h-[2px] rounded-full transition-transform duration-250 ease-out origin-left scale-x-0"
                    style={{
                      backgroundColor: isMounted ? accentClass.primary : '#4FD1C5',
                      transform: isResearchActive ? 'scaleX(1)' : 'scaleX(0)'
                    }}
                  />
                </button>

                {/* Actual Mega Menu Dropdown */}
                {isMegaOpen && (
                  <div
                    id="desktop-mega-menu-panel"
                    className={cn(
                      "absolute top-full -left-48 w-[820px] lg:w-[960px] p-8 rounded-2xl border shadow-2xl transition-all duration-300 z-50 mt-1 flex gap-8",
                      theme === 'light'
                        ? "bg-white/98 shadow-slate-200/40 border-slate-200 backdrop-blur-lg text-slate-800"
                        : "bg-[#090E1A]/98 shadow-black/80 border-white/[0.05] backdrop-blur-xl text-slate-200"
                    )}
                  >
                    {/* Columns */}
                    <div className="flex-1 grid grid-cols-3 gap-6 divide-x divide-slate-200/50 dark:divide-white/[0.04]">
                      {megaMenuCategories.map((category, idx) => (
                        <div key={category.title} className={cn("space-y-4", idx > 0 && "pl-6")}>
                          <h4 className="text-[10px] font-mono tracking-widest uppercase opacity-40 font-bold">
                            {category.title}
                          </h4>
                          <div className="space-y-2">
                            {category.items.map((item) => {
                              const isSubActive = pathname === item.href;
                              return (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  className={cn(
                                    "flex items-start gap-3 p-2 rounded-xl transition-all duration-200 group text-left",
                                    theme === 'light' ? "hover:bg-slate-50" : "hover:bg-white/[0.02]"
                                  )}
                                  onClick={() => setIsMegaOpen(false)}
                                >
                                  <item.icon className={cn(
                                    "w-4 h-4 mt-0.5 shrink-0 transition-colors duration-200",
                                    isSubActive
                                      ? "text-[#4FD1C5]"
                                      : theme === 'light'
                                        ? "text-slate-400 group-hover:text-slate-800"
                                        : "text-slate-500 group-hover:text-white"
                                  )} />
                                  <div className="space-y-0.5 transition-transform duration-200 group-hover:translate-x-0.5">
                                    <p className={cn(
                                      "text-xs font-sans font-semibold transition-colors leading-tight",
                                      isSubActive 
                                        ? "text-[#4FD1C5]" 
                                        : theme === 'light' 
                                          ? "text-slate-800 group-hover:text-[#4FD1C5]" 
                                          : "text-slate-200 group-hover:text-[#4FD1C5]"
                                    )}>
                                      {item.label}
                                    </p>
                                    <p className="text-[10px] opacity-60 leading-normal font-sans tracking-normal line-clamp-2">
                                      {item.description}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Spotlight Card */}
                    <div className="w-64 shrink-0 flex">
                      <div className={cn(
                        "flex flex-col justify-between p-6 rounded-xl border flex-1 text-left relative overflow-hidden transition-all duration-300",
                        theme === 'light' 
                          ? "bg-slate-50/70 border-slate-200/80 shadow-inner" 
                          : "bg-black/20 border-white/[0.04] shadow-2xl"
                      )}>
                        {/* Editorial Watermark containing LaTeX/Equation notation */}
                        <div className="absolute -bottom-8 -right-8 opacity-5 pointer-events-none font-mono text-[9px] select-none text-right leading-relaxed max-w-[150px]">
                          𝐹_𝑐 / 𝐴 = − (𝜋² ℏ 𝑐) / 240 𝑑⁴ <br />
                          ℏ = 1.054e-34 J·s <br />
                          𝑐 = 299,792,458 <br />
                          𝜋 = 3.14159265
                        </div>
                        
                        <div>
                          <div className="flex items-center gap-1.5 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#4FD1C5] animate-pulse" />
                            <span className="text-[9px] font-mono tracking-widest uppercase text-[#4FD1C5] font-bold">
                              Interactive Lab
                            </span>
                          </div>
                          
                          <h4 className="font-sans font-bold text-sm text-slate-100 dark:text-white mb-2"
                            style={{ color: theme === 'light' ? '#0F172A' : undefined }}>
                            Casimir Simulator
                          </h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans mb-4">
                            Manipulate vacuum plate distances to calculate virtual-particle pressure forces in real-time.
                          </p>

                          {/* Mini Technical readout */}
                          <div className="border border-dashed border-slate-200 dark:border-white/[0.05] rounded-xl p-3 bg-black/5 dark:bg-black/20 font-mono text-[9px] space-y-1 text-slate-500 dark:text-slate-400">
                            <div className="flex justify-between">
                              <span className="opacity-60">Planck&apos;s const:</span>
                              <span className="font-semibold text-slate-700 dark:text-slate-300">1.054 &times; 10⁻³⁴</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="opacity-60">Distance range:</span>
                              <span className="font-semibold text-emerald-400">10nm &ndash; 100nm</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="opacity-60">Status:</span>
                              <span className="font-semibold text-blue-400">Validated</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/[0.05]">
                          <Link
                            href="/casimir-effect"
                            className="inline-flex items-center gap-1 text-[11px] font-bold font-mono text-[#4FD1C5] hover:text-[#B794F6] transition-colors group/btn"
                            onClick={() => setIsMegaOpen(false)}
                          >
                            <span>Initialize Lab</span>
                            <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                          </Link>
                        </div>
                      </div>
                    </div>

                  </div>
                )}
              </div>

              {/* Direct links outside the Hub */}
              <Link
                id="nav-link-archive-top"
                href="/archive"
                className={cn(
                  'relative px-3 py-2 text-xs xl:text-sm font-sans font-medium transition-colors duration-250 focus:outline-none'
                )}
                style={{
                  color: isMounted && pathname === '/archive' 
                    ? accentClass.primary 
                    : (theme === 'light' ? '#334155' : 'rgba(232, 234, 240, 0.85)')
                }}
              >
                <span>Quantum Database</span>
                <span
                  className="absolute bottom-0 left-0 w-full h-[2px] rounded-full transition-transform duration-250 ease-out origin-left scale-x-0"
                  style={{
                    backgroundColor: isMounted ? accentClass.primary : '#4FD1C5',
                    transform: pathname === '/archive' ? 'scaleX(1)' : 'scaleX(0)'
                  }}
                />
              </Link>

              <Link
                id="nav-link-about-top"
                href="/about"
                className={cn(
                  'relative px-3 py-2 text-xs xl:text-sm font-sans font-medium transition-colors duration-250 focus:outline-none'
                )}
                style={{
                  color: isMounted && pathname === '/about' 
                    ? accentClass.primary 
                    : (theme === 'light' ? '#334155' : 'rgba(232, 234, 240, 0.85)')
                }}
              >
                <span>About</span>
                <span
                  className="absolute bottom-0 left-0 w-full h-[2px] rounded-full transition-transform duration-250 ease-out origin-left scale-x-0"
                  style={{
                    backgroundColor: isMounted ? accentClass.primary : '#4FD1C5',
                    transform: pathname === '/about' ? 'scaleX(1)' : 'scaleX(0)'
                  }}
                />
              </Link>
            </nav>

            {/* Search Bar */}
            <div className="flex items-center ml-2 xl:ml-4 shrink-0">
              <SearchBar />
            </div>

            {/* Separator */}
            <div className="h-5 w-[1px] bg-slate-300 dark:bg-white/10" />

            {/* Get Involved Button */}
            <div className="flex items-center">
              <Link
                id="desktop-get-involved"
                href="/get-involved"
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-200 border cursor-pointer focus:outline-none",
                  theme === 'light' 
                    ? 'bg-[#1E293B] text-white hover:bg-slate-700 border-slate-700 hover:shadow-md' 
                    : 'bg-gradient-to-r from-[#4FD1C5] to-[#B794F6] text-[#0A0E17] hover:opacity-90 border-transparent hover:shadow-[0_0_15px_rgba(79,209,197,0.35)]'
                )}
              >
                Get Involved
              </Link>
            </div>
          </div>

          {/* Mobile Right Controllers (Get Involved & Hamburger Combo) */}
          <div className="flex md:hidden items-center space-x-2">
            <SearchBar triggerClassName="w-10 h-10 p-0 flex items-center justify-center [&>span]:hidden [&>kbd]:hidden focus:ring-1 shrink-0 rounded-lg" />

            <Link
              href="/get-involved"
              className={cn(
                "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer focus:outline-none",
                theme === 'light' 
                  ? 'bg-[#1E293B] text-white border-slate-700' 
                  : 'bg-gradient-to-r from-[#4FD1C5] to-[#B794F6] text-[#0A0E17] border-transparent'
              )}
            >
              Join Us
            </Link>

            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "inline-flex items-center justify-center p-2 rounded-lg transition-colors focus:outline-none focus:ring-1",
                theme === 'light' 
                  ? 'text-slate-800 hover:bg-black/5 focus:ring-slate-400' 
                  : 'text-[#E8EAF0] hover:bg-white/[0.05] focus:ring-white/20'
              )}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-5 w-5" /> : <Menu className="block h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        id="mobile-menu"
        className={cn(
          'md:hidden overflow-y-auto transition-all duration-300 ease-in-out border-t',
          theme === 'light'
            ? 'bg-[#E4E9F2]/98 border-slate-300/40'
            : 'bg-[#0A0E17]/98 backdrop-blur-lg border-white/[0.05]',
          isOpen ? 'max-h-[85vh] py-4 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none'
        )}
      >
        <div className="px-4 space-y-6 pb-6">
          
          <div className="pt-2">
            <SearchBar triggerClassName="w-full text-left" />
          </div>

          <div className="space-y-1">
            <Link
              href="/"
              className={cn(
                'block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200'
              )}
              style={{
                backgroundColor: pathname === '/' 
                  ? (theme === 'light' ? 'rgba(79, 209, 197, 0.15)' : 'rgba(79, 209, 197, 0.08)') 
                  : 'transparent',
                color: pathname === '/' 
                  ? '#4FD1C5' 
                  : (theme === 'light' ? '#334155' : 'rgba(232, 234, 240, 0.9)')
              }}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
          </div>

          {/* Grouped Mobile Submenus */}
          {megaMenuCategories.map((category) => (
            <div key={category.title} className="space-y-2">
              <h4 className="px-4 text-[10px] font-mono tracking-widest uppercase opacity-45 font-bold">
                {category.title}
              </h4>
              <div className="space-y-1">
                {category.items.map((item) => {
                  const isSubActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all duration-200'
                      )}
                      style={{
                        backgroundColor: isSubActive 
                          ? (theme === 'light' ? 'rgba(79, 209, 197, 0.15)' : 'rgba(79, 209, 197, 0.08)') 
                          : 'transparent',
                        color: isSubActive 
                          ? '#4FD1C5' 
                          : (theme === 'light' ? '#475569' : 'rgba(232, 234, 240, 0.85)')
                      }}
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="w-4 h-4 opacity-75 text-[#4FD1C5]" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="pt-4 border-t border-slate-300/20 dark:border-white/5">
            <Link
              id="mobile-nav-link-get-involved"
              href="/get-involved"
              className={cn(
                'block px-4 py-2.5 rounded-lg text-sm font-bold text-center transition-all duration-200 focus:outline-none'
              )}
              style={{
                backgroundColor: 'rgba(79, 209, 197, 0.15)',
                color: '#4FD1C5'
              }}
              onClick={() => setIsOpen(false)}
            >
              Get Involved
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
