import type { AppNotification, Category, Product } from '@/shared/types/domain';

import { APPAREL_PRODUCTS } from './catalog/apparel-women-men';
import { BAGS_WATCHES_HOME_PRODUCTS } from './catalog/bags-watches-home';
import { DRESSES_FOOTWEAR_ACCESSORIES_PRODUCTS } from './catalog/dresses-footwear-accessories';
import { FARFETCH_WOMEN_SALE_EXTRA } from './catalog/farfetch-women-sale-extra';

export const HERO_BANNER_IMAGE =
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=85';

export const SEED_CATEGORIES: Category[] = [
  {
    id: '11111111-1111-4111-8111-111111111101',
    slug: 'tops',
    name: 'Tops & Knitwear',
    iconName: 'shirt',
    sortOrder: 1,
    isHighlight: false,
    accentColor: null,
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    slug: 'bottoms',
    name: 'Bottoms & Denim',
    iconName: 'pants',
    sortOrder: 2,
    isHighlight: false,
    accentColor: null,
  },
  {
    id: '11111111-1111-4111-8111-111111111103',
    slug: 'outerwear',
    name: 'Outerwear',
    iconName: 'jacket',
    sortOrder: 3,
    isHighlight: false,
    accentColor: null,
  },
  {
    id: '11111111-1111-4111-8111-111111111106',
    slug: 'dresses',
    name: 'Dresses',
    iconName: 'dress',
    sortOrder: 4,
    isHighlight: false,
    accentColor: null,
  },
  {
    id: '11111111-1111-4111-8111-111111111107',
    slug: 'footwear',
    name: 'Footwear',
    iconName: 'shoe',
    sortOrder: 5,
    isHighlight: false,
    accentColor: null,
  },
  {
    id: '11111111-1111-4111-8111-111111111108',
    slug: 'bags',
    name: 'Bags & Clutches',
    iconName: 'bag',
    sortOrder: 6,
    isHighlight: false,
    accentColor: null,
  },
  {
    id: '11111111-1111-4111-8111-111111111109',
    slug: 'watches',
    name: 'Watches',
    iconName: 'watch',
    sortOrder: 7,
    isHighlight: false,
    accentColor: null,
  },
  {
    id: '11111111-1111-4111-8111-111111111104',
    slug: 'accessories',
    name: 'Accessories',
    iconName: 'bag',
    sortOrder: 8,
    isHighlight: false,
    accentColor: null,
  },
  {
    id: '11111111-1111-4111-8111-111111111110',
    slug: 'home',
    name: 'Homeware',
    iconName: 'home',
    sortOrder: 9,
    isHighlight: false,
    accentColor: null,
  },
  {
    id: '11111111-1111-4111-8111-111111111105',
    slug: 'sale',
    name: 'Sale',
    iconName: 'tag',
    sortOrder: 10,
    isHighlight: true,
    accentColor: '#C84B4B',
  },
];

export const SEED_PRODUCTS: Product[] = [
  ...BAGS_WATCHES_HOME_PRODUCTS,
  ...APPAREL_PRODUCTS,
  ...DRESSES_FOOTWEAR_ACCESSORIES_PRODUCTS,
  ...FARFETCH_WOMEN_SALE_EXTRA,
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Women’s & Men’s Designer Sale Edit (Up to 80% Off)',
    body: 'Explore 100+ luxury pieces from Louis Vuitton, Goyard, CHANEL, Prada, Miu Miu, Zegna, Rick Owens, HOKA & more.',
    type: 'drop',
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: 'notif-2',
    title: 'Complimentary Courier Shipping $250+ & Antom Global Pay',
    body: 'Pay seamlessly with Visa, Mastercard, American Express, Discover, UnionPay, JKOPay, Alipay, iDEAL | Wero, EPS & MB WAY.',
    type: 'promo',
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
];
