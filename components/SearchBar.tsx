'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  X, 
  FileText, 
  Scale, 
  BookOpen, 
  CornerDownLeft, 
  ChevronRight, 
  Info, 
  Layers, 
  AlertTriangle,
  History,
  Sparkles,
  Command,
  HelpCircle,
  Calendar,
  Settings,
  Database,
  Users
} from 'lucide-react';
import { useTheme } from './ThemeContext';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { MASTER_ARTICLES, Article } from '@/app/archive/ArchiveClient';
import { ENERGY_DETAILS } from '@/app/energy-comparisons/energyData';

export interface SearchItem {
  id: string;
  title: string;
  category: string;
  description: string;
  href: string;
  type: 'topic' | 'comparison' | 'paper';
  icon: React.ComponentType<{ className?: string }>;
  equations?: string;
  isPseudoscience?: boolean;
}

// Static index of core pages
const CORE_PAGES_INDEX: Omit<SearchItem, 'id'>[] = [
  {
    title: "What Is Zero-Point Energy?",
    category: "Quantum Theory",
    description: "Dirac sea history, ground states, field fluctuations, and subatomic quantum vacuum physics.",
    href: "/what-is-zpe",
    type: 'topic',
    icon: HelpCircle,
  },
  {
    title: "Casimir Effect Lab",
    category: "Quantum Theory",
    description: "Interactive wave alignment simulator, plate pressure forces, and vacuum energy equations.",
    href: "/casimir-effect",
    type: 'topic',
    icon: Layers,
  },
  {
    title: "Glossary Lexicon",
    category: "Quantum Theory",
    description: "Scholarly index of vacuum dynamics terms, thermodynamic laws, and mathematical constants.",
    href: "/glossary",
    type: 'topic',
    icon: BookOpen,
  },
  {
    title: "Free Energy Myth",
    category: "Reality Vetting",
    description: "Rigorous scientific deconstruction of perpetual motion claims and thermodynamic overunity violations.",
    href: "/free-energy-myth",
    type: 'topic',
    icon: AlertTriangle,
  },
  {
    title: "Quantum Energy Comparisons",
    category: "Reality Vetting",
    description: "ZPE contrasted with solar, thermal, kinetic, nuclear, wind, and fusion vectors.",
    href: "/energy-comparisons",
    type: 'topic',
    icon: Scale,
  },
  {
    title: "Engineering Applications",
    category: "Reality Vetting",
    description: "Real-world engineering limits, micro-cavities, and micro-actuators research.",
    href: "/applications",
    type: 'topic',
    icon: Settings,
  },
  {
    title: "Historical Timeline of ZPE",
    category: "Reality Vetting",
    description: "Tracing research boundaries from Planck's blackbody formula to modern day quantum vacuum labs.",
    href: "/timeline",
    type: 'topic',
    icon: Calendar,
  },
  {
    title: "Interpretations of Quantum Mechanics",
    category: "Quantum Theory",
    description: "Understanding vacuum perturbations via Copenhagen, Many-Worlds, and De Broglie-Bohm pilot-waves.",
    href: "/interpretations-of-i",
    type: 'topic',
    icon: Sparkles,
  },
  {
    title: "Quantum Database Archive",
    category: "Resources",
    description: "A database of 100+ peer-reviewed papers on vacuum systems and experimental results.",
    href: "/archive",
    type: 'topic',
    icon: Database,
  },
  {
    title: "Frequently Asked Questions",
    category: "Resources",
    description: "Direct academic clarifications on zero-point field theories and thermodynamic constraints.",
    href: "/faq",
    type: 'topic',
    icon: Info,
  },
  {
    title: "About the Project",
    category: "Resources",
    description: "Our academic mission, vetting standards, board credentials, and research methodologies.",
    href: "/about",
    type: 'topic',
    icon: Users,
  }
];

interface SearchBarProps {
  triggerClassName?: string;
}

