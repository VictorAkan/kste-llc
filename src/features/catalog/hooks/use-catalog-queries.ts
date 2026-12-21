'use client';

import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import {
  fetchCategories,
  fetchProductById,
  fetchProducts,
} from '@/features/catalog/api/catalog.api';
import { getDiscountPercent } from '@/shared/lib/formatters';

export const catalogKeys = {
  all: ['catalog'] as const,
  categories: () => [...catalogKeys.all, 'categories'] as const,
  products: () => [...catalogKeys.all, 'products'] as const,
  product: (id: string) => [...catalogKeys.all, 'product', id] as const,
};

export function useCategoriesQuery() {
  return useQuery({
    queryKey: catalogKeys.categories(),
    queryFn: fetchCategories,
  });
}

export interface ProductFilterOptions {
  categorySlug?: string | null;
  gender?: 'all' | 'women' | 'men';
  brand?: string | null;
  condition?: 'all' | 'sale' | 'pre-owned' | 'new-season';
  search?: string;
  onlyPopular?: boolean;
  onlyNewArrivals?: boolean;
  sortBy?: 'featured' | 'price-asc' | 'price-desc' | 'discount-desc' | 'rating';
}

export function useProductsQuery(filters?: ProductFilterOptions) {
  const { categorySlug, gender, brand, condition, search, onlyPopular, onlyNewArrivals, sortBy } =
    filters ?? {};
  const query = useQuery({
    queryKey: catalogKeys.products(),
    queryFn: fetchProducts,
  });

  const filteredData = useMemo(() => {
    const items = query.data ?? [];
    let next = items.filter((product) => {
      if (onlyPopular && !product.isPopular) return false;
      if (onlyNewArrivals && !product.isNewArrival) return false;

      if (gender && gender !== 'all') {
        const pGender = product.gender ?? 'unisex';
        if (pGender !== gender && pGender !== 'unisex') return false;
      }

      if (brand && brand !== 'all') {
        if ((product.brand ?? '') !== brand) return false;
      }

      if (condition && condition !== 'all') {
        if (condition === 'sale' && !product.isOnSale) return false;
        if (condition === 'pre-owned' && product.badgeLabel !== 'Pre-Owned') return false;
        if (condition === 'new-season' && product.badgeLabel !== 'New Season') return false;
      }

      if (categorySlug && categorySlug !== 'all') {
        if (categorySlug === 'sale') {
          if (!product.isOnSale) return false;
        } else if (product.categorySlug !== categorySlug) {
          return false;
        }
      }

      if (search?.trim()) {
        const needle = search.trim().toLowerCase();
        const haystack =
          `${product.brand ?? ''} ${product.name} ${product.subtitle ?? ''} ${product.description} ${product.categorySlug} ${product.badgeLabel ?? ''}`.toLowerCase();
        if (!haystack.includes(needle)) return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') {
      next = [...next].sort((a, b) => a.priceCents - b.priceCents);
    } else if (sortBy === 'price-desc') {
      next = [...next].sort((a, b) => b.priceCents - a.priceCents);
    } else if (sortBy === 'discount-desc') {
      next = [...next].sort(
        (a, b) =>
          (getDiscountPercent(b.priceCents, b.compareAtPriceCents) ?? 0) -
          (getDiscountPercent(a.priceCents, a.compareAtPriceCents) ?? 0)
      );
    } else if (sortBy === 'rating') {
      next = [...next].sort((a, b) => b.rating - a.rating);
    }

    return next;
  }, [
    query.data,
    categorySlug,
    gender,
    brand,
    condition,
    search,
    onlyPopular,
    onlyNewArrivals,
    sortBy,
  ]);

  return {
    ...query,
    data: filteredData,
    allProducts: query.data ?? [],
  };
}

export function useProductQuery(id: string) {
  return useQuery({
    queryKey: catalogKeys.product(id),
    queryFn: () => fetchProductById(id),
    enabled: Boolean(id),
  });
}
