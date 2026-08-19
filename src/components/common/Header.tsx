import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  User as UserIcon, 
  Menu, 
  X, 
  Sparkles, 
  ShieldCheck, 
  LogOut, 
  Settings, 
  Package, 
  ChevronDown,
  Sun,
  Moon
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useTheme } from '../../context/ThemeContext';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onOpenAuth?: (initialMode?: 'signin' | 'signup') => void;
  onOpenSearch?: () => void;
  onOpenWishlist?: () => void;
  onNavigateToSection?: (sectionId: string) => void;
  onNavigateHome?: () => void;
  onNavigateCategory?: (category: string) => void;
  onOpenCart?: () => void;
  onOpenAccount?: () => void;
  onOpenAdmin?: () => void;
  activeView?: string;
}

export function Header({
  onOpenAuth = () => {},
  onOpenSearch = () => {},
  onOpenWishlist = () => {},
  onNavigateToSection = () => {},
  onNavigateHome,
  onNavigateCategory,
  onOpenCart,
  onOpenAccount = () => {},
  onOpenAdmin = () => {},
  activeView = 'home'
}: HeaderProps) {
  const { user, isAdmin, logout } = useAuth();
  const { totalCount, setIsOpen: setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { theme, setTheme } = useTheme();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (sectionId === 'home' && onNavigateHome) {
      onNavigateHome();
    } else {
      onNavigateToSection(sectionId);
    }
  };

  return (
    <>
      {/* Main Navigation Bar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0A0A0A]/95 backdrop-blur-lg shadow-2xl border-b border-white/10 py-3'
            : 'bg-[#0A0A0A]/85 backdrop-blur-md border-b border-white/10 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Left: Brand Logo & Mobile Trigger */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <button
                id="mobile-menu-toggle-btn"
                aria-label="Open Mobile Menu"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-2 text-stone-300 hover:text-[#C5A059] transition-colors focus:outline-none"
              >
                <Menu className="w-6 h-6" />
              </button>

              <div 
                id="header-brand-logo"
                className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group" 
                onClick={() => handleNavClick('home')}
              >
                <BrandLogo size="md" />
                <div className="flex flex-col">
                  <span className="font-serif text-lg sm:text-xl tracking-[0.18em] text-[#F5F5F0] group-hover:text-[#C5A059] transition-colors font-light uppercase">
                    Accessories by Rose
                  </span>
                  <span className="text-[8px] sm:text-[9px] tracking-[0.35em] text-[#C5A059] uppercase font-light -mt-0.5">
                    Haute Joaillerie & Fine Pieces
                  </span>
                </div>
              </div>
            </div>

            {/* Center: Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7 xl:space-x-9">
              <button
                id="nav-home-btn"
                onClick={() => handleNavClick('home')}
                className={`text-xs uppercase tracking-[0.25em] font-medium transition-all relative py-1.5 hover:text-[#C5A059] ${
                  activeView === 'home' ? 'text-[#C5A059] font-semibold' : 'text-stone-300'
                }`}
              >
                <span>Home</span>
                {activeView === 'home' && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full shadow-[0_0_8px_rgba(197,160,89,0.6)]" />
                )}
              </button>

              <button
                id="nav-collections-btn"
                onClick={() => handleNavClick('collections')}
                className={`text-xs uppercase tracking-[0.25em] font-medium transition-all relative py-1.5 hover:text-[#C5A059] ${
                  activeView === 'collections' ? 'text-[#C5A059] font-semibold' : 'text-stone-300'
                }`}
              >
                <span>Collections</span>
                {activeView === 'collections' && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full shadow-[0_0_8px_rgba(197,160,89,0.6)]" />
                )}
              </button>

              <button
                id="nav-shop-btn"
                onClick={() => handleNavClick('featured')}
                className={`text-xs uppercase tracking-[0.25em] font-medium transition-all relative py-1.5 hover:text-[#C5A059] ${
                  activeView === 'featured' || activeView === 'shop' ? 'text-[#C5A059] font-semibold' : 'text-stone-300'
                }`}
              >
                <span>Shop</span>
                {(activeView === 'featured' || activeView === 'shop') && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full shadow-[0_0_8px_rgba(197,160,89,0.6)]" />
                )}
              </button>

              <button
                id="nav-about-btn"
                onClick={() => handleNavClick('about')}
                className={`text-xs uppercase tracking-[0.25em] font-medium transition-all relative py-1.5 hover:text-[#C5A059] ${
                  activeView === 'about' ? 'text-[#C5A059] font-semibold' : 'text-stone-300'
                }`}
              >
                <span>About</span>
                {activeView === 'about' && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full shadow-[0_0_8px_rgba(197,160,89,0.6)]" />
                )}
              </button>

              <button
                id="nav-contact-btn"
                onClick={() => handleNavClick('contact')}
                className={`text-xs uppercase tracking-[0.25em] font-medium transition-all relative py-1.5 hover:text-[#C5A059] ${
                  activeView === 'contact' ? 'text-[#C5A059] font-semibold' : 'text-stone-300'
                }`}
              >
                <span>Contact</span>
                {activeView === 'contact' && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full shadow-[0_0_8px_rgba(197,160,89,0.6)]" />
                )}
              </button>

              {/* Strictly show Admin tab ONLY if user role is ADMIN */}
              {isAdmin && (
                <button
                  id="nav-admin-btn"
                  onClick={onOpenAdmin}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] uppercase tracking-widest font-semibold rounded-full border transition-all shadow-sm ${
                    activeView === 'admin'
                      ? 'bg-[#C5A059] text-black border-[#C5A059]'
                      : 'bg-[#141215] text-[#E5C378] border-[#C5A059]/40 hover:bg-[#C5A059] hover:text-black'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Portal</span>
                </button>
              )}
            </nav>

            {/* Right: Actions (Theme Switcher, Search, Wishlist, Cart, Account) */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              
              {/* Theme Color Selector (Dark, Light Blue, Grey) - Shown Purely in Color */}
              <div
                id="header-theme-toggle-btn"
                role="radiogroup"
                aria-label="Color Theme Selection"
                className="flex items-center gap-1.5 p-1 bg-black/50 border border-white/20 rounded-full backdrop-blur-md shadow-inner"
              >
                {/* Dark Mode Swatch (Obsidian Noir & Rose Gold) */}
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  aria-label="Dark Mode"
                  title="Dark Mode"
                  className={`w-5 h-5 rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center ${
                    theme === 'dark'
                      ? 'ring-2 ring-[#C5A059] ring-offset-1 ring-offset-[#0A0A0A] scale-110 shadow-md shadow-black/80'
                      : 'opacity-50 hover:opacity-100 hover:scale-105'
                  }`}
                  style={{
                    backgroundColor: '#0A0A0A',
                    border: '1.5px solid #C5A059'
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                </button>

                {/* Light Blue Mode Swatch (Soft Ice Azure) */}
                <button
                  type="button"
                  onClick={() => setTheme('light-blue')}
                  aria-label="Light Blue Mode"
                  title="Light Blue Mode"
                  className={`w-5 h-5 rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center ${
                    theme === 'light-blue'
                      ? 'ring-2 ring-[#0284C7] ring-offset-1 ring-offset-white scale-110 shadow-md shadow-[#38BDF8]/40'
                      : 'opacity-50 hover:opacity-100 hover:scale-105'
                  }`}
                  style={{
                    backgroundColor: '#BAE6FD',
                    border: '1.5px solid #0284C7'
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                </button>

                {/* Grey Mode Swatch (Slate Titanium) */}
                <button
                  type="button"
                  onClick={() => setTheme('grey')}
                  aria-label="Grey Mode"
                  title="Grey Mode"
                  className={`w-5 h-5 rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center ${
                    theme === 'grey'
                      ? 'ring-2 ring-[#94A3B8] ring-offset-1 ring-offset-[#1E222A] scale-110 shadow-md shadow-black/60'
                      : 'opacity-50 hover:opacity-100 hover:scale-105'
                  }`}
                  style={{
                    backgroundColor: '#475569',
                    border: '1.5px solid #CBD5E1'
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
                </button>
              </div>

              <button
                id="header-search-btn"
                aria-label="Search Jewelry"
                onClick={onOpenSearch}
                className="p-2 text-stone-300 hover:text-[#C5A059] transition-colors"
              >
                <Search className="w-5 h-5 stroke-[1.5]" />
              </button>

              <button
                id="header-wishlist-btn"
                aria-label="Wishlist"
                onClick={onOpenWishlist}
                className="p-2 text-stone-300 hover:text-[#C5A059] transition-colors relative"
              >
                <Heart className="w-5 h-5 stroke-[1.5]" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#C5A059] text-black text-[9px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                id="header-cart-btn"
                aria-label="Shopping Cart"
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-stone-300 hover:text-[#C5A059] transition-colors relative"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                {totalCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#C5A059] text-black text-[9px] font-bold rounded-full flex items-center justify-center font-mono">
                    {totalCount}
                  </span>
                )}
              </button>

              {/* Account Dropdown */}
              <div className="relative">
                {user ? (
                  <button
                    id="header-user-account-btn"
                    onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-full hover:bg-white/10 transition-colors"
                  >
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-7 h-7 rounded-full object-cover border border-[#C5A059]/60"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-[#1A1A1A] border border-[#C5A059]/40 text-[#C5A059] flex items-center justify-center text-xs font-semibold">
                        {user.name.charAt(0)}
                      </div>
                    )}
                    <ChevronDown className="w-3.5 h-3.5 text-stone-400 hidden sm:block" />
                  </button>
                ) : (
                  <button
                    id="header-signin-btn"
                    onClick={() => onOpenAuth('signin')}
                    className="flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase font-medium text-[#C5A059] hover:bg-[#C5A059] hover:text-black px-3 sm:px-4 py-2 border border-[#C5A059]/40 rounded-full transition-all"
                  >
                    <UserIcon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Sign In</span>
                  </button>
                )}

                {/* Account Menu Dropdown */}
                {accountDropdownOpen && user && (
                  <div
                    className="absolute right-0 mt-3 w-56 bg-[#111111] rounded-2xl shadow-2xl border border-white/10 py-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                    onMouseLeave={() => setAccountDropdownOpen(false)}
                  >
                    <div className="px-4 py-2.5 border-b border-white/10">
                      <p className="text-xs font-medium text-[#F5F5F0] truncate">{user.name}</p>
                      <p className="text-[11px] text-stone-400 truncate">{user.email}</p>
                      {isAdmin && (
                        <span className="inline-block mt-1 px-2 py-0.5 bg-[#C5A059]/20 text-[#E5C378] text-[9px] font-semibold tracking-wider rounded uppercase border border-[#C5A059]/30">
                          Administrator
                        </span>
                      )}
                    </div>

                    <button
                      id="account-menu-dashboard-btn"
                      onClick={() => {
                        setAccountDropdownOpen(false);
                        onOpenAccount();
                      }}
                      className="w-full px-4 py-2.5 text-left text-xs text-stone-300 hover:bg-white/5 hover:text-white flex items-center gap-2.5"
                    >
                      <Package className="w-4 h-4 text-[#C5A059]" />
                      <span>My Orders & Profile</span>
                    </button>

                    {isAdmin && (
                      <button
                        id="account-menu-admin-btn"
                        onClick={() => {
                          setAccountDropdownOpen(false);
                          onOpenAdmin();
                        }}
                        className="w-full px-4 py-2.5 text-left text-xs text-[#E5C378] hover:bg-white/5 flex items-center gap-2.5 font-medium"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#E5C378]" />
                        <span>Admin Studio</span>
                      </button>
                    )}

                    <div className="border-t border-white/10 my-1"></div>

                    <button
                      id="account-menu-logout-btn"
                      onClick={() => {
                        setAccountDropdownOpen(false);
                        logout();
                      }}
                      className="w-full px-4 py-2.5 text-left text-xs text-rose-400 hover:bg-rose-950/30 flex items-center gap-2.5"
                    >
                      <LogOut className="w-4 h-4 text-rose-400" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-[#0E0E0E] text-[#F5F5F0] border-r border-white/10 shadow-2xl flex flex-col justify-between p-6 z-50 animate-in slide-in-from-left duration-300">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <BrandLogo size="sm" />
                  <div className="flex flex-col">
                    <span className="font-serif text-base tracking-[0.18em] text-[#C5A059] uppercase font-light">Accessories by Rose</span>
                    <span className="text-[8px] tracking-[0.35em] text-white/50 uppercase">Haute Joaillerie</span>
                  </div>
                </div>
                <button
                  id="mobile-menu-close-btn"
                  aria-label="Close menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-stone-400 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <div className="py-6 space-y-2">
                <button
                  onClick={() => handleNavClick('home')}
                  className={`flex items-center justify-between w-full text-left font-serif text-xl py-2 px-3 rounded-lg transition-colors font-light ${
                    activeView === 'home'
                      ? 'text-[#C5A059] bg-[#C5A059]/10 font-normal'
                      : 'text-[#F5F5F0] hover:text-[#C5A059]'
                  }`}
                >
                  <span>Home</span>
                  {activeView === 'home' && <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />}
                </button>
                <button
                  onClick={() => handleNavClick('collections')}
                  className={`flex items-center justify-between w-full text-left font-serif text-xl py-2 px-3 rounded-lg transition-colors font-light ${
                    activeView === 'collections'
                      ? 'text-[#C5A059] bg-[#C5A059]/10 font-normal'
                      : 'text-[#F5F5F0] hover:text-[#C5A059]'
                  }`}
                >
                  <span>Collections</span>
                  {activeView === 'collections' && <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />}
                </button>
                <button
                  onClick={() => handleNavClick('featured')}
                  className={`flex items-center justify-between w-full text-left font-serif text-xl py-2 px-3 rounded-lg transition-colors font-light ${
                    activeView === 'featured' || activeView === 'shop'
                      ? 'text-[#C5A059] bg-[#C5A059]/10 font-normal'
                      : 'text-[#F5F5F0] hover:text-[#C5A059]'
                  }`}
                >
                  <span>Shop The Pieces</span>
                  {(activeView === 'featured' || activeView === 'shop') && <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />}
                </button>
                <button
                  onClick={() => handleNavClick('about')}
                  className={`flex items-center justify-between w-full text-left font-serif text-xl py-2 px-3 rounded-lg transition-colors font-light ${
                    activeView === 'about'
                      ? 'text-[#C5A059] bg-[#C5A059]/10 font-normal'
                      : 'text-[#F5F5F0] hover:text-[#C5A059]'
                  }`}
                >
                  <span>Our Story</span>
                  {activeView === 'about' && <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />}
                </button>
                <button
                  onClick={() => handleNavClick('contact')}
                  className={`flex items-center justify-between w-full text-left font-serif text-xl py-2 px-3 rounded-lg transition-colors font-light ${
                    activeView === 'contact'
                      ? 'text-[#C5A059] bg-[#C5A059]/10 font-normal'
                      : 'text-[#F5F5F0] hover:text-[#C5A059]'
                  }`}
                >
                  <span>Concierge & Contact</span>
                  {activeView === 'contact' && <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />}
                </button>

                {isAdmin && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAdmin();
                    }}
                    className={`flex items-center gap-2 w-full text-left font-serif text-lg py-2 px-3 rounded-lg transition-colors font-medium ${
                      activeView === 'admin'
                        ? 'text-black bg-[#C5A059]'
                        : 'text-[#C5A059] hover:bg-[#C5A059]/10'
                    }`}
                  >
                    <ShieldCheck className="w-5 h-5" />
                    <span>Admin Dashboard</span>
                  </button>
                )}
              </div>

              {/* Mobile Pure Color Theme Swatches */}
              <div className="pt-2 pb-4 border-t border-white/10">
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-xs uppercase tracking-wider text-stone-300 font-medium">
                    Mode
                  </span>
                  <div className="flex items-center gap-2.5 p-1 bg-black/60 border border-white/20 rounded-full">
                    {/* Dark */}
                    <button
                      type="button"
                      onClick={() => setTheme('dark')}
                      aria-label="Dark Mode"
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                        theme === 'dark' ? 'ring-2 ring-[#C5A059] ring-offset-1 scale-110' : 'opacity-60'
                      }`}
                      style={{ backgroundColor: '#0A0A0A', border: '1.5px solid #C5A059' }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                    </button>
                    {/* Light Blue */}
                    <button
                      type="button"
                      onClick={() => setTheme('light-blue')}
                      aria-label="Light Blue Mode"
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                        theme === 'light-blue' ? 'ring-2 ring-[#0284C7] ring-offset-1 scale-110' : 'opacity-60'
                      }`}
                      style={{ backgroundColor: '#BAE6FD', border: '1.5px solid #0284C7' }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                    </button>
                    {/* Grey */}
                    <button
                      type="button"
                      onClick={() => setTheme('grey')}
                      aria-label="Grey Mode"
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                        theme === 'grey' ? 'ring-2 ring-[#CBD5E1] ring-offset-1 scale-110' : 'opacity-60'
                      }`}
                      style={{ backgroundColor: '#475569', border: '1.5px solid #CBD5E1' }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5E1]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              {user ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-[#C5A059]" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#1A1A1A] text-[#C5A059] border border-[#C5A059]/40 flex items-center justify-center font-serif text-sm">
                        {user.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-[#F5F5F0]">{user.name}</p>
                      <p className="text-xs text-stone-400">{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAccount();
                    }}
                    className="w-full mt-2 py-2.5 text-center text-xs tracking-widest uppercase font-semibold bg-[#C5A059] text-black rounded-lg hover:bg-[#d8b46e]"
                  >
                    View Account & Orders
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="w-full py-2 text-center text-xs text-rose-400 hover:text-rose-300"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAuth('signin');
                    }}
                    className="w-full py-3 bg-[#C5A059] text-black text-xs font-semibold uppercase tracking-widest rounded-lg hover:bg-[#d8b46e] transition-colors"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAuth('signup');
                    }}
                    className="w-full py-2.5 border border-white/20 text-[#F5F5F0] text-xs font-semibold uppercase tracking-widest rounded-lg hover:bg-white hover:text-black transition-colors"
                  >
                    Create Account
                  </button>
                </div>
              )}
              <p className="text-[11px] text-stone-500 text-center pt-2">
                © 2026 Accessories by Rose
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
