import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  iconSvg: React.ReactNode;
  path: string;
}

export interface CategoryNavStripProps {
  activeCategory?: string;
  onSelectCategory?: (slug: string) => void;
}

export const CategoryNavStrip: React.FC<CategoryNavStripProps> = ({
  activeCategory,
  onSelectCategory
}) => {
  const location = useLocation();
  const { user } = useAuth();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const searchParams = new URLSearchParams(location.search);
  const currentCategory = activeCategory || searchParams.get('category') || 'all';

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  }, []);

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [checkScroll]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  const categories: CategoryItem[] = [
    {
      id: 'all',
      name: 'All Products',
      slug: 'all',
      path: '/shop',
      iconSvg: (
        <img
          src="/assets/images/icon logo.png"
          alt="All Products"
          className="w-full h-full object-contain p-0.5 group-hover:scale-105 transition-transform"
        />
      )
    },
    {
      id: 'ghee',
      name: 'Pure Desi Ghee',
      slug: 'ghee',
      path: '/shop?category=ghee',
      iconSvg: (
        <svg viewBox="0 0 54 54" fill="none" className="w-full h-full stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Diagonal Spoon / Ladel dipped into the pot */}
          <path d="M34 12l-7 11" />
          <path d="M34 12c1.4-1.4 3.4-.9 3.8.8.4 1.5-.6 3-2.1 3.4l-4.7.8" />
          {/* Clay Pot Rim */}
          <ellipse cx="27" cy="23" rx="14" ry="3.5" />
          {/* Ghee curd wave inside */}
          <path d="M15 23c3 2 9 3 13 2 4-1 7.5-1 9.5-2" />
          {/* Pot Bowl Body */}
          <path d="M13 23.5c0 7.5 5 16 14 16s14-8.5 14-16" />
          {/* Pot Base */}
          <path d="M21 39.5c2 1 10 1 12 0" />
          {/* Dotted Ornamentation */}
          <circle cx="18" cy="30" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="22.5" cy="31.5" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="27" cy="32" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="31.5" cy="31.5" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="36" cy="30" r="1.3" fill="currentColor" stroke="none" />
          {/* Wavy line above dots */}
          <path d="M14.5 27c4 2 8 2 12.5 2s8.5 0 12.5-2" strokeWidth="1.3" />
        </svg>
      )
    },
    {
      id: 'oils',
      name: 'Cold Pressed Oils',
      slug: 'oils',
      path: '/shop?category=oils',
      iconSvg: (
        <svg viewBox="0 0 54 54" fill="none" className="w-full h-full stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Long neck glass oil bottle */}
          <path d="M21.5 8h6M22.5 8v2h4V8M22.5 10v7h4v-7" />
          {/* Bottle body sloping down */}
          <path d="M22.5 17c-3 3-4 6-4 10v14c0 2 1.5 3.5 3.5 3.5h7c2 0 3.5-1.5 3.5-3.5v-7" />
          {/* Droplet on right side */}
          <path d="M29.5 32c0-3.5 4-8.5 4-8.5s4 5 4 8.5a4 4 0 0 1-8 0z" />
          <path d="M31.5 32a2 2 0 0 0 2 2" strokeWidth="1.2" />
        </svg>
      )
    },
    {
      id: 'combos',
      name: 'Combos & Packs',
      slug: 'combos',
      path: '/shop?category=combos',
      iconSvg: (
        <svg viewBox="0 0 54 54" fill="none" className="w-full h-full stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Gift Box with Ribbon */}
          <rect x="12" y="22" width="30" height="22" rx="2" />
          <path d="M9 16h36v6H9z" />
          {/* Vertical Ribbon */}
          <path d="M27 16v28" />
          {/* Top Bow Ribbons */}
          <path d="M27 16c-3.5-4-8-5-8-1.5 0 3 5 4 8 1.5z" />
          <path d="M27 16c3.5-4 8-5 8-1.5 0 3-5 4-8 1.5z" />
        </svg>
      )
    },
    {
      id: 'deals',
      name: 'Hot Deals',
      slug: 'deals',
      path: '/shop?category=deals',
      iconSvg: (
        <svg viewBox="0 0 54 54" fill="none" className="w-full h-full stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Rupee Currency Note */}
          <rect x="11" y="18" width="32" height="20" rx="2.5" />
          <rect x="14" y="21" width="26" height="14" rx="1.5" strokeWidth="1.2" />
          <circle cx="27" cy="28" r="4" />
          <path d="M25 26.5h4M25 28h3.5M25.8 26.5v3.5c0 .8.8.8 1.8.8l1.2 1.5" strokeWidth="1.2" />
        </svg>
      )
    }
  ];

  return (
    <div className="bg-gradient-to-b from-[#FAF7F0]/80 via-white/50 to-[#FAF6ED]/80 backdrop-blur-xs border-b border-amber-200/60 pt-5 sm:pt-8 pb-4 font-sans relative overflow-hidden">
      {/* Decorative Botanical Flourish - Left */}
      <svg
        className="pointer-events-none absolute left-2 top-2 w-28 h-28 text-[#B07B37] opacity-[0.12] hidden md:block"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M 10 90 Q 30 50 80 20" strokeLinecap="round" />
        <path d="M 35 62 Q 22 52 24 40 Q 34 46 42 56" fill="currentColor" fillOpacity="0.25" />
        <path d="M 52 46 Q 44 32 48 20 Q 56 30 58 40" fill="currentColor" fillOpacity="0.25" />
        <path d="M 70 28 Q 66 12 74 6 Q 78 18 74 26" fill="currentColor" fillOpacity="0.25" />
      </svg>

      {/* Decorative Botanical Flourish - Right */}
      <svg
        className="pointer-events-none absolute right-2 top-2 w-28 h-28 text-[#00584B] opacity-[0.12] hidden md:block scale-x-[-1]"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M 10 90 Q 30 50 80 20" strokeLinecap="round" />
        <path d="M 35 62 Q 22 52 24 40 Q 34 46 42 56" fill="currentColor" fillOpacity="0.25" />
        <path d="M 52 46 Q 44 32 48 20 Q 56 30 58 40" fill="currentColor" fillOpacity="0.25" />
        <path d="M 70 28 Q 66 12 74 6 Q 78 18 74 26" fill="currentColor" fillOpacity="0.25" />
      </svg>

      {/* Central Soft Golden Light Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-amber-200/35 rounded-full blur-3xl" />
      
      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 relative z-1">
        
        {/* Desktop Header with Creative Artisanal Motifs */}
        <div className="hidden sm:flex flex-col items-center justify-center text-center mb-6 relative">
          
          {/* Subtle Purity Pill Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-100/80 border border-amber-200/70 text-[#B07B37] text-[11px] font-bold uppercase tracking-wider mb-1.5 shadow-2xs">
            <span>✨</span>
            <span>100% Shuddh &amp; Traditional</span>
          </div>

          <h2 className="font-serif font-black text-2xl sm:text-3xl lg:text-4xl text-[#00584B] tracking-tight">
            Welcome To BS Nutri!
          </h2>

          <p className="font-serif text-base sm:text-lg text-[#00584B]/85 mt-0.5 font-medium italic">
            You're One Step Closer to Purity
          </p>

          {/* Elegant Artisanal Divider with Golden Seed/Drop Flourish */}
          <div className="flex items-center gap-3 mt-2 text-amber-400">
            <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-amber-300 to-amber-500" />
            <span className="text-sm">✦</span>
            <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-l from-transparent via-amber-300 to-amber-500" />
          </div>
        </div>

        {/* Mobile Personalized Greeting Strip (Exact Anveshan style) */}
        <div className="sm:hidden mb-4 px-1 text-left">
          <h2 className="font-serif font-extrabold text-xl text-gray-900 flex items-center gap-1.5">
            <span>Hey There, {user?.name ? user.name.split(' ')[0] : 'Guest'}</span>
            <span className="text-xl">👋</span>
          </h2>
          <p className="text-xs text-gray-600 font-medium mt-0.5">
            Aaj kaise banayein aapka, purity se personal connection?
          </p>
        </div>

        {/* Categories Strip with Anveshan Icons & Mobile Scroll Indicator */}
        <div className="relative group">
          
          {/* Left Scroll Arrow with Smooth Gradient Fade */}
          {canScrollLeft && (
            <div className="absolute left-0 top-0 bottom-0 w-14 bg-gradient-to-r from-[#FAF6ED] via-[#FAF6ED]/85 to-transparent flex items-center justify-start pl-1.5 z-20 pointer-events-none transition-opacity duration-300">
              <button
                onClick={scrollLeft}
                className="pointer-events-auto w-8 h-8 rounded-full bg-white text-[#00584B] shadow-[0_2px_8px_rgba(0,0,0,0.14)] border border-amber-200/90 flex items-center justify-center hover:bg-[#00584B] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none -mt-4 sm:-mt-5"
                aria-label="Scroll Categories Left"
              >
                <ChevronLeft size={18} strokeWidth={2.5} className="mr-0.5" />
              </button>
            </div>
          )}

          {/* Scrollable Items */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex items-center justify-between sm:justify-center gap-2.5 sm:gap-10 lg:gap-14 overflow-x-auto no-scrollbar pb-1 px-2 sm:px-6 scroll-smooth"
          >
            {categories.map((cat) => {
              const isActive = currentCategory === cat.slug;

              const content = (
                <>
                  {/* Icon Container */}
                  <motion.div
                    className="h-11 w-11 sm:h-18 sm:w-18 flex items-center justify-center"
                    animate={{ scale: isActive ? 1.05 : 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    {cat.iconSvg}
                  </motion.div>

                  {/* Category Label */}
                  <span className={`text-[10px] sm:text-[15px] mt-1 tracking-tight whitespace-nowrap transition-colors duration-200 ${
                    isActive ? 'font-bold text-[#00483E]' : 'text-gray-700 group-hover:text-[#00483E] font-medium'
                  }`}>
                    {cat.name}
                  </span>

                  {/* Active Indicator Underline (100% Perfectly Centered) */}
                  <div className="w-full flex items-center justify-center mt-1 h-1">
                    {isActive ? (
                      <motion.div
                        layoutId="activeCategoryIndicator"
                        className="w-8 sm:w-11 h-0.5 sm:h-1 bg-[#00483E] rounded-full"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      />
                    ) : (
                      <div className="w-8 sm:w-11 h-0.5 sm:h-1 bg-transparent" />
                    )}
                  </div>
                </>
              );

              const itemClass = `flex flex-col items-center group shrink-0 pb-1.5 relative select-none cursor-pointer focus:outline-none ${
                isActive ? 'text-[#00483E] font-bold' : 'text-gray-700 hover:text-[#00483E]'
              }`;

              if (onSelectCategory) {
                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.slug)}
                    className={itemClass}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  >
                    {content}
                  </motion.button>
                );
              }

              return (
                <motion.div
                  key={cat.id}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                >
                  <Link
                    to={cat.path}
                    className={itemClass}
                  >
                    {content}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Right Scroll Arrow with Smooth Gradient Fade */}
          {canScrollRight && (
            <div className="absolute right-0 top-0 bottom-0 w-14 bg-gradient-to-l from-[#FAF6ED] via-[#FAF6ED]/85 to-transparent flex items-center justify-end pr-1.5 z-20 pointer-events-none transition-opacity duration-300">
              <button
                onClick={scrollRight}
                className="pointer-events-auto w-8 h-8 rounded-full bg-white text-[#00584B] shadow-[0_2px_8px_rgba(0,0,0,0.14)] border border-amber-200/90 flex items-center justify-center hover:bg-[#00584B] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none -mt-4 sm:-mt-5"
                aria-label="Scroll Categories Right"
              >
                <ChevronRight size={18} strokeWidth={2.5} className="ml-0.5" />
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

