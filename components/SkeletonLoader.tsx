'use client';

import * as React from 'react';
import { useTheme } from './ThemeContext';
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  const { theme } = useTheme();
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg",
        theme === 'light'
          ? "bg-slate-200/80"
          : "bg-white/[0.04]",
        className
      )}
    />
  );
}

export function TimelineSkeleton() {
  const { theme } = useTheme();
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
      {/* Header skeleton */}
      <div className="text-center space-y-3 mb-16">
        <Skeleton className="h-6 w-36 mx-auto rounded-full" />
        <Skeleton className="h-10 w-2/3 mx-auto" />
        <Skeleton className="h-4 w-1/2 mx-auto" />
      </div>

      {/* Timeline nodes */}
      <div className="relative border-l border-slate-300/30 dark:border-white/5 ml-4 md:ml-32 space-y-12">
        {[1, 2, 3, 4].map((index) => (
          <div key={index} className="relative pl-8 md:pl-12">
            {/* Year Node indicator */}
            <div className="absolute -left-[11px] top-1">
              <div className={cn(
                "w-5 h-5 rounded-full border-2",
                theme === 'light'
                  ? "bg-white border-slate-300"
                  : "bg-slate-950 border-white/20"
              )}>
                <div className="w-1.5 h-1.5 rounded-full bg-[#4FD1C5] m-0.5 animate-ping" />
              </div>
            </div>

            {/* Content card */}
            <div className={cn(
              "rounded-2xl border p-6 space-y-4",
              theme === 'light'
                ? "bg-white/80 border-slate-200/80 shadow-sm"
                : "bg-[#090D16]/40 border-white/[0.04]"
            )}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/50 dark:border-white/5 pb-3">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-6 w-48" />
                </div>
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <div className="space-y-2.5">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[92%]" />
                <Skeleton className="h-4 w-[85%]" />
              </div>
              <div className="flex gap-2 pt-2">
                <Skeleton className="h-6 w-16 rounded-md" />
                <Skeleton className="h-6 w-20 rounded-md" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ComparisonsSkeleton() {
  const { theme } = useTheme();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header skeleton */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Skeleton className="h-6 w-40 mx-auto rounded-full" />
        <Skeleton className="h-12 w-3/4 mx-auto" />
        <Skeleton className="h-4 w-5/6 mx-auto" />
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((index) => (
          <div
            key={index}
            className={cn(
              "rounded-2xl border p-6 space-y-5 flex flex-col justify-between",
              theme === 'light'
                ? "bg-white/70 border-slate-200/80 shadow-sm"
                : "bg-[#090D16]/50 border-white/[0.03]"
            )}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-10 h-10 rounded-xl" />
                  <div className="space-y-1.5">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
                <Skeleton className="h-5 w-12 rounded-full" />
              </div>
              <div className="space-y-2 pt-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[95%]" />
                <Skeleton className="h-3 w-[70%]" />
              </div>
            </div>
            <div className="border-t border-slate-200/50 dark:border-white/5 pt-4 flex items-center justify-between">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GenericSkeleton() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto p-6">
      <Skeleton className="h-8 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-42 w-full rounded-2xl" />
      <div className="grid grid-cols-3 gap-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    </div>
  );
}
