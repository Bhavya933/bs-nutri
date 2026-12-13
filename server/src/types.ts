export interface ProductVariant {
  id: string;
  size: string;
  price: number;
  originalPrice: number;
  saveText: string;
  badge?: string;
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  category: string;
  categorySlug?: string;
  subtitle: string;
  rating: number;
  reviewsCount: number;
  image: string;
  images?: string[];
  description: string;
  perks: string[];
  variants: ProductVariant[];
  tag: string;
  tagColor: 'gold' | 'green' | 'amber' | 'teal';
  price?: number;
}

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
}

export interface CouponItem {
  id: string;
  code: string;
  discountPercent: number;
  description: string;
  isActive: boolean;
}

export interface UserAddressRecord {
  id: string;
  tag: 'Home' | 'Work' | 'Other';
  recipientName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface UserAccount {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar?: string;
  isPhoneVerified?: boolean;
  address?: UserAddressRecord;
  addresses: UserAddressRecord[];
  createdAt: string;
  updatedAt?: string;
}
