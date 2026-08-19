import React from 'react';
import { Crown, Sparkles, Gem, Gift, CheckCircle2 } from 'lucide-react';

export function WhyBiaRose() {
  const pillars = [
    {
      icon: Crown,
      title: 'TIMELESS ELEGANCE',
      description: 'Jewelry designed to transcend fleeting seasonal trends, preserving pure grace for generations to come.',
      accent: '18k Fine Metals'
    },
    {
      icon: Gem,
      title: 'PREMIUM QUALITY',
      description: 'Beautiful pieces selected with meticulous attention to stone color, cut clarity, and structural balance.',
      accent: 'Certified Brilliance'
    },
    {
      icon: Sparkles,
      title: 'YOUR SIGNATURE STYLE',
      description: 'Versatile creations engineered to seamlessly complement your individuality, from dawn meetings to gala evenings.',
      accent: 'Personalized Fit'
    },
    {
      icon: Gift,
      title: 'BEAUTIFULLY PRESENTED',
      description: 'Elegant presentation for yourself or someone special, enclosed in our signature velvet keepsake chest with ribbon.',
      accent: 'Complimentary Unboxing'
    }
  ];

  return (
    <section className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[#C5A059] text-xs uppercase tracking-[0.25em] font-semibold">
            The Maison Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F5F0] font-light uppercase">
            WHY <span className="italic font-light text-[#C5A059]">ACCESSORIES BY ROSE</span>
          </h2>
          <p className="text-white/60 text-sm font-light">
            Our uncompromising commitment to craftsmanship, materials, and presentation.
          </p>
        </div>

        {/* 4 Feature Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                id={`why-rose-card-${idx}`}
                className="group relative p-8 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#C5A059]/40 hover:bg-[#141414] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Icon with Gold Accent Ring */}
                  <div className="w-14 h-14 rounded-2xl bg-[#1A1A1A] border border-[#C5A059]/30 flex items-center justify-center mb-6 group-hover:bg-[#C5A059] transition-colors duration-300">
                    <Icon className="w-6 h-6 text-[#C5A059] group-hover:text-black transition-colors" />
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold">
                    {pillar.accent}
                  </span>

                  <h3 className="font-serif text-lg text-[#F5F5F0] font-semibold mt-1 mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-white/60 leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-stone-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Maison Rose Guarantee</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
