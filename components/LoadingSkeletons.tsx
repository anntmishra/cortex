'use client';

import { motion } from 'framer-motion';

export function NoteCardSkeleton({ viewMode }: { viewMode: 'grid' | 'list' }) {
  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 animate-pulse">
      <div className="flex items-start space-x-2 mb-2">
        <div className="w-8 h-8 rounded-lg bg-zinc-800" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-zinc-800 rounded w-3/4" />
        </div>
      </div>
      <div className="ml-10 space-y-2">
        <div className="h-3 bg-zinc-800 rounded w-full" />
        <div className="h-3 bg-zinc-800 rounded w-5/6" />
        <div className="flex items-center justify-between mt-3">
          <div className="h-3 bg-zinc-800 rounded w-24" />
          <div className="h-3 bg-zinc-800 rounded w-16" />
        </div>
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-black">
      {/* Header Skeleton */}
      <header className="bg-zinc-900/50 backdrop-blur-sm border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded bg-zinc-800 animate-pulse" />
              <div className="h-5 w-16 bg-zinc-800 rounded animate-pulse" />
            </div>
            <div className="flex-1 max-w-xl mx-8">
              <div className="h-9 bg-zinc-800 rounded-lg animate-pulse" />
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-md bg-zinc-800 animate-pulse" />
              <div className="w-9 h-9 rounded-md bg-zinc-800 animate-pulse" />
              <div className="w-9 h-9 rounded-full bg-zinc-800 animate-pulse" />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Skeleton */}
          <aside className="lg:col-span-1 space-y-3">
            <div className="h-10 bg-zinc-800 rounded-lg animate-pulse" />
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-2 space-y-1">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-9 bg-zinc-800 rounded-md animate-pulse" />
              ))}
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-3">
              <div className="h-4 bg-zinc-800 rounded w-24 mb-3 animate-pulse" />
              <div className="space-y-2.5">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-5 bg-zinc-800 rounded animate-pulse" />
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content Skeleton */}
          <main className="lg:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <div className="space-y-2">
                <div className="h-6 w-32 bg-zinc-800 rounded animate-pulse" />
                <div className="h-4 w-24 bg-zinc-800 rounded animate-pulse" />
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-9 w-24 bg-zinc-800 rounded-lg animate-pulse" />
                <div className="h-9 w-24 bg-zinc-800 rounded-lg animate-pulse" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <NoteCardSkeleton key={i} viewMode="grid" />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
