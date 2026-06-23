'use client';

import * as React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useTheme } from './ThemeContext';

interface SafeImageProps {
  src: string;
  alt: string;
  type: 
    | 'thermodynamics'
    | 'casimir'
    | 'nanotech'
    | 'metrology'
    | 'cosmology'
    | 'faq'
    | 'peer-review'
    | 'dictionary'
    | 'archive';
  className?: string;
  itemProp?: string;
}

export default function SafeImage({ src, alt, type, className, itemProp }: SafeImageProps) {
  const { theme, isMounted } = useTheme();
  const [hasError, setHasError] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  // Set a 1.5-second auto-fallback timeout to prevent stuck loading states inside sandboxed previews
  React.useEffect(() => {
    if (!isMounted) return;
    
    const fallbackTimer = setTimeout(() => {
      if (isLoading) {
        setHasError(true);
        setIsLoading(false);
      }
    }, 1500);

    return () => clearTimeout(fallbackTimer);
  }, [isMounted, isLoading]);

  // Force-render beautifully engineered vector schemas instead of unpredictable stock photo sources if desired,
  // or use as absolute robust backup. Let's combine them: we attempt loading the image,
  // but if it fails (common in sandbox frames), the beautiful interactive schematic is loaded.
  
  const renderVectorFallback = () => {
    switch (type) {
      case 'thermodynamics':
        return (
          <svg className="w-full h-full bg-slate-950 text-slate-100 p-6 font-mono" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              </pattern>
              <linearGradient id="amberGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D97706" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#D97706" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0D9488" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#0D9488" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="#020617" />
            <rect width="100%" height="100%" fill="url(#grid)" />
            
            {/* Outline Frame */}
            <rect x="10" y="10" width="380" height="200" rx="6" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            
            {/* Carnot/Thermodynamic Grid Cycle Schematics */}
            <g transform="translate(40, 40)">
              {/* Hot Reservoir */}
              <rect x="10" y="20" width="80" height="50" rx="4" fill="url(#amberGrad)" stroke="#D97706" strokeWidth="1.5" />
              <text x="50" y="42" fill="#F59E0B" fontSize="10" fontWeight="bold" textAnchor="middle">HOT (TH)</text>
              <text x="50" y="55" fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">Source</text>
              
              {/* Energy Flow Arrow */}
              <path d="M 90 45 L 140 45" stroke="#D97706" strokeWidth="2" strokeDasharray="4 2" />
              <path d="M 140 45 L 135 41 M 140 45 L 135 49" stroke="#D97706" strokeWidth="2" />
              <text x="115" y="38" fill="#F59E0B" fontSize="8" textAnchor="middle">Q_H</text>

              {/* Central Working Engine */}
              <circle cx="170" cy="45" r="25" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
              <text x="170" y="49" fill="#94A3B8" fontSize="11" fontWeight="bold" textAnchor="middle">W = Q_H - Q_C</text>
              <text x="170" y="12" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle">ENGINE</text>

              {/* Dynamic useful Work extraction arrow */}
              <path d="M 170 70 L 170 110" stroke="#10B981" strokeWidth="2" />
              <path d="M 170 110 L 166 105 M 170 110 L 174 105" stroke="#10B981" strokeWidth="2" />
              <text x="182" y="93" fill="#10B981" fontSize="9" fontWeight="bold">WORK (W)</text>

              {/* Dissipated Heat Flow Arrow */}
              <path d="M 195 45 L 245 45" stroke="#0D9488" strokeWidth="2" strokeDasharray="4 2" />
              <path d="M 245 45 L 240 41 M 245 45 L 240 49" stroke="#0D9488" strokeWidth="2" />
              <text x="220" y="38" fill="#0D9488" fontSize="8" textAnchor="middle">Q_C</text>

              {/* Cold Reservoir */}
              <rect x="245" y="20" width="80" height="50" rx="4" fill="url(#tealGrad)" stroke="#0D9488" strokeWidth="1.5" />
              <text x="285" y="42" fill="#2DD4BF" fontSize="10" fontWeight="bold" textAnchor="middle">COLD (TC)</text>
              <text x="285" y="55" fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">Sink</text>
            </g>

            {/* Scientific limit notes */}
            <text x="20" y="195" fill="rgba(255,255,255,0.35)" fontSize="8">ΔS = ∫(dQ/T) ≥ 0  [Entropy Boundary]</text>
            <text x="380" y="195" fill="#EF4444" fontSize="8" fontWeight="bold" textAnchor="end">Overunity Limit: η &lt; 100%</text>
          </svg>
        );

      case 'casimir':
        return (
          <svg className="w-full h-full bg-slate-950 text-slate-100 p-6 font-mono" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-casimir" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="#020617" />
            <rect width="100%" height="100%" fill="url(#grid-casimir)" />
            <rect x="10" y="10" width="380" height="200" rx="6" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

            {/* Force Direction vectors outside */}
            <path d="M 40 110 L 115 110" stroke="#4FD1C5" strokeWidth="2.5" strokeDasharray="3 2" />
            <path d="M 115 110 L 105 104 M 115 110 L 105 116" stroke="#4FD1C5" strokeWidth="2.5" />
            
            <path d="M 360 110 L 285 110" stroke="#4FD1C5" strokeWidth="2.5" strokeDasharray="3 2" />
            <path d="M 285 110 L 295 104 M 285 110 L 295 116" stroke="#4FD1C5" strokeWidth="2.5" />

            {/* Casimir Plates */}
            <g transform="translate(130, 30)">
              {/* Plate A */}
              <rect x="0" y="10" width="12" height="140" rx="2" fill="#1E293B" stroke="#4FD1C5" strokeWidth="2" />
              <line x1="6" y1="10" x2="6" y2="150" stroke="#4FD1C5" strokeWidth="1" strokeDasharray="4 4" className="opacity-40" />

              {/* Dynamic wave pattern indicating suppressed internal field */}
              <path d="M 12 40 Q 40 10, 68 40 T 124 40" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
              <path d="M 12 90 Q 40 60, 68 90 T 124 90" stroke="rgba(79, 209, 197, 0.4)" strokeWidth="2" />
              <path d="M 12 140 Q 40 110, 68 140 T 124 140" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />

              {/* Outer complex virtual waves */}
              <path d="M -90 40 Q -65 80, -40 40 T 0 40" stroke="rgba(79, 209, 197, 0.7)" strokeWidth="1.5" />
              <path d="M -90 100 Q -65 140, -40 100 T 0 100" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              
              <path d="M 136 40 Q 166 80, 196 40 T 235 40" stroke="rgba(79, 209, 197, 0.7)" strokeWidth="1.5" />
              <path d="M 136 100 Q 166 140, 196 100 T 235 100" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

              {/* Plate B */}
              <rect x="124" y="10" width="12" height="140" rx="2" fill="#1E293B" stroke="#4FD1C5" strokeWidth="2" />
              <line x1="130" y1="10" x2="130" y2="150" stroke="#4FD1C5" strokeWidth="1" strokeDasharray="4 4" className="opacity-40" />

              {/* Internal Pressure label */}
              <text x="68" y="105" fill="#4FD1C5" fontSize="8" textAnchor="middle">Mode Restrict</text>
              <text x="68" y="117" fill="rgba(255,255,255,0.4)" fontSize="7" textAnchor="middle" letterSpacing="1">P_int &lt; P_ext</text>
            </g>

            <text x="20" y="195" fill="rgba(255,255,255,0.4)" fontSize="8">Cavity d &lt; λ_max  (Boundary Force)</text>
            <text x="380" y="195" fill="#4FD1C5" fontSize="8" fontWeight="bold" textAnchor="end">F_c/A = -π²ħc / 240d⁴</text>
          </svg>
        );

      case 'nanotech':
        return (
          <svg className="w-full h-full bg-slate-950 text-slate-100 p-6 font-mono" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-nano" width="15" height="15" patternUnits="userSpaceOnUse">
                <path d="M 15 0 L 0 0 0 15" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="#020617" />
            <rect width="100%" height="100%" fill="url(#grid-nano)" />
            <rect x="10" y="10" width="380" height="200" rx="6" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

            {/* Scale Calibration Marks */}
            <path d="M 40 30 L 40 170 M 360 30 L 360 170" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="2 4" />
            
            {/* MEMS Cantilever Beam structure */}
            <g transform="translate(60, 40)">
              {/* Anchor Substrate */}
              <rect x="0" y="30" width="50" height="80" rx="3" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
              <text x="25" y="75" fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">SILICON</text>
              <text x="25" y="87" fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">BASE</text>

              {/* Substrate Bottom layer */}
              <rect x="0" y="120" width="280" height="15" rx="2" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />

              {/* Bending Cantilever Beam (Showing Stiction down) */}
              <path d="M 45 42 C 120 42, 200 60, 245 118" stroke="#F59E0B" strokeWidth="3.5" fill="none" />
              <text x="140" y="35" fill="#F59E0B" fontSize="9" fontWeight="bold">Bent MEMS Lever</text>

              {/* Casimir attraction vector inside nanogap */}
              <path d="M 245 80 L 245 115" stroke="#EF4444" strokeWidth="1.5" />
              <path d="M 245 115 L 242 110 M 245 115 L 248 110" stroke="#EF4444" strokeWidth="1.5" />
              <text x="255" y="98" fill="#EF4444" fontSize="8" fontWeight="bold">Stiction</text>

              {/* Quantum Virtual Fluctuations in Gap */}
              <circle cx="190" cy="98" r="3" fill="rgba(79, 209, 197, 0.4)" />
              <circle cx="140" cy="78" r="2" fill="rgba(79, 209, 197, 0.4)" />
              <circle cx="215" cy="110" r="1.5" fill="rgba(79, 209, 197, 0.4)" />
            </g>

            <text x="20" y="195" fill="rgba(255,255,255,0.4)" fontSize="8">Gap &lt; 100 nm (Capacitive Pull-in)</text>
            <text x="380" y="195" fill="#F59E0B" fontSize="8" fontWeight="bold" textAnchor="end">Casimir Stiction Hazard</text>
          </svg>
        );

      case 'metrology':
        return (
          <svg className="w-full h-full bg-slate-950 text-slate-100 p-6 font-mono" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-metro" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="#020617" />
            <rect width="100%" height="100%" fill="url(#grid-metro)" />
            <rect x="10" y="10" width="380" height="200" rx="6" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

            {/* Atomic Cavity Ring */}
            <circle cx="200" cy="100" r="55" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="4" />
            <circle cx="200" cy="100" r="55" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="5 3" />
            
            {/* Standard atomic nodes inside lattice */}
            <circle cx="200" cy="100" r="8" fill="#8B5CF6" />
            <circle cx="170" cy="80" r="5" fill="#A78BFA" />
            <circle cx="230" cy="120" r="5" fill="#A78BFA" />
            <circle cx="170" cy="120" r="5" fill="#A78BFA" />
            <circle cx="230" cy="80" r="5" fill="#A78BFA" />

            {/* Electromagnetic Standing laser lattices */}
            <path d="M 120 100 L 280 100" stroke="#8B5CF6" strokeWidth="1.5" />
            <path d="M 200 40 L 200 160" stroke="#8B5CF6" strokeWidth="1.5" />
            
            {/* Resonant transitions wave graph overlay */}
            <path d="M 20 165 C 50 165, 80 145, 110 165 T 200 165 T 290 165 T 380 165" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <path d="M 20 165 C 50 165, 80 115, 110 165 T 200 165 T 290 165 T 380 165" stroke="#B794F6" strokeWidth="1.5" strokeDasharray="3 2" />

            <text x="200" y="32" fill="#B794F6" fontSize="9" fontWeight="bold" textAnchor="middle">Precision Atomic Resonance Cavity</text>
            <text x="200" y="180" fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">Lamb Shift Wave Shielding</text>

            <text x="20" y="195" fill="rgba(255,255,255,0.35)" fontSize="8">Cavity QED (Quantum Metrology)</text>
            <text x="380" y="195" fill="#8B5CF6" fontSize="8" fontWeight="bold" textAnchor="end">9,192,631,770 Hz Resonance</text>
          </svg>
        );

      case 'cosmology':
        return (
          <svg className="w-full h-full bg-slate-950 text-slate-100 p-6 font-mono" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="spaceglow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#D97706" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#020617" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="#020617" />
            
            {/* Space warp curvature grid */}
            <g opacity="0.3">
              <path d="M 0 110 H 400 M 200 0 V 220" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
              <circle cx="200" cy="110" r="30" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <circle cx="200" cy="110" r="60" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <circle cx="200" cy="110" r="90" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              <circle cx="200" cy="110" r="120" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              
              {/* Diagonals */}
              <line x1="0" y1="0" x2="400" y2="220" stroke="rgba(255,255,255,0.05)" strokeWidth="0.8" />
              <line x1="400" y1="0" x2="0" y2="220" stroke="rgba(255,255,255,0.05)" strokeWidth="0.8" />
            </g>

            {/* Glowing dark energy center */}
            <circle cx="200" cy="110" r="70" fill="url(#spaceglow)" />

            {/* Expansion Vectors (Arrows pointing out) */}
            <g stroke="#F59E0B" strokeWidth="1.5">
              <path d="M 120 70 L 90 50 M 90 50 H 100 M 90 50 V 60" />
              <path d="M 280 70 L 310 50 M 310 50 H 300 M 310 50 V 60" />
              <path d="M 120 150 L 90 170 M 90 170 H 100 M 90 170 V 160" />
              <path d="M 280 150 L 310 170 M 310 170 H 300 M 310 170 V 160" />
            </g>

            <text x="200" y="32" fill="#F59E0B" fontSize="9" fontWeight="bold" textAnchor="middle">Cosmological Standard Expansion</text>
            <text x="200" y="180" fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="middle">Calculated vs Observed Vacuum Den. discrepancy (10¹²⁰)</text>

            <text x="20" y="195" fill="rgba(255,255,255,0.4)" fontSize="8">Vacuum Catastrophe (Λ-CDM)</text>
            <text x="380" y="195" fill="#F59E0B" fontSize="8" fontWeight="bold" textAnchor="end">Λ_eff = ρ_vac + λ_bare</text>
          </svg>
        );

      case 'faq':
        return (
          <svg className="w-full h-full bg-slate-950 text-slate-100 p-6 font-mono" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#020617" />
            <rect x="10" y="10" width="380" height="200" rx="6" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

            {/* Blueprint grid lines */}
            <line x1="40" y1="50" x2="360" y2="50" stroke="rgba(255,255,255,0.05)" />
            <line x1="40" y1="100" x2="360" y2="100" stroke="rgba(255,255,255,0.05)" />
            <line x1="40" y1="150" x2="360" y2="150" stroke="rgba(255,255,255,0.05)" />

            {/* Physics compass orbited schema */}
            <circle cx="120" cy="100" r="35" stroke="rgba(79, 209, 197, 0.4)" strokeWidth="1.5" />
            <circle cx="120" cy="100" r="45" stroke="rgba(79, 209, 197, 0.15)" strokeWidth="1" strokeDasharray="3 3" />
            
            {/* Blueprint Book representation */}
            <rect x="210" y="60" width="110" height="80" rx="4" fill="#0F172A" stroke="#334155" strokeWidth="2" />
            {/* Book binding */}
            <path d="M 230 60 V 140" stroke="#4FD1C5" strokeWidth="2" />
            {/* Inside book horizontal lines */}
            <line x1="240" y1="80" x2="300" y2="80" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
            <line x1="240" y1="95" x2="290" y2="95" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
            <line x1="240" y1="110" x2="305" y2="110" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

            <circle cx="120" cy="100" r="4" fill="#4FD1C5" />
            <line x1="120" y1="65" x2="120" y2="135" stroke="#4FD1C5" strokeWidth="1" />
            <line x1="85" y1="100" x2="155" y2="100" stroke="#4FD1C5" strokeWidth="1" />

            <text x="200" y="32" fill="#4FD1C5" fontSize="9" fontWeight="bold" textAnchor="middle">Physical Laws verification index</text>

            <text x="20" y="195" fill="rgba(255,255,255,0.4)" fontSize="8">Open Inquiry Archives</text>
            <text x="380" y="195" fill="#4FD1C5" fontSize="8" fontWeight="bold" textAnchor="end">ħ, c, G, kb (The Constants)</text>
          </svg>
        );

      case 'peer-review':
        return (
          <svg className="w-full h-full bg-slate-950 text-slate-100 p-6 font-mono" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#020617" />
            <rect x="10" y="10" width="380" height="200" rx="6" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

            {/* Core consensus chart */}
            <g transform="translate(40, 50)">
              {/* Chart axes */}
              <path d="M 10 10 V 110 H 130" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              
              {/* Theoretical line */}
              <path d="M 15 105 L 45 40 L 75 80 L 105 15 L 125 15" stroke="rgba(79,209,197,0.3)" strokeWidth="3" fill="none" />
              
              {/* Experimental verified data points */}
              <circle cx="15" cy="105" r="4" fill="#4FD1C5" />
              <circle cx="45" cy="40" r="4" fill="#4FD1C5" />
              <circle cx="75" cy="80" r="4" fill="#4FD1C5" />
              <circle cx="105" cy="15" r="4" fill="#4FD1C5" />
              <circle cx="125" cy="15" r="4" fill="#4FD1C5" />

              <text x="10" y="125" fill="rgba(255,255,255,0.3)" fontSize="7">Theory Spectrum vs Observation</text>
            </g>

            {/* Peer-review loop web */}
            <g transform="translate(250, 100)">
              <circle cx="0" cy="-35" r="18" fill="#1E293B" stroke="#4FD1C5" strokeWidth="1.5" />
              <text x="0" y="-32" fill="#4FD1C5" fontSize="7" fontWeight="bold" textAnchor="middle">Theory</text>

              <circle cx="-35" cy="20" r="18" fill="#1E293B" stroke="#4FD1C5" strokeWidth="1.5" />
              <text x="-35" y="23" fill="#4FD1C5" fontSize="7" fontWeight="bold" textAnchor="middle">Review</text>

              <circle cx="35" cy="20" r="18" fill="#1E293B" stroke="#4FD1C5" strokeWidth="1.5" />
              <text x="35" y="23" fill="#4FD1C5" fontSize="7" fontWeight="bold" textAnchor="middle">Lab</text>

              {/* Loop Arrows */}
              <path d="M -8 -15 L -27 5" stroke="#334155" strokeWidth="1.5" />
              <path d="M -15 20 H 15" stroke="#334155" strokeWidth="1.5" />
              <path d="M 27 5 L 8 -15" stroke="#334155" strokeWidth="1.5" />
            </g>

            <text x="200" y="32" fill="#4FD1C5" fontSize="9" fontWeight="bold" textAnchor="middle">Scientific Consensus & Calibration Verification</text>

            <text x="20" y="195" fill="rgba(255,255,255,0.4)" fontSize="8">Double-Blind Peer Review</text>
            <text x="380" y="195" fill="#10B981" fontSize="8" fontWeight="bold" textAnchor="end">VERIFIED CONSENSUS ✓</text>
          </svg>
        );

      case 'dictionary':
        return (
          <svg className="w-full h-full bg-slate-950 text-slate-100 p-6 font-mono" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#020617" />
            <rect x="10" y="10" width="380" height="200" rx="6" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

            {/* Orbit paths */}
            <circle cx="200" cy="110" r="70" stroke="rgba(79, 209, 197, 0.12)" strokeWidth="1" />
            <circle cx="200" cy="110" r="50" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
            
            {/* Magnifying atomic glass schematic */}
            <g transform="translate(200, 110)">
              <line x1="0" y1="0" x2="35" y2="35" stroke="#4FD1C5" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="28" fill="#0F172A" stroke="#4FD1C5" strokeWidth="2" />
              
              {/* Virtual waves inside glass */}
              <path d="M -15 -5 Q 0 15, 15 -5" stroke="rgba(79, 209, 197, 0.8)" strokeWidth="1.5" strokeDasharray="1 1" />
              <path d="M -20 5 Q 0 -15, 20 5" stroke="#EF4444" strokeWidth="1" />
              
              {/* Electron nodes */}
              <circle cx="-14" cy="-14" r="3.5" fill="#4FD1C5" />
              <circle cx="14" cy="14" r="3.5" fill="#4FD1C5" />
            </g>

            <text x="200" y="32" fill="#4FD1C5" fontSize="9" fontWeight="bold" textAnchor="middle">Unified Quantum Nomenclature</text>

            <text x="20" y="195" fill="rgba(255,255,255,0.4)" fontSize="8">Open Science Lexicon</text>
            <text x="380" y="195" fill="#4FD1C5" fontSize="8" fontWeight="bold" textAnchor="end">IZPE PHYSICS MANUAL</text>
          </svg>
        );

      case 'archive':
      default:
        return (
          <svg className="w-full h-full bg-slate-950 text-slate-100 p-6 font-mono" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-default" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="#020617" />
            <rect width="100%" height="100%" fill="url(#grid-default)" />
            <rect x="10" y="10" width="380" height="200" rx="6" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

            {/* Elegant multi-wave quantum superposition loop */}
            <path d="M 40 100 Q 120 20, 200 100 T 360 100" stroke="#4FD1C5" strokeWidth="1.5" strokeDasharray="4 2" />
            <path d="M 40 100 Q 120 180, 200 100 T 360 100" stroke="#4FD1C5" strokeWidth="1" />
            <path d="M 40 100 Q 120 100, 200 100 T 360 100" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />

            {/* Virtual particles pair creation along wave */}
            <circle cx="120" cy="55" r="4.5" fill="#EF4444" />
            <circle cx="120" cy="145" r="4.5" fill="#3B82F6" />
            <line x1="120" y1="55" x2="120" y2="145" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="2 2" />

            <text x="200" y="32" fill="#4FD1C5" fontSize="9" fontWeight="bold" textAnchor="middle">Interactive Quantum Fluctuation Blueprint</text>
            <text x="200" y="180" fill="rgba(255,255,255,0.4)" fontSize="8" textAnchor="middle">Virtual Particle Vector loop creation and annihilation</text>

            <text x="20" y="195" fill="rgba(255,255,255,0.4)" fontSize="8">Quantum Electrodynamics (QED)</text>
            <text x="380" y="195" fill="#4FD1C5" fontSize="8" fontWeight="bold" textAnchor="end">ΔE · Δt ≥ ħ/2</text>
          </svg>
        );
    }
  };

  const handleImageError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  if (!isMounted) {
    // SSR Fallback matches container layout
    return (
      <div className={cn("w-full h-full bg-slate-900 border border-slate-300/[0.1] relative", className)}>
        {renderVectorFallback()}
      </div>
    );
  }

  return (
    <div className={cn("relative w-full h-full overflow-hidden select-none bg-slate-950", className)}>
      {/* Loading state - show a beautiful tech-spinner on dark background */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#020617] z-20">
          <div className="relative flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#4FD1C5]/80"></div>
            <span className="absolute text-[8px] font-mono text-[#4FD1C5]/50 uppercase tracking-widest">ZPE</span>
          </div>
        </div>
      )}

      {/* Render Image or Vector */}
      {!hasError ? (
        <motion.div
          id={`safe-image-wrap-${type}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoading ? 0 : 1 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full relative"
        >
          <img
            src={src}
            alt={alt}
            itemProp={itemProp}
            onError={handleImageError}
            onLoad={handleImageLoad}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      ) : (
        <motion.div
          id={`vector-fallback-${type}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full"
        >
          {renderVectorFallback()}
        </motion.div>
      )}
    </div>
  );
}
