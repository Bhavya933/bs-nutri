import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Compass, ShoppingBag, ShieldCheck, FileText, Info, BookOpen, User, ChevronRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const SitemapPage: React.FC = () => {
  const sitemapSections = [
    {
      title: 'Shop & Categories',
      icon: <ShoppingBag size={20} className="text-amber-700" />,
      links: [
        { label: 'All Products (Shop Catalog)', path: '/shop' },
        { label: 'Pure Desi Cow Ghee (A2 Vedic)', path: '/shop?category=ghee' },
        { label: 'Cold-Pressed Cooking Oils', path: '/shop?category=oils' },
        { label: 'Value Combos & Duos', path: '/shop?category=combos' },
        { label: 'Special Offers & Discounts', path: '/shop' },
      ],
    },
    {
      title: 'Our Flagship Products',
      icon: <Sparkles size={20} className="text-amber-700" />,
      links: [
        { label: 'Pure Desi Cow Ghee (1L Glass Jar)', path: '/product/ghee-pure-desi-1l' },
        { label: 'Pure Desi Cow Ghee (500ml Jar)', path: '/product/ghee-pure-desi-500ml' },
        { label: 'Wood-Pressed Black Mustard Oil (Kali Sarson 1L)', path: '/product/oil-black-mustard-1l' },
        { label: 'Cold-Pressed Yellow Mustard Oil (Peeli Sarson 1L)', path: '/product/oil-mustard-1l' },
        { label: 'Cold-Pressed Virgin Coconut Oil (1L Glass Bottle)', path: '/product/oil-coconut-1l' },
        { label: 'Wood-Pressed Groundnut Oil (Moongfali Tel 1L)', path: '/product/oil-groundnut-1l' },
        { label: 'Wood-Pressed Black Sesame Oil (Kala Til Tel 1L)', path: '/product/oil-sesame-1l' },
        { label: 'Pure Ghee & Mustard Oil Duo Pack', path: '/product/combo-ghee-mustard-oil' },
      ],
    },
    {
      title: 'Company & Heritage',
      icon: <Info size={20} className="text-amber-700" />,
      links: [
        { label: 'Home Page', path: '/' },
        { label: 'Our Story & Vedic Farm Heritage', path: '/our-story' },
        { label: 'Corporate Heritage & About Us', path: '/about' },
        { label: 'Quality & NABL Lab Reports', path: '/quality' },
        { label: 'Authentic Kitchen Recipes', path: '/recipes' },
        { label: 'Contact Us & Support', path: '/contact' },
      ],
    },
    {
      title: 'Customer Care & Help',
      icon: <User size={20} className="text-amber-700" />,
      links: [
        { label: 'My Account / Profile', path: '/profile' },
        { label: 'Order History & Status', path: '/orders' },
        { label: 'Live Order Tracker', path: '/track-order' },
        { label: 'Saved Addresses', path: '/addresses' },
        { label: 'Secure Checkout', path: '/checkout' },
        { label: 'Frequently Asked Questions (FAQ)', path: '/faq' },
      ],
    },
    {
      title: 'Legal & Policies',
      icon: <ShieldCheck size={20} className="text-amber-700" />,
      links: [
        { label: 'Privacy Policy', path: '/privacy-policy' },
        { label: 'Shipping & Delivery Policy', path: '/shipping-policy' },
        { label: 'Refund & Replacement Policy', path: '/refund-policy' },
        { label: 'Terms of Service', path: '/terms-of-service' },
        { label: 'XML Sitemap (Search Engines)', path: '/sitemap.xml' },
      ],
    },
  ];

  return (
    <div className="bg-[#FAF7F0] min-h-screen pb-24 font-sans text-gray-900">
      <Breadcrumbs items={[{ label: 'Sitemap' }]} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        {/* Hero Header */}
        <div className="bg-gradient-to-r from-[#00382B] via-[#004D3F] to-[#00584B] rounded-3xl p-6 sm:p-10 text-white shadow-lg mb-8 relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/20 text-amber-200 border border-amber-400/30 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <Compass size={14} />
              <span>Navigation Directory</span>
            </div>
            <h1 className="font-serif font-black text-2xl sm:text-4xl leading-tight">
              Website Sitemap
            </h1>
            <p className="text-emerald-100/90 text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed">
              Explore the complete hierarchy and directory of BS Nutri pages, Vedic products, lab test certifications, and customer resources.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#F5E5C9] text-[#00382B] hover:bg-white rounded-xl text-xs font-bold transition-all shadow-sm"
              >
                <FileText size={14} />
                <span>View Google XML Sitemap (sitemap.xml)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Sitemap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sitemapSections.map((section, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-amber-200/80 shadow-md hover:shadow-lg transition-shadow flex flex-col"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-amber-100 mb-4">
                <div className="p-2.5 bg-amber-50 rounded-2xl border border-amber-200/60">
                  {section.icon}
                </div>
                <h2 className="font-serif font-bold text-lg text-[#00382B]">
                  {section.title}
                </h2>
              </div>

              <ul className="space-y-2.5 flex-1">
                {section.links.map((item, lIdx) => (
                  <li key={lIdx}>
                    <Link
                      to={item.path}
                      className="group flex items-center justify-between text-xs sm:text-sm text-gray-700 hover:text-amber-900 font-medium py-1 px-2 rounded-lg hover:bg-amber-50 transition-colors"
                    >
                      <span className="group-hover:translate-x-1 transition-transform inline-block">
                        {item.label}
                      </span>
                      <ChevronRight size={14} className="text-gray-400 group-hover:text-amber-800 transition-colors shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-8 bg-gradient-to-r from-amber-100 to-amber-50 rounded-3xl p-6 border border-amber-300/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-serif font-bold text-base text-[#00382B]">Looking for something specific?</h3>
            <p className="text-xs text-gray-600 mt-0.5">Explore our full certified lab tested collection or connect directly with our support team.</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/shop"
              className="px-5 py-2.5 bg-[#00382B] text-amber-300 hover:bg-[#004D3F] rounded-xl text-xs font-bold transition-colors shadow-sm"
            >
              Shop All Products
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-white border border-amber-300 text-gray-800 hover:bg-amber-50 rounded-xl text-xs font-bold transition-colors shadow-sm"
            >
              Contact Support
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
