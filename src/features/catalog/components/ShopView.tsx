'use client';

import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';

import {
  useCategoriesQuery,
  useProductsQuery,
  type ProductFilterOptions,
} from '@/features/catalog/hooks/use-catalog-queries';
import { ProductCard } from '@/shared/components/ProductCard';

const SORT_OPTIONS: { key: NonNullable<ProductFilterOptions['sortBy']>; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
  { key: 'rating', label: 'Top Rated' },
];

type PriceTier = 'all' | '100-135' | '135-170' | '170-200';

const PRICE_TIERS: { id: PriceTier; label: string }[] = [
  { id: 'all', label: 'All ($100–$200)' },
  { id: '100-135', label: '$100 – $135' },
  { id: '135-170', label: '$135 – $170' },
  { id: '170-200', label: '$170 – $200' },
];

export function ShopView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<NonNullable<ProductFilterOptions['sortBy']>>('featured');
  const [priceTier, setPriceTier] = useState<PriceTier>('all');

  const selectedCategory = searchParams.get('category') ?? 'all';
  const onlyNewArrivals = searchParams.get('filter') === 'new';

  const { data: categories = [] } = useCategoriesQuery();
  const { data: baseProducts, isLoading } = useProductsQuery({
    categorySlug: selectedCategory,
    search: searchQuery,
    onlyNewArrivals,
    sortBy,
  });

  const products = useMemo(() => {
    if (priceTier === 'all') return baseProducts;
    if (priceTier === '100-135') {
      return baseProducts.filter((p) => p.priceCents >= 10000 && p.priceCents <= 13500);
    }
    if (priceTier === '135-170') {
      return baseProducts.filter((p) => p.priceCents > 13500 && p.priceCents <= 17000);
    }
    return baseProducts.filter((p) => p.priceCents > 17000 && p.priceCents <= 20000);
  }, [baseProducts, priceTier]);

  const updateFilter = (next: { category?: string; filter?: string }) => {
    const params = new URLSearchParams();
    if (next.category && next.category !== 'all') params.set('category', next.category);
    if (next.filter) params.set('filter', next.filter);
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : '/shop');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-kste-secondary">
            KSTE LLC • Curated Designer & Contemporary Edit
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-kste-text">
            Shop Collection
          </h1>
          <p className="mt-1 text-sm text-kste-secondary">
            {products.length} {products.length === 1 ? 'piece' : 'pieces'} available ($100–$200
            USD)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-11 w-full items-center gap-2.5 rounded-xl border border-kste-border-warm bg-white px-3.5 sm:w-72">
            <Search size={17} className="text-kste-secondary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coats, silk, leather, denim..."
              className="w-full bg-transparent text-sm text-kste-text outline-none placeholder:text-kste-muted-text"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="text-kste-secondary hover:text-kste-text">
                <X size={15} />
              </button>
            ) : null}
          </div>

          <div className="inline-flex h-11 items-center gap-2 rounded-xl border border-kste-border bg-white px-3">
            <SlidersHorizontal size={15} className="text-kste-text" />
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as NonNullable<ProductFilterOptions['sortBy']>)
              }
              aria-label="Sort products"
              className="bg-transparent text-sm font-semibold text-kste-text outline-none">
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Category Chips */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => updateFilter({ category: 'all' })}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            selectedCategory === 'all' && !onlyNewArrivals
              ? 'bg-kste-navy text-white'
              : 'bg-kste-tile text-kste-text hover:bg-white'
          }`}>
          All
        </button>

        <button
          type="button"
          onClick={() => updateFilter({ filter: onlyNewArrivals ? undefined : 'new' })}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            onlyNewArrivals
              ? 'bg-kste-navy text-white'
              : 'bg-kste-tile text-kste-text hover:bg-white'
          }`}>
          New Season
        </button>

        {categories.map((cat) => {
          const active = selectedCategory === cat.slug;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateFilter({ category: cat.slug })}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active
                  ? cat.isHighlight
                    ? 'bg-kste-sale text-white'
                    : 'bg-kste-navy text-white'
                  : 'bg-kste-tile text-kste-text hover:bg-white'
              }`}>
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Price Tier Filter */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-kste-secondary">
          Price:
        </span>
        {PRICE_TIERS.map((tier) => (
          <button
            key={tier.id}
            type="button"
            onClick={() => setPriceTier(tier.id)}
            className={`rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
              priceTier === tier.id
                ? 'border-kste-navy bg-white text-kste-navy shadow-sm'
                : 'border-transparent bg-transparent text-kste-secondary hover:bg-white/60 hover:text-kste-text'
            }`}>
            {tier.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="h-80 animate-pulse rounded-2xl bg-white/70" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-3 rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
          <p className="text-lg font-bold text-kste-text">No matching pieces</p>
          <p className="text-sm text-kste-secondary">
            Try clearing your search or selecting another category or price range.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setPriceTier('all');
              updateFilter({ category: 'all' });
            }}
            className="mt-2 rounded-full bg-kste-navy px-5 py-2.5 text-sm font-semibold text-white">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
