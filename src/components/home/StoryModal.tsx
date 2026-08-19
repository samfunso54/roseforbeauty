import React from 'react';
import { X, Sparkles, Gem, Award, HeartHandshake } from 'lucide-react';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreCollection: () => void;
}

export function StoryModal({ isOpen, onClose, onExploreCollection }: StoryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div className="relative bg-[#111111] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-white/10 z-10 animate-in fade-in zoom-in-95 duration-200 my-auto text-[#F5F5F0]">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/60 hover:bg-[#C5A059] hover:text-black border border-white/15 flex items-center justify-center text-stone-300 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="max-h-[85vh] overflow-y-auto">
          {/* Cover Editorial Image */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80"
              alt="Accessories by Rose Atelier Heritage"
              className="w-full h-full object-cover object-center brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-8">
              <span className="px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-[#C5A059] text-[10px] uppercase tracking-[0.25em] font-semibold border border-[#C5A059]/40">
                Atelier Heritage & Vision
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F5F0] font-light mt-2">
                The Accessories by Rose Legacy
              </h2>
            </div>
          </div>

          {/* Narrative Content */}
          <div className="p-8 sm:p-10 space-y-6">
            <div className="space-y-4 text-stone-300 text-sm sm:text-base font-light leading-relaxed">
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:text-[#C5A059] first-letter:float-left first-letter:mr-3 first-letter:font-normal">
                Born out of a profound passion for sculptured goldsmithing and romantic silhouettes, Accessories by Rose was founded to create fine jewelry that doesn&apos;t just sit upon the skin, but resonates with your personal milestones and grace.
              </p>

              <p>
                Every ring, necklace, bracelet, and earring in our catalog is hand-finished in our atelier. We work exclusively with certified 18k solid gold alloys, hypoallergenic vermeil, conflict-free diamonds, and lustrous Akoya pearls. Our signature warm rose-gold tone is specially calibrated to flatter every skin tone under natural daylight and candlelight.
              </p>
            </div>

            {/* Three Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-5 rounded-2xl bg-[#161616] border border-white/10 space-y-2">
                <Gem className="w-5 h-5 text-[#C5A059]" />
                <h4 className="font-serif text-base font-semibold text-[#F5F5F0]">Ethical Sourcing</h4>
                <p className="text-xs text-stone-400 font-light">100% Kimberly Process compliant gems and recycled precious metals.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#161616] border border-white/10 space-y-2">
                <Award className="w-5 h-5 text-[#C5A059]" />
                <h4 className="font-serif text-base font-semibold text-[#F5F5F0]">Lifetime Warranty</h4>
                <p className="text-xs text-stone-400 font-light">Every creation is hallmarked and covered with free lifetime maintenance.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#161616] border border-white/10 space-y-2">
                <HeartHandshake className="w-5 h-5 text-[#C5A059]" />
                <h4 className="font-serif text-base font-semibold text-[#F5F5F0]">Atelier Gifting</h4>
                <p className="text-xs text-stone-400 font-light">Presented in our signature bordeaux velvet chest with ribbon.</p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="font-serif text-base text-[#F5F5F0] font-semibold">Experience the Masterpieces</p>
                <p className="text-xs text-stone-400 font-light">Explore handcrafted pieces created for your story.</p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onExploreCollection();
                }}
                className="px-8 py-3.5 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all"
              >
                EXPLORE COLLECTION
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
