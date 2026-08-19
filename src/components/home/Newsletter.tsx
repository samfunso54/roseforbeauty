import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, Gift } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
    }, 600);
  };

  return (
    <section className="py-24 bg-[#0D0D0D] text-[#F5F5F0] relative overflow-hidden border-t border-white/5">
      {/* Background Subtle Gradient & Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#C5A059]/30 text-[#C5A059] text-[11px] uppercase tracking-[0.25em] font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>The Private Salon</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl text-[#F5F5F0] font-light uppercase tracking-tight">
          STAY <span className="italic font-light text-[#C5A059]">BEAUTIFUL.</span>
        </h2>

        <p className="text-sm sm:text-base text-stone-400 font-light max-w-xl mx-auto leading-relaxed">
          Be the first to discover new collections, exclusive pieces and special offers.
        </p>

        {isSubscribed ? (
          <div className="max-w-md mx-auto p-6 rounded-2xl bg-[#141414] border border-[#C5A059]/40 text-center space-y-3 animate-in zoom-in-95 duration-300">
            <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center mx-auto">
              <Gift className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl text-[#F5F5F0]">Welcome to the Inner Circle</h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              Your VIP privilege coupon has been activated for 15% off your first order.
            </p>
            <div className="p-3 bg-black/60 rounded-xl border border-[#C5A059]/50 flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-stone-400">Coupon Code:</span>
              <span className="font-mono text-sm font-bold text-[#C5A059]">WELCOMEVIP</span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 pt-4">
            <input
              id="newsletter-email-input"
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-3.5 rounded-full bg-[#141414] border border-white/15 text-[#F5F5F0] placeholder-stone-500 text-xs tracking-wider focus:outline-none focus:border-[#C5A059] focus:bg-[#181818] transition-all"
            />
            <button
              id="newsletter-join-btn"
              type="submit"
              disabled={isLoading}
              className="px-8 py-3.5 rounded-full bg-[#C5A059] text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#d8b46e] hover:shadow-lg transition-all flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
            >
              {isLoading ? (
                <span>JOINING...</span>
              ) : (
                <>
                  <span>JOIN</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        <p className="text-[11px] text-stone-500 tracking-wider">
          By joining, you agree to receive private Accessories by Rose salon dispatches. Unsubscribe anytime.
        </p>

      </div>
    </section>
  );
}
