import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();
  const { totalItems, setIsCartOpen } = useCart();
  const { user, openAuthModal } = useAuth();

  const isHome = location.pathname === '/' && !location.search;
  const isShop = (location.pathname === '/shop' && (!location.search.includes('deals') && !location.search.includes('combos')));
  const isDeals = location.search.includes('deals') || location.pathname === '/deals';
  const isProfile = location.pathname === '/profile' || location.pathname === '/orders' || location.pathname === '/my-orders';

  // Do not render bottom nav bar on Product Details or Checkout pages
  if (location.pathname.startsWith('/product/') || location.pathname === '/checkout') {
    return null;
  }

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-2 py-1.5 pb-safe font-sans">
      <div className="max-w-md mx-auto grid grid-cols-5 items-center text-center">
        
        {/* 1. Home */}
        <Link
          to="/"
          className={`flex flex-col items-center justify-center py-1 transition-all group ${
            isHome ? 'text-[#00584B] font-bold' : 'text-gray-500 hover:text-[#00584B]'
          }`}
        >
          <div className="relative w-6 h-6 flex items-center justify-center">
            <img
              src="/assets/images/icon logo.png"
              alt="Home"
              className={`w-5 h-5 object-contain transition-transform ${isHome ? 'scale-110 drop-shadow-sm' : 'opacity-70 group-hover:opacity-100'}`}
            />
            {isHome && (
              <motion.span
                layoutId="mobileNavDot"
                className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#00584B] rounded-full"
              />
            )}
          </div>
          <span className={`text-[11px] mt-1 font-serif tracking-tight ${isHome ? 'font-bold text-[#00584B]' : 'font-medium'}`}>
            Home
          </span>
        </Link>

        {/* 2. Shop (Oil Tin & Ghee Jar line icon) */}
        <Link
          to="/shop"
          className={`flex flex-col items-center justify-center py-1 transition-all ${
            isShop ? 'text-[#00584B] font-bold' : 'text-gray-500 hover:text-[#00584B]'
          }`}
        >
          <div className="relative w-6 h-6 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 8l2-2h4v12H5a1 1 0 0 1-1-1V8z" />
              <path d="M6 6V4h2v2" />
              <path d="M4 8h-1v-1h1" />
              <path d="M12 10h7M13 10v2h5v-2" />
              <path d="M13 12c-1 1-1.5 3-1.5 5 0 3 1.5 4 4 4h1c2.5 0 4-1 4-4 0-2-.5-4-1.5-5" />
            </svg>
            {isShop && (
              <motion.span
                layoutId="mobileNavDot"
                className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#00584B] rounded-full"
              />
            )}
          </div>
          <span className={`text-[11px] mt-1 font-serif tracking-tight ${isShop ? 'font-bold text-[#00584B]' : 'font-medium'}`}>
            Shop
          </span>
        </Link>

        {/* 3. Deals (Rupee Note Bill line icon) */}
        <Link
          to="/shop?category=deals"
          className={`flex flex-col items-center justify-center py-1 transition-all ${
            isDeals ? 'text-[#00584B] font-bold' : 'text-gray-500 hover:text-[#00584B]'
          }`}
        >
          <div className="relative w-6 h-6 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="6" width="18" height="12" rx="2" />
              <circle cx="12" cy="12" r="2.5" />
              <path d="M6 9h.01M18 15h.01M11 11h2M11 12.5h1.5M11.5 11v2c0 .5.5.5 1 .5l.8 1" strokeWidth="1.2" />
            </svg>
            {isDeals && (
              <motion.span
                layoutId="mobileNavDot"
                className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#00584B] rounded-full"
              />
            )}
          </div>
          <span className={`text-[11px] mt-1 font-serif tracking-tight ${isDeals ? 'font-bold text-[#00584B]' : 'font-medium'}`}>
            Deals
          </span>
        </Link>

        {/* 4. Basket / Cart */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center py-1 transition-all text-gray-500 hover:text-[#00584B] cursor-pointer"
          aria-label="Open Shopping Basket"
        >
          <div className="relative w-6 h-6 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h16l-2 10H6L4 6z" />
              <path d="M9 6V4a3 3 0 0 1 6 0v2" />
              <circle cx="9" cy="19" r="1.5" />
              <circle cx="15" cy="19" r="1.5" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-0.5 bg-[#00584B] text-white text-[9px] font-bold leading-none rounded-full flex items-center justify-center border border-white shadow-xs pointer-events-none">
                {totalItems}
              </span>
            )}
          </div>
          <span className="text-[11px] mt-1 font-serif tracking-tight font-medium">
            Basket
          </span>
        </button>

        {/* 5. Profile */}
        {user ? (
          <Link
            to="/profile"
            className={`flex flex-col items-center justify-center py-1 transition-all ${
              isProfile ? 'text-[#00584B] font-bold' : 'text-gray-500 hover:text-[#00584B]'
            }`}
          >
            <div className="relative w-6 h-6 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 20c0-3.5 3.5-6 7-6s7 2.5 7 6" />
              </svg>
              {isProfile && (
                <motion.span
                  layoutId="mobileNavDot"
                  className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#00584B] rounded-full"
                />
              )}
            </div>
            <span className={`text-[11px] mt-1 font-serif tracking-tight ${isProfile ? 'font-bold text-[#00584B]' : 'font-medium'}`}>
              Profile
            </span>
          </Link>
        ) : (
          <button
            onClick={() => openAuthModal('login')}
            className="flex flex-col items-center justify-center py-1 transition-all text-gray-500 hover:text-[#00584B] cursor-pointer"
            aria-label="Login or Register"
          >
            <div className="relative w-6 h-6 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 20c0-3.5 3.5-6 7-6s7 2.5 7 6" />
              </svg>
            </div>
            <span className="text-[11px] mt-1 font-serif tracking-tight font-medium">
              Profile
            </span>
          </button>
        )}

      </div>
    </div>
  );
};

