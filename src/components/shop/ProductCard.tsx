import React, { useState } from 'react';
import { Heart, ShoppingBag, Eye, Star, Sparkles } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onQuickView: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView, onSelectProduct }) => {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);
  const [imgSrc, setImgSrc] = useState(product.image);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, 1);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => onSelectProduct(product)}
      className="group relative bg-[#111111] rounded-2xl overflow-hidden border border-white/10 hover:border-[#C5A059]/50 hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Product Image Container */}
      <div className="relative w-full pt-[110%] bg-[#161616] overflow-hidden">
        <img
          src={imgSrc}
          alt={product.name}
          onError={() => setImgSrc(DEFAULT_FALLBACK_IMAGE)}
          className="absolute inset-0 w-full h-full object-cover object-center transform group-hover:scale-106 transition-transform duration-700 ease-out brightness-90 group-hover:brightness-100"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Status / Featured Badge */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
          {product.featured && (
            <span className="px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-sm text-[#C5A059] text-[9px] uppercase tracking-[0.2em] font-semibold border border-[#C5A059]/40">
              Signature
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2.5 py-1 rounded-full bg-[#C5A059] text-black text-[9px] uppercase tracking-[0.2em] font-bold">
              New Arrival
            </span>
          )}
          {product.stock <= 4 && product.stock > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-rose-950/80 backdrop-blur-sm text-rose-300 text-[9px] uppercase tracking-[0.15em] font-medium border border-rose-800/40">
              Only {product.stock} Left
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          id={`wishlist-btn-${product.id}`}
          aria-label="Add to Wishlist"
          onClick={handleWishlistToggle}
          className={`absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all z-10 ${
            isWishlisted
              ? 'bg-[#C5A059] text-black shadow-md'
              : 'bg-black/60 text-stone-300 hover:text-[#C5A059] hover:bg-black/80 shadow-sm border border-white/10'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Floating Overlay on Hover */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-10">
          <button
            id={`quick-view-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2.5 px-3 bg-[#C5A059] text-black text-[11px] font-bold tracking-wider uppercase rounded-xl shadow-lg hover:bg-[#d8b46e] transition-colors flex items-center justify-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>

          <button
            id={`quick-cart-btn-${product.id}`}
            aria-label="Add to cart"
            onClick={handleAddToCart}
            className="w-10 h-10 bg-black text-[#C5A059] border border-[#C5A059]/40 rounded-xl flex items-center justify-center hover:bg-[#C5A059] hover:text-black transition-colors shrink-0 shadow-lg"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Details Info */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-[#C5A059] uppercase tracking-widest font-semibold">
            <span>{product.category}</span>
            {product.rating && (
              <div className="flex items-center gap-1 text-stone-300">
                <Star className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
                <span className="font-sans text-xs">{product.rating.toFixed(1)}</span>
              </div>
            )}
          </div>

          <h3 className="font-serif text-base sm:text-lg text-[#F5F5F0] font-normal group-hover:text-[#C5A059] transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="text-xs text-white/50 line-clamp-1 font-light">
            {product.material}
          </p>
        </div>

        {/* Pricing & CTA */}
        <div className="pt-2 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg sm:text-xl text-[#F5F5F0] font-light">
              ₦{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-stone-500 line-through">
                ₦{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <span className="text-[11px] uppercase tracking-wider font-semibold text-[#C5A059] group-hover:text-[#E5C378] transition-colors">
            Details →
          </span>
        </div>

      </div>
    </div>
  );
}