export default function SearchBar({ triggerClassName }: SearchBarProps) {
  const { theme } = useTheme();
  const router = useRouter();
  
  const [isOpen, setIsOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [recentSearches, setRecentSearches] = React.useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  
  const inputRef = React.useRef<HTMLInputElement>(null);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  // Initialize search index
  const searchIndex = React.useMemo(() => {
    const items: SearchItem[] = [];

    // 1. Add core pages
    CORE_PAGES_INDEX.forEach((p, idx) => {
      items.push({
        id: `core-${idx}`,
        ...p
      });
    });

    // 2. Add energy comparisons
    Object.keys(ENERGY_DETAILS).forEach((key) => {
      const data = ENERGY_DETAILS[key];
      items.push({
        id: `comparison-${key}`,
        title: `${data.name} Comparison`,
        category: "Energy Comparisons",
        description: data.title || data.description,
        href: `/energy-comparisons/${key}`,
        type: 'comparison',
        icon: Scale
      });
    });

    // 3. Add archive articles
    MASTER_ARTICLES.forEach((article) => {
      items.push({
        id: `paper-${article.id}`,
        title: article.title,
        category: `Archive / ${article.category}`,
        description: article.summary,
        href: `/archive?id=${article.id}`,
        type: 'paper',
        icon: FileText,
        equations: article.equations,
        isPseudoscience: article.isPseudoscience
      });
    });

    return items;
  }, []);

  // Match items based on query using robust scoring
  const filteredResults = React.useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];

    const scored = searchIndex
      .map((item) => {
        const title = item.title.toLowerCase();
        const desc = item.description.toLowerCase();
        const cat = item.category.toLowerCase();
        
        let matches = false;
        let score = 0;

        // Perfect match
        if (title === q) {
          matches = true;
          score = 1000;
        } 
        // Starts with
        else if (title.startsWith(q)) {
          matches = true;
          score = 500;
        } 
        // Substring
        else if (title.includes(q)) {
          matches = true;
          score = 200 - title.indexOf(q);
        } 
        // Word matches
        else {
          const qWords = q.split(/\s+/);
          let matchedWords = 0;
          let wordScore = 0;
          for (const word of qWords) {
            if (title.includes(word)) {
              matchedWords++;
              wordScore += 50;
            } else if (desc.includes(word)) {
              matchedWords++;
              wordScore += 10;
            }
          }

          if (matchedWords === qWords.length) {
            matches = true;
            score = 100 + wordScore;
          } 
          // Sequential match
          else {
            let qIdx = 0;
            for (let i = 0; i < title.length; i++) {
              if (title[i] === q[qIdx]) {
                qIdx++;
                if (qIdx === q.length) break;
              }
            }
            if (qIdx === q.length) {
              matches = true;
              score = 30;
            }
          }
        }

        return { item, matches, score };
      })
      .filter((res) => res.matches)
      .sort((a, b) => b.score - a.score);

    return scored.map((res) => res.item);
  }, [query, searchIndex]);

  // Handle Ctrl+K / Cmd+K global listener
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Load and save recent searches
  React.useEffect(() => {
    const saved = localStorage.getItem('izpe_recent_searches');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const timer = setTimeout(() => {
          setRecentSearches(parsed);
        }, 0);
        return () => clearTimeout(timer);
      } catch (e) {
        // Safe catch
      }
    }
  }, []);

  const saveSearch = (text: string) => {
    const filtered = recentSearches.filter((s) => s !== text);
    const updated = [text, ...filtered].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('izpe_recent_searches', JSON.stringify(updated));
  };

  const removeRecentSearch = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    const updated = recentSearches.filter((s) => s !== text);
    setRecentSearches(updated);
    localStorage.setItem('izpe_recent_searches', JSON.stringify(updated));
  };

  const handleOpen = () => {
    setIsOpen(true);
    setSelectedIndex(0);
    setQuery('');
  };

  const handleClose = () => {
    setIsOpen(false);
    setQuery('');
  };

  // Auto focus input when opened
  React.useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Keep selected item in view in scroll container
  React.useEffect(() => {
    if (scrollContainerRef.current) {
      const activeElement = scrollContainerRef.current.querySelector('[data-active="true"]');
      if (activeElement) {
        activeElement.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  // Handle key navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const count = query ? filteredResults.length : recentSearches.length;
      if (count > 0) {
        setSelectedIndex((prev) => (prev + 1) % count);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const count = query ? filteredResults.length : recentSearches.length;
      if (count > 0) {
        setSelectedIndex((prev) => (prev - 1 + count) % count);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (query && filteredResults[selectedIndex]) {
        navigate(filteredResults[selectedIndex]);
      } else if (!query && recentSearches[selectedIndex]) {
        setQuery(recentSearches[selectedIndex]);
        setSelectedIndex(0);
      }
    }
  };

  const navigate = (item: SearchItem) => {
    saveSearch(query || item.title);
    handleClose();
    router.push(item.href);
  };

  const highlightMatches = (text: string, q: string) => {
    if (!q) return <span>{text}</span>;
    const words = q.split(/\s+/).filter(Boolean);
    if (words.length === 0) return <span>{text}</span>;

    // Create regex matching all query words (case-insensitive)
    const pattern = `(${words.map((w) => w.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')).join('|')})`;
    const parts = text.split(new RegExp(pattern, 'gi'));

    return (
      <span>
        {parts.map((part, index) => {
          const isMatch = words.some((w) => part.toLowerCase() === w.toLowerCase());
          return isMatch ? (
            <mark key={index} className="bg-[#4FD1C5]/30 text-[#4FD1C5] font-semibold rounded-sm px-0.5 select-none">
              {part}
            </mark>
          ) : (
            part
          );
        })}
      </span>
    );
  };

  return (
    <>
      {/* Trigger Button - styled like a premium search input bar */}
      <button
        id="search-trigger-btn"
        onClick={handleOpen}
        className={cn(
          "group relative flex items-center gap-3 px-3 py-2 rounded-xl border text-left transition-all duration-300 focus:outline-none focus:ring-1 cursor-pointer w-48 lg:w-56 xl:w-64",
          theme === 'light'
            ? "bg-slate-100 hover:bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-700 hover:shadow-sm focus:ring-slate-400"
            : "bg-white/[0.03] hover:bg-white/[0.06] border-white/5 text-slate-400 hover:text-slate-200 hover:shadow-md focus:ring-white/20",
          triggerClassName
        )}
        aria-label="Search archive"
      >
        <Search className="w-4 h-4 text-[#4FD1C5]" />
        <span className="text-xs font-sans tracking-wide truncate flex-1">Search archive...</span>
        
        {/* Cmd/Ctrl + K helper key indicator */}
        <kbd className={cn(
          "hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-sans font-medium border shadow-[0_1px_0px_rgba(0,0,0,0.1)] transition-colors select-none",
          theme === 'light'
            ? "bg-white border-slate-200 text-slate-400"
            : "bg-[#090E16]/80 border-white/10 text-slate-500"
        )}>
          <Command className="w-2.5 h-2.5" />
          <span>K</span>
        </kbd>
      </button>

      {/* Floating search icon overlay triggers (reusable elsewhere) */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 md:pt-32">
            
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#02050A]/70 backdrop-blur-md"
              onClick={handleClose}
            />

            {/* Main Command Console Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onKeyDown={handleKeyDown}
              className={cn(
                "relative w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[70vh]",
                theme === 'light'
                  ? "bg-white border-slate-200 text-slate-800 shadow-slate-200/40"
                  : "bg-[#0A0F1D] border-white/10 text-slate-200 shadow-black/80"
              )}
            >
              
              {/* Top Search input zone */}
              <div className={cn(
                "flex items-center gap-3 px-4 py-4 border-b",
                theme === 'light' ? "border-slate-100" : "border-white/5"
              )}>
                <Search className="w-5 h-5 text-[#4FD1C5] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  placeholder="Type to search core theory, comparisons, or papers..."
                  className={cn(
                    "w-full bg-transparent text-sm focus:outline-none border-none placeholder-slate-500 text-slate-100",
                    theme === 'light' ? "text-slate-800" : "text-white"
                  )}
                  aria-label="Search inputs"
                />
                
                {query && (
                  <button
                    onClick={() => {
                      setQuery('');
                      setSelectedIndex(0);
                    }}
                    className={cn(
                      "p-1 rounded-lg transition-colors hover:bg-white/10",
                      theme === 'light' ? "text-slate-400 hover:bg-slate-100" : "text-slate-500"
                    )}
                    aria-label="Clear query"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={handleClose}
                  className={cn(
                    "text-xs px-2.5 py-1 rounded-lg border font-mono tracking-wide select-none transition-colors",
                    theme === 'light'
                      ? "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-500"
                      : "bg-[#090D16] border-white/10 hover:bg-white/5 text-slate-400"
                  )}
                >
                  ESC
                </button>
              </div>

              {/* Scrollable Result list */}
              <div
                ref={scrollContainerRef}
                className="flex-1 overflow-y-auto p-3 space-y-4 max-h-[50vh]"
              >
                
                {/* 1. Case: Query is empty - Show Recent Searches and popular quick links */}
                {!query && (
                  <div className="space-y-5 py-2 px-1">
                    
                    {/* Recent searches */}
                    {recentSearches.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-slate-500 uppercase font-bold px-2">
                          <History className="w-3.5 h-3.5" />
                          <span>Recent Searches</span>
                        </div>
                        <div className="space-y-1">
                          {recentSearches.map((search, idx) => (
                            <div
                              key={search}
                              onClick={() => setQuery(search)}
                              data-active={selectedIndex === idx}
                              className={cn(
                                "flex items-center justify-between px-3 py-2 rounded-xl text-xs cursor-pointer transition-colors group",
                                selectedIndex === idx
                                  ? theme === 'light' ? "bg-slate-100 text-slate-950" : "bg-white/[0.04] text-white"
                                  : theme === 'light' ? "hover:bg-slate-50 text-slate-600" : "hover:bg-white/[0.01] text-slate-400"
                              )}
                            >
                              <div className="flex items-center gap-2.5 truncate">
                                <History className="w-3.5 h-3.5 opacity-40 shrink-0" />
                                <span className="truncate">{search}</span>
                              </div>
                              <button
                                onClick={(e) => removeRecentSearch(e, search)}
                                className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-white/10 text-slate-500 transition-opacity"
                                aria-label="Delete recent search"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Popular search terms / Topics */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-slate-500 uppercase font-bold px-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#4FD1C5]" />
                        <span>Featured Quick Links</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {searchIndex.slice(0, 6).map((item) => (
                          <div
                            key={item.id}
                            onClick={() => navigate(item)}
                            className={cn(
                              "flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all duration-250 border border-transparent",
                              theme === 'light'
                                ? "bg-slate-50/60 hover:bg-white hover:border-slate-200 hover:shadow-sm"
                                : "bg-white/[0.02] hover:bg-[#12192B] hover:border-white/5 hover:shadow-md"
                            )}
                          >
                            <div className={cn(
                              "p-1.5 rounded-lg shrink-0",
                              theme === 'light' ? "bg-slate-100" : "bg-[#090E17]"
                            )}>
                              <item.icon className="w-3.5 h-3.5 text-[#4FD1C5]" />
                            </div>
                            <div className="space-y-0.5 truncate">
                              <h5 className="text-xs font-sans font-semibold text-slate-300"
                                style={{ color: theme === 'light' ? '#1E293B' : undefined }}>
                                {item.title}
                              </h5>
                              <p className="text-[10px] text-slate-500 truncate leading-tight">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

                {/* 2. Case: Query has text - Show matching results grouped by category */}
                {query && filteredResults.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[10px] font-mono tracking-wider text-slate-500 uppercase font-bold px-2 flex justify-between">
                      <span>Matches Found</span>
                      <span>{filteredResults.length} {filteredResults.length === 1 ? 'item' : 'items'}</span>
                    </div>

                    <div className="space-y-1">
                      {filteredResults.map((item, idx) => {
                        const isSelected = selectedIndex === idx;
                        return (
                          <div
                            key={item.id}
                            onClick={() => navigate(item)}
                            data-active={isSelected}
                            className={cn(
                              "flex items-start justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 border relative group",
                              isSelected
                                ? theme === 'light'
                                  ? "bg-slate-100/90 border-slate-300 text-slate-900 shadow-sm"
                                  : "bg-white/[0.05] border-white/10 text-white shadow-md"
                                : theme === 'light'
                                  ? "bg-transparent border-transparent hover:bg-slate-50 text-slate-700"
                                  : "bg-transparent border-transparent hover:bg-white/[0.01] text-slate-300"
                            )}
                          >
                            <div className="flex items-start gap-3.5 flex-1 min-w-0">
                              <div className={cn(
                                "p-2 rounded-xl shrink-0 mt-0.5",
                                isSelected
                                  ? theme === 'light' ? "bg-slate-200" : "bg-[#131B2D]"
                                  : theme === 'light' ? "bg-slate-100" : "bg-[#090E17]"
                              )}>
                                <item.icon className="w-4 h-4 text-[#4FD1C5]" />
                              </div>

                              <div className="space-y-1 truncate flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <h4 className="text-sm font-sans font-semibold tracking-wide">
                                    {highlightMatches(item.title, query)}
                                  </h4>
                                  <span className={cn(
                                    "text-[9px] font-mono uppercase tracking-wider font-bold rounded px-1.5 py-0.5 border",
                                    item.type === 'topic'
                                      ? "text-teal-400 bg-teal-400/10 border-teal-400/20"
                                      : item.type === 'comparison'
                                        ? "text-indigo-400 bg-indigo-400/10 border-indigo-400/20"
                                        : "text-purple-400 bg-purple-400/10 border-purple-400/20"
                                  )}>
                                    {item.category}
                                  </span>

                                  {item.isPseudoscience && (
                                    <span className="text-[9px] font-mono uppercase tracking-wider font-bold rounded px-1.5 py-0.5 text-amber-500 bg-amber-500/10 border-amber-500/20">
                                      Myth Vetted
                                    </span>
                                  )}
                                </div>

                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal line-clamp-1">
                                  {highlightMatches(item.description, query)}
                                </p>

                                {/* Displays formulas if present */}
                                {item.equations && (
                                  <div className={cn(
                                    "text-[10px] font-mono font-medium p-1 px-2 rounded border border-dashed w-max max-w-full truncate mt-1 bg-black/10 text-slate-400",
                                    isSelected ? "border-[#4FD1C5]/30 bg-black/30 text-teal-400" : "border-white/5"
                                  )}>
                                    {item.equations}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center self-center shrink-0 pl-2">
                              {isSelected ? (
                                <div className="flex items-center gap-1.5 text-[10px] font-mono text-teal-400">
                                  <span>Go</span>
                                  <CornerDownLeft className="w-3.5 h-3.5" />
                                </div>
                              ) : (
                                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-60 text-slate-500 transition-opacity" />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 3. Case: Query has text but NO results found */}
                {query && filteredResults.length === 0 && (
                  <div className="text-center py-12 space-y-3">
                    <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto">
                      <AlertTriangle className="w-5 h-5 text-amber-500" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-sans font-semibold text-slate-200"
                        style={{ color: theme === 'light' ? '#1E293B' : undefined }}>
                        No matches found
                      </h4>
                      <p className="text-xs text-slate-500 max-w-xs mx-auto">
                        No articles, comparisons, or papers matched &quot;{query}&quot;. Try adjusting your keywords.
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom Hotkeys/Legend */}
              <div className={cn(
                "px-4 py-2.5 border-t flex items-center justify-between text-[10px] font-mono tracking-wide text-slate-500 select-none",
                theme === 'light' ? "border-slate-100 bg-slate-50/50" : "border-white/5 bg-[#070B14]"
              )}>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <kbd className={cn("px-1 py-0.5 rounded border", theme === 'light' ? "bg-white border-slate-200" : "bg-[#090D16] border-white/10")}>↑↓</kbd>
                    <span>to navigate</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className={cn("px-1 py-0.5 rounded border", theme === 'light' ? "bg-white border-slate-200" : "bg-[#090D16] border-white/10")}>Enter</kbd>
                    <span>to select</span>
                  </span>
                </div>
                <div>
                  <span className="flex items-center gap-1">
                    <kbd className={cn("px-1 py-0.5 rounded border", theme === 'light' ? "bg-white border-slate-200" : "bg-[#090D16] border-white/10")}>Esc</kbd>
                    <span>to close</span>
                  </span>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
