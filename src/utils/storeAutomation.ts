import { OrderItem, CouponItem } from '../services/api';
import { Product } from '../types';

export interface PaymentGatewayConfig {
  provider: 'upi_gateway' | 'razorpay';
  razorpayKeyId: string;
  merchantUpiId: string;
  merchantName: string;
  enableCodGlobally: boolean;
  enableOnlineGlobally: boolean;
}

export interface StoreConfig {
  whatsappNumber: string;
  ownerEmail: string;
  freeShippingThreshold: number;
  shippingFee: number;
  defaultCourier: string;
  adminPin: string;
  paymentGateway: PaymentGatewayConfig;
}

export interface AutomationRules {
  autoConfirmOnlineOrders: boolean;
  autoAssignCourierByCity: boolean;
  autoSendWhatsAppOnDispatch: boolean;
  autoRefreshOrders: boolean;
}

export interface AutomationLogEntry {
  id: string;
  timestamp: string;
  action: string;
  detail: string;
  type: 'order' | 'courier' | 'coupon' | 'stock' | 'system';
}

export const STORE_CONFIG_KEY = 'bs_nutri_store_config';
export const AUTOMATION_RULES_KEY = 'bs_nutri_automation_rules';
export const AUTOMATION_LOGS_KEY = 'bs_nutri_automation_logs';
export const ORDERS_STORAGE_KEY = 'bs_nutri_orders';
export const COUPONS_STORAGE_KEY = 'bs_nutri_coupons';
export const DASHBOARD_THEME_KEY = 'bs_nutri_dashboard_theme';

export const DEFAULT_RAZORPAY_KEY_ID =
  (import.meta.env?.VITE_RAZORPAY_KEY_ID || 'rzp_live_UBT3pyWV1BtqM0').trim();

export const DEFAULT_PAYMENT_GATEWAY: PaymentGatewayConfig = {
  provider: 'razorpay',
  razorpayKeyId: DEFAULT_RAZORPAY_KEY_ID,
  merchantUpiId: 'bsnutri@upi',
  merchantName: 'BS Nutri Wellness',
  enableCodGlobally: true,
  enableOnlineGlobally: true
};

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  whatsappNumber: '919079315049',
  ownerEmail: 'info@bsnutri.in',
  freeShippingThreshold: 999,
  shippingFee: 70,
  defaultCourier: 'BlueDart Express Air',
  adminPin: '7788',
  paymentGateway: DEFAULT_PAYMENT_GATEWAY
};

export const DEFAULT_AUTOMATION_RULES: AutomationRules = {
  autoConfirmOnlineOrders: true,
  autoAssignCourierByCity: true,
  autoSendWhatsAppOnDispatch: false,
  autoRefreshOrders: true
};

export const DEFAULT_COUPONS: CouponItem[] = [
  {
    id: 'c1',
    code: 'PURE10',
    discountPercent: 10,
    description: '10% Flat discount on Vedic Ghee & Lakdi Ghani Oils',
    isActive: true
  },
  {
    id: 'c2',
    code: 'BS100',
    discountPercent: 8,
    description: 'Special festive launch discount',
    isActive: true
  },
  {
    id: 'c3',
    code: 'WELCOME5',
    discountPercent: 5,
    description: 'New Customer Welcome Coupon',
    isActive: true
  }
];

export function getStoreConfig(): StoreConfig {
  try {
    const raw = localStorage.getItem(STORE_CONFIG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const savedGw = parsed.paymentGateway || {};
      const resolvedKey = (savedGw.razorpayKeyId || '').trim() || DEFAULT_RAZORPAY_KEY_ID;
      const resolvedProvider =
        !savedGw.razorpayKeyId && (!savedGw.provider || savedGw.provider === 'upi_gateway')
          ? 'razorpay'
          : savedGw.provider || DEFAULT_PAYMENT_GATEWAY.provider;

      return {
        ...DEFAULT_STORE_CONFIG,
        ...parsed,
        paymentGateway: {
          ...DEFAULT_PAYMENT_GATEWAY,
          ...savedGw,
          provider: resolvedProvider,
          razorpayKeyId: resolvedKey
        }
      };
    }
  } catch {
    // fallback to defaults
  }
  return DEFAULT_STORE_CONFIG;
}

export function getProductPaymentOptions(
  product?: Pick<Product, 'paymentOptions'>,
  config: StoreConfig = getStoreConfig()
): { cod: boolean; online: boolean } {
  const gw = config.paymentGateway || DEFAULT_PAYMENT_GATEWAY;
  const prodCod = product?.paymentOptions?.cod ?? true;
  return {
    cod: Boolean(gw.enableCodGlobally && prodCod),
    online: true
  };
}

