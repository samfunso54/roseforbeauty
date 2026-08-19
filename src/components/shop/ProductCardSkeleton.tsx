import React from 'react';

export function ProductCardSkeleton() {
  return (
    <div className="rounded-3xl bg-[#121212] border border-white/5 overflow-hidden flex flex-col justify-between animate-pulse shadow-lg">
      {/* Top Image Box Skeleton */}
      <div className="relative aspect-square bg-[#1a1a1a] overflow-hidden">
        {/* Shimmer sweep */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
        
        {/* Category Pill Placeholder */}
        <div className="absolute top-4 left-4 w-20 h-5 bg-white/10 rounded-full" />
        
        {/* Wishlist Button Placeholder */}
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10" />
      </div>

      {/* Content Skeleton */}
      <div className="p-5 sm:p-6 space-y-4">
        {/* Rating Stars Placeholder */}
        <div className="flex items-center gap-1.5">
          <div className="w-16 h-3.5 bg-white/10 rounded-full" />
          <div className="w-8 h-3.5 bg-white/5 rounded-full" />
        </div>

        {/* Title Placeholder */}
        <div className="space-y-1.5">
          <div className="w-4/5 h-5 bg-white/10 rounded-md" />
          <div className="w-2/3 h-3 bg-white/5 rounded-md" />
        </div>

        {/* Material Tag Placeholder */}
        <div className="w-1/2 h-3 bg-white/5 rounded-md" />

        {/* Price & Action Button Row */}
        <div className="pt-2 border-t border-white/5 flex items-center justify-between">
          <div className="space-y-1">
            <div className="w-24 h-5 bg-[#C5A059]/20 rounded-md" />
            <div className="w-14 h-3 bg-white/5 rounded-md" />
          </div>

          <div className="w-9 h-9 rounded-full bg-white/10" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 pt-10">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} />
      ))}
    </div>
  );
}
