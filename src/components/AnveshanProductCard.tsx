import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { getProductPaymentOptions } from '../utils/storeAutomation';
import confetti from 'canvas-confetti';

interface AnveshanProductCardProps {
  product: Product;
  variantIndex?: number;
  highlightTag?: 'top-rated' | 'selling-fast';
  customTopBadge?: string;
  discountBadge?: string;
  salesCountBadge?: string;
  compactMobile?: boolean;
}

export const AnveshanProductCard: React.FC<AnveshanProductCardProps> = ({
  product,
  variantIndex = 0,
  highlightTag,
  customTopBadge,
  discountBadge,
  salesCountBadge = '1.1k+',
  compactMobile = false
}) => {
  const { addToCart } = useCart();
  const { user, openAuthModal } = useAuth();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const variant = product.variants[variantIndex] || product.variants[0];

  // Calculate discount percentage if not provided
  const discountPercent = discountBadge || (variant.originalPrice > variant.price 
    ? `${Math.round(((variant.originalPrice - variant.price) / variant.originalPrice) * 100)}%` 
    : '17%');

  const topBadge = customTopBadge || variant.badge || product.tag;
  const bestPrice = Math.round(variant.price * 0.85); // PURE15 coupon code approx
  const payOpts = getProductPaymentOptions(product);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      openAuthModal('login');
      return;
    }
    addToCart(product, variant, 1);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      openAuthModal('login');
      return;
    }
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div className={`bg-white rounded-2xl sm:rounded-3xl border border-amber-900/10 shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden group ${
      compactMobile 
        ? 'w-full min-w-0 p-2.5 sm:p-4' 
        : 'w-[265px] sm:w-[305px] lg:w-[335px] xl:w-[350px] shrink-0 p-3.5 sm:p-5'
    }`}>
      <div>
        {/* Image Container with Badges */}
        <div className="relative aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-amber-50/20 border border-amber-900/10 mb-3 group/img">
          
          {/* Top Left: FLAT % OFF Pill Badge (Exact Anveshan style) */}
          <div className="absolute top-2.5 left-2.5 z-10 px-2 py-1 rounded-lg bg-[#00483E] text-white flex flex-col items-center justify-center text-[8px] sm:text-[9px] font-black leading-tight shadow-md uppercase tracking-tight">
            <span className="text-[7px] font-bold opacity-90">FLAT</span>
            <span className="text-[10px] font-extrabold">{discountPercent}</span>
            <span className="text-[7px] font-bold opacity-90">OFF</span>
          </div>

          {/* Top Right: Tag (Best Seller / Healthy Combo) if present */}
          {topBadge && (
            <div className={`absolute top-2.5 right-2.5 z-10 px-2 py-0.5 rounded text-[8px] sm:text-[9px] font-bold tracking-tight shadow-xs ${
              topBadge.includes('Healthy Combo')
                ? 'bg-[#B07B37] text-white'
                : topBadge.includes('New Launch')
                ? 'bg-[#E5882B] text-white'
                : 'bg-[#C58B24] text-white'
            }`}>
              {topBadge}
            </div>
          )}

          {/* Product Image */}
          <Link to={`/product/${product.id}`} className="w-full h-full block">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              loading="lazy"
            />
          </Link>

          {/* Bottom Left: Wishlist Heart Icon (♡) */}
          <motion.button
            onClick={toggleWishlist}
            whileTap={{ scale: 0.8 }}
            whileHover={{ scale: 1.15 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="absolute bottom-2.5 left-2.5 z-10 p-1.5 rounded-full bg-white/95 backdrop-blur-xs hover:bg-white text-gray-600 hover:text-rose-500 transition-colors cursor-pointer shadow-md"
            aria-label="Add to Wishlist"
          >
            <Heart
              size={17}
              className={isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-gray-600 hover:text-rose-500'}
            />
          </motion.button>

          {/* Bottom Right: Floating ADD Pill Outline Button */}
          <motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="absolute bottom-2.5 right-2.5 z-10 px-3.5 py-1 bg-white hover:bg-[#00483E] text-[#00483E] hover:text-white border-1.5 border-[#00483E] text-[11px] sm:text-xs font-black rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center cursor-pointer"
            title="Add to Cart"
          >
            ADD
          </motion.button>
        </div>

        {/* Product Title */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif font-black text-xs sm:text-[15px] text-gray-900 group-hover:text-[#00584B] transition-colors line-clamp-1 leading-snug">
            {product.name}
          </h3>
        </Link>

        {/* Rating and Sales Count */}
        <div className="flex items-center justify-between mt-1.5 mb-2">
          <div className="flex items-center gap-1 text-[10px] sm:text-xs font-bold text-gray-700">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            <span>{product.rating}</span>
            <span className="text-gray-400 text-[9px] sm:text-[11px] font-normal">({product.reviewsCount})</span>
          </div>

          {/* Fire sales count pill */}
          <div className="flex items-center gap-0.5 bg-[#FFF2DE] text-[#C57A00] px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-bold">
            <span>🔥</span>
            <span>{salesCountBadge}</span>
          </div>
        </div>
      </div>

      {/* Pricing and Coupon Badge */}
      <div className="pt-2 border-t border-gray-100">
        <div className="flex items-baseline gap-2">
          <span className="text-[11px] sm:text-sm text-gray-400 line-through">
            ₹{variant.originalPrice.toLocaleString('en-IN')}
          </span>
          <span className="font-serif font-black text-sm sm:text-lg text-gray-900">
            ₹{variant.price.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Best Price Tag */}
        <div className="mt-1 bg-[#E8F6EE] text-[#00693B] text-[9px] sm:text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 truncate">
          <span>🏷️</span>
          <span className="truncate">₹{bestPrice.toLocaleString('en-IN')} with PURE15</span>
        </div>

        {/* Allowed Payment Badges */}
        <div className="mt-1.5 flex items-center gap-1 flex-wrap text-[9px] font-bold">
          {payOpts.cod && (
            <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200/80">
              💵 COD
            </span>
          )}
          {payOpts.online && (
            <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-[#00584B] border border-emerald-200/80">
              💳 Online Pay
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

