import React, { useState } from 'react';
import { 
  X, 
  Heart, 
  ShoppingBag, 
  Sparkles, 
  ShieldCheck, 
  Gift, 
  Award, 
  Truck, 
  ChevronRight, 
  Check, 
  Star,
  Zap,
  Ruler
} from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { SizeGuideModal } from './SizeGuideModal';
import { ProductReviewsSection } from './ProductReviewsSection';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onInstantBuy: (product: Product, quantity: number, size?: string) => void;
}

export function ProductDetailModal({ product, isOpen, onClose, onInstantBuy }: ProductDetailModalProps) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'materials' | 'reviews' | 'packaging' | 'shipping' | 'authenticity'>('materials');
  const [addedToast, setAddedToast] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  if (!isOpen || !product) return null;

  const isWishlisted = isInWishlist(product.id);
  const availableImages = product.images && product.images.length > 0 ? product.images : [product.image];
  const sizeOptions = product.size.includes(',') ? product.size.split(',').map(s => s.trim()) : [product.size];

  const currentSize = selectedSize || sizeOptions[0] || 'Standard';

  const handleAddToCart = () => {
    addItem(product, quantity, currentSize);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  const handleBuyNow = () => {
    onInstantBuy(product, quantity, currentSize);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-[#111111] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-white/10 z-10 animate-in fade-in zoom-in-95 duration-200 my-auto text-[#F5F5F0]">
        
        {/* Close Button */}
        <button
          id="product-detail-close-btn"
          aria-label="Close Product View"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/60 hover:bg-[#C5A059] hover:text-black border border-white/15 flex items-center justify-center text-stone-300 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto">
          
          {/* LEFT: Image Gallery */}
          <div className="md:col-span-6 p-6 sm:p-8 bg-[#161616] flex flex-col justify-between border-r border-white/5">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#0D0D0D] shadow-inner border border-white/10">
              <img
                src={availableImages[activeImageIndex] || product.image}
                alt={product.name}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80';
                }}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />

              {product.featured && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-black/80 backdrop-blur-md text-[#C5A059] text-[9px] uppercase tracking-[0.2em] font-semibold rounded-full border border-[#C5A059]/40">
                  Haute Joaillerie
                </span>
              )}
            </div>

            {/* Thumbnail Carousel */}
            {availableImages.length > 1 && (
              <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-1">
                {availableImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx ? 'border-[#C5A059] scale-105 shadow-md' : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Product Specs & Ordering */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A059] font-semibold">
                  {product.category}
                </span>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border transition-colors ${
                    isWishlisted 
                      ? 'bg-[#C5A059]/20 border-[#C5A059] text-[#C5A059]' 
                      : 'border-white/15 text-stone-400 hover:text-white hover:border-white/30'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current text-[#C5A059]' : ''}`} />
                  <span>{isWishlisted ? 'Saved' : 'Wishlist'}</span>
                </button>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F5F0] font-light">
                {product.name}
              </h2>

              {/* Price & Rating */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-2xl text-[#C5A059] font-bold">
                    ₦{product.price.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-stone-500 line-through">
                      ₦{product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('reviews')}
                  className="flex items-center gap-1.5 text-xs text-stone-300 hover:text-[#C5A059] transition-colors cursor-pointer group"
                >
                  <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059] group-hover:scale-110 transition-transform" />
                  <span className="font-semibold text-white">{product.rating || 5.0}</span>
                  <span className="text-stone-400 group-hover:underline">({product.reviewsCount || 24} reviews)</span>
                </button>
              </div>

              <p className="text-xs text-stone-300 leading-relaxed font-light">
                {product.description}
              </p>

              {/* SKU & Stock Info */}
              <div className="flex items-center justify-between text-[11px] text-stone-400 pt-1">
                <span>SKU: {product.sku}</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  In Stock ({product.stock} available in atelier)
                </span>
              </div>

              {/* Size Selector */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-300">
                    Select Size / Length:
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#C5A059] hover:text-[#d8b46e] font-medium hover:underline cursor-pointer transition-colors"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Size Guide</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {sizeOptions.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-xs rounded-xl border transition-all ${
                        currentSize === size
                          ? 'bg-[#C5A059] text-black border-[#C5A059] font-bold shadow-md'
                          : 'bg-[#181818] text-stone-300 border-white/10 hover:border-stone-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 pt-1">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-stone-300">Quantity:</span>
                <div className="flex items-center border border-white/15 rounded-xl bg-[#181818]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 text-stone-400 hover:text-white font-semibold text-sm"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-xs font-semibold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-3 py-1 text-stone-400 hover:text-white font-semibold text-sm"
                  >
                    +
                  </button>
                </div>
              </div>

            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              
              {addedToast && (
                <div className="p-2.5 bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs flex items-center gap-2 animate-in fade-in">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Added {quantity}x &ldquo;{product.name}&rdquo; to your shopping bag!</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <button
                  id="modal-add-to-cart-btn"
                  onClick={handleAddToCart}
                  className="py-3.5 px-4 rounded-full bg-transparent border border-[#C5A059] text-[#C5A059] text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#C5A059]/10 transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Bag</span>
                </button>

                <button
                  id="modal-buy-now-btn"
                  onClick={handleBuyNow}
                  className="py-3.5 px-4 rounded-full bg-[#C5A059] text-black text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#d8b46e] hover:shadow-lg transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <Zap className="w-4 h-4 text-black" />
                  <span>Instant Buy</span>
                </button>
              </div>

              {/* Accordion Tabs */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="flex border-b border-white/10 text-[10px] uppercase tracking-wider font-semibold text-stone-400 overflow-x-auto scrollbar-none pb-0.5 gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveTab('materials')}
                    className={`pb-2 whitespace-nowrap transition-colors ${activeTab === 'materials' ? 'border-b-2 border-[#C5A059] text-[#C5A059] font-bold' : 'hover:text-stone-200'}`}
                  >
                    Materials
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-2 whitespace-nowrap transition-colors flex items-center gap-1 ${activeTab === 'reviews' ? 'border-b-2 border-[#C5A059] text-[#C5A059] font-bold' : 'hover:text-stone-200'}`}
                  >
                    <span>Reviews</span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-white/10 text-stone-300 font-mono">
                      {product.reviewsCount || 24}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('packaging')}
                    className={`pb-2 whitespace-nowrap transition-colors ${activeTab === 'packaging' ? 'border-b-2 border-[#C5A059] text-[#C5A059] font-bold' : 'hover:text-stone-200'}`}
                  >
                    Velvet Box
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('shipping')}
                    className={`pb-2 whitespace-nowrap transition-colors ${activeTab === 'shipping' ? 'border-b-2 border-[#C5A059] text-[#C5A059] font-bold' : 'hover:text-stone-200'}`}
                  >
                    Shipping
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('authenticity')}
                    className={`pb-2 whitespace-nowrap transition-colors ${activeTab === 'authenticity' ? 'border-b-2 border-[#C5A059] text-[#C5A059] font-bold' : 'hover:text-stone-200'}`}
                  >
                    Certificate
                  </button>
                </div>

                <div className="text-[11px] text-stone-400 pt-2 leading-relaxed min-h-[45px] font-light">
                  {activeTab === 'materials' && (
                    <p>• {product.material}. Hand-polished to optical mirror finish. Nickel-free, hypoallergenic 18k solid gold & vermeil.</p>
                  )}
                  {activeTab === 'reviews' && (
                    <ProductReviewsSection product={product} />
                  )}
                  {activeTab === 'packaging' && (
                    <p>• Complimentary presentation in our custom Bordeaux velvet keepsake jewel box, hand-tied satin ribbon, and personalized calligraphy note.</p>
                  )}
                  {activeTab === 'shipping' && (
                    <p>• Fully insured door-to-door courier dispatch via DHL Express. Complimentary nationwide and worldwide shipping on orders above ₦300,000.</p>
                  )}
                  {activeTab === 'authenticity' && (
                    <p>• Each piece arrives with a numbered Accessories by Rose Certificate of Authenticity and Lifetime Atelier Warranty against manufacturing defects.</p>
                  )}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Sizing Guide Reference Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        initialTab={
          product.category.toLowerCase().includes('ring')
            ? 'rings'
            : product.category.toLowerCase().includes('bracelet')
            ? 'bracelets'
            : 'necklaces'
        }
      />
    </div>
  );
}