export function saveStoreConfig(config: StoreConfig): StoreConfig {
  const sanitized: StoreConfig = {
    ...DEFAULT_STORE_CONFIG,
    ...config,
    whatsappNumber: config.whatsappNumber.replace(/\D/g, '') || DEFAULT_STORE_CONFIG.whatsappNumber,
    ownerEmail: (config.ownerEmail || DEFAULT_STORE_CONFIG.ownerEmail).trim().toLowerCase(),
    freeShippingThreshold: Math.max(0, Number(config.freeShippingThreshold) || 0),
    shippingFee: Math.max(0, Number(config.shippingFee) || 0),
    adminPin: (config.adminPin || DEFAULT_STORE_CONFIG.adminPin).slice(0, 4)
  };
  try {
    localStorage.setItem(STORE_CONFIG_KEY, JSON.stringify(sanitized));
    window.dispatchEvent(new CustomEvent('bs_nutri_config_updated', { detail: sanitized }));
  } catch {
    // ignore storage errors
  }
  return sanitized;
}

export function getAutomationRules(): AutomationRules {
  try {
    const raw = localStorage.getItem(AUTOMATION_RULES_KEY);
    if (raw) {
      return { ...DEFAULT_AUTOMATION_RULES, ...JSON.parse(raw) };
    }
  } catch {
    // fallback
  }
  return DEFAULT_AUTOMATION_RULES;
}

export function saveAutomationRules(rules: AutomationRules): AutomationRules {
  const next = { ...DEFAULT_AUTOMATION_RULES, ...rules };
  try {
    localStorage.setItem(AUTOMATION_RULES_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('bs_nutri_automation_updated', { detail: next }));
  } catch {
    // ignore
  }
  return next;
}

export function getAutomationLogs(): AutomationLogEntry[] {
  try {
    const raw = localStorage.getItem(AUTOMATION_LOGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    // fallback
  }
  return [];
}

export function appendAutomationLog(
  action: string,
  detail: string,
  type: AutomationLogEntry['type'] = 'system'
): AutomationLogEntry[] {
  const entry: AutomationLogEntry = {
    id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }),
    action,
    detail,
    type
  };
  const next = [entry, ...getAutomationLogs()].slice(0, 30);
  try {
    localStorage.setItem(AUTOMATION_LOGS_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('bs_nutri_logs_updated', { detail: next }));
  } catch {
    // ignore
  }
  return next;
}

