'use client';

import * as React from 'react';
import { useTheme } from './ThemeContext';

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
    </div>
  );
}
