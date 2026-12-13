import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Flame,
  Droplets,
  Package,
  Grid,
  HeartHandshake,
  FileCheck2,
  BookOpen,
  HelpCircle,
  PhoneCall,
  LogIn,
  ArrowRight
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC<{ onOpenLabModal?: () => void }> = ({ onOpenLabModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [blogsDropdownOpen, setBlogsDropdownOpen] = useState(false);
  
  const shopDropdownRef = useRef<HTMLDivElement>(null);
  const blogsDropdownRef = useRef<HTMLDivElement>(null);

  const { totalItems, setIsCartOpen } = useCart();
  const { user, openAuthModal, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (shopDropdownRef.current && !shopDropdownRef.current.contains(event.target as Node)) {
        setShopDropdownOpen(false);
      }
      if (blogsDropdownRef.current && !blogsDropdownRef.current.contains(event.target as Node)) {
        setBlogsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  const shopCategories = [
    { title: 'Pure Desi Cow Ghee', path: '/shop?category=ghee', icon: Flame, tag: 'Bestseller' },
    { title: 'Wood-Pressed Oils', path: '/shop?category=oils', icon: Droplets, tag: 'Lakdi Kolhu' },
    { title: 'Healthy Kitchen Combos', path: '/shop?category=combos', icon: Package, tag: 'Save 20%' },
    { title: 'All Products', path: '/shop', icon: Grid, tag: 'Full Range' },
  ];

  const blogLinks = [
    { title: 'Our 5-Step Story', path: '/our-story' },
    { title: 'NABL Lab Reports', path: '/quality-reports' },
    { title: 'Heritage Vedic Recipes', path: '/recipes' },
    { title: 'Purity FAQ & Guide', path: '/faq' },
  ];

  const announcementMessages = [
    '🌧️ Rain Alert: Expect minor delivery delays. 🌧️',
    '🚚 FREE Delivery on all orders above ₹999!',
    '🌿 100% Traditional Vedic Bilona & Cold-Pressed Lakdi Kolhu Purity',
    '🎁 Use Code PURE15 for 15% OFF on your first order!'
  ];
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % announcementMessages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [announcementMessages.length]);

  return (
    <>
      {/* 1. Top Announcement Alert Strip (Scrolls naturally with page) */}
      <div className="bg-[#00382B] text-emerald-100 text-[11px] sm:text-xs py-1.5 px-4 text-center font-medium border-b border-emerald-900/40 overflow-hidden relative h-7.5 flex items-center justify-center font-sans">
        <AnimatePresence mode="wait">
          <motion.div
            key={announcementIndex}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="flex items-center justify-center gap-2 whitespace-nowrap text-amber-200/95"
          >
            <span>{announcementMessages[announcementIndex]}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. ONLY the Main Center Navigation Bar is Sticky */}
      <header className={`sticky top-0 z-40 w-full bg-white transition-all duration-200 font-sans ${
        isScrolled ? 'shadow-md border-b border-gray-200' : 'shadow-2xs border-b border-gray-100'
      }`}>
        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12">
          
          {/* Mobile Top Bar (< lg): Hamburger + Logo + Capsule Search Input */}
          <div className="lg:hidden flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-3">
            {/* Left: Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 -ml-1 text-[#00382B] hover:bg-gray-100 rounded-lg transition-colors shrink-0"
              aria-label="Toggle Menu"
            >
              <Menu size={22} className="stroke-[2.2]" />
            </button>

            {/* Official BS Nutri Logo */}
            <Link to="/" className="flex items-center shrink-0 py-0.5">
              <img
                src="/logo.svg"
                alt="BS Nutri"
                className="h-7 sm:h-8 w-auto object-contain hover:opacity-90 transition-opacity"
              />
            </Link>

            {/* Right: Rounded Search Input Capsule */}
            <div
              onClick={() => setSearchOpen(true)}
              className="flex-1 max-w-[240px] sm:max-w-xs ml-auto flex items-center gap-1.5 px-3 py-1.5 sm:py-2 bg-white rounded-full border border-gray-300 text-gray-400 text-xs shadow-2xs hover:border-[#00584B] transition-colors cursor-pointer"
            >
              <span className="truncate text-[11px] sm:text-xs text-gray-500">
                Search for "A2 Desi Cow...
              </span>
            </div>
          </div>

          {/* Desktop Top Bar (>= lg): Logo + Center Nav Links + Right Action Icons */}
          <div className="hidden lg:flex items-center justify-between h-16 sm:h-18 gap-3 sm:gap-6">
            
            {/* Official BS Nutri Logo */}
            <Link to="/" className="flex items-center shrink-0 py-1 mr-2">
              <img
                src="/logo.svg"
                alt="BS Nutri"
                className="h-8 sm:h-9 md:h-10 w-auto object-contain hover:opacity-90 transition-opacity"
              />
            </Link>

            {/* Desktop Center Navigation Links (Single Line, No Wrap) */}
            <nav className="flex items-center gap-3.5 xl:gap-5 text-[13px] xl:text-[14px] font-semibold text-gray-800 whitespace-nowrap">
              <Link
                to="/shop"
                className={`hover:text-[#00584B] transition-colors py-1 shrink-0 ${
                  location.pathname === '/shop' && !location.search ? 'text-[#00584B] font-bold border-b-2 border-[#00584B]' : ''
                }`}
              >
                All Products
              </Link>

              <Link
                to="/shop?category=ghee"
                className={`hover:text-[#00584B] transition-colors py-1 shrink-0 ${
                  location.search.includes('ghee') ? 'text-[#00584B] font-bold border-b-2 border-[#00584B]' : ''
                }`}
              >
                Pure Desi Ghee
              </Link>

              <Link
                to="/shop?category=oils"
                className={`hover:text-[#00584B] transition-colors py-1 shrink-0 ${
                  location.search.includes('oils') ? 'text-[#00584B] font-bold border-b-2 border-[#00584B]' : ''
                }`}
              >
                Cold-Pressed Oils
              </Link>

              <Link
                to="/shop?category=combos"
                className={`hover:text-[#00584B] transition-colors py-1 shrink-0 ${
                  location.search.includes('combos') ? 'text-[#00584B] font-bold border-b-2 border-[#00584B]' : ''
                }`}
              >
                Combos
              </Link>

              <Link
                to="/shop?category=deals"
                className="text-[#008A5E] font-bold hover:text-[#00584B] transition-colors py-1 shrink-0 flex items-center gap-1"
              >
                <span>Hot Deals</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#008A5E] animate-pulse" />
              </Link>

              {/* Shop Categories Dropdown */}
              <div
                ref={shopDropdownRef}
                className="relative shrink-0"
                onMouseEnter={() => setShopDropdownOpen(true)}
                onMouseLeave={() => setShopDropdownOpen(false)}
              >
                <button
                  onClick={() => setShopDropdownOpen(!shopDropdownOpen)}
                  className="flex items-center gap-1 hover:text-[#00584B] transition-colors py-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Categories</span>
                  <ChevronDown size={14} className={`transition-transform duration-200 text-gray-500 ${shopDropdownOpen ? 'rotate-180 text-[#00584B]' : ''}`} />
                </button>

                <AnimatePresence>
                  {shopDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50"
                    >
                      {shopCategories.map((item) => (
                        <Link
                          key={item.title}
                          to={item.path}
                          onClick={() => setShopDropdownOpen(false)}
                          className="flex items-center justify-between p-2.5 rounded-xl hover:bg-emerald-50 text-xs font-semibold text-gray-800 hover:text-[#00584B] transition-colors whitespace-nowrap"
                        >
                          <div className="flex items-center gap-2">
                            <item.icon size={16} className="text-[#00584B]" />
                            <span>{item.title}</span>
                          </div>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">
                            {item.tag}
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Explore / More Dropdown */}
              <div
                ref={blogsDropdownRef}
                className="relative shrink-0"
                onMouseEnter={() => setBlogsDropdownOpen(true)}
                onMouseLeave={() => setBlogsDropdownOpen(false)}
              >
                <button
                  onClick={() => setBlogsDropdownOpen(!blogsDropdownOpen)}
                  className="flex items-center gap-1 hover:text-[#00584B] transition-colors py-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore</span>
                  <ChevronDown size={14} className={`transition-transform duration-200 text-gray-500 ${blogsDropdownOpen ? 'rotate-180 text-[#00584B]' : ''}`} />
                </button>

                <AnimatePresence>
                  {blogsDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      className="absolute top-full right-0 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50"
                    >
                      {blogLinks.map((item) => (
                        <Link
                          key={item.title}
                          to={item.path}
                          onClick={() => setBlogsDropdownOpen(false)}
                          className="block p-2.5 rounded-xl hover:bg-emerald-50 text-xs font-semibold text-gray-800 hover:text-[#00584B] transition-colors whitespace-nowrap"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Right Action Icons (Search, Profile, Cart) */}
            <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
              
              {/* Search Icon */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-gray-700 hover:text-[#00584B] hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Search products"
                title="Search"
              >
                <Search size={20} strokeWidth={1.8} />
              </button>

              {/* Profile / Account Icon */}
              {user ? (
                <Link
                  to="/profile"
                  className="p-1.5 text-gray-700 hover:text-[#00584B] hover:bg-gray-100 rounded-full transition-colors flex items-center justify-center"
                  title={`Account: ${user.name}`}
                  aria-label="User Account"
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full object-cover border border-[#00584B]/30" />
                  ) : (
                    <User size={20} strokeWidth={1.8} />
                  )}
                </Link>
              ) : (
                <button
                  onClick={() => openAuthModal('login')}
                  className="p-2 text-gray-700 hover:text-[#00584B] hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Login Account"
                  title="Login"
                >
                  <User size={20} strokeWidth={1.8} />
                </button>
              )}

              {/* Cart Basket Icon */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-gray-700 hover:text-[#00584B] hover:bg-gray-100 rounded-full transition-colors relative"
                aria-label="Shopping Cart"
                title="Shopping Bag"
              >
                <ShoppingBag size={21} strokeWidth={1.8} />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-[#00584B] text-white font-bold text-[10px] leading-none rounded-full flex items-center justify-center border-2 border-white shadow-xs pointer-events-none">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* Search Bar Dropdown Overlay */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-gray-100 bg-white px-4 py-3.5 overflow-hidden shadow-md"
            >
              <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto flex items-center gap-2">
                <div className="relative flex-1">
                  <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for Pure Desi Cow Ghee, Cold-Pressed Mustard Oil, Coconut Oil..."
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00584B]"
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#00584B] text-white font-bold text-xs rounded-xl hover:bg-[#00483E] transition-colors shadow-2xs"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-2 text-gray-400 hover:text-gray-700"
                >
                  <X size={18} />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Standalone Fullscreen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[9999] lg:hidden flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Slide-in Sheet */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 240 }}
              className="relative w-[85%] max-w-[320px] bg-white h-full flex flex-col shadow-2xl z-10 overflow-hidden"
            >
              {/* Drawer Header */}
              <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-[#FAF7EE]">
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center">
                  <img src="/logo.svg" alt="BS Nutri" className="h-9 w-auto object-contain" />
                </Link>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-gray-500 hover:text-gray-800 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-4">
                {user ? (
                  <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#00584B] text-white flex items-center justify-center font-bold text-xs">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <span className="font-heading font-bold text-xs text-gray-900 block">
                          {user.name}
                        </span>
                        <span className="text-[10px] text-gray-500">{user.phone}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="text-[10px] text-rose-600 font-bold hover:underline"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal('login');
                    }}
                    className="w-full p-3 bg-[#00584B] text-white rounded-2xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
                  >
                    <LogIn size={15} />
                    <span>Login / Create Account</span>
                  </button>
                )}

                {/* Categories */}
                <div>
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-2 px-1">
                    Categories
                  </span>
                  <div className="flex flex-col gap-1">
                    {shopCategories.map((item) => (
                      <Link
                        key={item.title}
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-gray-50 text-xs font-semibold text-gray-800"
                      >
                        <div className="flex items-center gap-2">
                          <item.icon size={16} className="text-[#00584B]" />
                          <span>{item.title}</span>
                        </div>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">
                          {item.tag}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Explore Links */}
                <div className="border-t border-gray-100 pt-3">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-2 px-1">
                    Explore & Learn
                  </span>
                  <div className="flex flex-col gap-1">
                    {[
                      { label: 'All Products', path: '/shop', icon: Grid },
                      { label: 'Our 5-Step Story', path: '/our-story', icon: HeartHandshake },
                      { label: 'NABL Lab Reports', path: '/quality-reports', icon: FileCheck2 },
                      { label: 'Heritage Recipes', path: '/recipes', icon: BookOpen },
                      { label: 'FAQ & Purity Guide', path: '/faq', icon: HelpCircle },
                      { label: 'Contact & Support', path: '/contact', icon: PhoneCall },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-50"
                        >
                          <Icon size={16} className="text-gray-400" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Drawer Bottom CTA */}
              <div className="p-3.5 border-t border-gray-100 bg-gray-50 flex flex-col gap-2">
                <a
                  href="https://wa.me/919079315049?text=Namaste%20BS%20Nutri,%20I%20want%20to%20order!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#25D366] text-white rounded-xl font-bold text-xs shadow-sm active:scale-95"
                >
                  <WhatsAppIcon size={16} />
                  <span>Instant WhatsApp Order</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
