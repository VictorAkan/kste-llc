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

function mapProduct(row: RawProductRow): Product {
  const categorySlug = Array.isArray(row.categories)
    ? row.categories[0]?.slug ?? 'tops'
    : row.categories?.slug ?? 'tops';

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    subtitle: row.subtitle,
    description: row.description,
    priceCents: row.price_cents,
    compareAtPriceCents: row.compare_at_price_cents,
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

  return (data as RawCategoryRow[]).map(mapCategory);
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

  return (data as RawProductRow[]).map(mapProduct);
}

export async function fetchProductById(id: string): Promise<Product | null> {
  const localMatch = SEED_PRODUCTS.find((p) => p.id === id || p.slug === id);
  if (!supabase) return localMatch ?? null;

  const { data, error } = await supabase
    .from('products')
    .select(
      'id, slug, name, subtitle, description, price_cents, compare_at_price_cents, category_id, image_url, gallery_urls, colors, sizes, is_popular, is_new_arrival, is_on_sale, rating, review_count, categories(slug)'
    )
    .eq('id', id)
    .maybeSingle();

  if (error || !data) {
    return localMatch ?? null;
  }

  return mapProduct(data as RawProductRow);
}
