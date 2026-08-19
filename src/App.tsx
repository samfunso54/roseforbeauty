import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { WishlistProvider, useWishlist } from './context/WishlistContext';

import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { Hero } from './components/home/Hero';
import { CollectionsGrid } from './components/home/CollectionsGrid';
import { FeaturedCollection } from './components/home/FeaturedCollection';
import { AboutSection } from './components/home/AboutSection';
import { WhyBiaRose } from './components/home/WhyBiaRose';
import { Testimonials } from './components/home/Testimonials';
import { Newsletter } from './components/home/Newsletter';
import { ContactSection } from './components/home/ContactSection';

import { ProductDetailModal } from './components/shop/ProductDetailModal';
import { SearchModal } from './components/shop/SearchModal';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutModal } from './components/cart/CheckoutModal';
import { AuthModal } from './components/auth/AuthModal';
import { StoryModal } from './components/home/StoryModal';
import { UserAccountView } from './components/account/UserAccountView';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { WhatsAppButton } from './components/common/WhatsAppButton';
import { SizeGuideModal } from './components/shop/SizeGuideModal';

import { Product, Category, Order } from './types';

function MainApp() {
  const { user } = useAuth();
  const { addItem, setIsOpen: setIsCartOpen } = useCart();
  const { wishlist } = useWishlist();

  // Navigation State
  const [currentView, setCurrentView] = useState<'home' | 'account' | 'admin'>('home');

  // Product Data State
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isLoadingProducts, setIsLoadingProducts] = useState<boolean>(true);

  // Modal States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [isStoryOpen, setIsStoryOpen] = useState<boolean>(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState<boolean>(false);
  const [sizeGuideTab, setSizeGuideTab] = useState<'necklaces' | 'rings' | 'bracelets'>('necklaces');
  const [activeSection, setActiveSection] = useState<string>('home');

  // Fetch initial products and categories from backend
  const fetchProducts = async () => {
    try {
      setIsLoadingProducts(true);
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.products) {
        setProducts(data.products);
      }
      if (data.categories) {
        setCategories(data.categories);
      }
    } catch (err) {
      console.error('Failed to load products from server:', err);
    } finally {
      setIsLoadingProducts(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Update active navigation section based on scroll position
  useEffect(() => {
    if (currentView !== 'home') return;

    const sections = ['home', 'collections', 'featured', 'about', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  // Smooth scroll handler
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 80);
    } else {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  // Handlers
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
  };

  const handleInstantBuy = (product: Product, quantity: number, size?: string) => {
    addItem(product, quantity, size);
    setIsDetailOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    scrollToSection('featured');
  };

  const handleOpenAuth = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#F5F5F0] selection:bg-[#C5A059] selection:text-black">
      
      {/* Frosted Luxury Top Header */}
      <Header
        activeView={currentView === 'home' ? activeSection : currentView}
        onNavigateHome={() => scrollToSection('home')}
        onNavigateToSection={scrollToSection}
        onNavigateCategory={handleCategoryClick}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAccount={() => {
          if (user) {
            setCurrentView('account');
          } else {
            handleOpenAuth('signin');
          }
        }}
        onOpenAdmin={() => setCurrentView('admin')}
        onOpenAuth={() => handleOpenAuth('signin')}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            {/* 1. Sliding Collections Hero Section */}
            <Hero
              onExploreClick={() => scrollToSection('featured')}
              onDiscoverClick={() => setIsStoryOpen(true)}
              onSelectCategory={handleCategoryClick}
              onSelectProductById={(productId) => {
                const p = products.find((prod) => prod.id === productId);
                if (p) {
                  handleSelectProduct(p);
                } else if (products.length > 0) {
                  handleSelectProduct(products[0]);
                }
              }}
              onSelectQuickProduct={() => {
                if (products.length > 0) {
                  handleSelectProduct(products[0]);
                }
              }}
              products={products}
              categories={categories}
            />

            {/* 2. Collections Visual Grid */}
            <CollectionsGrid
              categories={categories}
              onSelectCategory={handleCategoryClick}
            />

            {/* 3. The BiaRose Featured Collection Showcase */}
            <FeaturedCollection
              products={products}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onQuickView={handleSelectProduct}
              onSelectProduct={handleSelectProduct}
              isLoading={isLoadingProducts}
            />

            {/* 4. Editorial About Section */}
            <AboutSection
              onOpenStoryModal={() => setIsStoryOpen(true)}
              onContactConcierge={() => scrollToSection('contact')}
            />

            {/* 5. 4 Core Pillars: Why BiaRose */}
            <WhyBiaRose />

            {/* 6. Patron Testimonials Carousel */}
            <Testimonials />

            {/* 7. VIP Newsletter Salon */}
            <Newsletter />

            {/* 8. Contact Concierge & Atelier Inquiries */}
            <ContactSection />
          </>
        )}

        {currentView === 'account' && (
          <UserAccountView
            onBackToBoutique={() => setCurrentView('home')}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentView === 'admin' && (
          <AdminDashboard
            onBackToBoutique={() => setCurrentView('home')}
            onRefreshProducts={fetchProducts}
          />
        )}
      </main>

      {/* Multi-Column Luxury Footer */}
      <Footer
        onCategoryClick={handleCategoryClick}
        onNavigateHome={() => scrollToSection('home')}
        onNavigateToSection={scrollToSection}
        onOpenStory={() => setIsStoryOpen(true)}
        onOpenContact={() => scrollToSection('contact')}
        onOpenSizeGuide={(tab) => {
          setSizeGuideTab(tab || 'necklaces');
          setIsSizeGuideOpen(true);
        }}
      />

      {/* Global Drawers & Modals */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onInstantBuy={handleInstantBuy}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        initialTab={sizeGuideTab}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onSelectProduct={handleSelectProduct}
      />

      <CartDrawer
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        onContinueShopping={() => scrollToSection('featured')}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderSuccess={(order) => {
          console.log('Order successfully confirmed:', order);
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
      />

      <StoryModal
        isOpen={isStoryOpen}
        onClose={() => setIsStoryOpen(false)}
        onExploreCollection={() => scrollToSection('featured')}
      />

      {/* Floating WhatsApp Concierge Direct DM Button */}
      <WhatsAppButton />

    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <WishlistProvider>
          <CartProvider>
            <MainApp />
          </CartProvider>
        </WishlistProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
