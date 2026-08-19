import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  Gift, 
  Tag, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';
import { useCart } from '../../context/CartContext';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
  onContinueShopping: () => void;
}

export function CartDrawer({ onProceedToCheckout, onContinueShopping }: CartDrawerProps) {
  const { 
    items, 
    isOpen, 
    setIsOpen, 
    removeItem, 
    updateQuantity, 
    toggleGiftBox, 
    subtotal, 
    discount, 
    shippingFee, 
    total, 
    promoCode, 
    applyPromoCode, 
    removePromoCode 
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!isOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    if (res.success) {
      setPromoMessage({ type: 'success', text: res.message });
      setPromoInput('');
    } else {
      setPromoMessage({ type: 'error', text: res.message });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-[#111111] text-[#F5F5F0] shadow-2xl flex flex-col justify-between z-10 border-l border-white/10 animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-white/10 bg-[#161616] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C5A059]" />
            <h3 className="font-serif text-xl text-[#F5F5F0] font-light tracking-wide">
              Your Jewelry Bag
            </h3>
            <span className="text-xs text-[#C5A059] font-medium font-mono">
              ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </span>
          </div>

          <button
            id="cart-drawer-close-btn"
            onClick={() => setIsOpen(false)}
            className="p-1.5 text-stone-400 hover:text-white rounded-full hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="px-6 py-3 bg-[#0D0D0D] border-b border-white/10 text-xs text-stone-300 flex items-center justify-between">
          {subtotal >= 300000 || subtotal >= 300 ? (
            <div className="flex items-center gap-2 text-emerald-400 font-medium">
              <Sparkles className="w-4 h-4 text-[#C5A059]" />
              <span>You have unlocked complimentary insured shipping!</span>
            </div>
          ) : (
            <div className="flex items-center justify-between w-full">
              <span>Add <strong className="text-[#C5A059]">₦{(300 - subtotal).toLocaleString()}</strong> more for free delivery</span>
              <span className="text-[10px] text-stone-400 font-mono">₦{subtotal.toLocaleString()}</span>
            </div>
          )}
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length > 0 ? (
            items.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedSize}-${idx}`}
                className="flex gap-4 p-4 rounded-2xl bg-[#161616] border border-white/10 shadow-sm relative group"
              >
                {/* Product Thumbnail */}
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-xl object-cover border border-white/10 shrink-0 bg-[#0D0D0D]"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between">
                    <h4 className="font-serif text-sm font-semibold text-[#F5F5F0] truncate pr-4">
                      {item.product.name}
                    </h4>
                    <button
                      onClick={() => removeItem(item.product.id, item.selectedSize)}
                      className="text-stone-400 hover:text-rose-400 transition-colors p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-[11px] text-stone-400 font-light">
                    Size / Length: <span className="font-medium text-stone-200">{item.selectedSize || 'Standard'}</span>
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <p className="font-serif text-sm text-[#C5A059] font-bold">
                      ₦{(item.product.price * item.quantity).toLocaleString()}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center border border-white/15 rounded-lg bg-[#111111]">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedSize)}
                        className="px-2 py-0.5 text-stone-400 hover:text-white text-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-semibold text-white">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedSize)}
                        className="px-2 py-0.5 text-stone-400 hover:text-white text-xs"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Gift packaging toggle */}
                  <div 
                    onClick={() => toggleGiftBox(item.product.id, item.selectedSize)}
                    className="flex items-center gap-1.5 text-[10px] text-[#C5A059] font-medium pt-1 cursor-pointer hover:underline"
                  >
                    <Gift className="w-3 h-3 text-[#C5A059]" />
                    <span>{item.giftBox ? '✓ Complimentary Velvet Box Included' : '+ Add Velvet Gift Presentation'}</span>
                  </div>

                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#161616] border border-[#C5A059]/30 flex items-center justify-center mx-auto text-[#C5A059]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h4 className="font-serif text-lg text-[#F5F5F0]">Your bag is currently empty</h4>
              <p className="text-xs text-stone-400 max-w-xs mx-auto font-light">
                Explore our fine jewelry collections and discover your next signature heirloom.
              </p>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onContinueShopping();
                }}
                className="px-6 py-2.5 bg-[#C5A059] text-black text-xs uppercase tracking-widest font-bold rounded-full hover:bg-[#d8b46e] transition-colors"
              >
                Browse Collection
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer & Checkout Action */}
        {items.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-[#141414] space-y-4">
            
            {/* Promo Code Form */}
            <div>
              {promoCode ? (
                <div className="flex items-center justify-between p-2.5 bg-[#181818] rounded-xl border border-[#C5A059]/40 text-xs">
                  <div className="flex items-center gap-1.5 text-[#C5A059]">
                    <Tag className="w-3.5 h-3.5" />
                    <span className="font-mono font-semibold">{promoCode}</span>
                    <span>applied</span>
                  </div>
                  <button
                    onClick={removePromoCode}
                    className="text-[11px] text-rose-400 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Invitation / Promo code (e.g. ROSE10)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs rounded-xl border border-white/10 bg-[#181818] text-[#F5F5F0] placeholder-stone-500 focus:outline-none focus:border-[#C5A059]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#C5A059] text-black text-xs font-bold rounded-xl uppercase tracking-wider hover:bg-[#d8b46e]"
                  >
                    Apply
                  </button>
                </form>
              )}

              {promoMessage && (
                <p className={`text-[11px] mt-1.5 ${promoMessage.type === 'success' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {promoMessage.text}
                </p>
              )}
            </div>

            {/* Price Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-stone-300 pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-white">₦{subtotal.toLocaleString()}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>VIP Privilege Discount</span>
                  <span>-₦{discount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Armored Insured Shipping</span>
                <span className="font-medium text-white">
                  {shippingFee === 0 ? <span className="text-[#C5A059] font-bold">COMPLIMENTARY</span> : `₦${shippingFee.toLocaleString()}`}
                </span>
              </div>

              <div className="flex justify-between text-base font-serif font-bold text-[#F5F5F0] pt-2 border-t border-white/10">
                <span>Total Amount</span>
                <span className="text-[#C5A059]">₦{total.toLocaleString()}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              id="proceed-to-checkout-btn"
              onClick={() => {
                setIsOpen(false);
                onProceedToCheckout();
              }}
              className="w-full py-4 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] hover:shadow-xl transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-stone-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>SSL 256-Bit Encrypted Atelier Checkout</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
