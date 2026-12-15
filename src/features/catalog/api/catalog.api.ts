import { SEED_CATEGORIES, SEED_PRODUCTS } from '@/shared/data/mock-catalog';
import { supabase } from '@/shared/lib/supabase';
import type { Category, Product, ProductColor } from '@/shared/types/domain';

interface RawCategoryRow {
  id: string;
  slug: string;
  name: string;
  icon_name: Category['iconName'];
  sort_order: number;
  is_highlight: boolean;
  accent_color: string | null;
}

interface RawProductRow {
  id: string;
  slug: string;
  name: string;
  subtitle: string | null;
  description: string;
  price_cents: number;
  compare_at_price_cents: number | null;
  category_id: string;
  image_url: string;
  gallery_urls: string[] | null;
  colors: ProductColor[] | null;
  sizes: string[] | null;
  is_popular: boolean;
  is_new_arrival: boolean;
  is_on_sale: boolean;
  rating: number | string;
  review_count: number;
  categories?: { slug: string } | { slug: string }[] | null;
}

function mapCategory(row: RawCategoryRow): Category {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    iconName: row.icon_name,
    sortOrder: row.sort_order,
    isHighlight: row.is_highlight,
    accentColor: row.accent_color,
  };
}

function normalizePriceRange(priceCents: number): number {
  if (priceCents >= 10000 && priceCents <= 20000) return priceCents;
  if (priceCents < 10000) return Math.min(19800, Math.max(10500, priceCents + 9500));
  return 19800;
}

function mapProduct(row: RawProductRow): Product {
  const categorySlug = Array.isArray(row.categories)
    ? row.categories[0]?.slug ?? 'tops'
    : row.categories?.slug ?? 'tops';

  const normalizedPrice = normalizePriceRange(row.price_cents);

  return {
    id: row.id,
    slug: row.slug,
    brand: 'KSTE STUDIO',
    sku: `KSTE-${row.id.slice(-4).toUpperCase()}`,
    name: row.name,
    subtitle: row.subtitle,
    description: row.description,
    priceCents: normalizedPrice,
    compareAtPriceCents:
      row.compare_at_price_cents && row.compare_at_price_cents > normalizedPrice
        ? row.compare_at_price_cents
        : null,
    categoryId: row.category_id,
    categorySlug,
    imageUrl: row.image_url,
    galleryUrls: row.gallery_urls?.length ? row.gallery_urls : [row.image_url],
    colors:
      Array.isArray(row.colors) && row.colors.length
        ? row.colors
        : [{ name: 'Black', hex: '#111827' }],
    sizes: row.sizes?.length ? row.sizes : ['M'],
    isPopular: row.is_popular,
    isNewArrival: row.is_new_arrival,
    isOnSale: row.is_on_sale,
    inStock: true,
    rating: Number(row.rating ?? 4.8),
    reviewCount: row.review_count ?? 0,
  };
}

export async function fetchCategories(): Promise<Category[]> {
  if (!supabase) return SEED_CATEGORIES;

  const { data, error } = await supabase
    .from('categories')
    .select('id, slug, name, icon_name, sort_order, is_highlight, accent_color')
    .order('sort_order', { ascending: true });

  if (error || !data?.length) {
    return SEED_CATEGORIES;
  }

  const remote = (data as RawCategoryRow[]).map(mapCategory);
  const bySlug = new Map<string, Category>();
  for (const cat of remote) bySlug.set(cat.slug, cat);
  for (const seed of SEED_CATEGORIES) {
    if (!bySlug.has(seed.slug)) bySlug.set(seed.slug, seed);
  }
  return Array.from(bySlug.values()).sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function fetchProducts(): Promise<Product[]> {
  if (!supabase) return SEED_PRODUCTS;

  const { data, error } = await supabase
    .from('products')
    .select(
      'id, slug, name, subtitle, description, price_cents, compare_at_price_cents, category_id, image_url, gallery_urls, colors, sizes, is_popular, is_new_arrival, is_on_sale, rating, review_count, categories(slug)'
    )
    .order('created_at', { ascending: true });

  if (error || !data?.length) {
    return SEED_PRODUCTS;
  }

  const seedBySlug = new Map(SEED_PRODUCTS.map((p) => [p.slug, p]));
  const merged = new Map<string, Product>();

  for (const seed of SEED_PRODUCTS) {
    merged.set(seed.slug, seed);
  }

  for (const row of data as RawProductRow[]) {
    if (!seedBySlug.has(row.slug)) {
      merged.set(row.slug, mapProduct(row));
    }
  }

  return Array.from(merged.values());
}

export async function fetchProductById(id: string): Promise<Product | null> {
  const localMatch = SEED_PRODUCTS.find((p) => p.id === id || p.slug === id);
  if (localMatch) return localMatch;
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('products')
    .select(
      'id, slug, name, subtitle, description, price_cents, compare_at_price_cents, category_id, image_url, gallery_urls, colors, sizes, is_popular, is_new_arrival, is_on_sale, rating, review_count, categories(slug)'
    )
    .eq('id', id)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return mapProduct(data as RawProductRow);
}
