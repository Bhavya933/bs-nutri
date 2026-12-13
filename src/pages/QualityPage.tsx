import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ShieldCheck, CheckCircle2, FileText, Award, FlaskConical, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const QualityPage: React.FC<{ onOpenLabModal: () => void }> = ({ onOpenLabModal }) => {
  return (
    <div className="bg-transparent min-h-screen pb-24 relative">
      <Breadcrumbs items={[{ label: 'Quality & Lab Reports' }]} />

      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6">
        {/* Full-width Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-darkest via-[#0A3A30] to-[#124B3E] text-white p-6 sm:p-10 lg:p-12 mb-8 shadow-card-lux border border-emerald-800/40">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-1 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold-light text-xs font-black uppercase tracking-wider mb-3">
                <Award size={14} className="text-gold" />
                <span>100% Scientific Transparency</span>
              </div>
              <h1 className="font-heading font-black text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
                Laboratory Quality & Purity Certifications
              </h1>
              <p className="text-emerald-100/90 text-xs sm:text-sm lg:text-base mt-3 leading-relaxed font-medium">
                We hold ourselves to the strictest benchmarks of purity and safety. Every single batch of Vedic Bilona Ghee, Cold-Pressed Mustard Oil, and Wood-Pressed Groundnut Oil is certified in independent NABL-accredited laboratories.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={onOpenLabModal}
                className="px-6 py-3.5 bg-gold hover:bg-gold-light text-brand-darkest font-extrabold rounded-xl text-xs sm:text-sm transition-all shadow-md active:scale-98 flex items-center gap-2"
              >
                <FileText size={18} />
                <span>View Official Lab Certificate 📄</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Trust Metrics Cards across full width */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-brand flex items-center justify-center shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-sm text-brand-darkest">NABL Accredited</h4>
              <p className="text-xs text-gray-500 font-medium">ISO/IEC 17025 certified laboratory testing protocols</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-gold-dark flex items-center justify-center shrink-0">
              <Award size={24} />
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-sm text-brand-darkest">FSSAI Certified</h4>
              <p className="text-xs text-gray-500 font-medium">Lic. No: 12222031000151 • 100% Central Food Safety Compliant</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <FlaskConical size={24} />
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-sm text-brand-darkest">0% Hexane Solvent</h4>
              <p className="text-xs text-gray-500 font-medium">Zero petroleum solvents, zero chemical deodorization</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-sm text-brand-darkest">Batch QR Traceable</h4>
              <p className="text-xs text-gray-500 font-medium">Every jar traces back to its specific farm press date</p>
            </div>
          </div>
        </div>

        {/* Detailed Benchmark Table (Widescreen) */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-card-lux mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 mb-6">
            <div>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-brand-darkest">
                Chemical & Biological Purity Analysis Report
              </h3>
              <p className="text-xs text-gray-500 mt-1 font-medium">
                Standard Test Reference: FSSAI Lab Compliance & NABL Gas Chromatography (GC-MS) Methods
              </p>
            </div>
            <button
              onClick={onOpenLabModal}
              className="px-5 py-2.5 bg-brand-surface hover:bg-brand text-brand hover:text-white border border-brand/20 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
            >
              <FileText size={16} />
              <span>Inspect Raw Certificate</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-gray-700">
                  <th className="py-4 px-4 font-bold bg-gray-50 rounded-l-xl">Parameter Checked</th>
                  <th className="py-4 px-4 font-bold bg-gray-50">Observed Value</th>
                  <th className="py-4 px-4 font-bold bg-gray-50">Legal Standard (FSSAI)</th>
                  <th className="py-4 px-4 font-bold bg-gray-50 rounded-r-xl">Significance & Health Verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                <tr>
                  <td className="py-4 px-4 font-bold text-gray-900">RM (Reichert-Meissl) Value (Ghee)</td>
                  <td className="py-4 px-4 font-black text-brand text-base">31.2</td>
                  <td className="py-4 px-4 font-semibold">&gt; 28.0</td>
                  <td className="py-4 px-4 text-emerald-800 font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-emerald-600" /> PASSED (Proves 100% Genuine Dairy Fat, Zero Vegetable Oil)
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-gray-900">Baudouin & Cottonseed Test</td>
                  <td className="py-4 px-4 font-black text-brand text-base">Negative</td>
                  <td className="py-4 px-4 font-semibold">Negative</td>
                  <td className="py-4 px-4 text-emerald-800 font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-emerald-600" /> PASSED (0% Vanaspati, Dalda or Hydrogenated Margarine)
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-gray-900">Argemone Oil Test (Mustard Oil)</td>
                  <td className="py-4 px-4 font-black text-brand text-base">Negative</td>
                  <td className="py-4 px-4 font-semibold">Negative</td>
                  <td className="py-4 px-4 text-emerald-800 font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-emerald-600" /> PASSED (100% Free from Dangerous Epidemic Dropsy Toxins)
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-gray-900">Hexane / Solvent Residues</td>
                  <td className="py-4 px-4 font-black text-brand text-base">Not Detected (&lt;0.01%)</td>
                  <td className="py-4 px-4 font-semibold">Nil</td>
                  <td className="py-4 px-4 text-emerald-800 font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-emerald-600" /> PASSED (Single Cold-Filtered, Zero Chemical Solvents)
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-gray-900">Free Fatty Acids (FFA)</td>
                  <td className="py-4 px-4 font-black text-brand text-base">0.28%</td>
                  <td className="py-4 px-4 font-semibold">&lt; 1.5%</td>
                  <td className="py-4 px-4 text-emerald-800 font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-emerald-600" /> PASSED (Extra Fresh, Low Oxidation & Extended Shelf Life)
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-gray-900">Aflatoxin B1 / Total Aflatoxins (Groundnut)</td>
                  <td className="py-4 px-4 font-black text-brand text-base">Not Detected (&lt;1 ppb)</td>
                  <td className="py-4 px-4 font-semibold">&lt; 15 ppb</td>
                  <td className="py-4 px-4 text-emerald-800 font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={16} className="text-emerald-600" /> PASSED (Clean Sun-Dried Peanuts, Zero Fungal Contaminants)
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-brand-darkest to-brand text-white rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden shadow-card-lux">
          <div className="max-w-2xl mx-auto space-y-3">
            <h3 className="font-heading font-black text-xl sm:text-2xl text-white">
              Ready to Taste Certified Purity?
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 font-medium">
              Every order arrives with batch certificate details, sealed in shatter-proof packaging with 100% money-back freshness guarantee.
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <Link
                to="/shop"
                className="px-7 py-3 bg-gold hover:bg-gold-light text-brand-darkest font-extrabold rounded-xl text-xs transition-all shadow-md"
              >
                Shop Our Lab-Certified Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
