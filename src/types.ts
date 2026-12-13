export interface ProductVariant {
  id: string;
  size: string;
  packaging?: string;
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
  paymentOptions?: {
    cod: boolean;
    online: boolean;
  };
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  size: string;
  price: number;
  image: string;
  quantity: number;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface RecipeItem {
  id: string;
  title: string;
  tag: string;
  category?: string;
  prepTime?: string;
  difficulty?: string;
  serves?: string;
  description: string;
  productUsed: string;
  image: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  city: string;
  purchase: string;
  quote: string;
  rating: number;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: 'all' | 'bilona-ghee' | 'cold-pressed-oils' | 'quality' | 'shipping' | 'storage';
}
