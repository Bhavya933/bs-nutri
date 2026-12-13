import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Tag,
  Settings,
  TrendingUp,
  Search,
  CheckCircle2,
  Clock,
  Truck,
  ExternalLink,
  ShieldCheck,
  LogOut,
  RefreshCw,
  Plus,
  Edit,
  Sparkles,
  IndianRupee,
  Trash2,
  RotateCcw,
  X,
  PlusCircle,
  Zap,
  Palette,
  Printer,
  Download,
  Copy,
  CheckSquare,
  Square,
  Activity,
  Save,
  Calendar,
  ScanBarcode,
  Check
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { AdminAuthModal } from '../components/AdminAuthModal';
import { getStoredProducts, updateProductsData, initialProductsData } from '../data/products';
import { Product, ProductVariant } from '../types';
import { api, OrderItem, CouponItem } from '../services/api';
import {
  DASHBOARD_THEMES,
  DashboardThemeKey,
  DashboardThemeTokens
} from '../components/admin/adminThemes';
import {
  AddProductModal,
  EditProductModal,
  NewProductFormState,
  ProductTemplateType
} from '../components/admin/ProductModals';
import { BarcodeScannerModal } from '../components/admin/BarcodeScannerModal';
import {
  AutomationLogEntry,
  AutomationRules,
  COUPONS_STORAGE_KEY,
  DASHBOARD_THEME_KEY,
  OrderDatePreset,
  StoreConfig,
  appendAutomationLog,
  assignCourierAndAwb,
  buildWhatsAppOrderUpdateUrl,
  getAutomationLogs,
  getAutomationRules,
  getStoreConfig,
  getStoredCoupons,
  getStoredOrders,
  isOrderToday,
  matchesOrderDateFilter,
  mergeOrders,
  saveAutomationRules,
  saveStoreConfig,
  saveStoredOrders
} from '../utils/storeAutomation';
import confetti from 'canvas-confetti';

type AdminTab = 'overview' | 'orders' | 'automation' | 'products' | 'coupons' | 'settings';

