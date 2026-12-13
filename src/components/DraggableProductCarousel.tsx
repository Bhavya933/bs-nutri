import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface DraggableProductCarouselProps {
  children: React.ReactNode;
  seeAllLink?: string;
  seeAllText?: string;
  className?: string;
}

export const DraggableProductCarousel: React.FC<DraggableProductCarouselProps> = ({
  children,
  seeAllLink = '/shop',
  seeAllText = 'See All',
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Mouse Drag state for Carousel
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasMovedRef = useRef(false);

  // Track dragging state
  const isTrackDraggingRef = useRef(false);

  // Update progress and button states
  const updateProgress = useCallback(() => {
    if (!containerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
    const maxScroll = scrollWidth - clientWidth;

    if (maxScroll > 5) {
      const p = (scrollLeft / maxScroll) * 100;
      setProgress(Math.min(100, Math.max(0, p)));
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < maxScroll - 5);
    } else {
      setProgress(0);
      setCanScrollLeft(false);
      setCanScrollRight(false);
    }
  }, []);

  useEffect(() => {
    updateProgress();
    window.addEventListener('resize', updateProgress);
    return () => window.removeEventListener('resize', updateProgress);
  }, [updateProgress]);

  // Carousel mouse drag handlers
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
    const walk = (x - startXRef.current) * 1.5; // Smooth scroll multiplier
    if (Math.abs(walk) > 4) {
      hasMovedRef.current = true;
      containerRef.current.scrollLeft = scrollLeftRef.current - walk;
    }
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  // Prevent accidental click when dragging
  const handleClickCapture = (e: React.MouseEvent) => {
    if (hasMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      hasMovedRef.current = false;
    }
  };

  // Arrow buttons
  const slide = (direction: 'left' | 'right') => {
    if (!containerRef.current) return;
    const amount = containerRef.current.clientWidth * 0.75;
    containerRef.current.scrollBy({
      left: direction === 'right' ? amount : -amount,
      behavior: 'smooth'
    });
  };

  // Progress Track Drag / Click Logic
  const handleTrackScroll = (clientX: number) => {
    if (!trackRef.current || !containerRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = clickX / rect.width;
    const maxScroll = containerRef.current.scrollWidth - containerRef.current.clientWidth;
    containerRef.current.scrollTo({
      left: percentage * maxScroll,
      behavior: 'auto'
    });
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isTrackDraggingRef.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    handleTrackScroll(e.clientX);
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isTrackDraggingRef.current) return;
    handleTrackScroll(e.clientX);
  };

  const handleTrackPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isTrackDraggingRef.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Scrollable Container with Mouse Drag & Touch support */}
      <div
        ref={containerRef}
        onScroll={updateProgress}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onClickCapture={handleClickCapture}
        className="flex items-stretch gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-4 pt-1 cursor-grab active:cursor-grabbing select-none"
        style={{ scrollBehavior: isDraggingRef.current ? 'auto' : 'smooth' }}
      >
        {children}
      </div>

      {/* Slide Bar & Controls Strip */}
      <div className="flex items-center justify-between pt-4 mt-2 border-t border-gray-100">
        
        {/* Interactive Draggable & Clickable Slide Bar Track */}
        <div className="flex items-center gap-3 w-1/2 sm:w-1/3">
          <div
            ref={trackRef}
            onPointerDown={handleTrackPointerDown}
            onPointerMove={handleTrackPointerMove}
            onPointerUp={handleTrackPointerUp}
            onPointerCancel={handleTrackPointerUp}
            className="w-full h-2.5 bg-gray-200 hover:bg-gray-300 rounded-full cursor-pointer relative overflow-hidden transition-colors touch-none py-2 -my-2 flex items-center"
            title="Drag or click to slide"
          >
            <div className="w-full h-1.5 sm:h-2 bg-gray-200 rounded-full relative overflow-hidden">
              {/* Green sliding bar thumb */}
              <div
                className="h-full bg-[#00584B] rounded-full transition-all duration-75 pointer-events-none"
                style={{
                  width: '35%',
                  marginLeft: `${progress * 0.65}%`
                }}
              />
            </div>
          </div>
        </div>

        {/* Slide Buttons (‹ and ›) + See All Link */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => slide('left')}
            disabled={!canScrollLeft}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all shadow-2xs active:scale-95 cursor-pointer bg-white ${
              canScrollLeft
                ? 'border-gray-300 hover:border-[#00584B] text-gray-700 hover:text-[#00584B] hover:bg-emerald-50/50'
                : 'border-gray-200 text-gray-300 cursor-not-allowed opacity-50'
            }`}
            title="Slide Left"
            aria-label="Previous Items"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            onClick={() => slide('right')}
            disabled={!canScrollRight}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all shadow-2xs active:scale-95 cursor-pointer bg-white ${
              canScrollRight
                ? 'border-gray-300 hover:border-[#00584B] text-gray-700 hover:text-[#00584B] hover:bg-emerald-50/50'
                : 'border-gray-200 text-gray-300 cursor-not-allowed opacity-50'
            }`}
            title="Slide Right"
            aria-label="Next Items"
          >
            <ChevronRight size={16} />
          </button>

          {seeAllLink && (
            <Link
              to={seeAllLink}
              className="ml-2 px-4 py-1.5 rounded-full border border-gray-300 hover:border-[#00584B] text-xs font-bold text-gray-800 hover:text-[#00584B] transition-colors flex items-center gap-1.5 shadow-2xs bg-white"
            >
              <span>{seeAllText}</span>
              <ArrowRight size={13} />
            </Link>
          )}
        </div>

      </div>
    </div>
  );
};


