import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FileText, Scale, ShieldAlert, BadgeCheck, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TermsPage: React.FC = () => {
  return (
    <div className="bg-[#FAF7F0] min-h-screen pb-24 font-sans text-gray-900">
      <Breadcrumbs items={[{ label: 'Terms of Service' }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        {/* Hero Header */}
        <div className="bg-gradient-to-r from-[#00382B] via-[#004D3F] to-[#00584B] rounded-3xl p-6 sm:p-10 text-white shadow-lg mb-8 relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/20 text-amber-200 border border-amber-400/30 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <FileText size={14} />
              <span>Legal &amp; Operational Agreement</span>
            </div>
            <h1 className="font-serif font-black text-2xl sm:text-4xl leading-tight">
              Terms of Service
            </h1>
            <p className="text-emerald-100/90 text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed">
              Welcome to BS Nutri. Please review these Terms and Conditions governing your access, browsing, and purchases of our pure Ayurvedic and food products.
            </p>
            <span className="text-[11px] text-amber-300 font-mono mt-3 block">
              Last Updated: January 2025 • Governing Law: Jurisdiction of Jaipur, Rajasthan, India
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-amber-200/80 shadow-md space-y-8 text-sm leading-relaxed text-gray-700">
          
          {/* Section 1: Introduction */}
          <section className="space-y-3">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <Scale size={20} className="text-[#00584B]" />
              <span>1. Agreement to Terms</span>
            </h2>
            <p>
              By visiting our website and/or purchasing from BS Nutri ("we", "us", "our"), you engage in our "Service" and agree to be bound by the following terms and conditions ("Terms of Service", "Terms"). These Terms apply to all users of the site, including browsers, customers, merchants, and contributors of content.
            </p>
          </section>

          {/* Section 2: Product Authenticity & Accuracy */}
          <section className="space-y-3 border-t border-amber-100 pt-6">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <BadgeCheck size={20} className="text-[#00584B]" />
              <span>2. Product Purity, Pricing &amp; Batch Variations</span>
            </h2>
            <p>
              Our products—including <strong>Pure Desi Cow Ghee (Bilona Churned)</strong> and <strong>Cold-Pressed Cooking Oils (Mustard, Coconut, Black Mustard, Groundnut)</strong>—are crafted without synthetic additives, artificial colorings, or chemical preservatives.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-800">
              <li><strong>Natural Batch Variations:</strong> Due to seasonal cattle grazing cycles and raw seed variations, slight differences in aroma, color, or graininess (danedaar texture) may naturally occur. These are markers of authentic artisanal manufacturing.</li>
              <li><strong>Pricing:</strong> Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue products.</li>
              <li><strong>FSSAI Compliance:</strong> All products comply with Food Safety and Standards Authority of India (FSSAI) benchmarks.</li>
            </ul>
          </section>

          {/* Section 3: User Accounts & Orders */}
          <section className="space-y-3 border-t border-amber-100 pt-6">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <FileText size={20} className="text-[#00584B]" />
              <span>3. Order Acceptance &amp; Account Security</span>
            </h2>
            <p>
              We reserve the right to refuse any order you place with us. In the event that we make a change to or cancel an order, we will attempt to notify you by contacting the email and/or billing address/phone number provided at the time the order was placed.
            </p>
            <p>
              You agree to provide current, complete, and accurate purchase and account information for all purchases made at our store. You are responsible for maintaining the confidentiality of your account credentials.
            </p>
          </section>

          {/* Section 4: Intellectual Property */}
          <section className="space-y-3 border-t border-amber-100 pt-6">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <ShieldAlert size={20} className="text-[#00584B]" />
              <span>4. Intellectual Property Rights</span>
            </h2>
            <p>
              All content on this site—including text, graphics, logos, images, lab certifications, illustrations, and software code—is the property of BS Nutri and is protected by Indian and international copyright and trademark laws. Unauthorized reproduction or commercial distribution without written consent is strictly prohibited.
            </p>
          </section>

          {/* Section 5: Limitation of Liability & Governing Law */}
          <section className="space-y-3 border-t border-amber-100 pt-6">
            <h2 className="font-serif font-bold text-lg sm:text-xl text-[#00382B] flex items-center gap-2">
              <Scale size={20} className="text-[#00584B]" />
              <span>5. Governing Law &amp; Legal Jurisdiction</span>
            </h2>
            <p>
              These Terms of Service and any separate agreements whereby we provide you Services shall be governed by and construed in accordance with the laws of India, and any disputes shall be exclusively subject to the jurisdiction of the competent courts in <strong>Jhunjhunu, Rajasthan, India</strong>.
            </p>
          </section>

          {/* Contact Section */}
          <div className="bg-amber-50/60 p-6 rounded-2xl border border-amber-200/80 text-xs text-gray-700 space-y-2">
            <span className="font-serif font-bold text-sm text-[#00382B] block">Questions About Terms of Service?</span>
            <p>
              Please send any questions regarding these Terms to our legal and customer compliance desk at{' '}
              <a href="mailto:info@bsnutri.in" className="text-amber-800 font-bold underline">info@bsnutri.in</a>{' '}
              (Phone: <strong>+91 90793 15049</strong>) or via postal mail to: <em>BANARASHI LAL SATYANARAYAN INDUSTRIES, Pithola, Jhunjhunu (Rajasthan), 333516</em>.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
