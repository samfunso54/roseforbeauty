import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Sparkles, ArrowRight } from 'lucide-react';
import { Product } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function SearchModal({ isOpen, onClose, products, onSelectProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = query.trim() === ''
    ? products.slice(0, 4) // Show top recommendations
    : products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.material.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center pt-16 sm:pt-24 p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative bg-[#111111] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-white/10 z-10 animate-in fade-in zoom-in-95 duration-200 text-[#F5F5F0]">
        
        {/* Search Input Bar */}
        <div className="p-6 border-b border-white/10 flex items-center gap-4 bg-[#161616]">
          <Search className="w-5 h-5 text-[#C5A059] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search necklaces, diamond rings, pearl earrings, 18k gold..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-[#F5F5F0] placeholder-stone-500 focus:outline-none tracking-wide"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-stone-400 hover:text-white text-xs"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-full hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-stone-400 uppercase tracking-widest font-semibold pb-2 border-b border-white/10">
            <span>{query.trim() === '' ? 'Featured Recommendations' : `Found ${filtered.length} matching pieces`}</span>
            <span className="text-[#C5A059]">Accessories by Rose</span>
          </div>

          {filtered.length > 0 ? (
            <div className="space-y-3">
              {filtered.map(product => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="flex items-center gap-4 p-3 rounded-2xl bg-[#161616] hover:bg-[#1A1A1A] border border-white/5 hover:border-[#C5A059]/40 transition-all cursor-pointer group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover border border-white/10 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase tracking-wider text-[#C5A059] font-bold">
                      {product.category}
                    </span>
                    <h4 className="font-serif text-base text-[#F5F5F0] group-hover:text-[#C5A059] transition-colors truncate">
                      {product.name}
                    </h4>
                    <p className="text-xs text-stone-400 truncate font-light">
                      {product.material}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-serif text-base text-[#C5A059] font-bold">
                      ₦{product.price.toLocaleString()}
                    </p>
                    <span className="text-[10px] text-[#C5A059] uppercase tracking-wider font-semibold group-hover:underline flex items-center justify-end gap-1">
                      <span>View</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-2">
              <Sparkles className="w-6 h-6 text-[#C5A059] mx-auto opacity-50" />
              <p className="text-sm font-medium text-stone-200">No jewelry found matching &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-stone-400">Try searching for &apos;Rose Gold&apos;, &apos;Earrings&apos;, or &apos;Emerald&apos;.</p>
            </div>
          )}

          {/* Quick Suggestions Chips */}
          <div className="pt-4 border-t border-white/10">
            <p className="text-[11px] text-stone-400 uppercase tracking-wider mb-2">Popular Searches:</p>
            <div className="flex flex-wrap gap-2">
              {['Rose Gold', 'Solitaire Ring', 'Pearl Drop', 'Tennis Bracelet', 'Bridal Suite'].map(term => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-3 py-1 bg-[#181818] hover:bg-[#222222] border border-white/10 rounded-full text-xs text-stone-300 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
