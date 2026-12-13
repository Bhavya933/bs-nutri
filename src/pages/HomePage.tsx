import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CategoryNavStrip } from '../components/CategoryNavStrip';
import { AnveshanProductCard } from '../components/AnveshanProductCard';
import { DraggableProductCarousel } from '../components/DraggableProductCarousel';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { VideoReelsSection } from '../components/VideoReelModal';
import { productsData } from '../data/products';

export const HomePage: React.FC<{ onOpenLabModal: () => void }> = ({ onOpenLabModal }) => {
  const navigate = useNavigate();

  // Active Category for Top Carousel
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [productVersion, setProductVersion] = useState(0);

  // Re-render when admin updates prices or products
  useEffect(() => {
    const onUpdate = () => setProductVersion(v => v + 1);
    window.addEventListener('bs_nutri_products_updated', onUpdate);
    return () => window.removeEventListener('bs_nutri_products_updated', onUpdate);
  }, []);

  // Filtered products for top carousel based on selectedCategory
  const topFilteredProducts = useMemo(() => {
    if (selectedCategory === 'ghee') {
      return productsData.filter(p => p.categorySlug === 'ghee' || p.category.toLowerCase().includes('ghee'));
    }
    if (selectedCategory === 'oils') {
      return productsData.filter(p => p.categorySlug === 'oils' || p.category.toLowerCase().includes('oil'));
    }
    if (selectedCategory === 'atta') {
      return productsData.filter(p => p.categorySlug === 'atta' || p.category.toLowerCase().includes('atta') || p.category.toLowerCase().includes('flour'));
    }
    if (selectedCategory === 'combos') {
      return productsData.filter(p => p.categorySlug === 'combos' || p.category.toLowerCase().includes('combo'));
    }
    if (selectedCategory === 'deals') {
      return productsData.filter(p => p.variants.some(v => v.saveText && parseInt(v.saveText) >= 15));
    }
    return productsData; // 'all' - shows all top products
  }, [selectedCategory, productVersion]);

  // Active Oil filter tab
  const [activeOilTab, setActiveOilTab] = useState<'mustard' | 'black-mustard' | 'coconut' | 'groundnut' | 'sesame'>('mustard');
  
  // Filtered Oil Products based on activeOilTab
  const filteredOilProducts = useMemo(() => {
    const allOils = productsData.filter(p => p.categorySlug === 'oils' || p.category.toLowerCase().includes('oil'));
    if (activeOilTab === 'mustard') {
      return allOils.filter(p => p.id === 'oil-mustard-1l').concat(allOils.filter(p => p.id !== 'oil-mustard-1l'));
    }
    if (activeOilTab === 'black-mustard') {
      return allOils.filter(p => p.id === 'oil-black-mustard-1l').concat(allOils.filter(p => p.id !== 'oil-black-mustard-1l'));
    }
    if (activeOilTab === 'coconut') {
      return allOils.filter(p => p.id === 'oil-coconut-1l').concat(allOils.filter(p => p.id !== 'oil-coconut-1l'));
    }
    if (activeOilTab === 'groundnut') {
      return allOils.filter(p => p.id === 'oil-groundnut-1l').concat(allOils.filter(p => p.id !== 'oil-groundnut-1l'));
    }
    if (activeOilTab === 'sesame') {
      return allOils.filter(p => p.id === 'oil-sesame-1l').concat(allOils.filter(p => p.id !== 'oil-sesame-1l'));
    }
    return allOils;
  }, [activeOilTab, productVersion]);

  // Active Ghee filter tab
  const [activeGheeTab, setActiveGheeTab] = useState<'1l' | '500ml' | 'combo'>('1l');

  // Main Panoramic Hero Slider (6 Official High-Res Images)
  const [currentHeroSlide, setCurrentHeroSlide] = useState<number>(0);
  const [isHeroHovered, setIsHeroHovered] = useState<boolean>(false);

  const heroSlides = useMemo(() => [
    {
      id: 'ghee',
      image: '/assets/images/products/Slider/05.webp',
      alt: 'Pure Desi Cow Bilona Ghee with Dal Tadka',
      tag: '🧈 100% Vedic A2 Bilona Desi Cow Ghee',
      title: 'Swad Parampara Ka,',
      highlight: 'Vishwas Shuddhata Ka.',
      subtitle: 'Handcrafted from Cultured Curd in Traditional Clay Pots • Golden Danedar Aroma • Farm Direct Purity',
      pricing: '500ml ₹899 • 1 Litre ₹1,699',
      btnText: 'Shop Pure Ghee',
      link: '/product/ghee-pure-desi-1l'
    },
    {
      id: 'coconut',
      image: '/assets/images/products/Slider/06.webp',
      alt: 'Cold-Pressed Virgin Coconut Oil',
      tag: '🥥 100% Extra Virgin Raw Coconut Oil',
      title: 'Pure Coastal Sun-Dried Copra,',
      highlight: 'Cold-Pressed to Perfection.',
      subtitle: 'Extracted Without Heat • Naturally Rich in Lauric Acid & Heart-Healthy MCTs • Culinary & Skin Care',
      pricing: '200ml ₹349 • 500ml ₹499 • 1L ₹799',
      btnText: 'Explore Coconut Oil',
      link: '/product/oil-coconut-1l'
    },
    {
      id: 'yellow-mustard',
      image: '/assets/images/products/Slider/01.webp',
      alt: 'Cold-Pressed Peeli Sarson Oil',
      tag: '🌼 Lakdi Kolhu Peeli Sarson Oil',
      title: 'Golden Fields of Purity,',
      highlight: 'Naturally Mild & Aromatic.',
      subtitle: 'Traditional Lakdi Kolhu Crushed Below 40°C • Rich in Omega-3 & Omega-6 Fatty Acids',
      pricing: '500ml ₹250 • 1L ₹399 • 5L ₹1,699',
      btnText: 'Shop Yellow Mustard',
      link: '/product/oil-mustard-1l'
    },
    {
      id: 'black-mustard',
      image: '/assets/images/products/Slider/04.webp',
      alt: 'Wood-Pressed Black Mustard Oil with Tadka Pan',
      tag: '🌱 Traditional Village Kali Sarson Oil',
      title: 'Authentic Indian Tadka,',
      highlight: 'High Natural Pungency.',
      subtitle: 'Slow Cold-Pressed from Selected Native Black Mustard • 0% Argemone • Perfect for Pickles & Robust Curries',
      pricing: '500ml ₹240 • 1L ₹350 • 5L ₹1,499',
      btnText: 'Shop Black Mustard',
      link: '/product/oil-black-mustard-1l'
    },
    {
      id: 'groundnut',
      image: '/assets/images/products/Slider/03.webp',
      alt: 'Wood-Pressed Groundnut Oil in Peanut Farm',
      tag: '🥜 Saurashtra Native Peanuts',
      title: 'Sweet Nutty Aroma,',
      highlight: 'Heart-Healthy MUFA Purity.',
      subtitle: 'Cold-Pressed in Wooden Kolhu • High Smoke Point Safe Everyday Cooking • Zero Chemicals',
      pricing: '500ml ₹300 • 1L ₹450 • 5L ₹1,999',
      btnText: 'Shop Groundnut Oil',
      link: '/product/oil-groundnut-1l'
    },
    {
      id: 'sesame',
      image: '/assets/images/products/Slider/02.webp',
      alt: 'Wood-Pressed Black Sesame Oil',
      tag: '⚪ Ayurvedic Grade Black Til Tel',
      title: 'Ancient Vedic Nutrition,',
      highlight: '100% Wood-Pressed Til Tel.',
      subtitle: 'Extracted Below 38°C in Village Wooden Ghani • Rich in Calcium, Zinc & Sesamol Antioxidants',
      pricing: '500ml ₹300 • 1L ₹450 • 5L ₹1,999',
      btnText: 'Shop Sesame Oil',
      link: '/product/oil-sesame-1l'
    }
  ], []);

  // Auto-advance hero slides every 5.5s, pause on hover
  useEffect(() => {
    if (isHeroHovered) return;
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [heroSlides.length, isHeroHovered]);

  // Mobile App Promo Slider
  const [currentPromoSlide, setCurrentPromoSlide] = useState<number>(0);
  const promoSlides = useMemo(() => [
    {
      id: 1,
      image: '/assets/images/products/Slider/05.webp',
      alt: 'BS Nutri Pure A2 Ghee',
      greeting: 'We Appreciate You! ♡',
      title: 'Get Flat ',
      highlight: '19% Off',
      subtitle: 'only on the App.',
      coupon: 'APP17',
      btnText: 'Shop Now',
      link: '/shop',
      badge: 'Includes 2% extra off on prepaid orders.',
    },
    {
      id: 2,
      image: '/assets/images/products/Slider/06.webp',
      alt: 'Pure Virgin Coconut Oil',
      greeting: 'Vedic A2 Danedaar ♡',
      title: 'Get Flat ',
      highlight: '15% Off',
      subtitle: 'on Pure Vedic Ghee & Oils.',
      coupon: 'VEDIC15',
      btnText: 'Explore Ghee',
      link: '/shop?category=ghee',
      badge: 'Free Break-Proof Shock Cushioning.',
    },
    {
      id: 3,
      image: '/assets/images/products/Slider/01.webp',
      alt: 'Cold Pressed Mustard Oil',
      greeting: 'Wood-Pressed Purity ♡',
      title: 'Flat ',
      highlight: '₹100 Off',
      subtitle: 'on Cold-Pressed Oils.',
      coupon: 'PURE100',
      btnText: 'Shop Oils',
      link: '/shop?category=oils',
      badge: '170+ Certified NABL Lab Checked.',
    }
  ], []);

  // Auto slide promo every 4.5s
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPromoSlide((prev) => (prev + 1) % promoSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [promoSlides.length]);

  // Filtered Ghee Products based on activeGheeTab
  const filteredGheeProducts = useMemo(() => {
    const ghee1l = productsData.find(p => p.id === 'ghee-pure-desi-1l');
    const ghee500ml = productsData.find(p => p.id === 'ghee-pure-desi-500ml');
    const combo = productsData.find(p => p.id === 'combo-ghee-mustard-oil');
    const allGhee = [ghee1l, ghee500ml, combo].filter(Boolean) as typeof productsData;

    if (activeGheeTab === '1l') {
      return [ghee1l, ghee500ml, combo].filter(Boolean) as typeof productsData;
    }
    if (activeGheeTab === '500ml') {
      return [ghee500ml, ghee1l, combo].filter(Boolean) as typeof productsData;
    }
    if (activeGheeTab === 'combo') {
      return [combo, ghee1l, ghee500ml].filter(Boolean) as typeof productsData;
    }
    return allGhee;
  }, [activeGheeTab, productVersion]);

  return (
    <div className="flex flex-col w-full bg-[#FAF7F0] text-gray-900 font-sans">
      
      {/* 1. HERO PANORAMIC SLIDER (Full-width dynamic slider across all screens) */}
      <section
        className="relative w-full bg-[#00241A] overflow-hidden select-none"
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
      >
        <div className="relative w-full max-w-[1983px] mx-auto min-h-[460px] sm:min-h-[480px] md:min-h-0 md:aspect-[2.35/1] lg:aspect-[2.45/1] flex items-center">
          
          {/* Animated Background Image Slide */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHeroSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={heroSlides[currentHeroSlide].image}
                alt={heroSlides[currentHeroSlide].alt}
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Left Gradient Scrim for crystal clear readability without covering the product bottle */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#001811]/92 via-[#001811]/60 to-transparent sm:from-[#002016]/90 sm:via-[#002016]/45 sm:to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001811]/25 via-transparent to-transparent pointer-events-none" />

          {/* Slide Text Content */}
          <div className="relative max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-8 lg:py-12 w-full z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentHeroSlide}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="max-w-xl lg:max-w-2xl flex flex-col items-start gap-2.5 sm:gap-4 lg:gap-5 text-left"
              >
                {/* Clean Pill Tag */}
                <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-amber-300/60 text-[#F5E5C9] text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-sm">
                  <span>{heroSlides[currentHeroSlide].tag}</span>
                </div>

                {/* Catchy Headline */}
                <h1 className="font-serif font-black text-2xl sm:text-4xl lg:text-5xl xl:text-6xl text-white tracking-tight leading-[1.12] drop-shadow-md">
                  {heroSlides[currentHeroSlide].title} <br />
                  <span className="text-[#F5E5C9]">{heroSlides[currentHeroSlide].highlight}</span>
                </h1>

                {/* Subtitle */}
                <p className="font-serif text-xs sm:text-base lg:text-lg text-emerald-100/95 font-medium leading-relaxed drop-shadow max-w-lg">
                  {heroSlides[currentHeroSlide].subtitle}
                </p>

                {/* Official Price Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-400/20 border border-amber-300/40 text-[#FCEAC7] text-xs sm:text-sm font-bold backdrop-blur-xs">
                  <span>🏷️ Rates:</span>
                  <span className="text-white font-extrabold">{heroSlides[currentHeroSlide].pricing}</span>
                </div>

                {/* Single High-Converting Action Button */}
                <div className="pt-1 flex items-center gap-4">
                  <Link
                    to={heroSlides[currentHeroSlide].link}
                    className="px-6 py-2.5 sm:px-8 sm:py-3.5 bg-[#F5E5C9] hover:bg-[#faeac0] text-[#00382B] font-serif font-extrabold text-xs sm:text-base rounded-full shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2.5 cursor-pointer"
                  >
                    <span>{heroSlides[currentHeroSlide].btnText}</span>
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => setCurrentHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-90"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={() => setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length)}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-90"
            aria-label="Next Slide"
          >
            <ChevronRight size={22} />
          </button>

          {/* Indicator Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentHeroSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  currentHeroSlide === idx
                    ? 'w-8 h-2.5 bg-amber-400 shadow-md'
                    : 'w-2.5 h-2.5 bg-white/50 hover:bg-white/90'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. MOBILE APP PROMO STRIP (< sm quick coupon badge) */}
      <section className="sm:hidden w-full bg-[#fbf7f0] border-b border-amber-100/80 overflow-hidden relative font-sans select-none">
        <div className="px-3 pt-3 pb-2.5">
          <div className="relative w-full rounded-2xl bg-[#f5ede2] border border-amber-200/60 p-3 sm:p-4 overflow-hidden shadow-xs">
            
            {/* Sliding Container with Smooth Animation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPromoSlide}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_e, { offset, velocity }) => {
                  const swipe = offset.x;
                  if (swipe < -40 || velocity.x < -400) {
                    setCurrentPromoSlide((prev) => (prev + 1) % promoSlides.length);
                  } else if (swipe > 40 || velocity.x > 400) {
                    setCurrentPromoSlide((prev) => (prev - 1 + promoSlides.length) % promoSlides.length);
                  }
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                <div className="grid grid-cols-12 gap-2 items-center">
                  
                  {/* Left: Product/Feast Image with smooth fade */}
                  <div className="col-span-6 relative aspect-square rounded-xl overflow-hidden border border-amber-200/70 shadow-2xs">
                    <img
                      src={promoSlides[currentPromoSlide].image}
                      alt={promoSlides[currentPromoSlide].alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                  </div>

                  {/* Right: Anveshan Style App Promo Copy */}
                  <div className="col-span-6 flex flex-col items-start pl-1 text-left">
                    
                    {/* Script Header */}
                    <span className="font-serif italic text-xs font-bold text-[#00584B] flex items-center gap-1">
                      <span>{promoSlides[currentPromoSlide].greeting}</span>
                    </span>

                    {/* Big Discount Tagline */}
                    <div className="mt-0.5">
                      <h3 className="font-serif font-black text-sm text-[#00382B] leading-tight">
                        {promoSlides[currentPromoSlide].title}
                        <span className="text-[#00584B] underline decoration-amber-400">
                          {promoSlides[currentPromoSlide].highlight}
                        </span>
                      </h3>
                      <p className="text-[11px] font-semibold text-[#00483E]/90 leading-tight">
                        {promoSlides[currentPromoSlide].subtitle}
                      </p>
                    </div>

                    {/* Dashed Coupon Code Box */}
                    <div className="mt-1.5 px-2.5 py-0.5 rounded-md border border-dashed border-[#00584B] bg-white/80 text-[10px] font-mono font-bold text-[#00483E] shadow-2xs">
                      Use Code: <span className="text-[#00584B] font-extrabold">{promoSlides[currentPromoSlide].coupon}</span>
                    </div>

                    {/* Dark Green Pill Button */}
                    <Link
                      to={promoSlides[currentPromoSlide].link}
                      className="mt-2 px-4 py-1 bg-[#00483E] hover:bg-[#00382B] text-white font-serif font-bold text-[11px] rounded-full shadow-xs active:scale-95 transition-all"
                    >
                      {promoSlides[currentPromoSlide].btnText}
                    </Link>
                  </div>

                </div>

                {/* Bottom Tag Strip: Custom per-slide badge + Interactive Clickable Dots */}
                <div className="mt-2.5 pt-1.5 border-t border-amber-200/60 flex items-center justify-between">
                  <span className="text-[9px] font-bold text-white bg-[#00483E] px-2 py-0.5 rounded-full shadow-2xs truncate max-w-[200px]">
                    {promoSlides[currentPromoSlide].badge}
                  </span>
                  
                  {/* Clickable Animated Pagination Dots */}
                  <div className="flex items-center gap-1.5 pr-1">
                    {promoSlides.map((slide, sIdx) => (
                      <button
                        key={slide.id}
                        onClick={() => setCurrentPromoSlide(sIdx)}
                        aria-label={`Slide ${sIdx + 1}`}
                        className={`transition-all duration-300 rounded-full h-1.5 ${
                          currentPromoSlide === sIdx
                            ? 'w-4 bg-[#00483E]'
                            : 'w-1.5 bg-amber-300/80 hover:bg-[#00483E]/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>
        </div>
      </section>

      {/* 2. CATEGORY ICON STRIP ("Hey There, Guest 👋" / "Welcome To BS Nutri!") */}
      <CategoryNavStrip
        activeCategory={selectedCategory}
        onSelectCategory={(slug) => setSelectedCategory(slug)}
      />

      {/* 3. FIRST TOP PRODUCT SECTION (Artisanal Organic Canvas with Vedic Motifs) */}
      <section className="py-6 sm:py-14 bg-gradient-to-b from-[#FAF6ED]/60 via-transparent to-[#FDFBF7]/60 relative overflow-hidden">
        {/* Soft Ambient Light Glows */}
        <div className="pointer-events-none absolute top-10 left-1/4 w-96 h-96 bg-amber-200/25 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute bottom-5 right-1/4 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl" />

        {/* Artistic Background Watermark: Traditional Vedic Churning Pot (Right) */}
        <svg
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-80 h-80 text-[#B07B37] opacity-[0.05] hidden xl:block select-none"
          viewBox="0 0 160 160"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          {/* Earthen Handi Pot */}
          <path d="M 45 130 C 35 110 38 75 80 72 C 122 75 125 110 115 130 Z" fill="currentColor" fillOpacity="0.1" />
          <path d="M 60 72 L 60 55 L 100 55 L 100 72" />
          <ellipse cx="80" cy="55" rx="20" ry="5" />
          {/* Wooden Bilona Churner */}
          <line x1="80" y1="18" x2="80" y2="120" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="68" y1="30" x2="92" y2="30" strokeWidth="2.5" strokeLinecap="round" />
          {/* Concentric Droplet Rings */}
          <circle cx="80" cy="80" r="68" strokeDasharray="3 3" />
          <circle cx="80" cy="80" r="76" strokeDasharray="6 4" />
        </svg>

        {/* Artistic Background Watermark: Mustard Blossom Branch (Left) */}
        <svg
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-64 h-80 text-[#00584B] opacity-[0.06] hidden xl:block select-none"
          viewBox="0 0 100 160"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M 20 150 Q 55 100 35 20" />
          <circle cx="35" cy="22" r="4" fill="currentColor" fillOpacity="0.4" />
          <circle cx="26" cy="30" r="3.5" fill="currentColor" fillOpacity="0.4" />
          <circle cx="44" cy="30" r="3.5" fill="currentColor" fillOpacity="0.4" />
          <path d="M 38 52 Q 62 46 68 32" strokeWidth="1.6" />
          <path d="M 34 85 Q 12 78 6 64" strokeWidth="1.6" />
          <path d="M 33 115 Q 65 108 72 90" strokeWidth="1.6" />
        </svg>

        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 relative z-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 16, filter: 'blur(3px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(3px)' }}
              transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
            >
              <DraggableProductCarousel
                seeAllLink={selectedCategory === 'all' ? '/shop' : `/shop?category=${selectedCategory}`}
                seeAllText={`See All ${selectedCategory === 'ghee' ? 'Ghee' : selectedCategory === 'oils' ? 'Oils' : 'Products'}`}
              >
                {topFilteredProducts.map((product) => (
                  <AnveshanProductCard
                    key={product.id}
                    product={product}
                    discountBadge={product.variants[0]?.saveText || '15%'}
                    customTopBadge={product.tag || '⭐ Best Seller'}
                    highlightTag={product.tagColor === 'teal' ? 'selling-fast' : 'top-rated'}
                    salesCountBadge={`${(product.reviewsCount / 1000).toFixed(1)}k+`}
                  />
                ))}
              </DraggableProductCarousel>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. "Why Choose BS Nutri?" SECTION (Luxury Organic Feature Cards) */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-[#FDFBF7] via-[#F6EFE2] to-[#FAF5EB] border-t border-b border-amber-200/60 relative overflow-hidden text-center">
        {/* Ambient Decorative Orbs */}
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-200/40 rounded-full blur-3xl" />

        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 relative z-1">
          
          <div className="inline-block px-3.5 py-1 rounded-full bg-amber-100/90 border border-amber-200 text-[#B07B37] text-xs font-bold uppercase tracking-wider mb-2.5 shadow-2xs">
            Pure Indian Roots
          </div>
          <h2 className="font-serif font-bold text-2xl sm:text-4xl text-[#00584B] mb-8 sm:mb-14">
            Why Choose BS Nutri?
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            {/* 1. Native Sourcing */}
            <div className="flex flex-col items-center text-center p-4 sm:p-6 bg-white/85 backdrop-blur-xs rounded-2xl border border-amber-200/70 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all">
              <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#00584B] mb-3 sm:mb-4 shadow-2xs">
                <svg viewBox="0 0 64 64" fill="none" className="w-8 h-8 sm:w-11 sm:h-11 stroke-[#00584B]" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M32 48v12M24 60h16M32 48c0-8-12-14-12-24a12 12 0 0 1 24 0c0 10-12 16-12 24z" />
                  <path d="M22 28c-4 0-8-4-8-8 0-6 6-10 12-10 2 0 4 .5 6 1.5 2-1 4-1.5 6-1.5 6 0 12 4 12 10 0 4-4 8-8 8" />
                  <circle cx="28" cy="24" r="1.5" fill="#00584B" />
                  <circle cx="36" cy="20" r="1.5" fill="#00584B" />
                  <circle cx="24" cy="18" r="1.5" fill="#00584B" />
                </svg>
              </div>
              <h3 className="font-heading font-extrabold text-xs sm:text-base text-[#00382B] mb-1">
                Native Sourcing
              </h3>
              <p className="text-[10px] sm:text-xs text-gray-600 max-w-xs leading-relaxed font-medium">
                Highest quality raw material from native regions all over India.
              </p>
            </div>

            {/* 2. Traditional Processing */}
            <div className="flex flex-col items-center text-center p-4 sm:p-6 bg-white/85 backdrop-blur-xs rounded-2xl border border-amber-200/70 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all">
              <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#00584B] mb-3 sm:mb-4 shadow-2xs">
                <svg viewBox="0 0 64 64" fill="none" className="w-8 h-8 sm:w-11 sm:h-11 stroke-[#00584B]" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M26 12h12M28 12v6h8v-6" />
                  <path d="M20 22c0-3 4-4 12-4s12 1 12 4c2 6 2 18-2 24-4 4-8 6-10 6s-6-2-10-6c-4-6-4-18-2-24z" />
                  <line x1="32" y1="6" x2="32" y2="12" />
                  <line x1="16" y1="48" x2="48" y2="48" />
                  <line x1="20" y1="20" x2="16" y2="48" />
                  <line x1="44" y1="20" x2="48" y2="48" />
                </svg>
              </div>
              <h3 className="font-heading font-extrabold text-xs sm:text-base text-[#00382B] mb-1">
                Traditional Processing
              </h3>
              <p className="text-[10px] sm:text-xs text-gray-600 max-w-xs leading-relaxed font-medium">
                Ancient food processing techniques to preserve natural nutrients and flavour.
              </p>
            </div>

            {/* 3. Extensive Quality Checks */}
            <div className="flex flex-col items-center text-center p-4 sm:p-6 bg-white/85 backdrop-blur-xs rounded-2xl border border-amber-200/70 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all">
              <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#00584B] mb-3 sm:mb-4 shadow-2xs">
                <svg viewBox="0 0 64 64" fill="none" className="w-8 h-8 sm:w-11 sm:h-11 stroke-[#00584B]" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M32 8l18 8v16c0 14-18 24-18 24S14 46 14 32V16l18-8z" />
                  <path d="M24 32l6 6 12-12" />
                </svg>
              </div>
              <h3 className="font-heading font-extrabold text-xs sm:text-base text-[#00382B] mb-1">
                Extensive Quality Checks
              </h3>
              <p className="text-[10px] sm:text-xs text-gray-600 max-w-xs leading-relaxed font-medium">
                Over 170 internal and third-party laboratory tests for purity.
              </p>
            </div>

            {/* 4. Better Rural Lives */}
            <div className="flex flex-col items-center text-center p-4 sm:p-6 bg-white/85 backdrop-blur-xs rounded-2xl border border-amber-200/70 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all">
              <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#00584B] mb-3 sm:mb-4 shadow-2xs">
                <svg viewBox="0 0 64 64" fill="none" className="w-8 h-8 sm:w-11 sm:h-11 stroke-[#00584B]" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="32" cy="20" r="8" />
                  <path d="M18 44c0-8 6-12 14-12s14 4 14 12" />
                  <path d="M32 44v14M24 58h16M12 32c-3 0-6 3-6 7 0 5 4 9 9 9M52 32c3 0 6 3 6 7 0 5-4 9-9 9" />
                </svg>
              </div>
              <h3 className="font-heading font-extrabold text-xs sm:text-base text-[#00382B] mb-1">
                Better Rural Lives
              </h3>
              <p className="text-[10px] sm:text-xs text-gray-600 max-w-xs leading-relaxed font-medium">
                Empowering smallholder farmers, creating village micro-economies.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5. "Native Ingredients. No Substitutes." (Warm Harvest Canvas) */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-[#FAF5EB] via-[#F4EDE0] to-[#EFE6D5] relative overflow-hidden border-b border-amber-200/60">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12">
          
          <div className="flex items-center justify-between mb-6 sm:mb-12">
            <div>
              <h2 className="font-serif font-bold text-2xl sm:text-4xl text-[#B07B37]">
                Native Ingredients. No Substitutes.
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 mt-1 font-medium">
                Purity at the source. Directly from certified organic farmers across Bharat.
              </p>
            </div>

            {/* Mobile Scroll Hint Arrow */}
            <span className="sm:hidden text-[11px] font-bold text-[#B07B37] bg-amber-100/90 px-2.5 py-1 rounded-full flex items-center gap-1 shadow-2xs border border-amber-200">
              <span>Swipe</span>
              <ArrowRight size={12} />
            </span>
          </div>

          {/* Left-Right Horizontal Scroll on Mobile / 4-Column Grid on Desktop */}
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-3 px-1">
            
            {/* Card 1: Where Does It Come From? */}
            <div className="w-[78vw] max-w-[280px] sm:w-auto shrink-0 snap-center relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md group border border-black/10">
              <img
                src="/assets/images/ghee_texture.webp"
                alt="Source Matters"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
              <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between text-white">
                <span className="text-[10px] sm:text-xs font-serif font-bold text-amber-300 uppercase tracking-wider">
                  Source Matters
                </span>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-lg leading-snug">
                    Where Does It Come From?
                  </h3>
                  <p className="text-[11px] text-gray-200 mt-1.5 font-medium leading-relaxed">
                    Because we know our farmers. <br />
                    <strong className="text-amber-300">And we know, you care.</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: What Do We Look For? */}
            <div className="w-[78vw] max-w-[280px] sm:w-auto shrink-0 snap-center relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md group border border-black/10">
              <img
                src="/assets/images/bilona_process.webp"
                alt="Pure Seeds"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
              <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between text-white">
                <span className="text-[10px] sm:text-xs font-serif font-bold text-amber-300 uppercase tracking-wider">
                  Native Heritage
                </span>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-lg leading-snug">
                    What Do We Look For?
                  </h3>
                  <p className="text-[11px] text-gray-200 mt-1.5 font-medium leading-relaxed">
                    Not high yield. Not lower cost. <br />
                    <strong className="text-amber-300">Just flavour, nutrition, and soul.</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3: Impurities, Out. Goodness, In. */}
            <div className="w-[78vw] max-w-[280px] sm:w-auto shrink-0 snap-center relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md group border border-black/10">
              <img
                src="/assets/images/mustard_oil.webp"
                alt="Goodness In"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
              <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between text-white">
                <span className="text-[10px] sm:text-xs font-serif font-bold text-amber-300 uppercase tracking-wider">
                  Unrefined Purity
                </span>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-lg leading-snug">
                    Impurities, Out. Goodness, In.
                  </h3>
                  <p className="text-[11px] text-gray-200 mt-1.5 font-medium leading-relaxed">
                    Only the best seeds &amp; purest milk make the cut. Zero preservatives.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 4: A2 Milk of Desi Cows */}
            <div className="w-[78vw] max-w-[280px] sm:w-auto shrink-0 snap-center relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md group border border-black/10">
              <img
                src="/assets/images/ghee.webp"
                alt="A2 Milk Desi Cows"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
              <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between text-white">
                <span className="text-[10px] sm:text-xs font-serif font-bold text-amber-300 uppercase tracking-wider">
                  Vedic Tradition
                </span>
                <div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-lg leading-snug">
                    A2 Milk of Desi Cows
                  </h3>
                  <p className="text-[11px] text-gray-200 mt-1.5 font-medium leading-relaxed">
                    From free-grazing native Indian cows with traditional Bilona churning.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. "Product in Focus: Explore Our Cold-Pressed Oils" (Botanical Earth Ambiance) */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#F0F6F2] via-[#F7FAF8] to-[#EAF2ED] relative overflow-hidden border-b border-emerald-100/90">
        {/* Soft Ambient Emerald Orbs */}
        <div className="pointer-events-none absolute top-10 right-1/4 w-[500px] h-[500px] bg-emerald-200/20 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 left-10 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl" />

        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 relative z-1">
          
          <div className="text-center mb-8">
            <span className="text-sm font-serif text-[#00584B] font-bold block">
              Product in Focus:
            </span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#00584B] mt-1">
              Explore Our Cold-Pressed Oils
            </h2>

            {/* Oil Filter Icons Pill Floating Bar */}
            <div className="inline-flex items-center justify-center gap-5 sm:gap-9 mt-6 overflow-x-auto no-scrollbar py-3 sm:py-3.5 px-6 sm:px-8 rounded-full bg-white/95 backdrop-blur-md border border-emerald-100/90 shadow-2xs max-w-full">
              {[
                { id: 'mustard', name: 'Yellow Mustard', icon: '💧' },
                { id: 'black-mustard', name: 'Black Mustard', icon: '🌿' },
                { id: 'coconut', name: 'Coconut', icon: '🥥' },
                { id: 'groundnut', name: 'Groundnut', icon: '🥜' },
                { id: 'sesame', name: 'Sesame', icon: '🌱' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveOilTab(item.id as any)}
                  className={`flex flex-col items-center pb-1 relative transition-all cursor-pointer ${
                    activeOilTab === item.id ? 'text-[#00584B] font-bold scale-105' : 'text-gray-500 hover:text-[#00584B]'
                  }`}
                >
                  <span className="text-xl sm:text-2xl mb-1">{item.icon}</span>
                  <span className="text-[11px] sm:text-xs font-medium tracking-tight">{item.name}</span>
                  {activeOilTab === item.id && (
                    <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 sm:h-1 bg-[#00584B] rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Oil Carousel with Dynamic Filter Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeOilTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <DraggableProductCarousel seeAllLink="/shop?category=oils" seeAllText="See All Oils">
                {filteredOilProducts.map((product) => (
                  <AnveshanProductCard
                    key={product.id}
                    product={product}
                    discountBadge={product.variants[0]?.saveText || '17%'}
                    customTopBadge={product.tag || '⭐ Best Seller'}
                    highlightTag={product.tagColor === 'teal' ? 'selling-fast' : 'top-rated'}
                    salesCountBadge={`${(product.reviewsCount / 1000).toFixed(1)}k+`}
                  />
                ))}
              </DraggableProductCarousel>
            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* 7. "Product in Focus: Explore Our Pure Desi Ghee" (Golden Vedic Bilona Butter Warmth) */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#FDF7E7] via-[#FFFDF8] to-[#FAF1D6] relative overflow-hidden border-b border-amber-200/60">
        {/* Soft Golden Honey Ambient Orbs */}
        <div className="pointer-events-none absolute top-10 left-1/4 w-[500px] h-[500px] bg-amber-300/25 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 right-10 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl" />

        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 relative z-1">
          
          <div className="text-center mb-8">
            <span className="text-sm font-serif text-[#00584B] font-bold block">
              Product in Focus:
            </span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#00584B] mt-1">
              Explore Our Pure Desi Cow Ghee
            </h2>

            {/* Ghee Filter Icons Pill Floating Bar */}
            <div className="inline-flex items-center justify-center gap-7 sm:gap-11 mt-6 overflow-x-auto no-scrollbar py-3 sm:py-3.5 px-7 sm:px-9 rounded-full bg-white/95 backdrop-blur-md border border-amber-200/80 shadow-2xs max-w-full">
              {[
                { id: '1l', name: '1L Glass Jar', icon: '🏺' },
                { id: '500ml', name: '500ml Jar', icon: '🥛' },
                { id: 'combo', name: 'Ghee Combo', icon: '🎁' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveGheeTab(item.id as any)}
                  className={`flex flex-col items-center pb-1 relative transition-all cursor-pointer ${
                    activeGheeTab === item.id ? 'text-[#00584B] font-bold scale-105' : 'text-gray-500 hover:text-[#00584B]'
                  }`}
                >
                  <span className="text-xl sm:text-2xl mb-1">{item.icon}</span>
                  <span className="text-[11px] sm:text-xs font-medium tracking-tight">{item.name}</span>
                  {activeGheeTab === item.id && (
                    <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 sm:h-1 bg-[#00584B] rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Ghee Carousel with Dynamic Filter Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGheeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <DraggableProductCarousel seeAllLink="/shop?category=ghee" seeAllText="See All Ghee">
                {filteredGheeProducts.map((product) => (
                  <AnveshanProductCard
                    key={product.id}
                    product={product}
                    discountBadge={product.variants[0]?.saveText || '17%'}
                    customTopBadge={product.tag || '⭐ Best Seller'}
                    highlightTag={product.tagColor === 'teal' ? 'selling-fast' : 'top-rated'}
                    salesCountBadge={`${(product.reviewsCount / 1000).toFixed(1)}k+`}
                  />
                ))}
              </DraggableProductCarousel>
            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* 8. "What Do Our Customers Say" GOOGLE REVIEWS SECTION */}
      <GoogleReviewsSection />

      {/* 9. VIDEO REELS */}
      <VideoReelsSection />

    </div>
  );
};
