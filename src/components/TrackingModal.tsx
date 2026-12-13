import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Truck, CheckCircle2, Package, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface TrackingOrderData {
  orderNumber: string;
  items: string;
  date: string;
  total: number;
  status: 'in_transit' | 'delivered' | 'processing';
  statusText: string;
  eta: string;
  courier: string;
  trackingNo: string;
}

interface TrackingModalProps {
  order: TrackingOrderData | null;
  onClose: () => void;
}

export const TrackingModal: React.FC<TrackingModalProps> = ({ order, onClose }) => {
  if (!order) return null;

  const isInTransit = order.status === 'in_transit';
  const isDelivered = order.status === 'delivered';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
        {/* Dark Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl sm:rounded-4xl shadow-2xl border border-gray-100 p-5 sm:p-8 z-10 my-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-brand-surface text-brand flex items-center justify-center">
                <Truck size={20} />
              </div>
              <div>
                <h3 className="font-heading font-black text-base sm:text-lg text-brand-darkest">
                  Live Order Tracking
                </h3>
                <span className="text-xs text-gold-dark font-bold font-mono">
                  #{order.orderNumber}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors active:scale-95"
              aria-label="Close Tracking Modal"
            >
              <X size={20} />
            </button>
          </div>

          {/* Current Status Highlight */}
          <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-amber-50/80 via-white to-emerald-50/80 border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
                Current Status
              </span>
              <h4 className="font-heading font-extrabold text-sm sm:text-base text-brand-darkest flex items-center gap-1.5 mt-0.5">
                {isInTransit ? (
                  <>
                    <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-ping" />
                    <span>In Transit — BlueDart Air Express</span>
                  </>
                ) : (
                  <>
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                    <span>Delivered Successfully</span>
                  </>
                )}
              </h4>
              <p className="text-xs text-gray-600 mt-1 font-medium">{order.eta}</p>
            </div>

            <div className="text-left sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-amber-100">
              <span className="text-[10px] text-gray-400 uppercase font-bold block">AWB Tracking No</span>
              <span className="font-mono text-xs font-bold text-brand-darkest bg-white px-2 py-1 rounded-md border border-gray-200 inline-block mt-0.5">
                {order.trackingNo}
              </span>
            </div>
          </div>

          {/* Shipment Timeline Steps */}
          <div className="my-6 py-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-4">
              Shipment Progress
            </span>

            <div className="grid grid-cols-4 gap-2 text-center relative">
              {/* Connecting Line */}
              <div className="absolute top-5 left-8 right-8 h-1 bg-emerald-200 -z-0" />

              {/* Step 1 */}
              <div className="flex flex-col items-center relative z-10">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold mb-1.5 shadow-sm">
                  <CheckCircle2 size={18} />
                </div>
                <span className="font-bold text-[11px] text-gray-800 leading-tight">Order Placed</span>
                <span className="text-[9px] text-gray-400">04 Sept</span>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center relative z-10">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold mb-1.5 shadow-sm">
                  <Package size={18} />
                </div>
                <span className="font-bold text-[11px] text-gray-800 leading-tight">Dispatched</span>
                <span className="text-[9px] text-gray-400">Shipped</span>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center relative z-10">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-1.5 shadow-sm ${
                  isInTransit
                    ? 'bg-brand text-white ring-4 ring-brand/20'
                    : 'bg-emerald-600 text-white'
                }`}>
                  <Truck size={18} />
                </div>
                <span className="font-bold text-[11px] text-brand-darkest leading-tight">In Transit</span>
                <span className="text-[9px] text-emerald-700 font-semibold">Out for Hub</span>
              </div>

              {/* Step 4 */}
              <div className={`flex flex-col items-center relative z-10 ${isDelivered ? '' : 'opacity-40'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-1.5 ${
                  isDelivered ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  <Clock size={18} />
                </div>
                <span className="font-bold text-[11px] text-gray-800 leading-tight">Delivered</span>
                <span className="text-[9px] text-gray-400">{isDelivered ? 'Delivered' : 'Pending'}</span>
              </div>
            </div>
          </div>

          {/* Delivery Address & Product Preview */}
          <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200/80 text-xs space-y-2">
            <div className="flex justify-between items-center text-gray-600">
              <span className="font-bold">Item:</span>
              <span className="text-gray-800 font-medium truncate max-w-[280px]">{order.items}</span>
            </div>
            <div className="flex justify-between items-center text-gray-600">
              <span className="font-bold">Delivery Partner:</span>
              <span className="text-brand font-semibold">{order.courier}</span>
            </div>
            <div className="flex justify-between items-start text-gray-600">
              <span className="font-bold shrink-0">Address:</span>
              <span className="text-right text-gray-800 font-medium">104, Royal Heritage Residency, Jaipur, 302020</span>
            </div>
          </div>

          {/* Footer Action */}
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-gray-100">
            <a
              href={`https://wa.me/919079315049?text=Namaste%20BS%20Nutri,%20I%20need%20a%20live%20dispatch%20update%20for%20Order%20%23${order.orderNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-4 py-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <WhatsAppIcon size={16} />
              <span>WhatsApp Delivery Help</span>
            </a>

            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-xs transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
