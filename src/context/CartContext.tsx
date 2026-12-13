import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ProductVariant, CartItem } from '../types';
import { getStoreConfig, getStoredCoupons } from '../utils/storeAutomation';
import { useAuth } from './AuthContext';

interface CartContextType {
  cart: CartItem[];
  buyNowItem: CartItem | null;
  addToCart: (product: Product, variant: ProductVariant, quantity?: number, openDrawer?: boolean) => void;
  startBuyNow: (product: Product, variant: ProductVariant, quantity?: number) => void;
  clearBuyNow: () => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  totalItems: number;
  subtotal: number;
  discount: number;
  discountPercent: number;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  freeShippingThreshold: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, openAuthModal } = useAuth();
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('bs_nutri_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [freeShippingThreshold, setFreeShippingThreshold] = useState<number>(
    () => getStoreConfig().freeShippingThreshold
  );

  useEffect(() => {
    const syncConfig = () => {
      setFreeShippingThreshold(getStoreConfig().freeShippingThreshold);
    };
    window.addEventListener('bs_nutri_config_updated', syncConfig);
    window.addEventListener('storage', syncConfig);
    return () => {
      window.removeEventListener('bs_nutri_config_updated', syncConfig);
      window.removeEventListener('storage', syncConfig);
    };
  }, []);

  // Direct 1-Click Buy Now state (Bypasses cart, does not open cart drawer)
  const [buyNowItem, setBuyNowItem] = useState<CartItem | null>(() => {
    try {
      const saved = sessionStorage.getItem('bs_nutri_buynow');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleSetCartOpen = (open: boolean) => {
    if (open && !user) {
      openAuthModal('login');
      return;
    }
    setIsCartOpen(open);
  };

  const startBuyNow = (product: Product, variant: ProductVariant, quantity: number = 1) => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    const item: CartItem = {
      cartItemId: `buynow-${product.id}-${variant.id}`,
      productId: product.id,
      name: product.shortName,
      size: variant.size,
      price: variant.price,
      image: product.image,
      quantity
    };
    setBuyNowItem(item);
    try {
      sessionStorage.setItem('bs_nutri_buynow', JSON.stringify(item));
    } catch (e) {
      console.warn(e);
    }
    // Explicitly keep cart drawer closed
    setIsCartOpen(false);
  };

  const clearBuyNow = () => {
    setBuyNowItem(null);
    try {
      sessionStorage.removeItem('bs_nutri_buynow');
    } catch (e) {
      console.warn(e);
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('bs_nutri_cart', JSON.stringify(cart));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }, [cart]);

  const addToCart = (product: Product, variant: ProductVariant, quantity: number = 1, openDrawer: boolean = true) => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    const cartItemId = `${product.id}-${variant.id}`;
    setCart(prev => {
      const existing = prev.find(item => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map(item =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          productId: product.id,
          name: product.shortName,
          size: variant.size,
          price: variant.price,
          image: product.image,
          quantity
        }
      ];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setDiscountPercent(0);
  };

  const applyCoupon = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    const coupons = getStoredCoupons();
    const matched = coupons.find((c) => c.isActive && c.code.toUpperCase() === trimmed);
    if (matched) {
      setDiscountPercent(matched.discountPercent / 100);
      setAppliedCoupon(`${matched.code} (${matched.discountPercent}% OFF)`);
      return {
        success: true,
        message: `🎉 ${matched.discountPercent}% Discount (${matched.code}) applied successfully!`
      };
    }
    return { success: false, message: '❌ Invalid or inactive promo code. Try "PURE10"' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setDiscountPercent(0);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = Math.round(subtotal * discountPercent);

  return (
    <CartContext.Provider
      value={{
        cart,
        buyNowItem,
        addToCart,
        startBuyNow,
        clearBuyNow,
        updateQuantity,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen: handleSetCartOpen,
        totalItems,
        subtotal,
        discount,
        discountPercent,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        freeShippingThreshold
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
