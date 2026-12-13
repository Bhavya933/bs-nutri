import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

interface GoogleReviewItem {
  id: string;
  name: string;
  avatarColor: string;
  initials: string;
  rating: number;
  timeAgo: string;
  productBought: string;
  text: string;
  verified: boolean;
}

const googleReviewsData: GoogleReviewItem[] = [
  {
    id: '1',
    name: 'Minerva Thakur',
    avatarColor: 'bg-[#00584B]',
    initials: 'MT',
    rating: 5,
    timeAgo: '2 days ago',
    productBought: 'Cold Pressed Virgin Coconut Oil',
    text: '"A variety of ways to use my favourite virgin coconut oil and desi ghee. My skin feels nourished, my hair feels soft, and cooking with it brings incredible aroma and health benefits! Truly authentic purity."',
    verified: true
  },
  {
    id: '2',
    name: 'Dr. Shagun Walia',
    avatarColor: 'bg-[#B07B37]',
    initials: 'SW',
    rating: 5,
    timeAgo: '4 days ago',
    productBought: 'Pure Desi Cow Bilona Ghee',
    text: '"This ghee is the most healthy option out there for children. I use it regularly for my daughter and she loves the authentic Vedic aroma, golden granular texture, and natural nutrition."',
    verified: true
  },
  {
    id: '3',
    name: 'Lakshmi Dev',
    avatarColor: 'bg-[#1B5E43]',
    initials: 'LD',
    rating: 5,
    timeAgo: '1 week ago',
    productBought: 'Cold Pressed Mustard Oil',
    text: '"Their ghee helped solve my acid reflux problem. While cooking with wood pressed oils imparts a unique authentic taste and I feel significantly lighter after every meal."',
    verified: true
  },
  {
    id: '4',
    name: 'Pankaj Tiwari',
    avatarColor: 'bg-[#003B2C]',
    initials: 'PT',
    rating: 5,
    timeAgo: '2 weeks ago',
    productBought: 'Pure Desi Cow Ghee (1 Litre)',
    text: '"Works very well for holistic healing! Truly pure aroma and granular danedar texture unlike any commercial factory brands. Prompt delivery in secure packaging. Highly recommended :)"',
    verified: true
  },
  {
    id: '5',
    name: 'Rajeshwari Iyer',
    avatarColor: 'bg-[#8D5B18]',
    initials: 'RI',
    rating: 5,
    timeAgo: '3 weeks ago',
    productBought: 'Wood-Pressed Black Mustard Oil',
    text: '"Switched our entire kitchen to BS Nutri cold pressed oils 6 months ago. The sharp authentic pungency in their Black Mustard oil makes the best traditional pickles and tadkas!"',
    verified: true
  },
  {
    id: '6',
    name: 'Amitav Sharma',
    avatarColor: 'bg-[#0F5132]',
    initials: 'AS',
    rating: 5,
    timeAgo: '1 month ago',
    productBought: 'Wood-Pressed Groundnut Oil (Moongfali Tel)',
    text: '"100% natural, sweet nutty aroma and hexane-free. Perfect healthy cooking oil for daily rotis, sabzi and deep frying. The taste reminds me of our village roots in Saurashtra. Pure gold from BS Nutri."',
    verified: true
  }
];

