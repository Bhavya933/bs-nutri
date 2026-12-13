import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Product, OrderItem, CouponItem, UserAccount } from './types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

interface Schema {
  products: Product[];
  orders: OrderItem[];
  coupons: CouponItem[];
  users?: UserAccount[];
}

const initialSeedProducts: Product[] = [
  {
    id: 'prod-ghee-1',
    name: 'Pure Vedic A2 Gir Cow Bilona Ghee - Glass Jar',
    shortName: 'Vedic A2 Gir Cow Ghee',
    category: 'A2 Vedic Desi Ghee',
    categorySlug: 'ghee',
    subtitle: 'Hand-Churned from Cultured Curd • 100% Native Pure Gir Cow Milk',
    rating: 4.9,
    reviewsCount: 1420,
    image: '/assets/images/products/Cow Ghee/Artboard 2.png',
    images: [
      '/assets/images/products/Cow Ghee/Artboard 2.png',
      '/assets/images/products/Cow Ghee/Artboard 3.png',
      '/assets/images/products/Cow Ghee/Artboard 4.png',
      '/assets/images/products/Cow Ghee/Artboard 1.png'
    ],
    description: 'Prepared using traditional Bilona method (churning curd made from native Gir cow milk). Rich golden danedar texture with authentic aroma.',
    perks: ['100% Pure Native Gir Cow A2 Milk', 'Bilona Churned from Curd', 'Rich in CLA & Butyric Acid', 'NABL Lab Certified Purity'],
    variants: [
      { id: 'v500ml', size: '500ml Glass Jar', price: 899, originalPrice: 1100, saveText: '18% OFF', badge: 'Popular' },
      { id: 'v1L', size: '1 Litre Glass Jar', price: 1699, originalPrice: 2100, saveText: '19% OFF', badge: 'Best Seller' }
    ],
    tag: 'Best Seller',
    tagColor: 'gold',
    price: 899
  },
  {
    id: 'prod-oil-black-mustard',
    name: 'Wood-Pressed Black Mustard Oil (Lakdi Ghani Sarson Tel)',
    shortName: 'Wood-Pressed Black Mustard Oil',
    category: 'Wood-Pressed Oils',
    categorySlug: 'oils',
    subtitle: 'Cold-Pressed in Village Wooden Kolhu • Zero Heat • 100% Native Pure',
    rating: 4.9,
    reviewsCount: 840,
    image: '/assets/images/products/Black mustred/Artboard 1.png',
    images: [
      '/assets/images/products/Black mustred/Artboard 1.png',
      '/assets/images/products/Black mustred/Artboard 3.png',
      '/assets/images/products/Black mustred/Artboard 4.png',
      '/assets/images/products/Black mustred/Artboard 2.png'
    ],
    description: 'Extracted from organically harvested black mustard seeds using traditional village wooden ghani under 38°C. Unrefined, unbleached, with natural pungent aroma.',
    perks: ['Cold-Pressed in Wooden Kolhu (<38°C)', '0% Argemone & Zero Hexane Chemicals', 'Heart-Healthy MUFA & Omega Fatty Acids', 'NABL Certified Quality'],
    variants: [
      { id: 'v500ml_oil', size: '500ml Bottle', price: 240, originalPrice: 299, saveText: '20% OFF' },
      { id: 'v1L_oil', size: '1 Litre Bottle', price: 350, originalPrice: 420, saveText: '17% OFF', badge: 'Best Seller' },
      { id: 'v5L_tin', size: '5 Litre Can', price: 1499, originalPrice: 1850, saveText: '19% OFF', badge: 'Family Value' }
    ],
    tag: 'Wood-Pressed Pure',
    tagColor: 'green',
    price: 240
  },
  {
    id: 'prod-oil-yellow-mustard',
    name: 'Cold-Pressed Yellow Mustard Oil (Peeli Sarson)',
    shortName: 'Yellow Mustard Oil',
    category: 'Wood-Pressed Oils',
    categorySlug: 'oils',
    subtitle: 'Cold-Pressed in Lakdi Kolhu • Naturally Mild & Aromatic',
    rating: 4.9,
    reviewsCount: 920,
    image: '/assets/images/products/Yellow Mustred/Artboard 1.png',
    images: [
      '/assets/images/products/Yellow Mustred/Artboard 1.png',
      '/assets/images/products/Yellow Mustred/Artboard 3.png',
      '/assets/images/products/Yellow Mustred/Artboard 4.png',
      '/assets/images/products/Yellow Mustred/Artboard 2.png'
    ],
    description: '100% cold-pressed native yellow mustard oil extracted below 40°C in traditional wooden expeller.',
    perks: ['100% Pure Yellow Mustard Seeds', 'Cold-Pressed Below 40°C', 'Rich in Omega 3 & 6'],
    variants: [
      { id: 'v500ml_ym', size: '500ml Bottle', price: 250, originalPrice: 310, saveText: '19% OFF' },
      { id: 'v1L_ym', size: '1 Litre Bottle', price: 399, originalPrice: 499, saveText: '20% OFF', badge: 'Best Seller' },
      { id: 'v5L_ym', size: '5 Litre Can', price: 1699, originalPrice: 2100, saveText: '19% OFF', badge: 'Best Value' }
    ],
    tag: 'Cold Pressed',
    tagColor: 'green',
    price: 250
  },
  {
    id: 'prod-oil-coconut',
    name: 'Cold-Pressed Virgin Coconut Oil',
    shortName: 'Virgin Coconut Oil',
    category: 'Wood-Pressed Oils',
    categorySlug: 'oils',
    subtitle: '100% Extra Virgin Raw Cold-Pressed Sun-Dried Copra',
    rating: 4.9,
    reviewsCount: 1420,
    image: '/assets/images/products/Coconut oil/Artboard 3.png',
    images: [
      '/assets/images/products/Coconut oil/Artboard 3.png',
      '/assets/images/products/Coconut oil/Artboard 1.png',
      '/assets/images/products/Coconut oil/Artboard 4.png',
      '/assets/images/products/Coconut oil/Artboard 2.png'
    ],
    description: '100% extra virgin coconut oil extracted from fresh sun-dried coconuts without heat.',
    perks: ['Rich in MCTs & Lauric Acid', 'Zero Chemicals & Unbleached', 'Multi-Purpose: Culinary & Hair/Skin'],
    variants: [
      { id: 'v200ml_coc', size: '200ml Bottle', price: 349, originalPrice: 420, saveText: '17% OFF' },
      { id: 'v500ml_coc', size: '500ml Bottle', price: 499, originalPrice: 620, saveText: '20% OFF' },
      { id: 'v1L_coc', size: '1 Litre Glass Bottle', price: 799, originalPrice: 999, saveText: '20% OFF', badge: 'Best Seller' }
    ],
    tag: '100% Virgin',
    tagColor: 'teal',
    price: 349
  },
  {
    id: 'prod-oil-groundnut',
    name: 'Wood-Pressed Groundnut Oil (Moongfali Tel)',
    shortName: 'Groundnut Oil',
    category: 'Wood-Pressed Oils',
    categorySlug: 'oils',
    subtitle: '100% Saurashtra Native Peanuts • Lakdi Kolhu Extracted',
    rating: 4.9,
    reviewsCount: 1780,
    image: '/assets/images/products/Groundnut oil/Artboard 1.png',
    images: [
      '/assets/images/products/Groundnut oil/Artboard 1.png',
      '/assets/images/products/Groundnut oil/Artboard 3.png',
      '/assets/images/products/Groundnut oil/Artboard 4.png',
      '/assets/images/products/Groundnut oil/Artboard 2.png'
    ],
    description: 'Extracted from premium Saurashtra native peanuts in traditional wooden Kolhu.',
    perks: ['High Smoke Point Cooking Oil', 'Rich in Heart-Healthy MUFA & Vitamin E', 'Zero Palm Oil & Zero Additives'],
    variants: [
      { id: 'v500ml_gn', size: '500ml Bottle', price: 300, originalPrice: 375, saveText: '20% OFF' },
      { id: 'v1L_gn', size: '1 Litre Bottle', price: 450, originalPrice: 550, saveText: '18% OFF', badge: 'Popular Choice' },
      { id: 'v5L_gn', size: '5 Litre Can', price: 1999, originalPrice: 2450, saveText: '18% OFF', badge: 'Best Value' }
    ],
    tag: 'Wood-Pressed',
    tagColor: 'gold',
    price: 300
  },
  {
    id: 'prod-oil-sesame',
    name: 'Wood-Pressed Black Sesame Oil (Kala Til Tel)',
    shortName: 'Black Sesame Oil',
    category: 'Wood-Pressed Oils',
    categorySlug: 'oils',
    subtitle: 'Cold-Pressed in Traditional Wooden Kolhu • Ayurvedic Pure',
    rating: 4.9,
    reviewsCount: 1120,
    image: '/assets/images/products/Sesame oil/Artboard 1.png',
    images: [
      '/assets/images/products/Sesame oil/Artboard 1.png',
      '/assets/images/products/Sesame oil/Artboard 3.png',
      '/assets/images/products/Sesame oil/Artboard 4.png',
      '/assets/images/products/Sesame oil/Artboard 2.png'
    ],
    description: 'Extracted from organically harvested black sesame seeds in traditional wooden Lakdi Kolhu below 38°C.',
    perks: ['Naturally Rich in Calcium & Zinc', 'Heart-Healthy Sesamol Antioxidants', 'Zero Solvents & Zero Argemone'],
    variants: [
      { id: 'v500ml_ses', size: '500ml Bottle', price: 300, originalPrice: 375, saveText: '20% OFF' },
      { id: 'v1L_ses', size: '1 Litre Glass Bottle', price: 450, originalPrice: 550, saveText: '18% OFF', badge: 'Popular' },
      { id: 'v5L_ses', size: '5 Litre Can', price: 1999, originalPrice: 2450, saveText: '18% OFF', badge: 'Mega Saver' }
    ],
    tag: 'Ayurvedic Pure',
    tagColor: 'green',
    price: 300
  },
  {
    id: 'prod-combo-1',
    name: 'BS Nutri Health Combo: 500ml A2 Bilona Ghee + 1L Mustard Oil',
    shortName: 'Vedic Ghee + Oil Combo',
    category: 'Value Combos',
    categorySlug: 'combos',
    subtitle: 'Ultimate Wellness Pair • 100% Pure Bilona Ghee + Lakdi Ghani Mustard Oil',
    rating: 4.95,
    reviewsCount: 520,
    image: '/assets/images/products/Cow Ghee/Artboard 2.png',
    images: [
      '/assets/images/products/Cow Ghee/Artboard 2.png',
      '/assets/images/products/Yellow Mustred/Artboard 1.png',
      '/assets/images/products/Black mustred/Artboard 1.png',
      '/assets/images/products/Cow Ghee/Artboard 3.png'
    ],
    description: 'Best of both worlds: 500ml of pure A2 Gir Cow Bilona Ghee and 1 Litre of authentic wood-pressed Black Mustard Oil packaged in leak-proof eco glass containers.',
    perks: ['Flat Extra Discount on Combo', 'Complete Kitchen Rejuvenation', 'Free Express Delivery Across India'],
    variants: [
      { id: 'v_combo1', size: '500ml Ghee + 1L Mustard Oil', price: 1149, originalPrice: 1500, saveText: '23% OFF', badge: 'Super Saver' },
      { id: 'v_combo2', size: '1L Ghee + 5L Mustard Oil', price: 2999, originalPrice: 3800, saveText: '21% OFF', badge: 'Mega Value' }
    ],
    tag: 'Best Value',
    tagColor: 'amber',
    price: 1149
  }
];

