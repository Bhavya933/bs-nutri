import React, { useState, useMemo } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { recipesData } from '../data/process';
import { Link } from 'react-router-dom';
import { 
  Clock, 
  ChefHat, 
  Sparkles, 
  Users, 
  Flame, 
  ArrowRight, 
  ShieldCheck, 
  HeartHandshake,
  UtensilsCrossed,
  Filter
} from 'lucide-react';

type RecipeCategory = 'all' | 'ghee' | 'mustard' | 'groundnut';

interface CategoryTab {
  id: RecipeCategory;
  label: string;
  icon: string;
}

const CATEGORY_TABS: CategoryTab[] = [
  { id: 'all', label: 'All Heritage Recipes', icon: '🍽️' },
  { id: 'ghee', label: 'Vedic Bilona Ghee Specials', icon: '🏺' },
  { id: 'mustard', label: 'Kachi Ghani Mustard Oil', icon: '🌿' },
  { id: 'groundnut', label: 'Wood-Pressed Groundnut Oil', icon: '🥜' },
];

export const RecipesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<RecipeCategory>('all');

  const filteredRecipes = useMemo(() => {
    if (activeCategory === 'all') return recipesData;
    return recipesData.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  // Featured Recipe is Dal Baati Churma
  const featuredRecipe = recipesData[0];

  return (
    <div className="bg-transparent min-h-screen pb-24 relative">
      <Breadcrumbs items={[{ label: 'Heritage Recipes' }]} />

      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6">
        {/* Full-width Hero Header Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-darkest via-[#0F382E] to-[#13463B] text-white p-6 sm:p-10 lg:p-12 mb-8 shadow-card-lux border border-emerald-800/40">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-1 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold-light text-xs font-black uppercase tracking-wider mb-3">
                <UtensilsCrossed size={14} className="text-gold" />
                <span>The Royal Indian Culinary Heritage</span>
              </div>
              <h1 className="font-heading font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
                Traditional Culinary Recipes
              </h1>
              <p className="text-emerald-100/90 text-xs sm:text-sm lg:text-base mt-3 leading-relaxed font-medium">
                Elevate home cooking into an authentic culinary celebration. Discover time-tested Indian recipes perfected with 100% pure Vedic Bilona Desi Ghee, Lakdi Kolhu Kachi Ghani Mustard Oil, and Wood-Pressed Groundnut Oil.
              </p>
            </div>

            {/* Quick Stats Badges on the right */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:w-auto shrink-0">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center">
                <span className="block text-xl sm:text-2xl font-heading font-black text-gold">8+</span>
                <span className="text-[11px] font-bold text-emerald-100 uppercase tracking-wider">Royal Recipes</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center">
                <span className="block text-xl sm:text-2xl font-heading font-black text-emerald-300">100%</span>
                <span className="text-[11px] font-bold text-emerald-100 uppercase tracking-wider">Pure Fats</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center">
                <span className="block text-xl sm:text-2xl font-heading font-black text-amber-300">0%</span>
                <span className="text-[11px] font-bold text-emerald-100 uppercase tracking-wider">Chemicals</span>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Signature Recipe Spotlight (Widescreen 12-col card) */}
        {featuredRecipe && activeCategory === 'all' && (
          <div className="mb-10 bg-white rounded-3xl overflow-hidden border border-amber-200/80 shadow-card-lux">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Image Side (6 cols) */}
              <div className="lg:col-span-6 h-72 sm:h-96 lg:h-[420px] relative overflow-hidden group">
                <img
                  src={featuredRecipe.image}
                  alt={featuredRecipe.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-black text-brand-darkest shadow-md flex items-center gap-1.5">
                  <Sparkles size={14} className="text-gold" />
                  <span>Editor's Signature Dish</span>
                </span>
              </div>

              {/* Content Side (6 cols) */}
              <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between h-full">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-gray-500 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-brand bg-brand-surface px-3 py-1 rounded-full border border-brand/20">
                      <Clock size={14} /> {featuredRecipe.prepTime || '45 Mins'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                      <ChefHat size={14} /> {featuredRecipe.difficulty || 'Royal Heritage'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                      <Users size={14} /> {featuredRecipe.serves || '4-5 Servings'}
                    </span>
                  </div>

                  <h2 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-brand-darkest mb-4 leading-tight">
                    {featuredRecipe.title}
                  </h2>

                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed font-medium mb-6">
                    {featuredRecipe.description} The golden aroma of A2 cultured bilona ghee penetrates the rustic whole-wheat baatis, creating an authentic Rajasthani dining spectacle right at your family dinner table.
                  </p>

                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/90 flex items-center justify-between gap-4 mb-6">
                    <div>
                      <span className="block text-[11px] uppercase font-bold text-gold-dark tracking-wider">
                        Essential Secret Ingredient
                      </span>
                      <strong className="text-sm font-extrabold text-brand-darkest">
                        {featuredRecipe.productUsed}
                      </strong>
                    </div>
                    <Link
                      to="/shop"
                      className="shrink-0 px-4 py-2 bg-brand text-white hover:bg-brand-dark rounded-xl text-xs font-bold transition-all shadow-xs"
                    >
                      Shop Ghee
                    </Link>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-100">
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-white rounded-xl text-xs font-extrabold transition-all shadow-md active:scale-98"
                  >
                    <span>Get All Cooking Ingredients</span>
                    <ArrowRight size={15} />
                  </Link>
                  <a
                    href="https://wa.me/919999999999?text=Please%20share%20the%20complete%20Dal%20Baati%20recipe%20steps!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold transition-all"
                  >
                    <span>Request Full Step Guide</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter Tabs Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-gray-200/80">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              const count = tab.id === 'all'
                ? recipesData.length
                : recipesData.filter((r) => r.category === tab.id).length;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-brand text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-amber-50 hover:text-brand border border-gray-200'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="text-xs font-bold text-gray-500">
            Showing <strong className="text-brand-darkest">{filteredRecipes.length}</strong> recipes
          </span>
        </div>

        {/* Expansive Recipes Grid: 4 columns on large screens! */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-brand/40 shadow-card-lux hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Recipe Photo */}
                <div className="h-60 overflow-hidden relative">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-black text-brand-darkest shadow-sm">
                    {recipe.tag}
                  </span>
                </div>

                {/* Recipe Details */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-3 text-xs text-gray-500 font-semibold mb-2.5">
                    <span className="flex items-center gap-1 text-brand">
                      <Clock size={13} /> {recipe.prepTime || '35 Mins'}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-amber-800">
                      <ChefHat size={13} /> {recipe.difficulty || 'Authentic'}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-lg text-brand-darkest mb-2 leading-snug group-hover:text-brand transition-colors">
                    {recipe.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {recipe.description}
                  </p>
                </div>
              </div>

              {/* Bottom Ingredient Link */}
              <div className="p-5 sm:p-6 pt-0">
                <div className="p-3.5 bg-brand-surface/70 rounded-2xl border border-brand/15 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold text-brand truncate">
                    ✨ Secret: {recipe.productUsed}
                  </span>
                  <Link
                    to="/shop"
                    className="text-xs font-black text-gold-dark hover:text-gold hover:underline shrink-0 flex items-center gap-1"
                  >
                    <span>Ingredients</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3-Pillar Cooking Benefits Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-100 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-gold-dark flex items-center justify-center shrink-0 text-2xl">
              🔥
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-base text-brand-darkest mb-1.5">
                High Smoke Point Cooking
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                Vedic Bilona Ghee has a smoke point of 250°C, meaning it does not break down into harmful free radicals during high-heat Indian roasting and tadka.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-brand flex items-center justify-center shrink-0 text-2xl">
              🌿
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-base text-brand-darkest mb-1.5">
                Natural Phytonutrients Locked
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                Cold-pressed below 40°C in wooden Kolhus, preserving raw antioxidants, Omega-3s, and Allyl Isothiocyanate for authentic bite and immunity.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-100 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-gold-dark flex items-center justify-center shrink-0 text-2xl">
              ❤️
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-base text-brand-darkest mb-1.5">
                Heart-Healthy Monounsaturated Fats
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                Wood-pressed groundnut oil offers balanced MUFA and PUFA ratios with natural Vitamin E, elevating everyday cooking with wholesome nutrition.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-gradient-to-r from-brand-darkest to-brand text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-card-lux">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="inline-block px-3 py-1 bg-gold/20 border border-gold/40 text-gold font-bold text-xs rounded-full uppercase tracking-wider">
              From Farm to Royal Feast
            </span>
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-white">
              Cook with Pure Authentic Ingredients Today
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed">
              Order fresh stone-settled oils and bilona ghee directly to your door. Free shipping on orders over ₹999.
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <Link
                to="/shop"
                className="px-7 py-3 bg-gold hover:bg-gold-light text-brand-darkest font-extrabold rounded-xl text-xs transition-all shadow-md"
              >
                Shop Cooking Oils & Ghee
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
