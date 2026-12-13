import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Heart, Star, ShieldCheck, CheckCircle2 } from 'lucide-react';

export interface ReelItem {
  id: string;
  creatorName: string;
  handle: string;
  role: string;
  rating: number;
  productTag: string;
  thumbnail: string;
  quote: string;
  videoDuration: string;
}

export const reelsData: ReelItem[] = [
  {
    id: '1',
    creatorName: 'Dr. Priya Sharma',
    handle: '@ayurveda_with_priya',
    role: 'Certified Ayurvedic Practitioner',
    rating: 5,
    productTag: 'A2 Gir Cow Bilona Ghee',
    thumbnail: '/assets/images/ghee_texture.jpg',
    quote: 'The golden danedar texture and distinct earthy aroma took me straight back to my grandmother’s kitchen. 100% authentic Bilona!',
    videoDuration: '0:45'
  },
  {
    id: '2',
    creatorName: 'Chef Rohit Deshmukh',
    handle: '@culinary_rohit',
    role: 'Traditional Indian Chef',
    rating: 5,
    productTag: 'Lakdi Kolhu Mustard Oil',
    thumbnail: '/assets/images/mustard_pour.jpg',
    quote: 'The sharp pungency (jhaal) in this wood-pressed mustard oil is unmatched. Perfect for Bengali fish curry and mango pickles.',
    videoDuration: '1:12'
  },
  {
    id: '3',
    creatorName: 'Ananya Verma',
    handle: '@clean_eating_mom',
    role: 'Holistic Nutrition Coach',
    rating: 5,
    productTag: '1L Ghee + 1L Oil Combo',
    thumbnail: '/assets/images/bilona_process.jpg',
    quote: 'Switched my whole family to BS Nutri 6 months ago. The difference in energy and gut digestion is remarkable.',
    videoDuration: '0:58'
  },
  {
    id: '4',
    creatorName: 'Vikram & Sunita Mehra',
    handle: '@jaipur_food_stories',
    role: 'Verified Buyers (Jaipur)',
    rating: 5,
    productTag: 'Cold-Pressed Virgin Coconut Oil',
    thumbnail: '/assets/images/culinary_feast.jpg',
    quote: '100% pure cold-pressed coconut oil with delightful natural aroma. We test every brand and BS Nutri is genuine purity.',
    videoDuration: '0:50'
  }
];

export const VideoReelsSection: React.FC = () => {
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  return (
    <section className="py-12 sm:py-16 bg-brand-cream border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="inline-block px-3 py-1 bg-amber-100 text-gold-dark rounded-full text-[11px] font-bold uppercase tracking-wider mb-2">
              Customer Stories &amp; Reels
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-brand-darkest">
              Loved by 3,00,000+ Families Across India
            </h2>
          </div>
          <span className="text-xs text-gray-500 font-medium">
            Watch real doctors, chefs &amp; families share their honest experience
          </span>
        </div>

        {/* Reels Horizontal Swipeable Scroll on Mobile / 4-Column Grid on Desktop */}
        <div className="flex lg:grid lg:grid-cols-4 gap-3.5 sm:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-3 px-1">
          {reelsData.map((reel) => (
            <div
              key={reel.id}
              onClick={() => setActiveReel(reel)}
              className="w-[66vw] max-w-[240px] lg:w-auto shrink-0 snap-center relative aspect-[9/14] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer group shadow-card-lux border border-gray-200/80 transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <img
                src={reel.thumbnail}
                alt={reel.creatorName}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />

              {/* Top Tag & Duration */}
              <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
                <span className="bg-brand/90 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs truncate max-w-[140px]">
                  {reel.productTag}
                </span>
                <span className="bg-black/60 backdrop-blur-md text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-md shrink-0">
                  {reel.videoDuration}
                </span>
              </div>

              {/* Play Button Center Pulse */}
              <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 text-brand flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-white transition-all">
                  <Play size={18} className="fill-brand ml-0.5" />
                </div>
              </div>

              {/* Bottom Details */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10 text-white">
                <div className="flex items-center gap-0.5 text-amber-400 text-[11px] sm:text-xs mb-0.5">
                  {'★'.repeat(reel.rating)}
                </div>
                <h4 className="font-heading font-extrabold text-xs sm:text-sm leading-snug line-clamp-1">
                  {reel.creatorName}
                </h4>
                <p className="text-[10px] sm:text-[11px] text-gray-300 line-clamp-2 mt-0.5 font-normal leading-relaxed">
                  "{reel.quote}"
                </p>
                <span className="text-[9px] text-emerald-300 font-semibold block mt-1 truncate">
                  ✓ {reel.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reel Video Modal Popup */}
      <AnimatePresence>
        {activeReel && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveReel(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-sm aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col justify-between p-5 border border-white/20"
            >
              <img
                src={activeReel.thumbnail}
                alt={activeReel.creatorName}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />

              {/* Modal Top Bar */}
              <div className="relative z-10 flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center font-bold text-xs">
                    {activeReel.creatorName.charAt(0)}
                  </div>
                  <div>
                    <span className="font-bold text-xs block">{activeReel.creatorName}</span>
                    <span className="text-[10px] text-gray-300">{activeReel.handle}</span>
                  </div>
                </div>
                <button
                  onClick={() => setActiveReel(null)}
                  className="p-1.5 bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Center Simulated Playing State */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto">
                <div className="w-16 h-16 rounded-full bg-brand text-white flex items-center justify-center shadow-xl ring-4 ring-white/30 mb-3 animate-pulse">
                  <Play size={26} className="fill-white ml-1" />
                </div>
                <span className="text-xs font-bold text-white bg-black/50 px-3 py-1 rounded-full backdrop-blur-md">
                  Playing Verified Customer Reel
                </span>
              </div>

              {/* Modal Bottom Feedback */}
              <div className="relative z-10 text-white bg-black/60 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-amber-300">{activeReel.productTag}</span>
                  <div className="flex text-amber-400 text-xs">★★★★★</div>
                </div>
                <p className="text-xs text-gray-200 leading-relaxed font-serif italic">
                  "{activeReel.quote}"
                </p>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold mt-2">
                  <CheckCircle2 size={12} />
                  <span>100% Authentic Verified Experience</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