const initialSeedCoupons: CouponItem[] = [
  { id: 'c1', code: 'PURE15', discountPercent: 15, description: 'Flat 15% OFF on first order', isActive: true },
  { id: 'c2', code: 'BSNUTRI20', discountPercent: 20, description: 'Special 20% OFF promo', isActive: true },
  { id: 'c3', code: 'VEDIC10', discountPercent: 10, description: '10% OFF on all orders', isActive: true }
];

export class Database {
  private data: Schema;

  constructor() {
    this.ensureDirectory();
    this.data = this.loadData();
  }

  private ensureDirectory() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  private loadData(): Schema {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed.products && Array.isArray(parsed.products)) {
          return {
            ...parsed,
            users: Array.isArray(parsed.users) ? parsed.users : []
          };
        }
      }
    } catch (e) {
      console.warn('Error reading database file, resetting to seed data:', e);
    }

    const defaultSchema: Schema = {
      products: initialSeedProducts,
      orders: [],
      coupons: initialSeedCoupons,
      users: []
    };
    this.saveData(defaultSchema);
    return defaultSchema;
  }

  private saveData(schema: Schema = this.data) {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(schema, null, 2), 'utf-8');
    } catch (e) {
      console.error('Error writing database file:', e);
    }
  }

  // Products CRUD
  getProducts(): Product[] {
    return this.data.products;
  }

  getProductById(id: string): Product | undefined {
    return this.data.products.find((p) => p.id === id);
  }

  createProduct(product: Product): Product {
    this.data.products.unshift(product);
    this.saveData();
    return product;
  }

  updateProduct(id: string, updates: Partial<Product>): Product | undefined {
    const index = this.data.products.findIndex((p) => p.id === id);
    if (index === -1) return undefined;

    this.data.products[index] = { ...this.data.products[index], ...updates };
    this.saveData();
    return this.data.products[index];
  }

  deleteProduct(id: string): boolean {
    const initialLength = this.data.products.length;
    this.data.products = this.data.products.filter((p) => p.id !== id);
    const deleted = this.data.products.length < initialLength;
    if (deleted) this.saveData();
    return deleted;
  }

  // Orders CRUD
  getOrders(): OrderItem[] {
    return this.data.orders;
  }

  createOrder(order: OrderItem): OrderItem {
    this.data.orders.unshift(order);
    this.saveData();
    return order;
  }

  updateOrderStatus(
    id: string,
    status: OrderItem['status'],
    statusText?: string,
    courier?: string,
    trackingNo?: string
  ): OrderItem | undefined {
    const index = this.data.orders.findIndex((o) => o.id === id || o.orderNumber === id);
    if (index === -1) return undefined;

    const existing = this.data.orders[index];
    this.data.orders[index] = {
      ...existing,
      status,
      statusText: statusText || (status === 'delivered' ? 'Delivered' : status === 'dispatched' ? 'Dispatched via BlueDart' : 'Processing'),
      courier: courier !== undefined ? courier : existing.courier,
      trackingNo: trackingNo !== undefined ? trackingNo : existing.trackingNo
    };
    this.saveData();
    return this.data.orders[index];
  }

  // Coupons CRUD
  getCoupons(): CouponItem[] {
    return this.data.coupons;
  }

  createCoupon(coupon: CouponItem): CouponItem {
    this.data.coupons.unshift(coupon);
    this.saveData();
    return coupon;
  }

  deleteCoupon(id: string): boolean {
    const initialLength = this.data.coupons.length;
    this.data.coupons = this.data.coupons.filter((c) => c.id !== id && c.code !== id);
    const deleted = this.data.coupons.length < initialLength;
    if (deleted) this.saveData();
    return deleted;
  }

  // User Accounts CRUD (Persists phone verification & addresses across logout/login)
  findUserProfile(email?: string, phone?: string): UserAccount | undefined {
    const users = this.data.users || [];
    const normEmail = (email || '').trim().toLowerCase();
    const normPhone = (phone || '').replace(/\D/g, '').slice(-10);

    return users.find((u) => {
      const uEmail = (u.email || '').trim().toLowerCase();
      const uPhone = (u.phone || '').replace(/\D/g, '').slice(-10);
      return (normEmail && uEmail === normEmail) || (normPhone.length >= 10 && uPhone === normPhone);
    });
  }

  upsertUserProfile(incoming: UserAccount): UserAccount {
    if (!this.data.users) this.data.users = [];
    const normEmail = (incoming.email || '').trim().toLowerCase();
    const normPhone = (incoming.phone || '').replace(/\D/g, '').slice(-10);

    const idx = this.data.users.findIndex((u) => {
      const uEmail = (u.email || '').trim().toLowerCase();
      const uPhone = (u.phone || '').replace(/\D/g, '').slice(-10);
      return (normEmail && uEmail === normEmail) || (normPhone.length >= 10 && uPhone === normPhone) || u.id === incoming.id;
    });

    const existing = idx >= 0 ? this.data.users[idx] : undefined;
    const mergedAddresses =
      Array.isArray(incoming.addresses) && incoming.addresses.length > 0
        ? incoming.addresses
        : existing?.addresses || [];
    const mergedPhone = incoming.phone || existing?.phone || '';
    const merged: UserAccount = {
      ...(existing || {}),
      ...incoming,
      id: existing?.id || incoming.id || `usr_${Date.now()}`,
      name: incoming.name || existing?.name || 'Customer',
      email: incoming.email || existing?.email || '',
      phone: mergedPhone,
      isPhoneVerified: Boolean(
        mergedPhone && (incoming.isPhoneVerified || existing?.isPhoneVerified)
      ),
      addresses: mergedAddresses,
      address: incoming.address || existing?.address || mergedAddresses.find((a) => a.isDefault) || mergedAddresses[0],
      createdAt: existing?.createdAt || incoming.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (idx >= 0) {
      this.data.users[idx] = merged;
    } else {
      this.data.users.unshift(merged);
    }
    this.saveData();
    return merged;
  }
}

export const db = new Database();
