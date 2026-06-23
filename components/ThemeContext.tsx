'use client';

import * as React from 'react';

export type Theme = 'dark' | 'light';
export type Accent = 'teal' | 'violet' | 'amber' | 'rose';

export interface AccentThemeDef {
  primary: string; // Hex color for SVG/Canvas
  accentText: string; // E.g. 'text-[#4FD1C5]'
  accentBg: string; // E.g. 'bg-[#4FD1C5]/10'
  accentBorder: string; // E.g. 'border-[#4FD1C5]'
  accentGlow: string; // E.g. 'shadow-[#4FD1C5]/40'
  accentHover: string; // E.g. 'hover:text-[#4FD1C5]'
  gradientFrom: string; // E.g. 'from-[#4FD1C5]'
}

interface ThemeContextType {
  theme: Theme;
  accent: Accent;
  toggleTheme: () => void;
  setAccent: (accent: Accent) => void;
  themeClass: {
    bg: string;
    bgMuted: string;
    card: string;
    cardHover: string;
    border: string;
    textPrimary: string;
    textMuted: string;
    textInverted: string;
    starOpacity: string;
  };
  accentClass: AccentThemeDef;
  isMounted: boolean;
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined);

const accentConfigs: Record<Accent, AccentThemeDef> = {
  teal: {
    primary: '#0D9488',
    accentText: 'text-[#0D9488] dark:text-[#2DD4BF]',
    accentBg: 'bg-[#0D9488]/10 dark:bg-[#2DD4BF]/10',
    accentBorder: 'border-[#0D9488]/20 dark:border-[#2DD4BF]/20',
    accentGlow: 'shadow-[#0D9488]/15 dark:shadow-[#2DD4BF]/20',
    accentHover: 'hover:text-[#0D9488] dark:hover:text-[#2DD4BF]',
    gradientFrom: 'from-[#0D9488] dark:from-[#2DD4BF]',
  },
  violet: {
    primary: '#7C3AED',
    accentText: 'text-[#7C3AED] dark:text-[#A78BFA]',
    accentBg: 'bg-[#7C3AED]/10 dark:bg-[#A78BFA]/10',
    accentBorder: 'border-[#7C3AED]/20 dark:border-[#A78BFA]/20',
    accentGlow: 'shadow-[#7C3AED]/15 dark:shadow-[#A78BFA]/20',
    accentHover: 'hover:text-[#7C3AED] dark:hover:text-[#A78BFA]',
    gradientFrom: 'from-[#7C3AED] dark:from-[#A78BFA]',
  },
  amber: {
    primary: '#D97706',
    accentText: 'text-[#D97706] dark:text-[#FBBF24]',
    accentBg: 'bg-[#D97706]/10 dark:bg-[#FBBF24]/10',
    accentBorder: 'border-[#D97706]/20 dark:border-[#FBBF24]/20',
    accentGlow: 'shadow-[#D97706]/15 dark:shadow-[#FBBF24]/20',
    accentHover: 'hover:text-[#D97706] dark:hover:text-[#FBBF24]',
    gradientFrom: 'from-[#D97706] dark:from-[#FBBF24]',
  },
  rose: {
    primary: '#E11D48',
    accentText: 'text-[#E11D48] dark:text-[#F43F5E]',
    accentBg: 'bg-[#E11D48]/10 dark:bg-[#F43F5E]/10',
    accentBorder: 'border-[#E11D48]/20 dark:border-[#F43F5E]/20',
    accentGlow: 'shadow-[#E11D48]/15 dark:shadow-[#F43F5E]/20',
    accentHover: 'hover:text-[#E11D48] dark:hover:text-[#F43F5E]',
    gradientFrom: 'from-[#E11D48] dark:from-[#F43F5E]',
  }
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<Theme>('light');
  const [accent, setAccentState] = React.useState<Accent>('amber');
  const [isMounted, setIsMounted] = React.useState(false);

  // Read preferences on mount
  React.useEffect(() => {
    // Schedule reading preferences asynchronously to prevent synchronous cascading renders on mount
    const timer = setTimeout(() => {
      const savedTheme = localStorage.getItem('izpe-theme') as Theme;
      const savedAccent = localStorage.getItem('izpe-accent') as Accent;
      
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setTheme(savedTheme);
      } else {
        setTheme('light');
      }

      if (savedAccent && ['teal', 'violet', 'amber', 'rose'].includes(savedAccent)) {
        setAccentState(savedAccent);
      } else {
        setAccentState('amber');
      }
      
      setIsMounted(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = React.useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('izpe-theme', next);
      return next;
    });
  }, []);

  const setAccent = React.useCallback((nextAccent: Accent) => {
    setAccentState(nextAccent);
    localStorage.setItem('izpe-accent', nextAccent);
  }, []);

  // Sync class on document root to assist external frameworks or direct stylesheet modifications
  React.useEffect(() => {
    if (!isMounted) return;
    const root = window.document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
  }, [theme, isMounted]);

  const themeClass = React.useMemo(() => {
    if (theme === 'light') {
      return {
        bg: 'bg-[#FAF7F2]',
        bgMuted: 'bg-[#F2ECE2]',
        card: 'bg-white border-slate-300/50 shadow-sm',
        cardHover: 'hover:border-[#D97706]/40 hover:shadow-md',
        border: 'border-slate-300/40',
        textPrimary: 'text-[#1C1613]',
        textMuted: 'text-[#504A45]',
        textInverted: 'text-white',
        starOpacity: 'opacity-[0.03]',
      };
    }
    return {
      bg: 'bg-[#0E0D0C]',
      bgMuted: 'bg-[#171513]',
      card: 'bg-[#171513] border-white/[0.05] shadow-2xl',
      cardHover: 'hover:border-white/[0.12]',
      border: 'border-white/[0.05]',
      textPrimary: 'text-[#ECE8E2]',
      textMuted: 'text-[#ECE8E2]/65',
      textInverted: 'text-[#0E0D0C]',
      starOpacity: 'opacity-[0.08]',
    };
  }, [theme]);

  const accentClass = React.useMemo(() => {
    return accentConfigs[accent];
  }, [accent]);

  const value = React.useMemo(() => ({
    theme,
    accent,
    toggleTheme,
    setAccent,
    themeClass,
    accentClass,
    isMounted,
  }), [theme, accent, toggleTheme, setAccent, themeClass, accentClass, isMounted]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = React.useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
