import React, { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Link } from 'react-router-dom';
import {
  Package,
  Search,
  Truck,
  CheckCircle2,
  Download,
  RotateCcw,
  FileText,
  Clock,
  ArrowRight,
  Filter,
  ShoppingBag
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { TrackingModal, TrackingOrderData } from '../components/TrackingModal';
import { useCart } from '../context/CartContext';
import { productsData } from '../data/products';
import confetti from 'canvas-confetti';

export interface OrderItem {
  id: string;
  orderNumber: string;
  date: string;
  items: string;
  total: number;
  status: 'in_transit' | 'dispatched' | 'delivered' | 'processing' | 'cancelled';
  statusText: string;
  eta: string;
  courier: string;
  trackingNo: string;
  productId?: string;
  variantIndex?: number;
}

export const initialOrdersHistory: OrderItem[] = [];

export const OrdersPage: React.FC = () => {
  const { addToCart } = useCart();
  const [orderFilter, setOrderFilter] = useState<'all' | 'in_transit' | 'delivered' | 'processing'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [invoiceDownloaded, setInvoiceDownloaded] = useState<string | null>(null);
  const [selectedTrackingOrder, setSelectedTrackingOrder] = useState<TrackingOrderData | null>(null);

  const [ordersList, setOrdersList] = useState<OrderItem[]>(() => {
    try {
      const saved = localStorage.getItem('bs_nutri_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const syncOrders = () => {
      try {
        const saved = localStorage.getItem('bs_nutri_orders');
        if (saved) setOrdersList(JSON.parse(saved));
      } catch {}
    };
    window.addEventListener('bs_nutri_orders_updated', syncOrders);
    window.addEventListener('storage', syncOrders);
    return () => {
      window.removeEventListener('bs_nutri_orders_updated', syncOrders);
      window.removeEventListener('storage', syncOrders);
    };
  }, []);

  const filteredOrders = ordersList.filter((order) => {
    const matchesFilter =
      orderFilter === 'all' ||
      (orderFilter === 'in_transit' && (order.status === 'in_transit' || order.status === 'dispatched')) ||
      order.status === orderFilter;
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (order.trackingNo && order.trackingNo.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const handleReorder = (order: OrderItem) => {
    const product = productsData.find((p) => p.id === order.productId) || productsData[0];
    const variant = product.variants[order.variantIndex ?? 0] || product.variants[0];
    addToCart(product, variant, 1);
    confetti({ particleCount: 35, spread: 60, origin: { y: 0.8 } });
  };

  const handleDownloadInvoice = (orderNumber: string) => {
    setInvoiceDownloaded(orderNumber);
    setTimeout(() => {
      setInvoiceDownloaded(null);
    }, 3000);
  };

  return (
    <div className="bg-transparent min-h-screen pb-24 relative">
      <Breadcrumbs
        items={[
          { label: 'My Account', path: '/profile' },
          { label: 'My Orders History' }
        ]}
      />

      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-8">
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="font-heading font-black text-2xl sm:text-3xl text-brand-darkest">
              My Orders ({ordersList.length})
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Track live shipments, download tax invoices &amp; reorder pure nutrition.
            </p>
          </div>

          <Link
            to="/shop"
            className="px-4 py-2 bg-brand hover:bg-brand-light text-white rounded-xl font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 shrink-0"
          >
            <ShoppingBag size={15} />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by Order ID or Product name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-brand"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 shrink-0">
            <button
              onClick={() => setOrderFilter('all')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                orderFilter === 'all'
                  ? 'bg-brand text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All ({ordersList.length})
            </button>
            <button
              onClick={() => setOrderFilter('in_transit')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                orderFilter === 'in_transit'
                  ? 'bg-brand text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              🚚 In Transit ({ordersList.filter(o => o.status === 'in_transit' || o.status === 'dispatched').length})
            </button>
            <button
              onClick={() => setOrderFilter('delivered')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                orderFilter === 'delivered'
                  ? 'bg-brand text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              ✅ Delivered ({ordersList.filter(o => o.status === 'delivered').length})
            </button>
          </div>
        </div>

        {/* Invoice Download Toast Banner */}
        {invoiceDownloaded && (
          <div className="mb-4 p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 font-bold flex items-center justify-between animate-fadeIn">
            <span className="flex items-center gap-2">
              <FileText size={16} /> Tax Invoice #{invoiceDownloaded} downloaded successfully!
            </span>
            <span className="text-[10px] text-emerald-600 font-normal">GST Invoice Ready</span>
          </div>
        )}

        {/* Orders List Cards */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-3">
              <Package size={28} />
            </div>
            <h3 className="font-heading font-bold text-base text-gray-800">No orders found</h3>
            <p className="text-xs text-gray-500 mt-1">Try clearing your search query or filter.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredOrders.map((order) => {
              const isInTransit = order.status === 'in_transit' || order.status === 'dispatched';
              const isDelivered = order.status === 'delivered';
              const isCancelled = order.status === 'cancelled';
              return (
                <div
                  key={order.id}
                  className={`bg-white rounded-3xl p-5 border transition-all ${
                    isInTransit
                      ? 'border-amber-300 shadow-sm ring-1 ring-amber-100'
                      : 'border-gray-200/80 shadow-sm hover:shadow-md'
                  }`}
                >
                  {/* Card Top Row: Order ID, Date, Status */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-800 font-heading">
                        Order #{order.orderNumber}
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="text-[11px] text-gray-500">{order.date}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {isInTransit ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300/60">
                          <Truck size={12} className="text-amber-700" />
                          <span>Dispatched ({order.courier || 'Express'})</span>
                        </span>
                      ) : isDelivered ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-300/60">
                          <CheckCircle2 size={12} className="text-emerald-700" />
                          <span>Delivered</span>
                        </span>
                      ) : isCancelled ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-300/60">
                          <span>Cancelled</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-100 text-blue-900 border border-blue-300/60">
                          <Clock size={12} className="text-blue-700" />
                          <span>{order.statusText || 'Processing'}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Middle: Product description & Price */}
                  <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="w-16 h-16 rounded-2xl bg-white border border-amber-200/80 p-1 shrink-0 shadow-xs overflow-hidden">
                        {(() => {
                          const prod = productsData.find(p => p.id === order.productId);
                          const fallbackImg = (order.productId || '').includes('oil')
                            ? '/assets/images/products/Black mustred/Artboard 1.png'
                            : '/assets/images/products/Cow Ghee/Artboard 1.png';
                          return (
                            <img
                              src={prod?.image || fallbackImg}
                              alt={order.items}
                              className="w-full h-full object-cover rounded-xl"
                            />
                          );
                        })()}
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-sm text-[#00382B] leading-snug">
                          {order.items}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1">
                          {order.eta}
                        </p>
                        {order.trackingNo && (
                          <span className="text-[11px] text-gray-400 block mt-1 font-mono">
                            Tracking AWB: {order.trackingNo}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-left sm:text-right shrink-0">
                      <span className="font-heading font-black text-xl text-brand-darkest block">
                        ₹{order.total.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full inline-block mt-0.5">
                        Prepaid (Free Express Delivery)
                      </span>
                    </div>
                  </div>

                  {/* Card Bottom: Action Buttons */}
                  <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {isInTransit ? (
                        <button
                          onClick={() =>
                            setSelectedTrackingOrder({
                              orderNumber: order.orderNumber,
                              items: order.items,
                              date: order.date,
                              total: order.total,
                              status:
                                order.status === 'dispatched' || order.status === 'in_transit'
                                  ? 'in_transit'
                                  : order.status === 'delivered'
                                  ? 'delivered'
                                  : 'processing',
                              statusText: order.statusText,
                              eta: order.eta,
                              courier: order.courier,
                              trackingNo: order.trackingNo
                            })
                          }
                          className="px-4 py-2 bg-brand hover:bg-brand-light text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5 active:scale-95"
                        >
                          <Truck size={14} />
                          <span>Track Live Status</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleReorder(order)}
                          className="px-4 py-2 bg-brand hover:bg-brand-light text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5 active:scale-95"
                        >
                          <RotateCcw size={14} />
                          <span>1-Click Reorder</span>
                        </button>
                      )}

                      <button
                        onClick={() => handleDownloadInvoice(order.orderNumber)}
                        className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-xl transition-all flex items-center gap-1.5 active:scale-95"
                      >
                        <Download size={13} />
                        <span>Invoice</span>
                      </button>
                    </div>

                    <a
                      href={`https://wa.me/919079315049?text=Namaste%20BS%20Nutri,%20I%20need%20help%20with%20Order%20%23${order.orderNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-brand font-bold hover:underline flex items-center gap-1.5"
                    >
                      <WhatsAppIcon size={15} />
                      <span>Order Helpdesk</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Direct Live Tracking Modal */}
      <TrackingModal
        order={selectedTrackingOrder}
        onClose={() => setSelectedTrackingOrder(null)}
      />
    </div>
  );
};
