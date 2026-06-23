'use client';

import * as React from 'react';

export default function ZpeLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Background soft glow filter */}
      <defs>
        <filter id="glow-gold" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Intersecting quantum wave/state lines (Wave-particle duality) */}
      <path
        d="M 5 50 Q 27.5 25, 50 50 T 95 50"
        stroke="#D97706"
        strokeWidth="3.2"
        strokeLinecap="round"
        className="opacity-90"
        style={{ filter: 'url(#glow-gold)' }}
      />
      <path
        d="M 5 50 Q 27.5 75, 50 50 T 95 50"
        stroke="#B45309"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="opacity-70"
      />

      {/* Oscillator Central Virtual Particle Orbits (Dashed) */}
      <circle
        cx="35"
        cy="50"
        r="14"
        stroke="rgba(217, 119, 6, 0.25)"
        strokeWidth="1.2"
        strokeDasharray="2 3"
      />
      <circle
        cx="65"
        cy="50"
        r="14"
        stroke="rgba(217, 119, 6, 0.25)"
        strokeWidth="1.2"
        strokeDasharray="2 3"
      />

      {/* Particle & Antiparticle Pair (glowing vertices representing fluctuation) */}
      <circle cx="35" cy="36" r="4" fill="#F59E0B" style={{ filter: 'url(#glow-gold)' }} />
      <circle cx="65" cy="64" r="4" fill="#D97706" />
      
      {/* Tiny connection representing entanglement correlation */}
      <line
        x1="35"
        y1="36"
        x2="65"
        y2="64"
        stroke="rgba(0, 0, 0, 0.15)"
        className="dark:stroke-white/20"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
    </svg>
  );
}
