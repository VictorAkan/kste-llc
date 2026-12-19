export interface ProductColor {
  name: string;
  hex: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  iconName:
    | 'shirt'
    | 'pants'
    | 'jacket'
    | 'bag'
    | 'tag'
    | 'dress'
    | 'shoe'
    | 'watch'
    | 'home';
  sortOrder: number;
  isHighlight: boolean;
  accentColor: string | null;
}

export interface Product {
  id: string;
  slug: string;
  brand?: string;
  sku?: string;
  badgeLabel?: 'New Season' | 'Pre-Owned' | null;
  gender?: 'women' | 'men' | 'unisex';
  name: string;
  subtitle: string | null;
  description: string;
  material?: string;
  care?: string;
  priceCents: number;
  compareAtPriceCents: number | null;
  categoryId: string;
  categorySlug: string;
  imageUrl: string;
  galleryUrls: string[];
  colors: ProductColor[];
  sizes: string[];
  isPopular: boolean;
  isNewArrival: boolean;
  isOnSale: boolean;
  inStock?: boolean;
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  key: string;
  productId: string;
  productName: string;
  productImage: string;
  colorName: string;
  colorHex: string;
  size: string;
  unitPriceCents: number;
  quantity: number;
}

export type PaymentMethod =
  | 'antom_card'
  | 'jkopay'
  | 'alipay_cn'
  | 'ideal'
  | 'eps'
  | 'mb_way'
  | 'apple_pay'
  | 'google_pay';

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export interface ShippingAddress {
  id?: string;
  label: string;
  recipientName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
  isDefault?: boolean;
}

export interface OrderItem {
  id: string;
  productId: string | null;
  productName: string;
  productImage: string | null;
  colorName: string;
  size: string;
  unitPriceCents: number;
  quantity: number;
  lineTotalCents: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: 'pending' | 'succeeded' | 'failed' | 'refunded';
  paymentReference: string | null;
  cardBrand: string | null;
  cardLast4: string | null;
  subtotalCents: number;
  shippingCents: number;
  taxCents: number;
  discountCents: number;
  totalCents: number;
  promoCode: string | null;
  shippingAddress: ShippingAddress | null;
  items: OrderItem[];
  createdAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  type: 'order' | 'promo' | 'drop';
  isRead: boolean;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  avatarUrl?: string;
}
