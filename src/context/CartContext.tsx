import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '../types';

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (product: Product, quantity?: number, selectedSize?: string, giftBox?: boolean) => void;
  removeItem: (productId: string, selectedSize?: string) => void;
  updateQuantity: (productId: string, quantity: number, selectedSize?: string) => void;
  toggleGiftBox: (productId: string, selectedSize?: string) => void;
  clearCart: () => void;
  promoCode: string;
  applyPromoCode: (code: string) => { success: boolean; message: string; discountAmount: number };
  removePromoCode: () => void;
  discount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  totalCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('rose_cart') || localStorage.getItem('biarose_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isOpen, setIsOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [fixedDiscount, setFixedDiscount] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem('rose_cart', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [items]);

  const addItem = (product: Product, quantity: number = 1, selectedSize?: string, giftBox: boolean = true) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.selectedSize === selectedSize
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedSize: selectedSize || product.size.split(',')[0]?.trim() || 'Standard', giftBox }];
      }
    });
    setIsOpen(true);
  };

  const removeItem = (productId: string, selectedSize?: string) => {
    setItems(prev => prev.filter(item => !(item.product.id === productId && (!selectedSize || item.selectedSize === selectedSize))));
  };

  const updateQuantity = (productId: string, quantity: number, selectedSize?: string) => {
    if (quantity <= 0) {
      removeItem(productId, selectedSize);
      return;
    }
    setItems(prev =>
      prev.map(item => {
        if (item.product.id === productId && (!selectedSize || item.selectedSize === selectedSize)) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const toggleGiftBox = (productId: string, selectedSize?: string) => {
    setItems(prev =>
      prev.map(item => {
        if (item.product.id === productId && (!selectedSize || item.selectedSize === selectedSize)) {
          return { ...item, giftBox: !item.giftBox };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setItems([]);
    setPromoCode('');
    setDiscountPercent(0);
    setFixedDiscount(0);
  };

  const applyPromoCode = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'ROSE10' || clean === 'ACCESSORIES10' || clean === 'BIAROSE10') {
      setPromoCode(clean);
      setDiscountPercent(10);
      setFixedDiscount(0);
      return { success: true, message: 'VIP 10% privilege discount applied!', discountAmount: 0.1 };
    }
    if (clean === 'LUXURY2026' || clean === 'WELCOMEVIP') {
      setPromoCode(clean);
      setDiscountPercent(15);
      setFixedDiscount(0);
      return { success: true, message: 'Welcome VIP 15% discount applied!', discountAmount: 0.15 };
    }
    if (clean === 'CONCIERGE50') {
      setPromoCode(clean);
      setFixedDiscount(50);
      setDiscountPercent(0);
      return { success: true, message: '$50 Concierge privilege granted!', discountAmount: 50 };
    }
    return { success: false, message: 'Invalid or expired invitation promo code.', discountAmount: 0 };
  };

  const removePromoCode = () => {
    setPromoCode('');
    setDiscountPercent(0);
    setFixedDiscount(0);
  };

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = Math.round((subtotal * (discountPercent / 100)) + (fixedDiscount ? Math.min(fixedDiscount, subtotal) : 0));
  // Complimentary worldwide insured shipping above $300, otherwise $25
  const shippingFee = subtotal === 0 || subtotal >= 300 ? 0 : 25;
  const total = Math.max(0, subtotal - discount + shippingFee);
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addItem,
        removeItem,
        updateQuantity,
        toggleGiftBox,
        clearCart,
        promoCode,
        applyPromoCode,
        removePromoCode,
        discount,
        subtotal,
        shippingFee,
        total,
        totalCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
