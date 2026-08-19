import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';
import { Testimonial } from '../../types';

export function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 'test_01',
      quote: 'Absolutely beautiful. The piece looked even better in person. The rose gold luster is subtle yet undeniably regal, and the diamond catches light in every room.',
      author: 'Sarah Jenkins',
      location: 'London, UK',
      piece: 'Rose Gold Signature Necklace',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
      date: 'Purchased June 2026'
    },
    {
      id: 'test_02',
      quote: 'Elegant, classy and beautifully packaged. The velvet jewel box alone felt like an heirloom gift. Wore the earrings to our anniversary dinner and received endless compliments.',
      author: 'Amaka Adeleke',
      location: 'Lagos, Nigeria',
      piece: 'Rose Pearl Drop Earrings',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      date: 'Purchased July 2026'
    },
    {
      id: 'test_03',
      quote: 'Accessories by Rose has become my favorite jewelry brand. The craftsmanship on the Eternal Bloom ring rivals high Parisian jewelry houses at a genuinely thoughtful price point.',
      author: 'Diana Vance',
      location: 'New York, USA',
      piece: 'Eternal Bloom Ring',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      date: 'Purchased August 2026'
    },
    {
      id: 'test_04',
      quote: 'The concierge team helped me customize the bridal suite for my wedding in Dubai. Flawless communication, timely armored delivery, and unforgettable memories.',
      author: 'Fatima Al-Mansoor',
      location: 'Dubai, UAE',
      piece: 'Rose Elegance Bridal Set',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      date: 'Purchased May 2026'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex(prev => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[currentIndex];

  return (
    <section className="py-24 bg-[#0A0A0A] relative overflow-hidden border-t border-white/5">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-72 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-2">
          <div className="inline-flex items-center gap-2 text-[#C5A059] text-xs uppercase tracking-[0.25em] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Patron Testimonials</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F5F0] font-light uppercase">
            VOICES OF <span className="italic font-light text-[#C5A059]">OUR PATRONS</span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="relative bg-[#111111]/90 backdrop-blur-md rounded-3xl p-8 sm:p-14 border border-white/10 shadow-2xl">
          <Quote className="w-12 h-12 text-[#C5A059]/20 absolute top-8 right-8 pointer-events-none" />

          <div className="flex flex-col items-center text-center space-y-6">
            
            {/* 5 Stars Rating */}
            <div className="flex items-center gap-1">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
              ))}
            </div>

            {/* Quote Body */}
            <p className="font-serif text-xl sm:text-2xl text-[#F5F5F0] font-light leading-relaxed italic max-w-2xl">
              &ldquo;{current.quote}&rdquo;
            </p>

            {/* Author & Piece */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <img
                src={current.avatar}
                alt={current.author}
                className="w-12 h-12 rounded-full object-cover border-2 border-[#C5A059]"
                referrerPolicy="no-referrer"
              />
              <div className="text-center sm:text-left">
                <h4 className="font-serif text-base text-[#F5F5F0] font-semibold">
                  {current.author}
                </h4>
                <p className="text-xs text-[#C5A059] font-medium">
                  {current.piece} • <span className="text-stone-400">{current.location}</span>
                </p>
              </div>
            </div>

          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
            <button
              id="testimonial-prev-btn"
              aria-label="Previous Testimonial"
              onClick={prevSlide}
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-stone-300 hover:bg-[#C5A059] hover:text-black transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === idx
                      ? 'w-7 bg-[#C5A059]'
                      : 'w-2 bg-stone-700 hover:bg-stone-600'
                  }`}
                />
              ))}
            </div>

            <button
              id="testimonial-next-btn"
              aria-label="Next Testimonial"
              onClick={nextSlide}
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-stone-300 hover:bg-[#C5A059] hover:text-black transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