export const GoogleReviewsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Mouse Drag state
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasMovedRef = useRef(false);

  const totalDots = googleReviewsData.length;

  const updateProgress = useCallback(() => {
    if (!containerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
    const maxScroll = scrollWidth - clientWidth;

    if (maxScroll > 5) {
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < maxScroll - 5);
      const ratio = scrollLeft / maxScroll;
      const idx = Math.min(totalDots - 1, Math.max(0, Math.round(ratio * (totalDots - 1))));
      setActiveIndex(idx);
    } else {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      setActiveIndex(0);
    }
  }, [totalDots]);

  useEffect(() => {
    updateProgress();
    window.addEventListener('resize', updateProgress);
    return () => window.removeEventListener('resize', updateProgress);
  }, [updateProgress]);

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    isDraggingRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = e.pageX - containerRef.current.offsetLeft;
    scrollLeftRef.current = containerRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.5;
    if (Math.abs(walk) > 4) {
      hasMovedRef.current = true;
      containerRef.current.scrollLeft = scrollLeftRef.current - walk;
    }
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  const handleClickCapture = (e: React.MouseEvent) => {
    if (hasMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      hasMovedRef.current = false;
    }
  };

  const slide = (direction: 'left' | 'right') => {
    if (!containerRef.current) return;
    const amount = containerRef.current.clientWidth * 0.75;
    containerRef.current.scrollBy({
      left: direction === 'right' ? amount : -amount,
      behavior: 'smooth'
    });
  };

  const scrollToDot = (index: number) => {
    if (!containerRef.current) return;
    const { scrollWidth, clientWidth } = containerRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll <= 0) return;
    containerRef.current.scrollTo({
      left: (index / (totalDots - 1)) * maxScroll,
      behavior: 'smooth'
    });
  };

  return (
    <section className="py-14 sm:py-20 bg-gradient-to-b from-[#FAF5EB] via-[#FDFBF7] to-[#F5EFE3] border-t border-b border-amber-200/60 relative overflow-hidden font-sans">
      {/* Soft Ambient Golden Light Orbs */}
      <div className="pointer-events-none absolute top-10 left-1/3 w-[500px] h-[500px] bg-amber-200/25 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-10 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl" />

      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 relative z-1">
        
        {/* Header with Google Reviews Branding */}
        <div className="text-center mb-10 sm:mb-12">
          
          {/* Google Logo Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 shadow-2xs mb-3">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span className="text-xs font-bold text-gray-800 tracking-wide">
              Google Customer Reviews
            </span>
            <span className="flex items-center text-amber-500 text-xs font-bold gap-1 ml-1">
              <span>4.9</span>
              <span>★★★★★</span>
            </span>
          </div>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#00382B]">
            What Do Our Customers Say
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2 font-medium max-w-md mx-auto">
            Verified ratings and real feedback from over 4,800+ happy families across India
          </p>
        </div>

        {/* Scrollable Reviews Cards */}
        <div
          ref={containerRef}
          onScroll={updateProgress}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          onClickCapture={handleClickCapture}
          className="flex items-stretch gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-4 pt-1 cursor-grab active:cursor-grabbing select-none snap-x snap-mandatory"
          style={{ scrollBehavior: isDraggingRef.current ? 'auto' : 'smooth' }}
        >
          {googleReviewsData.map((review) => (
            <div
              key={review.id}
              className="w-[82vw] max-w-[320px] sm:max-w-[340px] shrink-0 snap-center bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between relative group"
            >
              {/* Google G watermark / top indicator */}
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center gap-1.5 text-amber-400 text-sm">
                  {'★'.repeat(review.rating)}
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-gray-500 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200/60">
                  <svg className="w-3 h-3" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Google</span>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-xs sm:text-[13px] text-gray-700 leading-relaxed font-normal mb-6 italic">
                {review.text}
              </p>

              {/* Product tag */}
              <div className="mb-4">
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full inline-block truncate max-w-full">
                  ✓ Verified Purchase: {review.productBought}
                </span>
              </div>

              {/* Reviewer Profile */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                <div className={`w-10 h-10 rounded-full ${review.avatarColor} text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs`}>
                  {review.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-heading font-extrabold text-xs text-gray-900 truncate">
                      {review.name}
                    </h4>
                    <CheckCircle size={12} className="text-blue-500 fill-blue-50 shrink-0" />
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-0.5">
                    <span>{review.timeAgo}</span>
                    <span>•</span>
                    <span className="text-gray-500 font-medium">Google Reviewer</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Working Centered Pagination Controls matching screenshot: ( < ) • • • • • ( > ) */}
        <div className="flex items-center justify-center pt-6 mt-2">
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Prev Button */}
            <button
              onClick={() => slide('left')}
              disabled={!canScrollLeft}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center transition-all active:scale-95 cursor-pointer bg-white ${
                canScrollLeft
                  ? 'border-gray-300 hover:border-[#00584B] text-gray-700 hover:text-[#00584B] hover:bg-emerald-50/50 shadow-xs'
                  : 'border-gray-200 text-gray-300 cursor-not-allowed opacity-50'
              }`}
              title="Previous reviews"
              aria-label="Previous reviews"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Pagination Dots */}
            <div className="flex items-center gap-2 sm:gap-2.5 px-1">
              {Array.from({ length: totalDots }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollToDot(i)}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeIndex
                      ? 'w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#00584B] scale-110 shadow-xs'
                      : 'w-2 h-2 sm:w-2.5 sm:h-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  title={`Go to review ${i + 1}`}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={() => slide('right')}
              disabled={!canScrollRight}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center transition-all active:scale-95 cursor-pointer bg-white ${
                canScrollRight
                  ? 'border-gray-300 hover:border-[#00584B] text-gray-700 hover:text-[#00584B] hover:bg-emerald-50/50 shadow-xs'
                  : 'border-gray-200 text-gray-300 cursor-not-allowed opacity-50'
              }`}
              title="Next reviews"
              aria-label="Next reviews"
            >
              <ChevronRight size={16} />
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};
