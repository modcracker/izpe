'use client';

import * as React from 'react';
import { useTheme } from './ThemeContext';
import { cn } from '@/lib/utils';

export default function ThemeLayout({ children }: { children: React.ReactNode }) {
  const { themeClass, isMounted } = useTheme();

  return (
    <div 
      className={cn(
        "min-h-screen flex flex-col font-sans transition-colors duration-300",
        isMounted ? `${themeClass.bg} ${themeClass.textPrimary}` : "bg-[#0A0E17] text-[#E8EAF0]"
      )}
    >
      {children}
    </div>
  );
}
