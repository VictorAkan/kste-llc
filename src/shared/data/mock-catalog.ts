import type { AppNotification, Category, Product } from '@/shared/types/domain';

export const HERO_BANNER_IMAGE =
  'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1600&q=85';

export const SEED_CATEGORIES: Category[] = [
  {
    id: '11111111-1111-4111-8111-111111111101',
    slug: 'tops',
    name: 'Tops',
    iconName: 'shirt',
    sortOrder: 1,
    isHighlight: false,
    accentColor: null,
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    slug: 'bottoms',
    name: 'Bottoms',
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
    id: '11111111-1111-4111-8111-111111111104',
    slug: 'accessories',
    name: 'Accessories',
    iconName: 'bag',
    sortOrder: 4,
    isHighlight: false,
    accentColor: null,
  },
  {
    id: '11111111-1111-4111-8111-111111111105',
    slug: 'sale',
    name: 'Sale',
    iconName: 'tag',
    sortOrder: 5,
    isHighlight: true,
    accentColor: '#C84B4B',
  },
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: '22222222-2222-4222-8222-222222222201',
    slug: 'oversized-cotton-hoodie',
    name: 'Oversized Cotton Hoodie',
    subtitle: '420gsm French Terry',
    description:
      'Cut with dropped shoulders and a boxy silhouette from heavyweight 420gsm combed cotton French terry. Double-lined hood and rib-knit cuffs built for everyday rotation.',
    priceCents: 4800,
    compareAtPriceCents: null,
    categoryId: '11111111-1111-4111-8111-111111111101',
    categorySlug: 'tops',
    imageUrl:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Black', hex: '#18181B' },
      { name: 'Oatmeal', hex: '#D6CFC4' },
      { name: 'Slate', hex: '#475569' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    isPopular: true,
    isNewArrival: true,
    isOnSale: false,
    rating: 4.9,
    reviewCount: 184,
  },
  {
    id: '22222222-2222-4222-8222-222222222202',
    slug: 'slim-fit-denim-jeans',
    name: 'Slim Fit Denim Jeans',
    subtitle: '13oz Japanese Selvedge Blend',
    description:
      'Tailored slim-tapered jeans milled with a touch of comfort stretch. Finished with subtle whiskering, custom KSTE matte hardware, and reinforced seams.',
    priceCents: 6200,
    compareAtPriceCents: null,
    categoryId: '11111111-1111-4111-8111-111111111102',
    categorySlug: 'bottoms',
    imageUrl:
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Vintage Indigo', hex: '#2E5283' },
      { name: 'Washed Black', hex: '#27272A' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    isPopular: true,
    isNewArrival: false,
    isOnSale: false,
    rating: 4.8,
    reviewCount: 142,
  },
  {
    id: '22222222-2222-4222-8222-222222222203',
    slug: 'classic-oxford-shirt',
    name: 'Classic Oxford Shirt',
    subtitle: 'Brushed Organic Cotton',
    description:
      'A timeless button-down woven from breathable organic cotton oxford cloth. Garment-washed for a broken-in handfeel with a structured collar and chest pocket.',
    priceCents: 3900,
    compareAtPriceCents: 4900,
    categoryId: '11111111-1111-4111-8111-111111111101',
    categorySlug: 'tops',
    imageUrl:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Sand', hex: '#D8CCB8' },
      { name: 'Crisp White', hex: '#F8FAFC' },
      { name: 'Sky Blue', hex: '#93C5FD' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    isPopular: true,
    isNewArrival: true,
    isOnSale: true,
    rating: 4.7,
    reviewCount: 98,
  },
  {
    id: '22222222-2222-4222-8222-222222222204',
    slug: 'puffer-jacket',
    name: 'Puffer Jacket',
    subtitle: 'Water-Repellent Recycled Fill',
    description:
      'Insulated cold-weather puffer engineered with matte ripstop nylon shell, storm collar, fleece-lined welt pockets, and cinchable hem.',
    priceCents: 8900,
    compareAtPriceCents: null,
    categoryId: '11111111-1111-4111-8111-111111111103',
    categorySlug: 'outerwear',
    imageUrl:
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Black', hex: '#111827' },
      { name: 'Olive', hex: '#4B5320' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    isPopular: true,
    isNewArrival: true,
    isOnSale: false,
    rating: 4.9,
    reviewCount: 211,
  },
  {
    id: '22222222-2222-4222-8222-222222222205',
    slug: 'essential-hoodie',
    name: 'Hoodie',
    subtitle: 'Midweight Everyday Fleece',
    description:
      'Clean minimalist pullover hoodie crafted in soft brushed cotton-poly fleece. Ideal layering staple with tonal drawstrings and kangaroo pocket.',
    priceCents: 2900,
    compareAtPriceCents: 3800,
    categoryId: '11111111-1111-4111-8111-111111111101',
    categorySlug: 'tops',
    imageUrl:
      'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Black', hex: '#141416' },
      { name: 'Heather Gray', hex: '#9CA3AF' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    isPopular: false,
    isNewArrival: false,
    isOnSale: true,
    rating: 4.8,
    reviewCount: 129,
  },
  {
    id: '22222222-2222-4222-8222-222222222206',
    slug: 'ribbed-knit-beanie',
    name: 'Beanie',
    subtitle: 'Fine Merino Rib Knit',
    description:
      'Soft itch-free merino wool blend fisherman beanie with turn-up cuff and subtle woven KSTE LLC tab.',
    priceCents: 1200,
    compareAtPriceCents: 1800,
    categoryId: '11111111-1111-4111-8111-111111111104',
    categorySlug: 'accessories',
    imageUrl:
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Gray', hex: '#8E9299' },
      { name: 'Charcoal', hex: '#27272A' },
      { name: 'Cream', hex: '#EAE6DF' },
    ],
    sizes: ['One Size'],
    isPopular: false,
    isNewArrival: true,
    isOnSale: true,
    rating: 4.9,
    reviewCount: 76,
  },
  {
    id: '22222222-2222-4222-8222-222222222207',
    slug: 'tailored-wool-overcoat',
    name: 'Tailored Wool Overcoat',
    subtitle: 'Double-Faced Italian Wool',
    description:
      'Relaxed single-breasted overcoat with notch lapels, horn buttons, and smooth satin sleeve lining for effortless layering over knitwear.',
    priceCents: 14500,
    compareAtPriceCents: 17500,
    categoryId: '11111111-1111-4111-8111-111111111103',
    categorySlug: 'outerwear',
    imageUrl:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Camel', hex: '#B89B72' },
      { name: 'Espresso', hex: '#3B2F2F' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    isPopular: false,
    isNewArrival: true,
    isOnSale: true,
    rating: 4.9,
    reviewCount: 64,
  },
  {
    id: '22222222-2222-4222-8222-222222222208',
    slug: 'relaxed-chino-trousers',
    name: 'Relaxed Chino Trousers',
    subtitle: 'Combed Cotton Twill',
    description:
      'Pleated relaxed-leg chinos tailored in enzyme-washed cotton twill with concealed coin pocket and corozo nut buttons.',
    priceCents: 5200,
    compareAtPriceCents: null,
    categoryId: '11111111-1111-4111-8111-111111111102',
    categorySlug: 'bottoms',
    imageUrl:
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Khaki', hex: '#C3B091' },
      { name: 'Navy', hex: '#1E293B' },
      { name: 'Black', hex: '#18181B' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    isPopular: false,
    isNewArrival: true,
    isOnSale: false,
    rating: 4.7,
    reviewCount: 53,
  },
  {
    id: '22222222-2222-4222-8222-222222222209',
    slug: 'merino-crewneck-sweater',
    name: 'Merino Crewneck Sweater',
    subtitle: 'Extra-Fine 100% Merino',
    description:
      'Lightweight 12-gauge knit crewneck crafted from extra-fine merino wool for breathable warmth across seasons.',
    priceCents: 5400,
    compareAtPriceCents: 6800,
    categoryId: '11111111-1111-4111-8111-111111111101',
    categorySlug: 'tops',
    imageUrl:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Stone', hex: '#D6D1C7' },
      { name: 'Charcoal', hex: '#374151' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    isPopular: false,
    isNewArrival: true,
    isOnSale: true,
    rating: 4.8,
    reviewCount: 88,
  },
  {
    id: '22222222-2222-4222-8222-222222222210',
    slug: 'minimalist-canvas-tote',
    name: 'Minimalist Canvas Tote',
    subtitle: '18oz Heavy Duck Canvas',
    description:
      'Structured everyday carryall built from 18oz organic duck canvas with internal zip pocket, key leash, and reinforced webbing straps.',
    priceCents: 2400,
    compareAtPriceCents: null,
    categoryId: '11111111-1111-4111-8111-111111111104',
    categorySlug: 'accessories',
    imageUrl:
      'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=900&q=80',
    galleryUrls: [
      'https://images.unsplash.com/photo-1597484661643-2f5fef640dd1?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      { name: 'Natural', hex: '#EFEBE2' },
      { name: 'Black', hex: '#18181B' },
    ],
    sizes: ['One Size'],
    isPopular: false,
    isNewArrival: false,
    isOnSale: false,
    rating: 4.8,
    reviewCount: 47,
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'New Arrivals Just Dropped',
    body: 'Explore our latest heavyweight hoodies, oxford shirts, and winter outerwear.',
    type: 'drop',
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: 'notif-2',
    title: 'Complimentary Shipping',
    body: 'Orders over $35 ship free automatically. Use code KSTE10 for 10% off.',
    type: 'promo',
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
];
