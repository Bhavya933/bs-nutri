import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsData } from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryNavStrip } from '../components/CategoryNavStrip';
import { AnveshanProductCard } from '../components/AnveshanProductCard';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

type CategoryFilter = 'all' | 'ghee' | 'oils' | 'combos' | 'deals';
type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') as CategoryFilter | null;
  const searchParam = searchParams.get('search')?.toLowerCase();
  
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [productVersion, setProductVersion] = useState(0);

  // Re-render when admin updates prices or products
  useEffect(() => {
    const onUpdate = () => setProductVersion(v => v + 1);
    window.addEventListener('bs_nutri_products_updated', onUpdate);
    return () => window.removeEventListener('bs_nutri_products_updated', onUpdate);
  }, []);

  useEffect(() => {
    if (categoryParam && ['ghee', 'oils', 'combos', 'deals'].includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory('all');
    }
  }, [categoryParam]);

  const handleCategoryChange = (cat: CategoryFilter) => {
    setSelectedCategory(cat);
    if (cat === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts = useMemo(() => {
    let list = [...productsData];

    if (searchParam) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(searchParam) ||
        p.subtitle.toLowerCase().includes(searchParam) ||
        p.category.toLowerCase().includes(searchParam)
      );
    } else if (selectedCategory !== 'all') {
      if (selectedCategory === 'deals') {
        list = list.filter(p => p.variants[0].saveText.includes('20%') || p.variants[0].saveText.includes('22%') || p.tag.includes('Combo'));
      } else {
        list = list.filter(p => p.categorySlug === selectedCategory || p.id.includes(selectedCategory));
      }
    }

    if (sortBy === 'price-low') {
      list.sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [selectedCategory, sortBy, searchParam, productVersion]);

  return (
    <div className="bg-transparent min-h-screen pb-24 relative">
      {/* 1. Breadcrumbs at the very top */}
      <Breadcrumbs items={[{ label: 'All Pure Products' }]} />

      {/* 2. Anveshan Style Circular Category Nav */}
      <CategoryNavStrip />

      <div className="max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-10 pt-2 sm:pt-6">
        {/* Banner Section with Full-Width Editorial Layout */}
        <div className="bg-gradient-to-r from-[#00382B] via-[#00483E] to-[#00584B] text-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 mb-4 sm:mb-8 relative overflow-hidden shadow-md border border-amber-300/25">
          {/* Ambient Glows */}
          <div className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-300/15 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            
            {/* Left Headline & Description */}
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/20 text-amber-200 border border-amber-400/30 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2.5">
                <Sparkles size={12} />
                <span>100% Traditional Farm-To-Table Vedic Purity</span>
              </div>
              <h1 className="font-serif font-black text-2xl sm:text-4xl lg:text-5xl leading-tight text-white tracking-tight">
                {searchParam ? `Results for "${searchParam}"` : 'Pure Vedic Food Collection'}
              </h1>
              <p className="text-emerald-100/95 text-xs sm:text-base mt-2 leading-relaxed font-medium max-w-2xl">
                Handcrafted in small batches without chemicals, palm oil, or industrial solvents. Every batch lab tested with 40+ NABL certified safety parameters.
              </p>
            </div>

            {/* Right: 3 Luxury Trust Metric Badges (Fills widescreen space elegantly) */}
            <div className="hidden lg:grid grid-cols-3 gap-3 shrink-0">
              <div className="bg-black/25 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center min-w-[130px]">
                <span className="text-2xl mb-1 block">🏺</span>
                <span className="text-xs font-bold text-amber-200 block">Vedic Bilona</span>
                <span className="text-[10px] text-emerald-200/80 block mt-0.5">Curd Churned</span>
              </div>
              <div className="bg-black/25 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center min-w-[130px]">
                <span className="text-2xl mb-1 block">🌿</span>
                <span className="text-xs font-bold text-amber-200 block">Lakdi Kolhu</span>
                <span className="text-[10px] text-emerald-200/80 block mt-0.5">&lt;40°C Cold-Pressed</span>
              </div>
              <div className="bg-black/25 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center min-w-[130px]">
                <span className="text-2xl mb-1 block">🧪</span>
                <span className="text-xs font-bold text-amber-200 block">40+ Lab Tests</span>
                <span className="text-[10px] text-emerald-200/80 block mt-0.5">0% Palm Oil</span>
              </div>
            </div>

          </div>
        </div>

        {/* Filter Pills & Sort Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-5 sm:mb-8 bg-white/90 backdrop-blur-sm p-3 sm:p-5 rounded-2xl sm:rounded-3xl border border-amber-200/80 shadow-2xs">
          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 -mx-1 px-1">
            {[
              { id: 'all', label: 'All Products', count: productsData.length },
              { id: 'ghee', label: '🧈 Pure Desi Cow Ghee', count: productsData.filter(p => p.categorySlug === 'ghee').length },
              { id: 'oils', label: '🌱 Cold Pressed Oils', count: productsData.filter(p => p.categorySlug === 'oils').length },
              { id: 'combos', label: '🎁 Value Combos', count: productsData.filter(p => p.categorySlug === 'combos').length },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleCategoryChange(tab.id as CategoryFilter)}
                className={`px-3.5 sm:px-5 py-2.5 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-[#00584B] text-white shadow-xs'
                    : 'bg-gray-100/90 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`ml-2 text-[11px] px-2 py-0.5 rounded-full ${
                  selectedCategory === tab.id ? 'bg-white/25 text-white' : 'bg-gray-200 text-gray-700'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 shrink-0 border-t sm:border-t-0 pt-2.5 sm:pt-0">
            <span className="text-xs sm:text-sm text-gray-600 font-bold flex items-center gap-1.5">
              <SlidersHorizontal size={14} className="text-[#00584B]" />
              <span>Sort By:</span>
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold text-xs sm:text-sm rounded-xl px-3.5 py-2 border-none focus:ring-2 focus:ring-[#00584B] outline-none transition-colors cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Expansive Product Grid (Up to 5 columns on wide displays) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-6">
          {filteredProducts.map((product, idx) => (
            <AnveshanProductCard
              key={product.id}
              product={product}
              compactMobile={true}
              highlightTag={idx % 2 === 0 ? 'top-rated' : 'selling-fast'}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
