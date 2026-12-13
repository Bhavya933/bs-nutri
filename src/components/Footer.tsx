import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Award,
  Truck,
  RotateCcw,
  ArrowUp,
  Phone,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.85 } });
  };

  const copyCoupon = () => {
    navigator.clipboard.writeText('PURE15');
    setCopiedCoupon(true);
    setTimeout(() => setCopiedCoupon(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-white font-sans">
      
      {/* 1. TOP CREATIVE VALUE PROPOSITION STRIP (Infinite Seamless Auto-Scrolling Marquee) */}
      <div className="bg-[#F9F4E8] border-t border-b border-amber-200/60 py-3.5 sm:py-4 overflow-hidden select-none">
        <div className="w-full">
          {/* Marquee Track: Two identical 50% halves for flawless infinite loop */}
          <div className="animate-marquee flex items-center">
            {[0, 1].map((halfIndex) => (
              <div key={halfIndex} className="flex items-center shrink-0">
                {[0, 1, 2, 3].map((repIndex) => (
                  <div key={repIndex} className="flex items-center gap-6 sm:gap-8 mr-6 sm:mr-8 shrink-0">
                    
                    {/* 1. Native Direct Sourcing */}
                    <div className="flex items-center gap-3 shrink-0 bg-white/90 px-4 py-2.5 rounded-2xl border border-amber-200/90 shadow-2xs">
                      <div className="w-9 h-9 rounded-xl bg-white border border-amber-200 text-[#00584B] flex items-center justify-center shrink-0 shadow-2xs">
                        <ShieldCheck size={19} className="text-[#00584B]" />
                      </div>
                      <div>
                        <h4 className="font-heading font-extrabold text-xs sm:text-sm text-[#00382B] whitespace-nowrap">100% Native Sourced</h4>
                        <p className="text-[11px] text-gray-600 mt-0.5 leading-tight whitespace-nowrap">
                          Direct from 5,000+ organic farmer families.
                        </p>
                      </div>
                    </div>

                    {/* 2. Traditional Lakdi Kolhu */}
                    <div className="flex items-center gap-3 shrink-0 bg-white/90 px-4 py-2.5 rounded-2xl border border-amber-200/90 shadow-2xs">
                      <div className="w-9 h-9 rounded-xl bg-white border border-amber-200 text-[#00584B] flex items-center justify-center shrink-0 shadow-2xs">
                        <Award size={19} className="text-[#00584B]" />
                      </div>
                      <div>
                        <h4 className="font-heading font-extrabold text-xs sm:text-sm text-[#00382B] whitespace-nowrap">Wood-Press &amp; Bilona</h4>
                        <p className="text-[11px] text-gray-600 mt-0.5 leading-tight whitespace-nowrap">
                          Zero chemical heat, authentic Vedic craft.
                        </p>
                      </div>
                    </div>

                    {/* 3. 170+ Lab Tests */}
                    <div className="flex items-center gap-3 shrink-0 bg-white/90 px-4 py-2.5 rounded-2xl border border-amber-200/90 shadow-2xs">
                      <div className="w-9 h-9 rounded-xl bg-white border border-amber-200 text-[#00584B] flex items-center justify-center shrink-0 shadow-2xs">
                        <Sparkles size={19} className="text-[#00584B]" />
                      </div>
                      <div>
                        <h4 className="font-heading font-extrabold text-xs sm:text-sm text-[#00382B] whitespace-nowrap">170+ Lab Checked</h4>
                        <p className="text-[11px] text-gray-600 mt-0.5 leading-tight whitespace-nowrap">
                          NABL certified labs. NMR verified.
                        </p>
                      </div>
                    </div>

                    {/* 4. Express Free Delivery */}
                    <div className="flex items-center gap-3 shrink-0 bg-white/90 px-4 py-2.5 rounded-2xl border border-amber-200/90 shadow-2xs">
                      <div className="w-9 h-9 rounded-xl bg-white border border-amber-200 text-[#00584B] flex items-center justify-center shrink-0 shadow-2xs">
                        <Truck size={19} className="text-[#00584B]" />
                      </div>
                      <div>
                        <h4 className="font-heading font-extrabold text-xs sm:text-sm text-[#00382B] whitespace-nowrap">Fast Shipping</h4>
                        <p className="text-[11px] text-gray-600 mt-0.5 leading-tight whitespace-nowrap">
                          Free delivery &gt; ₹999 to all pincodes.
                        </p>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. OFFICIAL CERTIFICATIONS & ACCREDITATIONS BADGES BAR (Infinite Auto-Scroll Marquee) */}
      <div className="border-b border-gray-200/80 bg-white py-3.5 sm:py-4 overflow-hidden select-none">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 mb-2">
          <div className="text-center sm:text-left">
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block">
              CERTIFIED PURITY
            </span>
            <h5 className="font-serif font-bold text-xs sm:text-sm text-[#00584B]">
              Accredited by Global &amp; National Safety Bodies
            </h5>
          </div>
        </div>

        {/* Marquee Badges Row: Two identical 50% halves for flawless infinite loop */}
        <div className="w-full overflow-hidden mt-1.5">
          <div className="animate-marquee-fast flex items-center">
            {[0, 1].map((halfIndex) => (
              <div key={halfIndex} className="flex items-center shrink-0">
                {[0, 1, 2, 3].map((repIndex) => (
                  <div key={repIndex} className="flex items-center gap-3 sm:gap-4 mr-3 sm:mr-4 shrink-0">
                    
                    {/* ISO 9001 */}
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 shadow-2xs shrink-0">
                      <div className="w-5 h-5 rounded-full border border-emerald-800 flex items-center justify-center text-emerald-900 font-bold text-[7px]">
                        ISO
                      </div>
                      <span className="text-[10px] font-bold text-gray-800 whitespace-nowrap">9001:2015</span>
                    </div>

                    {/* ISO 22000 */}
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 shadow-2xs shrink-0">
                      <div className="w-5 h-5 rounded-full border border-emerald-800 flex items-center justify-center text-emerald-900 font-bold text-[7px]">
                        ISO
                      </div>
                      <span className="text-[10px] font-bold text-gray-800 whitespace-nowrap">22000:2018</span>
                    </div>

                    {/* FSSAI */}
                    <div className="px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 shadow-2xs flex items-center gap-1.5 shrink-0">
                      <span className="font-serif italic font-black text-xs text-[#2F6B4F]">fssai</span>
                      <span className="text-[9px] text-gray-600 font-semibold whitespace-nowrap">Lic. 12222031000151</span>
                    </div>

                    {/* FDA */}
                    <div className="px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 shadow-2xs flex items-center gap-1.5 shrink-0">
                      <span className="font-bold text-[10px] text-[#1E4D3E]">FDA</span>
                      <span className="text-[9px] text-gray-600 font-semibold whitespace-nowrap">Registered</span>
                    </div>

                    {/* GMP */}
                    <div className="px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 shadow-2xs flex items-center gap-1.5 shrink-0">
                      <span className="text-[8px] font-black text-emerald-800 bg-emerald-100 px-1 py-0.2 rounded">GMP</span>
                      <span className="text-[9px] text-gray-700 font-bold whitespace-nowrap">Practice</span>
                    </div>

                    {/* HACCP */}
                    <div className="px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 shadow-2xs flex items-center gap-1.5 shrink-0">
                      <span className="text-[9px] font-bold text-emerald-900">HACCP</span>
                      <span className="text-[9px] text-gray-600 font-medium whitespace-nowrap">Certified</span>
                    </div>

                    {/* IAF */}
                    <div className="px-3 py-1.5 rounded-xl border border-gray-200 bg-gray-50 shadow-2xs flex items-center gap-1.5 shrink-0">
                      <span className="text-[9px] font-black text-emerald-950">IAF</span>
                      <span className="text-[9px] text-gray-600 font-medium whitespace-nowrap">Member</span>
                    </div>

                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. MAIN ANVESHAN LUXURY DARK GREEN FOOTER */}
      <div className="bg-[#00483E] text-white pt-8 sm:pt-16 pb-24 sm:pb-14 relative overflow-hidden font-sans">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Main Grid: Responsive layout (Compact on Mobile, Full Spacious Columns on Laptop/Desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 sm:pb-12 items-start">
            
            {/* Col 1: Brand Info & Newsletter (Span 5 on Desktop) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              
              {/* Logo */}
              <div className="flex items-center justify-between gap-3">
                <Link to="/" className="inline-block">
                  <img
                    src="/logo.svg"
                    alt="BS Nutri"
                    className="h-8 sm:h-10 w-auto brightness-0 invert object-contain hover:opacity-90 transition-opacity"
                  />
                </Link>

                {/* Quick Help on Mobile only */}
                <div className="flex sm:hidden items-center gap-2">
                  <a
                    href="mailto:info@bsnutri.in"
                    className="w-7 h-7 rounded-full bg-[#E1C388] text-[#00483E] flex items-center justify-center text-xs shadow-2xs"
                    aria-label="Email"
                  >
                    <Mail size={13} className="stroke-[2.2]" />
                  </a>
                  <a
                    href="tel:+919079315049"
                    className="w-7 h-7 rounded-full bg-[#E1C388] text-[#00483E] flex items-center justify-center text-xs shadow-2xs"
                    aria-label="Call Support"
                  >
                    <Phone size={13} className="stroke-[2.2]" />
                  </a>
                  <Link
                    to="/contact"
                    className="px-3 py-1 bg-[#D4B270] text-[#00382B] font-bold text-[11px] rounded-full shadow-2xs"
                  >
                    Contact
                  </Link>
                </div>
              </div>

              {/* Office & Official Industry info */}
              <div className="text-[11px] sm:text-xs text-emerald-100/85 leading-relaxed space-y-1">
                <p className="font-bold text-white tracking-wide">BANARASHI LAL SATYANARAYAN INDUSTRIES</p>
                <p>Pithola, Jhunjhunu (Rajasthan), 333516</p>
                <p className="pt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>Customer Care:{' '}
                    <a href="tel:+919079315049" className="font-bold text-white hover:text-[#D4B270] underline">
                      +91 90793 15049
                    </a>
                  </span>
                  <span>E-mail:{' '}
                    <a href="mailto:info@bsnutri.in" className="font-bold text-white hover:text-[#D4B270] underline">
                      info@bsnutri.in
                    </a>
                  </span>
                </p>
              </div>

              {/* Newsletter Form */}
              <div className="pt-2 max-w-sm">
                <span className="font-heading font-extrabold text-xs uppercase tracking-wider text-white block mb-2">
                  SUBSCRIBE TO OUR NEWSLETTER
                </span>
                
                {subscribed ? (
                  <div className="p-3 bg-emerald-950/80 border border-amber-400/60 rounded-xl flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-white">✓ Subscribed! Use Code: PURE15</span>
                    <button
                      onClick={copyCoupon}
                      className="px-3 py-1 bg-[#D4B270] text-[#00382B] font-bold text-xs rounded-lg shadow-xs"
                    >
                      {copiedCoupon ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="relative">
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-emerald-950/40 border border-emerald-500/80 rounded-lg px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder:text-emerald-300/60 focus:outline-none focus:border-[#D4B270] pr-10 transition-colors"
                    />
                    <button
                      type="submit"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-emerald-300 hover:text-white transition-colors cursor-pointer"
                      aria-label="Submit Newsletter"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Combined Services & Policies Container (Equal 2 columns on Mobile, 4 columns span on Desktop) */}
            <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:col-span-4">
              {/* Col 2: SERVICES */}
              <div>
                <h4 className="font-heading font-extrabold text-white text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">
                  SERVICES
                </h4>
                <ul className="flex flex-col gap-2 sm:gap-2.5 text-xs sm:text-[13px] text-emerald-100/85">
                  <li><Link to="/shop" className="hover:text-[#D4B270] transition-colors">Shop</Link></li>
                  <li><Link to="/track-order" className="hover:text-[#D4B270] transition-colors">Track Your Order</Link></li>
                  <li><Link to="/our-story" className="hover:text-[#D4B270] transition-colors">Our Story</Link></li>
                  <li><Link to="/recipes" className="hover:text-[#D4B270] transition-colors">Blog</Link></li>
                  <li><Link to="/about" className="hover:text-[#D4B270] transition-colors">Corporate Info</Link></li>
                  <li><Link to="/contact" className="hover:text-[#D4B270] transition-colors">Contact Us</Link></li>
                </ul>
              </div>

              {/* Col 3: POLICIES */}
              <div>
                <h4 className="font-heading font-extrabold text-white text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">
                  POLICIES
                </h4>
                <ul className="flex flex-col gap-2 sm:gap-2.5 text-xs sm:text-[13px] text-emerald-100/85">
                  <li><Link to="/privacy-policy" className="hover:text-[#D4B270] transition-colors">Privacy Policy</Link></li>
                  <li><Link to="/shipping-policy" className="hover:text-[#D4B270] transition-colors">Shipping Policy</Link></li>
                  <li><Link to="/refund-policy" className="hover:text-[#D4B270] transition-colors">Refund Policy</Link></li>
                  <li><Link to="/terms-of-service" className="hover:text-[#D4B270] transition-colors">Terms of Service</Link></li>
                  <li><Link to="/sitemap" className="hover:text-[#D4B270] transition-colors">Sitemap</Link></li>
                </ul>
              </div>
            </div>

            {/* Col 4: NEED HELP? + Social + App Downloads (Span 3 on Desktop) */}
            <div className="lg:col-span-3 flex flex-col items-start gap-4 sm:gap-5">
              <div>
                <h4 className="font-heading font-extrabold text-white text-xs sm:text-sm uppercase tracking-wider mb-2.5 sm:mb-3">
                  NEED HELP?
                </h4>
                <Link
                  to="/contact"
                  className="px-8 py-2.5 bg-[#D4B270] hover:bg-[#c29f5b] text-[#00382B] font-heading font-extrabold text-xs sm:text-sm rounded-full shadow-xs active:scale-95 transition-all text-center inline-block"
                >
                  Contact Us
                </Link>
              </div>

              {/* Gold Circular Social Media Icons */}
              <div className="flex items-center gap-2.5">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#E1C388] hover:bg-[#faeac0] text-[#00483E] flex items-center justify-center transition-all hover:scale-105 shadow-2xs"
                  aria-label="Facebook"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="w-4 h-4">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#E1C388] hover:bg-[#faeac0] text-[#00483E] flex items-center justify-center transition-all hover:scale-105 shadow-2xs"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="w-4 h-4">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  </svg>
                </a>

                <a
                  href="mailto:info@bsnutri.in"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#E1C388] hover:bg-[#faeac0] text-[#00483E] flex items-center justify-center transition-all hover:scale-105 shadow-2xs"
                  aria-label="Email Support"
                >
                  <Mail size={17} className="stroke-[2.4]" />
                </a>

                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#E1C388] hover:bg-[#faeac0] text-[#00483E] flex items-center justify-center text-xs sm:text-sm font-black transition-all hover:scale-105 shadow-2xs"
                  aria-label="Twitter X"
                >
                  𝕏
                </a>
              </div>

            </div>

          </div>

          {/* Bottom Copyright Strip */}
          <div className="pt-6 sm:pt-8 border-t border-emerald-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-emerald-200/70">
            <p>
              Copyright © {new Date().getFullYear()} BS Nutri | Designed by{' '}
              <a
                href="https://amazingitsolution.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#D4B270] transition-colors font-semibold"
              >
                Amazing IT Solution
              </a>
            </p>
            <div className="flex items-center gap-3">
              <span className="text-emerald-300 font-medium">100% Native &amp; Chemical-Free Organic Direct</span>
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
};
