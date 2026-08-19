import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles, ArrowRight, ChevronLeft, ChevronRight, Gem, Compass, Pause, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Category } from '../../types';

export interface CollectionSlide {
  id: string;
  category: string;
  categorySlug: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  image: string;
  featuredProductName: string;
  featuredProductPrice: number;
  featuredProductOriginalPrice?: number;
  productId?: string;
  goldCarat: string;
  accentStat: string;
  accentStatLabel: string;
}

const DEFAULT_SLIDES: CollectionSlide[] = [
  {
    id: 'slide_necklaces',
    category: 'Necklaces',
    categorySlug: 'necklaces',
    badge: 'Signature Atelier Collection',
    titlePrefix: 'ELEGANCE THAT TELLS',
    titleHighlight: 'YOUR STORY.',
    description: 'Sculpted diamond-cut pendants and floating solitaire chains crafted in solid 18k gold to frame every silhouette.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1600&q=85',
    featuredProductName: 'Rose Gold Signature Necklace',
    featuredProductPrice: 480,
    featuredProductOriginalPrice: 550,
    productId: 'prod_rose_gold_signature',
    goldCarat: '18k Solid Gold',
    accentStat: '0.45ct',
    accentStatLabel: 'Solitaire Diamond'
  },
  {
    id: 'slide_rings',
    category: 'Rings',
    categorySlug: 'rings',
    badge: 'Solitaires & Eternity Bands',
    titlePrefix: 'TIMELESS COMMITMENT &',
    titleHighlight: 'ETERNAL BLOOM.',
    description: 'Artisan solitaire bands and pavé cocktail rings sculpted with flawless symmetry for life’s defining moments.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1600&q=85',
    featuredProductName: 'Eternal Bloom Diamond Ring',
    featuredProductPrice: 390,
    featuredProductOriginalPrice: 450,
    productId: 'prod_eternal_bloom_ring',
    goldCarat: '18k Rose Gold',
    accentStat: '0.60ct',
    accentStatLabel: 'Brilliant Pavé'
  },
  {
    id: 'slide_earrings',
    category: 'Earrings',
    categorySlug: 'earrings',
    badge: 'Akoya Pearls & Diamond Drops',
    titlePrefix: 'LUMINOUS AKOYA &',
    titleHighlight: 'ARTICULATED DROPS.',
    description: 'Perfect spherical pearls and articulated diamond huggies engineered to catch the candlelight with every turn.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1600&q=85',
    featuredProductName: 'Rose Pearl Drop Earrings',
    featuredProductPrice: 420,
    featuredProductOriginalPrice: 480,
    productId: 'prod_biarose_pearl_earrings',
    goldCarat: 'Akoya Pearls',
    accentStat: 'Grade AAA',
    accentStatLabel: 'Luster Certified'
  },
  {
    id: 'slide_bracelets',
    category: 'Bracelets',
    categorySlug: 'bracelets',
    badge: 'Tennis Strands & Cuffs',
    titlePrefix: 'CONTINUOUS RADIANCE &',
    titleHighlight: 'SCULPTED CUFFS.',
    description: 'Hand-linked diamond tennis strands and ergonomic bangles featuring seamless hidden double-safety clasps.',
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1600&q=85',
    featuredProductName: 'Diamond Pavé Tennis Bracelet',
    featuredProductPrice: 780,
    featuredProductOriginalPrice: 890,
    productId: 'prod_diamond_pave_tennis_bracelet',
    goldCarat: '18k White Gold',
    accentStat: '2.50ct',
    accentStatLabel: 'VS1 Diamonds'
  },
  {
    id: 'slide_sets',
    category: 'Jewelry Sets',
    categorySlug: 'jewelry-sets',
    badge: 'Haute Parure 2026',
    titlePrefix: 'THE MAJESTIC GALA &',
    titleHighlight: 'BRIDAL SUITES.',
    description: 'Harmonious high jewelry triumvirates curated and presented in our signature hand-bound velvet keepsake jewel chest.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=85',
    featuredProductName: 'Rose Elegance Gala Suite',
    featuredProductPrice: 1480,
    featuredProductOriginalPrice: 1640,
    productId: 'prod_rose_elegance_set',
    goldCarat: 'Full Parure Suite',
    accentStat: '3-Piece Set',
    accentStatLabel: 'Velvet Keepsake'
  }
];

interface HeroProps {
  onExploreClick: () => void;
  onDiscoverClick: () => void;
  onSelectQuickProduct?: () => void;
  onSelectCategory?: (categoryName: string) => void;
  onSelectProductById?: (productId: string) => void;
  products?: Product[];
  categories?: Category[];
}

