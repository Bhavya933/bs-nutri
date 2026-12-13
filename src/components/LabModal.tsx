import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface LabModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LabModal: React.FC<LabModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl z-10 overflow-hidden max-h-[90vh] overflow-y-auto border border-gray-100"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close Modal"
            >
              <X size={22} />
            </button>

            {/* Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-gold/40 rounded-full text-xs font-bold text-gold-dark mb-2">
                <ShieldCheck size={15} />
                <span>NABL Accredited Government Approved Lab</span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-brand-darkest mt-1">
                Certificate of Purity & Chemical Analysis
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                Issued to: <strong>BANARASHI LAL SATYANARAYAN INDUSTRIES</strong> (Pithola, Jhunjhunu) | FSSAI Lic: <strong>12222031000151</strong>
              </p>
            </div>

            {/* Table */}
            <div className="bg-brand-surface/60 rounded-2xl p-4 sm:p-5 border border-brand/10 mb-6">
              <h4 className="font-heading font-bold text-sm text-brand-darkest mb-3 flex items-center justify-between">
                <span>Verified Quality Benchmarks</span>
                <span className="text-xs text-emerald-700 font-semibold">100% Passed</span>
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-brand/20 text-gray-700 font-bold">
                      <th className="py-2.5 px-2">Parameter</th>
                      <th className="py-2.5 px-2">Observed Result</th>
                      <th className="py-2.5 px-2">FSSAI Standard</th>
                      <th className="py-2.5 px-2">Verdict</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand/10 text-gray-700">
                    <tr>
                      <td className="py-2.5 px-2 font-medium">RM (Reichert-Meissl) Value</td>
                      <td className="py-2.5 px-2 font-bold text-brand">31.2</td>
                      <td className="py-2.5 px-2">&gt; 28.0</td>
                      <td className="py-2.5 px-2 text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 size={13} /> PASSED (Pure Ghee)
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-2 font-medium">Baudouin & Cottonseed Test</td>
                      <td className="py-2.5 px-2 font-bold text-brand">Negative</td>
                      <td className="py-2.5 px-2">Negative</td>
                      <td className="py-2.5 px-2 text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 size={13} /> PASSED (0% Vanaspati)
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-2 font-medium">Argemone Oil Test (Mustard)</td>
                      <td className="py-2.5 px-2 font-bold text-brand">Negative</td>
                      <td className="py-2.5 px-2">Negative</td>
                      <td className="py-2.5 px-2 text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 size={13} /> PASSED (Zero Argemone)
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-2 font-medium">Hexane & Solvent Residue</td>
                      <td className="py-2.5 px-2 font-bold text-brand">Not Detected (&lt;0.01%)</td>
                      <td className="py-2.5 px-2">Nil</td>
                      <td className="py-2.5 px-2 text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 size={13} /> PASSED (Pure Cold-Pressed)
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-2 font-medium">Free Fatty Acids (FFA as Oleic)</td>
                      <td className="py-2.5 px-2 font-bold text-brand">0.28%</td>
                      <td className="py-2.5 px-2">&lt; 1.5%</td>
                      <td className="py-2.5 px-2 text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 size={13} /> PASSED (Ultra Fresh)
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-2 font-medium">Heavy Metals (Lead, Mercury)</td>
                      <td className="py-2.5 px-2 font-bold text-brand">Below Detection Limit</td>
                      <td className="py-2.5 px-2">Safe Limits</td>
                      <td className="py-2.5 px-2 text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 size={13} /> PASSED (Safe for Children)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-gray-100">
              <span className="text-xs text-gray-500">
                Official Analytical Testing Report by Certified Food Technologist
              </span>
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 bg-brand hover:bg-brand-light text-white text-xs font-bold rounded-xl transition-colors"
              >
                Close Certificate
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
