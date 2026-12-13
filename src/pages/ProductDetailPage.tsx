import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Share2,
  ChevronLeft,
  ChevronRight,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  CheckCircle2,
  Plus,
  Minus,
  Check,
  ArrowRight,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import { productsData } from '../data/products';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ProductVariant } from '../types';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { getProductPaymentOptions } from '../utils/storeAutomation';
import confetti from 'canvas-confetti';

export const ProductDetailPage: React.FC<{ onOpenLabModal?: () => void }> = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, startBuyNow, setIsCartOpen } = useCart();
  const { user, openAuthModal } = useAuth();
  const [, setProductVersion] = useState(0);

  // Re-render when admin updates prices or payment options
  useEffect(() => {
    const onUpdate = () => setProductVersion(v => v + 1);
    window.addEventListener('bs_nutri_products_updated', onUpdate);
    window.addEventListener('bs_nutri_config_updated', onUpdate);
    return () => {
      window.removeEventListener('bs_nutri_products_updated', onUpdate);
      window.removeEventListener('bs_nutri_config_updated', onUpdate);
    };
  }, []);

  // Find active product
  const product = productsData.find((p) => p.id === id) || productsData[0];

  // Category detection for dynamic PDP storytelling & images
  const isOil =
    (product.categorySlug && product.categorySlug === 'oils') ||
    product.category.toLowerCase().includes('oil') ||
    product.category.toLowerCase().includes('tel') ||
    product.name.toLowerCase().includes('oil') ||
    product.name.toLowerCase().includes('tel') ||
    product.name.toLowerCase().includes('mustard') ||
    product.name.toLowerCase().includes('mustord') ||
    product.name.toLowerCase().includes('coconut') ||
    product.name.toLowerCase().includes('groundnut') ||
    product.name.toLowerCase().includes('til');

  const isGhee =
    !isOil &&
    ((product.categorySlug && product.categorySlug === 'ghee') ||
      product.category.toLowerCase().includes('ghee') ||
      product.name.toLowerCase().includes('ghee'));

  // Ensure oil products never fallback to ghee jars
  const primaryProductImage =
    isOil && (!product.image || product.image.includes('ghee'))
      ? '/assets/images/products/Black mustred/Artboard 1.png'
      : (product.image || (isOil ? '/assets/images/products/Black mustred/Artboard 1.png' : '/assets/images/products/Cow Ghee/Artboard 2.png'));

  // Rich Gallery Images for PDP
  const galleryImages = product.images && product.images.length > 0 && !product.images.some(u => isOil && u.includes('Cow Ghee'))
    ? product.images.map((url, idx) => ({
        id: idx + 1,
        url,
        title: `${product.shortName || product.name} View ${idx + 1}`
      }))
    : isOil
      ? [
          { id: 1, url: primaryProductImage, title: 'Cold-Pressed Native Lakdi Ghani Oil' },
          { id: 2, url: '/assets/images/products/Black mustred/Artboard 3.png', title: 'Traditional Wooden Kolhu Cold Extraction' },
          { id: 3, url: '/assets/images/products/Black mustred/Artboard 4.png', title: 'Purity & Lab Certified Test Report' },
          { id: 4, url: '/assets/images/products/Black mustred/Artboard 2.png', title: 'Nutrition Facts & Details' }
        ]
      : [
          { id: 1, url: primaryProductImage, title: 'Pure Vedic A2 Desi Cow Ghee' },
          { id: 2, url: '/assets/images/products/Cow Ghee/Artboard 3.png', title: 'Traditional Bilona Hand-Churned Method' },
          { id: 3, url: '/assets/images/products/Cow Ghee/Artboard 4.png', title: 'Granular Danedar Texture & Aroma' },
          { id: 4, url: '/assets/images/products/Cow Ghee/Artboard 1.png', title: 'NABL Certified Nutritional Profile' }
        ];

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Variant selector
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0] || {
      id: '500ml',
      size: '500ml Jar',
      price: 1250,
      originalPrice: 1500,
      saveText: '17% OFF'
    }
  );

  useEffect(() => {
    if (product.variants && product.variants.length > 0) {
      setSelectedVariant(product.variants[0]);
    }
    setActiveImageIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  // Quantity
  const [quantity, setQuantity] = useState(1);

  // Copied toast state
  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Accordion state for Benefits
  const [benefitsOpen, setBenefitsOpen] = useState(true);

  // FAQ open index state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Sticky Bottom Bar visibility on scroll
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText('APP17');
    setCopiedCoupon(true);
    setTimeout(() => setCopiedCoupon(false), 2500);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    addToCart(product, selectedVariant, quantity, true);
    confetti({ particleCount: 35, spread: 60, origin: { y: 0.85 } });
  };

  const handleBuyNow = () => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    startBuyNow(product, selectedVariant, quantity);
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollToImage = (idx: number) => {
    if (!sliderRef.current) return;
    const targetIdx = Math.max(0, Math.min(idx, galleryImages.length - 1));
    setActiveImageIndex(targetIdx);
    const width = sliderRef.current.clientWidth;
    sliderRef.current.scrollTo({
      left: targetIdx * width,
      behavior: 'smooth'
    });
  };

  const handleSliderScroll = () => {
    if (!sliderRef.current) return;
    const scrollLeft = sliderRef.current.scrollLeft;
    const width = sliderRef.current.clientWidth;
    if (width > 0) {
      const newIndex = Math.round(scrollLeft / width);
      if (newIndex >= 0 && newIndex < galleryImages.length && newIndex !== activeImageIndex) {
        setActiveImageIndex(newIndex);
      }
    }
  };

  const nextImage = () => {
    scrollToImage((activeImageIndex + 1) % galleryImages.length);
  };

  const prevImage = () => {
    scrollToImage((activeImageIndex - 1 + galleryImages.length) % galleryImages.length);
  };

  // Keyboard navigation for image gallery
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === 'ArrowLeft') {
        prevImage();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageIndex, galleryImages.length]);

  // Real Variant Display Options for active product
  const activeVariants = product.variants && product.variants.length > 0 
    ? product.variants 
    : [
        { id: '1L', size: '1 Litre', price: 2400, originalPrice: 2800, saveText: '14% OFF' }
      ];

  const parseVariantParts = (v: ProductVariant) => {
    if (v.packaging) {
      const sizeOnly = v.size.replace(`• ${v.packaging}`, '').replace(v.packaging, '').trim();
      return { sizeLabel: sizeOnly || v.size, packagingLabel: v.packaging };
    }
    if (v.size.includes('•')) {
      const [left, right] = v.size.split('•').map((s) => s.trim());
      return { sizeLabel: left || v.size, packagingLabel: right || '' };
    }
    const knownPkgs = ['Glass Jar', 'Plastic Jar', 'Glass Bottle', 'Plastic Bottle', 'Tin / Can', 'Stand-Up Pouch', 'Combo Pack'];
    const found = knownPkgs.find((p) => v.size.toLowerCase().includes(p.toLowerCase()));
    if (found) {
      return {
        sizeLabel: v.size.replace(new RegExp(found, 'i'), '').replace(/[()-]/g, ' ').trim() || v.size,
        packagingLabel: found
      };
    }
    return { sizeLabel: v.size, packagingLabel: '' };
  };

  const calculatePerLitre = (v: ProductVariant) => {
    const lower = v.size.toLowerCase();
    if (lower.includes('500gm') || lower.includes('500 gm') || lower.includes('500g')) return `₹${(v.price * 2).toLocaleString('en-IN')}/kg`;
    if (lower.includes('250gm') || lower.includes('250 gm') || lower.includes('250g')) return `₹${(v.price * 4).toLocaleString('en-IN')}/kg`;
    if (lower.includes('1 kg') || lower.includes('1kg')) return `₹${v.price.toLocaleString('en-IN')}/kg`;
    if (lower.includes('500ml') || lower.includes('500 ml')) return `₹${(v.price * 2).toLocaleString('en-IN')}/L`;
    if (lower.includes('200ml') || lower.includes('200 ml')) return `₹${(v.price * 5).toLocaleString('en-IN')}/L`;
    if (lower.includes('1l') || lower.includes('1 litre')) return `₹${v.price.toLocaleString('en-IN')}/L`;
    if (lower.includes('2l') || lower.includes('2 litre')) return `₹${Math.round(v.price / 2).toLocaleString('en-IN')}/L`;
    if (lower.includes('2.5l')) return `₹${Math.round(v.price / 2.5).toLocaleString('en-IN')}/L`;
    if (lower.includes('5l') || lower.includes('5 litre')) return `₹${Math.round(v.price / 5).toLocaleString('en-IN')}/L`;
    return `₹${v.price.toLocaleString('en-IN')}/unit`;
  };

  const selectedParts = parseVariantParts(selectedVariant);

  // Best Price with PURE15 (15% OFF)
  const bestDiscountedPrice = Math.round(selectedVariant.price * 0.85);

  // Dynamic FAQ list based on product category (Oil vs Ghee)
  const faqs = isOil
    ? [
        {
          q: `Why is BS Nutri ${product.shortName || product.name} different from supermarket refined oils?`,
          a: 'Unlike industrial refined oils extracted using extreme heat (200°C+) and chemical solvents like hexane, BS Nutri oils are cold-pressed in traditional wooden kolhu (Lakdi Ghani) under 38°C. This preserves 100% of natural vitamins, rich authentic pungent aroma, and heart-healthy essential fatty acids.'
        },
        {
          q: 'Is this oil 100% pure, unrefined and chemical-free?',
          a: 'Yes, 100%. Our wood-pressed oil is unrefined, unbleached, and contains 0% mineral oil, zero chemical preservatives, and certified 0% argemone contamination. It is simply filtered through natural cotton cloth and bottled pure.'
        },
        {
          q: 'Can this oil be used for daily Indian cooking, tadka and deep-frying?',
          a: 'Yes! Authentic cold-pressed wood-ghani oil has a naturally high smoke point, making it safe, flavorful, and nutritious for Indian high-heat cooking, traditional dal tadka, daily curries, and pickling.'
        },
        {
          q: 'Can this oil be used for body or hair massage?',
          a: 'Definitely. Because it is unrefined and raw cold-pressed, it retains natural vitamin E and plant phytosterols, making it deeply nourishing for skin hydration, scalp stimulation, and traditional baby massages.'
        },
        {
          q: 'How do I know this oil is pure?',
          a: 'Every single batch of BS Nutri oil is tested in NABL-accredited government-approved laboratories for purity, fatty acid profiling, and absence of heavy metals or adulterants.'
        },
        {
          q: 'What is the shelf life of this cold-pressed oil?',
          a: 'Since our oils are 100% pure without artificial chemical preservatives, they stay freshest for 12 months when stored in a cool, dry place away from direct sunlight.'
        }
      ]
    : [
        {
          q: `Why is BS Nutri ${product.shortName || 'A2 Desi Cow Ghee'} costlier than other ghee?`,
          a: 'Unlike industrial ghee made from leftover butter/cream, our A2 ghee is handcrafted through the traditional 5-step Vedic Bilona method. It requires approximately 25-30 litres of pure A2 milk from free-grazing indigenous Gir cows to produce just 1 litre of bilona ghee in small artisanal batches.'
        },
        {
          q: 'What is A2 ghee and why does it matter?',
          a: 'A2 ghee is made from the milk of indigenous Indian cow breeds containing pure A2 beta-casein protein, completely free from the inflammatory BCM-7 protein found in foreign A1 hybrid cows. It is gentle on digestion and suitable even for lactose-sensitive individuals.'
        },
        {
          q: 'What should the consistency of my ghee be?',
          a: 'Pure Vedic Bilona Ghee naturally features a golden, granular (Daanedaar) texture at room temperature. Its consistency can change naturally with seasonal temperature variations without compromising its nutritional value.'
        },
        {
          q: 'How can we test if our ghee is pure?',
          a: 'You can perform a simple palm test: authentic pure ghee melts instantly at body temperature (36°C-37°C). Furthermore, every batch of BS Nutri ghee comes with an authentic NABL-accredited laboratory test report verifying zero adulteration and 0% palm oil.'
        },
        {
          q: 'How do I know your ghee is pure?',
          a: 'Every single batch undergoes over 40+ rigorous quality tests in certified laboratories, NMR lipid profiling, and is packed in food-grade sterilised glass jars to prevent any chemical leeching.'
        },
        {
          q: 'What are the cows fed?',
          a: 'Our indigenous Gir cows graze freely in natural open pastures and are fed a wholesome diet of organic green fodder, seasonal herbs, and clean freshwater with zero hormonal injections or antibiotics.'
        },
        {
          q: 'How is the taste different from other ghee?',
          a: 'Our ghee has a rich, nutty, authentic aroma with a melt-in-the-mouth granular texture, reminiscent of homemade grandmother’s bilona ghee.'
        }
      ];

  return (
    <div className="bg-transparent min-h-screen font-sans text-gray-900 pb-20 relative">
      
      {/* 1. Top Breadcrumbs */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3 text-xs text-gray-500 font-medium">
        <Link to="/" className="hover:text-[#00584B]">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-[#00584B]">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-[#00584B] font-bold">{product.name}</span>
      </div>

      {/* 2. Main Product Showcase (Desktop 2-Column Layout) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* LEFT COLUMN: Main Gallery & Thumbnails Slider (Sticky only on desktop) */}
          <div className="lg:col-span-6 flex flex-col items-center lg:sticky lg:top-24 w-full">
            
            {/* Main Image Stage - 100% Native Mobile Touch Swipe + Desktop Controls */}
            <div className="w-full aspect-square max-w-[540px] bg-[#FAF8F5] rounded-2xl border border-amber-100 relative overflow-hidden shadow-xs select-none group">
              
              {/* Floating Overlay Navigation Arrows */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      prevImage();
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 text-gray-800 shadow-md border border-gray-100 flex items-center justify-center hover:bg-white hover:scale-110 active:scale-95 transition-all cursor-pointer opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      nextImage();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 text-gray-800 shadow-md border border-gray-100 flex items-center justify-center hover:bg-white hover:scale-110 active:scale-95 transition-all cursor-pointer opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Native Hardware-Accelerated Touch Snap Track */}
              <div
                ref={sliderRef}
                onScroll={handleSliderScroll}
                className="w-full h-full flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar touch-pan-x"
                style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
              >
                {galleryImages.map((img, idx) => (
                  <div
                    key={img.id || idx}
                    className="w-full h-full shrink-0 snap-center flex items-center justify-center p-6 sm:p-10 select-none"
                  >
                    <img
                      src={img.url}
                      alt={img.title || product.name}
                      className="max-h-full max-w-full object-contain drop-shadow-md select-none pointer-events-none"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>

              {/* Dynamic Bottom Dots Indicator */}
              {galleryImages.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full pointer-events-auto">
                  {galleryImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => scrollToImage(idx)}
                      className={`rounded-full transition-all duration-300 cursor-pointer ${
                        activeImageIndex === idx
                          ? 'w-5 h-1.5 bg-white shadow-xs'
                          : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/90'
                      }`}
                      aria-label={`Go to image ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Thumbnails Row with Navigation Arrows */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 mt-4 w-full max-w-[540px]">
              <button
                onClick={prevImage}
                className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-50 active:scale-95 shadow-2xs cursor-pointer shrink-0 transition-transform"
                aria-label="Previous image"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-1 px-1 scroll-smooth">
                {galleryImages.map((img, idx) => (
                  <button
                    key={img.id}
                    onClick={() => scrollToImage(idx)}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden p-1 border-2 transition-all cursor-pointer bg-white shrink-0 ${
                      activeImageIndex === idx
                        ? 'border-[#00584B] ring-2 ring-[#00584B]/30 shadow-md scale-105'
                        : 'border-gray-200 hover:border-gray-400 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt={img.title} className="w-full h-full object-contain pointer-events-none" />
                  </button>
                ))}
              </div>

              <button
                onClick={nextImage}
                className="w-8 h-8 rounded-full bg-white border border-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-50 active:scale-95 shadow-2xs cursor-pointer shrink-0 transition-transform"
                aria-label="Next image"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Product Meta, Pricing, Variants & Purchase Actions */}
          <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-5 text-left">
            
            {/* Title & Share Icon Header */}
            <div>
              <div className="flex items-start justify-between gap-3">
                <h1 className="font-serif font-black text-2xl sm:text-4xl text-gray-900 tracking-tight leading-tight">
                  {product.name}
                </h1>
                
                <button
                  onClick={handleShare}
                  className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center shrink-0 transition-colors relative cursor-pointer"
                  title="Share product"
                >
                  <Share2 size={18} />
                  {copiedShare && (
                    <span className="absolute -bottom-7 right-0 text-[10px] bg-black text-white px-2 py-0.5 rounded shadow-md whitespace-nowrap">
                      Link Copied!
                    </span>
                  )}
                </button>
              </div>

              {/* Sub-tagline uppercase */}
              <p className="text-[10px] sm:text-[11px] font-bold tracking-wider text-[#00584B] uppercase mt-1.5 leading-relaxed">
                {product.subtitle
                  ? product.subtitle.toUpperCase()
                  : isOil
                    ? '100% TRADITIONAL WOOD-PRESSED IN VILLAGE KOLHU | COLD-EXTRACTED UNDER 38°C | UNREFINED & ZERO CHEMICALS'
                    : isGhee
                      ? 'MILK FROM INDIGENOUS GIR COWS OF GUJARAT | BILONA-CHURNED FROM CURD | NATURALLY RICH IN CLA & BUTYRIC ACID'
                      : '100% NATIVE PURE & CHEMICAL-FREE | NABL LAB TESTED | ZERO CHEMICALS'}
              </p>

              {/* Rating Star Badge */}
              <div className="flex items-center gap-1.5 mt-2">
                <div className="flex items-center gap-1 text-amber-500 font-bold text-xs sm:text-sm">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span>4.9</span>
                </div>
                <span className="text-xs text-gray-500 font-medium">
                  ({product.reviewsCount || 1331} reviews)
                </span>
              </div>
            </div>

            {/* Big Price Display */}
            <div className="pt-1">
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
                  ₹{selectedVariant.price.toLocaleString('en-IN')}
                </span>
                {selectedVariant.originalPrice > selectedVariant.price && (
                  <span className="text-base sm:text-lg text-gray-400 line-through">
                    ₹{selectedVariant.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <span className="text-[10px] sm:text-xs text-gray-500 block font-medium mt-0.5">
                MRP (Incl. of all taxes)
              </span>
            </div>

            {/* Best Price Pill */}
            <div className="w-fit">
              <div className="inline-flex items-center gap-1.5 bg-[#00483E] text-white px-3.5 py-1.5 rounded-md text-xs font-bold shadow-2xs">
                <span>Best Price ₹{bestDiscountedPrice.toLocaleString('en-IN')}</span>
                <span className="text-emerald-200 font-normal">with PURE15</span>
              </div>
            </div>

            {/* Select Variant Section */}
            <div className="pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                  Select Size &amp; Packaging
                </span>
                {selectedParts.packagingLabel && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ECF7F2] border border-[#BCE4D0] text-[#00483E] text-[11px] font-bold">
                    <span>Packaged in:</span>
                    <span className="font-black">{selectedParts.packagingLabel}</span>
                  </span>
                )}
              </div>

              <div className={`grid gap-2.5 ${activeVariants.length === 1 ? 'grid-cols-1' : activeVariants.length === 2 ? 'grid-cols-2' : activeVariants.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'}`}>
                {activeVariants.map((v, idx) => {
                  const isSelected = selectedVariant.id ? selectedVariant.id === v.id : selectedVariant === v;
                  const { sizeLabel, packagingLabel } = parseVariantParts(v);
                  const isGlass = packagingLabel.toLowerCase().includes('glass');
                  return (
                    <button
                      key={v.id || idx}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`p-2.5 sm:p-3 rounded-xl border text-left transition-all cursor-pointer relative ${
                        isSelected
                          ? 'border-2 border-[#00483E] bg-[#F7FAF8] shadow-xs'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      {/* Variant Size Badge */}
                      <span className="block font-heading font-extrabold text-xs text-gray-900 leading-tight">
                        {sizeLabel}
                      </span>

                      {packagingLabel && (
                        <span
                          className={`inline-block mt-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                            isGlass
                              ? 'bg-emerald-50 text-[#00584B] border-emerald-200'
                              : 'bg-amber-50 text-amber-900 border-amber-200'
                          }`}
                        >
                          {packagingLabel}
                        </span>
                      )}

                      {/* Price & Unit Price */}
                      <div className="mt-1.5 flex items-baseline gap-1 flex-wrap">
                        <span className="font-heading font-black text-xs sm:text-sm text-gray-900">
                          ₹{v.price}
                        </span>
                        {v.originalPrice > v.price && (
                          <span className="text-[10px] text-gray-400 line-through">
                            ₹{v.originalPrice}
                          </span>
                        )}
                        {v.saveText && (
                          <span className="text-[9px] font-bold text-red-600">
                            {v.saveText}
                          </span>
                        )}
                      </div>

                      <span className="text-[10px] text-gray-500 font-medium block mt-0.5">
                        {calculatePerLitre(v)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* App Exclusive Discount Box */}
            <div className="bg-[#ECF7F2] border border-[#BCE4D0] rounded-xl p-3.5 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-extrabold text-[#00483E]">
                    Unlock 17% OFF (15% + 2% extra on APP-only)
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border border-dashed border-[#00584B] bg-white/90 px-3 py-1.5 rounded-lg text-xs">
                <span className="font-mono text-gray-700">
                  Use code: <strong className="text-[#00584B] font-extrabold">APP17</strong>
                </span>
                <button
                  onClick={handleCopyCoupon}
                  className="text-[11px] font-bold text-[#00584B] underline hover:text-[#00382B] cursor-pointer"
                >
                  {copiedCoupon ? '✓ Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Quantity Stepper & CTA Buttons */}
            <div className="flex flex-col gap-2.5 pt-2">
              <div className="flex items-center gap-2.5">
                {/* Stepper */}
                <div className="flex items-center justify-between border border-gray-300 rounded-xl overflow-hidden bg-white px-2 py-1 h-12 w-28 shrink-0 shadow-2xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center font-bold text-gray-600 hover:bg-gray-100 rounded text-base cursor-pointer active:scale-95"
                  >
                    -
                  </button>
                  <span className="font-bold text-sm text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center font-bold text-gray-600 hover:bg-gray-100 rounded text-base cursor-pointer active:scale-95"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart Button */}
                <motion.button
                  onClick={handleAddToCart}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 h-12 bg-[#00483E] hover:bg-[#00382B] text-white font-serif font-bold text-sm rounded-xl shadow-xs flex items-center justify-center transition-all cursor-pointer"
                >
                  Add to cart
                </motion.button>
              </div>

              {/* Buy Now Button */}
              <motion.button
                onClick={handleBuyNow}
                whileTap={{ scale: 0.97 }}
                className="w-full h-12 bg-[#E5A93C] hover:bg-[#d6982b] text-[#00382B] font-serif font-extrabold text-sm rounded-xl shadow-xs flex items-center justify-center transition-all cursor-pointer"
              >
                Buy Now
              </motion.button>

              {/* Product Payment Options Indicator */}
              {(() => {
                const payOpts = getProductPaymentOptions(product);
                return (
                  <div className="p-3 rounded-xl bg-[#FAF7F0] border border-amber-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-gray-700">Payment Options:</span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`px-2.5 py-1 rounded-lg font-bold text-[11px] border ${
                          payOpts.cod
                            ? 'bg-amber-50 text-amber-900 border-amber-300'
                            : 'bg-gray-100 text-gray-400 border-gray-200 line-through'
                        }`}
                      >
                        💵 {payOpts.cod ? 'Cash on Delivery Available' : 'COD Unavailable'}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-lg font-bold text-[11px] border ${
                          payOpts.online
                            ? 'bg-emerald-50 text-[#00584B] border-emerald-300'
                            : 'bg-gray-100 text-gray-400 border-gray-200 line-through'
                        }`}
                      >
                        💳 {payOpts.online ? 'Online UPI / Card Gateway' : 'Online Pay Disabled'}
                      </span>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* BUY ON TRUSTED MARKETPLACES (Amazon & Flipkart) */}
            <div className="pt-3 pb-1 border-t border-gray-100">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  Also Available On Trusted Marketplaces:
                </span>
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  ✓ 100% Genuine Certified
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {/* Amazon India */}
                <a
                  href={`https://www.amazon.in/s?k=BS+Nutri+${encodeURIComponent(product.shortName || product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 py-2.5 px-3 rounded-2xl border border-amber-300/80 bg-gradient-to-b from-[#FFFDF9] to-[#FFF6E9] hover:border-[#FF9900] hover:shadow-md transition-all group active:scale-95 cursor-pointer shadow-2xs"
                >
                  <div className="w-6 h-6 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#232F3E]">
                      <path d="M15.42 16.5c-2.38 1.77-5.84 2.71-8.83 2.71-4.2 0-7.98-1.57-10.84-4.2-.22-.2-.03-.5.23-.34 3.09 1.83 6.94 2.93 10.9 2.93 2.66 0 5.6-.57 8.28-1.74.41-.18.73.28.26.64zM16.32 15.3c-.3-.39-1.99-.19-2.75-.1-.23.03-.27-.17-.06-.31 1.34-.96 3.53-.68 3.8-.35.26.33-.07 2.54-1.34 3.61-.2.17-.38.08-.29-.14.3-.73.94-2.32.64-2.71zM21.57 7.74c-.23-.3-.6-.53-.98-.53-.55 0-1.02.43-1.02 1.02v.03c0 2.22-1.36 3.84-3.53 3.84-1.63 0-2.83-1.08-2.83-2.93 0-2.48 1.87-3.8 4.29-3.8.44 0 .91.04 1.35.12.33.06.63-.19.63-.52V4.8c0-.31-.22-.58-.52-.64-1.04-.21-2.18-.31-3.32-.31-3.84 0-6.7 2.1-6.7 5.76 0 3.32 2.37 5.48 5.6 5.48 1.87 0 3.44-.81 4.29-2.07v1.39c0 .4.32.72.72.72h1.03c.4 0 .72-.32.72-.72V8.46c0-.28-.09-.53-.24-.72z"/>
                    </svg>
                  </div>
                  <div className="leading-tight text-left">
                    <span className="text-[9px] text-gray-500 font-bold uppercase block tracking-tight">Buy on</span>
                    <span className="font-black text-xs text-[#232F3E] flex items-center gap-1">
                      Amazon <span className="text-[#FF9900] text-[9px] font-black">Prime</span>
                    </span>
                  </div>
                </a>

                {/* Flipkart */}
                <a
                  href={`https://www.flipkart.com/search?q=BS+Nutri+${encodeURIComponent(product.shortName || product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 py-2.5 px-3 rounded-2xl border border-blue-200 bg-gradient-to-b from-[#FAFDFE] to-[#EEF5FF] hover:border-[#2874F0] hover:shadow-md transition-all group active:scale-95 cursor-pointer shadow-2xs"
                >
                  <div className="w-6 h-6 flex items-center justify-center bg-[#2874F0] text-[#FFE11B] rounded-lg font-serif font-black text-xs shadow-2xs">
                    f
                  </div>
                  <div className="leading-tight text-left">
                    <span className="text-[9px] text-gray-500 font-bold uppercase block tracking-tight">Buy on</span>
                    <span className="font-black text-xs text-[#2874F0] flex items-center gap-1">
                      Flipkart <span className="text-[#F39C12] text-[9px] font-black">⚡ Assured</span>
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* PRODUCT DESCRIPTION */}
            <div className="pt-4 border-t border-gray-100">
              <h3 className="font-heading font-extrabold text-xs text-gray-900 uppercase tracking-wider mb-2">
                PRODUCT DESCRIPTION
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed font-normal">
                {product.description}
              </p>
              {product.perks && product.perks.length > 0 && (
                <div className="mt-3 space-y-1.5 bg-amber-50/60 p-3 rounded-xl border border-amber-200/60">
                  <span className="text-[11px] font-bold text-[#00382B] block">Key Vedic Purity Highlights:</span>
                  <ul className="space-y-1 text-xs text-gray-700">
                    {product.perks.map((perk, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-1.5">
                        <Check size={13} className="text-[#00584B] shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* 4 Trust Badges Strip (Screenshot 2 exact icons) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100 text-center">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-[#00483E] flex items-center justify-center mb-1.5">
                  <Truck size={20} />
                </div>
                <span className="text-[11px] font-bold text-gray-800 leading-tight">
                  Free Shipping on Orders Above ₹499
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-[#00483E] flex items-center justify-center mb-1.5">
                  <Headphones size={20} />
                </div>
                <span className="text-[11px] font-bold text-gray-800 leading-tight">
                  360° Customer Support
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-[#00483E] flex items-center justify-center mb-1.5">
                  <RotateCcw size={20} />
                </div>
                <span className="text-[11px] font-bold text-gray-800 leading-tight">
                  Up to 5 Days Return
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-[#00483E] flex items-center justify-center mb-1.5">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-[11px] font-bold text-gray-800 leading-tight">
                  40+ Quality Checks
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Story Section */}
      <section className="py-12 sm:py-16 bg-[#FAF7F0] border-t border-b border-amber-200/60 mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <h2 className="font-serif font-bold text-2xl sm:text-4xl text-[#00584B] mb-8 sm:mb-12">
            {isOil ? 'From Native Fields To Wooden Ghani' : 'Where Happy Cows Graze'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            
            {/* Card 1 */}
            <div className="bg-white rounded-2xl overflow-hidden border border-amber-200/80 shadow-xs flex flex-col justify-between p-6 text-center">
              <div>
                <h3 className="font-serif font-black text-xl text-[#00382B]">
                  {isOil ? 'Single-Origin Native Seeds' : 'Our Own Curd Culture.'}
                </h3>
                <p className="text-xs text-gray-600 font-medium mt-1">
                  {isOil ? 'Organically grown with zero chemical sprays.' : "Your gut's best friend."}
                </p>
              </div>

              <div className="my-6 aspect-square rounded-full overflow-hidden max-w-[220px] mx-auto border-4 border-amber-100 shadow-inner">
                <img
                  src={isOil ? '/assets/images/mustard_oil.jpg' : '/assets/images/culinary_feast.jpg'}
                  alt={isOil ? 'Native Seeds' : 'Curd Culture'}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl overflow-hidden border border-amber-200/80 shadow-xs flex flex-col justify-between p-6 text-center">
              <div>
                <h3 className="font-serif font-black text-xl text-[#00382B]">
                  {isOil ? 'Traditional Lakdi Ghani' : 'Farm To Spoon'}
                </h3>
                <p className="text-xs text-gray-600 font-medium mt-1">
                  {isOil
                    ? 'Cold-extracted in wooden kolhu at slow RPM under 38°C.'
                    : 'Sourced from the fields of Gujarat, Rajasthan & Madhya Pradesh.'}
                </p>
              </div>

              <div className="my-6 rounded-xl overflow-hidden max-w-[260px] mx-auto border border-amber-100 shadow-2xs aspect-4/3">
                <img
                  src={isOil ? '/assets/images/mustard_pour.jpg' : '/assets/images/bilona_process.jpg'}
                  alt={isOil ? 'Cold-Pressed Extraction' : 'Happy Indigenous Gir Cows'}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#00483E] text-white rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between p-6 text-center">
              <div>
                <h3 className="font-serif font-black text-xl text-white">
                  {isOil ? '100% Unrefined Purity' : 'Tastes Like Home'}
                </h3>
                <p className="text-xs text-emerald-200 font-medium mt-1">
                  {isOil ? 'Natural pungent aroma, 0% argemone & zero mineral oil.' : 'Daanedaar texture.'}
                </p>
              </div>

              <div className="my-6 rounded-xl overflow-hidden max-w-[240px] mx-auto border border-white/20 aspect-video shadow-md">
                <img
                  src={isOil ? primaryProductImage : '/assets/images/ghee_texture.jpg'}
                  alt={isOil ? 'Pure Cold Pressed Oil' : 'Daanedaar Ghee Texture'}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. "Uses" & "BENEFITS" Section */}
      <section className="py-12 sm:py-16 max-w-[1100px] mx-auto px-4 sm:px-6">
        
        {/* Uses */}
        <div className="text-center mb-12">
          <h2 className="font-serif font-black text-2xl sm:text-4xl text-[#00584B] mb-6">
            Uses
          </h2>

          <div className="max-w-2xl mx-auto text-left space-y-3.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
            {isOil ? (
              <>
                <p className="flex items-start gap-2">
                  <span className="text-[#00584B] font-bold">•</span>
                  <span>Perfect for daily Indian tadka, sautéing, and curries for an authentic pungent native aroma.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#00584B] font-bold">•</span>
                  <span>Its naturally high smoke point makes it safe and ideal for traditional pickling and deep-frying.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#00584B] font-bold">•</span>
                  <span>Excellent for traditional scalp massage, boosting healthy blood circulation and strong hair roots.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#00584B] font-bold">•</span>
                  <span>Natural full-body and winter baby massage to deeply hydrate skin and protect the skin barrier.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#00584B] font-bold">•</span>
                  <span>Used in Ayurvedic Gandusha (oil pulling) for oral wellness, healthy gums and fresh breath.</span>
                </p>
              </>
            ) : (
              <>
                <p className="flex items-start gap-2">
                  <span className="text-[#00584B] font-bold">•</span>
                  <span>Stir a spoonful into warm milk each morning to support gut health and digestion.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#00584B] font-bold">•</span>
                  <span>Its high smoke point makes it ideal for everything from tempering to deep-frying.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#00584B] font-bold">•</span>
                  <span>Drizzle over hot dal, khichdi or rotis for that homely aroma and flavour.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#00584B] font-bold">•</span>
                  <span>Massaging a little onto skin for a natural glow, is a time-tested ritual.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-[#00584B] font-bold">•</span>
                  <span>Gentle and nourishing enough for daily baby massages, thanks to its natural moisturising properties.</span>
                </p>
              </>
            )}
          </div>
        </div>

        {/* Accordion: BENEFITS */}
        <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-xs">
          <button
            onClick={() => setBenefitsOpen(!benefitsOpen)}
            className="w-full p-4 sm:p-5 flex items-center justify-between text-left font-heading font-black text-sm uppercase tracking-wider text-gray-900 bg-gray-50/80 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <span>BENEFITS</span>
            <span>{benefitsOpen ? '▲' : '▼'}</span>
          </button>

          {benefitsOpen && (
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {isOil ? (
                <>
                  {/* Oil Benefit 1: Lakdi Ghani Advantage */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-full border-2 border-[#00584B] text-[#00584B] font-serif font-black text-sm flex items-center justify-center shrink-0">
                      🌿
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-xs sm:text-sm text-gray-900 mb-1">
                        The Lakdi Ghani advantage.
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-normal">
                        Cold-pressed in traditional village wooden mortars (Kolhu) at slow RPM below 38°C without friction heat or chemical solvents. This preserves 100% of natural plant phytosterols, enzymes, and pungent native aroma.
                      </p>
                    </div>
                  </div>

                  {/* Oil Benefit 2: Healthy MUFA Profile */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-full border-2 border-[#00584B] text-[#00584B] font-serif font-black text-sm flex items-center justify-center shrink-0">
                      💖
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-xs sm:text-sm text-gray-900 mb-1">
                        Heart-healthy fatty acid profile.
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-normal">
                        Naturally rich in Monounsaturated Fatty Acids (MUFA), Omega-3 and Omega-6 essential fatty acids in an ideal physiological ratio, supporting cardiovascular health and balanced cholesterol levels.
                      </p>
                    </div>
                  </div>

                  {/* Oil Benefit 3: 100% Unrefined Purity */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-full border-2 border-[#00584B] text-[#00584B] font-serif font-black text-base flex items-center justify-center shrink-0">
                      🛡️
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-xs sm:text-sm text-gray-900 mb-1">
                        100% Unrefined &amp; Chemical-Free.
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-normal">
                        Zero chemical refining, zero hexane, zero mineral oil or synthetic deodorization. Laboratory certified with 0% argemone contamination for everyday peace of mind.
                      </p>
                    </div>
                  </div>

                  {/* Oil Benefit 4: Natural Vitamin E */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-full border-2 border-[#00584B] text-[#00584B] font-serif font-black text-sm flex items-center justify-center shrink-0">
                      ✨
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-xs sm:text-sm text-gray-900 mb-1">
                        Natural Vitamin E &amp; Antioxidants.
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-normal">
                        Packed with natural alpha-tocopherol (Vitamin E) and plant antioxidants that defend cells against oxidative stress, supporting skin glow and cellular vitality.
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Ghee Benefit 1 */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-full border-2 border-[#00584B] text-[#00584B] font-serif font-black text-sm flex items-center justify-center shrink-0">
                      A2
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-xs sm:text-sm text-gray-900 mb-1">
                        The A2 advantage.
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-normal">
                        Gir cows produce milk with only A2 β-casein protein. Unlike crossbred breeds whose milk with A1 protein releases a peptide (BCM-7) making digestion difficult, A2 milk does not release BCM-7. A2 milk is considered gentler and easier to digest.
                      </p>
                    </div>
                  </div>

                  {/* Ghee Benefit 2 */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-full border-2 border-[#00584B] text-[#00584B] font-serif font-black text-sm flex items-center justify-center shrink-0">
                      F
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-xs sm:text-sm text-gray-900 mb-1">
                        Better fat profile
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-normal">
                        Since milk fat is naturally associated with casein proteins, ghee contains a diverse mix of fatty acids, including saturated, monounsaturated and polyunsaturated fats, along with short- and medium-chain fatty acids such as butyric, caproic and caprylic acids.
                      </p>
                    </div>
                  </div>

                  {/* Ghee Benefit 3 */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-full border-2 border-[#00584B] text-[#00584B] font-serif font-black text-base flex items-center justify-center shrink-0">
                      ☍
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-xs sm:text-sm text-gray-900 mb-1">
                        Naturally rich in CLA.
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-normal">
                        Fermentation of milk with a specific starter culture during curd preparation contributes to higher levels of naturally occurring conjugated linoleic acid (CLA), retaining a rich profile of healthy fatty acids.
                      </p>
                    </div>
                  </div>

                  {/* Ghee Benefit 4 */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-full border-2 border-[#00584B] text-[#00584B] font-serif font-black text-sm flex items-center justify-center shrink-0">
                      E
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-xs sm:text-sm text-gray-900 mb-1">
                        Vitamins that come with the fat.
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-normal">
                        Being a pure milk fat, it helps absorb fat-soluble vitamins A, D, E and K.
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 5. "Shelf Life" & "You Ask , We answer" (Screenshot 5) */}
      <section className="py-12 sm:py-16 max-w-[1100px] mx-auto px-4 sm:px-6">
        
        {/* Shelf Life */}
        <div className="text-center mb-12">
          <h3 className="font-serif font-black text-xl sm:text-2xl text-gray-900 mb-2">
            Shelf Life
          </h3>
          <p className="text-sm font-bold text-gray-600">
            12 months
          </p>
        </div>

        {/* You Ask, We answer */}
        <div className="text-center mb-6">
          <h2 className="font-serif font-black text-2xl sm:text-4xl text-[#00584B]">
            You Ask , We answer
          </h2>
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-2xs transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-4 sm:p-4.5 flex items-center justify-between text-left gap-4 hover:bg-gray-50/80 transition-colors cursor-pointer"
                >
                  <span className="font-heading font-extrabold text-xs sm:text-sm text-gray-900">
                    <strong className="text-[#00483E] mr-1">Q.</strong> {faq.q}
                  </span>
                  <span className="text-gray-500 font-bold text-lg shrink-0">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-gray-600 leading-relaxed border-t border-gray-100 bg-gray-50/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </section>

      {/* 6. Sticky Bottom Buy Bar on Scroll (Fixed at bottom on desktop & mobile) */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 py-2.5 px-4 sm:px-8 z-40 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] font-sans"
          >
            <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3 sm:gap-6">
              
              {/* Product Info Left */}
              <div className="flex items-center gap-3">
                <img
                  src={product.image || '/assets/images/ghee.jpg'}
                  alt={product.name}
                  className="w-10 h-10 object-contain rounded-lg border border-gray-200 p-0.5"
                />
                <div className="leading-tight">
                  <h4 className="font-heading font-extrabold text-xs sm:text-sm text-gray-900 line-clamp-1">
                    {product.name}
                  </h4>
                  <span className="text-[10px] sm:text-xs text-gray-500">
                    {selectedVariant.size}
                  </span>
                </div>
              </div>

              {/* Price & Action Buttons Right */}
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="font-heading font-black text-sm sm:text-lg text-gray-900 shrink-0">
                  ₹{selectedVariant.price.toLocaleString('en-IN')}
                </span>

                <button
                  onClick={handleAddToCart}
                  className="px-4 py-2 border border-[#00483E] text-[#00483E] hover:bg-[#00483E] hover:text-white font-bold text-xs sm:text-sm rounded-full transition-all active:scale-95 cursor-pointer whitespace-nowrap"
                >
                  Add to Cart
                </button>

                <button
                  onClick={handleBuyNow}
                  className="px-5 py-2 bg-[#00483E] hover:bg-[#00382B] text-white font-bold text-xs sm:text-sm rounded-full shadow-xs active:scale-95 transition-all cursor-pointer whitespace-nowrap"
                >
                  Buy Now
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Bubble */}
      <a
        href={`https://wa.me/919079315049?text=${encodeURIComponent(`Hello BS Nutri! I would like to enquire about ${product.name}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform"
        aria-label="WhatsApp Chat"
      >
        <WhatsAppIcon size={24} />
      </a>

    </div>
  );
};
