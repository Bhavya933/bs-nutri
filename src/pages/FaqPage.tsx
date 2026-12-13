import React, { useState, useMemo } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { faqsData } from '../data/process';
import { 
  ChevronDown, 
  Search, 
  HelpCircle, 
  ShieldCheck, 
  Sparkles, 
  Truck, 
  Clock, 
  MessageSquare,
  Flame,
  PhoneCall,
  CheckCircle2,
  X
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

type CategoryFilter = 'all' | 'bilona-ghee' | 'cold-pressed-oils' | 'quality' | 'shipping' | 'storage';

interface CategoryOption {
  id: CategoryFilter;
  label: string;
  icon: string;
}

const CATEGORIES: CategoryOption[] = [
  { id: 'all', label: 'All Inquiries', icon: '✨' },
  { id: 'bilona-ghee', label: 'Vedic Bilona Ghee', icon: '🏺' },
  { id: 'cold-pressed-oils', label: 'Cold-Pressed Oils', icon: '🌿' },
  { id: 'quality', label: 'Purity & Lab Tests', icon: '🔬' },
  { id: 'shipping', label: 'Shipping & Delivery', icon: '📦' },
  { id: 'storage', label: 'Shelf Life & Storage', icon: '💡' },
];

export const FaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');

  const filteredFaqs = useMemo(() => {
    return faqsData.filter((faq) => {
      const matchesSearch =
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === 'all' || faq.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const expandAll = () => {
    // If openIndex is -1 or null, we can represent all expanded or toggle
    setOpenIndex(null);
  };

  return (
    <div className="bg-transparent min-h-screen pb-24 relative">
      <Breadcrumbs items={[{ label: 'Help & FAQ' }]} />

      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6">
        {/* Full-width Hero Header Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-darkest via-[#0B3B32] to-[#124E43] text-white p-6 sm:p-10 lg:p-12 mb-8 shadow-card-lux border border-emerald-800/40">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-1 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold-light text-xs font-black uppercase tracking-wider mb-3">
              <Sparkles size={14} className="text-gold" />
              <span>Vedic Knowledge Desk & FAQs</span>
            </div>
            <h1 className="font-heading font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              Frequently Asked Questions & Purity Guide
            </h1>
            <p className="text-emerald-100/90 text-xs sm:text-sm lg:text-base mt-3 max-w-3xl leading-relaxed font-medium">
              Transparent, scientifically grounded answers about our traditional curd-churned Bilona method, wooden Lakdi Kolhu pressing below 40°C, shatter-proof packaging, and pan-India express dispatch.
            </p>

            {/* Quick Search in Hero */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3 max-w-2xl">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search questions (e.g. Bilona, Shelf life, Lab test, Delivery)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-10 py-3.5 text-xs sm:text-sm bg-white/95 text-gray-900 placeholder-gray-400 rounded-2xl shadow-md focus:outline-none focus:ring-2 focus:ring-gold font-medium"
                />
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            {/* Quick Keyword Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-emerald-200/80">
              <span className="font-semibold text-white/70">Popular:</span>
              {[
                { term: 'Bilona', label: 'Bilona Ghee' },
                { term: 'Mustard', label: 'Mustard Aroma' },
                { term: 'Groundnut', label: 'Groundnut Oil' },
                { term: 'Shelf life', label: 'Shelf Life' },
                { term: 'tested', label: 'Lab Tests' },
              ].map((pill) => (
                <button
                  key={pill.term}
                  onClick={() => setSearchQuery(pill.term)}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-medium transition-colors"
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Widescreen 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (Sticky Sidebar) */}
          <div className="lg:col-span-4 xl:col-span-3 space-y-6">
            {/* Category Navigation Card */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-amber-100/80 shadow-card-lux">
              <h3 className="font-heading font-extrabold text-sm uppercase tracking-wider text-brand-darkest mb-4 flex items-center justify-between">
                <span>FAQ Categories</span>
                <span className="text-[11px] font-bold text-gray-400">
                  {filteredFaqs.length} {filteredFaqs.length === 1 ? 'result' : 'results'}
                </span>
              </h3>

              <div className="space-y-1.5">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  const count = cat.id === 'all' 
                    ? faqsData.length 
                    : faqsData.filter(f => f.category === cat.id).length;

                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setActiveCategory(cat.id);
                        setOpenIndex(null);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all text-left ${
                        isActive
                          ? 'bg-brand text-white shadow-xs'
                          : 'bg-gray-50/80 text-gray-700 hover:bg-amber-50 hover:text-brand'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="text-base">{cat.icon}</span>
                        <span>{cat.label}</span>
                      </span>
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-gray-200/70 text-gray-600'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* WhatsApp Direct Support Card */}
            <div className="bg-gradient-to-br from-[#064E3B] to-[#047857] text-white rounded-3xl p-6 shadow-card-lux border border-emerald-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center text-white mb-4 shadow-inner">
                <WhatsAppIcon size={24} className="text-emerald-300" />
              </div>
              <h4 className="font-heading font-black text-lg text-white mb-2">
                Need Instant Help?
              </h4>
              <p className="text-xs text-emerald-100/90 leading-relaxed mb-5 font-medium">
                Have specific queries regarding A2 Bilona benefits, custom bulk sizes, or delivery tracking? Speak directly with our nutritionists on WhatsApp.
              </p>
              <a
                href="https://wa.me/919999999999?text=Hello%20BS%20Nutri%20Team,%20I%20have%20a%20question%20regarding%20your%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-white hover:bg-gold-light text-[#064E3B] font-extrabold text-xs rounded-xl transition-all shadow-md active:scale-98"
              >
                <WhatsAppIcon size={16} />
                <span>Chat with Specialist</span>
              </a>
            </div>

            {/* Purity Guarantee Badges */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-5 border border-amber-100/80 shadow-xs space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-100/70 text-gold-dark flex items-center justify-center shrink-0">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-gray-900">100% Traditional Vedic</h5>
                  <p className="text-[11px] text-gray-500">Curd-churned, zero machine boilers</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100/70 text-brand flex items-center justify-center shrink-0">
                  <Flame size={18} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-gray-900">Cold-Pressed Below 40°C</h5>
                  <p className="text-[11px] text-gray-500">Unrefined Lakdi Kolhu oils</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-100/70 text-blue-700 flex items-center justify-center shrink-0">
                  <Truck size={18} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-gray-900">Free PAN-India Shipping</h5>
                  <p className="text-[11px] text-gray-500">On all prepaid orders over ₹999</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: FAQ Accordions Grid */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-4">
            {/* Header row with count and quick actions */}
            <div className="flex items-center justify-between px-2 pb-1">
              <span className="text-xs font-bold text-gray-500">
                Showing <strong className="text-brand-darkest">{filteredFaqs.length}</strong> questions
                {activeCategory !== 'all' && (
                  <span> in category <strong className="text-brand capitalize">"{activeCategory.replace('-', ' ')}"</strong></span>
                )}
                {searchQuery && (
                  <span> matching <strong className="text-brand">"{searchQuery}"</strong></span>
                )}
              </span>

              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-bold text-brand hover:underline"
                >
                  Clear Search
                </button>
              )}
            </div>

            {/* Empty State */}
            {filteredFaqs.length === 0 ? (
              <div className="text-center py-16 px-6 bg-white rounded-3xl border border-gray-200 shadow-sm">
                <HelpCircle size={44} className="text-gray-300 mx-auto mb-3" />
                <h3 className="font-heading font-extrabold text-lg text-brand-darkest">
                  No questions match your search
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-md mx-auto">
                  Try searching for general keywords like "Bilona", "Mustard", "Packaging", or chat with our team on WhatsApp directly.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="mt-5 px-5 py-2.5 bg-brand text-white rounded-xl text-xs font-bold hover:bg-brand-dark transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              /* Expansive 2-Column Grid on XL Screens */
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div
                      key={idx}
                      className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                        isOpen
                          ? 'border-brand/40 shadow-card-lux ring-1 ring-brand/20'
                          : 'border-gray-200 hover:border-brand/30 shadow-2xs hover:shadow-sm'
                      }`}
                    >
                      <button
                        onClick={() => toggleAccordion(idx)}
                        className="w-full p-5 text-left flex justify-between items-start gap-4 hover:bg-gray-50/50 transition-colors"
                      >
                        <div className="space-y-1.5 flex-1 pr-2">
                          {faq.category && (
                            <span className="inline-block px-2 py-0.5 rounded-md bg-amber-50 text-[10px] font-extrabold text-gold-dark uppercase tracking-wider">
                              {faq.category.replace('-', ' ')}
                            </span>
                          )}
                          <h4 className="font-heading font-extrabold text-sm sm:text-base text-brand-darkest leading-snug">
                            {faq.question}
                          </h4>
                        </div>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                            isOpen
                              ? 'bg-brand text-white rotate-180'
                              : 'bg-gray-100 text-gray-500 hover:bg-amber-100 hover:text-brand'
                          }`}
                        >
                          <ChevronDown size={16} />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100/90 pt-4 bg-[#FDFAF6]/40">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Bottom Support Banner */}
            <div className="mt-8 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <h4 className="font-heading font-black text-lg sm:text-xl text-brand-darkest">
                  Still have questions about our products?
                </h4>
                <p className="text-xs sm:text-sm text-gray-600">
                  Our team is available 7 days a week (9 AM - 8 PM) to assist you with order tracking, Vedic preparation queries, and bulk orders.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="tel:+919999999999"
                  className="px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                >
                  <PhoneCall size={15} />
                  <span>Call Support</span>
                </a>
                <a
                  href="https://wa.me/919999999999?text=Hello%20BS%20Nutri%20Team,%20I%20have%20a%20question."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-brand hover:bg-brand-dark text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm"
                >
                  <WhatsAppIcon size={15} />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
