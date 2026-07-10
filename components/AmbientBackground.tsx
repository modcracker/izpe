'use client';

import * as React from 'react';
import { useTheme } from './ThemeContext';
import ZpeLogo from './ZpeLogo';

interface AmbientBackgroundProps {
  seed?: string;
  blurLevel?: number;
  opacityDark?: number;
  opacityLight?: number;
}

export default function AmbientBackground({}: AmbientBackgroundProps = {}) {
  const { theme, isMounted } = useTheme();

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
      {/* Exquisite micro-grid mesh to look like draft/graph paper */}
      <div 
        className="absolute inset-0 opacity-[0.015] dark:opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
          color: theme === 'light' ? '#1C1613' : '#ECE8E2'
        }}
      />
      
      {/* Warm soft gradient overlay */}
      <div 
        className="absolute inset-0 transition-opacity duration-500" 
        style={{
          background: theme === 'light'
            ? 'radial-gradient(circle at 50% 20%, rgba(245, 158, 11, 0.03) 0%, rgba(217, 119, 6, 0.01) 50%, rgba(250, 247, 242, 0) 100%)'
            : 'radial-gradient(circle at 50% 20%, rgba(217, 119, 6, 0.03) 0%, rgba(0, 0, 0, 0) 80%)'
        }}
      />

      {/* Giant, atmospheric custom quantum logo watermarks to ground the branding */}
      <div 
        className="absolute -right-32 -top-32 w-[500px] h-[500px] lg:w-[700px] lg:h-[700px] pointer-events-none opacity-[0.025] dark:opacity-[0.04] transition-all duration-1000"
        style={{
          transform: 'rotate(15deg)',
        }}
      >
        <ZpeLogo className="w-full h-full" />
      </div>

      <div 
        className="absolute -left-40 -bottom-40 w-[400px] h-[400px] lg:w-[550px] lg:h-[550px] pointer-events-none opacity-[0.015] dark:opacity-[0.025] transition-all duration-1000"
        style={{
          transform: 'rotate(-20deg)',
        }}
      >
        <ZpeLogo className="w-full h-full" />
      </div>
    </div>
  );
}
