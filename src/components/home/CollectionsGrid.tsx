import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Category } from '../../types';

interface CollectionsGridProps {
  categories: Category[];
  onSelectCategory: (categoryName: string) => void;
}

export function CollectionsGrid({ categories, onSelectCategory }: CollectionsGridProps) {
  // Curated category showcases
  const displayCategories = [
    {
      name: 'Necklaces',
      subtitle: 'Chokers & Signature Pendants',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
      description: 'Luminous 18k rose gold chains, floating solitaires, and layered statement collars.',
      tag: '5 Atelier Creations',
      colSpan: 'md:col-span-7'
    },
    {
      name: 'Rings',
      subtitle: 'Solitaire & Pavé Eternity',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
      description: 'Hand-sculpted bands, petal crowns, and brilliant diamond centerstones.',
      tag: '3 Unique Cuts',
      colSpan: 'md:col-span-5'
    },
    {
      name: 'Earrings',
      subtitle: 'Akoya Pearls & Gold Huggies',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
      description: 'Cascading rose quartz drops, flawless pearls, and everyday solid gold hoops.',
      tag: '3 Classic Pairs',
      colSpan: 'md:col-span-4'
    },
    {
      name: 'Bracelets',
      subtitle: 'Tennis Silhouettes & Bangles',
      image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=900&q=80',
      description: 'Brilliant prong-set tennis strands and ergonomic sculptured bangles.',
      tag: '2 Artisan Cuffs',
      colSpan: 'md:col-span-4'
    },
    {
      name: 'Jewelry Sets',
      subtitle: 'Bridal & Gala Royal Suites',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
      description: 'Complete coordinated sets presented in our signature velvet keepsake chest.',
      tag: '2 Royal Suites',
      colSpan: 'md:col-span-4'
    }
  ];

  return (
    <section id="collections" className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[#C5A059] text-xs uppercase tracking-[0.25em] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Curated Haute Joaillerie</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] font-light">
              EXPLORE OUR <span className="italic font-light text-[#C5A059]">COLLECTIONS</span>
            </h2>
          </div>
          <p className="text-sm text-white/60 max-w-md font-light leading-relaxed">
            Every collection is conceived with deliberate proportion, radiant gold tones, and hand-selected gems that reflect your innate splendor.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {displayCategories.map((cat, idx) => (
            <div
              key={cat.name}
              id={`collection-card-${cat.name.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => onSelectCategory(cat.name)}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer bg-[#141414] border border-white/10 hover:border-[#C5A059]/40 shadow-lg hover:shadow-2xl transition-all duration-500 ${cat.colSpan} h-[380px] sm:h-[440px]`}
            >
              {/* Background Image */}
              <img
                src={cat.image}
                alt={cat.name}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Resilient fallback image for collection cards
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80';
                }}
                className="w-full h-full object-cover object-center transform group-hover:scale-108 transition-transform duration-700 ease-out brightness-85 group-hover:brightness-95"
              />

              {/* Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent group-hover:via-black/30 transition-all duration-500" />

              {/* Top Tag */}
              <div className="absolute top-6 left-6">
                <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-stone-300 text-[10px] uppercase tracking-[0.2em] font-medium">
                  {cat.tag}
                </span>
              </div>

              {/* Bottom Content Info */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 space-y-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#C5A059] font-semibold">
                  {cat.subtitle}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F5F0] font-light">
                  {cat.name}
                </h3>
                <p className="text-xs text-stone-300 line-clamp-2 max-w-sm opacity-90 group-hover:opacity-100 transition-opacity font-light">
                  {cat.description}
                </p>

                <div className="pt-3 flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#C5A059] group-hover:text-[#E5C378] transition-colors">
                  <span>DISCOVER PIECES</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
