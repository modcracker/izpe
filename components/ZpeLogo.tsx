'use client';

import * as React from 'react';
import { useTheme } from './ThemeContext';

export default function ZpeLogo({ className = 'w-6 h-6' }: { className?: string }) {
  const { theme, accentClass, isMounted } = useTheme();

  // Dynamic colors matching the selected theme accent
  const primaryColor = isMounted ? accentClass.primary : '#4FD1C5';
  const secondaryColor = theme === 'light' ? '#7C3AED' : '#B794F6';
  const strokeColor = theme === 'light' ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)';
  const gridColor = theme === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)';

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <style>{`
        .logo-spin-slow {
          transform-origin: 50px 50px;
          animation: logo-spin-clockwise 30s linear infinite;
        }
        .logo-spin-medium {
          transform-origin: 50px 50px;
          animation: logo-spin-counter 20s linear infinite;
        }
        .logo-particle-pulse-1 {
          transform-origin: 32px 35px;
          animation: logo-pulse-fluctuate 3s ease-in-out infinite;
        }
        .logo-particle-pulse-2 {
          transform-origin: 68px 65px;
          animation: logo-pulse-fluctuate 3s ease-in-out infinite 1.5s;
        }
        .logo-wave-flow {
          stroke-dasharray: 80;
          animation: logo-wave-phase 6s linear infinite;
        }
        .logo-wave-secondary {
          stroke-dasharray: 60;
          animation: logo-wave-phase-reverse 8s linear infinite;
        }
        @keyframes logo-spin-clockwise {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes logo-spin-counter {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes logo-pulse-fluctuate {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 1px ${primaryColor}); opacity: 0.7; }
          50% { transform: scale(1.25); filter: drop-shadow(0 0 6px ${primaryColor}); opacity: 1; }
        }
        @keyframes logo-wave-phase {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: 80; }
        }
        @keyframes logo-wave-phase-reverse {
          from { stroke-dashoffset: 80; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>

      <defs>
        {/* Advanced Glow filter */}
        <filter id="logo-quantum-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* High-Contrast Gradients */}
        <linearGradient id="logo-prime-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primaryColor} />
          <stop offset="50%" stopColor="#2DD4BF" />
          <stop offset="100%" stopColor={secondaryColor} />
        </linearGradient>

        <linearGradient id="logo-sec-grad" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={secondaryColor} />
          <stop offset="100%" stopColor={primaryColor} stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {/* 1. SCIENTIFIC INSTRUMENTATION RANGE & POLAR GRIDS */}
      {/* Outer measurement ticks - rotating slowly like a calibrated diagnostic ring */}
      <g className="logo-spin-slow">
        {/* Concentric scale lines */}
        <circle cx="50" cy="50" r="46" stroke={primaryColor} strokeWidth="0.5" strokeDasharray="1 5" className="opacity-45" />
        <circle cx="50" cy="50" r="43" stroke={primaryColor} strokeWidth="0.5" strokeDasharray="3 3" className="opacity-30" />
        {/* Dial Ticks (12 main compass nodes) */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = parseFloat((50 + 43 * Math.cos(rad)).toFixed(5));
          const y1 = parseFloat((50 + 43 * Math.sin(rad)).toFixed(5));
          const x2 = parseFloat((50 + 46 * Math.cos(rad)).toFixed(5));
          const y2 = parseFloat((50 + 46 * Math.sin(rad)).toFixed(5));
          return (
            <line
              key={angle}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={primaryColor}
              strokeWidth="0.75"
              className="opacity-60"
            />
          );
        })}
      </g>

      {/* Inner containment field rings */}
      <circle cx="50" cy="50" r="39" stroke={gridColor} strokeWidth="0.85" />
      <circle cx="50" cy="50" r="28" stroke={secondaryColor} strokeWidth="0.5" strokeDasharray="2 4" className="opacity-40" />

      {/* Axis grids - Coordinates system */}
      <line x1="50" y1="4" x2="50" y2="96" stroke={gridColor} strokeWidth="0.5" strokeDasharray="3 3" />
      <line x1="4" y1="50" x2="96" y2="50" stroke={gridColor} strokeWidth="0.5" strokeDasharray="3 3" />

      {/* 2. DUAL QUANTUM WAVE INTERFERENCE CHANNELS */}
      {/* Primary wave packet - moving from left to right */}
      <path
        d="M 6 50 C 22 50, 25 24, 35 24 C 45 24, 48 76, 55 76 C 62 76, 65 24, 75 24 C 85 24, 88 50, 94 50"
        stroke="url(#logo-prime-grad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="logo-wave-flow"
      />

      {/* Secondary interfering field (opposite phase) */}
      <path
        d="M 6 50 C 18 50, 25 72, 35 72 C 45 72, 48 28, 55 28 C 62 28, 65 72, 75 72 C 82 72, 88 50, 94 50"
        stroke="url(#logo-sec-grad)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="logo-wave-secondary opacity-65"
      />

      {/* 3. CORE INTEGRATED "I-Z" MONOGRAM EMBLEM */}
      <g>
        {/* Outer Hexagonal Shield of the Core */}
        <polygon
          points="50,30 67,40 67,60 50,70 33,60 33,40"
          stroke={theme === 'light' ? 'rgba(15, 23, 42, 0.15)' : 'rgba(255, 255, 255, 0.12)'}
          strokeWidth="1"
          fill={theme === 'light' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(10, 15, 29, 0.5)'}
          className="backdrop-blur-[2px]"
        />

        {/* Elegant "Z" Monogram Lines */}
        <path
          d="M 37 38 H 63 L 37 62 H 63"
          stroke={strokeColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
        />

        {/* Elegant "I" Spine intersecting the center */}
        {/* Upper serif bar */}
        <line
          x1="43"
          y1="33"
          x2="57"
          y2="33"
          stroke={primaryColor}
          strokeWidth="2.75"
          strokeLinecap="round"
          style={{ filter: 'url(#logo-quantum-glow)' }}
        />
        {/* Lower serif bar */}
        <line
          x1="43"
          y1="67"
          x2="57"
          y2="67"
          stroke={primaryColor}
          strokeWidth="2.75"
          strokeLinecap="round"
          style={{ filter: 'url(#logo-quantum-glow)' }}
        />
        {/* Main vertical core spine */}
        <line
          x1="50"
          y1="33"
          x2="50"
          y2="67"
          stroke={primaryColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          style={{ filter: 'url(#logo-quantum-glow)' }}
        />
      </g>

      {/* 4. FLUCTUATING VIRTUAL PARTICLE PAIR GENERATION */}
      {/* Particle A (Excited node at peak phase) */}
      <g className="logo-particle-pulse-1">
        <circle cx="32" cy="35" r="4.5" fill={primaryColor} opacity="0.2" />
        <circle cx="32" cy="35" r="3" fill={primaryColor} style={{ filter: 'url(#logo-quantum-glow)' }} />
        <circle cx="32" cy="35" r="1.25" fill="#FFFFFF" />
      </g>

      {/* Particle B (Complementary ground node) */}
      <g className="logo-particle-pulse-2">
        <circle cx="68" cy="65" r="4.5" fill={secondaryColor} opacity="0.2" />
        <circle cx="68" cy="65" r="3" fill={secondaryColor} style={{ filter: 'url(#logo-quantum-glow)' }} />
        <circle cx="68" cy="65" r="1.25" fill="#FFFFFF" />
      </g>

      {/* Entanglement correlation vector link */}
      <line
        x1="32"
        y1="35"
        x2="68"
        y2="65"
        stroke={theme === 'light' ? 'rgba(15, 23, 42, 0.15)' : 'rgba(255, 255, 255, 0.15)'}
        strokeWidth="0.85"
        strokeDasharray="2 3"
      />
    </svg>
  );
}
