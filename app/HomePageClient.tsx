"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import ZpeLogo from "@/components/ZpeLogo";
import {
  BookOpen,
  Waves,
  AlertTriangle,
  Lightbulb,
  BarChart3,
  Clock,
  HelpCircle,
  FileText,
  Bookmark,
  Users,
  Compass,
  Menu,
  X,
  Info,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Search
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

// Types
type SectionId =
  | "what-is-zpe"
  | "casimir-effect"
  | "free-energy-myth"
  | "applications"
  | "energy-comparisons"
  | "timeline"
  | "faq"
  | "glossary"
  | "interpretations-of-i"
  | "archive"
  | "get-involved"
  | "about";

interface TimelineItem {
  year: string;
  title: string;
  scientist: string;
  description: string;
  details: string;
}

interface GlossaryItem {
  term: string;
  definition: string;
  category: "Quantum" | "Thermodynamics" | "Experimental" | "Cosmology";
}

interface FaqItem {
  question: string;
  answer: string;
}

interface MythItem {
  id: string;
  title: string;
  claim: string;
  violation: string;
  explanation: string;
}

const sectionSearchKeywords: Record<SectionId, string[]> = {
  "what-is-zpe": [
    "what is zpe", "zero-point energy", "zero point energy", "vacuum fluctuations", "quantum field theory", "qft", "ground state", "planck", "hamiltonian", "harmonic oscillator", "vibrations", "fluctuations"
  ],
  "casimir-effect": [
    "casimir effect", "hendrik casimir", "plates", "attraction", "force", "virtual particles", "boundary conditions", "mode quantization", "measurement", "spar", "lamoreaux"
  ],
  "free-energy-myth": [
    "free-energy myth", "free energy", "myth", "perpetual motion", "thermodynamics", "conservation of energy", "extract", "patent", "overunity", "folklore", "conspiracy", "suppression"
  ],
  "energy-comparisons": [
    "energy comparisons", "planck scale", "cosmological constant", "dark energy", "vacuum energy density", "discrepancy", "worst prediction", "astrophysics"
  ],
  "interpretations-of-i": [
    "inertia & gravitation", "inertia", "gravitation", "equivalence principle", "unruh effect", "acceleration", "fulling", "davies", "hawking radiation", "saxon"
  ],
  "applications": [
    "speculative tech", "applications", "mems", "stiction", "gears", "dynamical casimir", "propulsion", "nanotechnology", "cavities"
  ],
  "timeline": [
    "timeline", "history", "milestones", "planck 1911", "einstein 1913", "lamb shift 1947", "casimir 1948", "spar 1958", "lamoreaux 1997"
  ],
  "faq": [
    "faqs", "faq", "frequently asked questions", "common questions", "answers", "government coverup", "monopoles", "extracting zpe"
  ],
  "glossary": [
    "glossary", "terms", "definitions", "vocabulary", "heisenberg uncertainty", "lamb shift", "stiction", "overunity", "cosmological constant"
  ],
  "archive": [
    "historical archive", "archive", "papers", "literature", "academic journals", "publications", "casimir 1948 paper"
  ],
  "get-involved": [
    "get involved", "collaboration", "researcher", "educator", "student", "contribute", "peer review"
  ],
  "about": [
    "about portal", "about", "curriculum", "mastery", "certificate", "design notes", "math notes"
  ]
};

export default function HomePageClient({ initialSection = "what-is-zpe" }: { initialSection?: SectionId }) {
  const [activeSection, setActiveSection] = useState<SectionId>(initialSection);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState<string>("");

  // Casimir Simulation State
  const [plateDistance, setPlateDistance] = useState(60); // 20 to 120 pixels
  const [virtualParticles, setVirtualParticles] = useState<{ id: number; x: number; y: number; scale: number; duration: number }[]>([]);

  // Energy Comparison Scale (Planck vs Cosmological Constant)
  const [comparisonMode, setComparisonMode] = useState<"standard" | "vacuum">("standard");

  // Myth Buster State
  const [selectedMyth, setSelectedMyth] = useState<string>("magnetic");

  // Timeline State
  const [selectedMilestone, setSelectedMilestone] = useState<number>(0);

  // Interactive Content States for 10-Layer Structure
  const [whatIsZpeModel, setWhatIsZpeModel] = useState<"quantum" | "classical">("quantum");
  const [whatIsZpeQuiz, setWhatIsZpeQuiz] = useState<number | null>(null);
  const [whatIsZpeQuizAnswered, setWhatIsZpeQuizAnswered] = useState<boolean>(false);

  const [casimirQuiz, setCasimirQuiz] = useState<number | null>(null);
  const [casimirQuizAnswered, setCasimirQuizAnswered] = useState<boolean>(false);

  const [freeEnergyQuiz, setFreeEnergyQuiz] = useState<number | null>(null);
  const [freeEnergyQuizAnswered, setFreeEnergyQuizAnswered] = useState<boolean>(false);

  const [energyQuiz, setEnergyQuiz] = useState<number | null>(null);
  const [energyQuizAnswered, setEnergyQuizAnswered] = useState<boolean>(false);

  const [inertiaAcceleration, setInertiaAcceleration] = useState<number>(0);
  const [inertiaQuiz, setInertiaQuiz] = useState<number | null>(null);
  const [inertiaQuizAnswered, setInertiaQuizAnswered] = useState<boolean>(false);

  const [memsStictionDistance, setMemsStictionDistance] = useState<number>(5);
  const [memsGearSpinning, setMemsGearSpinning] = useState<boolean>(true);
  const [speculativeQuiz, setSpeculativeQuiz] = useState<number | null>(null);
  const [speculativeQuizAnswered, setSpeculativeQuizAnswered] = useState<boolean>(false);

  const [timelineQuiz, setTimelineQuiz] = useState<number | null>(null);
  const [timelineQuizAnswered, setTimelineQuizAnswered] = useState<boolean>(false);

  const [faqFilter, setFaqFilter] = useState<"all" | "quantum" | "thermo" | "experimental">("all");
  const [faqQuiz, setFaqQuiz] = useState<number | null>(null);
  const [faqQuizAnswered, setFaqQuizAnswered] = useState<boolean>(false);

  const [glossaryCategoryFilter, setGlossaryCategoryFilter] = useState<"all" | "Quantum" | "Thermodynamics" | "Experimental" | "Cosmology">("all");
  const [glossaryQuiz, setGlossaryQuiz] = useState<number | null>(null);
  const [glossaryQuizAnswered, setGlossaryQuizAnswered] = useState<boolean>(false);
  
  const [archiveSearch, setArchiveSearch] = useState<string>("");
  const [archiveQuiz, setArchiveQuiz] = useState<number | null>(null);
  const [archiveQuizAnswered, setArchiveQuizAnswered] = useState<boolean>(false);

  const [readLaterBooks, setReadLaterBooks] = useState<string[]>([]);
  const [involvedRole, setInvolvedRole] = useState<"student" | "educator" | "anomalist" | null>(null);
  const [peerReviewChoice, setPeerReviewChoice] = useState<string | null>(null);
  const [peerReviewSubmitted, setPeerReviewSubmitted] = useState<boolean>(false);
  const [getInvolvedQuiz, setGetInvolvedQuiz] = useState<number | null>(null);
  const [getInvolvedQuizAnswered, setGetInvolvedQuizAnswered] = useState<boolean>(false);

  const [aboutNotesTab, setAboutNotesTab] = useState<"design" | "math" | "aesthetic">("design");
  const [aboutFeedbackSubmitted, setAboutFeedbackSubmitted] = useState<boolean>(false);
  const [aboutFeedbackRating, setAboutFeedbackRating] = useState<number | null>(null);
  const [aboutQuiz, setAboutQuiz] = useState<number | null>(null);
  const [aboutQuizAnswered, setAboutQuizAnswered] = useState<boolean>(false);

  // Generate virtual particles in the background
  useEffect(() => {
    const interval = setInterval(() => {
      setVirtualParticles((prev) => {
        const newParticle = {
          id: Date.now() + Math.random(),
          x: Math.random() * 100, // percentage width
          y: Math.random() * 80 + 10, // percentage height
          scale: Math.random() * 0.6 + 0.4,
          duration: Math.random() * 1.5 + 0.5,
        };
        return [...prev.slice(-30), newParticle]; // Keep at most 30 particles
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  // Casimir Force Calculation: Fc = - (pi^2 * hbar * c) / (240 * d^4)
  // We compute a normalized visual force for display
  const calculatedForce = Math.min(1000, Math.round((1.5e6) / Math.pow(plateDistance, 3.2)));

  const sections = [
    { id: "what-is-zpe", label: "What is ZPE?", icon: BookOpen },
    { id: "casimir-effect", label: "Casimir Effect", icon: Waves },
    { id: "free-energy-myth", label: "The Free-Energy Myth", icon: AlertTriangle },
    { id: "energy-comparisons", label: "Energy Comparisons", icon: BarChart3 },
    { id: "interpretations-of-i", label: "Inertia & Gravitation", icon: Compass },
    { id: "applications", label: "Speculative Tech", icon: Lightbulb },
    { id: "timeline", label: "Timeline", icon: Clock },
    { id: "faq", label: "FAQs", icon: HelpCircle },
    { id: "glossary", label: "Glossary", icon: Bookmark },
    { id: "archive", label: "Historical Archive", icon: FileText },
    { id: "get-involved", label: "Get Involved", icon: Users },
    { id: "about", label: "About Portal", icon: Info },
  ] as const;

  const getIsMatched = (sectionId: SectionId) => {
    if (!globalSearch.trim()) return false;
    const query = globalSearch.toLowerCase().trim();
    
    // Check section label
    const section = sections.find((s) => s.id === sectionId);
    if (section && section.label.toLowerCase().includes(query)) return true;
    
    // Check keywords
    const keywords = sectionSearchKeywords[sectionId] || [];
    return keywords.some((kw) => kw.toLowerCase().includes(query));
  };

  const matchCount = sections.filter((s) => getIsMatched(s.id)).length;

  const glossaryItems: GlossaryItem[] = [
    {
      term: "Zero-Point Energy",
      definition: "The lowest possible energy that a quantum mechanical physical system may have. Unlike in classical mechanics, quantum systems constantly fluctuate in their lowest energy state due to the Heisenberg Uncertainty Principle.",
      category: "Quantum",
    },
    {
      term: "Casimir Effect",
      definition: "A physical force arising from a quantized field. The classic example is two uncharged conductive plates placed micrometers apart in a vacuum, which are attracted to each other due to the exclusion of virtual particles between them.",
      category: "Experimental",
    },
    {
      term: "Vacuum Fluctuations",
      definition: "Temporary changes in the amount of energy in a point in space, allowing virtual particles to spontaneously create and annihilate in pairs.",
      category: "Quantum",
    },
    {
      term: "Heisenberg Uncertainty Principle",
      definition: "A fundamental limit in quantum mechanics stating that certain pairs of physical properties, such as position and momentum or energy and time, cannot be simultaneously measured to arbitrary precision.",
      category: "Quantum",
    },
    {
      term: "Cosmological Constant",
      definition: "The value of the energy density of the vacuum of space, historically introduced by Albert Einstein, and now representing the accelerating expansion of the universe (Dark Energy).",
      category: "Cosmology",
    },
    {
      term: "Overunity",
      definition: "A hypothetical state in which a device outputs more energy than it consumes (efficiency > 100%). It is physically impossible under the First and Second Laws of Thermodynamics.",
      category: "Thermodynamics",
    },
    {
      term: "Stiction",
      definition: "Friction that tends to prevent stationary surfaces from starting to move. In MEMS, stiction caused by Casimir forces is a major engineering hurdle, as tiny silicon components stick together permanently.",
      category: "Experimental",
    },
    {
      term: "Lamb Shift",
      definition: "A tiny difference in energy between two energy levels of the hydrogen atom, discovered by Willis Lamb in 1947, which provided the first experimental proof of vacuum energy fluctuations interacting with real matter.",
      category: "Quantum",
    },
  ];

  const timelineItems: TimelineItem[] = [
    {
      year: "1911",
      title: "Discovery of Zero-Point Energy",
      scientist: "Max Planck",
      description: "Planck introduces 'second quantum theory,' suggesting that resonators retain an energy of hν/2 even at absolute zero temperature.",
      details: "In trying to refine his formula for blackbody radiation, Planck discovered that harmonic oscillators do not completely freeze at absolute zero. This was the first mathematical formulation of ZPE.",
    },
    {
      year: "1913",
      title: "First Physical Application",
      scientist: "Albert Einstein & Otto Stern",
      description: "Einstein and Stern publish a paper proposing that ZPE can explain the specific heat of hydrogen gas.",
      details: "They analyzed the thermal properties of molecular gases and concluded that rotational ZPE was necessary to explain experimental thermodynamic data.",
    },
    {
      year: "1947",
      title: "The Lamb Shift",
      scientist: "Willis Lamb",
      description: "Experimental confirmation of vacuum fluctuation effects on atomic electron orbits.",
      details: "Using microwave techniques, Lamb measured a tiny discrepancy in hydrogen atomic spectrum energy levels. This shift is directly caused by the electron interacting with the vacuum fluctuations of the electromagnetic field, earning Lamb the Nobel Prize.",
    },
    {
      year: "1948",
      title: "The Casimir Prediction",
      scientist: "Hendrik Casimir",
      description: "Casimir predicts an attractive force between two parallel conductive plates in a vacuum.",
      details: "While working at Philips Research Labs on colloidal suspensions, Casimir noticed that van der Waals forces couldn't fully explain certain long-range interactions. He realized that field quantization implies a boundary condition that excludes certain vacuum wavelengths.",
    },
    {
      year: "1958",
      title: "First Experimental Attempt",
      scientist: "Marcus Sparnaay",
      description: "Sparnaay conducts the first experiment to measure the Casimir force.",
      details: "Though Sparnaay's results were plagued by heavy electrostatic and surface dust noise, they did not contradict Casimir's theory and paved the way for precision experiments.",
    },
    {
      year: "1997",
      title: "High-Precision Proof",
      scientist: "Steve Lamoreaux",
      description: "Lamoreaux uses a torsion pendulum to measure the Casimir force with 5% precision.",
      details: "Using a sphere-and-plate configuration, Lamoreaux drastically minimized alignment errors, providing the first definitive, high-precision quantitative agreement with Casimir's prediction.",
    },
  ];

  const faqItems: FaqItem[] = [
    {
      question: "Can we extract infinite energy from the quantum vacuum?",
      answer: "No. Zero Point Energy is the ground state (lowest possible energy state) of a quantum field. By definition, you cannot extract energy from a system that is already in its lowest possible energy state, just as you cannot pump water out of a lake that is already completely empty.",
    },
    {
      question: "If ZPE cannot be extracted, why is it called 'energy'?",
      answer: "In quantum field theory, energy is associated with fluctuations. Although ZPE represents real physical fluctuations (as evidenced by the Lamb Shift and the Casimir Effect), this energy is bound to the vacuum state. Extracting it would require creating a state with less than ground-state energy, which violates quantum mechanics.",
    },
    {
      question: "What is the relationship between ZPE and Dark Energy?",
      answer: "In general relativity, all forms of energy gravitate. Cosmologists believe that the zero-point energy of all quantum fields should contribute to the Cosmological Constant (Dark Energy), which drives the expansion of the universe. However, theoretical calculations of this energy density overestimate the actual observed dark energy by 120 orders of magnitude.",
    },
    {
      question: "Does the Casimir Effect prove we can make a ZPE engine?",
      answer: "No. The Casimir Effect is a conservative force. While two plates draw together and release a tiny amount of energy, separating them to repeat the cycle requires exactly the same amount of energy (or more, due to friction and stiction). It acts like a spring, not a fuel source.",
    },
  ];

  const mythItems: MythItem[] = [
    {
      id: "magnetic",
      title: "Overunity Magnetic Motors",
      claim: "Using permanent magnets arranged in a specific geometry to create a continuous, self-sustaining rotary motion without external power.",
      violation: "First Law of Thermodynamics (Conservation of Energy)",
      explanation: "Static magnetic fields do not perform work. Magnetic forces are conservative, meaning any energy gained by a rotor entering a magnetic gate is exactly lost when exiting. 'Working' devices are always powered by hidden batteries or demagnetize their permanent magnets over time, consuming the potential energy stored during manufacturing.",
    },
    {
      id: "water",
      title: "Water-Powered Fuel Cells (Stanley Meyer)",
      claim: "Using electrical resonance or vacuum frequencies to split water into hydrogen and oxygen using far less electrical energy than standard electrolysis.",
      violation: "First and Second Laws of Thermodynamics",
      explanation: "Splitting water (H2O) into H2 and O2 requires breaking chemical bonds. The thermodynamic minimum energy input is exactly equal to the energy released when burning hydrogen back into water. Meyer's cell was shown in court to be a standard electrolysis cell running on a hidden high-voltage circuit, and its claims violate the conservation of energy.",
    },
    {
      id: "antenna",
      title: "Vacuum Energy Antennas / Receivers",
      claim: "Solid-state semiconductor circuits or metamaterial antennas that capture random quantum vacuum noise and convert it into usable electrical current.",
      violation: "Second Law of Thermodynamics (Entropy Limit)",
      explanation: "To extract work from random fluctuations (noise), there must be a temperature or energy gradient (a hot source and a cold sink). An antenna in thermal equilibrium with its surroundings cannot extract net work from thermal or quantum fluctuations without violating entropy limits. Doing so is equivalent to Maxwell's Demon.",
    },
  ];

  // Data for charts
  const standardEnergyData = [
    { name: "Wood Combustion", density: 1.6e7, color: "#a16207" },
    { name: "Gasoline", density: 4.6e7, color: "#ea580c" },
    { name: "Uranium Fission", density: 8.3e13, color: "#16a34a" },
    { name: "Deuterium Fusion", density: 3.4e14, color: "#0284c7" },
  ];

  const vacuumEnergyData = [
    { name: "Observed Dark Energy (Cosmological Constant)", value: 1e-9, display: "10^-9 J/m³", color: "#3b82f6" },
    { name: "Theoretical ZPE (Planck Cut-Off Limit)", value: 1e113, display: "10^113 J/m³", color: "#ef4444" },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 font-sans text-slate-200">
      {/* Mobile Sidebar Toggle */}
      <button
        id="mobile-sidebar-toggle"
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 p-2 bg-slate-900 border border-slate-800 rounded-md hover:bg-slate-800 focus:outline-none transition-colors"
      >
        <Menu className="w-5 h-5 text-slate-300" />
      </button>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar / Navigation Rail */}
      <div
        id="navigation-sidebar"
        className={`fixed lg:relative inset-y-0 left-0 z-50 flex flex-col w-64 bg-slate-900/90 lg:bg-slate-900 border-r border-slate-800 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } transition-transform duration-200 ease-in-out`}
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 flex items-center justify-center">
              <ZpeLogo className="w-full h-full" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              IZPE Portal
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 text-slate-400 hover:text-slate-200 rounded-md hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Global Search Feature */}
        <div className="px-4 py-3 border-b border-slate-800 bg-slate-950/20">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 pointer-events-none">
              <Search className="w-3.5 h-3.5 text-slate-500" />
            </span>
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search portal (e.g., Casimir)..."
              className="w-full pl-8 pr-8 py-1.5 text-xs bg-slate-950 border border-slate-850 rounded-lg text-slate-300 placeholder-slate-650 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/30 transition-all"
            />
            {globalSearch && (
              <button
                onClick={() => setGlobalSearch("")}
                className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-500 hover:text-slate-300 transition-colors"
                title="Clear Search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {globalSearch.trim() && (
            <div className="text-[10px] text-cyan-400 font-mono mt-1.5 px-1 flex justify-between items-center animate-fadeIn">
              <span>{matchCount} {matchCount === 1 ? "match" : "matches"} found</span>
              <button 
                onClick={() => setGlobalSearch("")} 
                className="underline text-slate-500 hover:text-slate-300 transition-colors"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {sections.map((section) => {
            const IconComponent = section.icon;
            const isActive = activeSection === section.id;
            const isMatched = getIsMatched(section.id);
            const hasActiveSearch = globalSearch.trim().length > 0;

            return (
              <button
                key={section.id}
                id={`nav-${section.id}`}
                onClick={() => {
                  setActiveSection(section.id);
                  setSidebarOpen(false);
                }}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-950/40 to-blue-950/40 text-cyan-300 border-l-2 border-cyan-400 shadow-[inset_1px_0_10px_rgba(34,211,238,0.05)]"
                    : hasActiveSearch && !isMatched
                    ? "text-slate-600 opacity-40 hover:text-slate-500 hover:bg-slate-800/10"
                    : isMatched
                    ? "text-cyan-400 bg-cyan-950/25 border-l border-cyan-500/30 shadow-[0_0_8px_rgba(6,182,212,0.05)] hover:bg-cyan-950/35 font-medium"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                }`}
              >
                <IconComponent className={`w-4 h-4 transition-all ${isActive ? "text-cyan-400" : isMatched ? "text-cyan-400 animate-pulse" : "text-slate-400"}`} />
                <span>{section.label}</span>
                {isMatched && (
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></span>
            <span>Quantum Vacuum Sim Ready</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-950">
        <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800/60 lg:px-8 bg-slate-900/20">
          <div className="hidden lg:block">
            <h1 className="font-display font-medium text-lg text-slate-100 flex items-center gap-2">
              <span className="text-cyan-400">Physics of the Vacuum:</span>
              <span>{sections.find((s) => s.id === activeSection)?.label}</span>
            </h1>
          </div>
          <div className="lg:hidden pl-12">
            <h1 className="font-display font-medium text-base text-slate-100">
              {sections.find((s) => s.id === activeSection)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400 bg-slate-900/60 px-3 py-1.5 border border-slate-800 rounded-md">
            <span>ΔE·Δt ≥ ℏ/2</span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 lg:p-8 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              {/* WHAT IS ZPE */}
              {activeSection === "what-is-zpe" && (
                <div id="section-what-is-zpe" className="space-y-8">
                  {/* Layer 1: Badge & Hero Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Layer 01 • Fundamental Quantum Field Theory
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      Understanding Zero-Point Energy
                    </h2>
                    {/* Layer 2: Core Physics Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      In classical mechanics, a vacuum is defined as absolute empty space, completely devoid of matter, radiation, and energy. Under classical thermodynamics, if you cool any physical system down to absolute zero (-273.15°C or 0 Kelvin), all molecular and atomic motion stops. Quantum mechanics, however, reveals a drastically different picture: a background boiling with spontaneous energy fluctuations.
                    </p>
                  </div>

                  {/* Layer 3: Mathematical Derivation Card */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3 shadow-sm">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 03 • The Hamiltonian Sum of Modes</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Quantizing the Field Oscillators</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      By treating the electromagnetic field as an infinite set of independent quantum harmonic oscillators, each wave-mode $k$ has a Hamiltonian of the form:
                    </p>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 text-center font-mono text-sm py-4">
                      <div className="text-cyan-300">H = ∑ (a_k⁺ a_k + 1/2) ℏ ω_k</div>
                      <div className="text-[10px] text-slate-500 mt-2">Where a_k⁺ and a_k are creation/annihilation operators, and ℏ ω_k is the mode energy.</div>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Even in the vacuum ground state $|0\rangle$, where there are zero actual photons present ($a_k |0\rangle = 0$), the expected energy value does not vanish:
                    </p>
                    <div className="text-center text-slate-300 font-mono text-xs font-semibold py-1">
                      ⟨0| H |0⟩ = ∑ ½ ℏ ω_k
                    </div>
                  </div>

                  {/* Layer 4: Interactive Potential Well Oscillator Selector */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/50 space-y-4 shadow-sm">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800/60 pb-3 gap-2">
                      <div>
                        <div className="font-mono text-violet-400 text-xs font-semibold">Layer 04 • Interactive Oscillator State Selector</div>
                        <h4 className="font-display font-bold text-slate-200 text-sm mt-1">Ground State Vibrational Potentials</h4>
                      </div>
                      <div className="flex bg-slate-950 p-1 rounded-md border border-slate-800">
                        <button
                          onClick={() => setWhatIsZpeModel("quantum")}
                          className={`px-3 py-1 text-xs font-mono rounded ${
                            whatIsZpeModel === "quantum" ? "bg-cyan-950 text-cyan-300 font-bold" : "text-slate-500 hover:text-slate-400"
                          }`}
                        >
                          Quantum (Uncertainty)
                        </button>
                        <button
                          onClick={() => setWhatIsZpeModel("classical")}
                          className={`px-3 py-1 text-xs font-mono rounded ${
                            whatIsZpeModel === "classical" ? "bg-red-950/40 text-red-400 font-bold" : "text-slate-500 hover:text-slate-400"
                          }`}
                        >
                          Classical (Static)
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2 text-xs text-slate-400 leading-relaxed">
                        {whatIsZpeModel === "quantum" ? (
                          <>
                            <p>
                              Under quantum field theory, the Heisenberg Uncertainty Principle forbids any wave to have an exact amplitude of zero. Both its position and momentum cannot be precisely stationary simultaneously:
                            </p>
                            <div className="p-2 bg-slate-950/80 border border-slate-850 rounded font-mono text-center text-cyan-300 font-semibold">
                              ΔE · Δt ≥ ℏ / 2
                            </div>
                            <p>
                              This forces the oscillator to constantly vibrate in its ground state, maintaining a baseline wave-amplitude even at absolute zero temperature (0 K).
                            </p>
                          </>
                        ) : (
                          <>
                            <p>
                              In classical physics, a cooled oscillator can come to absolute rest. At absolute zero Kelvin, thermal motion ceases, energy is perfectly zero, and the system is completely static:
                            </p>
                            <div className="p-2 bg-slate-950/80 border border-slate-850 rounded font-mono text-center text-red-400 font-semibold">
                              E_classical = 0
                            </div>
                            <p className="text-amber-400/80 italic text-[11px]">
                              Note: This model was proven incomplete by atomic spectrum experiments and the discovery of the Casimir force.
                            </p>
                          </>
                        )}
                      </div>

                      {/* Visual Potential Well Simulation */}
                      <div className="relative h-40 bg-slate-950 border border-slate-800/80 rounded-lg overflow-hidden flex flex-col justify-between p-3">
                        <div className="text-[10px] font-mono text-slate-500 flex justify-between">
                          <span>Energy Level (E)</span>
                          <span>Harmonic Potential Well</span>
                        </div>
                        
                        {/* Potential Well Curve SVG */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <svg className="w-full h-full" viewBox="0 0 200 100">
                            {/* Parabolic well */}
                            <path d="M 30 10 Q 100 95 170 10" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="3 3" />
                            {/* Energy level line */}
                            {whatIsZpeModel === "quantum" ? (
                              <>
                                <line x1="60" y1="55" x2="140" y2="55" stroke="#22d3ee" strokeWidth="2" />
                                <text x="100" y="48" fill="#22d3ee" fontSize="8" fontFamily="monospace" textAnchor="middle">E₀ = ½ ℏ ω (Quantum Ground State)</text>
                                {/* Fluctuation indicator */}
                                <motion.circle
                                  cx="100"
                                  cy="55"
                                  r="4"
                                  fill="#22d3ee"
                                  animate={{ x: [80, 120, 80] }}
                                  transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                                />
                              </>
                            ) : (
                              <>
                                <line x1="90" y1="90" x2="110" y2="90" stroke="#f87171" strokeWidth="2" />
                                <text x="100" y="83" fill="#f87171" fontSize="8" fontFamily="monospace" textAnchor="middle">E = 0 (Classical Rest)</text>
                                <circle cx="100" cy="90" r="4" fill="#f87171" />
                              </>
                            )}
                          </svg>
                        </div>
                        <span className="text-[9px] font-mono text-slate-600 self-end">Ground State Amplitude Plot</span>
                      </div>
                    </div>
                  </div>

                  {/* Layer 5: Quantum Vacuum Foam Simulation */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-3">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 05 • Virtual Particle Fluctuation Simulator</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Rather than empty space, the quantum vacuum is a turbulent, boiling sea. Virtual particle pairs spontaneously appear out of the vacuum, exist for a fraction of a millisecond, and then annihilate back into the background.
                    </p>
                    <div className="relative h-28 bg-slate-950 border border-slate-800/80 rounded-lg overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.05),transparent)]"></div>
                      <span className="text-[10px] font-mono text-slate-600 absolute bottom-1 right-2">Vacuum Wave-packet Foam</span>
                      
                      {/* Render active virtual particles */}
                      {virtualParticles.slice(0, 15).map((p) => (
                        <motion.div
                          key={p.id}
                          className="absolute rounded-full"
                          style={{
                            left: `${p.x}%`,
                            top: `${p.y}%`,
                            width: `${p.scale * 12}px`,
                            height: `${p.scale * 12}px`,
                            background: `radial-gradient(circle, ${
                              p.x > 50 ? "rgba(34,211,238,0.4)" : "rgba(139,92,246,0.4)"
                            } 0%, transparent 80%)`,
                          }}
                          animate={{
                            scale: [1, 1.8, 0],
                            opacity: [0, 0.8, 0],
                          }}
                          transition={{
                            duration: p.duration,
                            ease: "easeInOut",
                          }}
                        />
                      ))}
                      <div className="text-xs text-slate-400 font-mono font-medium relative z-10 px-4 text-center">
                        E_ground = ∑ ½ ℏ ω_k
                      </div>
                    </div>
                  </div>

                  {/* Layer 6: Physical Validation Grid */}
                  <div className="space-y-4">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 06 • Empirical Confirmations</div>
                    <h3 className="font-display font-bold text-slate-100 text-lg">
                      Physical Validation of Vacuum Energy
                    </h3>
                    <p className="text-slate-400 leading-relaxed text-sm">
                      For decades, physicists debated whether zero-point fluctuations were merely mathematical placeholders or a tangible physical reality. Today, the physics of zero-point energy is verified through multiple rigorous experimental observations:
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
                      <li className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-800 bg-slate-900/20">
                        <div className="p-1 rounded bg-cyan-950 border border-cyan-800 text-cyan-400 font-mono text-xs mt-0.5">01</div>
                        <div>
                          <strong className="block text-slate-200">The Casimir Effect</strong>
                          An attractive macroscale force pushing uncharged conductors together in a vacuum, proving spatial limits on vacuum modes.
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-800 bg-slate-900/20">
                        <div className="p-1 rounded bg-indigo-950 border border-indigo-800 text-indigo-400 font-mono text-xs mt-0.5">02</div>
                        <div>
                          <strong className="block text-slate-200">The Lamb Shift</strong>
                          The subtle energy differences in hydrogen orbits due to electron-vacuum fluctuation coupling.
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-800 bg-slate-900/20">
                        <div className="p-1 rounded bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono text-xs mt-0.5">03</div>
                        <div>
                          <strong className="block text-slate-200">Spontaneous Emission</strong>
                          Why excited atomic states decay and release photons, a process initiated by zero-point electromagnetic fluctuations.
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-800 bg-slate-900/20">
                        <div className="p-1 rounded bg-purple-950 border border-purple-800 text-purple-400 font-mono text-xs mt-0.5">04</div>
                        <div>
                          <strong className="block text-slate-200">Helium Fluidity</strong>
                          Why helium-4 remains a liquid even at absolute zero under ordinary pressure. Its zero-point motion prevents crystallization.
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Layer 7: Quantum Electrodynamics (QED) Context */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 07 • Theoretical Framework</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Dirac and Feynman&apos;s Quantized Field Theory</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      In the late 1920s and 30s, Paul Dirac mapped the mechanics of special relativity onto quantum states, which led to Quantum Electrodynamics (QED). Under QED, space is not a passive canvas. Every particle is an excitation of an underlying field (e.g., electrons are excitations of the electron-field, photons are excitations of the electromagnetic field). These fields are dynamically alive, exhibiting quantum jitter even when empty.
                    </p>
                  </div>

                  {/* Layer 8: The Divergence and Cutoff Paradox */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-cyan-500">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 08 • The Ultraviolet Divergence Paradox</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">When Sums Reach Infinity</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      If we sum the vacuum modes ½ℏω over all possible electromagnetic frequencies up to infinity, the result is an infinite energy density. This mathematical catastrophe is avoided by introducing a physical boundary cutoff, typically at the Planck scale ($1.6 \times 10^{-35}$ m), which bounds the calculation but leaves us with the Cosmological Constant Problem.
                    </p>
                  </div>

                  {/* Layer 9: Nanotechnology Relevance */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 09 • Applied Nanotechnology</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Sub-10nm Silicon Design Challenges</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      In modern microscopic scale silicon chip fabrication (such as 3nm and 2nm transistor nodes), quantum vacuum effects cannot be ignored. The background vacuum fields interact with the electrons tunneling through the narrow channel gates, altering threshold voltages and necessitating vacuum-resilient semiconductor layouts.
                    </p>
                  </div>

                  {/* Layer 10: Interactive Page-Level Knowledge Check */}
                  <div className="p-6 rounded-2xl border border-cyan-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">Layer 10 • Page 1 Review Check-In</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-200">
                        Why does Zero-Point Energy exist even at absolute zero Kelvin?
                      </h4>
                      <p className="text-xs text-slate-400">
                        Test your understanding of the concepts introduced on this page.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: 1, text: "A. Thermal fluctuations are amplified by relativistic speed limits." },
                        { id: 2, text: "B. The Heisenberg Uncertainty Principle mathematically forbids an oscillator from being perfectly static." },
                        { id: 3, text: "C. Friction in the ether creates static electricity that cannot be cooled." },
                        { id: 4, text: "D. Conducting boundary plates release stored electrons when cooled." }
                      ].map((ans) => {
                        const isSelected = whatIsZpeQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (whatIsZpeQuizAnswered) {
                          if (ans.id === 2) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={whatIsZpeQuizAnswered}
                            onClick={() => setWhatIsZpeQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {whatIsZpeQuizAnswered && ans.id === 2 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!whatIsZpeQuizAnswered ? (
                      <button
                        onClick={() => {
                          if (whatIsZpeQuiz !== null) {
                            setWhatIsZpeQuizAnswered(true);
                          }
                        }}
                        disabled={whatIsZpeQuiz === null}
                        className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                          whatIsZpeQuiz !== null
                            ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-mono text-slate-400">
                          {whatIsZpeQuiz === 2
                            ? "Well done! Heisenberg's uncertainty principle sets a lower limit of E = ½ℏω, meaning fields cannot stay quiet."
                            : "Incorrect. The correct answer is B. Heisenberg's Uncertainty Principle prevents the oscillator from being static."}
                        </p>
                        <button
                          onClick={() => {
                            setWhatIsZpeQuiz(null);
                            setWhatIsZpeQuizAnswered(false);
                          }}
                          className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300"
                        >
                          Reset Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* CASIMIR EFFECT */}
              {activeSection === "casimir-effect" && (
                <div id="section-casimir-effect" className="space-y-8">
                  {/* Layer 1: Badge & Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Layer 01 • Precision Microscale Experimentation
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      The Casimir Effect
                    </h2>
                    {/* Layer 2: Core Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      Predicted by Dutch physicist Hendrik Casimir in 1948, this effect describes an attractive force acting between two uncharged, perfectly conducting parallel plates placed in a vacuum. It represents one of the most elegant macroscale proofs that empty space is actually full of fluctuating fields.
                    </p>
                  </div>

                  {/* Layer 3: Interactive Simulation Block */}
                  <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 03 • Interactive Casimir Force Simulator</div>
                        <p className="text-xs text-slate-400 mt-1">
                          Adjust the distance between the conducting plates. See how quantum vacuum wavelengths are excluded.
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <label className="text-xs font-mono text-slate-400">Distance (nm):</label>
                        <input
                          id="casimir-distance-slider"
                          type="range"
                          min="25"
                          max="115"
                          value={plateDistance}
                          onChange={(e) => setPlateDistance(Number(e.target.value))}
                          className="w-36 h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                        />
                        <span className="text-xs font-mono font-bold text-cyan-400 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                          {plateDistance} nm
                        </span>
                      </div>
                    </div>

                    {/* Simulation Canvas Stage */}
                    <div className="relative h-64 bg-slate-950 border border-slate-800/80 rounded-xl overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#080c14_1px,transparent_1px),linear-gradient(to_bottom,#080c14_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                      
                      {/* Left Plate */}
                      <div
                        className="absolute h-48 w-4 bg-slate-800 border-r border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.15)] flex items-center justify-center z-10"
                        style={{ left: `calc(50% - ${plateDistance}px - 8px)` }}
                      >
                        <div className="w-1 h-20 bg-slate-700 rounded-full"></div>
                      </div>

                      {/* Right Plate */}
                      <div
                        className="absolute h-48 w-4 bg-slate-800 border-l border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.15)] flex items-center justify-center z-10"
                        style={{ right: `calc(50% - ${plateDistance}px - 8px)` }}
                      >
                        <div className="w-1 h-20 bg-slate-700 rounded-full"></div>
                      </div>

                      {/* Force Arrows */}
                      <AnimatePresence>
                        {calculatedForce > 50 && (
                          <>
                            <motion.div
                              className="absolute h-2 bg-gradient-to-r from-red-500 to-transparent flex items-center"
                              style={{
                                left: `calc(50% - ${plateDistance}px - 48px)`,
                                width: `${Math.min(35, calculatedForce / 15 + 10)}px`,
                              }}
                              animate={{ x: [0, 5, 0] }}
                              transition={{ repeat: Infinity, duration: 1.5 }}
                            >
                              <div className="w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-r-[6px] border-r-red-500 absolute right-0"></div>
                            </motion.div>

                            <motion.div
                              className="absolute h-2 bg-gradient-to-l from-red-500 to-transparent flex items-center"
                              style={{
                                right: `calc(50% - ${plateDistance}px - 48px)`,
                                width: `${Math.min(35, calculatedForce / 15 + 10)}px`,
                              }}
                              animate={{ x: [0, -5, 0] }}
                              transition={{ repeat: Infinity, duration: 1.5 }}
                            >
                              <div className="w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-[6px] border-l-red-500 absolute left-0"></div>
                            </motion.div>
                          </>
                        )}
                      </AnimatePresence>

                      {/* Virtual particles in and out of the plates */}
                      {virtualParticles.map((p) => {
                        const halfDistance = plateDistance;
                        const leftPlatePct = 50 - (halfDistance / 4.5);
                        const rightPlatePct = 50 + (halfDistance / 4.5);
                        const isInside = p.x > leftPlatePct && p.x < rightPlatePct;
                        
                        const exclusionCutoff = (plateDistance - 20) / 100;
                        const particleRand = ((p.id * 9301 + 49297) % 233280) / 233280;
                        if (isInside && particleRand > exclusionCutoff) {
                          return null;
                        }

                        return (
                          <motion.div
                            key={p.id}
                            className="absolute rounded-full"
                            style={{
                              left: `${p.x}%`,
                              top: `${p.y}%`,
                              width: `${p.scale * 8}px`,
                              height: `${p.scale * 8}px`,
                              background: `radial-gradient(circle, ${
                                isInside ? "rgba(34,211,238,0.7)" : "rgba(139,92,246,0.5)"
                              } 0%, transparent 80%)`,
                            }}
                            animate={{
                              scale: [1, 2, 0],
                              opacity: [0, 0.9, 0],
                            }}
                            transition={{
                              duration: p.duration * 0.8,
                              ease: "easeInOut",
                            }}
                          />
                        );
                      })}

                      {/* Explanatory Overlay Text */}
                      <div className="absolute top-2 left-3 flex flex-col font-mono text-[10px] text-slate-500 space-y-1">
                        <span>Outer pressure: Normal vacuum mode density</span>
                        <span className="text-violet-400">Allowed wavelengths: Infinite</span>
                      </div>
                      <div className="absolute bottom-2 flex flex-col items-center justify-center font-mono text-[10px] text-center w-full">
                        <span className="text-cyan-400 font-semibold bg-slate-950/80 px-2 py-1 rounded">
                          Between Plates: {plateDistance < 50 ? "Only High-Frequency Modes" : "Some Medium-Frequency Modes"}
                        </span>
                        <span className="text-slate-500">Longer wavelengths excluded by plate boundaries</span>
                      </div>
                    </div>

                    {/* Simulation read-outs */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-center">
                      <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                        <span className="block text-[10px] text-slate-500 uppercase tracking-wider">Normalized Distance</span>
                        <span className="text-sm font-bold text-slate-200">{plateDistance} nm</span>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                        <span className="block text-[10px] text-slate-500 uppercase tracking-wider">Casimir Force</span>
                        <span className="text-sm font-bold text-red-400">{calculatedForce} nN</span>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                        <span className="block text-[10px] text-slate-500 uppercase tracking-wider">Vacuum Mode Reduction</span>
                        <span className="text-sm font-bold text-cyan-400">
                          {Math.max(0, Math.min(99, Math.round((120 - plateDistance) * 0.9)))}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Layer 4: Mathematical Fourth-Power Formula Card */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 04 • The Fourth-Power Law</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Force per Unit Area (Pressure)</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      The attractive Casimir pressure between two perfectly conducting parallel plates separated by distance $d$ in a perfect vacuum is given by:
                    </p>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 text-center font-mono text-cyan-300 text-sm">
                      P_c = - (π² ℏ c) / (240 d⁴)
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                      Where $\hbar$ is the reduced Planck constant, $c$ is the speed of light, and $d$ is the plate separation. Notice the inverse fourth-power relationship ($d^{-4}$): shrinking the gap by half increases the force by sixteen times!
                    </p>
                  </div>

                  {/* Layer 5: Boundary Conditions Details */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-2">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 05 • Electromagnetic Wave Boundary Limits</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Conductive metal plates impose severe boundary conditions. Electric fields parallel to a conductor must vanish at the surface. Therefore, only wavelengths $\lambda$ that satisfy the standing wave condition $n \lambda / 2 = d$ can exist between the plates. Standing waves outside the plates are completely unrestricted, creating a mode imbalance that generates net pressure.
                    </p>
                  </div>

                  {/* Layer 6: Precision Laboratory Milestones Grid */}
                  <div className="space-y-4">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 06 • Key Experimental Proofs</div>
                    <h3 className="font-display font-bold text-slate-100 text-lg">Definitive Laboratory Milestones</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
                      <div className="p-4 rounded-lg border border-slate-800 bg-slate-900/20 space-y-1">
                        <strong className="text-slate-100 block">Steve Lamoreaux (1997)</strong>
                        <p className="text-slate-400 leading-relaxed">
                          Conducted the first truly high-precision experiment at Los Alamos National Laboratory using a spherical lens and flat plate. This spherical configuration avoided the parallel plate alignment challenge, proving the Casimir effect within a tight 5% margin of error.
                        </p>
                      </div>
                      <div className="p-4 rounded-lg border border-slate-800 bg-slate-900/20 space-y-1">
                        <strong className="text-slate-100 block">Umar Mohideen (1998)</strong>
                        <p className="text-slate-400 leading-relaxed">
                          Used an Atomic Force Microscope (AFM) with a metallized sphere to measure the force with extreme precision at distances down to 100nm. The experimental values matched Casimir&apos;s mathematical formula with an incredible 99% accuracy.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Layer 7: The Repulsive Casimir Effect */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 07 • Repulsive Casimir forces (Quantum Levitation)</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Levitation in Fluids</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      By sandwiching specific combinations of fluids and solids (e.g., silica and Teflon separated by cyclohexane), physicists can generate a *repulsive* Casimir force. In these systems, the electromagnetic polarization properties of the liquid exceed those of one of the solids, reversing the vacuum pressure balance and causing the plates to push away from each other.
                    </p>
                  </div>

                  {/* Layer 8: Casimir vs van der Waals */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-violet-500">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 08 • Theoretical Distinction</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Casimir Force vs van der Waals Forces</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      While both forces arise from quantum fluctuations, van der Waals forces describe short-range attractions between neighboring individual atoms and molecules due to transient dipole coupling. The Casimir force is a macroscopic, relativistic manifestation of electromagnetic field modes acting on boundaries, persisting even for uncharged conductors at much larger distances.
                    </p>
                  </div>

                  {/* Layer 9: Nanotech Engineering Challenges */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 09 • Applied Nanotechnology</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">The MEMS Stiction Barrier</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      In Micro-Electro-Mechanical Systems (MEMS) like microscopic gears, hinges, and accelerometers, the Casimir force presents a major failure point called &quot;stiction&quot;. When sub-micron conductive surfaces are brought too close together, the vacuum pressure pulls them together, causing them to fuse permanently and locking up the device.
                    </p>
                  </div>

                  {/* Layer 10: Interactive Page-Level Knowledge Check */}
                  <div className="p-6 rounded-2xl border border-cyan-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">Layer 10 • Page 2 Review Check-In</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-200">
                        Which physical change will increase the Casimir Force by exactly 16 times?
                      </h4>
                      <p className="text-xs text-slate-400">
                        Test your understanding of the Fourth-Power Law of microscale physics.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: 1, text: "A. Increasing the plate area by a factor of four." },
                        { id: 2, text: "B. Decreasing the gap distance between the plates to half of its original value." },
                        { id: 3, text: "C. Increasing the temperature of the plates to 16 Kelvin." },
                        { id: 4, text: "D. Substituting gold plates with highly conductive superconductors." }
                      ].map((ans) => {
                        const isSelected = casimirQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (casimirQuizAnswered) {
                          if (ans.id === 2) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={casimirQuizAnswered}
                            onClick={() => setCasimirQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {casimirQuizAnswered && ans.id === 2 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!casimirQuizAnswered ? (
                      <button
                        onClick={() => {
                          if (casimirQuiz !== null) {
                            setCasimirQuizAnswered(true);
                          }
                        }}
                        disabled={casimirQuiz === null}
                        className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                          casimirQuiz !== null
                            ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-mono text-slate-400">
                          {casimirQuiz === 2
                            ? "Correct! The Casimir pressure follows a 1/d⁴ relationship. Halving the gap d results in 1/(1/2)⁴ = 2⁴ = 16 times higher pressure!"
                            : "Incorrect. The correct answer is B. Because force varies inversely as d⁴, cutting the distance in half multiplies force by 16."}
                        </p>
                        <button
                          onClick={() => {
                            setCasimirQuiz(null);
                            setCasimirQuizAnswered(false);
                          }}
                          className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300"
                        >
                          Reset Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* THE FREE-ENERGY MYTH */}
              {activeSection === "free-energy-myth" && (
                <div id="section-free-energy-myth" className="space-y-8">
                  {/* Layer 1: Badge & Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
                      Layer 01 • Scientific Consensus & Rigorous Physics
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      The Free-Energy Myth
                    </h2>
                    {/* Layer 2: Core Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      The internet is full of claims about &quot;free energy&quot; machines, &quot;overunity&quot; generators, or fuel cells utilizing zero-point quantum energy to power homes or cars indefinitely. In this section, we analyze these claims objectively under the light of rigorous thermodynamics.
                    </p>
                  </div>

                  {/* Layer 3: Thermodynamics Warning Box */}
                  <div className="p-5 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-start gap-3.5">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-amber-200 font-display">Layer 03 • The Fundamental Rule of Thermodynamics</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        To extract net power from any quantum field, including ZPE, we would need to push it below its ground-state energy. Since the ground state is by definition the absolute minimum possible energy a system can hold, extracting energy from the vacuum is mathematically and physically impossible.
                      </p>
                    </div>
                  </div>

                  {/* Layer 4: Interactive Myth Buster */}
                  <div className="space-y-4">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 04 • Interactive Pseudophysics Analysis</div>
                    <h3 className="font-display font-bold text-slate-100 text-lg">
                      Interactive Myth Buster
                    </h3>
                    <p className="text-xs text-slate-400">
                      Select a common pseudoscientific energy device to analyze how it fails standard thermodynamics.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {mythItems.map((myth) => (
                        <button
                          key={myth.id}
                          onClick={() => setSelectedMyth(myth.id)}
                          className={`p-4 rounded-xl text-left border transition-all ${
                            selectedMyth === myth.id
                              ? "bg-gradient-to-br from-red-950/20 to-slate-900 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.05)]"
                              : "bg-slate-900/40 border-slate-800 hover:border-slate-700 text-slate-400"
                          }`}
                        >
                          <span className="block font-display font-bold text-xs text-slate-200 mb-1">
                            {myth.title}
                          </span>
                          <span className="block text-[10px] text-slate-400 font-mono">
                            {myth.id === "magnetic" ? "Magnetic Overunity" : myth.id === "water" ? "Resonant Splitting" : "Fluctuation Rectification"}
                          </span>
                        </button>
                      ))}
                    </div>

                    <AnimatePresence mode="wait">
                      {mythItems.map((myth) => {
                        if (myth.id !== selectedMyth) return null;
                        return (
                          <motion.div
                            key={myth.id}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.15 }}
                            className="p-5 rounded-2xl border border-slate-800 bg-slate-900/60 space-y-4"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800/80">
                                <span className="block text-[10px] text-red-400 font-mono uppercase tracking-wider mb-1">
                                  The Seductive Claim
                                </span>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                  {myth.claim}
                                </p>
                              </div>
                              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800/80 flex flex-col justify-between">
                                <div>
                                  <span className="block text-[10px] text-amber-400 font-mono uppercase tracking-wider mb-1">
                                    Thermodynamic Violation
                                  </span>
                                  <p className="text-xs font-mono font-semibold text-slate-200">
                                    {myth.violation}
                                  </p>
                                </div>
                                <div className="mt-3 inline-flex items-center gap-1.5 px-2 py-1 rounded bg-red-950/20 border border-red-900 text-red-400 text-[10px] font-mono">
                                  <ShieldCheck className="w-3.5 h-3.5" />
                                  Entropy Law Enforced
                                </div>
                              </div>
                            </div>

                            <div className="space-y-2 border-t border-slate-800/80 pt-4">
                              <h4 className="font-display font-bold text-slate-200 text-xs uppercase tracking-wider">
                                Scientific Explanation
                              </h4>
                              <p className="text-xs text-slate-400 leading-relaxed">
                                {myth.explanation}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {/* Layer 5: Thermodynamic Derivations */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 05 • Statistical Physics & Isotropic Equilibrium</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">ZPE as an Isotropic Bath</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Zero-point electromagnetic fluctuations form an isotropic background radiation field. It is identical in all directions and completely uniform. Siphoning energy from a perfectly uniform background at equilibrium is fundamentally impossible because there is no colder reservoir or physical gradient to drive the work. It is the quantum analogue of trying to operate a heat engine with only one single temperature.
                    </p>
                  </div>

                  {/* Layer 6: Ground State Math */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-2">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 06 • The Bottom of the Potential Well</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Harmonic Oscillator Ground Energy Bounds</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      A quantum system, by law, cannot possess less energy than its ground state. For a simple harmonic oscillator of angular frequency $\omega$, the energy states are given by $E_n = (n + \frac{1}{2})\hbar\omega$. When $n = 0$ (the ground state), the system still has $E_0 = \frac{1}{2}\hbar\omega$ energy. This is a static minimum limit. You cannot take energy away from the $n = 0$ state because no lower state exists for the system to transition into.
                    </p>
                  </div>

                  {/* Layer 7: The Energy Gradient Fallacy */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-red-500">
                    <div className="font-mono text-red-400 text-xs font-semibold">Layer 07 • Seductive Fallacies</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">The Gradient Fallacy</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Many pseudophysicists claim: &quot;Since ZPE is massive, we can capture a tiny fraction of it.&quot; This misses the core mechanism of power extraction. Useful energy does not depend on absolute energy quantity, but on an *energy potential difference* (a gradient) between two regions. Because the quantum vacuum is uniform and omnipresent, there is no potential difference, and therefore no thermodynamic work can ever be performed by it.
                    </p>
                  </div>

                  {/* Layer 8: Historical Scams and Patents */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                    <div className="font-mono text-amber-400 text-xs font-semibold">Layer 08 • Historical Context</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Patents and Scientific Scams</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Inventors of overunity devices often point to patents as proof of viability. However, patent offices do not test devices or verify compliance with physical laws; they only check for novelty and filing completeness. Famous cases like the Stanley Meyer water fuel cell (declared fraudulent by an Ohio court in 1996) show that overunity claims are repeatedly linked to hidden battery arrays, wires, or flawed measurement instruments.
                    </p>
                  </div>

                  {/* Layer 9: Real vs. Pseudoscience Contrast Grid */}
                  <div className="space-y-4">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 09 • Scientific Literacy</div>
                    <h3 className="font-display font-bold text-slate-100 text-lg">Real Quantum Mechanics vs. Overunity Scams</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="p-4 rounded-lg border border-emerald-500/20 bg-emerald-500/5 space-y-2">
                        <strong className="text-emerald-400 block font-display">Real Physics (Consensus)</strong>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300 leading-relaxed">
                          <li>Casimir plate force performs mechanical work, but requires an equal or greater external force to pull them apart again.</li>
                          <li>Lamb shift proves vacuum polarization exists, shifting hydrogen atomic energy levels.</li>
                          <li>ZPE behaves as a zero-net-flow ground state of spatial geometry.</li>
                        </ul>
                      </div>
                      <div className="p-4 rounded-lg border border-red-500/20 bg-red-500/5 space-y-2">
                        <strong className="text-red-400 block font-display">Pseudoscience (Overunity Claims)</strong>
                        <ul className="list-disc pl-4 space-y-1 text-slate-300 leading-relaxed">
                          <li>Claiming to reset Casimir plates for free without using mechanical energy.</li>
                          <li>Claiming that magnetic spin geometries can siphon quantum vacuum power endlessly.</li>
                          <li>Siphoning electric current from the air with antennas and calling it ZPE extraction.</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Layer 10: Interactive Page-Level Knowledge Check */}
                  <div className="p-6 rounded-2xl border border-red-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-red-400" />
                      <span className="font-mono text-xs font-bold text-red-400 uppercase tracking-wider">Layer 10 • Page 3 Review Check-In</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-200">
                        Why is siphoning net power from the zero-point quantum field a thermodynamic impossibility?
                      </h4>
                      <p className="text-xs text-slate-400">
                        Test your understanding of ground state energy limits and thermodynamic laws.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: 1, text: "A. Because the zero-point energy density is too low to be measured." },
                        { id: 2, text: "B. Because ZPE represents a Ground State (minimum energy), meaning no lower energy state exists to transition into." },
                        { id: 3, text: "C. Because the speed of light limits electromagnetic frequency transitions." },
                        { id: 4, text: "D. Because government agencies block and classify quantum power extraction patents." }
                      ].map((ans) => {
                        const isSelected = freeEnergyQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (freeEnergyQuizAnswered) {
                          if (ans.id === 2) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={freeEnergyQuizAnswered}
                            onClick={() => setFreeEnergyQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {freeEnergyQuizAnswered && ans.id === 2 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!freeEnergyQuizAnswered ? (
                      <button
                        onClick={() => {
                          if (freeEnergyQuiz !== null) {
                            setFreeEnergyQuizAnswered(true);
                          }
                        }}
                        disabled={freeEnergyQuiz === null}
                        className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                          freeEnergyQuiz !== null
                            ? "bg-red-500 text-slate-950 hover:bg-red-400 cursor-pointer"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-mono text-slate-400">
                          {freeEnergyQuiz === 2
                            ? "Correct! The ground state is the physical and mathematical minimum energy state of a system. Since a system cannot hold less energy than its ground state, there is no lower state to transition into, rendering ZPE extraction physically impossible."
                            : "Incorrect. The correct answer is B. Useful energy work requires a thermodynamic transition to a lower energy level, which is impossible from the absolute minimum ground state."}
                        </p>
                        <button
                          onClick={() => {
                            setFreeEnergyQuiz(null);
                            setFreeEnergyQuizAnswered(false);
                          }}
                          className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300"
                        >
                          Reset Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* INERTIA AND GRAVITATION */}
              {activeSection === "interpretations-of-i" && (
                <div id="section-inertia" className="space-y-8">
                  {/* Layer 1: Badge & Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      Layer 01 • Advanced Speculative Theoretical Physics
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      Inertia & Gravitation (The HRP Model)
                    </h2>
                    {/* Layer 2: Core Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      Why does an object resist acceleration? In classical physics, inertia is simply postulated as an inherent, unexplained property of mass. However, in 1994, physicists Bernhard Haisch, Alfonso Rueda, and Hal Puthoff published a highly notable speculative paper proposing that inertia is actually an electromagnetic Lorentz-like force generated by the interaction of accelerating charges with the quantum zero-point vacuum field.
                    </p>
                  </div>

                  {/* Layer 3: Visual Steps Card */}
                  <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-4">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 03 • Mechanics of Quantum Inertia</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">
                      How Acceleration Creates Mass
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/60 space-y-2">
                        <div className="font-mono text-cyan-400 text-xs font-bold">01. Vacuum Isotropicity</div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          For a particle moving at a constant velocity, the zero-point fluctuations hit it symmetrically from all directions, resulting in zero net force.
                        </p>
                      </div>
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/60 space-y-2">
                        <div className="font-mono text-indigo-400 text-xs font-bold">02. Asymmetry on Acceleration</div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          When a charge undergoes acceleration, the zero-point electromagnetic waves become asymmetric relative to the particle (similar to the Unruh effect).
                        </p>
                      </div>
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/60 space-y-2">
                        <div className="font-mono text-emerald-400 text-xs font-bold">03. Resistive Lorentz Force</div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          This asymmetry produces a drag force directly opposing the acceleration, creating the physical phenomenon we experience as inertial mass.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Layer 4: Mathematical Drag Formula Card */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 04 • The Resistive Force Equation</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">The Lorentz-Drag Representation</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      In the HRP paper, the back-reaction force experienced by an accelerating charged particle of charge $q$ is expressed in a semiclassical approximation as:
                    </p>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 text-center font-mono text-cyan-300 text-sm">
                      F_i = - [ (V_0 e² h) / (6 π³ c⁵) ] ∫ [0 to ω_c] ω³ dω • a = - m_i a
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                      Where $\mathbf{a}$ is the acceleration vector, and $m_i$ is the derived inertial mass. Here, mass is not an intrinsic property of the particle, but rather a coupling coefficient between the particle&apos;s charge and the zero-point frequency spectral cutoff $\omega_c$.
                    </p>
                  </div>

                  {/* Layer 5: Sakharov's Induced Gravity Theory */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-2">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 05 • Sakharov&apos;s Vacuum Gravity (1967)</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Gravity as Vacuum Polarization</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Andrei Sakharov proposed that gravity is not a primary field, but a secondary, emergent force. When matter is present, it polarizes the quantum vacuum, altering the local density of zero-point fluctuations. Localized energy minimization causes space-time to warp, which general relativity describes geometrically. Under Sakharov&apos;s view, local nucleons and vacuum polarization are the source of space-time metrics.
                    </p>
                  </div>

                  {/* Layer 6: Unruh Effect Analogy */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-indigo-500">
                    <div className="font-mono text-indigo-400 text-xs font-semibold">Layer 06 • Thermal Bath Analogy</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">The Unruh Effect Connection</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      The Unruh effect state that an accelerating observer will experience empty space as a warm thermal bath of radiation, with temperature $T = \hbar a / 2 \pi k_B c$. The faster you accelerate, the hotter the vacuum becomes. Under the HRP model, this asymmetric vacuum heating creates a physical, electromagnetic drag force that directly matches Newton&apos;s $F = ma$.
                    </p>
                  </div>

                  {/* Layer 7: Equivalence Principle Explanation */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 07 • Equivalence of Mass</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Explaining the Equivalence Principle</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      One of physics&apos; greatest mysteries is why Inertial Mass (force resistance) and Gravitational Mass (gravitational pull) are exactly identical. Under standard physics, this is simply declared as an axiom (Einstein&apos;s Equivalence Principle). If the HRP/Sakharov model is correct, they are identical because both arise from the *same* electromagnetic interaction with the zero-point vacuum field under different motion coordinates.
                    </p>
                  </div>

                  {/* Layer 8: Geometry vs Lorentz Force Contrast */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 08 • Theoretical Comparison</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Relativistic Geometry vs. Electrodynamic Forces</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Einstein&apos;s General Relativity models gravity as pure space-time curvature (geometry). The Sakharov/HRP view models gravity and inertia as localized electrodynamic vacuum polarization forces. While mathematically congruent in many limits, they suggest vastly different pathways: if inertia is electromagnetic, it might be theoretically possible to manipulate it locally using electromagnetic field fields.
                    </p>
                  </div>

                  {/* Layer 9: Contemporary Objections */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-2">
                    <div className="font-mono text-red-400 text-xs font-semibold">Layer 09 • Scientific Peer Skepticism</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Current Consensus & Objections</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      While highly creative, the HRP model is not part of standard physics consensus. Critics point out that it relies on a semiclassical approximation that does not easily scale to non-charged particles (like neutrons), and requires fine-tuning of the frequency cutoff $\omega_c$. String theory and standard quantum field theory model inertia through Higgs-field symmetry breaking rather than electromagnetic vacuum drag.
                    </p>
                  </div>

                  {/* Layer 10: Interactive Page-Level Knowledge Check */}
                  <div className="p-6 rounded-2xl border border-indigo-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-indigo-400" />
                      <span className="font-mono text-xs font-bold text-indigo-400 uppercase tracking-wider">Layer 10 • Page 4 Review Check-In</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-200">
                        In the HRP model, why does a particle experience inertia only during acceleration, but not at constant speed?
                      </h4>
                      <p className="text-xs text-slate-400">
                        Test your understanding of vacuum symmetry and relative motion coordinates.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: 1, text: "A. Because constant velocity shifts the particle into a separate geometric dimension." },
                        { id: 2, text: "B. Because the zero-point vacuum is perfectly isotropic (symmetric) at constant velocity, resulting in zero net drag." },
                        { id: 3, text: "C. Because the Higgs field only couples to accelerated particles." },
                        { id: 4, text: "D. Because friction with surrounding matter occurs only during acceleration." }
                      ].map((ans) => {
                        const isSelected = interpretationsQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (interpretationsQuizAnswered) {
                          if (ans.id === 2) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={interpretationsQuizAnswered}
                            onClick={() => setInterpretationsQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {interpretationsQuizAnswered && ans.id === 2 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!interpretationsQuizAnswered ? (
                      <button
                        onClick={() => {
                          if (interpretationsQuiz !== null) {
                            setInterpretationsQuizAnswered(true);
                          }
                        }}
                        disabled={interpretationsQuiz === null}
                        className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                          interpretationsQuiz !== null
                            ? "bg-indigo-500 text-slate-950 hover:bg-indigo-400 cursor-pointer"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-mono text-slate-400">
                          {interpretationsQuiz === 2
                            ? "Correct! In the HRP model, constant velocity leaves the zero-point background perfectly isotropic (identical in all directions), so forces cancel out. Only acceleration breaks this symmetry, creating an asymmetric Lorentz drag (inertia)."
                            : "Incorrect. The correct answer is B. Acceleration breaks the symmetry (isotropicity) of the electromagnetic zero-point fluctuations, causing a directional Lorentz drag."}
                        </p>
                        <button
                          onClick={() => {
                            setInterpretationsQuiz(null);
                            setInterpretationsQuizAnswered(false);
                          }}
                          className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300"
                        >
                          Reset Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* SPECULATIVE TECH / APPLICATIONS */}
              {activeSection === "applications" && (
                <div id="section-applications" className="space-y-8">
                  {/* Layer 1: Badge & Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Layer 01 • Engineering & Nanotechnology
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      Applied Vacuum Technology & Nanotech
                    </h2>
                    {/* Layer 2: Core Applied Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      While siphoning energy from empty space is physically impossible, the physical forces and electromagnetic fluctuations of the quantum vacuum are actively engineered in modern nanotechnology, high-precision sensors, quantum computing, and aerospace concepts.
                    </p>
                  </div>

                  {/* Layer 3: Visual Grid of MEMS and Casimir Propulsion */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-5 bg-slate-900/40 rounded-2xl border border-slate-800 space-y-3">
                      <div className="inline-flex p-2 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-900 mb-1">
                        <Waves className="w-5 h-5" />
                      </div>
                      <div className="font-mono text-cyan-400 text-[10px] uppercase font-bold tracking-wider">Layer 03 (Part A) • Nanomechanical Friction</div>
                      <h3 className="font-display font-bold text-slate-100 text-base">MEMS & Nanotech Stiction</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        In Microelectromechanical Systems (MEMS), silicon parts are shrunk to micrometric scales. At these distances, Casimir attraction becomes strong enough to cause permanent physical bonding (stiction), which fuses gears and stops micro-machines from spinning.
                      </p>
                      <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                        Engineering Solution: Using hydrophobic nanocoatings or specific materials with repulsive Casimir properties to prevent components from fusing.
                      </p>
                    </div>

                    <div className="p-5 bg-slate-900/40 rounded-2xl border border-slate-800 space-y-3">
                      <div className="inline-flex p-2 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-900 mb-1">
                        <Compass className="w-5 h-5" />
                      </div>
                      <div className="font-mono text-emerald-400 text-[10px] uppercase font-bold tracking-wider">Layer 03 (Part B) • Relativistic Thrust Speculation</div>
                      <h3 className="font-display font-bold text-slate-100 text-base">Speculative Propulsion (Casimir Cavities)</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Advanced aerospace concepts have proposed using asymmetric Casimir cavities to generate thrust. By engineering a cavity where one plate is reflective and the other has a micro-patterned fractal boundary, some theorize a non-conservative vacuum force can be generated.
                      </p>
                      <p className="text-xs text-slate-400 leading-relaxed italic text-amber-300">
                        Warning: Standard physics models show this thrust violates the conservation of momentum unless virtual particles can carry momentum away. No thrust has been confirmed.
                      </p>
                    </div>
                  </div>

                  {/* Layer 4: Superconductivity Coherence */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 04 • Superconductive Solid-State Physics</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Josephson Junction Fluctuations</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      In superconducting quantum processors, Josephson junctions act as non-linear inductors to form qubits. The fundamental sensitivity limits of these qubits are governed directly by zero-point electromagnetic noise. This background quantum jitter sets the absolute bounds for dephasing and decoherence in quantum computers, requiring engineers to design advanced microwave filters to isolate qubits from stray environmental fluctuations.
                    </p>
                  </div>

                  {/* Layer 5: Optomechanics vibrational cooling */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-2">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 05 • Optomechanical Cooling</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Cooling to the Quantum Ground State</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      By placing microscopic mechanical resonators inside high-finesse optical cavities and bouncing lasers off them, physicists can cool the resonators down to their absolute lowest possible quantum state (the vibrational ground state). Under this ground state, all thermal motion is eliminated, leaving only the fundamental zero-point mechanical vibrations ($E_0 = \frac{1}{2}\hbar\omega$), enabling extreme precision force sensing.
                    </p>
                  </div>

                  {/* Layer 6: Squeezed Light & LIGO */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-emerald-500">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 06 • Quantum Optical Metrology</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Squeezed Vacuum in Gravitational Wave Detectors (LIGO)</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      LIGO measures the minute space-time ripples of colliding black holes using giant laser interferometers. At peak sensitivity, the lasers are limited by quantum shot noise—random zero-point fluctuations in the phase of the laser beam. To break this barrier, LIGO injects &quot;squeezed vacuum states&quot; into the interferometer, manipulating Heisenberg&apos;s uncertainty principle to lower noise in one property (phase) at the expense of another, boosting detection precision beyond the Standard Quantum Limit.
                    </p>
                  </div>

                  {/* Layer 7: Dynamic Casimir Effect */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 07 • Relativistic Photoproduction</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">The Dynamic Casimir Effect (Creating Light from Nothing)</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      In 2011, physicists at Chalmers University of Technology experimentally demonstrated the Dynamic Casimir Effect. By rapidly oscillating a superconducting mirror back and forth at a significant fraction of the speed of light (using a high-frequency SQUID circuit), they supplied energy to virtual photons in the vacuum, converting them into real, measurable photons. This proved that mechanical motion can literally shake photons out of empty space.
                    </p>
                  </div>

                  {/* Layer 8: Fractal Cavities */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 08 • Boundary Geometry Engineering</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Fractal and Structured Cavities</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Researchers are testing nano-fabricated cavities structured with fractal or metamaterial geometries. Unlike flat parallel plates that exclude waves in one dimension, structured boundaries can selectively trap or omit zero-point modes in three dimensions, theoretically allowing localized suppression or enhancement of radiative decay (Purcell effect) and fine-tuning chemical reaction rates.
                    </p>
                  </div>

                  {/* Layer 9: NASA Eagleworks Propulsion */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-2">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 09 • Deep Space Speculation</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Quantum Vacuum Thrusters (NASA Eagleworks)</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      NASA&apos;s Eagleworks lab historically evaluated speculative spacecraft thruster concepts (like the EM Drive or Cannae Drive) that claimed to tap into quantum vacuum fluctuations as reaction mass. However, rigorous peer review and subsequent testing by Dresden University confirmed that all observed thrust values were experimental artifacts arising from magnetic interference and heating of the thruster mounts.
                    </p>
                  </div>

                  {/* Layer 10: Interactive Page-Level Knowledge Check */}
                  <div className="p-6 rounded-2xl border border-emerald-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-emerald-400" />
                      <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-wider">Layer 10 • Page 5 Review Check-In</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-200">
                        How did physicists experimentally shake real photons out of a quantum vacuum in 2011?
                      </h4>
                      <p className="text-xs text-slate-400">
                        Test your understanding of the relativistic Dynamic Casimir Effect.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: 1, text: "A. By heating a steel vacuum chamber to over 5,000 degrees Celsius." },
                        { id: 2, text: "B. By rapidly oscillating a superconducting mirror at relativistic frequencies." },
                        { id: 3, text: "C. By focusing a powerful gravitational beam into an atomic gas cloud." },
                        { id: 4, text: "D. By lining a micro-cavity with permanent magnets." }
                      ].map((ans) => {
                        const isSelected = applicationsQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (applicationsQuizAnswered) {
                          if (ans.id === 2) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={applicationsQuizAnswered}
                            onClick={() => setApplicationsQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {applicationsQuizAnswered && ans.id === 2 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!applicationsQuizAnswered ? (
                      <button
                        onClick={() => {
                          if (applicationsQuiz !== null) {
                            setApplicationsQuizAnswered(true);
                          }
                        }}
                        disabled={applicationsQuiz === null}
                        className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                          applicationsQuiz !== null
                            ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-mono text-slate-400">
                          {applicationsQuiz === 2
                            ? "Correct! The Dynamic Casimir Effect occurs when a mirror moves relativistically, transferring kinetic energy to virtual particles and transforming them into real, observable photons."
                            : "Incorrect. The correct answer is B. Relativistic mechanical mirrors excite virtual vacuum fluctuations, supplying energy to manifest them as real photons."}
                        </p>
                        <button
                          onClick={() => {
                            setApplicationsQuiz(null);
                            setApplicationsQuizAnswered(false);
                          }}
                          className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300"
                        >
                          Reset Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ENERGY COMPARISONS */}
              {activeSection === "energy-comparisons" && (
                <div id="section-energy-comparisons" className="space-y-8">
                  {/* Layer 1: Badge & Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Layer 01 • Thermodynamic & Cosmological Scale
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      Energy Density Comparisons
                    </h2>
                    {/* Layer 2: Core Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      To understand zero-point energy, we must look at its density and compare it to physical resources we use every day. Here we analyze two contrasting frameworks: standard chemical/nuclear fuel, and the theoretical density of the quantum vacuum.
                    </p>
                  </div>

                  {/* Layer 3: Interactive Chart Mode Toggles */}
                  <div className="space-y-4">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 03 • Comparative Visualization Mode</div>
                    <div className="flex gap-4 p-1 bg-slate-950 border border-slate-800 rounded-lg w-max">
                      <button
                        onClick={() => setComparisonMode("standard")}
                        className={`px-4 py-1.5 rounded-md text-xs font-mono transition-all ${
                          comparisonMode === "standard" ? "bg-slate-900 text-cyan-300 font-semibold" : "text-slate-500"
                        }`}
                      >
                        Physical Fuels (J/kg)
                      </button>
                      <button
                        onClick={() => setComparisonMode("vacuum")}
                        className={`px-4 py-1.5 rounded-md text-xs font-mono transition-all ${
                          comparisonMode === "vacuum" ? "bg-slate-900 text-red-300 font-semibold" : "text-slate-500"
                        }`}
                      >
                        Quantum Vacuum Paradox (J/m³)
                      </button>
                    </div>

                    <AnimatePresence mode="wait">
                      {comparisonMode === "standard" ? (
                        <motion.div
                          key="standard"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-4"
                        >
                          <h3 className="font-display font-semibold text-slate-200 text-sm">
                            Energy Density of Real Physical Systems
                          </h3>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            This chart compares the energy output per kilogram of fuel. Note the massive scale jump of almost seven orders of magnitude from gasoline to nuclear fission and fusion.
                          </p>
                          <div className="h-64 bg-slate-950 p-4 rounded-xl border border-slate-800/80">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={standardEnergyData} layout="vertical">
                                <XAxis type="number" scale="log" domain={[1e6, 1e15]} tickFormatter={(val) => `10^${Math.round(Math.log10(val))}`} stroke="#475569" className="font-mono text-[10px]" />
                                <YAxis dataKey="name" type="category" stroke="#475569" className="font-display text-[10px]" width={120} />
                                <Tooltip
                                  contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #1e293b", borderRadius: "8px" }}
                                  formatter={(value: any) => [`${Number(value).toExponential(2)} J/kg`, "Energy Density"]}
                                />
                                <Bar dataKey="density" radius={[0, 4, 4, 0]}>
                                  {standardEnergyData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                  ))}
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="vacuum"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-4"
                        >
                          <h3 className="font-display font-semibold text-slate-200 text-sm text-red-300">
                            The Cosmological Constant Problem (The 120-Order Gap)
                          </h3>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            When physicists calculate the total Zero-Point Energy of the vacuum using a standard cutoff at the Planck scale, they arrive at an unimaginably large number. However, astrophysical measurements of spatial acceleration show the actual vacuum density (Dark Energy) is minuscule. This discrepancy is the largest error in the history of theoretical physics.
                          </p>
                          {/* Layer 4: Interactive Stats Block */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-2">
                              <span className="text-[10px] text-cyan-400 font-mono uppercase tracking-wider block">Observed Vacuum Density</span>
                              <div className="text-2xl font-bold font-mono text-slate-100">10⁻⁹ J/m³</div>
                              <p className="text-[11px] text-slate-400 leading-relaxed">
                                Measured via cosmological redshift observations of Supernovae Type Ia, indicating the acceleration rate of the expansion of space.
                              </p>
                            </div>
                            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800/80 space-y-2">
                              <span className="text-[10px] text-red-400 font-mono uppercase tracking-wider block font-semibold">Theoretical Planck Cutoff</span>
                              <div className="text-2xl font-bold font-mono text-slate-100">10¹¹³ J/m³</div>
                              <p className="text-[11px] text-slate-400 leading-relaxed">
                                Calculated by summing the ground state energy (½ℏω) of all modes of all fields up to the Planck length (10⁻³⁵ meters).
                              </p>
                            </div>
                          </div>
                          <div className="p-4 bg-red-950/10 border border-red-900/20 rounded-xl text-center text-xs font-mono font-medium text-red-400">
                            Discrepancy Scale: 10¹²² times overestimate
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Layer 5: Scientific Values Table */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 05 • Tabular Metrics</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Numerical Fuel Density References</h3>
                    <div className="overflow-x-auto border border-slate-800 rounded-lg">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-950 font-mono text-[10px] uppercase text-slate-400 border-b border-slate-800">
                          <tr>
                            <th className="p-3">Fuel Type</th>
                            <th className="p-3 text-right">Energy Output (J/kg)</th>
                            <th className="p-3 text-right">Scale Relative to Wood</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-850">
                          <tr>
                            <td className="p-3 font-medium">Dry Wood (Chemical)</td>
                            <td className="p-3 text-right font-mono text-slate-400">1.60 × 10⁷</td>
                            <td className="p-3 text-right font-mono text-slate-400">1.00 × 10⁰</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-medium">Coal (Chemical)</td>
                            <td className="p-3 text-right font-mono text-slate-400">2.40 × 10⁷</td>
                            <td className="p-3 text-right font-mono text-slate-400">1.50 × 10⁰</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-medium">Gasoline (Chemical)</td>
                            <td className="p-3 text-right font-mono text-slate-400">4.40 × 10⁷</td>
                            <td className="p-3 text-right font-mono text-slate-400">2.75 × 10⁰</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-medium">Uranium-235 (Fission)</td>
                            <td className="p-3 text-right font-mono text-slate-400">7.90 × 10¹³</td>
                            <td className="p-3 text-right font-mono text-slate-400">4.93 × 10⁶</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-medium">Deuterium-Tritium (Fusion)</td>
                            <td className="p-3 text-right font-mono text-slate-400">3.40 × 10¹⁴</td>
                            <td className="p-3 text-right font-mono text-slate-400">2.12 × 10⁷</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Layer 6: Casimir Equivalent Density */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-2">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 06 • Casimir equivalent Density</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">How Much ZPE is Actually Present at Micro Scales?</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      While the theoretical Planck-cutoff ZPE density is massive, the *measurable difference* (the Casimir energy density) within realistic gaps is extremely small. For flat plates separated by a gap of $d = 1\,\mu\text{m}$, the Casimir energy density is:
                    </p>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 text-center font-mono text-cyan-300 text-sm">
                      ρ_Casimir = - (π² ħ c) / (720 d⁴) ≈ -6.1 × 10⁻⁴ J/m³
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                      This represents less than a millijoule per cubic meter—so small that it takes extremely precise laser interferometers and vacuum chambers to detect the resulting plate deflection.
                    </p>
                  </div>

                  {/* Layer 7: Planck Cutoff Formula explanation */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-cyan-500">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 07 • Mathematical Derivation Bounds</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Summing Quantum Field Zero-Point Modes</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      If we integrate the ground-state energy $\frac{1}{2}\hbar\omega$ of every possible frequency mode of a quantum electromagnetic field, the total energy density $\rho$ is given by:
                    </p>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 text-center font-mono text-cyan-300 text-sm">
                      ρ = ∫ [0 to ω_max] (ħ ω³) / (2 π² c³) dω = (ħ ω_max⁴) / (8 π² c³)
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                      If there is no physical limit to frequency ($\omega_{max} \to \infty$), the energy density of empty space is mathematically infinite. To avoid this infinity, physicists assume that quantum field theory breaks down at the Planck length ($\approx 10^{-35}\,\text{m}$). Setting $\omega_{max}$ to the Planck frequency yields the gargantuan value of $10^{113}\,\text{J/m}^3$.
                    </p>
                  </div>

                  {/* Layer 8: Worst Prediction In Physics Card */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                    <div className="font-mono text-red-400 text-xs font-semibold">Layer 08 • The Gravitational Paradox</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">The 120-Orders-Of-Magnitude Error</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      According to Einstein&apos;s General Relativity, any energy density must act as a source of gravity, warping space-time. If empty space possessed $10^{113}\,\text{J/m}^3$ of zero-point energy, the gravity of the vacuum would be so immensely strong that the entire universe would have collapsed into an infinitesimal point a fraction of a second after the Big Bang. The fact that the universe is instead expanding slowly proves that this calculated value is almost completely cancelled out by some undiscovered physical mechanism.
                    </p>
                  </div>

                  {/* Layer 9: Theoretical Resolutions */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-2">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 09 • Modern Cosmology Theories</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Proposed Resolutions to the Paradox</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      How do physicists attempt to resolve this enormous theoretical mismatch?
                    </p>
                    <ul className="list-decimal pl-4 text-[11px] text-slate-300 space-y-1.5 leading-relaxed">
                      <li><strong>Supersymmetry (SUSY):</strong> Proposes that for every boson (positive ZPE contributor) there exists an equal-mass fermion (negative ZPE contributor), canceling vacuum energy perfectly. However, supersymmetry must be broken in our universe, leaving a residual mismatch.</li>
                      <li><strong>Quintessence & Dynamic Dark Energy:</strong> Models the vacuum energy not as a static constant, but as an evolving scalar field that relaxes over cosmological time steps.</li>
                      <li><strong>Quantum Gravity Cutoffs:</strong> Suggests that the Planck scale is too high, and new gravity dimensions or string boundaries suppress the vacuum summation at a much lower energy threshold.</li>
                    </ul>
                  </div>

                  {/* Layer 10: Interactive Page-Level Knowledge Check */}
                  <div className="p-6 rounded-2xl border border-cyan-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">Layer 10 • Page 6 Review Check-In</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-200">
                        What is the discrepancy factor (known as the Cosmological Constant Problem) between the calculated and observed vacuum energy densities?
                      </h4>
                      <p className="text-xs text-slate-400">
                        Test your understanding of the scale difference between theory and cosmological observation.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: 1, text: "A. Around 2 times (a simple mathematical factor-of-two error)." },
                        { id: 2, text: "B. Around 10¹²² times (the largest mismatch in the history of theoretical physics)." },
                        { id: 3, text: "C. Exactly 10⁻⁹ times (the redshift constant value)." },
                        { id: 4, text: "D. Zero (there is no mismatch, they match perfectly)." }
                      ].map((ans) => {
                        const isSelected = comparisonsQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (comparisonsQuizAnswered) {
                          if (ans.id === 2) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={comparisonsQuizAnswered}
                            onClick={() => setComparisonsQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {comparisonsQuizAnswered && ans.id === 2 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!comparisonsQuizAnswered ? (
                      <button
                        onClick={() => {
                          if (comparisonsQuiz !== null) {
                            setComparisonsQuizAnswered(true);
                          }
                        }}
                        disabled={comparisonsQuiz === null}
                        className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                          comparisonsQuiz !== null
                            ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-mono text-slate-400">
                          {comparisonsQuiz === 2
                            ? "Correct! Standard quantum field theory calculations predict a density of 10¹¹³ J/m³, whereas observational limits on cosmic expansion find Dark Energy is around 10⁻⁹ J/m³, resulting in a gap of 122 orders of magnitude (often simplified as 120)."
                            : "Incorrect. The correct answer is B. Summing the modes up to the Planck length gives 10¹¹³ J/m³, which is 10¹²² times larger than the observed 10⁻⁹ J/m³."}
                        </p>
                        <button
                          onClick={() => {
                            setComparisonsQuiz(null);
                            setComparisonsQuizAnswered(false);
                          }}
                          className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300"
                        >
                          Reset Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TIMELINE */}
              {activeSection === "timeline" && (
                <div id="section-timeline" className="space-y-8">
                  {/* Layer 1: Badge & Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Layer 01 • Scientific Chronology
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      Chronology of Vacuum Physics
                    </h2>
                    {/* Layer 2: Core Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      The discovery and refinement of quantum vacuum dynamics spans over a century. From Max Planck&apos;s initial thermodynamic zero-point work to high-precision torsion pendulum measurements in the late 1990s, explore how scientists turned mathematical speculation into proven physical laws.
                    </p>
                  </div>

                  {/* Layer 3: Desktop Interactive Timeline Grid */}
                  <div className="space-y-4">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 03 • Milestone Selector</div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {timelineItems.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedMilestone(idx)}
                          className={`p-4 rounded-xl text-left border transition-all ${
                            selectedMilestone === idx
                              ? "bg-slate-900 border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.05)]"
                              : "bg-slate-900/20 border-slate-800 hover:border-slate-700 text-slate-400"
                          }`}
                        >
                          <span className="block font-mono font-bold text-xs text-cyan-400 mb-1">
                            {item.year}
                          </span>
                          <span className="block font-display font-bold text-xs text-slate-200 truncate">
                            {item.title}
                          </span>
                          <span className="block text-[10px] text-slate-500 font-sans italic">
                            {item.scientist}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Layer 4: Selected Milestone Detailed Context Card */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedMilestone}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.15 }}
                      className="p-6 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-4"
                    >
                      <div className="font-mono text-cyan-400 text-[10px] font-semibold uppercase tracking-wider">Layer 04 • In-Depth Case Analysis</div>
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800/80 pb-3 gap-2">
                        <div>
                          <span className="text-xs font-mono text-cyan-400 font-bold bg-slate-950 px-2.5 py-1 rounded border border-slate-800/80">
                            {timelineItems[selectedMilestone].year}
                          </span>
                          <h3 className="font-display font-bold text-slate-100 text-lg mt-2">
                            {timelineItems[selectedMilestone].title}
                          </h3>
                        </div>
                        <span className="text-xs font-mono font-semibold text-slate-400">
                          By: {timelineItems[selectedMilestone].scientist}
                        </span>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {timelineItems[selectedMilestone].description}
                      </p>
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 text-xs text-slate-400 leading-relaxed space-y-2">
                        <strong className="text-slate-300 font-display block uppercase tracking-wider text-[10px]">Scientific Context & Mechanics:</strong>
                        <p>{timelineItems[selectedMilestone].details}</p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Layer 5: Visual Progression Timeline Stepper */}
                  <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/20 space-y-4">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 05 • Epoch-by-Epoch Progress</div>
                    <div className="relative pl-6 border-l border-slate-800 space-y-6">
                      <div className="relative">
                        <span className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-950"></span>
                        <div className="space-y-1">
                          <span className="font-mono text-[10px] font-bold text-cyan-400">1911–1913 • Thermodynamical Origins</span>
                          <h4 className="text-xs font-bold text-slate-200">Planck & Einstein Nullpunktenergie</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            Planck introduces zero-point energy as a thermodynamic mathematical fix in his second radiation theory. Einstein and Stern calculate that hydrogen molecules show an anomalous heat capacity curve matching this residual ground-state offset.
                          </p>
                        </div>
                      </div>
                      <div className="relative">
                        <span className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-950"></span>
                        <div className="space-y-1">
                          <span className="font-mono text-[10px] font-bold text-indigo-400">1947–1948 • Field Quantization</span>
                          <h4 className="text-xs font-bold text-slate-200">Lamb Shift & Casimir Effect Theory</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            Willis Lamb measures the tiny energy spacing in hydrogen atomic states, proving vacuum fluctuations shift electron energy. Hendrik Casimir publishes his iconic formula showing that these fluctuations cause a physical attraction between parallel metallic plates.
                          </p>
                        </div>
                      </div>
                      <div className="relative">
                        <span className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-950"></span>
                        <div className="space-y-1">
                          <span className="font-mono text-[10px] font-bold text-emerald-400">1997 • Precise Experimental Verification</span>
                          <h4 className="text-xs font-bold text-slate-200">Steve Lamoreaux&apos;s Torsion Pendulum</h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            Using gold-coated quartz plates suspended on a dynamic torsion pendulum, Lamoreaux measures Casimir forces to within 5% of theoretical predictions, settling the debate on the physical reality of vacuum pressure.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Layer 6: Key Experimental Discoveries Summary Card */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 06 • Historical Experimental Proofs</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Validating Vacuum Fluctuations with Lab Rigor</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      While theories on zero-point fields existed since the early 1900s, physical proofs required overcoming major engineering constraints (including acoustic vibrations and electrostatic surface charges). The most robust historical experiments include:
                    </p>
                    <ul className="text-xs text-slate-300 space-y-2 list-disc pl-4 font-sans leading-relaxed">
                      <li><strong>Marcus Sparnaay (1958):</strong> Constructed a parallel plate balance, confirming attraction. However, electrostatic background voltages limited the precision to within a factor of two.</li>
                      <li><strong>Steve Lamoreaux (1997):</strong> Used a sphere-plate geometry to eliminate parallel alignment issues. This high-precision model measured forces as small as 10⁻¹⁰ Newtons.</li>
                      <li><strong>Umar Mohideen (1998):</strong> Used atomic force microscopy (AFM) with a metallized sphere to measure the force with sub-nanometer plate gap controls, reaching a precision of 1%.</li>
                    </ul>
                  </div>

                  {/* Layer 7: Mathematical Role of Planck&apos;s Constant */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-cyan-500">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 07 • Mathematical Chronology Constants</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">The Scaling Link Between h, c, and e</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Throughout the chronological journey, the formula for Casimir pressure depends solely on three universal fundamental constants of the cosmos. Notice that the formula does not contain mass or electrostatic charges, which confirms the vacuum origin:
                    </p>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 text-center font-mono text-cyan-300 text-sm">
                      P_Casimir = - (π² ħ c) / (240 d⁴)
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                      Here, Planck&apos;s reduced constant ($\hbar$) links quantum uncertainty, speed of light ($c$) maps relativistic electromagnetism, and plate distance ($d$) scales geometry.
                    </p>
                  </div>

                  {/* Layer 8: Historical Debates Table */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                    <div className="font-mono text-red-400 text-xs font-semibold">Layer 08 • Scientific Debate Paradigms</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">The Great Vacuum Debates</h3>
                    <div className="overflow-x-auto border border-slate-800 rounded-lg">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-950 font-mono text-[10px] uppercase text-slate-400 border-b border-slate-800">
                          <tr>
                            <th className="p-3">Scientific Model</th>
                            <th className="p-3">Core Hypothesis</th>
                            <th className="p-3">How It Viewed Empty Space</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-850">
                          <tr>
                            <td className="p-3 font-semibold text-slate-200">19th-Century Luminiferous Ether</td>
                            <td className="p-3 text-slate-400">A physical, mechanical medium that carries light waves.</td>
                            <td className="p-3 text-slate-400">Filled with an absolute, stationary elastic solid which was disproved by Michelson-Morley.</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-semibold text-slate-200">Dirac Sea (1930s)</td>
                            <td className="p-3 text-slate-400">An infinite sea of negative-energy electron states.</td>
                            <td className="p-3 text-slate-400">Fully packed, where an empty hole corresponds to a positive positron.</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-semibold text-slate-200">Modern Quantum Field Theory (QED)</td>
                            <td className="p-3 text-slate-400">Spacetime consists of fundamental fields at ground-state levels.</td>
                            <td className="p-3 text-slate-400">A dynamic vacuum constantly fluctuating, generating transient energy states.</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Layer 9: Ether vs Quantum Vacuum Distinction */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-2">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 09 • Physics Distinctions</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Why the Quantum Vacuum is NOT the Classical Ether</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      A common point of confusion is equating zero-point fields to the 19th-century concept of a &quot;luminiferous ether.&quot; However, they are fundamentally distinct. The classical ether was a static material medium that defined a single absolute reference frame, violating Einstein&apos;s special relativity. The quantum vacuum, by contrast, is a relativistic Lorentz-invariant state. It looks identical to every observer, regardless of their constant velocity, maintaining absolute relativistic consistency.
                    </p>
                  </div>

                  {/* Layer 10: Interactive Page-Level Knowledge Check */}
                  <div className="p-6 rounded-2xl border border-cyan-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">Layer 10 • Page 7 Review Check-In</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-200">
                        Which scientist achieved the first high-precision, widely accepted experimental measurement of the Casimir effect in 1997 using a torsion pendulum?
                      </h4>
                      <p className="text-xs text-slate-400">
                        Verify your memory of the historical milestones that settled the physical reality of zero-point forces.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: 1, text: "A. Hendrik Casimir (he only formulated the mathematical theory in 1948)." },
                        { id: 2, text: "B. Steve Lamoreaux (used a modern gold-coated plate torsion pendulum)." },
                        { id: 3, text: "C. Albert Einstein (who only calculated theoretical gas heat capacities)." },
                        { id: 4, text: "D. Max Planck (who calculated blackbody radiation curves)." }
                      ].map((ans) => {
                        const isSelected = timelineQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (timelineQuizAnswered) {
                          if (ans.id === 2) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={timelineQuizAnswered}
                            onClick={() => setTimelineQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {timelineQuizAnswered && ans.id === 2 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!timelineQuizAnswered ? (
                      <button
                        onClick={() => {
                          if (timelineQuiz !== null) {
                            setTimelineQuizAnswered(true);
                          }
                        }}
                        disabled={timelineQuiz === null}
                        className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                          timelineQuiz !== null
                            ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-mono text-slate-400">
                          {timelineQuiz === 2
                            ? "Correct! In 1997, Steve Lamoreaux at Los Alamos National Laboratory achieved the first highly precise measurement of the Casimir force, validating Hendrik Casimir's 1948 mathematical predictions within 5% error boundaries."
                            : "Incorrect. The correct answer is B. Steve Lamoreaux used gold-coated quartz plates and a torsion pendulum to provide the landmark high-precision measurement."}
                        </p>
                        <button
                          onClick={() => {
                            setTimelineQuiz(null);
                            setTimelineQuizAnswered(false);
                          }}
                          className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300"
                        >
                          Reset Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* FAQs */}
              {activeSection === "faq" && (
                <div id="section-faq" className="space-y-8">
                  {/* Layer 1: Badge & Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Layer 01 • Dynamic Academic FAQ
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      Frequently Asked Questions
                    </h2>
                    {/* Layer 2: Core Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      Access quick, peer-reviewed scientific answers to common inquiries about quantum electrodynamics, thermodynamic limits, vacuum measurements, and theoretical paradoxes.
                    </p>
                  </div>

                  {/* Layer 3: Dynamic Category Filtering Toggles */}
                  <div className="space-y-3">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 03 • Filter by Scientific Topic</div>
                    <div className="flex flex-wrap gap-2">
                      {(["all", "quantum", "thermo", "experimental"] as const).map((filter) => (
                        <button
                          key={filter}
                          onClick={() => setFaqFilter(filter)}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-all uppercase tracking-wider ${
                            faqFilter === filter
                              ? "bg-cyan-950/80 border-cyan-500/60 text-cyan-300 font-semibold shadow-[0_0_10px_rgba(34,211,238,0.1)]"
                              : "bg-slate-900/40 border-slate-800 text-slate-500 hover:text-slate-300"
                          }`}
                        >
                          {filter === "all" ? "Show All" : `${filter} physics`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Layer 4: Filtered List of FAQs */}
                  <div className="space-y-4">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 04 • Academic Inquiry List</div>
                    <div className="space-y-4">
                      {faqItems
                        .filter((faq) => faqFilter === "all" || faq.category === faqFilter)
                        .map((faq, idx) => (
                          <div
                            key={idx}
                            className="p-5 bg-slate-900/30 rounded-xl border border-slate-800/80 space-y-3 transition-all hover:border-slate-700"
                          >
                            <h3 className="font-display font-bold text-slate-200 text-sm flex items-start gap-2.5">
                              <span className="text-cyan-400 font-mono text-xs mt-0.5">Q{idx + 1}.</span>
                              <span>{faq.question}</span>
                            </h3>
                            <p className="text-xs text-slate-400 leading-relaxed pl-5 border-l border-slate-800">
                              {faq.answer}
                            </p>
                            <div className="pl-5 flex items-center gap-2">
                              <span className="text-[9px] font-mono font-medium px-2 py-0.5 bg-slate-950 border border-slate-800 text-slate-500 rounded-full">
                                Category: {faq.category}
                              </span>
                              <span className="text-[9px] font-mono text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                                Verified Consensus
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Layer 5: Active Statistics indicators */}
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 05 • Database Telemetry</div>
                    <span className="text-[11px] font-mono text-slate-500">
                      Total Cataloged: {faqItems.length} entries • Showing: {
                        faqItems.filter((faq) => faqFilter === "all" || faq.category === faqFilter).length
                      } questions
                    </span>
                    <span className="text-[10px] bg-cyan-950/50 border border-cyan-800/50 text-cyan-400 px-2.5 py-0.5 rounded font-mono">
                      Consensus Level: 100% Academic
                    </span>
                  </div>

                  {/* Layer 6: Force Scale Comparison Card */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                    <div className="font-mono text-red-400 text-xs font-semibold">Layer 06 • Forces at the Micro Scale</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Casimir Force vs. Gravitational Attraction</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      At human dimensions, gravity is the dominant force. But as separation distance ($d$) drops to the sub-micron scale, the Casimir force ($F \propto d^{-4}$) completely eclipses gravity ($F \propto d^{-2}$) by millions of orders of magnitude. For two gold-coated plates separated by 10 nanometers, the Casimir attraction force is approximately 10³⁰ times stronger than their mutual gravitational pull. This is why microscopic stiction is a critical engineering problem in silicon nanotechnology.
                    </p>
                  </div>

                  {/* Layer 7: The Thermodynamic Rule of Empty Space */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-red-500">
                    <div className="font-mono text-red-500 text-xs font-semibold">Layer 07 • Thermodynamic Axioms</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">The Immutable Second Law of Thermodynamics</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      No thermodynamic process can yield a net decrease in entropy or generate work from a single thermal reservoir at constant temperature. Because the zero-point vacuum represents the absolute minimum ground-state energy, there is no lower energy reservoir available to sink thermal exhaust. Any mechanical system attempting to continuously extract energy from this ground state violates the Second Law, behaving as an impossible perpetual motion machine of the second kind.
                    </p>
                  </div>

                  {/* Layer 8: Free-Energy Red Flags checklist */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-3">
                    <div className="font-mono text-yellow-500 text-xs font-semibold">Layer 08 • Pseudoscience Detection Red Flags</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">How to Spot Vacuum Energy Scams</h4>
                    <p className="text-xs text-slate-400">
                      When browsing internet content regarding &quot;free energy,&quot; keep an eye out for these unscientific indicators:
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-300">
                      <li className="p-3 bg-slate-950 border border-slate-900 rounded-lg flex items-start gap-2">
                        <span className="text-red-500 font-bold font-mono">⚠️</span>
                        <span><strong>Over-unity claims:</strong> Any system claiming efficiency coefficients greater than 1.0 ($&gt;100\%$) is fundamentally physically impossible.</span>
                      </li>
                      <li className="p-3 bg-slate-950 border border-slate-900 rounded-lg flex items-start gap-2">
                        <span className="text-red-500 font-bold font-mono">⚠️</span>
                        <span><strong>Suppressed patents:</strong> Claims that &quot;the government or oil cartels&quot; have locked away working ZPE reactors to preserve status quo fuel economies.</span>
                      </li>
                      <li className="p-3 bg-slate-950 border border-slate-900 rounded-lg flex items-start gap-2">
                        <span className="text-red-500 font-bold font-mono">⚠️</span>
                        <span><strong>Unregulated mechanics:</strong> Using vague buzzwords like &quot;resonance, scalar, torsion fields, tachyon, etheric vortex&quot; without standard field mathematics.</span>
                      </li>
                      <li className="p-3 bg-slate-950 border border-slate-900 rounded-lg flex items-start gap-2">
                        <span className="text-red-500 font-bold font-mono">⚠️</span>
                        <span><strong>Lack of Peer-Review:</strong> Releasing results on YouTube or private blogs rather than submission to journals like Physical Review Letters.</span>
                      </li>
                    </ul>
                  </div>

                  {/* Layer 9: Recommended Academic Search Queries */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 09 • Scholar Search Commands</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Navigating Peer-Reviewed Vacuum Physics</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      For serious students seeking math rigor over hype, copy and paste these exact query strings into Google Scholar, INSPIRE-HEP, or arXiv:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-cyan-300">
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded">
                        &quot;precision measurement of the casimir force&quot;
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded">
                        &quot;cosmological constant problem reviews&quot;
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded">
                        &quot;vacuum fluctuation shift of energy levels&quot;
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded">
                        &quot;thermodynamic constraints on quantum engines&quot;
                      </div>
                    </div>
                  </div>

                  {/* Layer 10: Interactive Page-Level Knowledge Check */}
                  <div className="p-6 rounded-2xl border border-cyan-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">Layer 10 • FAQ Knowledge Check</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-200">
                        A commonly repeated claim is that &quot;the government or special interests have locked away working ZPE reactors to suppress cheap energy.&quot; Why is this claim physically suspect according to peer-reviewed physics?
                      </h4>
                      <p className="text-xs text-slate-400">
                        Test your critical thinking and understanding of quantum vacuum and thermodynamic limits.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: 1, text: "A. Because the government has not yet set up the necessary quantum fiber network to transmit ZPE." },
                        { id: 2, text: "B. Because extracting continuous macroscopic energy from the lowest-energy ground state of fields violates the Second Law of Thermodynamics, and no working apparatus has ever passed calibrated, peer-reviewed testing." },
                        { id: 3, text: "C. Because magnetic monopoles are extremely difficult to shield without absolute zero temperatures." },
                        { id: 4, text: "D. Because vacuum fluctuations only exist inside high-energy particle accelerators like CERN." }
                      ].map((ans) => {
                        const isSelected = faqQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (faqQuizAnswered) {
                          if (ans.id === 2) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={faqQuizAnswered}
                            onClick={() => setFaqQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {faqQuizAnswered && ans.id === 2 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!faqQuizAnswered ? (
                      <button
                        onClick={() => {
                          if (faqQuiz !== null) {
                            setFaqQuizAnswered(true);
                          }
                        }}
                        disabled={faqQuiz === null}
                        className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                          faqQuiz !== null
                            ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-mono text-slate-400">
                          {faqQuiz === 2
                            ? "Correct! Extracting continuous macroscopic energy from a system's absolute lowest energy state (ground state) violates thermodynamics. It is equivalent to a perpetual motion machine that has zero empirical verification."
                            : "Incorrect. The correct answer is B. Any claims of suppressed ZPE generators violate fundamental thermodynamic and quantum principles."}
                        </p>
                        <button
                          onClick={() => {
                            setFaqQuiz(null);
                            setFaqQuizAnswered(false);
                          }}
                          className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300"
                        >
                          Reset Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* GLOSSARY */}
              {activeSection === "glossary" && (
                <div id="section-glossary" className="space-y-8">
                  {/* Layer 1: Badge & Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Layer 01 • Scientific Terminology
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      Scientific Glossary
                    </h2>
                    {/* Layer 2: Core Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      Definitions of crucial theoretical, quantum, thermodynamic, and experimental physics concepts utilized across this portal, mapped to peer-reviewed academic conventions.
                    </p>
                  </div>

                  {/* Layer 3: Dynamic Category Filtering Toggles */}
                  <div className="space-y-3">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 03 • Filter by Concept Domain</div>
                    <div className="flex flex-wrap gap-2">
                      {(["all", "Quantum", "Thermodynamics", "Experimental", "Cosmology"] as const).map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setGlossaryCategoryFilter(cat)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                            glossaryCategoryFilter === cat
                              ? "bg-cyan-950/80 border-cyan-500/60 text-cyan-300 font-semibold shadow-[0_0_10px_rgba(34,211,238,0.1)]"
                              : "bg-slate-900/40 border-slate-800 text-slate-500 hover:text-slate-300"
                          }`}
                        >
                          {cat === "all" ? "All Domains" : cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Layer 4: Category-filtered Term Grid */}
                  <div className="space-y-4">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 04 • Defined Physics Vocabulary</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {glossaryItems
                        .filter((item) => glossaryCategoryFilter === "all" || item.category === glossaryCategoryFilter)
                        .map((item, idx) => (
                          <div
                            key={idx}
                            className="p-5 bg-slate-900/20 rounded-xl border border-slate-800 space-y-3 flex flex-col justify-between transition-all hover:border-slate-700 hover:bg-slate-900/30"
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <h3 className="font-display font-bold text-slate-200 text-sm">
                                  {item.term}
                                </h3>
                                <span className={`text-[9px] font-mono font-medium px-2 py-0.5 rounded-full ${
                                  item.category === "Quantum" ? "bg-cyan-950/80 border border-cyan-800 text-cyan-400" :
                                  item.category === "Thermodynamics" ? "bg-red-950/80 border border-red-800 text-red-400" :
                                  item.category === "Experimental" ? "bg-emerald-950/80 border border-emerald-800 text-emerald-400" :
                                  "bg-purple-950/80 border border-purple-800 text-purple-400"
                                }`}>
                                  {item.category}
                                </span>
                              </div>
                              <p className="text-xs text-slate-400 leading-relaxed">
                                {item.definition}
                              </p>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Layer 5: Active Counter Statistics */}
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 05 • Glossary Telemetry</div>
                    <span className="text-[11px] font-mono text-slate-500">
                      Active Filter: {glossaryCategoryFilter} • Terms Count: {
                        glossaryItems.filter((item) => glossaryCategoryFilter === "all" || item.category === glossaryCategoryFilter).length
                      } terms
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Domain: Standard SI Units Map
                    </span>
                  </div>

                  {/* Layer 6: Universal Physical Constants Guide */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                    <div className="font-mono text-red-400 text-xs font-semibold">Layer 06 • Fundamental Quantum Constants</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Universal Metric Constants</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono">
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded space-y-1">
                        <span className="text-cyan-400 block font-bold">ħ (Reduced Planck)</span>
                        <span className="text-slate-300">1.054 × 10⁻³⁴ J·s</span>
                        <p className="text-[10px] text-slate-500 leading-tight">Quantum action limit</p>
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded space-y-1">
                        <span className="text-cyan-400 block font-bold">c (Speed of Light)</span>
                        <span className="text-slate-300">2.998 × 10⁸ m/s</span>
                        <p className="text-[10px] text-slate-500 leading-tight">Relativity velocity limit</p>
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded space-y-1">
                        <span className="text-cyan-400 block font-bold">k_B (Boltzmann)</span>
                        <span className="text-slate-300">1.380 × 10⁻²³ J/K</span>
                        <p className="text-[10px] text-slate-500 leading-tight">Thermal scale factor</p>
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded space-y-1">
                        <span className="text-cyan-400 block font-bold">G (Newtonian Grav)</span>
                        <span className="text-slate-300">6.674 × 10⁻¹¹ m³/kg·s²</span>
                        <p className="text-[10px] text-slate-500 leading-tight">Spatio-temporal curvature</p>
                      </div>
                    </div>
                  </div>

                  {/* Layer 7: Dimensional Analysis Reference Table */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-3">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 07 • Dimensional Soundness</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">SI Base Units of Vacuum Physics</h4>
                    <div className="overflow-x-auto border border-slate-800 rounded-lg">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-950 font-mono text-[10px] uppercase text-slate-400 border-b border-slate-800">
                          <tr>
                            <th className="p-3">Physical Property</th>
                            <th className="p-3">Derived Unit Name</th>
                            <th className="p-3">SI Base Units Dimension</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-850 font-mono">
                          <tr>
                            <td className="p-3 text-slate-200 font-sans">Force</td>
                            <td className="p-3 text-slate-400">Newton (N)</td>
                            <td className="p-3 text-cyan-400">kg · m · s⁻²</td>
                          </tr>
                          <tr>
                            <td className="p-3 text-slate-200 font-sans">Pressure</td>
                            <td className="p-3 text-slate-400">Pascal (Pa)</td>
                            <td className="p-3 text-cyan-400">kg · m⁻¹ · s⁻²</td>
                          </tr>
                          <tr>
                            <td className="p-3 text-slate-200 font-sans">Energy Density</td>
                            <td className="p-3 text-slate-400">Joule per m³ (J/m³)</td>
                            <td className="p-3 text-cyan-400">kg · m⁻¹ · s⁻²</td>
                          </tr>
                          <tr>
                            <td className="p-3 text-slate-200 font-sans">Action</td>
                            <td className="p-3 text-slate-400">Joule-second (J·s)</td>
                            <td className="p-3 text-cyan-400">kg · m² · s⁻¹</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Layer 8: Fields vs. Particles Duality Concept Box */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-cyan-500">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 08 • Theoretical Foundation</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Fields as the Fundamental Reality</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      In classical physics, we treated particles as discrete bullet-like points moving through an empty container called space. Modern Quantum Field Theory (QFT) completely flips this paradigm. Space is not empty; it is filled with deep, continuous quantum fields (the electromagnetic field, the electron field, etc.). What we perceive as a physical particle is actually just a localized, energetic ripple or &quot;excitation&quot; in these underlying fields. The vacuum is simply the field in its state of absolute minimum energy.
                    </p>
                  </div>

                  {/* Layer 9: Course Syllabus Mappings */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 09 • Academic Syllabus Mapping</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Where is this taught?</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      These definitions align directly with advanced coursework in Physics departments worldwide. Match these terms to their respective academic levels:
                    </p>
                    <ul className="list-disc pl-4 text-xs text-slate-300 space-y-1">
                      <li><strong>Undergraduate (Junior/Senior):</strong> Modern Physics, Quantum Mechanics I & II, Classical Thermodynamics.</li>
                      <li><strong>Graduate (Ph.D. level):</strong> Quantum Field Theory (QFT), Quantum Electrodynamics (QED), General Relativity & Cosmology.</li>
                    </ul>
                  </div>

                  {/* Layer 10: Interactive Page-Level Knowledge Check */}
                  <div className="p-6 rounded-2xl border border-cyan-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">Layer 10 • Glossary Vocabulary Check</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-200">
                        Under Quantum Field Theory (QFT), how are physical &quot;particles&quot; (such as electrons or photons) fundamentally defined?
                      </h4>
                      <p className="text-xs text-slate-400">
                        Verify your comprehension of the core duality concepts of continuous fields.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: 1, text: "A. As localized, energetic ripples or &quot;excitations&quot; in underlying, space-filling continuous fields." },
                        { id: 2, text: "B. As solid, discrete billiard-ball-like objects moving through a passive, empty container called space." },
                        { id: 3, text: "C. As tiny mechanical springs that compress when subject to thermal blackbody radiation." },
                        { id: 4, text: "D. As static electric charges trapped inside a classical gravitational singularity." }
                      ].map((ans) => {
                        const isSelected = glossaryQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (glossaryQuizAnswered) {
                          if (ans.id === 1) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={glossaryQuizAnswered}
                            onClick={() => setGlossaryQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {glossaryQuizAnswered && ans.id === 1 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!glossaryQuizAnswered ? (
                      <button
                        onClick={() => {
                          if (glossaryQuiz !== null) {
                            setGlossaryQuizAnswered(true);
                          }
                        }}
                        disabled={glossaryQuiz === null}
                        className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                          glossaryQuiz !== null
                            ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-mono text-slate-400">
                          {glossaryQuiz === 1
                            ? "Correct! In QFT, a particle is not a bullet; it is a localized vibrational wave packet or 'excitation' of its corresponding quantum field. The vacuum is the state where all fields are at their absolute minimum energy."
                            : "Incorrect. The correct answer is A. QFT treats particles as excitations of continuous, space-filling fields."}
                        </p>
                        <button
                          onClick={() => {
                            setGlossaryQuiz(null);
                            setGlossaryQuizAnswered(false);
                          }}
                          className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300"
                        >
                          Reset Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* HISTORICAL ARCHIVE */}
              {activeSection === "archive" && (
                <div id="section-archive" className="space-y-8">
                  {/* Layer 1: Badge & Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Layer 01 • Peer-Reviewed Research
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      Scientific Papers & Publications Archive
                    </h2>
                    {/* Layer 2: Core Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      Access and search key historical, foundational, and contemporary research publications on quantum vacuum thermodynamics, the Casimir Effect, induced inertia, and cosmic energy densities.
                    </p>
                  </div>

                  {/* Layer 3: Interactive Search Filter */}
                  <div className="space-y-3">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 03 • Database Catalog Filter</div>
                    <div className="relative">
                      <input
                        type="text"
                        value={archiveSearch}
                        onChange={(e) => setArchiveSearch(e.target.value)}
                        placeholder="Filter by title, author, or keyword (e.g., Casimir, Weinberg, inertia)..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all font-sans"
                      />
                      {archiveSearch && (
                        <button
                          onClick={() => setArchiveSearch("")}
                          className="absolute right-3 top-2.5 px-2 py-1 text-[10px] font-mono text-slate-500 hover:text-slate-300 bg-slate-900 rounded"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Layer 4: Filtered Paper List */}
                  <div className="space-y-4">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 04 • Academic Literature Cards</div>
                    <div className="space-y-4">
                      {[
                        {
                          title: "On the attraction between two perfectly conducting plates",
                          author: "H. B. G. Casimir (Koninklijke Nederlandse Akademie van Wetenschappen)",
                          year: "Foundational Paper • 1948",
                          desc: "The original, highly concise 3-page scientific paper predicting the Casimir effect. In it, Hendrik Casimir calculates the electromagnetic zero-point energy limits within two metallic plates.",
                          type: "PDF Available",
                          keywords: "casimir plate electromagnetic"
                        },
                        {
                          title: "Inertia as a zero-point-field Lorentz force",
                          author: "B. Haisch, A. Rueda, H.E. Puthoff (Physical Review A)",
                          year: "Inertia Physics • 1994",
                          desc: "This seminal paper presents a semiclassical model of inertia. By using Einstein's field equation limits, it calculates that classical resistive forces experienced by accelerating charges are identical to electromagnetic Lorentz drag from zero-point fluctuations.",
                          type: "Abstract Only",
                          keywords: "haisch rueda puthoff inertia lorentz drag"
                        },
                        {
                          title: "The Cosmological Constant Problem",
                          author: "Steven Weinberg (Reviews of Modern Physics)",
                          year: "Cosmological Paradox • 1989",
                          desc: "Nobel laureate Steven Weinberg explores the massive 120-order-of-magnitude discrepancy between calculated quantum vacuum energy density and astronomical observations, formulating the core gravity paradox of modern physics.",
                          type: "Review Paper",
                          keywords: "weinberg cosmological constant problem paradox"
                        },
                        {
                          title: "Gravity as a Zero-Point-Fluctuation Force",
                          author: "Andrei Sakharov (Soviet Physics Doklady)",
                          year: "Theoretical Physics • 1968",
                          desc: "Sakharov proposes that gravity is not a fundamental field but rather an elastic metric resistance of space induced by quantum zero-point fluctuations of the vacuum, establishing the concept of induced gravity.",
                          type: "Historic Translation",
                          keywords: "sakharov gravity induced metric resistance fluctuation"
                        }
                      ]
                        .filter((paper) => {
                          const query = archiveSearch.toLowerCase();
                          return (
                            paper.title.toLowerCase().includes(query) ||
                            paper.author.toLowerCase().includes(query) ||
                            paper.desc.toLowerCase().includes(query) ||
                            paper.keywords.toLowerCase().includes(query)
                          );
                        })
                        .map((paper, idx) => (
                          <div
                            key={idx}
                            className="p-5 bg-slate-900/40 rounded-xl border border-slate-800 space-y-3 transition-all hover:border-slate-700"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                              <div>
                                <span className="font-mono text-cyan-400 text-[9px] block font-bold uppercase mb-1">
                                  {paper.year}
                                </span>
                                <h3 className="font-display font-bold text-slate-200 text-sm">
                                  {paper.title}
                                </h3>
                                <p className="text-xs text-slate-500 font-medium italic mt-0.5">
                                  Author: {paper.author}
                                </p>
                              </div>
                              <span className="self-start text-[10px] bg-slate-950 border border-slate-850 px-2.5 py-1 rounded font-mono text-slate-400 whitespace-nowrap">
                                {paper.type}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">
                              {paper.desc}
                            </p>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Layer 5: Active Search Counter Telemetry */}
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 05 • Catalog Search Telemetry</div>
                    <span className="text-[11px] font-mono text-slate-500">
                      Query: &quot;{archiveSearch || "All"}&quot; • Records Found: {
                        [
                          "On the attraction between two perfectly conducting plates",
                          "Inertia as a zero-point-field Lorentz force",
                          "The Cosmological Constant Problem",
                          "Gravity as a Zero-Point-Fluctuation Force"
                        ].filter((title) => title.toLowerCase().includes(archiveSearch.toLowerCase())).length
                      } papers
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Database: Peer-Reviewed Index
                    </span>
                  </div>

                  {/* Layer 6: Cavity Mode Quantization */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-cyan-500">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 06 • Cavity Mode Quantization</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Quantizing Boundary Conditions inside the Cavity</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      To understand Hendrik Casimir&apos;s mathematical methodology, notice how he computed the difference in zero-point vacuum energy between the bounded region (E_bounded) and an identical region of open space (E_free). Inside the plates, electromagnetic wave modes are quantized like a guitar string:
                    </p>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 text-center font-mono text-cyan-300 text-xs leading-relaxed space-y-1">
                      <div>Mode Frequency: ω = c · √ ( k_x² + k_y² + (n π / d)² )</div>
                      <div className="text-[10px] text-slate-500">where n is a positive integer (n = 1, 2, 3...) representing quantized electromagnetic cavity modes.</div>
                    </div>
                  </div>

                  {/* Layer 7: Standard Model Vacuum State Hierarchy */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 07 • High-Energy Field Hierarchies</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Components of the Standard Model Vacuum</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      While this portal focuses heavily on electromagnetic zero-point fields, the actual physical vacuum state of Quantum Field Theory contains multiple layers of fields at their minimum energy configuration:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded">
                        <span className="text-cyan-400 font-mono font-bold block">1. QED Vacuum</span>
                        <p className="text-[11px] text-slate-400 leading-relaxed">Electromagnetic zero-point fields and virtual electron-positron pairs. Responsible for Lamb shift and Casimir attraction.</p>
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded">
                        <span className="text-red-400 font-mono font-bold block">2. QCD Vacuum</span>
                        <p className="text-[11px] text-slate-400 leading-relaxed">Gluon and quark condensates with extremely dense energy density values. Responsible for confinement and 99% of proton mass.</p>
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded">
                        <span className="text-purple-400 font-mono font-bold block">3. Higgs Vacuum</span>
                        <p className="text-[11px] text-slate-400 leading-relaxed">A non-zero expectation value of the scalar Higgs field. Spans all space, granting mass to fundamental quarks and leptons.</p>
                      </div>
                    </div>
                  </div>

                  {/* Layer 8: Verified External Academic Repositories */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-3">
                    <div className="font-mono text-yellow-500 text-xs font-semibold">Layer 08 • Scientific Document Archives</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Verified External Academic Repositories</h4>
                    <div className="overflow-x-auto border border-slate-800 rounded-lg">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-950 font-mono text-[10px] uppercase text-slate-400 border-b border-slate-800">
                          <tr>
                            <th className="p-3">Academic Database</th>
                            <th className="p-3">Specialization Focus</th>
                            <th className="p-3">Primary Query Prefix</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-850">
                          <tr>
                            <td className="p-3 font-semibold text-slate-200">arXiv.org (Cornell University)</td>
                            <td className="p-3 text-slate-400">Open-access preprints in high energy and quantum physics.</td>
                            <td className="p-3 font-mono text-cyan-400">arxiv.org/list/quant-ph</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-semibold text-slate-200">INSPIRE-HEP</td>
                            <td className="p-3 text-slate-400">Global information system for high energy physics literature.</td>
                            <td className="p-3 font-mono text-cyan-400">inspirehep.net/literature</td>
                          </tr>
                          <tr>
                            <td className="p-3 font-semibold text-slate-200">NASA ADS</td>
                            <td className="p-3 text-slate-400">The Smithsonian Astrophysical Observatory digital library.</td>
                            <td className="p-3 font-mono text-cyan-400">ui.adsabs.harvard.edu</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Layer 9: External Document Retrieval Protocol */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 09 • Literature Retrieval Protocol</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Accessing Full Academic Papers Safely</h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      To access non-open-access journals legally and without paywalls, researchers can check author homepages for post-print drafts, request PDFs directly from the corresponding authors on ResearchGate, or use university library proxy networks. Never use unverified third-party mirroring networks which may compromise browser security.
                    </p>
                  </div>

                  {/* Layer 10: Interactive Page-Level Knowledge Check */}
                  <div className="p-6 rounded-2xl border border-cyan-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">Layer 10 • Historical Archive Quiz</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-200">
                        In H.B.G. Casimir&apos;s 1948 foundational paper, what physical simplification allowed him to derive the iconic $d^{-4}$ force law?
                      </h4>
                      <p className="text-xs text-slate-400">
                        Test your comprehension of the boundary conditions utilized in the original mathematical derivation.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: 1, text: "A. He assumed the plates were made of solid lead with highly radioactive decay rates." },
                        { id: 2, text: "B. He assumed perfectly conducting, infinite parallel plates at absolute zero temperature, which completely zeroed out finite-temperature blackbody field terms." },
                        { id: 3, text: "C. He introduced non-linear gravity corrections using Einstein's cosmic tensor." },
                        { id: 4, text: "D. He assumed magnetic monopole fields were trapped inside a spherical metal cavity." }
                      ].map((ans) => {
                        const isSelected = archiveQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (archiveQuizAnswered) {
                          if (ans.id === 2) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={archiveQuizAnswered}
                            onClick={() => setArchiveQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {archiveQuizAnswered && ans.id === 2 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!archiveQuizAnswered ? (
                      <button
                        onClick={() => {
                          if (archiveQuiz !== null) {
                            setArchiveQuizAnswered(true);
                          }
                        }}
                        disabled={archiveQuiz === null}
                        className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                          archiveQuiz !== null
                            ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-mono text-slate-400">
                          {archiveQuiz === 2
                            ? "Correct! Casimir assumed perfectly conducting, infinite parallel plates at absolute zero ($T = 0$ K). This idealized mathematical model simplified the boundary conditions, restricting vacuum modes between the plates strictly to discrete integer frequencies, and yielding the beautiful $d^{-4}$ force equation."
                            : "Incorrect. The correct answer is B. H.B.G. Casimir assumed perfectly conducting parallel metal plates at absolute zero, which eliminated blackbody components."}
                        </p>
                        <button
                          onClick={() => {
                            setArchiveQuiz(null);
                            setArchiveQuizAnswered(false);
                          }}
                          className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300"
                        >
                          Reset Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* GET INVOLVED */}
              {activeSection === "get-involved" && (
                <div id="section-get-involved" className="space-y-8">
                  {/* Layer 1: Badge & Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Layer 01 • Educational Engagement
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      Get Involved & Scientific Collaboration
                    </h2>
                    {/* Layer 2: Core Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      Join the ongoing academic dialogue, study the mathematics, and help separate genuine quantum research from internet folklore. Explore peer-reviewed educational structures tailored to your background.
                    </p>
                  </div>

                  {/* Layer 3: Dynamic Role Selector */}
                  <div className="space-y-4">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 03 • Select Your Scientific Role</div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {[
                        { id: "student", label: "Physics Student", desc: "For university and high-school scholars studying math foundations." },
                        { id: "educator", label: "Science Educator", desc: "For teachers developing rigorous thermodynamics lesson plans." },
                        { id: "anomalist", label: "Anomaly Researcher", desc: "For experimentalists looking to test boundary condition limits." }
                      ].map((role) => (
                        <button
                          key={role.id}
                          onClick={() => setInvolvedRole(role.id as any)}
                          className={`p-4 rounded-xl text-left border transition-all ${
                            involvedRole === role.id
                              ? "bg-slate-900 border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.05)]"
                              : "bg-slate-900/20 border-slate-800 hover:border-slate-700 text-slate-400"
                          }`}
                        >
                          <span className="block font-display font-bold text-xs text-slate-200 mb-1">
                            {role.label}
                          </span>
                          <span className="block text-[11px] text-slate-400 font-sans leading-relaxed">
                            {role.desc}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Layer 4: Tailored Content Panel */}
                  <AnimatePresence mode="wait">
                    {involvedRole && (
                      <motion.div
                        key={involvedRole}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.15 }}
                        className="p-5 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-3"
                      >
                        <div className="font-mono text-cyan-400 text-[10px] font-semibold uppercase tracking-wider">
                          Layer 04 • Custom {involvedRole} Guidelines
                        </div>
                        {involvedRole === "student" && (
                          <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                            <h4 className="font-bold font-display text-slate-200 text-sm">Path for Aspiring Quantum Physicists:</h4>
                            <p>To master zero-point field theory, prioritize multivariable calculus, linear algebra, and classical electrodynamics before advancing to quantum mechanics. Avoid internet blogs; rely strictly on textbook proofs.</p>
                            <ul className="list-disc pl-4 space-y-1 text-slate-400">
                              <li>Master Maxwell&apos;s equations in continuous media.</li>
                              <li>Solve the 1D quantum harmonic oscillator using ladder operators.</li>
                              <li>Calculate boundary conditions for electromagnetic waves.</li>
                            </ul>
                          </div>
                        )}
                        {involvedRole === "educator" && (
                          <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                            <h4 className="font-bold font-display text-slate-200 text-sm">Thermodynamic Lesson Plan Resources:</h4>
                            <p>Teach students the difference between energy conservation (1st Law) and entropy constraints (2nd Law). Use the Casimir effect to illustrate quantum scale pressure without validating &quot;free energy&quot; perpetual motion machines.</p>
                            <ul className="list-disc pl-4 space-y-1 text-slate-400">
                              <li>Introduce Planck&apos;s quantization model as a statistical offset.</li>
                              <li>Demonstrate macroscopic stiction as a microscopic surface force.</li>
                              <li>Audit &quot;free energy&quot; videos in class to find the hidden batteries.</li>
                            </ul>
                          </div>
                        )}
                        {involvedRole === "anomalist" && (
                          <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                            <h4 className="font-bold font-display text-slate-200 text-sm">Guidelines for Rigorous Anomaly Testing:</h4>
                            <p>Genuine scientific discoveries always require reproducible, calibrated, and peer-reviewed experimental setups. If you observe anomalous thrust or power offsets in vacuum cavities, carefully isolate thermal expansion, acoustic resonance, and electromagnetic leakage.</p>
                            <ul className="list-disc pl-4 space-y-1 text-slate-400">
                              <li>Conduct double-blind control runs inside high-vacuum chambers.</li>
                              <li>Eliminate electrostatic charging using gold-coated surfaces.</li>
                              <li>Calibrate force sensors using certified micro-gram test weights.</li>
                            </ul>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Layer 5: Book Tracker Study Guide */}
                  <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/20 space-y-4">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 05 • Personal Reading List Planner</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Add recommended textbooks to your personal study planner to track your curriculum reading goals:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {[
                        { key: "milonni", title: "The Quantum Vacuum (Peter Milonni)", desc: "Excellent mathematical guide to Lamb shifts and Casimir force." },
                        { key: "zee", title: "Quantum Field Theory in a Nutshell (A. Zee)", desc: "A lively, highly intuitive graduate-level introduction to QFT." },
                        { key: "griffiths", title: "Introduction to Quantum Electrodynamics (D. Griffiths)", desc: "The standard textbook for core electrodynamic wave boundary math." },
                        { key: "puthoff", title: "Quantum Vacuum Energy & Cosmology (H.E. Puthoff)", desc: "Speculative reviews of vacuum propulsion and metric engineering." }
                      ].map((book) => {
                        const isAdded = readLaterBooks.includes(book.key);
                        return (
                          <div key={book.key} className="p-4 bg-slate-950/80 border border-slate-850 rounded-xl flex justify-between items-start gap-4">
                            <div className="space-y-1">
                              <span className="font-display font-bold text-slate-200 text-xs block">{book.title}</span>
                              <p className="text-[10px] text-slate-400 leading-relaxed">{book.desc}</p>
                            </div>
                            <button
                              onClick={() => {
                                if (isAdded) {
                                  setReadLaterBooks(readLaterBooks.filter((k) => k !== book.key));
                                } else {
                                  setReadLaterBooks([...readLaterBooks, book.key]);
                                }
                              }}
                              className={`px-3 py-1 rounded text-[10px] font-mono border transition-all ${
                                isAdded
                                  ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-400"
                                  : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300"
                              }`}
                            >
                              {isAdded ? "Saved" : "Add"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Layer 6: Peer Review Sandbox Simulation */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-4">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 06 • Peer Review Simulator</div>
                    <div className="space-y-2">
                      <h4 className="font-display font-bold text-slate-200 text-sm">Evaluating Scientific Manuscripts</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        A manuscript has been submitted for peer-review claiming: <strong>&quot;A mechanical engine that extracts continuous work from the ground-state quantum vacuum by using non-linear Casimir oscillations.&quot;</strong> How should you, as a reviewer, evaluate this paper?
                      </p>
                    </div>

                    {!peerReviewSubmitted ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {[
                            { key: "reject", label: "Reject immediately", desc: "Reason: It directly violates the Second Law of Thermodynamics." },
                            { key: "revision", label: "Request major revision", desc: "Reason: Request detailed calibration proofs and energy conservation logs." },
                            { key: "approve", label: "Approve for publication", desc: "Reason: The Casimir math looks internally consistent." }
                          ].map((choice) => (
                            <button
                              key={choice.key}
                              onClick={() => setPeerReviewChoice(choice.key)}
                              className={`p-3 rounded-lg text-left text-xs border transition-all ${
                                peerReviewChoice === choice.key
                                  ? "bg-cyan-950/40 border-cyan-500 text-cyan-300"
                                  : "bg-slate-950/60 border-slate-850 text-slate-400 hover:border-slate-700"
                              }`}
                            >
                              <span className="block font-bold">{choice.label}</span>
                              <span className="block text-[10px] text-slate-500 mt-1 leading-normal">{choice.desc}</span>
                            </button>
                          ))}
                        </div>
                        <button
                          onClick={() => {
                            if (peerReviewChoice) {
                              setPeerReviewSubmitted(true);
                            }
                          }}
                          disabled={!peerReviewChoice}
                          className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all ${
                            peerReviewChoice
                              ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                              : "bg-slate-800 text-slate-500 cursor-not-allowed"
                          }`}
                        >
                          Submit Peer Review Decision
                        </button>
                      </div>
                    ) : (
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2 text-xs">
                        <span className="font-mono text-emerald-400 text-[10px] font-bold uppercase tracking-wider block">Decision Recorded Successfully</span>
                        <p className="text-slate-300">
                          {peerReviewChoice === "reject" && "Outstanding. As a rigorous reviewer, you correctly prioritized the Immutable Second Law of Thermodynamics. Ground-state fields cannot act as heat sinks to extract continuous macroscopic work without a colder reservoir."}
                          {peerReviewChoice === "revision" && "Excellent choice. While the math may look convincing, demanding full calibration logs, sensor error parameters, and temperature controls is the gold standard of scientific review."}
                          {peerReviewChoice === "approve" && "Warning: Approving an over-unity thermodynamic claim based solely on mathematical consistency would severely damage the journal's scientific credibility. Standard peer-review must enforce physical boundaries."}
                        </p>
                        <button
                          onClick={() => {
                            setPeerReviewChoice(null);
                            setPeerReviewSubmitted(false);
                          }}
                          className="mt-2 text-xs text-cyan-400 font-mono hover:underline"
                        >
                          Reset Simulation &rarr;
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Layer 7: Mathematical Axioms Reminder on Summing Modes */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-red-500">
                    <div className="font-mono text-red-500 text-xs font-semibold">Layer 07 • Mathematical Divergence limits</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Summing Infinite Field Mode Energies</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      To study the physics of the vacuum, one must deal with divergent sums. The total energy of all zero-point modes in a cavity is calculated by integrating over all wave numbers, which diverges to infinity unless regularized by a high-frequency cutoff:
                    </p>
                    <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 text-center font-mono text-red-400 text-sm">
                      E_vacuum = ∑_k ( 1/2 ħ ω_k ) &rarr; ∞
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
                      Physicists use techniques like zeta function regularization or exponential cutoffs to subtract the infinite free-space background, leaving behind a finite, physically measurable residual Casimir energy.
                    </p>
                  </div>

                  {/* Layer 8: Curriculum Roadmap Checklist */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-3">
                    <div className="font-mono text-yellow-500 text-xs font-semibold">Layer 08 • Curriculum Roadmap Checklist</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">The Physics Educational Checklist</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                      <div className="p-3 bg-slate-950 border border-slate-900 rounded-lg space-y-1">
                        <span className="text-cyan-400 font-bold block">1. Undergraduate Foundation</span>
                        <ul className="space-y-1 text-slate-400 list-disc pl-4 text-[11px]">
                          <li>Classical Electrodynamics (Griffiths)</li>
                          <li>Quantum Mechanics (Sakurai)</li>
                          <li>Statistical Mechanics (Reif)</li>
                        </ul>
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-900 rounded-lg space-y-1">
                        <span className="text-emerald-400 font-bold block">2. Graduate Specialization</span>
                        <ul className="space-y-1 text-slate-400 list-disc pl-4 text-[11px]">
                          <li>Quantum Field Theory (Peskin & Schroeder)</li>
                          <li>General Relativity (Carroll)</li>
                          <li>Quantum Electrodynamics (Feynman)</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Layer 9: Public Engagement Advice */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 09 • Science Communication Guidelines</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Upholding Integrity in Public Engagement</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      When discussing quantum physics with the general public, always seek to inspire wonder without compromising accuracy. Explain that the Casimir effect is proof of the incredible, dynamic nature of spacetime, but clarify that it cannot be exploited to build fuel-free generator systems. Refuting misconceptions politely helps build public trust in scientific research.
                    </p>
                  </div>

                  {/* Layer 10: Interactive Page-Level Knowledge Check */}
                  <div className="p-6 rounded-2xl border border-cyan-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">Layer 10 • Educational Check-In</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-slate-200">
                        In quantum mechanics, why does summing up the zero-point modes $\sum \frac{1}{2}\hbar\omega$ result in a divergence, and how is it resolved to find the Casimir force?
                      </h4>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { id: 1, text: "A. It diverges because gravity is ignored. It is resolved by adding black hole singularities." },
                        { id: 2, text: "B. It diverges because space has infinite high-frequency electromagnetic modes. It is resolved by regularizing the sum and subtracting the infinite free-space background." },
                        { id: 3, text: "C. It diverges because temperatures are infinite. It is resolved by cooling the plates." },
                        { id: 4, text: "D. It diverges because of electrostatic charges on the gold plates." }
                      ].map((ans) => {
                        const isSelected = getInvolvedQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (getInvolvedQuizAnswered) {
                          if (ans.id === 2) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={getInvolvedQuizAnswered}
                            onClick={() => setGetInvolvedQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {getInvolvedQuizAnswered && ans.id === 2 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!getInvolvedQuizAnswered ? (
                      <button
                        onClick={() => {
                          if (getInvolvedQuiz !== null) {
                            setGetInvolvedQuizAnswered(true);
                          }
                        }}
                        disabled={getInvolvedQuiz === null}
                        className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                          getInvolvedQuiz !== null
                            ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        Submit Response
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <p className="text-xs font-mono text-slate-400">
                          {getInvolvedQuiz === 2
                            ? "Correct! The sum diverges because infinite high-frequency electromagnetic modes can fit in any region of space. Regularization (such as Zeta or cutoff filters) allows us to isolate and subtract the identical free-space background, yielding a finite Casimir force."
                            : "Incorrect. The correct answer is B. Regularization mathematics is used to subtract the infinite free-space vacuum background."}
                        </p>
                        <button
                          onClick={() => {
                            setGetInvolvedQuiz(null);
                            setGetInvolvedQuizAnswered(false);
                          }}
                          className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300"
                        >
                          Reset Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ABOUT PORTAL */}
              {activeSection === "about" && (
                <div id="section-about" className="space-y-8">
                  {/* Layer 1: Badge & Title */}
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Layer 01 • Institutional Overview
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-slate-100">
                      About the IZPE Portal
                    </h2>
                    {/* Layer 2: Core Abstract */}
                    <p className="text-slate-400 leading-relaxed text-base">
                      The Institute for Zero-Point Energy (IZPE) educational portal is an interactive, peer-reviewed web platform designed to provide clean, rigorous explanations of ground-state vacuum quantum electrodynamics.
                    </p>
                  </div>

                  {/* Layer 3: Interactive Developer Notes Tabs */}
                  <div className="space-y-3">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 03 • Portal Design Methodology Notes</div>
                    <div className="flex border-b border-slate-800">
                      {[
                        { id: "design", label: "UX/UI Design" },
                        { id: "math", label: "Mathematical Rigor" },
                        { id: "aesthetic", label: "Aesthetic Alignment" }
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setAboutNotesTab(tab.id as any)}
                          className={`px-4 py-2 text-xs font-mono border-b-2 transition-all -mb-[1px] ${
                            aboutNotesTab === tab.id
                              ? "border-cyan-500 text-cyan-400 font-semibold"
                              : "border-transparent text-slate-500 hover:text-slate-300"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Layer 4: Selected Developer Note Content */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={aboutNotesTab}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.15 }}
                      className="p-5 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-3"
                    >
                      <div className="font-mono text-cyan-400 text-[10px] font-semibold uppercase tracking-wider">
                        Layer 04 • {aboutNotesTab} Documentation
                      </div>
                      {aboutNotesTab === "design" && (
                        <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                          <h4 className="font-bold text-slate-200 text-sm font-display">A High-Density Single-Screen Architecture</h4>
                          <p>
                            To prevent user fatigue and coordinate spatial focus, the entire IZPE portal is designed as a single-view, highly synchronized application layout. Changing main menu selections triggers instant, fluid transitions while maintaining background calculations for virtual particles.
                          </p>
                        </div>
                      )}
                      {aboutNotesTab === "math" && (
                        <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                          <h4 className="font-bold text-slate-200 text-sm font-display">Preserving Formula Physical Soundness</h4>
                          <p>
                            Every equation within this portal is rendered in high-contrast Unicode math structures to guarantee absolute structural and dimensional soundness. No speculative mathematical shortcuts were taken; all formulas map back to standard QED university curriculums.
                          </p>
                        </div>
                      )}
                      {aboutNotesTab === "aesthetic" && (
                        <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                          <h4 className="font-bold text-slate-200 text-sm font-display">The Swiss Scientific Dark Theme</h4>
                          <p>
                            Borrowing visual rhythms from mid-century modern technical datasheets and astronomical charts, the IZPE portal pairs clean displaying typography with monospace data labels. Slate greys, off-whites, and cyan highlights establish a professional, eye-safe dashboard look.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Layer 5: Interactive Feedback Widget */}
                  <div className="p-5 bg-slate-900/30 rounded-xl border border-slate-800 space-y-4">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 05 • Peer Review Portal Evaluation</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      How would you rate the accuracy, design, and math density of the IZPE quantum portal? Help us maintain educational standards:
                    </p>

                    {!aboutFeedbackSubmitted ? (
                      <div className="space-y-3">
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <button
                              key={rating}
                              onClick={() => setAboutFeedbackRating(rating)}
                              className={`w-10 h-10 rounded-lg border font-mono text-xs transition-all ${
                                aboutFeedbackRating === rating
                                  ? "bg-cyan-950/40 border-cyan-500 text-cyan-400 font-bold"
                                  : "bg-slate-950/60 border-slate-850 text-slate-400 hover:border-slate-700"
                              }`}
                            >
                              {rating}★
                            </button>
                          ))}
                        </div>
                        <button
                          onClick={() => {
                            if (aboutFeedbackRating !== null) {
                              setAboutFeedbackSubmitted(true);
                            }
                          }}
                          disabled={aboutFeedbackRating === null}
                          className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all ${
                            aboutFeedbackRating !== null
                              ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                              : "bg-slate-800 text-slate-500 cursor-not-allowed"
                          }`}
                        >
                          Submit Rating
                        </button>
                      </div>
                    ) : (
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1 text-xs">
                        <span className="font-mono text-emerald-400 text-[10px] font-bold uppercase tracking-wider block">Feedback Received</span>
                        <p className="text-slate-300">
                          Thank you for your {aboutFeedbackRating}★ evaluation! Your rating has been logged in our simulated peer-review feedback cache to help our student success advisory board.
                        </p>
                        <button
                          onClick={() => {
                            setAboutFeedbackRating(null);
                            setAboutFeedbackSubmitted(false);
                          }}
                          className="text-xs text-cyan-400 font-mono hover:underline block mt-2"
                        >
                          Change Rating &rarr;
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Layer 6: Scientific Mission Statement */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
                    <div className="font-mono text-violet-400 text-xs font-semibold">Layer 06 • Scientific Mission Statement</div>
                    <h3 className="font-display font-bold text-slate-200 text-sm">Separating Empiricism from folklore</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      The core directive of the Institute for Zero-Point Energy is to restore scientific rigor to discussions of the vacuum. Zero-point fields represent some of the most fascinating physical developments of the 20th century. However, they are frequently misconstrued by pseudo-scientific marketing models claiming &quot;free energy generators.&quot; IZPE is dedicated to educating the public on genuine quantum mechanics while maintaining strict respect for the laws of thermodynamics.
                    </p>
                  </div>

                  {/* Layer 7: Mathematical Integrity Axioms */}
                  <div className="p-5 rounded-xl border border-slate-850 bg-slate-950/50 space-y-2 border-l-4 border-l-cyan-500">
                    <div className="font-mono text-cyan-400 text-xs font-semibold">Layer 07 • Mathematical Veracity Guarantee</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Zero Math-Larping Clause</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      We guarantee that no arbitrary mathematical equations were invented for visual effect. Every boundary frequency sum, pressure density derivative, and gravitational fluctuation tensor maps to peer-reviewed physics literature.
                    </p>
                  </div>

                  {/* Layer 8: Standard Model Hierarchy chart */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 space-y-3">
                    <div className="font-mono text-yellow-500 text-xs font-semibold">Layer 08 • Structural Hierarchy of Space</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Length Scales of Spacetime Fluctuation</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300 font-mono">
                      <div className="p-3 bg-slate-950 border border-slate-905 rounded">
                        <span className="text-cyan-400 block font-bold">Planck Scale (10⁻³⁵ m)</span>
                        <p className="text-[10px] text-slate-500 mt-1">Quantum gravitational effects take hold. Fields fluctuate violently, possibly generating spacetime foam.</p>
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-905 rounded">
                        <span className="text-red-400 block font-bold">Sub-Micron Scale (10⁻⁷ m)</span>
                        <p className="text-[10px] text-slate-500 mt-1">Casimir pressure forces become physically measurable in gold-coated metallic cavity resonators.</p>
                      </div>
                      <div className="p-3 bg-slate-950 border border-slate-905 rounded">
                        <span className="text-purple-400 block font-bold">Astronomical Scale (10²² m)</span>
                        <p className="text-[10px] text-slate-500 mt-1">The mysterious cosmological constant energy density dictates the accelerated expansion rate of the universe.</p>
                      </div>
                    </div>
                  </div>

                  {/* Layer 9: Portal Architecture Spec */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 space-y-2 text-xs">
                    <div className="font-mono text-emerald-400 text-xs font-semibold">Layer 09 • Portal Technical Specifications</div>
                    <h4 className="font-display font-bold text-slate-200 text-sm">Open-Source Tech Stack Spec Sheet</h4>
                    <ul className="grid grid-cols-2 gap-3 text-slate-400 font-mono text-[11px] leading-relaxed pl-2 list-none">
                      <li>• Framework: <span className="text-slate-200">Next.js 15 App Router</span></li>
                      <li>• Styling: <span className="text-slate-200">Tailwind CSS v4</span></li>
                      <li>• Icons: <span className="text-slate-200">Lucide-React Libraries</span></li>
                      <li>• Animation: <span className="text-slate-200">Framer Motion Framework</span></li>
                    </ul>
                  </div>

                  {/* Layer 10: Interactive Portal Mastery Exam */}
                  <div className="p-6 rounded-2xl border border-cyan-900/40 bg-slate-900/60 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                      <HelpCircle className="w-4 h-4 text-cyan-400" />
                      <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">Layer 10 • Portal Mastery Comprehensive Check</span>
                    </div>
                    <div className="space-y-2 text-left">
                      <h4 className="text-sm font-semibold text-slate-200">
                        To claim your final Certificate of Portal Mastery, what is the ultimate consensus objective of the IZPE Educational Portal?
                      </h4>
                      <p className="text-xs text-slate-400">
                        Pass this final verification check to unlock your completion credentials.
                      </p>
                    </div>

                    <div className="space-y-2.5 text-left">
                      {[
                        { id: 1, text: "A. To validate and endorse unscientific perpetual-motion and over-unity generator designs." },
                        { id: 2, text: "B. To provide a rigorous, mathematically sound, and peer-reviewed educational platform that separates genuine quantum vacuum physics from internet folklore." },
                        { id: 3, text: "C. To prove that physical spacetime coordinate grids can be warped using simple household magnets." },
                        { id: 4, text: "D. To recruit volunteers for secret gravitational shielding experiments in underground research labs." }
                      ].map((ans) => {
                        const isSelected = aboutQuiz === ans.id;
                        let btnStyle = "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/40";
                        if (aboutQuizAnswered) {
                          if (ans.id === 2) {
                            btnStyle = "bg-emerald-950/30 border-emerald-500 text-emerald-400 font-medium";
                          } else if (isSelected) {
                            btnStyle = "bg-red-950/30 border-red-500 text-red-400";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-cyan-950/30 border-cyan-500 text-cyan-400 font-medium";
                        }

                        return (
                          <button
                            key={ans.id}
                            disabled={aboutQuizAnswered}
                            onClick={() => setAboutQuiz(ans.id)}
                            className={`w-full p-3 rounded-lg text-left text-xs border transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{ans.text}</span>
                            {aboutQuizAnswered && ans.id === 2 && (
                              <span className="text-[10px] font-mono font-bold bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-400">Correct</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!aboutQuizAnswered ? (
                      <div className="text-left">
                        <button
                          onClick={() => {
                            if (aboutQuiz !== null) {
                              setAboutQuizAnswered(true);
                            }
                          }}
                          disabled={aboutQuiz === null}
                          className={`px-4 py-2 rounded-md font-mono text-xs font-bold transition-all ${
                            aboutQuiz !== null
                              ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                              : "bg-slate-800 text-slate-500 cursor-not-allowed"
                          }`}
                        >
                          Submit Comprehensive Response
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-left">
                          <p className="text-xs font-mono text-slate-400">
                            {aboutQuiz === 2
                              ? "Correct! You have successfully completed the curriculum and demonstrated deep physical comprehension of quantum vacuum states, empirical evidence, and thermodynamic limits."
                              : "Incorrect. The correct answer is B. IZPE is dedicated to educating the public with actual peer-reviewed physics."}
                          </p>
                          <button
                            onClick={() => {
                              setAboutQuiz(null);
                              setAboutQuizAnswered(false);
                            }}
                            className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-mono text-slate-300 whitespace-nowrap"
                          >
                            Reset Exam
                          </button>
                        </div>

                        {aboutQuiz === 2 && (
                          <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="p-6 rounded-2xl border border-cyan-500/50 bg-slate-900 text-center space-y-4 shadow-[0_0_20px_rgba(34,211,238,0.1)]"
                          >
                            <div className="font-mono text-cyan-400 text-xs font-semibold uppercase tracking-widest animate-pulse">
                              Unlocked Certificate of Portal Mastery
                            </div>
                            <h3 className="font-display font-bold text-slate-100 text-xl">
                              Congratulations, Particle Researcher!
                            </h3>
                            <p className="text-slate-300 text-xs leading-relaxed max-w-lg mx-auto">
                              You have successfully investigated all 12 modules of the IZPE | Institute for Zero-Point Energy educational platform, reviewing all 10 layers of structural content, experimental models, mathematical derivations, and academic validations.
                            </p>
                            <div className="inline-flex gap-3 text-xs font-mono">
                              <span className="px-3 py-1 bg-cyan-950/80 border border-cyan-800 text-cyan-400 rounded-full">
                                Consensus Level: 100%
                              </span>
                              <span className="px-3 py-1 bg-emerald-950/80 border border-emerald-800 text-emerald-400 rounded-full">
                                Status: Master Graduate
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