const STATUS_BADGE: Record<OrderItem['status'], string> = {
  processing: 'bg-amber-100 text-amber-900 border-amber-300',
  dispatched: 'bg-sky-100 text-sky-900 border-sky-300',
  delivered: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  cancelled: 'bg-rose-100 text-rose-900 border-rose-300'
};

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();

  // Theme state (defaults to fresh Botanical Light theme)
  const [themeKey, setThemeKey] = useState<DashboardThemeKey>(() => {
    try {
      const saved = localStorage.getItem(DASHBOARD_THEME_KEY) as DashboardThemeKey | null;
      if (saved && DASHBOARD_THEMES[saved]) return saved;
    } catch {}
    return 'atelier';
  });
  const theme: DashboardThemeTokens = DASHBOARD_THEMES[themeKey];

  const handleThemeChange = (next: DashboardThemeKey) => {
    setThemeKey(next);
    try {
      localStorage.setItem(DASHBOARD_THEME_KEY, next);
    } catch {}
    showToast(`Theme switched to ${DASHBOARD_THEMES[next].label}`);
  };

  // Admin authentication state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('bs_nutri_admin_auth') === 'true';
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(() => {
    return sessionStorage.getItem('bs_nutri_admin_auth') !== 'true';
  });

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  // Orders & selection state
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [overviewOrderScope, setOverviewOrderScope] = useState<'today' | 'recent'>('today');
  const [orderDatePreset, setOrderDatePreset] = useState<OrderDatePreset>('all');
  const [dateFrom, setDateFrom] = useState<string>('');
  const [dateTo, setDateTo] = useState<string>('');
  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>('');
  const knownOrderCountRef = useRef<number | null>(null);
  const lastOrdersSignatureRef = useRef<string>('');
  const productSyncTimerRef = useRef<number | null>(null);

  // Selected order for details / status update modal, print slip, AWB scanner & inline manual AWB
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [slipOrder, setSlipOrder] = useState<OrderItem | null>(null);
  const [scannerOrder, setScannerOrder] = useState<OrderItem | null>(null);
  const [editingAwbOrderId, setEditingAwbOrderId] = useState<string | null>(null);
  const [inlineAwbValue, setInlineAwbValue] = useState<string>('');
  const [modalStatus, setModalStatus] = useState<OrderItem['status']>('processing');
  const [modalCourier, setModalCourier] = useState('BlueDart Express Air');
  const [modalTracking, setModalTracking] = useState('');

  // Store config & automation rules
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(() => getStoreConfig());
  const [automationRules, setAutomationRules] = useState<AutomationRules>(() => getAutomationRules());
  const [automationLogs, setAutomationLogs] = useState<AutomationLogEntry[]>(() => getAutomationLogs());

  // Products stock state
  const [productStocks, setProductStocks] = useState<Record<string, 'in_stock' | 'low_stock' | 'out_of_stock'>>(() => {
    try {
      const saved = localStorage.getItem('bs_nutri_product_stocks');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Dynamic Store Products Catalog State
  const [storeProducts, setStoreProducts] = useState<Product[]>(() => getStoredProducts());
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');

  // Product Modals
  const [isEditProductModalOpen, setIsEditProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [newProductForm, setNewProductForm] = useState<NewProductFormState>({
    name: '',
    shortName: '',
    category: 'A2 Vedic Desi Ghee',
    categorySlug: 'ghee',
    subtitle: '',
    description: '',
    image: '/assets/images/products/Cow Ghee/Artboard 2.webp',
    perks: '100% Native Pure & Chemical-Free\nNABL Lab Certified Purity\nTraditional Heritage Processing',
    tag: '⭐ Best Seller',
    tagColor: 'gold',
    variants: [
      { size: '500 gm • Glass Jar', packaging: 'Glass Jar', price: 899, originalPrice: 1100, badge: 'Popular' },
      { size: '1 Litre • Glass Jar', packaging: 'Glass Jar', price: 1699, originalPrice: 2100, badge: '⭐ Best Seller' }
    ],
    paymentOptions: { cod: true, online: true }
  });

  // Coupons state
  const [coupons, setCoupons] = useState<CouponItem[]>(() => getStoredCoupons());
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponPercent, setNewCouponPercent] = useState(10);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg((prev) => (prev === msg ? null : prev)), 3500);
  }, []);

  const recordLog = useCallback(
    (action: string, detail: string, type: AutomationLogEntry['type'] = 'system') => {
      const next = appendAutomationLog(action, detail, type);
      setAutomationLogs(next);
    },
    []
  );

  // Sync catalog updates
  useEffect(() => {
    const handleProductsUpdated = () => setStoreProducts(getStoredProducts());
    window.addEventListener('bs_nutri_products_updated', handleProductsUpdated);
    return () => window.removeEventListener('bs_nutri_products_updated', handleProductsUpdated);
  }, []);

  // Load & merge orders safely (keeps local checkout orders + backend orders synced)
  const loadOrders = useCallback(
    async (silent = false) => {
      if (silent && typeof document !== 'undefined' && document.hidden) {
        return;
      }
      try {
        const localOrders = getStoredOrders();
        const apiOrders = await api.getOrders();
        let merged = mergeOrders(apiOrders, localOrders);

        if (merged.length === 0) {
          merged = [
            {
              id: 'BSN-ORD-882194',
              orderNumber: 'BSN-ORD-882194',
              date: new Date().toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
              }),
              items: 'Pure Desi Gir Cow Vedic Bilona Ghee (1 Litre) × 1',
              total: 2400,
              status: 'processing',
              statusText: 'Processing',
              eta: 'Dispatch in 24 hours',
              courier: 'BlueDart Express Air',
              trackingNo: 'BD-994821034',
              customerName: 'Bhavya Kumawat',
              phone: '+91 6375065956',
              address: 'Plot 42, Royal Farm Heritage',
              city: 'Jaipur',
              pincode: '302020',
              paymentMethod: 'whatsapp',
              createdAt: Date.now()
            }
          ];
          saveStoredOrders(merged);
        }

        const signature = merged
          .map((o) => `${o.id}:${o.status}:${o.trackingNo || ''}:${o.courier || ''}:${o.total}`)
          .join('|');
        const changed = signature !== lastOrdersSignatureRef.current;

        if (changed) {
          lastOrdersSignatureRef.current = signature;
          if (apiOrders.length > 0 || localOrders.length > 0) {
            try {
              localStorage.setItem('bs_nutri_orders', JSON.stringify(merged));
            } catch {}
          }
          setOrders(merged);
        }

        if (
          silent &&
          knownOrderCountRef.current !== null &&
          merged.length > knownOrderCountRef.current
        ) {
          const diff = merged.length - knownOrderCountRef.current;
          showToast(`${diff} new order${diff > 1 ? 's' : ''} received & synced!`);
        }
        knownOrderCountRef.current = merged.length;

        if (changed || !silent) {
          setLastSyncedAt(
            new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
          );
        }
      } catch (e) {
        console.error(e);
      }
    },
    [showToast]
  );

  // Initial load + live listeners + smart auto-refresh polling (pauses when tab hidden)
  useEffect(() => {
    loadOrders(false);

    const onOrdersEvent = () => loadOrders(true);
    const onLogsEvent = () => setAutomationLogs(getAutomationLogs());
    const onVisibilityChange = () => {
      if (!document.hidden) loadOrders(true);
    };
    window.addEventListener('bs_nutri_orders_updated', onOrdersEvent);
    window.addEventListener('bs_nutri_logs_updated', onLogsEvent);
    window.addEventListener('storage', onOrdersEvent);
    document.addEventListener('visibilitychange', onVisibilityChange);

    let timer: number | undefined;
    if (automationRules.autoRefreshOrders) {
      timer = window.setInterval(() => {
        loadOrders(true);
      }, 20000);
    }

    return () => {
      window.removeEventListener('bs_nutri_orders_updated', onOrdersEvent);
      window.removeEventListener('bs_nutri_logs_updated', onLogsEvent);
      window.removeEventListener('storage', onOrdersEvent);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (timer) window.clearInterval(timer);
      if (productSyncTimerRef.current) window.clearTimeout(productSyncTimerRef.current);
    };
  }, [loadOrders, automationRules.autoRefreshOrders]);

  const handleLogout = () => {
    sessionStorage.removeItem('bs_nutri_admin_auth');
    setIsAuthenticated(false);
    setIsAuthModalOpen(true);
  };

  // =========================================================================
  // ORDER STATUS & AUTOMATION HANDLERS
  // =========================================================================

  const buildUpdatedOrderFields = (
    ord: OrderItem,
    nextStatus: OrderItem['status'],
    courierOverride?: string,
    trackingOverride?: string
  ): OrderItem => {
    const statusMap: Record<OrderItem['status'], { statusText: string; eta: string }> = {
      processing: { statusText: 'Processing', eta: 'Dispatch in 24 hours' },
      dispatched: { statusText: 'Dispatched', eta: 'Estimated delivery in 2-3 business days' },
      delivered: { statusText: 'Delivered', eta: 'Delivered safely' },
      cancelled: { statusText: 'Cancelled', eta: 'Order cancelled' }
    };

    const assigned =
      ord.trackingNo && ord.courier
        ? { courier: ord.courier, trackingNo: ord.trackingNo }
        : assignCourierAndAwb(ord.city, storeConfig.defaultCourier);

    return {
      ...ord,
      status: nextStatus,
      statusText: statusMap[nextStatus].statusText,
      eta: statusMap[nextStatus].eta,
      courier: courierOverride || assigned.courier,
      trackingNo: trackingOverride || assigned.trackingNo
    };
  };

  const handleQuickOrderTransition = async (
    order: OrderItem,
    nextStatus: OrderItem['status'],
    silent = false
  ) => {
    const updatedOrder = buildUpdatedOrderFields(order, nextStatus);
    const updatedList = orders.map((o) =>
      o.id === order.id || o.orderNumber === order.orderNumber ? updatedOrder : o
    );

    setOrders(updatedList);
    saveStoredOrders(updatedList);
    api.updateOrderStatus(order.id, nextStatus, updatedOrder.courier, updatedOrder.trackingNo);

    recordLog(
      `Order #${order.orderNumber} → ${updatedOrder.statusText}`,
      `${updatedOrder.courier} (${updatedOrder.trackingNo})`,
      'courier'
    );

    if (
      automationRules.autoSendWhatsAppOnDispatch &&
      (nextStatus === 'dispatched' || nextStatus === 'delivered')
    ) {
      window.open(buildWhatsAppOrderUpdateUrl(updatedOrder, storeConfig.whatsappNumber), '_blank');
    }

    if (!silent) {
      showToast(`Order #${order.orderNumber} marked ${updatedOrder.statusText}!`);
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
    }
  };

  const handleBulkOrderTransition = (targetIds: string[], nextStatus: OrderItem['status']) => {
    if (targetIds.length === 0) return;

    const idSet = new Set(targetIds);
    let changedCount = 0;

    const updatedList = orders.map((ord) => {
      if (idSet.has(ord.id) || idSet.has(ord.orderNumber)) {
        changedCount += 1;
        const nextOrd = buildUpdatedOrderFields(ord, nextStatus);
        api.updateOrderStatus(ord.id, nextStatus, nextOrd.courier, nextOrd.trackingNo);
        return nextOrd;
      }
      return ord;
    });

    setOrders(updatedList);
    saveStoredOrders(updatedList);
    setSelectedOrderIds([]);

    recordLog(
      `Bulk ${nextStatus.toUpperCase()} (${changedCount} orders)`,
      `Courier & AWB auto-verified for ${changedCount} order(s)`,
      'order'
    );
    showToast(`${changedCount} order(s) updated to ${nextStatus}!`);
    confetti({ particleCount: 45, spread: 60, origin: { y: 0.7 } });
  };

  const handleDispatchAllPending = () => {
    const pendingIds = orders.filter((o) => o.status === 'processing').map((o) => o.id);
    if (pendingIds.length === 0) {
      showToast('No pending orders to dispatch.');
      return;
    }
    handleBulkOrderTransition(pendingIds, 'dispatched');
  };

  const handleExportOrdersCsv = () => {
    const headers = [
      'Order Number',
      'Date',
      'Customer',
      'Phone',
      'Address',
      'City',
      'Pincode',
      'Items',
      'Total (INR)',
      'Status',
      'Courier',
      'Tracking AWB'
    ];
    const escapeCsv = (val: unknown) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = orders.map((o) =>
      [
        o.orderNumber,
        o.date,
        o.customerName,
        o.phone,
        o.address,
        o.city,
        o.pincode,
        o.items,
        o.total,
        o.statusText,
        o.courier,
        o.trackingNo
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bs-nutri-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    recordLog('Exported Orders CSV', `${orders.length} order records downloaded`, 'system');
    showToast(`Exported ${orders.length} orders to CSV!`);
  };

  const handleCopyCourierManifest = async () => {
    const active = orders.filter((o) => o.status === 'processing' || o.status === 'dispatched');
    const text =
      active.length === 0
        ? 'No active shipments right now.'
        : active
            .map(
              (o, i) =>
                `${i + 1}. #${o.orderNumber} | ${o.customerName} (${o.phone}) | ${o.city} ${o.pincode || ''} | ${o.courier || storeConfig.defaultCourier} (${o.trackingNo || 'AWB Pending'}) | ${o.items}`
            )
            .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      recordLog('Copied Courier Manifest', `${active.length} active shipments copied`, 'courier');
      showToast(`Copied ${active.length} shipments to clipboard!`);
    } catch {
      showToast('Clipboard permission unavailable.');
    }
  };

  const handleSaveCustomAwb = useCallback(
    (order: OrderItem, awbCode: string, markDispatched: boolean) => {
      const cleanAwb = awbCode.trim();
      if (!cleanAwb) return;

      const nextStatus: OrderItem['status'] =
        markDispatched && order.status === 'processing' ? 'dispatched' : order.status;
      const updatedOrder = buildUpdatedOrderFields(
        order,
        nextStatus,
        order.courier || storeConfig.defaultCourier,
        cleanAwb
      );

      const updatedList = orders.map((ord) =>
        ord.id === order.id || ord.orderNumber === order.orderNumber ? updatedOrder : ord
      );

      setOrders(updatedList);
      saveStoredOrders(updatedList);
      api.updateOrderStatus(order.id, nextStatus, updatedOrder.courier, cleanAwb);
      setEditingAwbOrderId(null);
      setScannerOrder(null);
      if (selectedOrder && (selectedOrder.id === order.id || selectedOrder.orderNumber === order.orderNumber)) {
        setModalTracking(cleanAwb);
        setModalStatus(nextStatus);
      }

      recordLog(
        `AWB Saved #${order.orderNumber}`,
        `Tracking: ${cleanAwb}${nextStatus === 'dispatched' ? ' • Marked Dispatched' : ''}`,
        'courier'
      );
      showToast(
        `AWB ${cleanAwb} saved${nextStatus === 'dispatched' ? ' & Dispatched' : ''}!`
      );

      if (
        automationRules.autoSendWhatsAppOnDispatch &&
        nextStatus === 'dispatched' &&
        order.status !== 'dispatched'
      ) {
        window.open(buildWhatsAppOrderUpdateUrl(updatedOrder, storeConfig.whatsappNumber), '_blank');
      }
    },
    [
      orders,
      storeConfig.defaultCourier,
      storeConfig.whatsappNumber,
      selectedOrder,
      automationRules.autoSendWhatsAppOnDispatch,
      recordLog,
      showToast
    ]
  );

  const handleOpenOrderModal = (order: OrderItem) => {
    setSelectedOrder(order);
    setModalStatus(order.status);
    setModalCourier(order.courier || storeConfig.defaultCourier);
    setModalTracking(
      order.trackingNo || assignCourierAndAwb(order.city, storeConfig.defaultCourier).trackingNo
    );
    setIsOrderModalOpen(true);
  };

  const handleSaveOrderStatus = () => {
    if (!selectedOrder) return;
    const updatedOrder = buildUpdatedOrderFields(
      selectedOrder,
      modalStatus,
      modalCourier,
      modalTracking
    );

    const updated = orders.map((ord) =>
      ord.id === selectedOrder.id || ord.orderNumber === selectedOrder.orderNumber
        ? updatedOrder
        : ord
    );

    setOrders(updated);
    saveStoredOrders(updated);
    api.updateOrderStatus(selectedOrder.id, modalStatus, modalCourier, modalTracking);
    setIsOrderModalOpen(false);
    recordLog(
      `Updated #${selectedOrder.orderNumber}`,
      `Status: ${updatedOrder.statusText} • ${modalCourier}`,
      'order'
    );
    showToast(`Order #${selectedOrder.orderNumber} updated to ${updatedOrder.statusText}!`);
    confetti({ particleCount: 35, spread: 50, origin: { y: 0.7 } });

    if (
      automationRules.autoSendWhatsAppOnDispatch &&
      (modalStatus === 'dispatched' || modalStatus === 'delivered')
    ) {
      window.open(buildWhatsAppOrderUpdateUrl(updatedOrder, storeConfig.whatsappNumber), '_blank');
    }
  };

  const handleSendWhatsAppUpdate = (order: OrderItem) => {
    window.open(buildWhatsAppOrderUpdateUrl(order, storeConfig.whatsappNumber), '_blank');
  };

  // =========================================================================
  // AUTOMATION RULES & STORE CONFIG HANDLERS
  // =========================================================================

  const handleToggleRule = (key: keyof AutomationRules, label: string) => {
    const next = saveAutomationRules({ ...automationRules, [key]: !automationRules[key] });
    setAutomationRules(next);
    recordLog(
      `${label}: ${next[key] ? 'Enabled' : 'Paused'}`,
      'Automation rule updated live',
      'system'
    );
    showToast(`${label} ${next[key] ? 'enabled' : 'paused'}`);
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    const saved = saveStoreConfig(storeConfig);
    setStoreConfig(saved);
    recordLog(
      'Store Configuration Saved',
      `Free ship ≥ ₹${saved.freeShippingThreshold}, Courier: ${saved.defaultCourier}`,
      'system'
    );
    showToast('Store settings saved & synced to checkout!');
    confetti({ particleCount: 25, spread: 45, origin: { y: 0.7 } });
  };

  // =========================================================================
  // PRODUCT & INVENTORY HANDLERS
  // =========================================================================

  const toggleProductPaymentMode = (productId: string, mode: 'both' | 'online') => {
    const paymentOptions =
      mode === 'both' ? { cod: true, online: true } : { cod: false, online: true };

    const updated = storeProducts.map((p) =>
      p.id === productId ? { ...p, paymentOptions } : p
    );
    setStoreProducts(updated);
    updateProductsData(updated);
    const target = updated.find((p) => p.id === productId);
    if (target) api.updateProduct(target.id, target);
    showToast(`Payment mode set to ${mode === 'both' ? 'COD + Online' : 'Online Only'}!`);
  };

  const toggleStock = (productId: string, newStock: 'in_stock' | 'low_stock' | 'out_of_stock') => {
    const updated = { ...productStocks, [productId]: newStock };
    setProductStocks(updated);
    localStorage.setItem('bs_nutri_product_stocks', JSON.stringify(updated));
    showToast('Product inventory updated!');
  };

  const handleMarkAllInStock = () => {
    const next: Record<string, 'in_stock' | 'low_stock' | 'out_of_stock'> = {};
    storeProducts.forEach((p) => {
      next[p.id] = 'in_stock';
    });
    setProductStocks(next);
    localStorage.setItem('bs_nutri_product_stocks', JSON.stringify(next));
    recordLog('Bulk Stock Reset', `Marked ${storeProducts.length} products In Stock`, 'stock');
    showToast(`All ${storeProducts.length} products marked In Stock!`);
  };

  const updateVariantPricing = (
    productId: string,
    variantIndex: number,
    updater: (v: ProductVariant) => ProductVariant
  ) => {
    const updated = storeProducts.map((p) => {
      if (p.id !== productId) return p;
      const variants = [...p.variants];
      const nextVar = updater({ ...variants[variantIndex] });
      if (nextVar.originalPrice && nextVar.originalPrice > nextVar.price) {
        const discount = Math.round(((nextVar.originalPrice - nextVar.price) / nextVar.originalPrice) * 100);
        nextVar.saveText = `${discount}% OFF`;
      } else {
        nextVar.saveText = '';
      }
      variants[variantIndex] = nextVar;
      const minPrice = Math.min(...variants.map((item) => item.price));
      return { ...p, variants, price: minPrice };
    });
    setStoreProducts(updated);
    if (productSyncTimerRef.current) {
      window.clearTimeout(productSyncTimerRef.current);
    }
    productSyncTimerRef.current = window.setTimeout(() => {
      updateProductsData(updated);
    }, 250);
    return updated;
  };

  const handleQuickPriceStep = (productId: string, variantIndex: number, delta: number) => {
    const updated = updateVariantPricing(productId, variantIndex, (v) => ({
      ...v,
      price: Math.max(1, v.price + delta)
    }));
    const targetVar = updated.find((p) => p.id === productId)?.variants[variantIndex];
    showToast(`Price updated for ${targetVar?.size || 'Variant'}: ₹${targetVar?.price}`);
  };

  const handleDirectPriceChange = (productId: string, variantIndex: number, newPrice: number) => {
    if (isNaN(newPrice) || newPrice < 1) return;
    updateVariantPricing(productId, variantIndex, (v) => ({ ...v, price: newPrice }));
  };

  const handleDirectMRPChange = (productId: string, variantIndex: number, newMRP: number) => {
    if (isNaN(newMRP) || newMRP < 1) return;
    updateVariantPricing(productId, variantIndex, (v) => ({ ...v, originalPrice: newMRP }));
  };

  const handleCustomDiscountChange = (productId: string, variantIndex: number, customPercent: number) => {
    if (isNaN(customPercent) || customPercent < 0) return;
    const clamped = Math.min(99, Math.max(0, customPercent));
    updateVariantPricing(productId, variantIndex, (v) => {
      const mrp = v.originalPrice && v.originalPrice > v.price ? v.originalPrice : Math.round(v.price * 1.25);
      const newPrice = clamped === 0 ? mrp : Math.max(1, Math.round(mrp * (1 - clamped / 100)));
      return { ...v, originalPrice: mrp, price: newPrice };
    });
  };

  const handleDeleteProduct = (productId: string, productName: string) => {
    if (window.confirm(`Remove "${productName}" from your store catalog?`)) {
      const updated = storeProducts.filter((p) => p.id !== productId);
      setStoreProducts(updated);
      updateProductsData(updated);
      api.deleteProduct(productId);
      showToast(`Product "${productName}" removed.`);
    }
  };

  const handleRestoreDefaultProducts = () => {
    if (window.confirm('Reset catalog back to default BS Nutri products?')) {
      setStoreProducts([...initialProductsData]);
      updateProductsData([...initialProductsData]);
      showToast('Catalog restored to default BS Nutri products!');
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    }
  };

  const handleOpenEditProduct = (prod: Product) => {
    setEditingProduct(JSON.parse(JSON.stringify(prod)));
    setIsEditProductModalOpen(true);
  };

  const handleSaveEditedProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const processedVariants = editingProduct.variants.map((v, i) => {
      const id = v.id || `v-${i + 1}`;
      const originalPrice = Number(v.originalPrice) || Number(v.price);
      const price = Number(v.price) || 100;
      const saveText =
        originalPrice > price ? `${Math.round(((originalPrice - price) / originalPrice) * 100)}% OFF` : '';
      return { ...v, id, price, originalPrice, saveText };
    });

    const minPrice = Math.min(...processedVariants.map((v) => v.price));
    const updatedProd: Product = { ...editingProduct, price: minPrice, variants: processedVariants };

    const updated = storeProducts.map((p) => (p.id === updatedProd.id ? updatedProd : p));
    setStoreProducts(updated);
    updateProductsData(updated);
    api.updateProduct(updatedProd.id, updatedProd);
    setIsEditProductModalOpen(false);
    showToast(`"${updatedProd.name}" updated successfully!`);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductForm.name.trim()) return;

    const newId = `prod-${Date.now()}`;
    const perksList = newProductForm.perks
      .split('\n')
      .map((p) => p.trim())
      .filter(Boolean);

    const variants: ProductVariant[] = newProductForm.variants.map((v, idx) => {
      const originalPrice = Number(v.originalPrice) || Number(v.price);
      const price = Number(v.price) || 100;
      const saveText =
        originalPrice > price ? `${Math.round(((originalPrice - price) / originalPrice) * 100)}% OFF` : '';
      return {
        id: `v-${idx + 1}-${Date.now()}`,
        size: v.size || '500 gm',
        packaging: v.packaging,
        price,
        originalPrice,
        saveText,
        badge: v.badge || undefined
      };
    });

    const minPrice = Math.min(...variants.map((v) => v.price));
    const isOil =
      newProductForm.categorySlug === 'oils' ||
      newProductForm.category.toLowerCase().includes('oil');
    const defaultImage = isOil
      ? '/assets/images/products/Black mustred/Artboard 1.png'
      : '/assets/images/ghee.jpg';

    const created: Product = {
      id: newId,
      name: newProductForm.name.trim(),
      shortName: newProductForm.shortName.trim() || newProductForm.name.trim().slice(0, 24),
      category: newProductForm.category,
      categorySlug: newProductForm.categorySlug,
      subtitle: newProductForm.subtitle.trim() || '100% Pure Vedic Organic Certified.',
      rating: 4.9,
      reviewsCount: Math.floor(65 + Math.random() * 150),
      image: newProductForm.image || defaultImage,
      description:
        newProductForm.description.trim() ||
        'Handcrafted using traditional Vedic methods with 100% natural pure ingredients.',
      perks: perksList.length > 0 ? perksList : ['100% Native Pure & Chemical-Free', 'Lab Certified Purity'],
      variants,
      tag: newProductForm.tag || 'New Arrival',
      tagColor: newProductForm.tagColor || 'gold',
      price: minPrice,
      paymentOptions: newProductForm.paymentOptions || { cod: true, online: true }
    };

    const updated = [created, ...storeProducts];
    setStoreProducts(updated);
    updateProductsData(updated);
    api.createProduct(created);
    setIsAddProductModalOpen(false);
    showToast(`New Product "${created.name}" published live to storefront!`);
    confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
  };

  const handleApplyAddProductTemplate = (type: ProductTemplateType) => {
    const templates: Record<ProductTemplateType, NewProductFormState> = {
      ghee: {
        name: 'Pure Desi Cow Ghee (A2 Bilona)',
        shortName: 'Pure Desi Cow Ghee',
        category: 'A2 Vedic Desi Ghee',
        categorySlug: 'ghee',
        subtitle: '100% Curd (Dahi) Churned Bilona Makhan • Danedar Golden Texture',
        description:
          'Crafted following the sacred 5-step Vedic Bilona method from pure milk of free-grazing indigenous cows.',
        image: '/assets/images/products/Cow Ghee/Artboard 2.webp',
        perks: '100% Curd (Dahi) Churned Vedic Bilona Method\nRich in Natural CLA & Butyric Acid\nNABL Lab Certified Purity',
        tag: '⭐ Best Seller',
        tagColor: 'gold',
        variants: [
          { size: '500 gm • Glass Jar', packaging: 'Glass Jar', price: 899, originalPrice: 1100, badge: 'Popular' },
          { size: '500 gm • Plastic Jar', packaging: 'Plastic Jar', price: 849, originalPrice: 1050 },
          { size: '1 Litre • Glass Jar', packaging: 'Glass Jar', price: 1699, originalPrice: 2100, badge: '⭐ Best Seller' },
          { size: '1 Litre • Plastic Jar', packaging: 'Plastic Jar', price: 1649, originalPrice: 2050 }
        ],
        paymentOptions: { cod: true, online: true }
      },
      mustard: {
        name: 'Cold-Pressed Yellow Mustard Oil (Peeli Sarson)',
        shortName: 'Yellow Mustard Oil',
        category: 'Wood-Pressed Oils',
        categorySlug: 'oils',
        subtitle: 'Extracted in Traditional Lakdi Kolhu Below 40°C • High Natural Pungency',
        description:
          '100% cold-pressed raw yellow mustard oil crushed in traditional wooden Lakdi Kolhu at room temperature.',
        image: '/assets/images/products/Yellow Mustred/Artboard 1.webp',
        perks: '100% Cold-Pressed Lakdi Kolhu Extraction\nRich in Omega-3 & Omega-6 Fatty Acids',
        tag: '⭐ Best Seller',
        tagColor: 'green',
        variants: [
          { size: '500 ml • Glass Bottle', packaging: 'Glass Bottle', price: 250, originalPrice: 310 },
          { size: '1 Litre • Plastic Bottle', packaging: 'Plastic Bottle', price: 399, originalPrice: 499, badge: '⭐ Best Seller' },
          { size: '5 Litre • Tin / Can', packaging: 'Tin / Can', price: 1699, originalPrice: 2100, badge: 'Best Value' }
        ],
        paymentOptions: { cod: true, online: true }
      },
      coconut: {
        name: 'Cold-Pressed Virgin Coconut Oil',
        shortName: 'Virgin Coconut Oil',
        category: 'Wood-Pressed Oils',
        categorySlug: 'oils',
        subtitle: '100% Extra Virgin Raw Cold-Pressed Sun-Dried Copra',
        description: '100% extra virgin coconut oil extracted from fresh sun-dried coconuts without heat.',
        image: '/assets/images/products/Coconut oil/Artboard 3.webp',
        perks: 'Rich in MCTs & Lauric Acid\nZero Chemicals & Unbleached',
        tag: '100% Virgin',
        tagColor: 'teal',
        variants: [
          { size: '200 ml • Glass Bottle', packaging: 'Glass Bottle', price: 349, originalPrice: 420 },
          { size: '500 ml • Plastic Bottle', packaging: 'Plastic Bottle', price: 499, originalPrice: 620 },
          { size: '1 Litre • Glass Bottle', packaging: 'Glass Bottle', price: 799, originalPrice: 999, badge: '⭐ Best Seller' }
        ],
        paymentOptions: { cod: true, online: true }
      },
      groundnut: {
        name: 'Wood-Pressed Groundnut Oil (Moongfali Tel)',
        shortName: 'Groundnut Oil',
        category: 'Wood-Pressed Oils',
        categorySlug: 'oils',
        subtitle: '100% Saurashtra Native Peanuts • Lakdi Kolhu Extracted',
        description:
          'Extracted from premium Saurashtra native peanuts in traditional wooden Kolhu under 38°C.',
        image: '/assets/images/products/Groundnut oil/Artboard 1.webp',
        perks: 'High Smoke Point Cooking Oil\nRich in Heart-Healthy MUFA & Vitamin E',
        tag: 'Wood-Pressed',
        tagColor: 'gold',
        variants: [
          { size: '500 ml • Glass Bottle', packaging: 'Glass Bottle', price: 300, originalPrice: 375 },
          { size: '1 Litre • Plastic Bottle', packaging: 'Plastic Bottle', price: 450, originalPrice: 550, badge: 'Popular Choice' },
          { size: '5 Litre • Tin / Can', packaging: 'Tin / Can', price: 1999, originalPrice: 2450, badge: 'Best Value' }
        ],
        paymentOptions: { cod: true, online: true }
      },
      sesame: {
        name: 'Wood-Pressed Black Sesame Oil (Kala Til Tel)',
        shortName: 'Black Sesame Oil',
        category: 'Wood-Pressed Oils',
        categorySlug: 'oils',
        subtitle: 'Cold-Pressed in Traditional Wooden Kolhu • Rich Nutty Aroma',
        description:
          'Extracted from organically harvested black sesame seeds in traditional wooden kolhu.',
        image: '/assets/images/products/Sesame oil/Artboard 1.webp',
        perks: 'Cold-Pressed Under 38°C\nRich in Calcium, Zinc & Antioxidants',
        tag: 'Ayurvedic Pure',
        tagColor: 'green',
        variants: [
          { size: '500 ml • Glass Bottle', packaging: 'Glass Bottle', price: 300, originalPrice: 375 },
          { size: '1 Litre • Glass Bottle', packaging: 'Glass Bottle', price: 450, originalPrice: 550, badge: 'Popular' },
          { size: '5 Litre • Tin / Can', packaging: 'Tin / Can', price: 1999, originalPrice: 2450, badge: 'Mega Saver' }
        ],
        paymentOptions: { cod: true, online: true }
      },
      combo: {
        name: 'Pure Desi Cow Ghee & Cold-Pressed Mustard Oil Duo',
        shortName: 'Ghee & Mustard Oil Duo',
        category: 'Value Combos',
        categorySlug: 'combos',
        subtitle: 'Ultimate Wellness Pair • 100% Pure Bilona Ghee + Lakdi Ghani Mustard Oil',
        description:
          'Complete kitchen wellness pair combining A2 Bilona Desi Cow Ghee with wood-pressed Mustard Oil.',
        image: '/assets/images/products/Cow Ghee/Artboard 2.webp',
        perks: 'Flat Extra Discount on Combo\nFree Express Delivery Across India',
        tag: 'Best Value',
        tagColor: 'amber',
        variants: [
          { size: '500gm Glass Jar + 1L Bottle • Combo Pack', packaging: 'Combo Pack', price: 1149, originalPrice: 1500, badge: 'Healthy Combo' },
          { size: '1L Glass Jar + 5L Can • Combo Pack', packaging: 'Combo Pack', price: 2999, originalPrice: 3800, badge: 'Mega Value' }
        ],
        paymentOptions: { cod: true, online: true }
      }
    };
    setNewProductForm(templates[type]);
    showToast('Applied product template!');
  };

  const handleImageFileUpload = (file: File, onSuccess: (dataUrl: string) => void) => {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPG, PNG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          onSuccess(canvas.toDataURL('image/jpeg', 0.85));
        } else {
          onSuccess(e.target?.result as string);
        }
        showToast('Photo uploaded!');
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // =========================================================================
  // COUPONS HANDLERS (Synced to Cart & Checkout)
  // =========================================================================

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    const code = newCouponCode.trim().toUpperCase();
    const newCoupon: CouponItem = {
      id: `c_${Date.now()}`,
      code,
      discountPercent: newCouponPercent,
      description: `${newCouponPercent}% Flat Promo Discount`,
      isActive: true
    };
    const updated = [newCoupon, ...coupons];
    setCoupons(updated);
    localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(updated));
    api.createCoupon(code, newCouponPercent, newCoupon.description);
    setNewCouponCode('');
    recordLog(`Created Coupon ${code}`, `${newCouponPercent}% OFF synced to Checkout`, 'coupon');
    showToast(`Coupon ${code} (${newCouponPercent}% OFF) live on Checkout!`);
  };

  const toggleCouponActive = (id: string) => {
    const updated = coupons.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c));
    setCoupons(updated);
    localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(updated));
    showToast('Coupon status synced to storefront!');
  };

  const deleteCoupon = (id: string, code: string) => {
    const updated = coupons.filter((c) => c.id !== id);
    setCoupons(updated);
    localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(updated));
    recordLog(`Deleted Coupon ${code}`, 'Removed from active checkout promos', 'coupon');
    showToast(`Coupon ${code} deleted.`);
  };

  // Memoized metrics & filters (avoids recalculating on unrelated typing/UI state updates)
  const {
    totalRevenue,
    todayOrders,
    todayRevenue,
    totalOrdersCount,
    processingCount,
    dispatchedCount,
    deliveredCount,
    aov
  } = useMemo(() => {
    let rev = 0;
    let todayRev = 0;
    let proc = 0;
    let disp = 0;
    let deliv = 0;
    const tOrders: OrderItem[] = [];

    for (const o of orders) {
      const amount = Number(o.total) || 0;
      if (o.status !== 'cancelled') rev += amount;
      if (o.status === 'processing') proc += 1;
      else if (o.status === 'dispatched') disp += 1;
      else if (o.status === 'delivered') deliv += 1;

      if (isOrderToday(o)) {
        tOrders.push(o);
        if (o.status !== 'cancelled') todayRev += amount;
      }
    }

    const count = orders.length;
    return {
      totalRevenue: rev,
      todayOrders: tOrders,
      todayRevenue: todayRev,
      totalOrdersCount: count,
      processingCount: proc,
      dispatchedCount: disp,
      deliveredCount: deliv,
      aov: count > 0 ? Math.round(rev / count) : 0
    };
  }, [orders]);

  const overviewDisplayedOrders = useMemo(
    () => (overviewOrderScope === 'today' ? todayOrders.slice(0, 6) : orders.slice(0, 6)),
    [overviewOrderScope, todayOrders, orders]
  );

  const dateScopedOrders = useMemo(
    () => orders.filter((o) => matchesOrderDateFilter(o, orderDatePreset, dateFrom, dateTo)),
    [orders, orderDatePreset, dateFrom, dateTo]
  );

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dateScopedOrders.filter((o) => {
      if (orderFilter !== 'all' && o.status !== orderFilter) return false;
      if (!q) return true;
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        Boolean(o.customerName && o.customerName.toLowerCase().includes(q)) ||
        Boolean(o.phone && o.phone.includes(searchQuery)) ||
        Boolean(o.city && o.city.toLowerCase().includes(q))
      );
    });
  }, [dateScopedOrders, orderFilter, searchQuery]);

  const filteredRevenue = useMemo(
    () =>
      filteredOrders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + (Number(o.total) || 0), 0),
    [filteredOrders]
  );

  const displayedProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return storeProducts.filter((p) => {
      const matchesSearch =
        q === '' ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.variants.some((v) => v.size.toLowerCase().includes(q));
      const matchesCategory =
        productCategoryFilter === 'all' ||
        (productCategoryFilter === 'ghee' && (p.categorySlug === 'ghee' || p.category.toLowerCase().includes('ghee'))) ||
        (productCategoryFilter === 'oils' && (p.categorySlug === 'oils' || p.category.toLowerCase().includes('oil'))) ||
        (productCategoryFilter === 'combos' && (p.categorySlug === 'combos' || p.category.toLowerCase().includes('combo')));
      return matchesSearch && matchesCategory;
    });
  }, [storeProducts, productSearch, productCategoryFilter]);

  const toggleSelectOrder = (id: string) => {
    setSelectedOrderIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAllFiltered = () => {
    const filteredIds = filteredOrders.map((o) => o.id);
    const allSelected = filteredIds.length > 0 && filteredIds.every((id) => selectedOrderIds.includes(id));
    setSelectedOrderIds(allSelected ? [] : filteredIds);
  };

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'overview', label: 'Overview & Analytics', icon: <LayoutDashboard size={16} /> },
    { id: 'orders', label: 'Customer Orders', icon: <Package size={16} />, badge: processingCount },
    { id: 'automation', label: 'Automation & Rules', icon: <Zap size={16} /> },
    { id: 'products', label: 'Products & Stock', icon: <ShoppingBag size={16} /> },
    { id: 'coupons', label: 'Coupons & Offers', icon: <Tag size={16} /> },
    { id: 'settings', label: 'Store Configuration', icon: <Settings size={16} /> }
  ];

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${theme.pageBg}`}>
      <AdminAuthModal
        isOpen={isAuthModalOpen}
        onSuccess={() => {
          setIsAuthenticated(true);
          setIsAuthModalOpen(false);
          loadOrders(false);
        }}
        onCancel={() => navigate('/')}
      />

      {toastMsg && (
        <div
          className={`fixed top-5 right-5 z-[99999] ${theme.accentBg} ${theme.accentText} px-4 py-2.5 rounded-2xl shadow-xl font-bold text-xs flex items-center gap-2`}
        >
          <Sparkles size={15} />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* TOP OWNER NAVIGATION HEADER */}
      <header
        className={`${theme.headerBg} border-b ${theme.headerBorder} px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-40`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-2xl ${theme.accentBg} ${theme.accentText} flex items-center justify-center font-serif font-black text-xl shadow-sm`}
          >
            BS
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className={`font-heading font-black text-sm sm:text-base tracking-tight ${theme.headingText}`}>
                BS Nutri Owner Workspace
              </h1>
              <span
                className={`inline-flex items-center gap-1.5 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                  automationRules.autoRefreshOrders
                    ? 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30'
                    : `${theme.cardMutedBg} ${theme.mutedText} ${theme.cardBorder}`
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    automationRules.autoRefreshOrders ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'
                  }`}
                />
                {automationRules.autoRefreshOrders ? 'Auto-Sync Live' : 'Manual Sync'}
                {lastSyncedAt && <span className="hidden md:inline opacity-75">• {lastSyncedAt}</span>}
              </span>
            </div>
            <p className={`text-[11px] font-medium ${theme.mutedText}`}>
              Vedic Bilona Ghee &amp; Cold-Pressed Lakdi Ghani Oils
            </p>
          </div>
        </div>

        {/* Top Actions: Theme Switcher + Refresh + Storefront + Logout */}
        <div className="flex items-center gap-2">
          {/* Theme Switcher Pill */}
          <div
            className={`hidden lg:flex items-center gap-1 p-1 rounded-xl border ${theme.cardBorder} ${theme.cardMutedBg}`}
            title="Switch Dashboard Theme"
          >
            <Palette size={13} className={`ml-1.5 mr-0.5 ${theme.mutedText}`} />
            {(['atelier', 'sand', 'midnight'] as DashboardThemeKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handleThemeChange(key)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  themeKey === key
                    ? `${theme.accentBg} ${theme.accentText} shadow-xs`
                    : `${theme.mutedText} hover:opacity-80`
                }`}
              >
                {DASHBOARD_THEMES[key].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              const order: DashboardThemeKey[] = ['atelier', 'sand', 'midnight'];
              handleThemeChange(order[(order.indexOf(themeKey) + 1) % order.length]);
            }}
            className={`lg:hidden p-2 rounded-xl border ${theme.cardBorder} ${theme.cardMutedBg} ${theme.bodyText} cursor-pointer`}
            title="Switch Theme"
          >
            <Palette size={16} />
          </button>

          <button
            onClick={() => loadOrders(false)}
            className={`p-2 rounded-xl border ${theme.cardBorder} ${theme.cardMutedBg} ${theme.bodyText} cursor-pointer`}
            title="Refresh Orders Now"
          >
            <RefreshCw size={16} />
          </button>

          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 ${theme.accentSoftBg} ${theme.accentSoftText} border ${theme.accentBorder} rounded-xl text-xs font-bold transition-all`}
          >
            <span>View Storefront</span>
            <ExternalLink size={13} />
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 border border-rose-500/25 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <LogOut size={13} />
            <span className="hidden sm:inline">Exit</span>
          </button>
        </div>
      </header>

      {/* DASHBOARD LAYOUT: SIDEBAR + MAIN CONTENT */}
      <div className="flex-1 flex flex-col md:flex-row">
        <aside
          className={`w-full md:w-64 ${theme.sidebarBg} border-b md:border-b-0 md:border-r ${theme.sidebarBorder} p-3 sm:p-4 flex md:flex-col gap-1.5 shrink-0 overflow-x-auto`}
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex-1 md:flex-none flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  isActive ? `${theme.navActiveBg} ${theme.navActiveText} shadow-sm font-black` : theme.navIdleText
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={`ml-2 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isActive ? 'bg-white/25 text-current' : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* MAIN BODY VIEW */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {/* ========================================================================= */}
          {/* TAB 1: OVERVIEW & ANALYTICS */}
          {/* ========================================================================= */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Executive Hero Banner */}
              <div
                className={`${theme.heroBg} ${theme.heroText} p-6 sm:p-8 rounded-3xl shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4`}
              >
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold mb-2">
                    <ShieldCheck size={14} />
                    <span>Live Store Performance • Automated Pipeline</span>
                  </div>
                  <h2 className="font-heading font-black text-2xl sm:text-3xl">Namaste Owner! 🌿</h2>
                  <p className={`text-xs sm:text-sm mt-1 max-w-xl ${theme.heroSubtext}`}>
                    Orders, courier assignment, AWB tracking, and coupons stay synced automatically. Dispatch pending orders in 1 click.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 w-full md:w-auto">
                  {processingCount > 0 && (
                    <button
                      onClick={handleDispatchAllPending}
                      className="flex-1 md:flex-none px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-[#0B261F] font-black rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Zap size={14} />
                      <span>Auto-Dispatch Pending ({processingCount})</span>
                    </button>
                  )}
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="flex-1 md:flex-none px-4 py-2.5 bg-white/15 hover:bg-white/25 text-white font-bold rounded-xl text-xs border border-white/25 transition-all cursor-pointer"
                  >
                    Manage Orders ({orders.length})
                  </button>
                </div>
              </div>

              {/* KPI STATS METRIC CARDS */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className={`${theme.cardBg} p-5 rounded-3xl border ${theme.cardBorder} ${theme.cardShadow}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${theme.mutedText}`}>
                      Total Sales
                    </span>
                    <div className={`w-8 h-8 rounded-xl ${theme.accentSoftBg} ${theme.accentSoftText} flex items-center justify-center`}>
                      <IndianRupee size={16} />
                    </div>
                  </div>
                  <div className={`font-heading font-black text-2xl sm:text-3xl ${theme.headingText}`}>
                    ₹{totalRevenue.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 mt-1 block">
                    ₹{todayRevenue.toLocaleString('en-IN')} today • {totalOrdersCount}{' '}
                    {totalOrdersCount === 1 ? 'order' : 'orders'}
                  </span>
                </div>

                <div className={`${theme.cardBg} p-5 rounded-3xl border ${theme.cardBorder} ${theme.cardShadow}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${theme.mutedText}`}>
                      Pending Dispatch
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center">
                      <Package size={16} />
                    </div>
                  </div>
                  <div className={`font-heading font-black text-2xl sm:text-3xl ${theme.headingText}`}>
                    {processingCount}
                  </div>
                  <span className={`text-[10px] font-bold mt-1 block ${theme.mutedText}`}>
                    {processingCount === 0 ? 'All caught up!' : 'Ready for 1-click dispatch'}
                  </span>
                </div>

                <div className={`${theme.cardBg} p-5 rounded-3xl border ${theme.cardBorder} ${theme.cardShadow}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${theme.mutedText}`}>
                      Fulfillment
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-sky-500/15 text-sky-600 flex items-center justify-center">
                      <Truck size={16} />
                    </div>
                  </div>
                  <div className={`font-heading font-black text-2xl sm:text-3xl ${theme.headingText}`}>
                    {dispatchedCount + deliveredCount}
                  </div>
                  <span className="text-[10px] font-bold text-sky-600 mt-1 block">
                    {dispatchedCount} In-Transit • {deliveredCount} Delivered
                  </span>
                </div>

                <div className={`${theme.cardBg} p-5 rounded-3xl border ${theme.cardBorder} ${theme.cardShadow}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${theme.mutedText}`}>
                      Avg Order Value
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-violet-500/15 text-violet-600 flex items-center justify-center">
                      <TrendingUp size={16} />
                    </div>
                  </div>
                  <div className={`font-heading font-black text-2xl sm:text-3xl ${theme.headingText}`}>
                    ₹{aov.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[10px] font-bold text-violet-600 mt-1 block">
                    Premium wellness basket
                  </span>
                </div>
              </div>

              {/* 2-Column Today/Recent Orders + Automation Feed */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                <div className={`lg:col-span-2 ${theme.cardBg} rounded-3xl p-6 border ${theme.cardBorder} ${theme.cardShadow}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className={`font-heading font-extrabold text-base flex items-center gap-2 ${theme.headingText}`}>
                        <Clock size={16} className={theme.accentSoftText} />
                        <span>
                          {overviewOrderScope === 'today' ? "Today's Orders" : 'Recently Received Orders'}
                        </span>
                      </h3>

                      <div className={`inline-flex p-0.5 rounded-xl border ${theme.cardBorder} ${theme.cardMutedBg} text-[11px] font-bold`}>
                        <button
                          type="button"
                          onClick={() => setOverviewOrderScope('today')}
                          className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                            overviewOrderScope === 'today'
                              ? `${theme.accentBg} ${theme.accentText}`
                              : theme.mutedText
                          }`}
                        >
                          Today ({todayOrders.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setOverviewOrderScope('recent')}
                          className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                            overviewOrderScope === 'recent'
                              ? `${theme.accentBg} ${theme.accentText}`
                              : theme.mutedText
                          }`}
                        >
                          Recent ({orders.length})
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveTab('orders')}
                      className={`text-xs font-bold hover:underline cursor-pointer ${theme.accentSoftText}`}
                    >
                      Manage all →
                    </button>
                  </div>

                  {overviewDisplayedOrders.length === 0 ? (
                    <div className={`p-8 text-center rounded-2xl ${theme.cardMutedBg} border ${theme.cardBorder} space-y-2`}>
                      <p className={`text-xs font-bold ${theme.headingText}`}>
                        Aaj abhi tak koi naya order nahi aaya hai.
                      </p>
                      <p className={`text-[11px] ${theme.mutedText}`}>
                        Jaise hi koi customer checkout karega, order yahan automatically aa jayega.
                      </p>
                      {orders.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setOverviewOrderScope('recent')}
                          className={`mt-2 px-3 py-1.5 rounded-xl ${theme.accentBg} ${theme.accentText} text-[11px] font-bold cursor-pointer`}
                        >
                          Show Recent Orders ({orders.length})
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className={`divide-y ${theme.divider}`}>
                      {overviewDisplayedOrders.map((order) => (
                        <div
                          key={order.id}
                          className="py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`font-mono font-bold ${theme.accentSoftText}`}>
                                {order.orderNumber}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${STATUS_BADGE[order.status]}`}
                              >
                                {order.statusText}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${theme.cardMutedBg} ${theme.mutedText} border ${theme.cardBorder}`}
                              >
                                {isOrderToday(order) ? 'Today' : order.date}
                              </span>
                              {order.trackingNo && (
                                <span className={`text-[10px] font-mono ${theme.mutedText}`}>
                                  {order.trackingNo}
                                </span>
                              )}
                            </div>
                            <p className={`mt-1 truncate max-w-md font-medium ${theme.bodyText}`}>
                              {order.items}
                            </p>
                            <p className={`text-[11px] mt-0.5 ${theme.mutedText}`}>
                              {order.customerName || 'Customer'} • {order.phone || 'No phone'} • {order.city || 'India'}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 w-full sm:w-auto justify-between sm:justify-end shrink-0">
                            <span className={`font-heading font-black text-sm mr-1 ${theme.headingText}`}>
                              ₹{Number(order.total).toLocaleString('en-IN')}
                            </span>
                            {order.status === 'processing' && (
                              <button
                                onClick={() => handleQuickOrderTransition(order, 'dispatched')}
                                className={`px-2.5 py-1.5 ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentText} rounded-xl font-bold text-[11px] flex items-center gap-1 cursor-pointer`}
                              >
                                <Zap size={12} />
                                <span>Dispatch</span>
                              </button>
                            )}
                            {order.status === 'dispatched' && (
                              <button
                                onClick={() => handleQuickOrderTransition(order, 'delivered')}
                                className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                              >
                                <CheckCircle2 size={12} />
                                <span>Delivered</span>
                              </button>
                            )}
                            <button
                              onClick={() => setSlipOrder(order)}
                              className={`p-1.5 ${theme.cardMutedBg} border ${theme.cardBorder} ${theme.bodyText} rounded-xl cursor-pointer`}
                              title="Print Packing Slip"
                            >
                              <Printer size={13} />
                            </button>
                            <button
                              onClick={() => handleOpenOrderModal(order)}
                              className={`px-2.5 py-1.5 ${theme.cardMutedBg} border ${theme.cardBorder} ${theme.bodyText} rounded-xl font-bold text-[11px] cursor-pointer`}
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Live Automation Snapshot */}
                <div className={`${theme.cardBg} rounded-3xl p-6 border ${theme.cardBorder} ${theme.cardShadow} flex flex-col justify-between`}>
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`font-heading font-extrabold text-base flex items-center gap-2 ${theme.headingText}`}>
                        <Activity size={16} className={theme.accentSoftText} />
                        <span>Automation Feed</span>
                      </h3>
                      <button
                        onClick={() => setActiveTab('automation')}
                        className={`text-xs font-bold hover:underline cursor-pointer ${theme.accentSoftText}`}
                      >
                        Rules →
                      </button>
                    </div>

                    {automationLogs.length === 0 ? (
                      <div className={`p-4 rounded-2xl ${theme.cardMutedBg} border ${theme.cardBorder} text-xs ${theme.mutedText}`}>
                        New orders, auto-assigned couriers, and 1-click dispatches appear here automatically.
                      </div>
                    ) : (
                      <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                        {automationLogs.slice(0, 6).map((log) => (
                          <div
                            key={log.id}
                            className={`p-3 rounded-2xl ${theme.cardMutedBg} border ${theme.cardBorder} text-xs`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className={`font-bold leading-snug min-w-0 ${theme.headingText}`}>
                                {log.action}
                              </span>
                              <span
                                className={`text-[10px] font-mono whitespace-nowrap shrink-0 pt-0.5 ${theme.mutedText}`}
                              >
                                {log.timestamp}
                              </span>
                            </div>
                            <p className={`text-[11px] mt-1 truncate ${theme.mutedText}`}>{log.detail}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className={`mt-4 pt-3 border-t ${theme.cardBorder} grid grid-cols-2 gap-2`}>
                    <button
                      onClick={handleCopyCourierManifest}
                      className={`py-2 px-3 rounded-xl ${theme.cardMutedBg} border ${theme.cardBorder} ${theme.bodyText} font-bold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer`}
                    >
                      <Copy size={13} />
                      <span>Copy Manifest</span>
                    </button>
                    <button
                      onClick={handleExportOrdersCsv}
                      className={`py-2 px-3 rounded-xl ${theme.accentSoftBg} border ${theme.accentBorder} ${theme.accentSoftText} font-bold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer`}
                    >
                      <Download size={13} />
                      <span>Export CSV</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: ORDERS MANAGEMENT WITH 1-CLICK & BULK AUTOMATION */}
          {/* ========================================================================= */}
          {activeTab === 'orders' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className={`font-heading font-black text-2xl ${theme.headingText}`}>
                    Order Pipeline &amp; 1-Click Fulfillment
                  </h2>
                  <p className={`text-xs ${theme.mutedText}`}>
                    Dispatch single or multiple orders in 1 click with automatic courier &amp; AWB assignment.
                  </p>
                </div>

                {/* Status Filter */}
                <div className={`flex flex-wrap ${theme.cardBg} p-1 rounded-2xl border ${theme.cardBorder} text-xs font-bold`}>
                  {[
                    { key: 'all', label: `All (${dateScopedOrders.length})` },
                    {
                      key: 'processing',
                      label: `Processing (${dateScopedOrders.filter((o) => o.status === 'processing').length})`
                    },
                    {
                      key: 'dispatched',
                      label: `Dispatched (${dateScopedOrders.filter((o) => o.status === 'dispatched').length})`
                    },
                    {
                      key: 'delivered',
                      label: `Delivered (${dateScopedOrders.filter((o) => o.status === 'delivered').length})`
                    }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setOrderFilter(tab.key)}
                      className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                        orderFilter === tab.key
                          ? `${theme.accentBg} ${theme.accentText} font-black`
                          : theme.mutedText
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Filter Bar: Quick Presets + Custom Calendar From/To */}
              <div
                className={`${theme.cardBg} p-3 sm:p-4 rounded-2xl border ${theme.cardBorder} flex flex-col xl:flex-row xl:items-center justify-between gap-3`}
              >
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                  <span className={`inline-flex items-center gap-1.5 mr-1 ${theme.mutedText}`}>
                    <Calendar size={14} className={theme.accentSoftText} />
                    <span>Date Filter:</span>
                  </span>
                  {[
                    { key: 'all' as const, label: 'All Dates' },
                    { key: 'today' as const, label: `Today (${todayOrders.length})` },
                    { key: 'yesterday' as const, label: 'Yesterday' },
                    { key: '7days' as const, label: 'Last 7 Days' },
                    { key: '30days' as const, label: 'Last 30 Days' }
                  ].map((preset) => (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={() => {
                        setOrderDatePreset(preset.key);
                        setDateFrom('');
                        setDateTo('');
                      }}
                      className={`px-2.5 py-1.5 rounded-xl border transition-all cursor-pointer ${
                        orderDatePreset === preset.key
                          ? `${theme.accentSoftBg} ${theme.accentSoftText} ${theme.accentBorder} font-black`
                          : `${theme.cardMutedBg} ${theme.mutedText} ${theme.cardBorder}`
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[11px] font-bold ${theme.mutedText}`}>From</span>
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => {
                        setDateFrom(e.target.value);
                        setOrderDatePreset('custom');
                      }}
                      className={`px-2.5 py-1.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl text-xs font-semibold ${theme.inputText} focus:outline-none`}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[11px] font-bold ${theme.mutedText}`}>To</span>
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => {
                        setDateTo(e.target.value);
                        setOrderDatePreset('custom');
                      }}
                      className={`px-2.5 py-1.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl text-xs font-semibold ${theme.inputText} focus:outline-none`}
                    />
                  </div>
                  {(orderDatePreset !== 'all' || dateFrom || dateTo) && (
                    <button
                      type="button"
                      onClick={() => {
                        setOrderDatePreset('all');
                        setDateFrom('');
                        setDateTo('');
                      }}
                      className="px-2.5 py-1.5 rounded-xl bg-rose-500/10 text-rose-600 font-bold text-[11px] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                  <span
                    className={`ml-auto xl:ml-1 px-2.5 py-1 rounded-xl ${theme.cardMutedBg} border ${theme.cardBorder} text-[11px] font-bold ${theme.bodyText}`}
                  >
                    {filteredOrders.length} {filteredOrders.length === 1 ? 'order' : 'orders'} • ₹
                    {filteredRevenue.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Search + Batch Action Bar */}
              <div className="flex flex-col lg:flex-row gap-3">
                <div className="relative flex-1">
                  <Search size={16} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${theme.mutedText}`} />
                  <input
                    type="text"
                    placeholder="Search Order ID, Customer Name, Phone, or City..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2.5 ${theme.cardBg} border ${theme.inputBorder} rounded-2xl text-xs ${theme.inputText} focus:outline-none`}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {selectedOrderIds.length > 0 ? (
                    <>
                      <button
                        onClick={() => handleBulkOrderTransition(selectedOrderIds, 'dispatched')}
                        className={`px-3.5 py-2.5 ${theme.accentBg} ${theme.accentText} rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-sm`}
                      >
                        <Zap size={14} />
                        <span>Dispatch Selected ({selectedOrderIds.length})</span>
                      </button>
                      <button
                        onClick={() => handleBulkOrderTransition(selectedOrderIds, 'delivered')}
                        className="px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <CheckCircle2 size={14} />
                        <span>Mark Delivered ({selectedOrderIds.length})</span>
                      </button>
                    </>
                  ) : (
                    processingCount > 0 && (
                      <button
                        onClick={handleDispatchAllPending}
                        className={`px-3.5 py-2.5 ${theme.accentBg} ${theme.accentText} rounded-xl text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-sm`}
                      >
                        <Zap size={14} />
                        <span>Auto-Dispatch All Pending ({processingCount})</span>
                      </button>
                    )
                  )}

                  <button
                    onClick={handleExportOrdersCsv}
                    className={`px-3.5 py-2.5 ${theme.cardBg} border ${theme.cardBorder} ${theme.bodyText} rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer`}
                  >
                    <Download size={14} />
                    <span>CSV</span>
                  </button>
                </div>
              </div>

              {/* Orders Table */}
              <div className={`${theme.cardBg} rounded-3xl border ${theme.cardBorder} overflow-hidden ${theme.cardShadow}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className={`${theme.tableHeadBg} ${theme.mutedText} text-[10px] uppercase tracking-wider font-extrabold border-b ${theme.cardBorder}`}>
                      <tr>
                        <th className="py-3.5 px-3 w-9">
                          <button type="button" onClick={toggleSelectAllFiltered} className="cursor-pointer">
                            {filteredOrders.length > 0 &&
                            filteredOrders.every((o) => selectedOrderIds.includes(o.id)) ? (
                              <CheckSquare size={16} className={theme.accentSoftText} />
                            ) : (
                              <Square size={16} />
                            )}
                          </button>
                        </th>
                        <th className="py-3.5 px-4">Order ID &amp; Date</th>
                        <th className="py-3.5 px-4">Customer &amp; Phone</th>
                        <th className="py-3.5 px-4">Delivery Location</th>
                        <th className="py-3.5 px-4">Items Ordered</th>
                        <th className="py-3.5 px-4">Total</th>
                        <th className="py-3.5 px-4">Status &amp; AWB</th>
                        <th className="py-3.5 px-4 text-right">Quick Actions</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${theme.divider} ${theme.bodyText} font-medium`}>
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan={8} className={`py-12 text-center ${theme.mutedText}`}>
                            No orders found matching this filter.
                          </td>
                        </tr>
                      ) : (
                        filteredOrders.map((order) => {
                          const isSelected = selectedOrderIds.includes(order.id);
                          return (
                            <tr key={order.id} className="hover:bg-black/[0.02] transition-colors">
                              <td className="py-3.5 px-3">
                                <button
                                  type="button"
                                  onClick={() => toggleSelectOrder(order.id)}
                                  className="cursor-pointer"
                                >
                                  {isSelected ? (
                                    <CheckSquare size={16} className={theme.accentSoftText} />
                                  ) : (
                                    <Square size={16} className={theme.mutedText} />
                                  )}
                                </button>
                              </td>

                              <td className="py-3.5 px-4 font-mono">
                                <span className={`font-bold ${theme.accentSoftText}`}>{order.orderNumber}</span>
                                <span className={`block text-[10px] ${theme.mutedText}`}>{order.date}</span>
                              </td>

                              <td className="py-3.5 px-4">
                                <span className={`font-bold block ${theme.headingText}`}>
                                  {order.customerName || 'Customer'}
                                </span>
                                <span className={`text-[11px] ${theme.mutedText}`}>{order.phone || 'No phone'}</span>
                              </td>

                              <td className="py-3.5 px-4 max-w-xs">
                                <span className="text-[11px] block truncate">{order.address || 'Address on file'}</span>
                                <span className={`text-[10px] ${theme.mutedText}`}>
                                  {order.city || 'Jaipur'} {order.pincode ? `- ${order.pincode}` : ''}
                                </span>
                              </td>

                              <td className="py-3.5 px-4 max-w-sm">
                                <span className="text-[11px] line-clamp-2">{order.items}</span>
                              </td>

                              <td className={`py-3.5 px-4 font-heading font-black text-sm ${theme.headingText}`}>
                                ₹{Number(order.total).toLocaleString('en-IN')}
                              </td>

                              <td className="py-3.5 px-4">
                                <span
                                  className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold border ${STATUS_BADGE[order.status]}`}
                                >
                                  {order.statusText}
                                </span>
                                {editingAwbOrderId === order.id ? (
                                  <div className="mt-1.5 flex items-center gap-1">
                                    <input
                                      type="text"
                                      autoFocus
                                      value={inlineAwbValue}
                                      onChange={(e) => setInlineAwbValue(e.target.value)}
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                          e.preventDefault();
                                          handleSaveCustomAwb(order, inlineAwbValue, true);
                                        } else if (e.key === 'Escape') {
                                          setEditingAwbOrderId(null);
                                        }
                                      }}
                                      placeholder="Enter AWB..."
                                      className={`w-28 px-2 py-1 ${theme.inputBg} border ${theme.accentBorder} rounded-lg font-mono text-[10px] font-bold ${theme.accentSoftText} focus:outline-none`}
                                    />
                                    <button
                                      type="button"
                                      onClick={() => handleSaveCustomAwb(order, inlineAwbValue, true)}
                                      className={`p-1 rounded-lg ${theme.accentBg} ${theme.accentText} cursor-pointer`}
                                      title="Save Manual AWB"
                                    >
                                      <Check size={12} />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setEditingAwbOrderId(null)}
                                      className={`p-1 rounded-lg ${theme.cardMutedBg} ${theme.mutedText} cursor-pointer`}
                                      title="Cancel"
                                    >
                                      <X size={12} />
                                    </button>
                                  </div>
                                ) : (
                                  <div className="mt-1 space-y-1">
                                    {order.trackingNo && (
                                      <span className={`block text-[10px] font-mono ${theme.mutedText}`}>
                                        {order.courier ? `${order.courier.split(' ')[0]} • ` : ''}
                                        {order.trackingNo}
                                      </span>
                                    )}
                                    <div className="flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={() => setScannerOrder(order)}
                                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border ${theme.accentBorder} ${theme.accentSoftBg} ${theme.accentSoftText} text-[10px] font-bold cursor-pointer`}
                                        title="Scan AWB barcode with camera or USB scanner"
                                      >
                                        <ScanBarcode size={11} />
                                        <span>Scan</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setEditingAwbOrderId(order.id);
                                          setInlineAwbValue(order.trackingNo || '');
                                        }}
                                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border ${theme.cardBorder} ${theme.cardMutedBg} ${theme.bodyText} text-[10px] font-bold cursor-pointer`}
                                        title="Manually type or paste AWB number"
                                      >
                                        <Edit size={10} />
                                        <span>Manual AWB</span>
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </td>

                              <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                <div className="inline-flex items-center gap-1.5">
                                  {order.status === 'processing' && (
                                    <button
                                      onClick={() => handleQuickOrderTransition(order, 'dispatched')}
                                      className={`px-2.5 py-1.5 ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentText} rounded-xl font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer`}
                                      title="Auto-assign courier & mark Dispatched"
                                    >
                                      <Zap size={12} />
                                      <span>Dispatch</span>
                                    </button>
                                  )}
                                  {order.status === 'dispatched' && (
                                    <button
                                      onClick={() => handleQuickOrderTransition(order, 'delivered')}
                                      className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                                      title="Mark as Delivered"
                                    >
                                      <CheckCircle2 size={12} />
                                      <span>Delivered</span>
                                    </button>
                                  )}
                                  <button
                                    onClick={() => setSlipOrder(order)}
                                    className={`p-2 ${theme.cardMutedBg} border ${theme.cardBorder} ${theme.bodyText} rounded-xl cursor-pointer`}
                                    title="Print Packing Slip"
                                  >
                                    <Printer size={13} />
                                  </button>
                                  <button
                                    onClick={() => handleSendWhatsAppUpdate(order)}
                                    className="p-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-600 rounded-xl cursor-pointer"
                                    title="Send WhatsApp Update"
                                  >
                                    <WhatsAppIcon size={14} />
                                  </button>
                                  <button
                                    onClick={() => handleOpenOrderModal(order)}
                                    className={`px-2.5 py-1.5 ${theme.accentSoftBg} ${theme.accentSoftText} border ${theme.accentBorder} rounded-xl font-bold text-[11px] cursor-pointer`}
                                  >
                                    Edit
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 3: AUTOMATION & WORKFLOW RULES */}
          {/* ========================================================================= */}
          {activeTab === 'automation' && (
            <div className="space-y-6">
              <div>
                <h2 className={`font-heading font-black text-2xl ${theme.headingText}`}>
                  Simple Store Automation Hub
                </h2>
                <p className={`text-xs ${theme.mutedText}`}>
                  Turn manual order &amp; dispatch steps into automatic workflows.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Automation Switches */}
                <div className={`${theme.cardBg} rounded-3xl p-6 border ${theme.cardBorder} ${theme.cardShadow} space-y-4`}>
                  <h3 className={`font-heading font-extrabold text-sm flex items-center gap-2 ${theme.headingText}`}>
                    <Zap size={16} className={theme.accentSoftText} />
                    <span>Active Automation Rules</span>
                  </h3>

                  {[
                    {
                      key: 'autoAssignCourierByCity' as const,
                      title: 'Auto-Assign Courier & AWB Number',
                      desc: 'Automatically selects BlueDart (Metros) or Delhivery (Other cities) and generates a tracking AWB when an order is placed or dispatched.'
                    },
                    {
                      key: 'autoConfirmOnlineOrders' as const,
                      title: 'Auto-Confirm Online UPI Orders',
                      desc: 'Immediately marks online prepaid checkout orders as "Auto-Confirmed • Ready to Pack".'
                    },
                    {
                      key: 'autoRefreshOrders' as const,
                      title: 'Live Auto-Sync Every 10 Seconds',
                      desc: 'Automatically checks for new storefront orders and updates this dashboard without clicking Refresh.'
                    },
                    {
                      key: 'autoSendWhatsAppOnDispatch' as const,
                      title: 'Auto-Open WhatsApp Alert on Dispatch',
                      desc: 'Automatically opens pre-filled WhatsApp tracking message when you mark an order Dispatched or Delivered.'
                    }
                  ].map((rule) => {
                    const enabled = automationRules[rule.key];
                    return (
                      <div
                        key={rule.key}
                        className={`p-4 rounded-2xl ${theme.cardMutedBg} border ${theme.cardBorder} flex items-start justify-between gap-4`}
                      >
                        <div>
                          <h4 className={`font-bold text-xs ${theme.headingText}`}>{rule.title}</h4>
                          <p className={`text-[11px] mt-1 leading-relaxed ${theme.mutedText}`}>{rule.desc}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleToggleRule(rule.key, rule.title)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-black transition-all cursor-pointer shrink-0 ${
                            enabled
                              ? `${theme.accentBg} ${theme.accentText}`
                              : `bg-gray-300/60 text-gray-700`
                          }`}
                        >
                          {enabled ? 'ON' : 'OFF'}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* 1-Click Batch Actions + Activity Log */}
                <div className="space-y-6">
                  <div className={`${theme.cardBg} rounded-3xl p-6 border ${theme.cardBorder} ${theme.cardShadow} space-y-3`}>
                    <h3 className={`font-heading font-extrabold text-sm ${theme.headingText}`}>
                      1-Click Batch Automations
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <button
                        onClick={handleDispatchAllPending}
                        className={`py-3 px-4 rounded-2xl ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentText} font-black flex items-center justify-center gap-2 cursor-pointer`}
                      >
                        <Zap size={15} />
                        <span>Dispatch All Pending ({processingCount})</span>
                      </button>

                      <button
                        onClick={handleCopyCourierManifest}
                        className={`py-3 px-4 rounded-2xl ${theme.cardMutedBg} border ${theme.cardBorder} ${theme.headingText} font-bold flex items-center justify-center gap-2 cursor-pointer`}
                      >
                        <Copy size={15} />
                        <span>Copy Courier Manifest</span>
                      </button>

                      <button
                        onClick={handleExportOrdersCsv}
                        className={`py-3 px-4 rounded-2xl ${theme.cardMutedBg} border ${theme.cardBorder} ${theme.headingText} font-bold flex items-center justify-center gap-2 cursor-pointer`}
                      >
                        <Download size={15} />
                        <span>Export All Orders CSV</span>
                      </button>

                      <button
                        onClick={handleMarkAllInStock}
                        className={`py-3 px-4 rounded-2xl ${theme.cardMutedBg} border ${theme.cardBorder} ${theme.headingText} font-bold flex items-center justify-center gap-2 cursor-pointer`}
                      >
                        <CheckCircle2 size={15} />
                        <span>Mark All Products In Stock</span>
                      </button>
                    </div>
                  </div>

                  <div className={`${theme.cardBg} rounded-3xl p-6 border ${theme.cardBorder} ${theme.cardShadow}`}>
                    <h3 className={`font-heading font-extrabold text-sm mb-3 flex items-center gap-2 ${theme.headingText}`}>
                      <Activity size={16} className={theme.accentSoftText} />
                      <span>Automation Activity Log</span>
                    </h3>
                    {automationLogs.length === 0 ? (
                      <p className={`text-xs ${theme.mutedText}`}>No automated actions recorded yet.</p>
                    ) : (
                      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                        {automationLogs.map((log) => (
                          <div
                            key={log.id}
                            className={`p-3 rounded-2xl ${theme.cardMutedBg} border ${theme.cardBorder} text-xs flex items-start justify-between gap-3`}
                          >
                            <div>
                              <span className={`font-bold block ${theme.headingText}`}>{log.action}</span>
                              <span className={`text-[11px] ${theme.mutedText}`}>{log.detail}</span>
                            </div>
                            <span className={`text-[10px] font-mono shrink-0 ${theme.mutedText}`}>
                              {log.timestamp}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 4: PRODUCTS & INVENTORY */}
          {/* ========================================================================= */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div
                className={`flex flex-col md:flex-row md:items-center justify-between gap-4 ${theme.cardBg} p-5 sm:p-6 rounded-3xl border ${theme.cardBorder} ${theme.cardShadow}`}
              >
                <div>
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${theme.accentSoftBg} border ${theme.accentBorder} ${theme.accentSoftText} text-xs font-bold mb-1.5`}>
                    <Sparkles size={13} />
                    <span>Live Storefront Pricing Engine</span>
                  </div>
                  <h2 className={`font-heading font-black text-2xl ${theme.headingText}`}>
                    Products &amp; Price Control Suite
                  </h2>
                  <p className={`text-xs mt-0.5 max-w-xl ${theme.mutedText}`}>
                    Adjust selling prices, discounts, stock status, or publish new products live.
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleMarkAllInStock}
                    className={`px-3.5 py-2.5 rounded-xl border ${theme.cardBorder} ${theme.cardMutedBg} ${theme.bodyText} text-xs font-bold flex items-center gap-1.5 cursor-pointer`}
                  >
                    <CheckCircle2 size={14} />
                    <span>All In Stock</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRestoreDefaultProducts}
                    className={`px-3.5 py-2.5 rounded-xl border ${theme.cardBorder} ${theme.cardMutedBg} ${theme.bodyText} text-xs font-bold flex items-center gap-1.5 cursor-pointer`}
                  >
                    <RotateCcw size={14} />
                    <span>Reset Defaults</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddProductModalOpen(true)}
                    className={`px-4 py-2.5 rounded-xl ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentText} text-xs font-black flex items-center gap-2 shadow-md cursor-pointer`}
                  >
                    <PlusCircle size={16} />
                    <span>Add New Product</span>
                  </button>
                </div>
              </div>

              {/* Search & Category Filter */}
              <div className={`flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 ${theme.cardBg} p-3 rounded-2xl border ${theme.cardBorder}`}>
                <div className="relative flex-1">
                  <Search size={15} className={`absolute left-3 top-1/2 -translate-y-1/2 ${theme.mutedText}`} />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search product by name, size or category..."
                    className={`w-full pl-9 pr-3 py-2 ${theme.inputBg} border ${theme.inputBorder} rounded-xl text-xs ${theme.inputText} focus:outline-none`}
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  {[
                    { id: 'all', label: `All (${storeProducts.length})` },
                    { id: 'ghee', label: 'Desi Ghee' },
                    { id: 'oils', label: 'Wood-Pressed Oils' },
                    { id: 'combos', label: 'Combos' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setProductCategoryFilter(tab.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        productCategoryFilter === tab.id
                          ? `${theme.accentBg} ${theme.accentText} font-black`
                          : theme.mutedText
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {displayedProducts.map((product) => {
                  const currentStock = productStocks[product.id] || 'in_stock';
                  return (
                    <div
                      key={product.id}
                      className={`${theme.cardBg} rounded-3xl p-5 border ${theme.cardBorder} flex flex-col justify-between ${theme.cardShadow}`}
                    >
                      <div>
                        <div className={`flex items-start justify-between gap-3 mb-4 pb-3 border-b ${theme.cardBorder}`}>
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              loading="lazy"
                              decoding="async"
                              className={`w-16 h-16 rounded-2xl object-cover shrink-0 border ${theme.cardBorder}`}
                            />
                            <div>
                              <span className={`text-[10px] font-extrabold uppercase tracking-wider ${theme.accentSoftBg} ${theme.accentSoftText} px-2 py-0.5 rounded-md border ${theme.accentBorder}`}>
                                {product.category || 'Vedic Organic'}
                              </span>
                              <h4 className={`font-heading font-black text-base leading-snug mt-1 ${theme.headingText}`}>
                                {product.name}
                              </h4>
                              <span className="text-xs font-bold text-emerald-600 block mt-0.5">
                                Base Store Price: ₹{product.price}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleOpenEditProduct(product)}
                              className={`p-2 rounded-xl ${theme.cardMutedBg} border ${theme.cardBorder} ${theme.bodyText} cursor-pointer`}
                              title="Edit Product"
                            >
                              <Edit size={15} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(product.id, product.name)}
                              className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 border border-rose-500/20 cursor-pointer"
                              title="Delete Product"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2.5 mb-4">
                          {product.variants.map((v, vIdx) => {
                            const original = v.originalPrice || v.price;
                            const discountPct =
                              original > v.price ? Math.round(((original - v.price) / original) * 100) : 0;
                            return (
                              <div
                                key={v.id || vIdx}
                                className={`${theme.cardMutedBg} rounded-2xl p-3 border ${theme.cardBorder} space-y-2`}
                              >
                                <div className="flex items-center justify-between flex-wrap gap-1">
                                  <span className={`font-extrabold text-xs ${theme.headingText}`}>{v.size}</span>
                                  {discountPct > 0 && (
                                    <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                                      {v.saveText || `${discountPct}% OFF`}
                                    </span>
                                  )}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  <div className={`flex items-center ${theme.inputBg} rounded-xl p-1 border ${theme.inputBorder}`}>
                                    <button
                                      type="button"
                                      onClick={() => handleQuickPriceStep(product.id, vIdx, -50)}
                                      className="w-8 h-8 rounded-lg bg-rose-500/15 text-rose-600 font-black text-xs cursor-pointer shrink-0"
                                    >
                                      -50
                                    </button>
                                    <div className="flex-1 flex items-center justify-center px-1">
                                      <span className={`text-xs mr-0.5 font-bold ${theme.mutedText}`}>₹</span>
                                      <input
                                        type="number"
                                        value={v.price}
                                        onChange={(e) => handleDirectPriceChange(product.id, vIdx, Number(e.target.value))}
                                        className={`w-16 bg-transparent text-center font-black text-sm focus:outline-none ${theme.accentSoftText}`}
                                      />
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => handleQuickPriceStep(product.id, vIdx, 50)}
                                      className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-700 font-black text-xs cursor-pointer shrink-0"
                                    >
                                      +50
                                    </button>
                                  </div>

                                  <div className={`flex items-center justify-between ${theme.inputBg} rounded-xl px-2.5 py-1 border ${theme.inputBorder} text-xs gap-1.5`}>
                                    <div className={`flex items-center gap-1 text-[11px] ${theme.mutedText}`}>
                                      <span className="font-semibold">MRP: ₹</span>
                                      <input
                                        type="number"
                                        value={v.originalPrice || v.price}
                                        onChange={(e) => handleDirectMRPChange(product.id, vIdx, Number(e.target.value))}
                                        className={`w-14 bg-transparent font-bold text-xs text-center border-b ${theme.inputBorder} ${theme.inputText} focus:outline-none`}
                                      />
                                    </div>
                                    <div className="flex items-center gap-1 pl-2">
                                      <span className={`text-[10px] font-bold ${theme.accentSoftText}`}>Disc:</span>
                                      <input
                                        type="number"
                                        min={0}
                                        max={99}
                                        value={discountPct || 0}
                                        onChange={(e) => handleCustomDiscountChange(product.id, vIdx, Number(e.target.value))}
                                        className={`w-9 ${theme.cardBg} border ${theme.accentBorder} rounded-lg font-black text-xs text-center ${theme.accentSoftText}`}
                                      />
                                      <span className={`font-black text-[10px] ${theme.accentSoftText}`}>%</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className={`pt-3 border-t ${theme.cardBorder} space-y-2.5`}>
                        {/* Per-product Payment Options */}
                        <div>
                          <span className={`text-[10px] font-bold uppercase tracking-wider block mb-1.5 ${theme.mutedText}`}>
                            Payment Modes Allowed (Product &amp; Checkout):
                          </span>
                          <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold">
                            {(() => {
                              const cod = product.paymentOptions?.cod ?? true;
                              const activeMode = cod ? 'both' : 'online';
                              return [
                                { key: 'both' as const, label: 'COD + Online', active: 'bg-emerald-100 text-emerald-800 border-emerald-400' },
                                { key: 'online' as const, label: 'Online Only', active: 'bg-sky-100 text-sky-800 border-sky-400' }
                              ].map((pm) => (
                                <button
                                  key={pm.key}
                                  type="button"
                                  onClick={() => toggleProductPaymentMode(product.id, pm.key)}
                                  className={`py-1.5 rounded-xl border text-center cursor-pointer ${
                                    activeMode === pm.key
                                      ? `${pm.active} font-black`
                                      : `${theme.mutedText} ${theme.cardBorder}`
                                  }`}
                                >
                                  {pm.label}
                                </button>
                              ));
                            })()}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-1.5 text-[10px] font-bold">
                          {[
                            { key: 'in_stock' as const, label: 'In Stock', active: 'bg-emerald-100 text-emerald-800 border-emerald-400' },
                            { key: 'low_stock' as const, label: 'Low Stock', active: 'bg-amber-100 text-amber-800 border-amber-400' },
                            { key: 'out_of_stock' as const, label: 'Out of Stock', active: 'bg-rose-100 text-rose-800 border-rose-400' }
                          ].map((st) => (
                            <button
                              key={st.key}
                              type="button"
                              onClick={() => toggleStock(product.id, st.key)}
                              className={`py-1.5 rounded-xl border text-center cursor-pointer ${
                                currentStock === st.key
                                  ? `${st.active} font-black`
                                  : `${theme.mutedText} ${theme.cardBorder}`
                              }`}
                            >
                              {st.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 5: COUPONS & DISCOUNTS */}
          {/* ========================================================================= */}
          {activeTab === 'coupons' && (
            <div className="space-y-6">
              <div>
                <h2 className={`font-heading font-black text-2xl ${theme.headingText}`}>
                  Promotional Coupons &amp; Offers
                </h2>
                <p className={`text-xs ${theme.mutedText}`}>
                  All active coupons created here automatically work in Cart &amp; Checkout.
                </p>
              </div>

              <div className={`${theme.cardBg} rounded-3xl p-6 border ${theme.cardBorder} ${theme.cardShadow} max-w-xl`}>
                <h3 className={`font-heading font-bold text-sm mb-3 flex items-center gap-2 ${theme.headingText}`}>
                  <Plus size={16} className={theme.accentSoftText} />
                  <span>Create New Promo Coupon</span>
                </h3>

                <form onSubmit={handleAddCoupon} className="space-y-4 text-xs">
                  <div>
                    <label className={`block text-[11px] font-bold mb-1 ${theme.mutedText}`}>Coupon Code</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. FESTIVE20"
                      value={newCouponCode}
                      onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                      className={`w-full px-3.5 py-2 ${theme.inputBg} border ${theme.inputBorder} rounded-xl uppercase font-mono font-bold ${theme.accentSoftText} focus:outline-none`}
                    />
                  </div>
                  <div>
                    <label className={`block text-[11px] font-bold mb-1 ${theme.mutedText}`}>
                      Discount Percentage (%)
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={70}
                      value={newCouponPercent}
                      onChange={(e) => setNewCouponPercent(Number(e.target.value))}
                      className={`w-full px-3.5 py-2 ${theme.inputBg} border ${theme.inputBorder} rounded-xl font-bold ${theme.inputText} focus:outline-none`}
                    />
                  </div>
                  <button
                    type="submit"
                    className={`w-full py-2.5 ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentText} font-black rounded-xl text-xs cursor-pointer`}
                  >
                    Publish Coupon Code Live
                  </button>
                </form>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {coupons.map((coupon) => (
                  <div
                    key={coupon.id}
                    className={`${theme.cardBg} rounded-3xl p-5 border ${theme.cardBorder} flex flex-col justify-between ${theme.cardShadow}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-3 py-1 rounded-lg ${theme.accentSoftBg} ${theme.accentSoftText} font-mono font-black text-sm tracking-wider`}>
                          {coupon.code}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleCouponActive(coupon.id)}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${
                              coupon.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'
                            }`}
                          >
                            {coupon.isActive ? 'Active ✓' : 'Disabled'}
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteCoupon(coupon.id, coupon.code)}
                            className="p-1 rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                            title="Delete Coupon"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                      <p className={`text-xs font-medium mt-2 ${theme.bodyText}`}>{coupon.description}</p>
                    </div>

                    <div className={`mt-4 pt-3 border-t ${theme.cardBorder} text-[11px] ${theme.mutedText} flex justify-between`}>
                      <span>Discount Rate:</span>
                      <strong className={theme.headingText}>{coupon.discountPercent}% OFF</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 6: EDITABLE STORE CONFIGURATION */}
          {/* ========================================================================= */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h2 className={`font-heading font-black text-2xl ${theme.headingText}`}>
                  Store Operations &amp; Live Settings
                </h2>
                <p className={`text-xs ${theme.mutedText}`}>
                  Changes saved here automatically update Checkout shipping rules, WhatsApp endpoint, and Admin PIN.
                </p>
              </div>

              <form
                onSubmit={handleSaveConfig}
                className={`${theme.cardBg} rounded-3xl p-6 border ${theme.cardBorder} space-y-4 text-xs ${theme.cardShadow}`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`text-[11px] font-bold block mb-1 ${theme.mutedText}`}>
                      Store WhatsApp Helpline (with country code, digits only)
                    </label>
                    <input
                      type="text"
                      value={storeConfig.whatsappNumber}
                      onChange={(e) => setStoreConfig({ ...storeConfig, whatsappNumber: e.target.value })}
                      className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} font-semibold`}
                    />
                  </div>
                  <div>
                    <label className={`text-[11px] font-bold block mb-1 ${theme.mutedText}`}>
                      Owner Gmail / Recovery Email (Admin OTP &amp; Reset Link)
                    </label>
                    <input
                      type="email"
                      value={storeConfig.ownerEmail}
                      onChange={(e) => setStoreConfig({ ...storeConfig, ownerEmail: e.target.value })}
                      placeholder="owner@gmail.com"
                      className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} font-semibold`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`text-[11px] font-bold block mb-1 ${theme.mutedText}`}>
                      Free Express Shipping Threshold (₹)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={storeConfig.freeShippingThreshold}
                      onChange={(e) =>
                        setStoreConfig({ ...storeConfig, freeShippingThreshold: Number(e.target.value) })
                      }
                      className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} font-semibold`}
                    />
                  </div>
                  <div>
                    <label className={`text-[11px] font-bold block mb-1 ${theme.mutedText}`}>
                      Standard Shipping Fee Below Threshold (₹)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={storeConfig.shippingFee}
                      onChange={(e) => setStoreConfig({ ...storeConfig, shippingFee: Number(e.target.value) })}
                      className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} font-semibold`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`text-[11px] font-bold block mb-1 ${theme.mutedText}`}>
                      Default Courier Partner
                    </label>
                    <select
                      value={storeConfig.defaultCourier}
                      onChange={(e) => setStoreConfig({ ...storeConfig, defaultCourier: e.target.value })}
                      className={`w-full px-3.5 py-2.5 ${theme.selectBg} border ${theme.inputBorder} rounded-xl font-semibold`}
                    >
                      <option value="BlueDart Express Air">BlueDart Express Air</option>
                      <option value="Delhivery Express">Delhivery Express</option>
                      <option value="DTDC Air Priority">DTDC Air Priority</option>
                    </select>
                  </div>

                  <div>
                    <label className={`text-[11px] font-bold block mb-1 ${theme.mutedText}`}>
                      Admin Master PIN (4 digits)
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      value={storeConfig.adminPin}
                      onChange={(e) =>
                        setStoreConfig({ ...storeConfig, adminPin: e.target.value.replace(/\D/g, '') })
                      }
                      className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} font-mono font-bold`}
                    />
                  </div>
                </div>

                {/* Payment Gateway Configuration */}
                <div className={`pt-4 border-t ${theme.cardBorder} space-y-3`}>
                  <h3 className={`font-heading font-extrabold text-sm ${theme.headingText}`}>
                    Payment Gateway Configuration
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`text-[11px] font-bold block mb-1 ${theme.mutedText}`}>
                        Gateway Provider
                      </label>
                      <select
                        value={storeConfig.paymentGateway.provider}
                        onChange={(e) =>
                          setStoreConfig({
                            ...storeConfig,
                            paymentGateway: {
                              ...storeConfig.paymentGateway,
                              provider: e.target.value as 'upi_gateway' | 'razorpay'
                            }
                          })
                        }
                        className={`w-full px-3.5 py-2.5 ${theme.selectBg} border ${theme.inputBorder} rounded-xl font-semibold`}
                      >
                        <option value="upi_gateway">Built-in UPI / Card / Netbanking Gateway</option>
                        <option value="razorpay">Razorpay Live / Test Checkout</option>
                      </select>
                    </div>

                    <div>
                      <label className={`text-[11px] font-bold block mb-1 ${theme.mutedText}`}>
                        Merchant UPI ID (For UPI Payments)
                      </label>
                      <input
                        type="text"
                        value={storeConfig.paymentGateway.merchantUpiId}
                        onChange={(e) =>
                          setStoreConfig({
                            ...storeConfig,
                            paymentGateway: {
                              ...storeConfig.paymentGateway,
                              merchantUpiId: e.target.value
                            }
                          })
                        }
                        placeholder="bsnutri@upi"
                        className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} font-mono font-semibold`}
                      />
                    </div>
                  </div>

                  {storeConfig.paymentGateway.provider === 'razorpay' && (
                    <div>
                      <label className={`text-[11px] font-bold block mb-1 ${theme.mutedText}`}>
                        Razorpay Key ID (e.g. rzp_test_... or rzp_live_...)
                      </label>
                      <input
                        type="text"
                        value={storeConfig.paymentGateway.razorpayKeyId}
                        onChange={(e) =>
                          setStoreConfig({
                            ...storeConfig,
                            paymentGateway: {
                              ...storeConfig.paymentGateway,
                              razorpayKeyId: e.target.value.trim()
                            }
                          })
                        }
                        placeholder="rzp_test_xxxxxxxxxxxxx"
                        className={`w-full px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.inputText} font-mono font-semibold`}
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setStoreConfig({
                          ...storeConfig,
                          paymentGateway: {
                            ...storeConfig.paymentGateway,
                            enableCodGlobally: !storeConfig.paymentGateway.enableCodGlobally
                          }
                        })
                      }
                      className={`p-3 rounded-xl border text-left flex items-center justify-between cursor-pointer ${
                        storeConfig.paymentGateway.enableCodGlobally
                          ? 'bg-amber-500/15 border-amber-500/40 text-amber-800'
                          : `${theme.cardMutedBg} ${theme.cardBorder} ${theme.mutedText}`
                      }`}
                    >
                      <span className="font-bold">Store-Wide Cash on Delivery</span>
                      <span className="font-black">
                        {storeConfig.paymentGateway.enableCodGlobally ? 'ENABLED' : 'DISABLED'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setStoreConfig({
                          ...storeConfig,
                          paymentGateway: {
                            ...storeConfig.paymentGateway,
                            enableOnlineGlobally: !storeConfig.paymentGateway.enableOnlineGlobally
                          }
                        })
                      }
                      className={`p-3 rounded-xl border text-left flex items-center justify-between cursor-pointer ${
                        storeConfig.paymentGateway.enableOnlineGlobally
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700'
                          : `${theme.cardMutedBg} ${theme.cardBorder} ${theme.mutedText}`
                      }`}
                    >
                      <span className="font-bold">Store-Wide Online Gateway</span>
                      <span className="font-black">
                        {storeConfig.paymentGateway.enableOnlineGlobally ? 'ENABLED' : 'DISABLED'}
                      </span>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className={`w-full py-3 ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentText} font-black rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer`}
                >
                  <Save size={15} />
                  <span>Save Configuration &amp; Sync Storefront</span>
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* ORDER INSPECTION & STATUS UPDATE MODAL */}
      {isOrderModalOpen && selectedOrder && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/65">
          <div
            className={`relative w-full max-w-lg ${theme.modalBg} rounded-3xl border ${theme.cardBorder} p-6 sm:p-7 shadow-2xl max-h-[90vh] overflow-y-auto`}
          >
            <div className={`flex items-center justify-between pb-4 border-b ${theme.cardBorder} mb-4`}>
              <div>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${theme.accentSoftText}`}>
                  Order Management
                </span>
                <h3 className={`font-heading font-black text-lg ${theme.headingText}`}>
                  Order #{selectedOrder.orderNumber}
                </h3>
              </div>
              <button
                onClick={() => setIsOrderModalOpen(false)}
                className={`p-1.5 rounded-full ${theme.cardMutedBg} ${theme.mutedText} cursor-pointer`}
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className={`p-3.5 ${theme.cardMutedBg} rounded-2xl border ${theme.cardBorder} space-y-1.5`}>
                <div className="flex justify-between">
                  <span className={theme.mutedText}>Customer:</span>
                  <strong className={theme.headingText}>{selectedOrder.customerName || 'Customer'}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={theme.mutedText}>Phone:</span>
                  <strong className={theme.headingText}>{selectedOrder.phone || 'No phone'}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={theme.mutedText}>Address:</span>
                  <strong className={`${theme.headingText} text-right max-w-xs truncate`}>
                    {selectedOrder.address}, {selectedOrder.city} - {selectedOrder.pincode}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className={theme.mutedText}>Items:</span>
                  <strong className={`${theme.accentSoftText} text-right max-w-xs`}>{selectedOrder.items}</strong>
                </div>
                <div className={`flex justify-between pt-1 border-t ${theme.cardBorder} font-bold text-sm`}>
                  <span>Total:</span>
                  <span className={theme.accentSoftText}>
                    ₹{Number(selectedOrder.total).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div>
                <label className={`block text-[11px] font-bold mb-1.5 ${theme.mutedText}`}>
                  Fulfillment Status
                </label>
                <select
                  value={modalStatus}
                  onChange={(e) => setModalStatus(e.target.value as OrderItem['status'])}
                  className={`w-full px-3.5 py-2.5 ${theme.selectBg} border ${theme.inputBorder} rounded-xl font-bold`}
                >
                  <option value="processing">Processing (Packing)</option>
                  <option value="dispatched">Dispatched (Handed to Courier)</option>
                  <option value="delivered">Delivered (Customer Received)</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className={`block text-[11px] font-bold mb-1.5 ${theme.mutedText}`}>
                  Courier Partner
                </label>
                <select
                  value={modalCourier}
                  onChange={(e) => setModalCourier(e.target.value)}
                  className={`w-full px-3.5 py-2.5 ${theme.selectBg} border ${theme.inputBorder} rounded-xl font-bold`}
                >
                  <option value="BlueDart Express Air">BlueDart Express Air</option>
                  <option value="Delhivery Express">Delhivery Express</option>
                  <option value="DTDC Air Priority">DTDC Air Priority</option>
                </select>
              </div>

              <div>
                <label className={`block text-[11px] font-bold mb-1.5 ${theme.mutedText}`}>
                  AWB / Tracking Number (Manual or Scan)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={modalTracking}
                    onChange={(e) => setModalTracking(e.target.value)}
                    placeholder="Type AWB manually or click Scan..."
                    className={`flex-1 px-3.5 py-2.5 ${theme.inputBg} border ${theme.inputBorder} rounded-xl ${theme.accentSoftText} font-mono font-bold`}
                  />
                  <button
                    type="button"
                    onClick={() => setScannerOrder(selectedOrder)}
                    className={`px-3.5 py-2.5 ${theme.accentSoftBg} border ${theme.accentBorder} ${theme.accentSoftText} rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer shrink-0`}
                  >
                    <ScanBarcode size={15} />
                    <span>Scan</span>
                  </button>
                </div>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleSendWhatsAppUpdate(selectedOrder)}
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <WhatsAppIcon size={16} />
                  <span>WhatsApp Alert</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveOrderStatus}
                  className={`flex-1 py-3 ${theme.accentBg} ${theme.accentHoverBg} ${theme.accentText} font-black rounded-xl text-xs cursor-pointer`}
                >
                  Save &amp; Update
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRINTABLE PACKING SLIP MODAL */}
      {slipOrder && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/65">
          <div className="bg-white text-gray-900 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-200 space-y-4 text-xs">
            <div className="flex items-start justify-between border-b border-gray-200 pb-3">
              <div>
                <h3 className="font-heading font-black text-base text-[#00584B]">BS NUTRI WELLNESS</h3>
                <p className="text-[11px] text-gray-500">Packing Slip &amp; Dispatch Label</p>
              </div>
              <button onClick={() => setSlipOrder(null)} className="text-gray-400 hover:text-gray-700 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-1.5 bg-gray-50 p-3.5 rounded-2xl border border-gray-200">
              <div className="flex justify-between">
                <span className="text-gray-500">Order ID:</span>
                <strong className="font-mono">{slipOrder.orderNumber}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date:</span>
                <strong>{slipOrder.date}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Courier / AWB:</span>
                <strong className="font-mono">{slipOrder.courier} • {slipOrder.trackingNo}</strong>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Ship To</span>
              <p className="font-bold text-sm">{slipOrder.customerName}</p>
              <p className="text-gray-700">{slipOrder.address}</p>
              <p className="text-gray-700">
                {slipOrder.city} {slipOrder.pincode ? `- ${slipOrder.pincode}` : ''}
              </p>
              <p className="text-gray-600 mt-0.5">Phone: {slipOrder.phone}</p>
            </div>

            <div className="border-t border-b border-gray-200 py-3">
              <span className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Items</span>
              <p className="font-semibold text-gray-900">{slipOrder.items}</p>
            </div>

            <div className="flex justify-between items-center text-sm font-black">
              <span>Total Payable ({slipOrder.paymentMethod || 'Prepaid'}):</span>
              <span className="text-[#00584B]">₹{Number(slipOrder.total).toLocaleString('en-IN')}</span>
            </div>

            <div className="flex gap-2 pt-2 print:hidden">
              <button
                type="button"
                onClick={() => setSlipOrder(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-300 font-bold text-gray-700 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-xl bg-[#00584B] text-white font-black flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer size={14} />
                <span>Print Slip</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <BarcodeScannerModal
        isOpen={Boolean(scannerOrder)}
        theme={theme}
        orderNumber={scannerOrder?.orderNumber || ''}
        initialValue={scannerOrder?.trackingNo || ''}
        onDetected={(awb, markDispatched) => {
          if (scannerOrder) {
            handleSaveCustomAwb(scannerOrder, awb, markDispatched);
          }
        }}
        onClose={() => setScannerOrder(null)}
      />

      {/* PRODUCT MODALS */}
      <EditProductModal
        isOpen={isEditProductModalOpen}
        theme={theme}
        product={editingProduct}
        onChange={setEditingProduct}
        onClose={() => setIsEditProductModalOpen(false)}
        onSubmit={handleSaveEditedProduct}
        onUploadFile={handleImageFileUpload}
      />

      <AddProductModal
        isOpen={isAddProductModalOpen}
        theme={theme}
        form={newProductForm}
        onChange={setNewProductForm}
        onApplyTemplate={handleApplyAddProductTemplate}
        onClose={() => setIsAddProductModalOpen(false)}
        onSubmit={handleCreateProduct}
        onUploadFile={handleImageFileUpload}
      />
    </div>
  );
};
