'use client';

import * as React from 'react';
import Link from 'next/link';
import { Waves, RefreshCw } from 'lucide-react';

export default function NotFound() {
  return (
    <div id="not-found-container" className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden py-12">
      {/* Space drifting mesh background */}
      <div className="absolute inset-0 bg-[#0A0E17] pointer-events-none z-0">
        <div 
          className="absolute inset-0 opacity-[0.14] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(ellipse at center, #ffffff 1px, transparent 1px)',
            backgroundSize: '30px 30px',
            animation: 'drifting-points 140s linear infinite',
          }}
        />
        {/* Soft neon circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#4FD1C5]/10 blur-[100px]" />
      </div>

      {/* Main card box details */}
      <div className="relative text-center max-w-md mx-auto px-4 z-10 space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#4FD1C5]/10 border border-[#4FD1C5]/20 p-2 text-[#4FD1C5] animate-bounce">
          <Waves className="w-10 h-10" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-6xl font-mono font-bold text-[#4FD1C5] tracking-wider leading-none">
            404
          </h1>
          <h2 className="text-xl sm:text-2xl font-sans font-bold text-white tracking-tight">
            Quantum Fluctuation Detected!
          </h2>
        </div>

        <p className="text-sm text-[#E8EAF0]/65 leading-relaxed font-sans">
          The physical coordinate you requested has dissolved back into vacuum energy fluctuations. It holds zero-point energy but zero material content.
        </p>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#4FD1C5] to-[#B794F6] text-[#0A0E17] font-sans font-bold text-sm rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-[0_4px_20px_rgba(79,209,197,0.4)]"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Re-Stabilize Coordinates</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