export function getStoredCoupons(): CouponItem[] {
  try {
    const raw = localStorage.getItem(COUPONS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // fallback
  }
  return DEFAULT_COUPONS;
}

/**
 * Automatically chooses an optimal courier partner and generates a clean AWB number.
 */
export function assignCourierAndAwb(
  city?: string,
  preferredDefault: string = DEFAULT_STORE_CONFIG.defaultCourier
): { courier: string; trackingNo: string } {
  const cleanCity = (city || '').trim().toLowerCase();
  const metroCities = ['jaipur', 'delhi', 'new delhi', 'mumbai', 'bengaluru', 'bangalore', 'hyderabad', 'pune', 'ahmedabad', 'chennai', 'kolkata', 'gurgaon', 'noida'];

  let courier = preferredDefault || 'BlueDart Express Air';
  if (cleanCity && !metroCities.some((m) => cleanCity.includes(m))) {
    courier = preferredDefault.includes('BlueDart') ? 'Delhivery Express' : preferredDefault;
  }

  const prefix = courier.toLowerCase().includes('delhivery')
    ? 'DLV'
    : courier.toLowerCase().includes('dtdc')
    ? 'DTDC'
    : 'BD';

  const randomDigits = Math.floor(100000000 + Math.random() * 900000000);
  return {
    courier,
    trackingNo: `${prefix}-${randomDigits}`
  };
}

/**
 * Extracts a comparable epoch timestamp for sorting and "Today / Recent" filtering.
 */
export function getOrderTimestamp(order: OrderItem): number {
  if (typeof order.createdAt === 'number' && !Number.isNaN(order.createdAt)) {
    return order.createdAt;
  }
  const idMatch = order.id?.match(/ord_(\d{10,13})/);
  if (idMatch) {
    return Number(idMatch[1]);
  }
  if (order.date) {
    const parsed = Date.parse(order.date);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return 0;
}

/**
 * Returns true if the order was placed today (local date).
 */
export function isOrderToday(order: OrderItem): boolean {
  const now = new Date();
  const todayIn = now.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
  const todayAlt = `${now.getDate()} ${now.toLocaleString('default', { month: 'short' })} ${now.getFullYear()}`;
  if (order.date && (order.date === todayIn || order.date === todayAlt)) {
    return true;
  }

  const ts = getOrderTimestamp(order);
  if (ts > 0) {
    const d = new Date(ts);
    return (
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate()
    );
  }
  return false;
}

/**
 * Returns true if the order is from the last 48 hours (or placed today).
 */
export function isOrderRecent(order: OrderItem, hours = 48): boolean {
  if (isOrderToday(order)) return true;
  const ts = getOrderTimestamp(order);
  if (ts <= 0) return false;
  return Date.now() - ts <= hours * 60 * 60 * 1000;
}

function toLocalYmd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOrderDateYmd(order: OrderItem): string {
  const ts = getOrderTimestamp(order);
  if (ts > 0) {
    return toLocalYmd(new Date(ts));
  }
  return toLocalYmd(new Date());
}

export type OrderDatePreset = 'all' | 'today' | 'yesterday' | '7days' | '30days' | 'custom';

export function matchesOrderDateFilter(
  order: OrderItem,
  preset: OrderDatePreset,
  fromDate: string,
  toDate: string
): boolean {
  if (preset === 'all') return true;

  const ymd = getOrderDateYmd(order);
  const now = new Date();
  const todayYmd = toLocalYmd(now);

  if (preset === 'today') {
    return isOrderToday(order) || ymd === todayYmd;
  }

  if (preset === 'yesterday') {
    const yest = new Date(now);
    yest.setDate(now.getDate() - 1);
    return ymd === toLocalYmd(yest);
  }

  if (preset === '7days' || preset === '30days') {
    const days = preset === '7days' ? 6 : 29;
    const start = new Date(now);
    start.setDate(now.getDate() - days);
    const startYmd = toLocalYmd(start);
    return ymd >= startYmd && ymd <= todayYmd;
  }

  // Custom date range
  if (fromDate && ymd < fromDate) return false;
  if (toDate && ymd > toDate) return false;
  return true;
}

/**
 * Merges API orders and localStorage orders by orderNumber/id without losing newly placed local orders,
 * and sorts newest-first.
 */
export function mergeOrders(apiOrders: OrderItem[], localOrders: OrderItem[]): OrderItem[] {
  const map = new Map<string, OrderItem>();

  for (const ord of localOrders) {
    const key = ord.orderNumber || ord.id;
    if (key) map.set(key, ord);
  }

  for (const ord of apiOrders) {
    const key = ord.orderNumber || ord.id;
    if (!key) continue;
    const existing = map.get(key);
    if (!existing) {
      map.set(key, ord);
    } else {
      const rank: Record<string, number> = {
        processing: 1,
        dispatched: 2,
        delivered: 3,
        cancelled: 4
      };
      const existingRank = rank[existing.status] || 0;
      const apiRank = rank[ord.status] || 0;
      const winner = existingRank >= apiRank ? existing : ord;
      map.set(key, {
        ...winner,
        createdAt: existing.createdAt || ord.createdAt
      });
    }
  }

  return Array.from(map.values()).sort((a, b) => getOrderTimestamp(b) - getOrderTimestamp(a));
}

export function getStoredOrders(): OrderItem[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter(
          (o: OrderItem) =>
            o.id !== 'BSN-ORD-882194' &&
            o.orderNumber !== 'BSN-ORD-882194' &&
            o.address !== 'Plot 42, Royal Farm Heritage'
        );
        if (cleaned.length !== parsed.length) {
          localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(cleaned));
        }
        return cleaned;
      }
    }
  } catch {
    // fallback
  }
  return [];
}

export function saveStoredOrders(orders: OrderItem[]): void {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    window.dispatchEvent(new CustomEvent('bs_nutri_orders_updated', { detail: orders }));
  } catch {
    // ignore
  }
}

export function buildWhatsAppOrderUpdateUrl(order: OrderItem, fallbackPhone?: string): string {
  const custName = order.customerName || 'Valued Customer';
  const rawPhone =
    order.phone?.replace(/\D/g, '') ||
    fallbackPhone?.replace(/\D/g, '') ||
    DEFAULT_STORE_CONFIG.whatsappNumber;
  const targetPhone = rawPhone.length === 10 ? `91${rawPhone}` : rawPhone;
  const statusWord =
    order.status === 'dispatched'
      ? 'dispatched 🚚'
      : order.status === 'delivered'
      ? 'delivered safely 🎉'
      : order.status === 'cancelled'
      ? 'cancelled ❌'
      : 'confirmed & processing 🌿';

  const message = `Namaste ${custName}! 🌿\n\n*BS Nutri Order Update: #${order.orderNumber}*\n\nYour order is now *${statusWord}*!\n\n📦 *Items:* ${order.items}\n💰 *Total:* ₹${Number(order.total).toLocaleString('en-IN')}\n🚚 *Courier:* ${order.courier || 'BlueDart Express Air'}\n🔖 *Tracking Number:* ${order.trackingNo || 'BD-PENDING'}\n\nTrack your order anytime here: ${window.location.origin}/track-order?id=${encodeURIComponent(order.orderNumber)}\n\nThank you for choosing 100% Pure Vedic Wellness!`;

  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
}
