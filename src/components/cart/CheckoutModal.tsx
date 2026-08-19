import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  CreditCard, 
  Truck, 
  CheckCircle2, 
  Lock, 
  Sparkles, 
  Gift, 
  ArrowLeft,
  DollarSign
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Order } from '../../types';
import { BrandLogo } from '../common/BrandLogo';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderSuccess: (order: Order) => void;
}

export function CheckoutModal({ isOpen, onClose, onOrderSuccess }: CheckoutModalProps) {
  const { items, subtotal, discount, shippingFee, total, clearCart } = useCart();
  const { user, token } = useAuth();

  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  // Form states
  const [shippingData, setShippingData] = useState({
    customerName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    street: '14A Admiralty Way',
    city: 'Lagos',
    state: 'Lagos State',
    country: 'Nigeria',
    postalCode: '100001',
    giftNote: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple_pay' | 'wire' | 'crypto'>('card');
  const [cardData, setCardData] = useState({
    cardNumber: '•••• •••• •••• 4242',
    cardExp: '12/28',
    cardCvc: '888',
    cardHolder: user?.name || 'VIP Client'
  });

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setShippingData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);

    try {
      const orderPayload = {
        customerName: shippingData.customerName || 'VIP Client',
        email: shippingData.email || 'client@accessoriesbyrose.com',
        phone: shippingData.phone,
        shippingAddress: {
          street: shippingData.street,
          city: shippingData.city,
          state: shippingData.state,
          country: shippingData.country,
          postalCode: shippingData.postalCode
        },
        items: items.map(item => ({
          productId: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          image: item.product.image,
          selectedSize: item.selectedSize
        })),
        subtotal,
        discount,
        shippingFee,
        total,
        paymentMethod: paymentMethod === 'card' ? 'Encrypted Credit Card' : paymentMethod === 'apple_pay' ? 'Apple Pay' : paymentMethod === 'wire' ? 'Private Bank Wire' : 'USDT / Crypto',
        giftNote: shippingData.giftNote || undefined
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify(orderPayload)
      });

      const data = await res.json();
      if (res.ok) {
        setCreatedOrder(data.order);
        setStep('success');
        clearCart();
        onOrderSuccess(data.order);
      } else {
        alert(data.error || 'Checkout failed');
      }
    } catch (err: any) {
      alert('Checkout error: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={step !== 'success' ? onClose : undefined}
      />

      <div className="relative bg-[#111111] text-[#F5F5F0] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-white/10 z-10 animate-in fade-in zoom-in-95 duration-200 my-auto">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-[#161616] flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            {step === 'payment' ? (
              <button
                onClick={() => setStep('details')}
                className="p-1 text-stone-400 hover:text-white"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <BrandLogo size="md" />
            )}
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-bold">
                Accessories by Rose Atelier Checkout
              </span>
              <h3 className="font-serif text-xl text-[#F5F5F0] font-light">
                {step === 'details' && 'Shipping & Delivery Address'}
                {step === 'payment' && 'Payment & Atelier Dispatch'}
                {step === 'success' && 'Order Confirmed & Placed'}
              </h3>
            </div>
          </div>

          {step !== 'success' && (
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-white rounded-full hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          
          {/* STEP 1: Shipping Details */}
          {step === 'details' && (
            <div className="space-y-6">
              
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-wider font-bold text-stone-200 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#C5A059]" />
                  <span>Recipient & Delivery Destination</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium uppercase tracking-wider text-stone-300">Full Name *</label>
                    <input
                      name="customerName"
                      type="text"
                      required
                      value={shippingData.customerName}
                      onChange={handleInputChange}
                      placeholder="e.g. Sophia Montgomery"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 text-xs bg-[#161616] text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium uppercase tracking-wider text-stone-300">Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={shippingData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. sophia@luxury.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 text-xs bg-[#161616] text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium uppercase tracking-wider text-stone-300">Phone for Courier *</label>
                    <input
                      name="phone"
                      type="tel"
                      value={shippingData.phone}
                      onChange={handleInputChange}
                      placeholder="+234 800 242 7673"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 text-xs bg-[#161616] text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium uppercase tracking-wider text-stone-300">Country *</label>
                    <input
                      name="country"
                      type="text"
                      value={shippingData.country}
                      onChange={handleInputChange}
                      placeholder="Nigeria / United States / UK"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 text-xs bg-[#161616] text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-medium uppercase tracking-wider text-stone-300">Street Address *</label>
                  <input
                    name="street"
                    type="text"
                    value={shippingData.street}
                    onChange={handleInputChange}
                    placeholder="e.g. 14A Admiralty Way, Victoria Island"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 text-xs bg-[#161616] text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-medium uppercase tracking-wider text-stone-300">City / State *</label>
                    <input
                      name="city"
                      type="text"
                      value={shippingData.city}
                      onChange={handleInputChange}
                      placeholder="Lagos"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 text-xs bg-[#161616] text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-medium uppercase tracking-wider text-stone-300">Postal Code</label>
                    <input
                      name="postalCode"
                      type="text"
                      value={shippingData.postalCode}
                      onChange={handleInputChange}
                      placeholder="100001"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 text-xs bg-[#161616] text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div className="space-y-1 pt-2">
                  <label className="text-[11px] font-medium uppercase tracking-wider text-stone-300 flex items-center gap-1.5">
                    <Gift className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Complimentary Calligraphy Gift Card Note (Optional)</span>
                  </label>
                  <textarea
                    name="giftNote"
                    rows={2}
                    value={shippingData.giftNote}
                    onChange={handleInputChange}
                    placeholder="e.g. Happy Anniversary my love, forever yours..."
                    className="w-full px-3.5 py-2 rounded-xl border border-white/10 text-xs bg-[#161616] text-[#F5F5F0] placeholder-stone-600 focus:outline-none focus:border-[#C5A059] resize-none"
                  />
                </div>
              </div>

              {/* Action */}
              <button
                id="checkout-proceed-to-payment-btn"
                onClick={() => setStep('payment')}
                disabled={!shippingData.customerName || !shippingData.email || !shippingData.street}
                className="w-full py-4 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all disabled:opacity-50 shadow-lg"
              >
                CONTINUE TO PAYMENT (₦{total.toLocaleString()})
              </button>

            </div>
          )}

          {/* STEP 2: Payment Selection */}
          {step === 'payment' && (
            <div className="space-y-6">
              
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-bold text-stone-200 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#C5A059]" />
                  <span>Select Secure Luxury Payment Method</span>
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'card', name: 'Credit Card', icon: CreditCard, subtitle: 'Visa / Mastercard / Amex' },
                    { id: 'apple_pay', name: 'Apple Pay', icon: Sparkles, subtitle: '1-Touch Biometric' },
                    { id: 'wire', name: 'Private Bank Wire', icon: ShieldCheck, subtitle: 'Concierge Verification' },
                    { id: 'crypto', name: 'Crypto / USDT', icon: DollarSign, subtitle: 'Zero-fee Settlement' }
                  ].map(m => {
                    const Icon = m.icon;
                    return (
                      <div
                        key={m.id}
                        onClick={() => setPaymentMethod(m.id as any)}
                        className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                          paymentMethod === m.id
                            ? 'border-[#C5A059] bg-[#161616] shadow-md'
                            : 'border-white/10 bg-[#141414] hover:bg-[#181818]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <Icon className={`w-4 h-4 ${paymentMethod === m.id ? 'text-[#C5A059]' : 'text-stone-400'}`} />
                          <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${paymentMethod === m.id ? 'border-[#C5A059] bg-[#C5A059]' : 'border-stone-600'}`}>
                            {paymentMethod === m.id && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                          </div>
                        </div>
                        <p className="font-semibold text-xs text-[#F5F5F0]">{m.name}</p>
                        <p className="text-[10px] text-stone-400 font-light">{m.subtitle}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Card Fields Preview */}
                {paymentMethod === 'card' && (
                  <div className="p-4 rounded-2xl bg-[#161616] border border-white/10 space-y-3 mt-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Card Number</label>
                      <input
                        type="text"
                        value={cardData.cardNumber}
                        onChange={(e) => setCardData({ ...cardData, cardNumber: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-white/10 bg-[#111111] text-[#F5F5F0] font-mono focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Expiry Date</label>
                        <input
                          type="text"
                          value={cardData.cardExp}
                          onChange={(e) => setCardData({ ...cardData, cardExp: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-white/10 bg-[#111111] text-[#F5F5F0] font-mono focus:border-[#C5A059] focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">CVC Security Code</label>
                        <input
                          type="text"
                          value={cardData.cardCvc}
                          onChange={(e) => setCardData({ ...cardData, cardCvc: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-white/10 bg-[#111111] text-[#F5F5F0] font-mono focus:border-[#C5A059] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Order Summary Recap */}
              <div className="p-4 rounded-2xl bg-[#161616] border border-white/10 space-y-2 text-xs">
                <div className="flex justify-between text-stone-300">
                  <span>Jewelry Bag ({items.length} items)</span>
                  <span className="font-semibold text-white">₦{subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-medium">
                    <span>VIP Privilege Savings</span>
                    <span>-₦{discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-300">
                  <span>Insured Global Courier</span>
                  <span className="text-[#C5A059] font-bold">
                    {shippingFee === 0 ? 'COMPLIMENTARY' : `₦${shippingFee.toLocaleString()}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-serif font-bold text-[#F5F5F0] pt-2 border-t border-white/10">
                  <span>Grand Total</span>
                  <span className="text-[#C5A059]">₦{total.toLocaleString()}</span>
                </div>
              </div>

              {/* Final Confirm Button */}
              <button
                id="checkout-complete-order-btn"
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
                className="w-full py-4 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>AUTHORIZING WITH ATELIER...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-black" />
                    <span>AUTHORIZE & PLACE ORDER (₦{total.toLocaleString()})</span>
                  </>
                )}
              </button>

            </div>
          )}

          {/* STEP 3: Order Success & Confirmation */}
          {step === 'success' && createdOrder && (
            <div className="text-center py-6 space-y-6 animate-in zoom-in-95 duration-300">
              
              <div className="w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-2">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A059] font-bold">
                  Accessories by Rose
                </span>
                <h3 className="font-serif text-3xl text-[#F5F5F0] font-light">
                  Thank You for Your Patronage
                </h3>
                <p className="text-xs text-stone-300 max-w-md mx-auto leading-relaxed font-light">
                  Your bespoke creation has been assigned to our master jeweler. An order confirmation has been dispatched to <strong>{createdOrder.email}</strong>.
                </p>
              </div>

              {/* Order Receipt Box */}
              <div className="p-6 rounded-2xl bg-[#161616] border border-white/10 text-left space-y-4 shadow-sm">
                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-stone-400">Order Reference</p>
                    <p className="font-mono text-sm font-bold text-[#C5A059]">{createdOrder.orderNumber}</p>
                  </div>
                  <span className="px-3 py-1 bg-[#1A1A1A] text-[#C5A059] border border-[#C5A059]/40 rounded-full text-[10px] uppercase tracking-wider font-bold">
                    Atelier Handcrafting
                  </span>
                </div>

                <div className="text-xs space-y-1.5 text-stone-300">
                  <div className="flex justify-between">
                    <span>Tracking Number:</span>
                    <span className="font-mono font-semibold text-stone-200">{createdOrder.trackingNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Dispatch:</span>
                    <span className="font-medium text-stone-300">2-3 Atelier Working Days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Settled:</span>
                    <span className="font-serif font-bold text-[#C5A059]">₦{createdOrder.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Close / Return Button */}
              <button
                id="checkout-close-success-btn"
                onClick={onClose}
                className="w-full py-3.5 bg-[#C5A059] text-black text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#d8b46e] transition-all"
              >
                RETURN TO BOUTIQUE
              </button>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
