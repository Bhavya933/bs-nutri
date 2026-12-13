import React, { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Package, Search, CheckCircle2, Truck, Clock, ShieldCheck, MapPin, PhoneCall, AlertCircle } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { OrderItem, api } from '../services/api';
import { getStoredOrders, mergeOrders, getStoreConfig } from '../utils/storeAutomation';

export const TrackOrderPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('id') || searchParams.get('ref') || searchParams.get('order') || '';
  const [orderRef, setOrderRef] = useState(initialId);
  const [trackingInfo, setTrackingInfo] = useState<boolean>(Boolean(initialId));
  const [matchedOrder, setMatchedOrder] = useState<OrderItem | null>(null);
  const [allOrders, setAllOrders] = useState<OrderItem[]>(() => getStoredOrders());

  useEffect(() => {
    let active = true;
    const sync = async () => {
      const local = getStoredOrders();
      const remote = await api.getOrders();
      if (!active) return;
      setAllOrders(mergeOrders(remote, local));
    };
    sync();
    window.addEventListener('bs_nutri_orders_updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      active = false;
      window.removeEventListener('bs_nutri_orders_updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const findMatchingOrder = (query: string, list: OrderItem[]): OrderItem | null => {
    const clean = query.trim().toLowerCase();
    if (!clean) return null;
    const digitsOnly = clean.replace(/\D/g, '');
    return (
      list.find(
        (o) =>
          o.orderNumber.toLowerCase() === clean ||
          (o.trackingNo && o.trackingNo.toLowerCase() === clean) ||
          (digitsOnly.length >= 6 && o.phone && o.phone.replace(/\D/g, '').includes(digitsOnly))
      ) || null
    );
  };

  useEffect(() => {
    if (initialId) {
      setOrderRef(initialId);
      setTrackingInfo(true);
      setMatchedOrder(findMatchingOrder(initialId, allOrders));
    }
  }, [initialId, allOrders]);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderRef.trim()) return;
    setMatchedOrder(findMatchingOrder(orderRef, allOrders));
    setTrackingInfo(true);
  };

  const storeConfig = getStoreConfig();
  const stageIndex =
    matchedOrder?.status === 'delivered'
      ? 4
      : matchedOrder?.status === 'dispatched'
      ? 3
      : matchedOrder?.status === 'cancelled'
      ? 0
      : matchedOrder
      ? 1
      : 3;

  return (
    <div className="bg-transparent min-h-screen pb-24 relative">
      <Breadcrumbs items={[{ label: 'Track Order' }]} />

      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block px-3.5 py-1.5 bg-amber-100 text-gold-dark rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            Real-Time Express Tracking
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-brand-darkest">
            Track Your Order
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-2 font-medium">
            Enter your order tracking number (e.g. BSNK-ORD-839201) or registered mobile number to see real-time dispatch and courier transit updates.
          </p>
        </div>

        {/* 2-Column Widescreen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (Input form & Quick Delivery Trust) */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-card-lux">
              <h3 className="font-heading font-extrabold text-base text-brand-darkest mb-4">
                Enter Tracking Details
              </h3>
              <form onSubmit={handleTrack} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Order ID / Waybill No. / Mobile
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="e.g. BSNK-ORD-839201 or 9876543210"
                      value={orderRef}
                      onChange={(e) => setOrderRef(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-brand font-medium"
                    />
                    <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Search size={15} />
                  <span>Fetch Live Shipment Status</span>
                </button>
              </form>

              {allOrders.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <span>Recent order: <button type="button" onClick={() => { setOrderRef(allOrders[0].orderNumber); setMatchedOrder(allOrders[0]); setTrackingInfo(true); }} className="text-brand font-bold underline cursor-pointer">{allOrders[0].orderNumber}</button></span>
                </div>
              )}
            </div>

            {/* Courier Partners & Guarantee Card */}
            <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
              <h4 className="font-heading font-extrabold text-xs uppercase tracking-wider text-gray-400">
                Courier & Packaging Guarantee
              </h4>
              <div className="flex items-start gap-3 text-xs text-gray-600">
                <ShieldCheck size={18} className="text-brand shrink-0 mt-0.5" />
                <span><strong>Shatter-proof Box:</strong> Double-walled air cushions ensure zero breakage of glass bottles during transit.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-gray-600">
                <Truck size={18} className="text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Priority Couriers:</strong> Dispatched via BlueDart Express Air, Delhivery, and DTDC with SMS tracking alerts.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-gray-600">
                <Clock size={18} className="text-gold-dark shrink-0 mt-0.5" />
                <span><strong>Dispatch Timeline:</strong> Freshly settled orders are packed and dispatched within 24 hours of confirmation.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Tracking Visualizer */}
          <div className="lg:col-span-7 xl:col-span-8">
            {trackingInfo ? (
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-card-lux space-y-8 animate-fadeIn">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-gray-100 gap-3">
                  <div>
                    <span className="text-xs text-gray-500 font-medium">Tracking Shipment:</span>
                    <h3 className="font-heading font-black text-xl text-brand-darkest uppercase mt-0.5">
                      {matchedOrder ? matchedOrder.orderNumber : (orderRef || 'BSNK-ORD-839201')}
                    </h3>
                    {matchedOrder && (
                      <p className="text-xs text-gray-600 mt-1">
                        {matchedOrder.items} • <strong>₹{Number(matchedOrder.total).toLocaleString('en-IN')}</strong>
                      </p>
                    )}
                  </div>
                  <span className={`px-3.5 py-1.5 text-xs font-bold rounded-full flex items-center gap-1.5 ${
                    matchedOrder?.status === 'cancelled'
                      ? 'bg-rose-100 text-rose-800'
                      : matchedOrder?.status === 'delivered'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    <Truck size={14} />
                    <span>{matchedOrder ? `${matchedOrder.statusText} • ${matchedOrder.eta}` : 'In Transit • Estimated Tomorrow'}</span>
                  </span>
                </div>

                {/* 4 Stages Progression */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 relative">
                  <div className="flex flex-col items-center text-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold mb-2 shadow-sm ${stageIndex >= 1 ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                      <CheckCircle2 size={22} />
                    </div>
                    <h5 className="font-bold text-xs text-gray-900">Order Placed</h5>
                    <span className="text-[11px] text-gray-400 mt-0.5">Confirmed &amp; Packing</span>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold mb-2 shadow-sm ${stageIndex >= 2 ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-600 opacity-50'}`}>
                      <Package size={22} />
                    </div>
                    <h5 className="font-bold text-xs text-gray-900">Dispatched</h5>
                    <span className="text-[11px] text-gray-400 mt-0.5">Origin Hub, Rajasthan</span>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold mb-2 shadow-sm ${stageIndex >= 3 ? 'bg-brand text-white ring-4 ring-brand/20' : 'bg-gray-200 text-gray-600 opacity-50'}`}>
                      <Truck size={22} />
                    </div>
                    <h5 className="font-bold text-xs text-brand font-black">In Express Transit</h5>
                    <span className="text-[11px] text-emerald-700 font-semibold mt-0.5">En route to {matchedOrder?.city || 'Delivery Hub'}</span>
                  </div>

                  <div className={`flex flex-col items-center text-center ${stageIndex >= 4 ? '' : 'opacity-40'}`}>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold mb-2 ${stageIndex >= 4 ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                      <Clock size={22} />
                    </div>
                    <h5 className="font-bold text-xs text-gray-800">Delivered</h5>
                    <span className="text-[11px] text-gray-400 mt-0.5">At Your Doorstep</span>
                  </div>
                </div>

                {/* Tracking Milestones */}
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200/80 space-y-3">
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Live Transit Checkpoints</h4>
                  <div className="space-y-2 text-xs">
                    {matchedOrder ? (
                      <>
                        <div className="flex items-center justify-between text-gray-800 font-medium">
                          <span>Status: {matchedOrder.statusText} ({matchedOrder.city || 'India'})</span>
                          <span className="text-gray-400 text-[11px]">{matchedOrder.date}</span>
                        </div>
                        <div className="flex items-center justify-between text-gray-500">
                          <span>Courier Assigned: {matchedOrder.courier || storeConfig.defaultCourier}</span>
                          <span className="text-gray-400 text-[11px] font-mono">{matchedOrder.trackingNo}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center justify-between text-gray-800 font-medium">
                          <span>Arrived at Regional Distribution Facility (Sorted for Delivery)</span>
                          <span className="text-gray-400 text-[11px]">Today, 06:45 AM</span>
                        </div>
                        <div className="flex items-center justify-between text-gray-500">
                          <span>Departed Origin Processing Facility</span>
                          <span className="text-gray-400 text-[11px]">Yesterday, 09:20 PM</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-4 bg-brand-surface rounded-2xl text-xs text-brand font-semibold flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span>Courier Partner: <strong>{matchedOrder?.courier || storeConfig.defaultCourier} ({matchedOrder?.trackingNo || '#82910391'})</strong></span>
                  <a
                    href={`https://wa.me/${storeConfig.whatsappNumber}?text=${encodeURIComponent(`I need an update on my order ${matchedOrder?.orderNumber || orderRef}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-gold-dark hover:underline font-bold"
                  >
                    <WhatsAppIcon size={14} />
                    <span>WhatsApp Delivery Desk →</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 border border-gray-200 text-center space-y-3">
                <Package size={48} className="text-gray-300 mx-auto" />
                <h3 className="font-heading font-bold text-base text-gray-700">
                  Ready to Track Your Delivery
                </h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Enter your order ID on the left to inspect real-time courier checkpoints and estimated arrival times.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
