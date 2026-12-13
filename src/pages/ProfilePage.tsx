import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from 'react-router-dom';
import {
  User,
  Package,
  MapPin,
  ShieldCheck,
  Award,
  Truck,
  Edit3,
  ArrowRight,
  LogOut,
  LogIn,
  Sparkles,
  CheckCircle2,
  Clock,
  ChevronRight,
  Phone,
  Mail,
  Home,
  Building,
  Navigation,
  Gift,
  Tag,
  ShoppingBag,
  ExternalLink,
  Plus
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { TrackingModal, TrackingOrderData } from '../components/TrackingModal';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { productsData } from '../data/products';
import confetti from 'canvas-confetti';
import { getStoredOrders } from '../utils/storeAutomation';

export const ProfilePage: React.FC = () => {
  const { user, logout, openAuthModal, openPhoneModal, updateProfile } = useAuth();
  const { addToCart } = useCart();
  
  // Real orders loaded from localStorage (excluding legacy demo order)
  const [orders, setOrders] = useState<any[]>(() => getStoredOrders());

  // Active live order (if any in processing/in_transit)
  const activeOrderData: TrackingOrderData | null = orders.length > 0 ? {
    orderNumber: orders[0].orderNumber,
    items: orders[0].items,
    date: orders[0].date,
    total: orders[0].total,
    status: orders[0].status || 'processing',
    statusText: orders[0].statusText || 'Processing',
    eta: orders[0].eta || 'Estimated delivery in 2-3 business days',
    courier: orders[0].courier || 'BlueDart Express',
    trackingNo: orders[0].trackingNo || 'BD-PENDING'
  } : null;

  // Profile basic info edit state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');

  const [selectedTrackingOrder, setSelectedTrackingOrder] = useState<TrackingOrderData | null>(null);
  const [copiedCoupon, setCopiedCoupon] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  if (!user) {
    return (
      <div className="bg-[#FAF7F0] min-h-screen pb-24 font-sans">
        <Breadcrumbs items={[{ label: 'My Account' }]} />
        <div className="max-w-md mx-auto px-4 pt-12 text-center">
          <div className="bg-white rounded-3xl p-8 border border-amber-200/80 shadow-xl">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-100 to-emerald-50 border-2 border-[#00584B]/20 flex items-center justify-center text-[#00584B] mx-auto mb-5 shadow-sm">
              <User size={38} />
            </div>
            <h2 className="font-serif font-black text-2xl text-[#00382B]">
              My Account
            </h2>
            <p className="text-xs text-gray-600 mt-2 mb-7 leading-relaxed font-medium">
              Sign in to view your orders, live tracking, member savings, and saved delivery addresses.
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => openAuthModal('login')}
                className="w-full py-3.5 bg-[#00584B] hover:bg-[#00483E] text-white font-bold rounded-2xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                <LogIn size={16} />
                <span>Log In with Mobile OTP</span>
              </button>
              <button
                onClick={() => openAuthModal('signup')}
                className="w-full py-3 bg-amber-50 hover:bg-amber-100 text-[#00584B] font-bold rounded-2xl text-xs sm:text-sm border border-amber-200/80 transition-colors cursor-pointer"
              >
                Create New Account
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleSaveProfile = () => {
    updateProfile({
      name: editName,
      email: editEmail,
    });
    setIsEditingProfile(false);
    showToast('Profile details updated successfully!');
  };

  const handleReorder = (product: typeof productsData[0]) => {
    if (product && product.variants[0]) {
      addToCart(product, product.variants[0], 1, true);
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.85 } });
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(null), 2500);
  };

  const defaultAddr = user.addresses?.find(a => a.isDefault) || user.addresses?.[0];

  return (
    <div className="bg-transparent min-h-screen pb-24 font-sans text-gray-900 relative">
      <Breadcrumbs items={[{ label: 'My Account' }]} />

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed top-20 right-5 z-50 bg-[#00382B] text-amber-200 px-5 py-3 rounded-2xl shadow-xl border border-amber-400/40 flex items-center gap-2.5 text-xs font-bold animate-bounce">
          <CheckCircle2 size={16} className="text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6">
        
        {/* 1. LUXURY ROYAL PROFILE BANNER (Expansive Full-Width Hero) */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#00382B] via-[#004D3F] to-[#00584B] text-white p-6 sm:p-8 lg:p-10 shadow-xl border border-amber-400/30 mb-8">
          <div className="pointer-events-none absolute -top-16 -right-16 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 w-80 h-80 bg-emerald-300/15 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6 lg:gap-10">
            
            {/* User Identity Info */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left flex-1">
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full bg-gradient-to-br from-[#F5E5C9] to-amber-200 p-1.5 shadow-lg overflow-hidden">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <div className="w-full h-full rounded-full bg-[#00382B] flex items-center justify-center text-[#F5E5C9]">
                      <User size={44} className="sm:w-14 sm:h-14" />
                    </div>
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-amber-400 text-[#00382B] p-1.5 rounded-full shadow-md" title="Verified Customer">
                  <ShieldCheck size={16} className="stroke-[2.5]" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <h1 className="font-serif font-black text-2xl sm:text-3xl text-white">
                    {user.name}
                  </h1>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 text-xs font-bold uppercase tracking-wider">
                    <CheckCircle2 size={12} /> Verified Customer
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 text-xs sm:text-sm text-emerald-100/90 font-medium pt-0.5">
                  {user.phone ? (
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1.5"><Phone size={14} className="text-amber-300" /> {user.phone}</span>
                      {user.isPhoneVerified ? (
                        <span className="text-[10px] font-bold text-emerald-300 bg-emerald-900/60 px-1.5 py-0.5 rounded border border-emerald-400/30">
                          ✓ Verified
                        </span>
                      ) : (
                        <button
                          onClick={openPhoneModal}
                          className="text-[10px] font-bold text-amber-300 hover:text-amber-100 underline cursor-pointer"
                        >
                          Verify OTP
                        </button>
                      )}
                    </div>
                  ) : (
                    <button
                      onClick={openPhoneModal}
                      className="flex items-center gap-1.5 text-amber-300 hover:text-amber-200 hover:underline cursor-pointer"
                    >
                      <Phone size={14} /> Add &amp; Verify Mobile Number
                    </button>
                  )}
                  <span className="text-emerald-300/40">•</span>
                  <span className="flex items-center gap-1.5"><Mail size={14} className="text-amber-300" /> {user.email}</span>
                  <span className="text-emerald-300/40 hidden md:inline">•</span>
                  <Link to="/addresses" className="hidden md:flex items-center gap-1.5 text-amber-200/90 hover:underline font-medium">
                    <MapPin size={14} className="text-amber-300" /> {user.addresses?.length || 0} Saved Addresses
                  </Link>
                </div>

                <p className="text-xs text-amber-100/80 font-medium pt-1 max-w-2xl leading-relaxed">
                  Welcome to your BS Nutri personal dashboard. Manage live orders, reorder fresh bilona ghee &amp; cold-pressed oils, and update your delivery locations.
                </p>
              </div>
            </div>

            {/* Quick Action Top Buttons */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/orders"
                className="px-5 sm:px-6 py-3 bg-[#F5E5C9] hover:bg-[#faeac0] text-[#00382B] text-xs sm:text-sm font-serif font-extrabold rounded-full shadow-md transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
              >
                <Package size={16} />
                <span>My Orders ({orders.length})</span>
              </Link>

              <button
                onClick={logout}
                className="px-4 py-3 bg-white/10 hover:bg-white/20 text-rose-200 text-xs font-bold rounded-full border border-white/15 transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
                title="Sign Out"
              >
                <LogOut size={15} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>

          {/* Quick Stats Bar inside Hero (Widescreen 4-Column Layout) */}
          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
            <Link to="/orders" className="bg-white/10 hover:bg-white/15 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 transition-colors block">
              <span className="text-xs text-emerald-200 font-medium block">Orders Placed 📦</span>
              <span className="font-serif font-black text-lg sm:text-xl text-amber-300 mt-0.5 block">{orders.length} Orders</span>
              <span className="text-[10px] text-emerald-200/80 mt-0.5 block">{orders.length > 0 ? 'Verified Deliveries' : 'Start Shopping →'}</span>
            </Link>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10">
              <span className="text-xs text-emerald-200 font-medium block">Total Saved 🏷️</span>
              <span className="font-serif font-black text-lg sm:text-xl text-white mt-0.5 block">
                {orders.length > 0 ? 'Active Offers' : '₹0'}
              </span>
              <span className="text-[10px] text-emerald-200/80 mt-0.5 block">Coupons &amp; Prepaid Discounts</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10">
              <span className="text-xs text-emerald-200 font-medium block">Delivery Status 🚚</span>
              <span className="font-serif font-black text-lg sm:text-xl text-emerald-300 mt-0.5 block">
                {activeOrderData ? '1 In Transit' : 'No Active Shipments'}
              </span>
              <span className="text-[10px] text-emerald-200/80 mt-0.5 block">BlueDart Express Air</span>
            </div>
            <Link to="/addresses" className="bg-white/10 hover:bg-white/15 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 transition-colors block">
              <span className="text-xs text-emerald-200 font-medium block">Saved Addresses 📍</span>
              <span className="font-serif font-black text-lg sm:text-xl text-amber-200 mt-0.5 block">{user.addresses?.length || 0} Locations</span>
              <span className="text-[10px] text-emerald-200/80 mt-0.5 block">Manage Addresses →</span>
            </Link>
          </div>
        </div>

        {/* 2. DEDICATED 4 QUICK NAVIGATION TILES */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <Link
            to="/orders"
            className="p-5 bg-white rounded-3xl border border-amber-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col items-center text-center gap-2.5 group active:scale-95"
          >
            <div className="w-13 h-13 rounded-2xl bg-amber-50 border border-amber-200 text-[#B07B37] flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
              <Package size={24} />
            </div>
            <div>
              <span className="font-serif font-bold text-sm sm:text-base text-[#00382B] block">
                Order History
              </span>
              <span className="text-xs text-gray-500 font-medium">
                {orders.length} Order{orders.length === 1 ? '' : 's'} Placed • Live Tracking
              </span>
            </div>
          </Link>

          <Link
            to="/addresses"
            className="p-5 bg-white rounded-3xl border border-amber-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col items-center text-center gap-2.5 group active:scale-95"
          >
            <div className="w-13 h-13 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#00584B] flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
              <MapPin size={24} />
            </div>
            <div>
              <span className="font-serif font-bold text-sm sm:text-base text-[#00382B] block">
                Saved Addresses
              </span>
              <span className="text-xs text-gray-500 font-medium">{user.addresses?.length || 0} Saved • Manage &amp; Set Default</span>
            </div>
          </Link>

          <Link
            to="/recipes"
            className="p-5 bg-white rounded-3xl border border-amber-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col items-center text-center gap-2.5 group active:scale-95"
          >
            <div className="w-13 h-13 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
              <Award size={24} />
            </div>
            <div>
              <span className="font-serif font-bold text-sm sm:text-base text-[#00382B] block">
                Vedic Recipes
              </span>
              <span className="text-xs text-gray-500 font-medium">Authentic Indian Kitchen Guide</span>
            </div>
          </Link>

          <a
            href="https://wa.me/919079315049?text=Namaste%20BS%20Nutri,%20I%20need%20assistance%20with%20my%20order!"
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 bg-white rounded-3xl border border-amber-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col items-center text-center gap-2.5 group active:scale-95"
          >
            <div className="w-13 h-13 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
              <WhatsAppIcon size={24} />
            </div>
            <div>
              <span className="font-serif font-bold text-sm sm:text-base text-[#00382B] block">
                WhatsApp Concierge
              </span>
              <span className="text-xs text-gray-500 font-medium">Instant Nutrition Care &amp; Support</span>
            </div>
          </a>
        </div>

        {/* 3. MAIN EXPANSIVE 12-COLUMN DASHBOARD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 7/8 COLUMNS: Active Order & Recent Orders Showcase */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            
            {orders.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 sm:p-12 border border-amber-200/80 shadow-md text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#00584B] flex items-center justify-center mx-auto mb-4 border border-emerald-200 shadow-xs">
                  <Package size={30} />
                </div>
                <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-[#00382B] mb-2">
                  No Orders Placed Yet
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto mb-6 leading-relaxed">
                  Your order history is empty. Experience the health benefits of authentic wood cold-pressed oils and A2 Vedic cow bilona ghee today!
                </p>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#00584B] hover:bg-[#00483E] text-white font-serif font-bold rounded-2xl text-xs sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  <ShoppingBag size={17} />
                  <span>Explore Pure Products</span>
                </Link>
              </div>
            ) : (
              <>
                {/* Active Live Tracking Card */}
                {activeOrderData && (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200/80 shadow-md">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-gray-100 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#00584B] flex items-center justify-center shadow-xs">
                          <Truck size={20} />
                        </div>
                        <div>
                          <h3 className="font-serif font-extrabold text-lg sm:text-xl text-[#00382B]">
                            Active Live Order
                          </h3>
                          <span className="text-xs text-gray-500 font-medium">Order ID: #{activeOrderData.orderNumber} • Placed on {activeOrderData.date}</span>
                        </div>
                      </div>
                      <Link
                        to="/orders"
                        className="text-xs text-[#00584B] font-bold hover:underline flex items-center gap-1 group bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/60"
                      >
                        <span>View All {orders.length} Orders</span>
                        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>

                    {/* Product Card Inside Order */}
                    <div className="p-5 sm:p-6 bg-gradient-to-r from-amber-50/60 via-[#FFFDF8] to-emerald-50/40 rounded-2xl border border-amber-200/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-white border border-amber-200/80 p-2 shrink-0 shadow-sm overflow-hidden flex items-center justify-center text-[#00584B]">
                          <Package size={28} />
                        </div>
                        <div>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#00584B] text-[10px] font-bold uppercase tracking-wider mb-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                            <span>{activeOrderData.statusText} • {activeOrderData.courier}</span>
                          </div>
                          <h4 className="font-serif font-bold text-base sm:text-lg text-[#00382B]">
                            {activeOrderData.items}
                          </h4>
                          <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1">
                            ETA: <strong className="text-[#00584B]">{activeOrderData.eta}</strong> • Total ₹{activeOrderData.total.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => setSelectedTrackingOrder(activeOrderData)}
                        className="w-full md:w-auto px-6 py-3.5 bg-[#00584B] hover:bg-[#00483E] text-white text-xs sm:text-sm font-serif font-bold rounded-2xl shadow-md transition-all shrink-0 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Truck size={17} />
                        <span>Track Live Journey</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Orders History List */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200/80 shadow-md">
                  <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shadow-xs">
                        <ShoppingBag size={20} />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-lg text-[#00382B]">
                          Recent Orders History
                        </h3>
                        <span className="text-xs text-gray-500">Manage and reorder your authentic nutrition</span>
                      </div>
                    </div>
                    <Link to="/orders" className="text-xs text-[#00584B] font-bold hover:underline">
                      View All Orders →
                    </Link>
                  </div>

                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="p-4 rounded-2xl border border-gray-200/80 hover:border-amber-300 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-12 rounded-xl bg-[#FAF7F0] border border-amber-100 p-1 shrink-0 flex items-center justify-center text-[#00584B]">
                            <Package size={22} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-xs font-mono font-bold text-gray-500">#{order.orderNumber}</span>
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                                ✓ {order.statusText || 'Confirmed'}
                              </span>
                            </div>
                            <h4 className="font-serif font-bold text-sm text-[#00382B]">{order.items}</h4>
                            <span className="text-xs text-gray-500 font-medium">Placed on {order.date} • ₹{order.total?.toLocaleString('en-IN')}</span>
                          </div>
                        </div>

                        <Link
                          to="/orders"
                          className="w-full sm:w-auto px-4 py-2 bg-[#00382B] hover:bg-[#00584B] text-amber-200 rounded-xl text-xs font-bold transition-all shadow-2xs active:scale-95 shrink-0 text-center"
                        >
                          View Details
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

          </div>

          {/* RIGHT 5/4 COLUMNS: Default Address Snapshot + User Profile Info + Rewards + Support */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6">
            
            {/* Default Delivery Address Card Snapshot */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-amber-200/80 shadow-md">
              <div className="flex items-center justify-between pb-3.5 border-b border-gray-100 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-[#00584B] flex items-center justify-center">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base text-[#00382B]">
                      Default Delivery Address
                    </h3>
                  </div>
                </div>

                <Link
                  to="/addresses"
                  className="text-xs text-[#00584B] font-bold hover:underline"
                >
                  Manage ({user.addresses?.length || 0}) →
                </Link>
              </div>

              {defaultAddr ? (
                <>
                  <div className="p-3.5 bg-emerald-50/50 rounded-2xl border border-emerald-200/60">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-gray-200 text-gray-700">
                        {defaultAddr.tag}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                        ✓ Active Default
                      </span>
                    </div>
                    <span className="font-serif font-bold text-sm text-[#00382B] block mt-1">
                      {defaultAddr.recipientName}
                    </span>
                    <p className="text-xs text-gray-700 mt-1 leading-relaxed">
                      {defaultAddr.line1}
                    </p>
                    <p className="text-xs font-bold text-[#00382B] mt-0.5">
                      {defaultAddr.city}, {defaultAddr.state} - {defaultAddr.pincode}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs text-gray-500 font-medium">Need to change or add another?</span>
                    <Link
                      to="/addresses"
                      className="px-3 py-1.5 bg-[#00584B] hover:bg-[#00483E] text-white rounded-xl text-xs font-bold transition-colors shadow-2xs"
                    >
                      View All Addresses
                    </Link>
                  </div>
                </>
              ) : (
                <div className="p-5 bg-amber-50/40 rounded-2xl border border-dashed border-amber-300 text-center">
                  <p className="text-xs text-gray-600 font-medium mb-3">
                    No delivery address saved yet. Add your delivery address for fast 1-click checkout!
                  </p>
                  <Link
                    to="/addresses"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#00584B] hover:bg-[#00483E] text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
                  >
                    <Plus size={14} />
                    <span>+ Add Delivery Address</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Account Profile Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-amber-200/80 shadow-md">
              <div className="flex items-center justify-between pb-3.5 border-b border-gray-100 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-[#00584B] flex items-center justify-center">
                    <User size={18} />
                  </div>
                  <h3 className="font-serif font-bold text-base text-[#00382B]">
                    Profile Account Info
                  </h3>
                </div>

                {isEditingProfile ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsEditingProfile(false)}
                      className="text-xs text-gray-500 font-bold hover:underline cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveProfile}
                      className="px-3.5 py-1.5 bg-[#00584B] hover:bg-[#00483E] text-white rounded-xl text-xs font-bold shadow-xs active:scale-95 cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setEditName(user.name);
                      setEditEmail(user.email);
                      setIsEditingProfile(true);
                    }}
                    className="text-xs text-[#00584B] font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/60 transition-colors cursor-pointer"
                  >
                    <Edit3 size={13} />
                    <span>Edit Profile</span>
                  </button>
                )}
              </div>

              {isEditingProfile ? (
                <div className="space-y-3.5 text-xs">
                  <div>
                    <label className="text-[11px] font-bold text-gray-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00584B]"
                    />
                  </div>

                  {/* Phone field in edit mode - Protected with OTP */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-bold text-gray-700">Contact Phone</label>
                      {user.isPhoneVerified ? (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          ✓ OTP Verified
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                          Unverified
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 px-3.5 py-2.5 bg-gray-100 border border-gray-200 rounded-xl font-bold text-gray-700 flex items-center justify-between">
                        <span>{user.phone || 'No phone linked'}</span>
                        <span className="text-[10px] text-gray-400 font-medium">OTP Protected</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => openPhoneModal()}
                        className="px-3 py-2.5 bg-amber-50 hover:bg-amber-100 text-[#00584B] border border-amber-300 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 whitespace-nowrap shadow-2xs"
                      >
                        <ShieldCheck size={14} className="text-emerald-700" />
                        <span>Change (Verify OTP)</span>
                      </button>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1">
                      🔒 Phone number update requires 4-digit OTP verification.
                    </p>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-gray-700 block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00584B]"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold tracking-wider">Full Name</span>
                    <span className="font-bold text-gray-800 mt-0.5 block text-sm">{user.name}</span>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-gray-400 block text-[10px] uppercase font-bold tracking-wider">Contact Phone</span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="font-bold text-gray-800 text-sm">{user.phone || 'No phone added'}</span>
                        {user.isPhoneVerified ? (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            ✓ Verified
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                            Unverified
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openPhoneModal()}
                      className="px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-[#00584B] border border-amber-200/80 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95"
                    >
                      <ShieldCheck size={13} className="text-emerald-700" />
                      <span>Change Number</span>
                    </button>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                    <span className="text-gray-400 block text-[10px] uppercase font-bold tracking-wider">Email Address</span>
                    <span className="font-bold text-gray-800 mt-0.5 block">{user.email}</span>
                  </div>
                </div>
              )}
            </div>


            {/* Vedic Loyalty Rewards Card */}
            <div className="bg-gradient-to-br from-amber-50 via-white to-amber-100/50 rounded-3xl p-6 border border-amber-300/80 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-[#00382B] text-amber-300 flex items-center justify-center shadow-xs">
                  <Gift size={20} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#00382B]">
                    Special Offers &amp; Coupons
                  </h3>
                  <span className="text-xs text-gray-600">Exclusive discounts available for you</span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-3 bg-white rounded-2xl border border-amber-200/90 flex items-center justify-between gap-2 shadow-2xs">
                  <div>
                    <span className="font-mono font-black text-xs text-[#00382B] block">PURE15</span>
                    <span className="text-[11px] text-gray-600">Flat 15% OFF on pure orders &gt; ₹999</span>
                  </div>
                  <button
                    onClick={() => handleCopyCode('PURE15')}
                    className="px-3 py-1 bg-[#00382B] text-amber-300 rounded-lg font-bold text-[11px] hover:bg-[#00483E] transition-colors"
                  >
                    {copiedCoupon === 'PURE15' ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="p-3 bg-white rounded-2xl border border-amber-200/90 flex items-center justify-between gap-2 shadow-2xs">
                  <div>
                    <span className="font-mono font-black text-xs text-[#00382B] block">VEDIC100</span>
                    <span className="text-[11px] text-gray-600">₹100 OFF on 5L Ghee or Oils combo</span>
                  </div>
                  <button
                    onClick={() => handleCopyCode('VEDIC100')}
                    className="px-3 py-1 bg-[#00382B] text-amber-300 rounded-lg font-bold text-[11px] hover:bg-[#00483E] transition-colors"
                  >
                    {copiedCoupon === 'VEDIC100' ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Concierge Help */}
            <div className="p-5 bg-gradient-to-r from-emerald-50 to-emerald-100/60 rounded-3xl border border-emerald-200 flex items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <WhatsAppIcon size={24} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#00382B]">
                    Need Help with an Order?
                  </h4>
                  <p className="text-xs text-gray-600">Chat directly with our care team.</p>
                </div>
              </div>
              <a
                href="https://wa.me/919079315049?text=Namaste%20BS%20Nutri,%20I%20need%20assistance!"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs rounded-xl shadow-xs shrink-0 transition-all active:scale-95"
              >
                Chat
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* Direct Live Tracking Modal */}
      <TrackingModal
        order={selectedTrackingOrder}
        onClose={() => setSelectedTrackingOrder(null)}
      />
    </div>
  );
};
