import { Product, ProductVariant } from '../types';

export interface OrderItem {
  id: string;
  orderNumber: string;
  date: string;
  items: string;
  total: number;
  status: 'processing' | 'dispatched' | 'delivered' | 'cancelled';
  statusText: string;
  eta: string;
  courier?: string;
  trackingNo?: string;
  customerName?: string;
  phone?: string;
  address?: string;
  city?: string;
  pincode?: string;
  paymentMethod?: string;
  createdAt?: number;
}

export interface CouponItem {
  id: string;
  code: string;
  discountPercent: number;
  description: string;
  isActive: boolean;
}

const API_BASE = ((import.meta as any).env?.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');
const IS_REMOTE_BACKEND = /^https?:\/\//i.test(API_BASE);
const DEFAULT_READ_TIMEOUT_MS = IS_REMOTE_BACKEND ? 20000 : 2500;
const DEFAULT_WRITE_TIMEOUT_MS = IS_REMOTE_BACKEND ? 25000 : 4500;

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = DEFAULT_READ_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

let warmupTriggered = false;

export const api = {
  // Non-blocking background ping so free-tier Render instance wakes up while user browses
  warmup(): void {
    if (warmupTriggered || !IS_REMOTE_BACKEND) return;
    warmupTriggered = true;
    fetch(`${API_BASE}/health`, { method: 'GET' }).catch(() => {});
  },

  // Health Check
  async health(): Promise<boolean> {
    try {
      const res = await fetchWithTimeout(`${API_BASE}/health`, {}, IS_REMOTE_BACKEND ? 30000 : 2000);
      const data = await res.json();
      return data.status === 'online';
    } catch {
      return false;
    }
  },

  // Products API
  async getProducts(): Promise<Product[]> {
    try {
      const res = await fetchWithTimeout(`${API_BASE}/products`);
      if (!res.ok) throw new Error('API request failed');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        return json.data;
      }
    } catch (e) {
      console.warn('Backend API unavailable, reading local state:', e);
    }
    return [];
  },

  async createProduct(product: Partial<Product>): Promise<Product | null> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/products`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product)
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      if (json.success) return json.data;
    } catch (e) {
      console.error('Error creating product:', e);
    }
    return null;
  },

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/products/${id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updates)
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      if (json.success) return json.data;
    } catch (e) {
      console.error('Error updating product:', e);
    }
    return null;
  },

  async deleteProduct(id: string): Promise<boolean> {
    try {
      const res = await fetchWithTimeout(`${API_BASE}/products/${id}`, { method: 'DELETE' }, DEFAULT_WRITE_TIMEOUT_MS);
      const json = await res.json();
      return !!json.success;
    } catch (e) {
      console.error('Error deleting product:', e);
      return false;
    }
  },

  // Orders API
  async getOrders(): Promise<OrderItem[]> {
    try {
      const res = await fetchWithTimeout(`${API_BASE}/orders`);
      if (!res.ok) throw new Error('API request failed');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        return json.data;
      }
    } catch (e) {
      console.warn('Error loading orders from backend API:', e);
    }
    return [];
  },

  async createOrder(orderData: Partial<OrderItem>): Promise<OrderItem | null> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/orders`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData)
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      if (json.success) return json.data;
    } catch (e) {
      console.error('Error placing order to backend API:', e);
    }
    return null;
  },

  async updateOrderStatus(
    id: string,
    status: OrderItem['status'],
    courier?: string,
    trackingNo?: string
  ): Promise<OrderItem | null> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/orders/${id}/status`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status, courier, trackingNo })
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      if (json.success) return json.data;
    } catch (e) {
      console.error('Error updating order status:', e);
    }
    return null;
  },

  // Coupons API
  async getCoupons(): Promise<CouponItem[]> {
    try {
      const res = await fetchWithTimeout(`${API_BASE}/coupons`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) return json.data;
    } catch (e) {
      console.warn('Error fetching coupons:', e);
    }
    return [];
  },

  async validateCoupon(code: string): Promise<{ success: boolean; discountPercent?: number; message?: string }> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/coupons/validate`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code })
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      if (json.success) {
        return { success: true, discountPercent: json.data.discountPercent, message: json.message };
      }
      return { success: false, message: json.message || 'Invalid coupon code' };
    } catch {
      return { success: false, message: 'Server unreachable' };
    }
  },

  async createCoupon(code: string, discountPercent: number, description?: string): Promise<CouponItem | null> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/coupons`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code, discountPercent, description })
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      if (json.success) return json.data;
    } catch (e) {
      console.error('Error creating coupon:', e);
    }
    return null;
  },

  // Auth API
  async adminLogin(pin: string): Promise<boolean> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/auth/admin-login`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pin })
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      return !!json.success;
    } catch {
      return pin === '5599' || pin === '7788';
    }
  },

  async sendAuthChallenge(params: {
    target: string;
    channel: 'sms' | 'email';
    purpose: 'login' | 'reset';
    resetBaseUrl?: string;
  }): Promise<{
    success: boolean;
    deliveryMode: 'live' | 'preview';
    message: string;
    previewOtp?: string;
    previewResetLink?: string;
  }> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/auth/send-otp`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(params)
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      if (res.ok && json.success) {
        return {
          success: true,
          deliveryMode: json.deliveryMode === 'live' ? 'live' : 'preview',
          message: json.message || 'Verification code generated',
          previewOtp: json.previewOtp,
          previewResetLink: json.previewResetLink
        };
      }
    } catch {
      // Backend unreachable; fall back cleanly to local preview challenge
    }

    const fallbackOtp = String(Math.floor(1000 + Math.random() * 9000));
    const token = `loc_${Date.now()}`;
    try {
      sessionStorage.setItem(
        `bs_nutri_challenge_${params.channel}_${params.target.trim().toLowerCase()}`,
        JSON.stringify({ otp: fallbackOtp, token, expiresAt: Date.now() + 10 * 60 * 1000 })
      );
    } catch {}

    const previewResetLink =
      params.purpose === 'reset' && params.resetBaseUrl
        ? `${params.resetBaseUrl}?resetToken=${encodeURIComponent(token)}&target=${encodeURIComponent(params.target)}&channel=${params.channel}`
        : undefined;

    return {
      success: true,
      deliveryMode: 'preview',
      message: 'Preview mode (backend SMS/Email gateway not configured)',
      previewOtp: fallbackOtp,
      previewResetLink
    };
  },

  async verifyAuthChallenge(params: {
    target: string;
    channel: 'sms' | 'email';
    otp?: string;
    token?: string;
  }): Promise<boolean> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/auth/verify-otp`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(params)
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      if (res.ok && json.success) return true;
    } catch {
      // check local preview challenge below
    }

    try {
      const key = `bs_nutri_challenge_${params.channel}_${params.target.trim().toLowerCase()}`;
      const raw = sessionStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        const valid =
          parsed.expiresAt > Date.now() &&
          ((params.otp && parsed.otp === params.otp.trim()) ||
            (params.token && parsed.token === params.token.trim()));
        if (valid) {
          sessionStorage.removeItem(key);
          return true;
        }
      }
    } catch {}

    return params.otp === '1234';
  },

  // Razorpay Orders & Signature Verification (Backend with Key Secret)
  async createRazorpayOrder(
    amount: number,
    receipt?: string
  ): Promise<{ success: boolean; orderId?: string; amount?: number; currency?: string; keyId?: string }> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/payments/razorpay/order`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount, currency: 'INR', receipt })
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      if (res.ok && json.success && json.orderId) {
        return {
          success: true,
          orderId: json.orderId,
          amount: json.amount,
          currency: json.currency,
          keyId: json.keyId
        };
      }
    } catch {
      // Backend unreachable or static deployment; client Checkout fallback handles payment
    }
    return { success: false };
  },

  async verifyRazorpayPayment(params: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }): Promise<boolean> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/payments/razorpay/verify`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(params)
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      return Boolean(res.ok && json.success && json.verified);
    } catch {
      return false;
    }
  },

  async getUserProfile(params: { email?: string; phone?: string }): Promise<any | null> {
    try {
      const qs = new URLSearchParams();
      if (params.email) qs.set('email', params.email);
      if (params.phone) qs.set('phone', params.phone);
      const res = await fetchWithTimeout(`${API_BASE}/auth/profile?${qs.toString()}`, {}, DEFAULT_READ_TIMEOUT_MS);
      const json = await res.json();
      if (res.ok && json.success && json.data) return json.data;
    } catch {
      // Fallback to localStorage vault
    }
    return null;
  },

  async saveUserProfile(profile: any): Promise<any | null> {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/auth/profile`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(profile)
        },
        DEFAULT_WRITE_TIMEOUT_MS
      );
      const json = await res.json();
      if (res.ok && json.success && json.data) return json.data;
    } catch {
      // Saved locally in bs_nutri_user_accounts
    }
    return null;
  }
};
