import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Truck, Clock, ShieldCheck, MapPin, PackageCheck, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ShippingPolicyPage: React.FC = () => {
  return (
    <div className="bg-[#FAF7F0] min-h-screen pb-24 font-sans text-gray-900">
      <Breadcrumbs items={[{ label: 'Shipping Policy' }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        {/* Hero Header */}
        <div className="bg-gradient-to-r from-[#00382B] via-[#004D3F] to-[#00584B] rounded-3xl p-6 sm:p-10 text-white shadow-lg mb-8 relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/20 text-amber-200 border border-amber-400/30 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <Truck size={14} />
              <span>Pan-India Safe Dispatch</span>
            </div>
            <h1 className="font-serif font-black text-2xl sm:text-4xl leading-tight">
              Shipping &amp; Delivery Policy
            </h1>
            <p className="text-emerald-100/90 text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed">
              Every jar of Pure Desi Cow Ghee and bottle of Cold-Pressed Oil is packaged in zero-spill protective cushioning and delivered fresh from our farms.
            </p>
            <span className="text-[11px] text-amber-300 font-mono mt-3 block">
              Free Express Shipping on Orders Above ₹999 • All India 28,000+ Pincodes
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-amber-200/80 shadow-md space-y-8 text-sm leading-relaxed text-gray-700">
          
          {/* Section 1: Dispatch & Delivery Timelines */}
          <section className="space-y-3">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <Clock size={20} className="text-[#00584B]" />
              <span>1. Delivery Timelines &amp; Dispatch Schedule</span>
            </h2>
            <p>
              We process all fresh bilona churning and oil pressing batches daily to guarantee peak freshness upon arrival:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200/70 text-center">
                <span className="font-serif font-black text-base text-[#00382B] block">Metro Cities</span>
                <span className="text-xs text-amber-900 font-bold block mt-1">2 to 3 Business Days</span>
                <span className="text-[10px] text-gray-500 mt-1 block">Delhi, Mumbai, Bengaluru, etc.</span>
              </div>
              <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200/70 text-center">
                <span className="font-serif font-black text-base text-[#00382B] block">Rajasthan &amp; North</span>
                <span className="text-xs text-amber-900 font-bold block mt-1">1 to 2 Business Days</span>
                <span className="text-[10px] text-gray-500 mt-1 block">Jaipur, Delhi NCR, Punjab</span>
              </div>
              <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200/70 text-center">
                <span className="font-serif font-black text-base text-[#00382B] block">Rest of India</span>
                <span className="text-xs text-amber-900 font-bold block mt-1">3 to 5 Business Days</span>
                <span className="text-[10px] text-gray-500 mt-1 block">Tier-2, Tier-3 &amp; Remote towns</span>
              </div>
            </div>
          </section>

          {/* Section 2: Shipping Charges */}
          <section className="space-y-3 pt-4 border-t border-gray-100">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <PackageCheck size={20} className="text-[#00584B]" />
              <span>2. Shipping Charges &amp; Free Delivery</span>
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-gray-600">
              <li><strong>Orders ₹999 and above:</strong> 100% FREE Express Doorstep Delivery.</li>
              <li><strong>Orders below ₹999:</strong> Nominal flat shipping fee of ₹70 nationwide.</li>
              <li><strong>Prepaid Discount:</strong> Additional 2% instant savings when paying online via UPI or Cards.</li>
            </ul>
          </section>

          {/* Section 3: Safe Glass Jar Packaging */}
          <section className="space-y-3 pt-4 border-t border-gray-100">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <ShieldCheck size={20} className="text-[#00584B]" />
              <span>3. Zero-Breakage Glass &amp; Food-Grade Packaging</span>
            </h2>
            <p>
              To maintain Vedic purity, our Ghee and Oils are packaged in pure food-grade Glass Jars and leak-proof bottles. Each shipment is wrapped with 5 layers of shock-absorbent honeycomb and bio-degradable air cushioning to withstand transit.
            </p>
          </section>

          {/* Section 4: Live Tracking & SMS Alerts */}
          <section className="space-y-3 pt-4 border-t border-gray-100">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <MapPin size={20} className="text-[#00584B]" />
              <span>4. Live Tracking &amp; Delivery Notifications</span>
            </h2>
            <p>
              As soon as your parcel is dispatched from our farm unit, you will receive an SMS and WhatsApp message with your BlueDart / Delhivery AWB tracking link. You can also track your live order anytime on our <Link to="/track-order" className="text-[#00584B] font-bold underline">Track Order Page</Link>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
};
