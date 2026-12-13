import React, { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, CreditCard, Truck, ArrowRight, CheckCircle2, User, LogIn, Navigation, Loader2, MapPin, AlertTriangle } from 'lucide-react';
import { PaymentGatewayModal } from '../components/PaymentGatewayModal';
import { getStoredProducts } from '../data/products';
import confetti from 'canvas-confetti';
import { getCurrentPositionAndAddress } from '../utils/geolocation';
import { api } from '../services/api';
import {
  getStoreConfig,
  getProductPaymentOptions,
  getAutomationRules,
  assignCourierAndAwb,
  getStoredOrders,
  saveStoredOrders,
  appendAutomationLog
} from '../utils/storeAutomation';

interface PlacedOrderInfo {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  items: { name: string; size: string; quantity: number; price: number }[];
  totalAmount: number;
  paymentMethod: string;
  isPaidOnline?: boolean;
}

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    buyNowItem,
    clearBuyNow,
    discountPercent,
    appliedCoupon,
    applyCoupon,
    clearCart,
    freeShippingThreshold
  } = useCart();
  const { user, openAuthModal, openPhoneModal, addAddress, updateProfile } = useAuth();

  // Buy Now vs Standard Cart checkout differentiation
  const isBuyNow = Boolean(buyNowItem);
  const checkoutItems = isBuyNow && buyNowItem ? [buyNowItem] : cart;

  // Redirect to login if user is not authenticated
  useEffect(() => {
    if (!user) {
      navigate('/login?redirect=/checkout', { replace: true });
    }
  }, [user, navigate]);

  const [shippingData, setShippingData] = useState({
    name: user?.name || '',
    phone: user?.phone?.replace(/\D/g, '') || '',
    email: user?.email || '',
    address: user?.address?.line1 || '',
    city: user?.address?.city || '',
    state: user?.address?.state || 'Rajasthan',
    pincode: user?.address?.pincode || '',
    paymentMethod: 'online'
  });

  useEffect(() => {
    if (user) {
      setShippingData(prev => ({
        ...prev,
        name: user.name || prev.name,
        phone: user.phone?.replace(/\D/g, '') || prev.phone,
        email: user.email || prev.email,
        address: user.address?.line1 || prev.address,
        city: user.address?.city || prev.city,
        pincode: user.address?.pincode || prev.pincode
      }));
    }
  }, [user]);

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ text: string; isError: boolean } | null>(null);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrderInfo | null>(null);
  const [isGatewayModalOpen, setIsGatewayModalOpen] = useState(false);
  const [paymentIssue, setPaymentIssue] = useState<string | null>(null);

  const storeConfig = getStoreConfig();
  const catalogProducts = getStoredProducts();
  const itemPaymentRules = checkoutItems.map((item) => {
    const prod = catalogProducts.find((p) => p.id === item.productId);
    return getProductPaymentOptions(prod, storeConfig);
  });
  const isCodAllowed = itemPaymentRules.length > 0 && itemPaymentRules.every((r) => r.cod);
  const isOnlineAllowed = itemPaymentRules.length > 0 && itemPaymentRules.every((r) => r.online);

  useEffect(() => {
    setShippingData((prev) => {
      if (prev.paymentMethod === 'cod' && !isCodAllowed) {
        return { ...prev, paymentMethod: 'online' };
      }
      if (prev.paymentMethod !== 'cod' && prev.paymentMethod !== 'online') {
        return { ...prev, paymentMethod: 'online' };
      }
      return prev;
    });
  }, [isCodAllowed]);

  // Geolocation states
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [locationSuccess, setLocationSuccess] = useState(false);

  const handleDetectLocation = async () => {
    setIsDetectingLocation(true);
    setLocationError(null);
    setLocationSuccess(false);

    try {
      const detected = await getCurrentPositionAndAddress();
      setShippingData(prev => ({
        ...prev,
        address: detected.line1 || prev.address,
        city: detected.city || prev.city,
        state: detected.state || prev.state,
        pincode: detected.pincode || prev.pincode
      }));
      setLocationSuccess(true);
      setTimeout(() => setLocationSuccess(false), 5000);
    } catch (err: any) {
      setLocationError(err.message || 'Could not fetch your location.');
    } finally {
      setIsDetectingLocation(false);
    }
  };

  const subtotal = checkoutItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = Math.round(subtotal * (discountPercent || 0));
  const shippingCost = subtotal >= freeShippingThreshold ? 0 : storeConfig.shippingFee;
  const grandTotal = Math.max(0, subtotal - discount) + shippingCost;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponMsg({ text: res.message, isError: !res.success });
    if (res.success) setCouponInput('');
  };

  const finalizeOrder = (paymentMethodLabel: string, isPaidOnline: boolean) => {
    const generatedOrderId = `BSN-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    const orderInfo: PlacedOrderInfo = {
      orderId: generatedOrderId,
      customerName: shippingData.name,
      phone: shippingData.phone,
      address: shippingData.address,
      city: shippingData.city,
      pincode: shippingData.pincode,
      items: checkoutItems.map(i => ({ name: i.name, size: i.size, quantity: i.quantity, price: i.price })),
      totalAmount: grandTotal,
      paymentMethod: paymentMethodLabel,
      isPaidOnline
    };

    // Persist real order into backend DB & orders history with automated courier/status
    try {
      const rules = getAutomationRules();
      const assigned = rules.autoAssignCourierByCity
        ? assignCourierAndAwb(shippingData.city, storeConfig.defaultCourier)
        : { courier: storeConfig.defaultCourier, trackingNo: `BD-${Math.floor(100000000 + Math.random() * 900000000)}` };

      const isPrepaidConfirmed = rules.autoConfirmOnlineOrders && isPaidOnline;
      const todayStr = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });

      const newOrderPayload = {
        id: generatedOrderId,
        orderNumber: generatedOrderId,
        date: todayStr,
        customerName: shippingData.name,
        phone: shippingData.phone,
        address: shippingData.address,
        city: shippingData.city,
        pincode: shippingData.pincode,
        paymentMethod: paymentMethodLabel,
        items: checkoutItems.map(i => `${i.name} (${i.size}) × ${i.quantity}`).join(', '),
        total: grandTotal,
        status: 'processing' as const,
        statusText: isPaidOnline ? 'Paid • Auto-Confirmed' : isPrepaidConfirmed ? 'Auto-Confirmed • Ready to Pack' : 'Processing',
        eta: 'Dispatch within 24 hours',
        courier: assigned.courier,
        trackingNo: assigned.trackingNo,
        createdAt: Date.now()
      };

      api.createOrder(newOrderPayload);

      const ordersList = getStoredOrders();
      const updatedOrders = [
        {
          ...newOrderPayload,
          productId: checkoutItems[0]?.productId || 'ghee',
          variantIndex: 0
        },
        ...ordersList
      ];
      saveStoredOrders(updatedOrders as any);

      appendAutomationLog(
        `New Order #${generatedOrderId}`,
        `${paymentMethodLabel} • ${assigned.courier} (${assigned.trackingNo})`,
        'order'
      );
    } catch (err) {
      console.error('Failed to save order:', err);
    }

    // Automatically save address to user's saved addresses if not already saved
    if (user) {
      const isAlreadySaved = user.addresses?.some(a => a.line1.trim() === shippingData.address.trim());
      if (!isAlreadySaved) {
        addAddress({
          tag: 'Home',
          recipientName: shippingData.name,
          phone: shippingData.phone,
          line1: shippingData.address,
          city: shippingData.city,
          state: shippingData.state,
          pincode: shippingData.pincode,
          isDefault: true
        });
      }
      if (!user.phone && shippingData.phone) {
        updateProfile({ phone: shippingData.phone });
      }
    }

    setPlacedOrder(orderInfo);
    confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
    if (isBuyNow) {
      clearBuyNow();
    } else {
      clearCart();
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutItems.length === 0) return;
    setPaymentIssue(null);

    if (shippingData.paymentMethod === 'cod') {
      if (!isCodAllowed) return;
      finalizeOrder('Cash on Delivery (COD)', false);
      return;
    }

    if (!isOnlineAllowed) return;
    setIsGatewayModalOpen(true);
  };

  // 1. Success Screen if Order Placed
  if (placedOrder) {
    return (
      <div className="bg-transparent min-h-screen pb-24 pt-10 relative">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-4xl p-6 sm:p-10 border border-gray-200 shadow-xl text-left">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              🎉
            </div>
            <h1 className="font-heading font-black text-2xl sm:text-3xl text-brand-darkest text-center mb-1">
              Order Placed Successfully!
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 text-center mb-6">
              Thank you, <strong>{placedOrder.customerName}</strong>. Your pure Vedic wellness parcel is being packed with care.
            </p>

            <div className="flex justify-center mb-4">
              {placedOrder.isPaidOnline ? (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  <span>Payment Verified ({placedOrder.paymentMethod})</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold">
                  <CheckCircle2 size={15} className="text-amber-600" />
                  <span>Confirmed ({placedOrder.paymentMethod})</span>
                </span>
              )}
            </div>

            <div className="p-4 bg-brand-surface rounded-2xl text-xs text-brand font-semibold mb-6 space-y-1.5 border border-brand/20">
              <div className="flex justify-between items-center">
                <span>📦 <strong>Order Reference:</strong></span>
                <span className="font-mono bg-white px-2 py-0.5 rounded border text-brand-darkest font-bold">{placedOrder.orderId}</span>
              </div>
              <div>📍 <strong>Shipping to:</strong> {placedOrder.address}, {placedOrder.city} ({placedOrder.pincode})</div>
              <div>📱 <strong>Contact Phone:</strong> {placedOrder.phone}</div>
              <div>💰 <strong>Total Amount:</strong> ₹{placedOrder.totalAmount.toLocaleString('en-IN')}</div>
              <div>🚚 <strong>Estimated Dispatch:</strong> Within 24 hours via Express Courier</div>
            </div>

            {/* Purchased Items List */}
            <div className="mb-6">
              <h4 className="font-heading font-bold text-xs text-gray-800 uppercase tracking-wider mb-2">
                Purchased Items ({placedOrder.items.length})
              </h4>
              <div className="divide-y divide-gray-100 bg-gray-50 rounded-2xl p-3 text-xs">
                {placedOrder.items.map((item, idx) => (
                  <div key={idx} className="py-2 flex justify-between items-center">
                    <span className="font-semibold text-gray-800">{item.name} ({item.size}) × {item.quantity}</span>
                    <span className="font-bold text-brand">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link
                to={`/track-order?id=${encodeURIComponent(placedOrder.orderId)}`}
                className="px-6 py-3.5 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs transition-colors shadow-md text-center"
              >
                Track Live Order
              </Link>
              <Link
                to="/shop"
                className="px-6 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-xl text-xs transition-colors text-center"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Auth Protection Screen (if not logged in)
  if (!user) {
    return (
      <div className="bg-transparent min-h-screen pb-24 pt-12 relative">
        <Breadcrumbs items={[{ label: 'Checkout & Delivery' }]} />
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl p-8 border border-amber-200/90 shadow-card-lux">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 text-gold-dark flex items-center justify-center mx-auto mb-4 text-3xl shadow-xs">
              🔒
            </div>
            <h2 className="font-heading font-black text-xl sm:text-2xl text-brand-darkest mb-2">
              Sign In to Place Order
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed font-medium">
              Please sign in with your mobile number or email to confirm delivery addresses, apply discounts, and complete your order.
            </p>
            <div className="space-y-3">
              <Link
                to="/login?redirect=/checkout"
                className="w-full py-3.5 bg-brand hover:bg-brand-dark text-white font-extrabold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogIn size={16} />
                <span>Login or Sign Up to Continue</span>
              </Link>
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="w-full py-3 bg-amber-50 hover:bg-amber-100 text-gold-dark font-extrabold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Quick Mobile OTP Login
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Empty Checkout Screen
  if (checkoutItems.length === 0) {
    return (
      <div className="bg-transparent min-h-screen pb-24 pt-12 relative">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="bg-white rounded-4xl p-8 border border-gray-200 shadow-sm">
            <div className="text-4xl mb-4">🛒</div>
            <h2 className="font-heading font-bold text-xl text-brand-darkest mb-2">
              Your Checkout is Empty
            </h2>
            <p className="text-xs text-gray-500 mb-6">
              Please select products or add items to your basket before proceeding to checkout.
            </p>
            <Link
              to="/shop"
              className="inline-block px-6 py-3 bg-brand hover:bg-brand-light text-white font-bold rounded-xl text-xs shadow-md transition-colors"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 4. Main Checkout Form
  return (
    <div className="bg-transparent min-h-screen pb-24 relative">
      <Breadcrumbs items={[{ label: 'Checkout & Delivery' }]} />

      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-8">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-brand-darkest">
            Secure Delivery & Checkout
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Enter your shipping details below to confirm dispatch.
          </p>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Delivery Address */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-heading font-extrabold text-lg text-brand-darkest flex items-center gap-2">
                  <Truck size={20} className="text-brand" />
                  <span>1. Shipping &amp; Contact Information</span>
                </h3>

                {user && (
                  <Link to="/profile" className="text-xs text-[#00584B] font-bold hover:underline">
                    Manage Addresses →
                  </Link>
                )}
              </div>

              {/* Saved Addresses Picker (if logged in and has addresses) */}
              {user && user.addresses && user.addresses.length > 0 && (
                <div className="mb-5 pb-5 border-b border-gray-100">
                  <label className="block text-xs font-bold text-gray-700 mb-2.5">
                    Select Delivery Address ({user.addresses.length} Saved)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {user.addresses.map((addr) => {
                      const isSelected = shippingData.address === addr.line1 && shippingData.pincode === addr.pincode;
                      return (
                        <div
                          key={addr.id}
                          onClick={() => {
                            setShippingData(prev => ({
                              ...prev,
                              name: addr.recipientName || user.name,
                              phone: addr.phone?.replace(/\D/g, '') || prev.phone,
                              address: addr.line1,
                              city: addr.city,
                              state: addr.state,
                              pincode: addr.pincode
                            }));
                          }}
                          className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                            isSelected
                              ? 'border-[#00584B] bg-emerald-50/60 shadow-xs'
                              : 'border-gray-200 hover:border-amber-300 bg-white'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-1 mb-1.5">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-gray-100 text-gray-700">
                                {addr.tag}
                              </span>
                              {addr.isDefault && (
                                <span className="text-[9px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded-full">
                                  Default ★
                                </span>
                              )}
                            </div>
                            <span className="font-bold text-xs text-gray-900 block truncate">
                              {addr.recipientName}
                            </span>
                            <span className="text-[11px] text-gray-600 block line-clamp-2 mt-0.5">
                              {addr.line1}, {addr.city} - {addr.pincode}
                            </span>
                          </div>
                          <span className={`text-[10px] font-bold mt-2 ${isSelected ? 'text-[#00584B]' : 'text-gray-400'}`}>
                            {isSelected ? '✓ Selected for Delivery' : 'Tap to Select'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Sharma"
                      value={shippingData.name}
                      onChange={(e) => setShippingData({ ...shippingData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block font-bold text-gray-700">Phone / WhatsApp Number *</label>
                      {user?.isPhoneVerified ? (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          ✓ Verified
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={openPhoneModal}
                          className="text-[11px] font-bold text-[#00584B] hover:underline cursor-pointer flex items-center gap-1"
                        >
                          <span>⚡ Verify via OTP</span>
                        </button>
                      )}
                    </div>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={shippingData.phone}
                      onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. yourname@gmail.com"
                    value={shippingData.email}
                    onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label className="block font-bold text-gray-700">Street Address / House No. *</label>
                    <button
                      type="button"
                      onClick={handleDetectLocation}
                      disabled={isDetectingLocation}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00584B] hover:text-[#00483E] bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-xl transition-all shadow-2xs cursor-pointer active:scale-95 disabled:opacity-50"
                      title="Auto-fill address using your current GPS location"
                    >
                      {isDetectingLocation ? (
                        <>
                          <Loader2 size={13} className="animate-spin text-[#00584B]" />
                          <span>Detecting GPS Location...</span>
                        </>
                      ) : (
                        <>
                          <Navigation size={13} className="text-[#00584B]" />
                          <span>📍 Use My Current Location</span>
                        </>
                      )}
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="House / Flat No., Street, Landmark"
                    value={shippingData.address}
                    onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand"
                  />
                  {locationError && (
                    <p className="text-[11px] text-rose-600 font-medium mt-1 flex items-center gap-1">
                      <span>⚠️ {locationError}</span>
                    </p>
                  )}
                  {locationSuccess && (
                    <p className="text-[11px] text-emerald-700 font-medium mt-1 flex items-center gap-1">
                      <span>✓ GPS Location detected and filled successfully!</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">City *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jaipur"
                      value={shippingData.city}
                      onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">State *</label>
                    <input
                      type="text"
                      required
                      placeholder="State"
                      value={shippingData.state}
                      onChange={(e) => setShippingData({ ...shippingData, state: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">Pincode *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 302001"
                      value={shippingData.pincode}
                      onChange={(e) => setShippingData({ ...shippingData, pincode: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-brand-cream border border-gray-300 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="font-heading font-extrabold text-lg text-brand-darkest flex items-center gap-2">
                  <CreditCard size={20} className="text-brand" />
                  <span>2. Payment Method</span>
                </h3>
                <div className="flex items-center gap-1.5 text-[11px] font-bold">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border ${
                      isCodAllowed
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-gray-100 text-gray-400 border-gray-200'
                    }`}
                  >
                    {isCodAllowed ? '💵 COD Available' : 'COD Unavailable'}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full border ${
                      isOnlineAllowed
                        ? 'bg-emerald-50 text-[#00584B] border-emerald-200'
                        : 'bg-gray-100 text-gray-400 border-gray-200'
                    }`}
                  >
                    {isOnlineAllowed ? '💳 Online Pay Available' : 'Online Unavailable'}
                  </span>
                </div>
              </div>

              {paymentIssue && (
                <div className="mb-4 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
                  <AlertTriangle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <span className="font-heading font-black block">Payment Issue — Order Not Completed</span>
                    <span className="text-[11px] text-rose-700 block mt-0.5">{paymentIssue}</span>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {/* 1. Online Payment Gateway */}
                <label
                  className={`flex items-center gap-3 p-4 border rounded-2xl transition-all ${
                    !isOnlineAllowed
                      ? 'opacity-50 cursor-not-allowed border-gray-200 bg-gray-50'
                      : shippingData.paymentMethod === 'online'
                      ? 'cursor-pointer border-brand bg-emerald-50/40 ring-1 ring-brand/20'
                      : 'cursor-pointer border-gray-200 bg-white hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="online"
                    disabled={!isOnlineAllowed}
                    checked={shippingData.paymentMethod === 'online'}
                    onChange={() => setShippingData({ ...shippingData, paymentMethod: 'online' })}
                    className="text-brand focus:ring-brand"
                  />
                  <div className="flex-1">
                    <span className="font-heading font-bold text-xs sm:text-sm text-gray-900 flex items-center justify-between gap-2">
                      <span>💳 Online Payment Gateway (UPI / Cards / Netbanking)</span>
                      {isOnlineAllowed && (
                        <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                          Instant Confirm
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] text-gray-500 block mt-0.5">
                      {isOnlineAllowed
                        ? 'Pay securely via GPay, PhonePe, Paytm, Credit/Debit Card or Netbanking.'
                        : 'Disabled for one or more products in your order.'}
                    </span>
                  </div>
                </label>

                {/* 2. Cash on Delivery (COD) */}
                <label
                  className={`flex items-center gap-3 p-4 border rounded-2xl transition-all ${
                    !isCodAllowed
                      ? 'opacity-50 cursor-not-allowed border-gray-200 bg-gray-50'
                      : shippingData.paymentMethod === 'cod'
                      ? 'cursor-pointer border-amber-500 bg-amber-50/50 ring-1 ring-amber-400/30'
                      : 'cursor-pointer border-gray-200 bg-white hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    disabled={!isCodAllowed}
                    checked={shippingData.paymentMethod === 'cod'}
                    onChange={() => {
                      setPaymentIssue(null);
                      setShippingData({ ...shippingData, paymentMethod: 'cod' });
                    }}
                    className="text-amber-600 focus:ring-amber-500"
                  />
                  <div className="flex-1">
                    <span className="font-heading font-bold text-xs sm:text-sm text-gray-900 flex items-center justify-between gap-2">
                      <span>💵 Cash on Delivery (COD)</span>
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded ${
                          isCodAllowed ? 'bg-amber-100 text-amber-900' : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        {isCodAllowed ? 'Pay at Doorstep' : 'Online Only Item'}
                      </span>
                    </span>
                    <span className="text-[11px] text-gray-500 block mt-0.5">
                      {isCodAllowed
                        ? 'Pay in cash or UPI scan when our courier delivers your parcel.'
                        : 'Cash on Delivery is disabled for one or more selected products.'}
                    </span>
                  </div>
                </label>

              </div>
            </div>
          </div>

          {/* Right Summary (Sticky on Desktop) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-card-lux lg:sticky lg:top-24 space-y-6">
              <div className="pb-3 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-brand-darkest">
                    Order Summary ({checkoutItems.length} {checkoutItems.length === 1 ? 'item' : 'items'})
                  </h3>
                  {isBuyNow && (
                    <span className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      ⚡ Direct Buy Order (Basket Unchanged)
                    </span>
                  )}
                </div>
                {isBuyNow && cart.length > 0 && (
                  <button
                    type="button"
                    onClick={() => clearBuyNow()}
                    className="text-[11px] text-brand hover:underline font-semibold cursor-pointer"
                  >
                    Switch to Cart ({cart.length})
                  </button>
                )}
              </div>

              {/* Items */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {checkoutItems.map((item) => (
                  <div key={item.cartItemId} className="flex gap-3 items-center text-xs">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover bg-amber-50" />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-bold text-gray-800 truncate">{item.name}</h5>
                      <span className="text-gray-500">Pack: {item.size} × {item.quantity}</span>
                    </div>
                    <span className="font-bold text-brand">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Coupon Form */}
              <div className="pt-2 border-t border-gray-100">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo Code (PURE10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs border border-gray-300 rounded-xl uppercase tracking-wider focus:outline-none focus:border-brand"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 bg-gray-800 text-white text-xs font-bold rounded-xl"
                  >
                    Apply
                  </button>
                </div>
                {couponMsg && (
                  <div className={`text-[11px] font-semibold mt-1.5 ${couponMsg.isError ? 'text-red-600' : 'text-emerald-700'}`}>
                    {couponMsg.text}
                  </div>
                )}
              </div>

              {/* Totals Breakdown */}
              <div className="space-y-2 text-xs text-gray-600 pt-3 border-t border-gray-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <strong className="text-gray-900">₹{subtotal.toLocaleString('en-IN')}</strong>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Coupon Discount</span>
                    <span>-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping Charges</span>
                  <strong className="text-emerald-700">{shippingCost === 0 ? 'FREE (Express)' : `₹${shippingCost}`}</strong>
                </div>
                <div className="flex justify-between text-base font-black text-brand-darkest pt-3 border-t border-gray-200">
                  <span>Total Amount Payable:</span>
                  <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-brand to-brand-dark hover:from-brand-light hover:to-brand text-white font-bold rounded-2xl text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {shippingData.paymentMethod === 'online'
                    ? `Pay ₹${grandTotal.toLocaleString('en-IN')} via Gateway`
                    : 'Confirm & Place Order'}
                </span>
                <ArrowRight size={18} />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 text-center">
                <ShieldCheck size={14} className="text-emerald-600" />
                <span>100% Genuine Heritage Guarantee</span>
              </div>
            </div>
          </div>
        </form>
      </div>

      <PaymentGatewayModal
        isOpen={isGatewayModalOpen}
        amount={grandTotal}
        customerName={shippingData.name || user?.name || 'Customer'}
        customerPhone={shippingData.phone || user?.phone || ''}
        customerEmail={shippingData.email || user?.email}
        gatewayConfig={storeConfig.paymentGateway}
        onSuccess={({ methodLabel }) => {
          setPaymentIssue(null);
          setIsGatewayModalOpen(false);
          finalizeOrder(methodLabel, true);
        }}
        onPaymentIssue={(reason) => {
          setPaymentIssue(reason);
        }}
        onClose={() => setIsGatewayModalOpen(false)}
      />
    </div>
  );
};
