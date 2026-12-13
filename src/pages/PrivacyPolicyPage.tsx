import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2, PhoneCall, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="bg-[#FAF7F0] min-h-screen pb-24 font-sans text-gray-900">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        {/* Hero Header */}
        <div className="bg-gradient-to-r from-[#00382B] via-[#004D3F] to-[#00584B] rounded-3xl p-6 sm:p-10 text-white shadow-lg mb-8 relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/20 text-amber-200 border border-amber-400/30 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck size={14} />
              <span>Your Trust &amp; Data Security</span>
            </div>
            <h1 className="font-serif font-black text-2xl sm:text-4xl leading-tight">
              Privacy Policy
            </h1>
            <p className="text-emerald-100/90 text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed">
              At BS Nutri, we treat your personal privacy with the same uncompromised purity as our traditional Vedic A2 Cow Ghee and Cold-Pressed Oils.
            </p>
            <span className="text-[11px] text-amber-300 font-mono mt-3 block">
              Last Updated: September 2026 • Certified Data Safe
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-amber-200/80 shadow-md space-y-8 text-sm leading-relaxed text-gray-700">
          
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <Eye size={20} className="text-[#00584B]" />
              <span>1. Information We Collect</span>
            </h2>
            <p>
              When you visit or purchase from <strong>BS Nutri</strong>, we collect basic necessary information required to process and dispatch your farm-fresh orders safely:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-gray-600">
              <li><strong>Contact Information:</strong> Name, delivery address, phone number, and email address.</li>
              <li><strong>Order Details:</strong> Products purchased, variant sizes (e.g. 500ml, 1L Glass Jar, 5L Can), billing history, and delivery instructions.</li>
              <li><strong>Device &amp; Log Data:</strong> IP address, browser type, and anonymous cookies for optimal website performance.</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3 pt-4 border-t border-gray-100">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <Lock size={20} className="text-[#00584B]" />
              <span>2. How We Protect &amp; Use Your Data</span>
            </h2>
            <p>
              We adhere strictly to zero-spam and zero-data-selling principles. Your information is used only for:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 bg-amber-50/60 rounded-2xl border border-amber-200/60">
                <h4 className="font-bold text-xs text-[#00382B] mb-1">🚚 Order Delivery &amp; Tracking</h4>
                <p className="text-xs text-gray-600">Sharing your destination address with express couriers (BlueDart / Delhivery) for live delivery.</p>
              </div>
              <div className="p-3.5 bg-emerald-50/60 rounded-2xl border border-emerald-200/60">
                <h4 className="font-bold text-xs text-[#00382B] mb-1">🔐 256-Bit SSL Encryption</h4>
                <p className="text-xs text-gray-600">All payment transactions and OTP verifications are protected by banking-grade security.</p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-3 pt-4 border-t border-gray-100">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <FileText size={20} className="text-[#00584B]" />
              <span>3. Cookies &amp; Tracking Preferences</span>
            </h2>
            <p>
              We use minimal first-party cookies to keep your shopping basket active, remember your pincode preferences, and provide a seamless checkout experience. You can disable cookies in your browser settings at any time.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3 pt-4 border-t border-gray-100">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <CheckCircle2 size={20} className="text-[#00584B]" />
              <span>4. Your Privacy Rights &amp; Data Erasure</span>
            </h2>
            <p>
              You maintain full ownership of your personal data. You may request to review, update, or permanently delete your account and contact history by emailing our privacy desk.
            </p>
          </section>

          {/* Contact Support Box */}
          <div className="mt-8 p-5 bg-gradient-to-r from-[#00382B]/5 to-amber-50 rounded-2xl border border-[#00584B]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif font-bold text-sm text-[#00382B]">Have Questions Regarding Privacy?</h3>
              <p className="text-xs text-gray-600 mt-0.5">Reach out to our Data Protection Officer directly.</p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="mailto:info@bsnutri.in"
                className="px-4 py-2 bg-[#00584B] hover:bg-[#00382B] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5"
              >
                <Mail size={14} />
                <span>info@bsnutri.in</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
