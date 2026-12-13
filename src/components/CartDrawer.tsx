import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const CartDrawer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    clearBuyNow,
    subtotal,
    discount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    freeShippingThreshold,
  } = useCart();

  // Ensure cart drawer is always closed when navigating to /checkout
  useEffect(() => {
    if (location.pathname === '/checkout') {
      setIsCartOpen(false);
    }
  }, [location.pathname, setIsCartOpen]);

  const [couponCode, setCouponCode] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ text: string; isError: boolean } | null>(null);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode) return;
    const res = applyCoupon(couponCode);
    setCouponMsg({ text: res.message, isError: !res.success });
    if (res.success) setCouponCode('');
  };

  const progressPercentage = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const finalTotal = Math.max(0, subtotal - discount);

  const handleWhatsAppCheckout = () => {
    let itemsText = '';
    cart.forEach((item, index) => {
      itemsText += `${index + 1}. *${item.name}* (${item.size}) - Qty: ${item.quantity} - ₹${(item.price * item.quantity).toLocaleString('en-IN')}\n`;
    });

    const message = `Namaste BS Nutri! 🌿\n\nI want to place an order from your website:\n\n${itemsText}\nSubtotal: ₹${subtotal.toLocaleString('en-IN')}\n${discount > 0 ? `Discount (${appliedCoupon}): -₹${discount.toLocaleString('en-IN')}\n` : ''}*Total Amount: ₹${finalTotal.toLocaleString('en-IN')}*\n\nPlease confirm availability and dispatch!`;

    window.open(`https://wa.me/919079315049?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-brand-darkest/60 backdrop-blur-sm z-50 transition-opacity"
          />

          {/* Slideover Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-brand-cream/50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="text-brand" size={20} />
                <h3 className="font-heading font-extrabold text-lg text-brand-darkest">
                  Your Basket ({cart.reduce((a, c) => a + c.quantity, 0)})
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Close Basket"
              >
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="px-5 py-3 bg-amber-50/70 border-b border-amber-100/60">
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-gray-700">
                  {remainingForFreeShipping === 0 ? (
                    <strong className="text-emerald-700">🎉 You unlocked FREE Express Shipping!</strong>
                  ) : (
                    <>
                      Add <strong className="text-brand">₹{remainingForFreeShipping.toLocaleString('en-IN')}</strong> more for FREE Express Shipping
                    </>
                  )}
                </span>
                <span className="text-gold-dark font-extrabold">{progressPercentage}%</span>
              </div>
              <div className="w-full bg-amber-200/50 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-gold to-emerald-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-brand-surface text-brand rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                    🛒
                  </div>
                  <h4 className="font-heading font-bold text-base text-gray-800 mb-1">
                    Your basket is empty
                  </h4>
                  <p className="text-xs text-gray-500 mb-6">
                    Discover our pure Vedic Bilona Ghee and cold-pressed Mustard Oil.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-6 py-2.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex gap-3.5 p-3.5 rounded-2xl bg-brand-cream/60 border border-gray-100 hover:border-gold/30 transition-all"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover border border-gray-200 bg-white shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="font-heading font-bold text-xs sm:text-sm text-brand-darkest truncate pr-2">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="text-gray-400 hover:text-red-600 transition-colors p-1"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="text-[11px] font-semibold text-gold-dark mt-0.5">
                        Pack: {item.size}
                      </div>

                      <div className="flex justify-between items-center mt-2.5">
                        {/* Stepper */}
                        <div className="flex items-center border border-gray-200 rounded-lg bg-white overflow-hidden shadow-2xs">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, -1)}
                            className="p-1 px-2 text-gray-600 hover:bg-gray-100 text-xs font-bold"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-2 text-xs font-extrabold text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, 1)}
                            className="p-1 px-2 text-gray-600 hover:bg-gray-100 text-xs font-bold"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="font-heading font-extrabold text-sm text-brand-darkest">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-gray-100 bg-white space-y-3.5 shadow-lg">
                {/* Coupon Input */}
                {!appliedCoupon ? (
                  <form onSubmit={handleApply} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Coupon (e.g. PURE10)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-xl uppercase tracking-wider focus:outline-none focus:border-brand"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-gray-800 hover:bg-brand text-white text-xs font-bold rounded-xl transition-colors shrink-0"
                    >
                      Apply
                    </button>
                  </form>
                ) : (
                  <div className="flex justify-between items-center p-2.5 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold border border-emerald-200">
                    <span>🏷️ Applied: <strong>{appliedCoupon}</strong></span>
                    <button onClick={removeCoupon} className="text-xs text-red-600 hover:underline">
                      Remove
                    </button>
                  </div>
                )}

                {couponMsg && !appliedCoupon && (
                  <p className={`text-[11px] font-semibold ${couponMsg.isError ? 'text-red-500' : 'text-emerald-700'}`}>
                    {couponMsg.text}
                  </p>
                )}

                {/* Subtotal breakdown */}
                <div className="space-y-1.5 text-xs text-gray-600 pt-1">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <strong className="text-gray-900">₹{subtotal.toLocaleString('en-IN')}</strong>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-bold">
                      <span>Promo Discount</span>
                      <span>-₹{discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-black text-brand-darkest pt-2 border-t border-gray-100">
                    <span>Total Amount</span>
                    <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2 pt-1">
                  <button
                    onClick={handleWhatsAppCheckout}
                    className="w-full py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon size={18} />
                    <span>Instant 1-Click WhatsApp Order</span>
                  </button>

                  <button
                    onClick={() => {
                      clearBuyNow();
                      setIsCartOpen(false);
                      if (!user) {
                        navigate('/login?redirect=/checkout');
                      } else {
                        navigate('/checkout');
                      }
                    }}
                    className="w-full py-3 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Proceed to Standard Checkout</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
