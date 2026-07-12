"use client";

import dynamic from 'next/dynamic';

const HomePageClient = dynamic(() => import('../HomePageClient'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400 font-sans gap-4">
      <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin"></div>
      <div className="text-sm font-mono tracking-wider text-cyan-400">LOADING QUANTUM FIELD DATA...</div>
    </div>
  ),
});

export default function Page() {
  return <HomePageClient initialSection='interpretations-of-i' />;
}
