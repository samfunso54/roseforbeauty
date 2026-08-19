import React from 'react';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigateToSection?: (sectionId: string) => void;
  onNavigateHome?: () => void;
  onOpenStory?: () => void;
  onOpenContact?: () => void;
  onCategoryClick?: (category: string) => void;
  onOpenAuth?: (mode?: 'signin' | 'signup') => void;
  onOpenAccount?: () => void;
  onOpenSizeGuide?: (tab?: 'necklaces' | 'rings' | 'bracelets') => void;
}

export function Footer({ 
  onNavigateToSection = () => {}, 
  onNavigateHome,
  onOpenStory,
  onOpenContact,
  onCategoryClick,
  onOpenAuth = () => {}, 
  onOpenAccount = () => {},
  onOpenSizeGuide
}: FooterProps) {
  return (
    <footer className="bg-[#0A0A0A] text-[#F5F5F0] pt-20 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Subtle background glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#C5A059]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 py-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandLogo size="lg" />
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.18em] text-[#F5F5F0] uppercase">
                  Accessories by Rose
                </span>
                <span className="text-[9px] tracking-[0.35em] text-[#C5A059] uppercase font-light">
                  Haute Joaillerie & Fine Pieces
                </span>
              </div>
            </div>
            <p className="font-serif italic text-lg text-[#C5A059]">
              &ldquo;Elegance that tells your story.&rdquo;
            </p>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm font-light">
              Crafting fine bespoke jewelry for those who honor timeless grace and uncompromising quality. Handcrafted in limited atelier runs with certified precious metals and conflict-free gemstones.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs text-[#C5A059]/80 font-light">
              <span>Victoria Island, Lagos</span>
              <span>•</span>
              <span>Geneva</span>
              <span>•</span>
              <span>New York</span>
            </div>
          </div>

          {/* Column: Explore */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400 font-light">
              <li>
                <button onClick={() => onNavigateToSection('home')} className="hover:text-[#C5A059] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('collections')} className="hover:text-[#C5A059] transition-colors">
                  Collections
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('featured')} className="hover:text-[#C5A059] transition-colors">
                  Signature Pieces
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('about')} className="hover:text-[#C5A059] transition-colors">
                  About Our Maison
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('contact')} className="hover:text-[#C5A059] transition-colors">
                  Private Concierge
                </button>
              </li>
            </ul>
          </div>

          {/* Column: Customer Care */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400 font-light">
              <li>
                <span className="hover:text-[#C5A059] transition-colors cursor-pointer" onClick={() => onNavigateToSection('contact')}>
                  Complimentary Shipping
                </span>
              </li>
              <li>
                <span className="hover:text-[#C5A059] transition-colors cursor-pointer" onClick={() => onNavigateToSection('contact')}>
                  30-Day Atelier Returns
                </span>
              </li>
              <li>
                <span 
                  className="hover:text-[#C5A059] transition-colors cursor-pointer" 
                  onClick={() => {
                    if (onOpenSizeGuide) {
                      onOpenSizeGuide('rings');
                    } else {
                      onNavigateToSection('about');
                    }
                  }}
                >
                  Ring Sizing Guide
                </span>
              </li>
              <li>
                <span className="hover:text-[#C5A059] transition-colors cursor-pointer" onClick={() => onNavigateToSection('about')}>
                  Jewelry Care & Cleaning
                </span>
              </li>
              <li>
                <span className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Privacy Policy & Terms
                </span>
              </li>
            </ul>
          </div>

          {/* Column: Account & Social */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Account & Social
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400 font-light">
              <li>
                <button onClick={() => onOpenAuth('signin')} className="hover:text-[#C5A059] transition-colors">
                  Sign In
                </button>
              </li>
              <li>
                <button onClick={() => onOpenAuth('signup')} className="hover:text-[#C5A059] transition-colors">
                  Create Account
                </button>
              </li>
              <li>
                <button onClick={onOpenAccount} className="hover:text-[#C5A059] transition-colors">
                  My Account & Orders
                </button>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-wider text-stone-500 mb-2">Follow The Maison</p>
              <div className="flex items-center gap-3 text-stone-400">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-[#141414] border border-white/10 flex items-center justify-center hover:text-[#C5A059] hover:border-[#C5A059] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-[#141414] border border-white/10 flex items-center justify-center hover:text-[#C5A059] hover:border-[#C5A059] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a 
                  href="https://wa.me/2348067978367?text=Hello%20Accessories%20by%20Rose%2C%20I%20would%20like%20to%20inquire%20about%20your%20luxury%20jewelry%20collection" 
                  target="_blank" 
                  rel="noreferrer" 
                  aria-label="WhatsApp VIP Concierge"
                  className="w-8 h-8 rounded-full bg-[#141414] border border-white/10 flex items-center justify-center hover:text-[#25D366] hover:border-[#25D366] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 Accessories by Rose. All Rights Reserved.</p>
          <div className="flex items-center text-[11px]">
            <span className="text-[#C5A059] font-medium tracking-wide">Built by SamFunso</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
