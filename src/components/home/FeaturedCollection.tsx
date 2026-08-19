import React, { useState } from 'react';
import { Sparkles, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Product } from '../../types';
import { ProductCard } from '../shop/ProductCard';
import { ProductGridSkeleton } from '../shop/ProductCardSkeleton';

interface FeaturedCollectionProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  isLoading?: boolean;
}

export function FeaturedCollection({
  products,
  selectedCategory,
  onSelectCategory,
  onQuickView,
  onSelectProduct,
  isLoading = false
}: FeaturedCollectionProps) {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const categories = ['All', 'Necklaces', 'Rings', 'Earrings', 'Bracelets', 'Jewelry Sets'];

  // Filter products by category
  const filteredProducts = products.filter(product => {
    if (selectedCategory === 'All') return true;
    return product.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  return (
    <section id="featured" className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-[#C5A059] text-xs uppercase tracking-[0.25em] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Timeless Craftsmanship</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] font-light uppercase tracking-tight">
            THE ACCESSORIES BY ROSE <span className="italic font-light text-[#C5A059]">COLLECTION</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base font-light">
            Pieces designed to make every moment unforgettable.
          </p>
        </div>

        {/* Filters and Sorting Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-8 border-b border-white/10">
          
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                id={`filter-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs tracking-wider uppercase font-medium whitespace-nowrap transition-all ${
                  selectedCategory.toLowerCase() === cat.toLowerCase()
                    ? 'bg-[#C5A059] text-black shadow-md font-semibold border border-[#C5A059]'
                    : 'bg-[#141414] text-stone-300 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <span className="text-xs text-stone-400 uppercase tracking-wider flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Sort:</span>
            </span>
            <select
              id="product-sort-select"
              aria-label="Sort products by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#141414] border border-white/10 text-stone-200 text-xs font-medium rounded-xl px-3 py-2 focus:outline-none focus:border-[#C5A059]"
            >
              <option value="featured">Featured Curations</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

        </div>

        {/* Products Grid */}
        {isLoading ? (
          <ProductGridSkeleton count={8} />
        ) : sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 pt-10">
            {sortedProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#111111] rounded-3xl border border-white/10 my-8">
            <Sparkles className="w-8 h-8 text-[#C5A059] mx-auto mb-3 opacity-60" />
            <h3 className="font-serif text-xl text-[#F5F5F0]">No pieces found in this category</h3>
            <p className="text-xs text-stone-400 mt-1">Try switching to &apos;All&apos; or explore another category.</p>
            <button
              onClick={() => onSelectCategory('All')}
              className="mt-4 px-6 py-2.5 bg-[#C5A059] text-black text-xs uppercase tracking-widest rounded-full font-semibold hover:bg-[#d8b46e]"
            >
              View All Pieces
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
