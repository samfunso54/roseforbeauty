import React from 'react';
import { Sparkles, Award, Compass, ShieldCheck, Heart } from 'lucide-react';

interface AboutSectionProps {
  onOpenStoryModal: () => void;
  onContactConcierge: () => void;
}

export function AboutSection({ onOpenStoryModal, onContactConcierge }: AboutSectionProps) {
  return (
    <section id="about" className="py-28 bg-[#0A0A0A] relative overflow-hidden border-t border-white/5">
      
      {/* Background Decorative Gold Accent Filigree */}
      <div className="absolute top-10 right-10 w-72 h-72 rounded-full border border-[#C5A059]/10 pointer-events-none" />
      <div className="absolute top-20 right-20 w-52 h-52 rounded-full border border-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Magazine Lifestyle Editorial Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Portrait Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-[#141414]">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85"
                  alt="Accessories by Rose Haute Joaillerie Muse"
                  className="w-full h-[480px] sm:h-[560px] object-cover object-center brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#111111]/90 backdrop-blur-md border border-white/10 text-[#F5F5F0] shadow-xl">
                  <p className="font-serif italic text-base sm:text-lg text-white/90">
                    &ldquo;Jewelry is the most intimate form of art—it breathes with your pulse.&rdquo;
                  </p>
                  <p className="text-[11px] uppercase tracking-widest text-[#C5A059] font-semibold mt-1.5">
                    Accessories by Rose Master Atelier
                  </p>
                </div>
              </div>

              {/* Offset Floating Jewel Image */}
              <div className="hidden sm:block absolute -top-8 -right-8 w-44 h-44 rounded-2xl overflow-hidden shadow-2xl border border-[#C5A059]/40 bg-[#161616] rotate-3">
                <img
                  src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=400&q=80"
                  alt="Eternal Bloom Ring Close-up"
                  className="w-full h-full object-cover brightness-95"
                />
              </div>

            </div>
          </div>

          {/* Right: Editorial Narrative & Craft Values */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 text-[#C5A059] text-xs uppercase tracking-[0.25em] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>The Maison Rose Philosophy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] font-light leading-tight">
              BEAUTY IN <span className="italic font-light text-[#C5A059]">EVERY DETAIL.</span>
            </h2>

            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed">
              Accessories by Rose is a celebration of elegance, individuality and timeless beauty. Each piece is selected to help you express your unique style and make every moment unforgettable.
            </p>

            <p className="text-sm text-stone-400 font-light leading-relaxed">
              Founded on the belief that fine jewelry should evoke emotional resonance, our studio unites centuries-old goldsmith techniques with sleek, modern silhouettes. From our hand-set claw prongs to our velvety champagne gold alloys, nothing is left to chance.
            </p>

            {/* Core Values Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#141414] border border-white/10">
                <Award className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#F5F5F0]">Artisan Perfection</h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">Individually hand-finished & hallmarked.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#141414] border border-white/10">
                <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#F5F5F0]">Bespoke Concierge</h4>
                  <p className="text-[11px] text-stone-400 mt-0.5">Private sizing & custom engraving.</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-4">
              <button
                id="about-our-story-btn"
                onClick={onOpenStoryModal}
                className="px-8 py-3.5 bg-[#C5A059] text-black text-xs font-semibold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all shadow-md"
              >
                OUR STORY
              </button>

              <button
                id="about-contact-concierge-btn"
                onClick={onContactConcierge}
                className="px-6 py-3.5 text-stone-300 text-xs font-semibold tracking-[0.2em] uppercase hover:text-[#C5A059] transition-colors"
              >
                Book Atelier Viewing →
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
