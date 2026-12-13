import React, { useState } from 'react';
import { MessageSquare, MessageCircle, X, Send, Sparkles, Phone, Mail, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingActions: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userMsg, setUserMsg] = useState('');
  const [sent, setSent] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (userMsg.trim()) {
      setSent(true);
      setTimeout(() => {
        setUserMsg('');
        setSent(false);
        setIsOpen(false);
      }, 2000);
    }
  };

  return (
    <>
      {/* Floating Message / Chat Support Button (Desktop Only to keep mobile screen clutter-free) */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-50 flex-col items-end font-sans">
        
        {/* Support Chat Popup Modal */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="mb-3 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-gray-200/90 overflow-hidden text-gray-900"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-[#00382B] to-[#00584B] p-4 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-amber-200 border border-white/20">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-sm text-white flex items-center gap-1.5">
                      <span>BS Nutri Support</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </h3>
                    <p className="text-[11px] text-emerald-100/80 font-medium">We typically reply in minutes</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  aria-label="Close message window"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Quick Actions & Messaging Body */}
              <div className="p-4 bg-[#FAF7EE]/60 max-h-[360px] overflow-y-auto space-y-3">
                <div className="bg-white p-3 rounded-2xl border border-gray-200/80 shadow-2xs text-xs text-gray-700 leading-relaxed">
                  <p className="font-semibold text-[#00382B] mb-1">Namaste! How can we help you today?</p>
                  <p className="text-[11px] text-gray-500">
                    Ask us about our Vedic Bilona Ghee, Lakdi Kolhu cold-pressed oils, lab test reports, or order tracking.
                  </p>
                </div>

                {/* Quick Action Pills */}
                <div className="flex flex-wrap gap-1.5">
                  <Link
                    to="/track-order"
                    onClick={() => setIsOpen(false)}
                    className="px-3 py-1.5 bg-white hover:bg-emerald-50 text-[11px] font-semibold text-[#00584B] rounded-full border border-gray-200 shadow-2xs transition-colors"
                  >
                    📦 Track My Order
                  </Link>
                  <Link
                    to="/quality-reports"
                    onClick={() => setIsOpen(false)}
                    className="px-3 py-1.5 bg-white hover:bg-emerald-50 text-[11px] font-semibold text-[#00584B] rounded-full border border-gray-200 shadow-2xs transition-colors"
                  >
                    🔬 NABL Lab Reports
                  </Link>
                  <Link
                    to="/faq"
                    onClick={() => setIsOpen(false)}
                    className="px-3 py-1.5 bg-white hover:bg-emerald-50 text-[11px] font-semibold text-[#00584B] rounded-full border border-gray-200 shadow-2xs transition-colors"
                  >
                    ❓ FAQs
                  </Link>
                </div>

                {/* Direct Message Input */}
                <form onSubmit={handleSendMessage} className="pt-2">
                  <div className="relative">
                    <textarea
                      rows={2}
                      value={userMsg}
                      onChange={(e) => setUserMsg(e.target.value)}
                      placeholder="Type your message here..."
                      className="w-full p-3 bg-white border border-gray-200 rounded-2xl text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00584B] resize-none"
                    />
                    <button
                      type="submit"
                      disabled={!userMsg.trim()}
                      className="absolute bottom-2.5 right-2.5 px-3 py-1 bg-[#00584B] hover:bg-[#00382B] disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl flex items-center gap-1 transition-all shadow-xs"
                    >
                      <span>Send</span>
                      <Send size={12} />
                    </button>
                  </div>
                  {sent && (
                    <p className="text-[11px] text-emerald-700 font-bold mt-1 text-center bg-emerald-50 py-1 rounded-lg">
                      ✓ Thank you! Our support team has received your message.
                    </p>
                  )}
                </form>

                {/* Direct Contact Info */}
                <div className="pt-2 border-t border-gray-200/80 flex items-center justify-between text-[11px] text-gray-500">
                  <a href="tel:+919079315049" className="flex items-center gap-1 hover:text-[#00584B] font-semibold">
                    <Phone size={11} />
                    <span>+91 90793 15049</span>
                  </a>
                  <a href="mailto:info@bsnutri.in" className="flex items-center gap-1 hover:text-[#00584B] font-semibold">
                    <Mail size={11} />
                    <span>info@bsnutri.in</span>
                  </a>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* The Trigger Circle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-[#00584B] hover:bg-[#00483E] text-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.22)] hover:scale-105 active:scale-95 transition-all duration-200 relative group cursor-pointer border-2 border-white/80"
          title="Customer Support Message"
          aria-label="Open Customer Support Chat"
        >
          {isOpen ? (
            <X size={26} className="text-white" />
          ) : (
            <>
              <MessageSquare size={24} className="text-white" />
              {/* Online Green Indicator Dot */}
              <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full animate-pulse" />
            </>
          )}
        </button>

      </div>
    </>
  );
};
