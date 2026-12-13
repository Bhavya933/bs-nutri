import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  ArrowRight, 
  Milk, 
  Leaf, 
  Sun, 
  FlaskConical,
  Award
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const StoryPage: React.FC = () => {
  return (
    <div className="bg-transparent min-h-screen pb-24 relative">
      <Breadcrumbs items={[{ label: 'Our Heritage Story' }]} />

      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6">
        {/* Full-width Hero Header Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-darkest via-[#0B392F] to-[#124B3E] text-white p-6 sm:p-10 lg:p-14 mb-10 shadow-card-lux border border-emerald-800/40">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-1 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold-light text-xs font-black uppercase tracking-wider mb-4">
                <Sparkles size={14} className="text-gold" />
                <span>Born from Sacred Indian Tradition</span>
              </div>
              <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
                Reviving Ancient Indian Nutrition Without Compromise
              </h1>
              <p className="text-emerald-100/95 text-xs sm:text-base lg:text-lg mt-4 leading-relaxed font-medium max-w-3xl">
                At BS Nutri, we believe food is the purest medicine. Our mission is to restore the authentic taste, natural aroma, and unadulterated vitality that our grandparents enjoyed — powered by traditional Vedic Bilona and wooden Lakdi Kolhu craftsmanship.
              </p>
            </div>

            {/* 4 Heritage Metrics Badges */}
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:w-80 shrink-0">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center">
                <span className="block text-2xl font-heading font-black text-gold">30+ L</span>
                <span className="text-[11px] font-bold text-emerald-100 uppercase tracking-wider">Milk per 1L Ghee</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center">
                <span className="block text-2xl font-heading font-black text-emerald-300">&lt; 40°C</span>
                <span className="text-[11px] font-bold text-emerald-100 uppercase tracking-wider">Cold Lakdi Kolhu</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center">
                <span className="block text-2xl font-heading font-black text-amber-300">0%</span>
                <span className="text-[11px] font-bold text-emerald-100 uppercase tracking-wider">Solvents / Hexane</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-center">
                <span className="block text-2xl font-heading font-black text-white">20K+</span>
                <span className="text-[11px] font-bold text-emerald-100 uppercase tracking-wider">Happy Homes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Narrative Section 1: The Lost Essence & The Comparison Grid */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-gray-200 shadow-card-lux mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Story text */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold text-gold-dark uppercase tracking-wider block">
                Chapter 1: The Lost Essence
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-darkest leading-snug">
                Why Modern Commercial Oils & Ghee Failed Us
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                In today's fast-paced industrialized food supply, ghee is manufactured in massive factories by spinning leftover cream through high-speed mechanical cream separators and boiling it at destructive temperatures. Mustard oil is extracted using toxic hexane chemical solvents, bleached with acid-activated clay, and deodorized under intense vacuum heat.
              </p>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                The result? Products that look clear in plastic bottles but have lost their natural antioxidants, enzymes, butyric acid, and digestive vitality. BS Nutri was born as an uncompromising rebellion against these shortcuts.
              </p>
              <div className="pt-2 flex items-center gap-3 text-xs font-bold text-brand">
                <ShieldCheck size={18} className="text-gold-dark" />
                <span>We never boil cream, never use chemical solvents, and never pack in plastic bottles.</span>
              </div>
            </div>

            {/* Side-by-side comparison card */}
            <div className="lg:col-span-6 bg-gradient-to-br from-[#FAF8F5] to-amber-50/50 rounded-2xl p-6 border border-amber-200/80 shadow-xs">
              <h3 className="font-heading font-extrabold text-base text-brand-darkest mb-4 flex items-center justify-between">
                <span>The Truth in Cooking Fats</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-brand text-white font-bold">BS Nutri Standard</span>
              </h3>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="grid grid-cols-2 gap-3 p-3 bg-white rounded-xl border border-gray-200/70">
                  <div className="text-red-700 space-y-1">
                    <span className="flex items-center gap-1 font-bold text-red-600 text-[11px]">
                      <XCircle size={14} /> Commercial Factory Ghee
                    </span>
                    <p className="text-[11px] text-gray-500">Boiled from separated cream; lacks probiotics and butyrate granules.</p>
                  </div>
                  <div className="text-brand space-y-1 border-l pl-3 border-gray-100">
                    <span className="flex items-center gap-1 font-bold text-brand text-[11px]">
                      <CheckCircle2 size={14} /> BS Nutri Vedic Bilona
                    </span>
                    <p className="text-[11px] text-gray-600">Cultured whole curd churned with wooden bilona into granular Danedar Ghee.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 bg-white rounded-xl border border-gray-200/70">
                  <div className="text-red-700 space-y-1">
                    <span className="flex items-center gap-1 font-bold text-red-600 text-[11px]">
                      <XCircle size={14} /> Commercial Mustard Oil
                    </span>
                    <p className="text-[11px] text-gray-500">Hexane solvent extraction, artificial pungency, bleached in plastic pouches.</p>
                  </div>
                  <div className="text-brand space-y-1 border-l pl-3 border-gray-100">
                    <span className="flex items-center gap-1 font-bold text-brand text-[11px]">
                      <CheckCircle2 size={14} /> BS Nutri Lakdi Kolhu
                    </span>
                    <p className="text-[11px] text-gray-600">Cold-crushed below 40°C in wooden pestles; 100% raw natural pungency in glass.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Narrative Section 2: The Three Heritage Pillars */}
        <div className="mb-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold text-gold-dark uppercase tracking-wider block mb-2">
              Chapter 2: The Three Pillars of Purity
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-brand-darkest">
              How We Craft Authentic Nutrition
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Pillar 1: Bilona */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 hover:border-brand/40 shadow-card-lux transition-all flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-gold-dark flex items-center justify-center text-3xl mb-5 shadow-xs">
                  🧈
                </div>
                <span className="text-[11px] font-bold text-gold-dark uppercase tracking-wider">
                  Pillar 1 • Vedic Alchemy
                </span>
                <h3 className="font-heading font-extrabold text-xl text-brand-darkest mb-3 mt-1">
                  The 5-Step Vedic Bilona Promise
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium mb-4">
                  We collect fresh whole milk from ethically cared-for, grass-fed cows. The milk is naturally cultured into thick curd overnight in clay pots, churned bi-directionally using wooden bilona to isolate fresh makhan, and gently simmered on mild flame to produce golden, granular Danedar Ghee.
                </p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-brand">
                <CheckCircle2 size={16} />
                <span>Takes 30+ litres of whole milk per 1 litre Ghee</span>
              </div>
            </div>

            {/* Pillar 2: Lakdi Ghani Mustard */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 hover:border-brand/40 shadow-card-lux transition-all flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-brand flex items-center justify-center text-3xl mb-5 shadow-xs">
                  🌱
                </div>
                <span className="text-[11px] font-bold text-brand uppercase tracking-wider">
                  Pillar 2 • Wood-Pressed Craft
                </span>
                <h3 className="font-heading font-extrabold text-xl text-brand-darkest mb-3 mt-1">
                  The Wooden Lakdi Kolhu Press
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium mb-4">
                  Selected organic mustard seeds are sun-dried and crushed slowly inside traditional wooden pestles. Because wood does not conduct friction heat, the extraction temperature remains strictly below 40°C, locking in natural Allyl Isothiocyanate and heart-friendly Omega-3s.
                </p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-brand">
                <CheckCircle2 size={16} />
                <span>0% Hexane Solvents • 0% Argemone • 0% Mineral Oil</span>
              </div>
            </div>

            {/* Pillar 3: Groundnut Oil */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 hover:border-brand/40 shadow-card-lux transition-all flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center text-3xl mb-5 shadow-xs">
                  🥜
                </div>
                <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider">
                  Pillar 3 • Single-Origin Purity
                </span>
                <h3 className="font-heading font-extrabold text-xl text-brand-darkest mb-3 mt-1">
                  Wood-Pressed Groundnut Purity
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium mb-4">
                  Sourced from the sun-drenched peanut fields of Saurashtra, our peanuts are cold-pressed in wood kolhus without chemical refining or high-heat bleaching. Rich in natural plant phytosterols, Vitamin E, and heart-friendly MUFA.
                </p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-brand">
                <CheckCircle2 size={16} />
                <span>Unrefined • High smoke point (225°C) • Zero Trans-fat</span>
              </div>
            </div>
          </div>
        </div>

        {/* Narrative Section 3: Farm-to-Kitchen Journey 4-Stage Horizontal Flow */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-card-lux mb-12">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-bold text-gold-dark uppercase tracking-wider block mb-1">
              Traceable Provenance
            </span>
            <h3 className="font-heading font-black text-xl sm:text-2xl text-brand-darkest">
              The 4-Stage Farm to Kitchen Journey
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-100/90 text-center space-y-2">
              <div className="w-10 h-10 mx-auto rounded-full bg-amber-200 text-gold-dark font-black text-sm flex items-center justify-center">
                1
              </div>
              <h4 className="font-heading font-extrabold text-sm text-brand-darkest">Ethical Sourcing</h4>
              <p className="text-xs text-gray-600 font-medium">Whole milk from grass-fed cows & sun-dried organic seeds.</p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-100/90 text-center space-y-2">
              <div className="w-10 h-10 mx-auto rounded-full bg-emerald-200 text-brand font-black text-sm flex items-center justify-center">
                2
              </div>
              <h4 className="font-heading font-extrabold text-sm text-brand-darkest">Curd & Kolhu Craft</h4>
              <p className="text-xs text-gray-600 font-medium">Clay-pot whole curd churning and low-RPM wooden pestle pressing.</p>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-100/90 text-center space-y-2">
              <div className="w-10 h-10 mx-auto rounded-full bg-amber-200 text-gold-dark font-black text-sm flex items-center justify-center">
                3
              </div>
              <h4 className="font-heading font-extrabold text-sm text-brand-darkest">Zero Chemical Filtration</h4>
              <p className="text-xs text-gray-600 font-medium">Pure physical gravity settlement and natural multi-layer cotton mesh.</p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-100/90 text-center space-y-2">
              <div className="w-10 h-10 mx-auto rounded-full bg-emerald-200 text-brand font-black text-sm flex items-center justify-center">
                4
              </div>
              <h4 className="font-heading font-extrabold text-sm text-brand-darkest">UV Glass Sealing</h4>
              <p className="text-xs text-gray-600 font-medium">Hermetically sealed in dark glass jars with NABL batch report verification.</p>
            </div>
          </div>
        </div>

        {/* Commitment Solemn Pledge Box */}
        <div className="bg-gradient-to-r from-brand-darkest via-[#06332A] to-brand text-white rounded-3xl p-8 sm:p-14 text-center relative overflow-hidden shadow-card-lux">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 bg-gold text-brand-darkest font-extrabold text-xs rounded-full uppercase tracking-wider mb-4 shadow-sm">
              Our Solemn Pledge
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-4xl text-white mb-4 leading-tight">
              If It Is Not 100% Pure, It Will Never Leave Our Farm.
            </h2>
            <p className="text-emerald-100 text-xs sm:text-sm lg:text-base max-w-2xl mx-auto mb-8 font-medium leading-relaxed">
              Every glass jar and tin is sealed with strict batch tracking and independent NABL accredited laboratory analysis. Experience genuine health, vitality, and traditional aroma in every meal.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/shop"
                className="px-8 py-3.5 bg-gold hover:bg-gold-light text-brand-darkest font-extrabold rounded-xl text-xs sm:text-sm transition-all shadow-md active:scale-98"
              >
                Explore All Pure Products
              </Link>
              <Link
                to="/quality-reports"
                className="px-7 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold rounded-xl text-xs sm:text-sm transition-all flex items-center gap-2"
              >
                <span>Inspect Lab Reports</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