export function Hero({
  onExploreClick,
  onDiscoverClick,
  onSelectQuickProduct,
  onSelectCategory,
  onSelectProductById,
  products = []
}: HeroProps) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [direction, setDirection] = useState<number>(1); // 1 = forward, -1 = back
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  const slides = DEFAULT_SLIDES;
  const currentSlide = slides[currentSlideIndex];

  // Next / Prev slide handlers
  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setDirection(index > currentSlideIndex ? 1 : -1);
    setCurrentSlideIndex(index);
  };

  // Autoplay timer
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Touch Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartXRef.current || !touchEndXRef.current) return;
    const distance = touchStartXRef.current - touchEndXRef.current;
    const isSwipe = Math.abs(distance) > 50;
    if (isSwipe) {
      if (distance > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  // Ambient gold dust animation on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 750);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = 40;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.2 + 0.6,
      speedX: (Math.random() - 0.5) * 0.35,
      speedY: -Math.random() * 0.4 - 0.15,
      opacity: Math.random() * 0.6 + 0.2,
      pulse: Math.random() * 0.05 + 0.01,
      color: Math.random() > 0.4 ? '#D4AF37' : '#E8C5C8'
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.opacity += Math.sin(Date.now() * 0.002 * p.pulse) * 0.01;

        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(0.85, p.opacity));
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Action for clicking a category slide
  const handleSlideExplore = (categoryName: string) => {
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    } else {
      onExploreClick();
    }
  };

  // Action for clicking spotlight product
  const handleSpotlightProductClick = (slide: CollectionSlide) => {
    if (slide.productId && onSelectProductById) {
      onSelectProductById(slide.productId);
      return;
    }
    if (onSelectQuickProduct) {
      onSelectQuickProduct();
    } else {
      onExploreClick();
    }
  };

  // Variants for animated sliding content
  const slideImageVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      scale: 1.08,
      x: dir > 0 ? 40 : -40
    }),
    center: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 0.75,
        ease: [0.25, 1, 0.5, 1]
      }
    },
    exit: (dir: number) => ({
      opacity: 0,
      scale: 0.96,
      x: dir > 0 ? -40 : 40,
      transition: {
        duration: 0.5,
        ease: [0.25, 1, 0.5, 1]
      }
    })
  };

  const textVariants = {
    enter: { opacity: 0, y: 20 },
    center: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.35, ease: "easeIn" } }
  };

  return (
    <section
      id="home"
      aria-label="Available Jewelry Collections Showcase"
      className="relative min-h-[92vh] lg:min-h-[96vh] flex flex-col justify-between bg-[#080808] text-[#F5F5F0] overflow-hidden select-none"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Soft Glow Ambience */}
      <div className="absolute top-1/4 -left-28 w-[500px] h-[500px] bg-[#C5A059]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 -right-28 w-[600px] h-[600px] bg-[#B76E79]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Floating Canvas for Gold Dust Particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-70"
      />

      {/* TOP: Category Quick-Filter Navigation Strip */}
      <div className="relative z-30 pt-4 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 overflow-x-auto no-scrollbar py-2.5">
          <div className="flex items-center gap-1.5 text-xs text-[#C5A059] font-medium tracking-widest uppercase shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="hidden sm:inline">Explore Collections:</span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {slides.map((slide, idx) => {
              const isActive = idx === currentSlideIndex;
              return (
                <button
                  key={slide.id}
                  id={`hero-tab-${slide.categorySlug}`}
                  onClick={() => goToSlide(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs tracking-wider uppercase whitespace-nowrap transition-all duration-300 font-medium ${
                    isActive
                      ? 'bg-[#C5A059] text-black font-semibold shadow-md shadow-[#C5A059]/20'
                      : 'bg-white/5 text-stone-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>{slide.category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MAIN SLIDER BODY: Split Grid Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 relative z-20 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
          
          {/* LEFT: Text & Collection Information with Smooth Transitions */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-7 relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide.id + "_text"}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="space-y-6"
              >
                {/* Primary Hero Headline */}
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F5F5F0] leading-[1.08] font-light tracking-tight">
                  {currentSlide.titlePrefix} <br className="hidden sm:block" />
                  <span className="italic font-light text-[#C5A059] border-b border-[#C5A059]/40 pb-1">
                    {currentSlide.titleHighlight}
                  </span>
                </h1>

                {/* Collection Narrative Description */}
                <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed max-w-xl">
                  {currentSlide.description}
                </p>

                {/* CTA Action Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    id={`hero-explore-${currentSlide.categorySlug}-btn`}
                    onClick={() => handleSlideExplore(currentSlide.category)}
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C5A059] text-black text-xs font-semibold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] hover:shadow-xl hover:shadow-[#C5A059]/25 transition-all duration-300 group"
                  >
                    <span>View {currentSlide.category}</span>
                    <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    id="hero-discover-rose-btn"
                    onClick={onDiscoverClick}
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-transparent border border-white/20 text-[#F5F5F0] text-xs font-semibold tracking-[0.2em] uppercase rounded-full hover:bg-white hover:text-black transition-all duration-300"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Our Story</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Sliding Visual Showcase & Spotlight Product Card */}
          <div className="lg:col-span-7 relative flex flex-col items-center lg:items-end">
            <div className="relative w-full max-w-2xl">
              
              {/* Outer decorative halo aura */}
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#C5A059]/25 via-[#B76E79]/15 to-transparent blur-2xl -z-10 animate-pulse-subtle" />

              {/* Main Image Slider Frame */}
              <div className="relative h-[480px] sm:h-[560px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-[#121212]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentSlide.id + "_img"}
                    custom={direction}
                    variants={slideImageVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 w-full h-full"
                  >
                    <img
                      src={currentSlide.image}
                      alt={`${currentSlide.category} - Accessories by Rose Collection`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center brightness-95"
                    />

                    {/* Gradient Overlay for Text Legibility & Depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10 pointer-events-none" />

                    {/* Top Collection Pill Tag */}
                    <div className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#C5A059]/40 text-[#FAF5F0] text-[10px] tracking-[0.2em] uppercase font-semibold flex items-center gap-2 shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse" />
                      <span>{currentSlide.category} Spotlight</span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Slide Navigation Arrows on Image */}
                <button
                  onClick={prevSlide}
                  aria-label="Previous collection slide"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#C5A059] hover:text-black hover:border-[#C5A059] transition-all duration-300 z-30 shadow-lg group"
                >
                  <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                </button>

                <button
                  onClick={nextSlide}
                  aria-label="Next collection slide"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#C5A059] hover:text-black hover:border-[#C5A059] transition-all duration-300 z-30 shadow-lg group"
                >
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                </button>

                {/* Bottom Interactive Product Spotlight Card */}
                <div
                  id={`spotlight-card-${currentSlide.categorySlug}`}
                  onClick={() => handleSpotlightProductClick(currentSlide)}
                  className="absolute bottom-5 inset-x-5 p-4 rounded-2xl bg-[#0E0E0E]/90 backdrop-blur-md border border-white/15 shadow-2xl flex items-center justify-between cursor-pointer hover:border-[#C5A059]/50 hover:bg-[#141414] transition-all transform hover:-translate-y-1 z-30 group"
                >
                  <div className="space-y-0.5 pr-2">
                    <span className="text-[10px] text-[#C5A059] uppercase font-bold tracking-widest flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" />
                      Featured Masterpiece
                    </span>
                    <h3 className="font-serif text-sm sm:text-base text-[#F5F5F0] font-medium group-hover:text-[#C5A059] transition-colors truncate">
                      {currentSlide.featuredProductName}
                    </h3>
                    <p className="text-xs text-[#E5C378] font-medium">
                      ₦{currentSlide.featuredProductPrice.toLocaleString()},000
                      {currentSlide.featuredProductOriginalPrice && (
                        <span className="text-[11px] text-stone-400 line-through ml-1.5">
                          ₦{currentSlide.featuredProductOriginalPrice.toLocaleString()},000
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="w-10 h-10 rounded-full bg-[#C5A059] text-black flex items-center justify-center shrink-0 shadow-md group-hover:bg-[#d8b46e] group-hover:scale-105 transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

              </div>

              {/* Floating Certified Badge */}
              <div className="hidden sm:flex absolute -bottom-5 -left-6 bg-[#111111] text-[#F5F5F0] p-3.5 rounded-2xl border border-[#C5A059]/40 shadow-2xl items-center gap-3 animate-float z-30">
                <div className="w-9 h-9 rounded-full bg-[#C5A059]/20 flex items-center justify-center">
                  <Gem className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold">Guaranteed Authentic</p>
                  <p className="text-xs font-serif text-stone-300">18k Hallmarked</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM: Sliding Collection Preview Strip / Progress Bar */}
      <div className="relative z-30 bg-black/60 backdrop-blur-md border-t border-white/5 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Progress Indicators & Slide Selector */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
            {slides.map((slide, idx) => {
              const isActive = idx === currentSlideIndex;
              return (
                <button
                  key={slide.id}
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${slide.category}`}
                  className="group flex items-center gap-2 py-1 transition-all focus:outline-none"
                >
                  <div className="relative h-1.5 rounded-full overflow-hidden transition-all duration-500 bg-white/15 w-8 sm:w-12 group-hover:bg-white/30">
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 bg-[#C5A059] rounded-full"
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: isAutoPlaying ? 6 : 0.3, ease: 'linear' }}
                      />
                    )}
                  </div>
                  <span className={`text-[10px] tracking-wider uppercase transition-colors hidden lg:inline ${
                    isActive ? 'text-[#C5A059] font-bold' : 'text-stone-500 group-hover:text-stone-300'
                  }`}>
                    {slide.category}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Collection Thumbnails for Instant Jumping */}
          <div className="hidden sm:flex items-center gap-2">
            {slides.map((slide, idx) => {
              const isActive = idx === currentSlideIndex;
              return (
                <button
                  key={slide.id + "_thumb"}
                  onClick={() => goToSlide(idx)}
                  className={`relative w-12 h-12 rounded-xl overflow-hidden border transition-all duration-300 ${
                    isActive
                      ? 'border-[#C5A059] scale-105 shadow-md shadow-[#C5A059]/30 ring-2 ring-[#C5A059]/40'
                      : 'border-white/10 opacity-50 hover:opacity-100 hover:border-white/40'
                  }`}
                  title={`View ${slide.category}`}
                >
                  <img
                    src={slide.image}
                    alt={slide.category}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                  {isActive && (
                    <div className="absolute inset-0 border-2 border-[#C5A059] rounded-xl pointer-events-none" />
                  )}
                </button>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
