import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RefreshCw, ShieldCheck, CheckCircle2, AlertCircle, PhoneCall, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RefundPolicyPage: React.FC = () => {
  return (
    <div className="bg-[#FAF7F0] min-h-screen pb-24 font-sans text-gray-900">
      <Breadcrumbs items={[{ label: 'Refund & Return Policy' }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        {/* Hero Header */}
        <div className="bg-gradient-to-r from-[#00382B] via-[#004D3F] to-[#00584B] rounded-3xl p-6 sm:p-10 text-white shadow-lg mb-8 relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/20 text-amber-200 border border-amber-400/30 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <RefreshCw size={14} />
              <span>100% Purity Guarantee</span>
            </div>
            <h1 className="font-serif font-black text-2xl sm:text-4xl leading-tight">
              Refund &amp; Replacement Policy
            </h1>
            <p className="text-emerald-100/90 text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed">
              We stand firmly behind the authentic quality and purity of our Vedic A2 Ghee and Cold-Pressed Oils. If something isn't right, we make it effortless to replace or refund.
            </p>
            <span className="text-[11px] text-amber-300 font-mono mt-3 block">
              7-Day Doorstep Replacement Guarantee • Instant WhatsApp Assistance
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-amber-200/80 shadow-md space-y-8 text-sm leading-relaxed text-gray-700">
          
          {/* Section 1: Overview */}
          <section className="space-y-3">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <ShieldCheck size={20} className="text-[#00584B]" />
              <span>1. 7-Day Hassle-Free Replacement Policy</span>
            </h2>
            <p>
              Due to the perishable and consumable nature of food and dairy items (Ghee and Cooking Oils), we do not accept general returns once unsealed for hygienic and safety reasons. However, we offer <strong>immediate replacement or full refund</strong> under any of the following circumstances within <strong>7 days</strong> of delivery:
            </p>
            <ul className="list-disc pl-5 space-y-2 pt-1 text-gray-800">
              <li><strong>Transit Damage or Leakage:</strong> If the glass jar, tin container, or bottle seal arrives cracked, broken, or leaking.</li>
              <li><strong>Wrong Product or Quantity:</strong> If you received a product variant or quantity different from what you ordered.</li>
              <li><strong>Quality Defect or Tampered Seal:</strong> If the outer safety induction seal was broken prior to opening.</li>
              <li><strong>Expired or Defective Batch:</strong> If the product received has past its best before date.</li>
            </ul>
          </section>

          {/* Section 2: How to Request */}
          <section className="space-y-3 border-t border-amber-100 pt-6">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <CheckCircle2 size={20} className="text-[#00584B]" />
              <span>2. Simple 3-Step Claim Process</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200/70">
                <span className="w-7 h-7 rounded-full bg-[#00382B] text-amber-300 font-bold flex items-center justify-center text-xs mb-2">1</span>
                <span className="font-serif font-bold text-sm text-[#00382B] block">Take a Photo / Video</span>
                <span className="text-xs text-gray-600 mt-1 block">Capture clear pictures of the outer box label and the damaged/defective product jar.</span>
              </div>
              <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200/70">
                <span className="w-7 h-7 rounded-full bg-[#00382B] text-amber-300 font-bold flex items-center justify-center text-xs mb-2">2</span>
                <span className="font-serif font-bold text-sm text-[#00382B] block">Send on WhatsApp/Email</span>
                <span className="text-xs text-gray-600 mt-1 block">Message our care team at <strong>+91 90793 15049</strong> or email <strong>info@bsnutri.in</strong> with your Order ID.</span>
              </div>
              <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200/70">
                <span className="w-7 h-7 rounded-full bg-[#00382B] text-amber-300 font-bold flex items-center justify-center text-xs mb-2">3</span>
                <span className="font-serif font-bold text-sm text-[#00382B] block">Instant Resolution</span>
                <span className="text-xs text-gray-600 mt-1 block">Our support team verifies and dispatches an express replacement within 24 hours or initiates a full refund.</span>
              </div>
            </div>
          </section>

          {/* Section 3: Refund Timelines & Methods */}
          <section className="space-y-3 border-t border-amber-100 pt-6">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <RefreshCw size={20} className="text-[#00584B]" />
              <span>3. Refund Settlement Timelines</span>
            </h2>
            <p>
              Once approved, refunds are credited back to the original source of payment within standard bank processing timelines:
            </p>
            <div className="overflow-x-auto pt-2">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-amber-100/70 text-[#00382B] font-serif text-xs uppercase tracking-wider">
                    <th className="p-3 rounded-l-xl border-y border-l border-amber-200">Payment Method</th>
                    <th className="p-3 border-y border-amber-200">Processing Time</th>
                    <th className="p-3 rounded-r-xl border-y border-r border-amber-200">Destination</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-100 text-xs">
                  <tr>
                    <td className="p-3 font-medium">UPI / Google Pay / PhonePe / Paytm</td>
                    <td className="p-3 text-emerald-800 font-bold">Instant to 24 Hours</td>
                    <td className="p-3 text-gray-600">Original Linked Bank Account</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Credit / Debit Cards</td>
                    <td className="p-3 text-emerald-800 font-bold">3 to 5 Business Days</td>
                    <td className="p-3 text-gray-600">Card Issuing Bank</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Net Banking</td>
                    <td className="p-3 text-emerald-800 font-bold">2 to 4 Business Days</td>
                    <td className="p-3 text-gray-600">Original Bank Account</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Cash on Delivery (COD)</td>
                    <td className="p-3 text-emerald-800 font-bold">1 to 2 Business Days</td>
                    <td className="p-3 text-gray-600">UPI Transfer or Store Credit Voucher</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: Cancellation Policy */}
          <section className="space-y-3 border-t border-amber-100 pt-6">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <AlertCircle size={20} className="text-[#00584B]" />
              <span>4. Order Cancellation Policy</span>
            </h2>
            <p>
              You can cancel your order any time <strong>before dispatch</strong> from our facility. Once dispatched with a tracking AWB number, orders cannot be cancelled mid-transit. If you refuse delivery at your doorstep, a refund will be processed minus any forward/reverse courier handling fees.
            </p>
          </section>

          {/* Help Box */}
          <div className="bg-gradient-to-r from-emerald-50 to-amber-50 p-6 rounded-2xl border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#00382B] text-amber-300 flex items-center justify-center shrink-0">
                <PhoneCall size={20} />
              </div>
              <div>
                <span className="font-serif font-bold text-[#00382B] block">Need Assistance with an Order?</span>
                <span className="text-xs text-gray-600">Our customer happiness team is available Mon-Sat, 9:00 AM - 7:00 PM IST.</span>
              </div>
            </div>
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-[#00382B] text-amber-300 rounded-xl font-bold text-xs hover:bg-[#004D3F] transition-colors shrink-0 shadow-sm"
            >
              Contact Support Desk
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};
