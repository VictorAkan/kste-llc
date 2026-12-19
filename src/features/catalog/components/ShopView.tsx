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
  { key: 'featured', label: 'Our Picks (Featured)' },
  { key: 'discount-desc', label: 'Discount: High to Low' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
  { key: 'rating', label: 'Top Rated' },
];

type PriceTier = 'all' | 'under-150' | '150-350' | '350-900' | '900-plus';

const PRICE_TIERS: { id: PriceTier; label: string }[] = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-150', label: 'Under $150' },
  { id: '150-350', label: '$150 – $350' },
  { id: '350-900', label: '$350 – $900' },
  { id: '900-plus', label: '$900+' },
];

const GENDER_TABS: { id: 'all' | 'women' | 'men'; label: string }[] = [
  { id: 'all', label: 'All Edit' },
  { id: 'women', label: 'Shop Women' },
  { id: 'men', label: 'Shop Men' },
];

export function ShopView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<NonNullable<ProductFilterOptions['sortBy']>>('featured');
  const [priceTier, setPriceTier] = useState<PriceTier>('all');

  const selectedCategory = searchParams.get('category') ?? 'all';
  const genderParam = searchParams.get('gender');
  const selectedGender: 'all' | 'women' | 'men' =
    genderParam === 'women' || genderParam === 'men' ? genderParam : 'all';
  const onlyNewArrivals = searchParams.get('filter') === 'new';

  const { data: categories = [] } = useCategoriesQuery();
  const { data: baseProducts, isLoading } = useProductsQuery({
    categorySlug: selectedCategory,
    gender: selectedGender,
    search: searchQuery,
    onlyNewArrivals,
    sortBy,
  });

  const products = useMemo(() => {
    if (priceTier === 'all') return baseProducts;
    if (priceTier === 'under-150') {
      return baseProducts.filter((p) => p.priceCents < 15000);
    }
    if (priceTier === '150-350') {
      return baseProducts.filter((p) => p.priceCents >= 15000 && p.priceCents <= 35000);
    }
    if (priceTier === '350-900') {
      return baseProducts.filter((p) => p.priceCents > 35000 && p.priceCents <= 90000);
    }
    return baseProducts.filter((p) => p.priceCents > 90000);
  }, [baseProducts, priceTier]);

  const updateFilter = (next: {
    category?: string;
    filter?: string;
    gender?: 'all' | 'women' | 'men';
  }) => {
    const params = new URLSearchParams();
    const cat = next.category !== undefined ? next.category : selectedCategory;
    const gen = next.gender !== undefined ? next.gender : selectedGender;
    const fil =
      next.filter !== undefined ? next.filter : onlyNewArrivals ? 'new' : undefined;

    if (gen && gen !== 'all') params.set('gender', gen);
    if (cat && cat !== 'all') params.set('category', cat);
    if (fil) params.set('filter', fil);
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : '/shop');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Farfetch-style Department Switcher */}
      <div className="mb-6 flex items-center gap-6 border-b border-kste-border-warm pb-3">
        {GENDER_TABS.map((tab) => {
          const isActive = selectedGender === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => updateFilter({ gender: tab.id })}
              className={`border-b-2 pb-2 text-sm font-bold transition-colors ${
                isActive
                  ? 'border-kste-text text-kste-text'
                  : 'border-transparent text-kste-secondary hover:text-kste-text'
              }`}>
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-kste-secondary">
            KSTE LLC • Global Designer &amp; Luxury Archive
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-kste-text">
            {selectedCategory === 'sale'
              ? 'Designer Sale Edit'
              : selectedGender === 'women'
                ? 'Women’s Collection'
                : selectedGender === 'men'
                  ? 'Men’s Collection'
                  : 'Shop All Designer & Contemporary'}
          </h1>
          <p className="mt-1 text-sm text-kste-secondary">
            {products.length} {products.length === 1 ? 'item' : 'items'} available
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-11 w-full items-center gap-2.5 rounded-xl border border-kste-border-warm bg-white px-3.5 sm:w-72">
            <Search size={17} className="text-kste-secondary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Goyard, LV, Zegna, HOKA..."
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
          onClick={() => updateFilter({ category: 'all', filter: '' })}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            selectedCategory === 'all' && !onlyNewArrivals
              ? 'bg-kste-navy text-white'
              : 'bg-kste-tile text-kste-text hover:bg-white'
          }`}>
          All
        </button>

        <button
          type="button"
          onClick={() => updateFilter({ filter: onlyNewArrivals ? '' : 'new' })}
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
          Price Range:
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
            Try clearing your search or selecting another department, category, or price tier.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setPriceTier('all');
              updateFilter({ category: 'all', gender: 'all', filter: '' });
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
